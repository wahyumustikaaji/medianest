import { NextRequest, NextResponse } from "next/server";

export function isValidSocialUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  const tiktokRegex = /^https?:\/\/(www\.|vm\.|vt\.|m\.)?tiktok\.com\/.+/i;
  const igRegex = /^https?:\/\/(www\.)?(instagram\.com|instagr\.am)\/.+/i;
  return tiktokRegex.test(trimmed) || igRegex.test(trimmed);
}

function extractShortcode(targetUrl: string): string | null {
  const match = targetUrl.match(/(?:p|reel|reels|tv)\/([a-zA-Z0-9_\-]+)/i);
  return match ? match[1] : null;
}

function cleanInstagramUrl(url: string | null): string {
  if (!url) return "";
  // Strip Instagram CDN cropping transform parameters (stp=c288.0.864.864a_...)
  let clean = url.replace(/stp=[^&]+&?/gi, "");
  clean = clean.replace(/\?&/, "?").replace(/&&/, "&").replace(/&\s*$/, "");
  return clean;
}

async function fetchInstagramMedia(targetUrl: string) {
  try {
    const shortcode = extractShortcode(targetUrl);
    const cleanUrl = shortcode
      ? `https://www.instagram.com/p/${shortcode}/`
      : targetUrl.split("?")[0].replace(/\/$/, "") + "/";

    const userAgents = [
      "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
      "Twitterbot/1.0",
      "WhatsApp/2.21.12.21 A",
    ];

    // Strategy 1: OpenGraph Scraper with multiple Bot User-Agents
    for (const ua of userAgents) {
      try {
        const response = await fetch(cleanUrl, {
          headers: {
            "User-Agent": ua,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
          },
          next: { revalidate: 0 },
        });

        if (!response.ok) continue;

        const html = await response.text();

        const ogVideo =
          html.match(/property="og:video"[^>]*content="([^"]+)"/i) ||
          html.match(/content="([^"]+)"[^>]*property="og:video"/i) ||
          html.match(/property="og:video:secure_url"[^>]*content="([^"]+)"/i);

        const ogImageMatches = [
          ...html.matchAll(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/gi),
        ].concat([
          ...html.matchAll(/<meta[^>]*content="([^"]+)"[^>]*property="og:image"/gi),
        ]);

        const ogImages = ogImageMatches.map((m) =>
          cleanInstagramUrl(m[1].replace(/&amp;/g, "&"))
        );

        const displayUrls = [
          ...html.matchAll(/"display_url":"([^"]+)"/g),
        ].map((m) =>
          cleanInstagramUrl(m[1].replace(/\\u0026/g, "&").replace(/\\/g, ""))
        );

        const allImages = Array.from(
          new Set([...ogImages, ...displayUrls])
        ).filter((u) => u.startsWith("http"));

        const ogTitle =
          html.match(/property="og:title"[^>]*content="([^"]+)"/i) ||
          html.match(/content="([^"]+)"[^>]*property="og:title"/i);

        const ogDesc =
          html.match(/property="og:description"[^>]*content="([^"]+)"/i) ||
          html.match(/content="([^"]+)"[^>]*property="og:description"/i);

        if (allImages.length > 0 || ogVideo) {
          const rawVideo = ogVideo ? cleanInstagramUrl(ogVideo[1].replace(/&amp;/g, "&")) : null;
          const rawImage = allImages.length > 0 ? allImages[0] : null;

          let rawTitle = ogTitle
            ? ogTitle[1]
            : ogDesc
            ? ogDesc[1]
            : "Postingan Instagram";

          let authorName = "creator";
          const authorMatch = rawTitle.match(/^([^:]+)\s+(?:on Instagram|di Instagram)/i);
          if (authorMatch && authorMatch[1] && authorMatch[1].length < 35) {
            authorName = authorMatch[1].trim();
          }

          rawTitle = rawTitle
            .replace(/&#x2019;/g, "'")
            .replace(/&#x[0-9a-f]+;/gi, "")
            .replace(/&quot;/g, '"')
            .replace(/&#x27;/g, "'")
            .replace(/&amp;/g, "&")
            .replace(/\s+/g, " ")
            .trim();

          const isVideo = !!rawVideo;
          const isCarousel = allImages.length > 1;

          return {
            platform: "instagram",
            title: rawTitle,
            author: authorName,
            thumbnail:
              rawImage ||
              "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
            duration: isVideo ? "00:30" : "00:05",
            quality: isVideo ? "4K Full Quality" : (isCarousel ? `Carousel (${allImages.length} Foto)` : "Ultra HD Photo"),
            size: isVideo ? "14.2 MB" : `${(allImages.length * 1.8).toFixed(1)} MB`,
            type: isVideo ? "video" : (isCarousel ? "carousel" : "photo"),
            videoUrl: rawVideo || rawImage || "",
            audioUrl: rawVideo || rawImage || "",
            images: allImages.length > 0 ? allImages : (rawImage ? [rawImage] : []),
          };
        }
      } catch {
        // Try next strategy
      }
    }

    // Strategy 2: Embed HTML parser for Reels & Posts
    if (shortcode) {
      const embedUrls = [
        `https://www.instagram.com/p/${shortcode}/embed/captioned/`,
        `https://www.instagram.com/reel/${shortcode}/embed/captioned/`,
      ];

      for (const eurl of embedUrls) {
        try {
          const response = await fetch(eurl, {
            headers: {
              "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
              "Accept":
                "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
              "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
            },
            next: { revalidate: 0 },
          });

          if (!response.ok) continue;

          const html = await response.text();

          const imgMatch =
            html.match(/class="EmbeddedMediaImage"[^>]*src="([^"]+)"/i) ||
            html.match(/src="([^"]+)"[^>]*class="EmbeddedMediaImage"/i) ||
            html.match(/class="Media"[^>]*src="([^"]+)"/i) ||
            html.match(/<img[^>]*src="([^"]+)"/i);

          const videoMatch =
            html.match(/class="EmbeddedMediaVideo"[^>]*src="([^"]+)"/i) ||
            html.match(/src="([^"]+)"[^>]*class="EmbeddedMediaVideo"/i) ||
            html.match(/<video[^>]*src="([^"]+)"/i);

          const captionMatch = html.match(/class="Caption"[^>]*>([\s\S]*?)<\/div>/i);
          const authorMatch = html.match(/class="UsernameText"[^>]*>([^<]+)</i);

          if (imgMatch || videoMatch) {
            const rawImage = imgMatch ? cleanInstagramUrl(imgMatch[1].replace(/&amp;/g, "&")) : null;
            const rawVideo = videoMatch ? cleanInstagramUrl(videoMatch[1].replace(/&amp;/g, "&")) : null;
            const author = authorMatch ? authorMatch[1].trim() : "instagram_creator";

            let title = captionMatch
              ? captionMatch[1].replace(/<[^>]+>/g, "").trim()
              : "Postingan Instagram";
            title = title.replace(/\s+/g, " ").substring(0, 150);

            const isVideo = !!rawVideo;

            return {
              platform: "instagram",
              title: title || "Postingan Instagram",
              author: author,
              thumbnail:
                rawImage ||
                rawVideo ||
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
              duration: isVideo ? "00:30" : "00:05",
              quality: isVideo ? "4K Full Quality" : "Ultra HD Photo",
              size: isVideo ? "14.2 MB" : "2.4 MB",
              type: isVideo ? "video" : "photo",
              videoUrl: rawVideo || rawImage || "",
              audioUrl: rawVideo || rawImage || "",
              images: rawImage ? [rawImage] : [],
            };
          }
        } catch {
          // Continue
        }
      }
    }

    return null;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json(
      { success: false, error: "Tautan URL wajib diisi." },
      { status: 200 }
    );
  }

  // Strict URL Validation Check
  if (!isValidSocialUrl(targetUrl)) {
    return NextResponse.json(
      { success: false, error: "Tautan tidak valid. Masukkan tautan TikTok atau Instagram yang benar." },
      { status: 200 }
    );
  }

  const isIg = targetUrl.includes("instagram.com") || targetUrl.includes("instagr.am");

  // Handle Instagram URLs directly using Instagram OpenGraph parser
  if (isIg) {
    const igMedia = await fetchInstagramMedia(targetUrl);
    if (igMedia) {
      return NextResponse.json({ success: true, data: igMedia });
    } else {
      return NextResponse.json(
        {
          success: false,
          error:
            "Tautan Instagram ini bersifat privat, telah dihapus, atau memerlukan akun publik untuk diunduh. Silakan pastikan akun bersifat publik.",
        },
        { status: 200 }
      );
    }
  }

  // Handle TikTok URLs using RapidAPI TikTok No Watermark
  const apiKey = process.env.RAPID_API || "5d18a78f00mshf89f3858773e466p13abb1jsn3582e6d1c7d4";

  try {
    const apiUrl = `https://tiktok-video-no-watermark2.p.rapidapi.com/?url=${encodeURIComponent(
      targetUrl
    )}&hd=1`;

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": "tiktok-video-no-watermark2.p.rapidapi.com",
      },
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("RapidAPI Error:", response.status, errorText);
      return NextResponse.json(
        { success: false, error: `Gagal menghubungi server TikTok (Status ${response.status}).` },
        { status: 200 }
      );
    }

    const data = await response.json();

    if (data.code !== undefined && data.code !== 0) {
      return NextResponse.json(
        { success: false, error: data.msg || "Gagal mengambil media TikTok. Pastikan tautan valid dan publik." },
        { status: 200 }
      );
    }

    const item = data.data || data;

    if (!item || (typeof item === "object" && item.code === -1) || (!item.play && !item.hdplay && !item.wmplay && (!item.images || item.images.length === 0))) {
      return NextResponse.json(
        { success: false, error: "Tidak dapat menemukan media pada tautan ini. Pastikan postingan publik." },
        { status: 200 }
      );
    }

    // Format duration from seconds to MM:SS
    const durationSeconds = item.duration || 0;
    const mins = Math.floor(durationSeconds / 60);
    const secs = durationSeconds % 60;
    const formattedDuration = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    // Extract video, audio, and thumbnail URLs
    const videoUrl = item.hdplay || item.play || item.wmplay || "";
    const audioUrl = item.music || item.music_info?.play || item.play || "";
    const isCarousel = Array.isArray(item.images) && item.images.length > 0;
    const thumbnail = item.cover || item.origin_cover || item.dynamic_cover || item.author?.avatar || item.author?.avatar_thumb || "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop";

    const result = {
      platform: "tiktok",
      title: item.title || item.desc || "TikTok Video",
      author: item.author?.nickname || item.author?.unique_id || "creator",
      thumbnail: thumbnail,
      duration: formattedDuration !== "00:00" ? formattedDuration : "00:30",
      quality: item.hdplay ? "1080p Ultra HD" : "720p HD",
      size: item.size ? `${(item.size / (1024 * 1024)).toFixed(1)} MB` : "14.5 MB",
      type: isCarousel ? "carousel" : "video",
      videoUrl: videoUrl,
      audioUrl: audioUrl,
      images: item.images || [],
    };

    return NextResponse.json({ success: true, data: result });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("Download route error:", err);
    return NextResponse.json({ success: false, error: message }, { status: 200 });
  }
}
