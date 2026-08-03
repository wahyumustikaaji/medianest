"use me";
"use client";

import { Zap, ShieldCheck, MousePointerClick, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const cardStyles = [
    {
      icon: Zap,
      bgLight: "bg-amber-50 border-amber-100 text-amber-600",
    },
    {
      icon: ShieldCheck,
      bgLight: "bg-indigo-50 border-indigo-100 text-indigo-600",
    },
    {
      icon: MousePointerClick,
      bgLight: "bg-cyan-50 border-cyan-100 text-cyan-600",
    },
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-slate-50/70 border-y border-slate-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            {t.whyUs.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-3">
            {t.whyUs.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal">
            {t.whyUs.desc}
          </p>
        </div>

        {/* 3 Premium Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {t.whyUs.cards.map((item, idx) => {
            const style = cardStyles[idx] || cardStyles[0];
            const Icon = style.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-card bg-white p-8 rounded-[28px] border border-slate-200/80 hover:border-indigo-500/30 flex flex-col justify-between group shadow-xl shadow-slate-200/50"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${style.bgLight} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 stroke-[2.2]" />
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mt-1">
                    {item.subtitle}
                  </p>

                  <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-2.5">
                    {item.highlights.map((point) => (
                      <div key={point} className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                        <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
