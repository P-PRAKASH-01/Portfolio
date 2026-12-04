"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Terminal, Cpu, Wrench, Layers } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SkillLogo } from "./SkillLogo";

const AE_EASE = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "code-2":
        return <Terminal className="w-4 h-4 text-[#EA580C] dark:text-[#FF7018]" />;
      case "layers":
        return <Layers className="w-4 h-4 text-[#EA580C] dark:text-[#FF7018]" />;
      case "wrench":
        return <Wrench className="w-4 h-4 text-[#EA580C] dark:text-[#FF7018]" />;
      default:
        return <Cpu className="w-4 h-4 text-[#EA580C] dark:text-[#FF7018]" />;
    }
  };

  return (
    <motion.section
      id="skills"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: AE_EASE }}
      className="py-24 border-t border-[#14161F]/10 dark:border-white/10 bg-transparent"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
            <span>05</span>
            <span className="h-px w-8 bg-[#FF7018]/70" />
            <span>Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14161F] dark:text-white font-serif">
            Craft &amp; Technical Stack
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] max-w-2xl">
            Languages, frameworks, and tools used across interactive interfaces, backend architectures, and machine learning pipelines.
          </p>
        </div>

        {/* 3 Editorial Category Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const catIndex = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={category.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: AE_EASE }}
                className="group relative overflow-hidden bg-[#FFFDF9]/90 dark:bg-[#15161D]/95 backdrop-blur-md border border-[#14161F]/10 dark:border-white/10 hover:border-[#FF7018]/45 rounded-2xl p-6 shadow-technical hover:shadow-technical-elevated flex flex-col transition-all duration-300"
              >
                {/* Top AE Accent Hairline Draw on Card Hover */}
                <div className="pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-[#FF7018] transition-transform duration-500 group-hover:scale-x-100" />

                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#14161F]/10 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/10 flex items-center justify-center">
                      {getCategoryIcon(category.iconName)}
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#14161F] dark:text-white tracking-tight leading-none">
                        {category.title}
                      </h3>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984]">
                        {category.skills.length} Technologies
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#6B7080] dark:text-[#777984]">
                    {catIndex}
                  </span>
                </div>

                {/* Tactile Brand-Logo Skill Rows */}
                <div className="flex flex-col gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={shouldReduceMotion ? undefined : { x: 4, transition: { duration: 0.2, ease: AE_EASE } }}
                      className="group/item flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F3EFE6]/85 dark:bg-[#101116] border border-[#14161F]/8 dark:border-white/[0.06] hover:border-[#FF7018]/45 hover:bg-[#FFFDF9] dark:hover:bg-[#181A24] transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Brand Logo Well */}
                        <div className="w-9 h-9 rounded-lg bg-[#FFFDF9] dark:bg-[#15161D] border border-[#14161F]/10 dark:border-white/10 flex items-center justify-center flex-shrink-0 shadow-xs transition-transform duration-200 group-hover/item:scale-105">
                          <SkillLogo name={skill.tech} className="w-5 h-5" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#14161F] dark:text-white truncate">
                            {skill.tech}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B7080] dark:text-[#777984]">
                            {skill.name}
                          </p>
                        </div>
                      </div>

                      {/* Subtle Accent Dot */}
                      <span className="w-1.5 h-1.5 rounded-full bg-[#14161F]/15 dark:bg-white/15 group-hover/item:bg-[#FF7018] transition-colors flex-shrink-0 mr-1" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
