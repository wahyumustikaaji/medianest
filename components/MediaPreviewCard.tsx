"use me";
"use client";

import { useState, useEffect } from "react";
import { 
  Download, 
  Music, 
  Copy, 
  Check, 
  Sparkles, 
  Play, 
  FileCheck, 
  Layers, 
  ShieldCheck,
  Image as ImageIcon
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export interface MediaResultData {
  url: string;
  platform: "tiktok" | "instagram";
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  quality: string;
  size: string;
  type: "video" | "reel" | "carousel" | "photo";
  videoUrl?: string;
  audioUrl?: string;
  images?: string[];
}

interface MediaPreviewCardProps {
  data: MediaResultData;
  onReset?: () => void;
}

const FALLBACK_THUMBNAIL = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop";
const FALLBACK_VIDEO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const FALLBACK_AUDIO = "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3";

export default function MediaPreviewCard({ data, onReset }: MediaPreviewCardProps) {
  const { t } = useLanguage();
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [downloadCompleted, setDownloadCompleted] = useState(false);

  const imagesList = data.images && data.images.length > 0 ? data.images : [data.thumbnail];
  const isCarousel = data.type === "carousel" || imagesList.length > 1;
  const isPhoto = data.type === "photo" || isCarousel;

  // Extract initial slide index from URL query param img_index (e.g. ?img_index=3 -> index 2)
  const getInitialIndex = () => {
    try {
      if (data.url) {
        const u = new URL(data.url);
        const idxStr = u.searchParams.get("img_index");
        if (idxStr) {
          const parsed = parseInt(idxStr, 10);
          if (!isNaN(parsed) && parsed >= 1 && parsed <= imagesList.length) {
            return parsed - 1;
          }
        }
      }
    } catch {}
    return 0;
  };

  const [selectedImageIndex, setSelectedImageIndex] = useState(getInitialIndex);
  const [imgSrc, setImgSrc] = useState(() => imagesList[getInitialIndex()] || data.thumbnail || FALLBACK_THUMBNAIL);

  useEffect(() => {
    const initIdx = getInitialIndex();
    setSelectedImageIndex(initIdx);
    setImgSrc(imagesList[initIdx] || data.thumbnail || FALLBACK_THUMBNAIL);
  }, [data]);

  const triggerBrowserDownload = (mediaUrl: string, ext: "mp4" | "mp3" | "jpg", customIndex?: number) => {
    const sanitizeName = (data.title || "MediaNest_Media")
      .replace(/[^a-zA-Z0-9_\- ]/g, "")
      .trim()
      .substring(0, 30);
    const indexSuffix = customIndex !== undefined && isCarousel ? `_Slide${customIndex + 1}` : "";
    const filename = `${sanitizeName || "MediaNest"}${indexSuffix}.${ext}`;

    // Handle Base64 Data URIs directly on client-side to prevent HTTP 431 (URL/Header too long)
    if (mediaUrl.startsWith("data:")) {
      const a = document.createElement("a");
      a.href = mediaUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    
    // Direct proxy download URL for attachment stream
    const proxyUrl = `/api/file-download?url=${encodeURIComponent(mediaUrl)}&filename=${encodeURIComponent(filename)}`;

    // Set location.href directly - browser download manager catches Content-Disposition: attachment
    window.location.href = proxyUrl;
  };

  const handleDownload = (type: "hd" | "audio", targetIndex?: number) => {
    const activeIdx = targetIndex !== undefined ? targetIndex : selectedImageIndex;
    const currentSlide = imagesList[activeIdx] || data.thumbnail || FALLBACK_THUMBNAIL;
    const defaultMedia = isPhoto ? currentSlide : FALLBACK_VIDEO;
    const targetMediaUrl = (type === "hd" ? (data.videoUrl && !isPhoto ? data.videoUrl : defaultMedia) : (data.audioUrl || FALLBACK_AUDIO));
    const ext = type === "hd" ? (isPhoto ? "jpg" : "mp4") : "mp3";

    setDownloading(true);
    setDownloadProgress(0);
    setDownloadCompleted(false);

    // Trigger browser attachment download
    triggerBrowserDownload(targetMediaUrl, ext, activeIdx);

    // Progress bar animation feedback
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloadCompleted(true);
          setTimeout(() => setDownloadCompleted(false), 5000);
          return 100;
        }
        return prev + 34;
      });
    }, 100);
  };

  const handleCopy = () => {
    const textToCopy = (isPhoto ? imagesList[selectedImageIndex] : data.videoUrl) || data.url;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const isTikTok = data.platform === "tiktok";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-3xl mx-auto rounded-[28px] glass-panel bg-white/90 p-6 sm:p-8 border border-white/80 shadow-2xl shadow-indigo-500/15 relative overflow-hidden"
    >
      {/* Decorative Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />

      {/* Card Header & Reset */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
              isTikTok
                ? "bg-slate-900 text-white"
                : "bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white"
            }`}
          >
            {isTikTok ? t.mediaPreview.tiktokLabel : t.mediaPreview.igLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.mediaPreview.noWatermark}
          </span>
        </div>

        {onReset && (
          <button
            onClick={onReset}
            className="text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-1"
          >
            {t.mediaPreview.downloadAnother}
          </button>
        )}
      </div>

      {/* Main Content Layout */}
      <div className="mt-6 flex flex-col sm:flex-row gap-6 items-start">
        {/* Media Thumbnail Container */}
        <div className="relative group w-full sm:w-56 shrink-0 aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950 shadow-md border border-slate-200/80 flex items-center justify-center p-1">
          <img
            src={imgSrc}
            alt={data.title}
            referrerPolicy="no-referrer"
            onError={() => setImgSrc(FALLBACK_THUMBNAIL)}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
            <span className="text-xs font-medium text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/10">
              {isPhoto ? (
                <>
                  <ImageIcon className="w-3 h-3 text-white" />
                  <span>{isCarousel ? `Carousel (${imagesList.length} Foto)` : "Foto"}</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-white" />
                  <span>{data.duration}</span>
                </>
              )}
            </span>
          </div>

          {isCarousel && (
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/10">
              <Layers className="w-3 h-3" />
              Carousel ({imagesList.length})
            </div>
          )}
        </div>

        {/* Media Details & Controls */}
        <div className="flex-1 flex flex-col justify-between w-full h-full min-h-[220px]">
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-snug line-clamp-2">
              {data.title}
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">@{data.author}</p>

            {/* Specs Tags */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <div className="bg-indigo-50/80 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-semibold border border-indigo-100 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                {data.quality}
              </div>
              <div className="bg-slate-100/80 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200/60">
                {data.size}
              </div>
              <div className="bg-slate-100/80 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200/60">
                {isPhoto ? (isCarousel ? "Carousel Gallery" : t.mediaPreview.photoFormat) : "MP4 Video"}
              </div>
            </div>

            {/* Carousel Slide Selector Bar */}
            {imagesList.length > 1 && (
              <div className="mt-4 p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
                <p className="text-xs font-semibold text-slate-600 mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-600" />
                    Pilih Slide Foto ({selectedImageIndex + 1} dari {imagesList.length})
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-1.5 max-h-24 overflow-y-auto">
                  {imagesList.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedImageIndex(idx);
                        setImgSrc(img);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                        selectedImageIndex === idx
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-sm scale-105"
                          : "bg-white text-slate-700 hover:bg-slate-100 border-slate-200"
                      }`}
                    >
                      Slide {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Download Buttons Section */}
          <div className="mt-6 flex flex-col gap-3">
            {downloading && (
              <div className="w-full bg-slate-100 rounded-xl p-3 border border-slate-200">
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <span>{t.mediaPreview.preparing}</span>
                  <span className="text-indigo-600 font-semibold">{downloadProgress}%</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-200 rounded-full"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {downloadCompleted && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full bg-emerald-50 text-emerald-700 text-xs font-medium p-3 rounded-xl border border-emerald-200 flex items-center gap-2"
              >
                <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.mediaPreview.completed}</span>
              </motion.div>
            )}

            <div className={`grid ${isPhoto && !data.audioUrl ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-2.5`}>
              <button
                onClick={() => handleDownload("hd")}
                disabled={downloading}
                className="w-full py-3.5 px-4 rounded-2xl btn-gradient text-white text-sm font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group disabled:opacity-75"
              >
                <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>
                  {isCarousel
                    ? `Unduh Slide ${selectedImageIndex + 1} HD`
                    : isPhoto
                    ? t.mediaPreview.downloadPhoto
                    : t.mediaPreview.downloadHd}
                </span>
              </button>

              {(!isPhoto || data.audioUrl) && (
                <button
                  onClick={() => handleDownload("audio")}
                  disabled={downloading}
                  className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  <Music className="w-4 h-4 text-pink-400" />
                  <span>{t.mediaPreview.downloadMp3}</span>
                </button>
              )}
            </div>

            <button
              onClick={handleCopy}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-medium transition-colors flex items-center justify-center gap-2 border border-slate-200/70"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-semibold">{t.mediaPreview.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t.mediaPreview.copyLink}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
