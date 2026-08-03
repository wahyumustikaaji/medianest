import { NextRequest, NextResponse } from "next/server";

export function isValidSocialUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  const tiktokRegex = /^https?:\/\/(www\.|vm\.|vt\.|m\.)?tiktok\.com\/.+/i;
  const igRegex = /^https?:\/\/(www\.)?(instagram\.com|instagr\.am)\/.+/i;
  return tiktokRegex.test(trimmed) || igRegex.test(trimmed);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json(
      { error: "URL parameter is required" },
      { status: 400 }
    );
  }

  // Strict URL Validation Check
  if (!isValidSocialUrl(targetUrl)) {
    return NextResponse.json(
      { error: "Invalid URL. Must be a valid TikTok or Instagram link." },
      { status: 400 }
    );
  }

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
        { error: `API request failed with status ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();

    const isIg = targetUrl.includes("instagram.com") || targetUrl.includes("instagr.am");

    // Check if RapidAPI returned failure code (e.g. code: -1 for invalid or unsupported URLs like Instagram)
    if (data.code !== undefined && data.code !== 0) {
      return NextResponse.json(
        {
          error: isIg
            ? "Layanan unduh Instagram saat ini tidak dapat memproses tautan ini. Pastikan akun tidak diprivat dan tautan valid."
            : (data.msg || "Gagal mengambil media. Pastikan tautan TikTok valid dan publik.")
        },
        { status: 400 }
      );
    }

    const item = data.data || data;

    if (!item || (typeof item === "object" && item.code === -1) || (!item.play && !item.hdplay && !item.wmplay && (!item.images || item.images.length === 0))) {
      return NextResponse.json(
        { error: "Tidak dapat menemukan data media pada tautan ini. Pastikan tautan publik." },
        { status: 404 }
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
      platform: isIg ? "instagram" : "tiktok",
      title: item.title || item.desc || (isIg ? "Instagram Post" : "TikTok Video"),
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
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
