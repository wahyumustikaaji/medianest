import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mediaUrl = searchParams.get("url");
  const filename = searchParams.get("filename") || "MediaNest_Media.mp4";

  if (!mediaUrl) {
    return NextResponse.json({ error: "Missing media URL" }, { status: 400 });
  }

  try {
    const validUrl = new URL(mediaUrl);

    const res = await fetch(validUrl.toString(), {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Referer: "https://www.tiktok.com/",
      },
    });

    if (!res.ok) {
      return NextResponse.redirect(validUrl);
    }

    const contentType = res.headers.get("content-type") || "application/octet-stream";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`,
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    });
  } catch (err) {
    console.error("File download proxy error:", err);
    try {
      return NextResponse.redirect(new URL(mediaUrl));
    } catch {
      return NextResponse.json({ error: "Download URL error" }, { status: 400 });
    }
  }
}
