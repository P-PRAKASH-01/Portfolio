"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const aeEase = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);

  // Normalized pointer coordinates (-0.5 to 0.5) for GPU-composited light & 3D tilt
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.5 });

  // Cursor-reactive ambient spotlight translation (GPU transform only)
  const lightX = useTransform(smoothX, [-0.5, 0.5], ["-14%", "14%"]);
  const lightY = useTransform(smoothY, [-0.5, 0.5], ["-14%", "14%"]);

  // Subtle CSS 3D tilt for the portrait specimen frame
  const cardRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const cardRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  // Subtle parallax depth for registration marks & colophon
  const depthLayerX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const depthLayerY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  // Scroll-linked transition into Chapter 02
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.85, 0.25]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 sm:py-28 overflow-x-clip bg-technical-grid"
    >
      {/* Cursor-Reactive Ambient Light Layer (GPU transform only, no state updates) */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: lightX, y: lightY }}
          className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center overflow-hidden"
        >
          <div
            className="w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full opacity-25 dark:opacity-20 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,112,24,0.32) 0%, rgba(255,112,24,0.08) 45%, transparent 72%)",
            }}
          />
        </motion.div>
      )}

      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Statement (7 cols) */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: contentY, opacity: contentOpacity }
            }
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Availability Pill */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: aeEase }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#14161F]/15 dark:border-white/10 bg-[#FFFDF9]/85 dark:bg-[#15161D]/80 text-[#474B59] dark:text-[#B5B5BE] text-xs font-medium tracking-wide mb-7 w-fit backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                {!shouldReduceMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7018] opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7018]" />
              </span>
              <span>{PERSONAL_INFO.status}</span>
            </motion.div>

            {/* Editorial Headline with AE Baseline Mask Reveal */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-extrabold tracking-tight text-[#14161F] dark:text-white leading-[1.08] mb-6">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.08, ease: aeEase }}
                >
                  Engineering web &amp;
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block font-serif italic font-semibold text-[#EA580C] dark:text-[#FF7018] drop-shadow-[0_0_24px_rgba(255,112,24,0.25)]"
                  initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.18, ease: aeEase }}
                >
                  intelligent systems.
                </motion.span>
              </span>
            </h1>

            {/* Graphic Hairline Rule Draw */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.28, ease: aeEase }}
              className="h-px w-20 origin-left bg-[#FF7018]/80 mb-6"
            />

            {/* Body Description */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: aeEase }}
              className="text-base sm:text-lg text-[#474B59] dark:text-[#B5B5BE] mb-9 max-w-xl leading-relaxed font-medium dark:font-normal"
            >
              {PERSONAL_INFO.focus}
            </motion.p>

            {/* Actions Row */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: aeEase }}
              className="flex flex-wrap items-center gap-3.5 mb-12"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#FF7018] hover:bg-[#EA5E08] text-white text-xs font-semibold tracking-wide transition-all shadow-[0_0_22px_rgba(255,112,24,0.35)] transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#14161F]/20 dark:border-white/15 hover:border-[#14161F]/40 dark:hover:border-white/35 bg-[#FFFDF9]/75 dark:bg-transparent text-[#14161F] dark:text-white text-xs font-semibold tracking-wide hover:bg-[#FFFDF9] dark:hover:bg-white/5 transition-all transform hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm"
              >
                <span>Get in Touch</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                download="Prakash_P.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#14161F]/15 dark:border-white/10 bg-[#FFFDF9]/85 dark:bg-[#15161D]/70 hover:border-[#FF7018]/50 text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white text-xs font-medium tracking-wide transition-all transform hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm"
              >
                <Download className="w-3.5 h-3.5 text-[#FF7018]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </motion.div>

            {/* Editorial Metric Bar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: aeEase }}
              className="grid grid-cols-3 gap-6 border-t border-[#14161F]/15 dark:border-white/10 pt-6 max-w-md"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-serif font-semibold text-[#14161F] dark:text-white">
                  {PERSONAL_INFO.stats.projects}
                </p>
                <p className="text-xs text-[#6B7080] dark:text-[#777984] mt-0.5">
                  Projects
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-serif font-semibold text-[#14161F] dark:text-white">
                  {PERSONAL_INFO.stats.hackathons}
                </p>
                <p className="text-xs text-[#6B7080] dark:text-[#777984] mt-0.5">
                  Hackathons
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-serif italic font-semibold text-[#EA580C] dark:text-[#FF7018]">
                  {PERSONAL_INFO.stats.focusArea}
                </p>
                <p className="text-xs text-[#6B7080] dark:text-[#777984] mt-0.5">
                  Specialization
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Art-Directed Portrait Frame with CSS 3D Depth (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={
              shouldReduceMotion
                ? undefined
                : { y: frameY, perspective: 1100 }
            }
            transition={{ duration: 0.85, delay: 0.15, ease: aeEase }}
            className="lg:col-span-5 flex justify-center"
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: cardRotateX,
                      rotateY: cardRotateY,
                      transformStyle: "preserve-3d",
                    }
              }
              className="w-full max-w-md bg-[#FFFDF9]/90 dark:bg-[#15161D]/90 backdrop-blur-md border border-[#14161F]/12 dark:border-white/10 rounded-xl p-5 shadow-2xl relative group will-change-transform"
            >
              {/* Graphic Crop / Registration Marks with subtle 3D offset */}
              <motion.div
                aria-hidden="true"
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: depthLayerX, y: depthLayerY, transform: "translateZ(18px)" }
                }
                className="pointer-events-none absolute inset-0"
              >
                <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t border-l border-[#FF7018]/70" />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t border-r border-[#FF7018]/70" />
                <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b border-l border-[#FF7018]/70" />
                <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b border-r border-[#FF7018]/70" />
              </motion.div>

              {/* Editorial Caption Header */}
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#14161F]/10 dark:border-white/10 text-xs">
                <span className="font-serif italic text-sm text-[#14161F] dark:text-white/90">
                  {PERSONAL_INFO.name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#6B7080] dark:text-[#777984]">
                  {PERSONAL_INFO.location}
                </span>
              </div>

              {/* Portrait Image Frame with AE Clip-Path Wipe */}
              <motion.div
                initial={shouldReduceMotion ? false : { clipPath: "inset(0 100% 0 0)", scale: 1.05 }}
                animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
                transition={{ duration: 1.0, delay: 0.25, ease: aeEase }}
                className="relative aspect-[4/4.2] w-full rounded-lg overflow-hidden bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/10"
              >
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A10]/30 dark:from-[#090A10]/45 via-transparent to-transparent" />
              </motion.div>

              {/* Refined Discipline Colophon */}
              <div className="mt-4 pt-3.5 border-t border-[#14161F]/10 dark:border-white/10 flex items-center justify-between text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984]">
                    Role
                  </p>
                  <p className="font-medium text-[#14161F] dark:text-white mt-0.5">
                    {PERSONAL_INFO.role}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984]">
                    Education
                  </p>
                  <p className="font-medium text-[#EA580C] dark:text-[#FF7018] mt-0.5">
                    {PERSONAL_INFO.education}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: indicatorOpacity }}
        className="mt-10 sm:mt-0 sm:absolute sm:bottom-7 sm:left-1/2 sm:-translate-x-1/2 flex justify-center z-10"
      >
        <a
          href="#projects"
          aria-label="Scroll to next section"
          className="group inline-flex flex-col items-center gap-2 text-[#6B7080] dark:text-[#777984] hover:text-[#EA580C] dark:hover:text-[#FF7018] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] rounded-md px-3 py-1.5"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Scroll
          </span>
          <span className="relative flex h-6 w-px bg-[#14161F]/15 dark:bg-white/15 overflow-hidden">
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ y: ["-100%", "200%"] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-full h-1/2 bg-[#FF7018]"
              />
            )}
          </span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
