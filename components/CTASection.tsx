"use me";
"use client";

import { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function CTASection() {
  const { t } = useLanguage();
  const [ctaUrl, setCtaUrl] = useState("");

  const handleCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ctaUrl.trim()) return;
    const heroInput = document.querySelector("#hero input") as HTMLInputElement;
    if (heroInput) {
      heroInput.value = ctaUrl;
      heroInput.focus();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-20 relative overflow-hidden bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-500/25"
        >
          {/* Ambient Lighting Accents */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-pink-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold uppercase tracking-wider mb-6 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" /> {t.cta.badge}
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {t.cta.title}
            </h2>
            <p className="text-white/80 text-base sm:text-lg mt-4 font-normal max-w-lg mx-auto">
              {t.cta.desc}
            </p>

            {/* Quick Link Input */}
            <form onSubmit={handleCtaSubmit} className="mt-8 max-w-xl mx-auto">
              <div className="p-2 bg-white/10 backdrop-blur-xl rounded-[24px] border border-white/30 flex flex-col sm:flex-row items-center gap-2">
                <input
                  type="text"
                  value={ctaUrl}
                  onChange={(e) => setCtaUrl(e.target.value)}
                  placeholder={t.cta.placeholder}
                  className="w-full px-5 py-3.5 text-sm sm:text-base text-white placeholder:text-white/60 bg-transparent outline-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 px-7 py-3.5 rounded-2xl bg-white text-indigo-600 font-bold text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/10 group"
                >
                  <span>{t.cta.button}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
