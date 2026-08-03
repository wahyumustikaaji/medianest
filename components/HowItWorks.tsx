"use me";
"use client";

import { Copy, Clipboard, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      number: "01",
      title: t.howItWorks.step01Title,
      subtitle: t.howItWorks.step01Desc,
      icon: Copy,
      lightColor: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      number: "02",
      title: t.howItWorks.step02Title,
      subtitle: t.howItWorks.step02Desc,
      icon: Clipboard,
      lightColor: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      number: "03",
      title: t.howItWorks.step03Title,
      subtitle: t.howItWorks.step03Desc,
      icon: Download,
      lightColor: "bg-cyan-50 text-cyan-600 border-cyan-100",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-slate-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            {t.howItWorks.title}
          </h2>
          <p className="text-base text-slate-600 mt-3 font-normal">
            {t.howItWorks.desc}
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-card bg-white p-8 rounded-[28px] relative flex flex-col justify-between group"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm group-hover:scale-110 transition-transform duration-300 ${step.lightColor}`}
                    >
                      <Icon className="w-7 h-7 stroke-[2.2]" />
                    </div>
                    <span className="text-3xl font-black text-slate-200 group-hover:text-indigo-200 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {step.subtitle}
                  </p>
                </div>

                {/* Footer Step Indicator */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-indigo-500 transition-colors">
                  <span>Step {step.number} of 03</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
