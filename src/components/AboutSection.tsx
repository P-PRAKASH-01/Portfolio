"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const ABOUT_HIGHLIGHTS = [
  "Pursuing B.Tech CSE (AI & ML) at KPR Institute of Engineering and Technology (KPRIET), Coimbatore.",
  "Built AI & ML systems and full-stack applications including Engine Twin, PrepHub, Farmer Pest Detection, and Sri Sai Garments.",
  "Active hackathon builder (CODIENYCH 1.0, SDG NGP AI Innovate) focused on Java, DSA, system design, and LLM integration.",
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="py-24 border-t border-[#14161F]/10 dark:border-white/10 bg-transparent relative"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
              <span>02</span>
              <span className="h-px w-8 bg-[#FF7018]/70" />
              <span>About</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14161F] dark:text-white font-serif mb-4">
              Crafting software with clarity &amp; purpose.
            </h2>
            <p className="text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] leading-relaxed mb-6">
              {PERSONAL_INFO.focus}
            </p>

            <div className="flex flex-wrap gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FFFDF9]/90 dark:bg-[#15161D] border border-[#14161F]/10 dark:border-white/10 text-[#474B59] dark:text-[#B5B5BE]">
                <GraduationCap className="w-3.5 h-3.5 text-[#FF7018]" />
                {PERSONAL_INFO.education}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FFFDF9]/90 dark:bg-[#15161D] border border-[#14161F]/10 dark:border-white/10 text-[#474B59] dark:text-[#B5B5BE]">
                <MapPin className="w-3.5 h-3.5 text-[#FF7018]" />
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* Right Editorial Card */}
          <div className="lg:col-span-7 bg-[#FFFDF9]/90 dark:bg-[#15161D]/95 backdrop-blur-md border border-[#14161F]/10 dark:border-white/10 rounded-2xl p-6 sm:p-8 shadow-technical">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#14161F]/10 dark:border-white/10">
              <span className="font-serif italic text-base text-[#14161F] dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF7018]" />
                Profile Summary
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984]">
                {PERSONAL_INFO.role}
              </span>
            </div>

            <ul className="space-y-4">
              {ABOUT_HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF7018] flex-shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
