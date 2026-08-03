"use me";
"use client";

import { useState } from "react";
import {
  Download,
  Clipboard,
  Sparkles,
  CheckCircle2,
  Zap,
  ShieldCheck,
  AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";
import MediaPreviewCard, { MediaResultData } from "./MediaPreviewCard";
import { useLanguage } from "@/lib/LanguageContext";

export function isValidSocialUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  const tiktokRegex = /^https?:\/\/(www\.|vm\.|vt\.|m\.)?tiktok\.com\/.+/i;
  const igRegex = /^https?:\/\/(www\.)?(instagram\.com|instagr\.am)\/.+/i;
  return tiktokRegex.test(trimmed) || igRegex.test(trimmed);
}

export default function HeroSection() {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mediaResult, setMediaResult] = useState<MediaResultData | null>(null);

  // Sample data presets for instant demo testing
  const sampleMedia: Record<string, MediaResultData> = {
    tiktok: {
      url: "https://www.tiktok.com/@tiktok/video/7310050334196367403",
      platform: "tiktok",
      title: t.mediaPreview.sampleTiktokTitle,
      author: "tiktok_official",
      thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop",
      duration: "00:48",
      quality: "1080p Ultra HD",
      size: "18.4 MB",
      type: "video",
      videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      audioUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3",
    },
    instagram: {
      url: "https://www.instagram.com/reel/C3x9L7mSv2A/",
      platform: "instagram",
      title: t.mediaPreview.sampleIgTitle,
      author: "aesthetic_tokyo",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
      duration: "00:32",
      quality: "4K Full Quality",
      size: "24.1 MB",
      type: "reel",
      videoUrl: "https://media.w3.org/2010/05/sintel/trailer_hd.mp4",
      audioUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3",
    },
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        setErrorMsg(null);
      }
    } catch {
      // Fallback
    }
  };

  const handleProcessLink = async (overrideUrl?: string, isSampleDemo: boolean = false) => {
    const targetUrl = (overrideUrl || url).trim();

    if (!targetUrl) {
      setErrorMsg(t.hero.invalidUrl);
      return;
    }

    // URL Validation Check: Must be valid TikTok or Instagram link!
    if (!isValidSocialUrl(targetUrl)) {
      setErrorMsg(t.hero.invalidUrl);
      setMediaResult(null);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setMediaResult(null);

    if (isSampleDemo) {
      const isIg = targetUrl.includes("instagram.com");
      const sample = isIg ? sampleMedia.instagram : sampleMedia.tiktok;
      setMediaResult({
        ...sample,
        url: targetUrl,
      });
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/download?url=${encodeURIComponent(targetUrl)}`);
      const json = await res.json();

      if (res.ok && json.success && json.data) {
        setMediaResult({
          url: targetUrl,
          platform: json.data.platform,
          title: json.data.title,
          author: json.data.author,
          thumbnail: json.data.thumbnail,
          duration: json.data.duration,
          quality: json.data.quality,
          size: json.data.size,
          type: json.data.type,
          videoUrl: json.data.videoUrl || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
          audioUrl: json.data.audioUrl || "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3",
          images: json.data.images,
        });
      } else {
        setErrorMsg(json.error || t.hero.invalidUrl);
        setMediaResult(null);
      }
    } catch (err) {
      console.error("API error:", err);
      setErrorMsg("Gagal terhubung ke server. Silakan coba beberapa saat lagi.");
      setMediaResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex flex-col justify-center">
      {/* Background Gradient Mesh Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-[120px] pointer-events-none animate-blob-slow" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 rounded-full blur-[100px] pointer-events-none animate-blob-reverse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Top Product Hunt / Launch Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card bg-white/80 border border-indigo-100 shadow-sm text-xs font-semibold text-slate-700 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t.hero.versionBadge}</span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
        >
          {t.hero.headlineMain} <br className="hidden sm:block" />
          <span className="text-gradient">{t.hero.headlineSub}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Main Input Box & Converter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 max-w-2xl mx-auto"
        >
          <div className="glass-panel p-2.5 rounded-[28px] shadow-2xl shadow-indigo-500/15 border border-white/90 bg-white/85 flex flex-col sm:flex-row items-center gap-2">
            <div className="relative w-full flex items-center">
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleProcessLink()}
                placeholder={t.hero.placeholder}
                className="w-full pl-5 pr-20 py-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-transparent outline-none rounded-2xl"
              />
              <button
                onClick={handlePasteFromClipboard}
                type="button"
                className="absolute right-3 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-semibold text-slate-600 transition-colors flex items-center gap-1"
                title={t.hero.pasteBtn}
              >
                <Clipboard className="w-3.5 h-3.5" />
                <span>{t.hero.pasteBtn}</span>
              </button>
            </div>

            <button
              onClick={() => handleProcessLink()}
              disabled={isLoading}
              className="w-full sm:w-auto shrink-0 px-8 py-4 rounded-2xl btn-gradient text-white text-base font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t.hero.processing}</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 stroke-[2.5]" />
                  <span>{t.hero.downloadBtn}</span>
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3.5 text-xs sm:text-sm text-rose-600 bg-rose-50/90 p-3 rounded-2xl border border-rose-200 flex items-center justify-center gap-2 text-center shadow-sm font-medium"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* Quick Demo Links */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-400">{t.hero.sampleLabel}</span>
            <button
              type="button"
              onClick={() => {
                setUrl(sampleMedia.tiktok.url);
                setErrorMsg(null);
                handleProcessLink(sampleMedia.tiktok.url, true);
              }}
              className="hover:text-indigo-600 bg-white/70 hover:bg-white px-2.5 py-1 rounded-full border border-slate-200/60 transition-colors shadow-2xs"
            >
              {t.hero.sampleTiktok}
            </button>
            <button
              type="button"
              onClick={() => {
                setUrl(sampleMedia.instagram.url);
                setErrorMsg(null);
                handleProcessLink(sampleMedia.instagram.url, true);
              }}
              className="hover:text-pink-600 bg-white/70 hover:bg-white px-2.5 py-1 rounded-full border border-slate-200/60 transition-colors shadow-2xs"
            >
              {t.hero.sampleIg}
            </button>
          </div>
        </motion.div>

        {/* Media Preview Result Section */}
        {mediaResult && (
          <div className="mt-10">
            <MediaPreviewCard
              data={mediaResult}
              onReset={() => {
                setMediaResult(null);
                setUrl("");
                setErrorMsg(null);
              }}
            />
          </div>
        )}

        {/* Supported Platforms */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            {t.hero.supportedPlatforms}
          </span>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/80 border border-slate-200/60 shadow-sm text-sm font-semibold text-slate-800">
              <svg className="w-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512">
                <path d="M0 0h512v512H0z" fill="none" />
                <path fill="#26f4ee" fill-rule="evenodd" d="M345.2 0c8.2 70.4 50.4 120.1 118.7 124.5v66.8h-.4v-56.7C395.2 130.2 356 88.2 347.7 17.8h-72.3V314c10.4 133.3-93.4 137.3-133.2 86.7c46.6 29.1 122.3 10.2 113.3-104.5V0zM151 491c-40.8-8.4-78-32.8-99.8-68.5c-53-86.7-5.2-228 148.5-242.5v83.5h-.3v-62.6C56.9 223.6 42.6 376.6 82.1 440.3c15.2 24.5 40.2 41.8 68.9 50.7" />
                <path fill="#fb2c53" fill-rule="evenodd" d="M365.9 17.8c5.4 46 24 85.1 55.2 107.9c-42.3-16.3-67-53.7-73.4-107.9zm97.5 126.7c5.8 1.2 11.9 2.1 18.2 2.5v79.2C442 230 407.4 217 367 192.7l6.2 135.6c0 43.7.2 63.7-23.3 103.9c-52.6 90.2-147.3 97.3-211.4 54.4c83.8 34.6 210.6-7.4 210.3-158.3v-148c40.4 24.3 75 37.3 114.6 33.4zm-264 57.2q12.45-2.55 26.1-3.9v83.5c-33.3 5.5-54.4 15.7-64.3 34.6c-31.1 59.5 9 106.7 53.8 113.8c-52.1 8.7-113.2-44.2-76.8-113.8c9.9-18.9 27.9-29.1 61.2-34.6zm99-183.9h2.8z" />
                <path fill-rule="evenodd" d="M347.7 17.8c8.2 70.4 47.5 112.4 115.7 116.8v79.1c-39.6 3.9-74.2-9.1-114.6-33.4v148c.3 193.1-207.4 207.8-266.8 112c-39.5-63.7-25.2-216.7 117.3-239.4v80.4c-33.3 5.5-51.3 15.7-61.2 34.6c-61.1 116.8 152 186.3 137.2-1.9V17.8z" />
              </svg>

              <span>TikTok</span>
            </div>

            <div className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/80 border border-slate-200/60 shadow-sm text-sm font-semibold text-slate-800">
              <svg className="w-5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                <path d="M0 0h256v256H0z" fill="none" />
                <g fill="none">
                  <rect width="256" height="256" fill="url(#SVGKdMMobCR)" rx="60" />
                  <rect width="256" height="256" fill="url(#SVGqYUiQbXV)" rx="60" />
                  <path fill="#fff" d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396s-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5s6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355s22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334s-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334" />
                  <defs>
                    <radialGradient id="SVGKdMMobCR" cx="0" cy="0" r="1" gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#fd5" />
                      <stop offset=".1" stop-color="#fd5" />
                      <stop offset=".5" stop-color="#ff543e" />
                      <stop offset="1" stop-color="#c837ab" />
                    </radialGradient>
                    <radialGradient id="SVGqYUiQbXV" cx="0" cy="0" r="1" gradientTransform="rotate(78.68 -32.69 -16.937)scale(113.412 467.488)" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#3771c8" />
                      <stop offset=".128" stop-color="#3771c8" />
                      <stop offset="1" stop-color="#60f" stop-opacity="0" />
                    </radialGradient>
                  </defs>
                </g>
              </svg>

              <span>Instagram</span>
            </div>
          </div>
        </motion.div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-slate-200/50 max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 bg-white/60 py-2.5 px-4 rounded-2xl border border-white/80">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
            <span>{t.hero.trustBadges.hd}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 bg-white/60 py-2.5 px-4 rounded-2xl border border-white/80">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span>{t.hero.trustBadges.fast}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 bg-white/60 py-2.5 px-4 rounded-2xl border border-white/80">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>{t.hero.trustBadges.secure}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 bg-white/60 py-2.5 px-4 rounded-2xl border border-white/80">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
            <span>{t.hero.trustBadges.free}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
