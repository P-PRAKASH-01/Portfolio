"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Cpu, Code2, Layers, Sparkles } from "lucide-react";
import { TIMELINE_MILESTONES } from "@/data/timeline";
import { EvolutionVisuals } from "./EvolutionVisuals";

const STAGE_ICONS = [Cpu, Code2, Layers, Sparkles] as const;

export function EngineeringEvolutionSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 65%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Always synchronize activeStage on scroll, regardless of reduced-motion preference
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const count = TIMELINE_MILESTONES.length;
    const nextStage = Math.min(
      count - 1,
      Math.max(0, Math.floor(latest * count))
    );
    setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
  });

  const currentMilestone = TIMELINE_MILESTONES[activeStage] ?? TIMELINE_MILESTONES[0];
  const ActiveIcon = STAGE_ICONS[activeStage] ?? Cpu;

  return (
    <section
      id="experience"
      className="py-24 sm:py-32 border-t border-[#14161F]/10 dark:border-white/10 bg-transparent text-[#14161F] dark:text-white relative overflow-x-clip"
      aria-label="Engineering Evolution Timeline"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 lg:mb-20">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
            <span>03</span>
            <span className="h-px w-8 bg-[#FF7018]/70" />
            <span>Engineering Evolution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#14161F] dark:text-white font-serif">
            From fundamentals to intelligent systems.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] max-w-2xl leading-relaxed">
            A progressive engineering journey across core hardware/CS foundations, software architecture, full-stack web delivery, and AI-driven systems.
          </p>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP PINNED SCROLLYTELLING STAGE (>= 1024px)                   */}
        {/* ================================================================= */}
        <div
          ref={trackRef}
          className="hidden lg:grid lg:grid-cols-12 gap-12 items-start relative"
        >
          {/* Left Column: Semantic Milestone Selection Buttons (5 cols) */}
          <div className="lg:col-span-5 space-y-6" role="list" aria-label="Engineering evolution milestones">
            {TIMELINE_MILESTONES.map((milestone, idx) => {
              const isActive = activeStage === idx;
              const StageIcon = STAGE_ICONS[idx] ?? Cpu;

              return (
                <div key={milestone.id} role="listitem">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${milestone.phase}: ${milestone.title}`}
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-left cursor-pointer rounded-2xl p-6 border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F2EA] dark:focus-visible:ring-offset-[#090A10] ${
                      isActive
                        ? "bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 border-[#FF7018]/60 shadow-technical-elevated"
                        : "bg-[#FFFDF9]/65 dark:bg-[#101116]/70 border-[#14161F]/10 dark:border-white/10 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FF7018]">
                        <StageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        {milestone.phase}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#6B7080] dark:text-[#777984]">
                        {milestone.year}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-[#14161F] dark:text-white mb-2">
                      {milestone.title}
                    </h3>

                    <p className="text-sm text-[#474B59] dark:text-[#B5B5BE] leading-relaxed mb-4">
                      {milestone.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {milestone.highlights.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/10 text-[#474B59] dark:text-[#B5B5BE]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column: Pinned Technical Visualization Stage (7 cols) */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#14161F]/12 dark:border-white/10 bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 backdrop-blur-md p-7 shadow-2xl relative overflow-hidden">
              {/* Top Progress Hairline */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#14161F]/10 dark:bg-white/10">
                <motion.div
                  className="h-full bg-[#FF7018] origin-left"
                  style={
                    shouldReduceMotion
                      ? { scaleX: (activeStage + 1) / TIMELINE_MILESTONES.length }
                      : { scaleX: smoothProgress }
                  }
                />
              </div>

              {/* Stage Header */}
              <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#14161F]/10 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/10 flex items-center justify-center text-[#FF7018]">
                    <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FF7018]">
                      {currentMilestone.phase}
                    </p>
                    <p className="font-serif text-lg font-semibold text-[#14161F] dark:text-white">
                      {currentMilestone.badge}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-2xl font-bold text-[#14161F] dark:text-white">
                  {currentMilestone.year}
                </span>
              </div>

              {/* Custom SVG Technical Schematic */}
              <div className="rounded-xl border border-[#14161F]/10 dark:border-white/10 bg-[#F6F2EA]/70 dark:bg-[#090A10]/80 p-4 min-h-[280px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="w-full"
                  >
                    <EvolutionVisuals
                      activeStage={activeStage}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Stage Selector Pills */}
              <div className="mt-5 pt-4 border-t border-[#14161F]/10 dark:border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="group" aria-label="Select engineering stage">
                  {TIMELINE_MILESTONES.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      aria-pressed={activeStage === idx}
                      aria-label={`Inspect ${m.phase}`}
                      className={`px-3 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] ${
                        activeStage === idx
                          ? "bg-[#FF7018] text-white font-semibold"
                          : "bg-[#F3EFE6] dark:bg-[#101116] text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-[#6B7080] dark:text-[#777984]">
                  Stage {activeStage + 1} of {TIMELINE_MILESTONES.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* MOBILE & TABLET NON-PINNED LINEAR EXPERIENCE (< 1024px)           */}
        {/* ================================================================= */}
        <div className="lg:hidden space-y-6">
          {TIMELINE_MILESTONES.map((milestone, idx) => {
            const StageIcon = STAGE_ICONS[idx] ?? Cpu;

            return (
              <motion.article
                key={milestone.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
                }
                className="rounded-2xl border border-[#14161F]/12 dark:border-white/10 bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 backdrop-blur-md p-5 sm:p-6 shadow-technical"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FF7018]">
                    <StageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    {milestone.phase}
                  </span>
                  <span className="font-mono text-base font-bold text-[#14161F] dark:text-white">
                    {milestone.year}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#14161F] dark:text-white mb-2">
                  {milestone.title}
                </h3>

                <p className="text-sm text-[#474B59] dark:text-[#B5B5BE] leading-relaxed mb-4">
                  {milestone.description}
                </p>

                <div className="rounded-xl border border-[#14161F]/10 dark:border-white/10 bg-[#F6F2EA]/70 dark:bg-[#090A10]/80 p-3 mb-4">
                  <EvolutionVisuals
                    activeStage={idx}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {milestone.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/10 text-[#474B59] dark:text-[#B5B5BE]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
