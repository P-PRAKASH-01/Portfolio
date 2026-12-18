"use client";

import React from "react";
import { motion } from "motion/react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-10 border-t border-[#14161F]/10 dark:border-white/10 bg-[#F6F2EA]/85 dark:bg-[#090A10]/90 backdrop-blur-md text-[#6B7080] dark:text-[#777984] font-mono text-xs transition-colors duration-300"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF7018]" />
          <span className="font-serif italic text-sm text-[#14161F] dark:text-white">Prakash P.</span>
          <span className="text-[#14161F]/20 dark:text-white/20">&mdash;</span>
          <span className="text-xs text-[#6B7080] dark:text-[#777984]">Full Stack Developer &amp; AIML</span>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <span>&copy; {new Date().getFullYear()} All rights reserved</span>
          <span className="hidden md:inline text-[#14161F]/20 dark:text-white/20">&bull;</span>
          <span className="hidden md:inline text-[#474B59] dark:text-[#B5B5BE]">Crafted with Next.js &amp; Motion</span>
        </div>
      </div>
    </motion.footer>
  );
}
