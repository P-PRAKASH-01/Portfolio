"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <motion.footer
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
      }
      className="py-14 border-t border-[#14161F]/10 dark:border-white/10 bg-[#F6F2EA]/85 dark:bg-[#090A10]/90 backdrop-blur-md text-[#6B7080] dark:text-[#777984] transition-colors duration-300"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Closing Statement & Primary Links */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018] mb-2">
              Closing Note
            </p>
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#14161F] dark:text-white leading-snug">
              Engineered from first principles &mdash; open to impactful software &amp; AI roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 bg-[#FFFDF9]/90 dark:bg-[#15161D] hover:border-[#FF7018] text-[#14161F] dark:text-white font-mono text-xs transition-all duration-200 hover:-translate-y-0.5"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF7018]" aria-hidden="true" />
              <span>Contact</span>
            </a>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 bg-[#FFFDF9]/90 dark:bg-[#15161D] hover:border-[#FF7018] text-[#14161F] dark:text-white font-mono text-xs transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 fill-current"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 bg-[#FFFDF9]/90 dark:bg-[#15161D] hover:border-[#FF7018] text-[#14161F] dark:text-white font-mono text-xs transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 fill-current text-[#0A66C2] dark:text-[#38BDF8]"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#14161F]/15 dark:border-white/10 hover:border-[#FF7018] text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white font-mono text-xs transition-all duration-200 hover:-translate-y-0.5"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="pt-6 border-t border-[#14161F]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7018]" />
            <span className="font-serif italic text-sm text-[#14161F] dark:text-white">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[#14161F]/20 dark:text-white/20">&mdash;</span>
            <span className="text-xs text-[#6B7080] dark:text-[#777984]">
              {PERSONAL_INFO.role}
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs">
            <span>&copy; {new Date().getFullYear()} All rights reserved</span>
            <span className="hidden md:inline text-[#14161F]/20 dark:text-white/20">
              &bull;
            </span>
            <span className="hidden md:inline text-[#474B59] dark:text-[#B5B5BE]">
              Crafted with Next.js &amp; Motion
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
