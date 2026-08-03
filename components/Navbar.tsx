"use me";
"use client";

import { useState, useEffect } from "react";
import { Globe, Menu, X, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Language } from "@/lib/translations";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages: Array<{ code: Language; label: string; flag: string }> = [
    { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "zh", label: "中文", flag: "🇨🇳" },
  ];

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  const navItems = [
    { name: t.nav.home, href: "#hero" },
    { name: t.nav.howItWorks, href: "#how-it-works" },
    { name: t.nav.features, href: "#features" },
    { name: t.nav.whyUs, href: "#why-us" },
    { name: t.nav.faq, href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 pb-2 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-[24px] transition-all duration-300 ${scrolled
          ? "glass-panel bg-white/80 py-3 px-6 shadow-lg border border-white/60"
          : "bg-white/40 backdrop-blur-md py-4 px-6 border border-white/30"
          }`}
      >
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <img
              src="/apple-touch-icon.png"
              alt="MediaNest Logo"
              className="w-10 h-10 rounded-2xl shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300 object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-900 flex items-center gap-1.5">
                MediaNest
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-sm">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white/80 rounded-full transition-all duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Language Selector Dropdown */}
          <div className="hidden md:flex items-center relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 text-slate-800 text-sm font-semibold shadow-sm hover:shadow transition-all duration-200"
              aria-label="Select Language"
            >
              <Globe className="w-4 h-4 text-indigo-600" />
              <span>{currentLangObj.flag} {currentLangObj.label}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${langDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-48 rounded-2xl glass-panel bg-white/95 p-1.5 shadow-xl border border-slate-200/80 z-50 flex flex-col gap-1"
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${lang === l.code
                        ? "bg-indigo-50 text-indigo-600 font-semibold"
                        : "text-slate-700 hover:bg-slate-100/70"
                        }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span>{l.label}</span>
                      </span>
                      {lang === l.code && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-2xl bg-white/80 border border-slate-200 text-slate-700 hover:text-indigo-600 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden pt-4 border-t border-slate-200/60 mt-3"
            >
              <div className="flex flex-col gap-2 pb-3">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-2xl transition-colors flex items-center justify-between"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                  </a>
                ))}

                {/* Language Switcher in Mobile Drawer */}
                <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-slate-400 uppercase px-4">
                    {t.nav.language}
                  </span>
                  <div className="grid grid-cols-3 gap-2 px-2">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setMobileMenuOpen(false);
                        }}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition-colors ${lang === l.code
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white text-slate-700 border-slate-200"
                          }`}
                      >
                        <span>{l.flag}</span>
                        <span>{l.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
