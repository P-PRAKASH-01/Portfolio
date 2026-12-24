"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { num: "01", label: "Overview", href: "#home" },
  { num: "02", label: "Work", href: "#projects" },
  { num: "03", label: "Evolution", href: "#experience" },
  { num: "04", label: "Credentials", href: "#certificates" },
  { num: "05", label: "Capabilities", href: "#skills" },
  { num: "06", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.replace("#", ""))
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
      }
      className="fixed w-full z-50 top-0 fieldnote-nav transition-colors duration-200"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Editorial Monogram */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-md bg-[#FFFDF9] dark:bg-[#15161D] text-[#14161F] dark:text-white flex items-center justify-center font-serif italic font-semibold text-lg border border-[#14161F]/15 dark:border-white/15 transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF7018]/60 shadow-xs">
              P<span className="text-[#FF7018]">.</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-[#14161F] dark:text-white">
                Prakash P.
              </span>
              <span className="text-[10px] font-mono tracking-[0.14em] text-[#6B7080] dark:text-[#777984] uppercase">
                Full Stack &amp; AIML
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            <div className="flex items-center gap-1 text-xs font-medium">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-3 py-1.5 rounded-md transition-colors duration-200 ${
                      isActive
                        ? "text-[#14161F] dark:text-white font-semibold"
                        : "text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "nav-active-pill"}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="absolute inset-0 rounded-md bg-[#14161F]/[0.06] dark:bg-white/[0.07] border border-[#FF7018]/45 -z-10"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="h-4 w-px bg-[#14161F]/15 dark:bg-white/10" aria-hidden="true" />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-md border border-[#14161F]/15 dark:border-white/10 hover:border-[#FF7018]/50 bg-[#FFFDF9] dark:bg-[#15161D] flex items-center justify-center text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white transition-colors cursor-pointer"
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#FF7018]" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            {/* Let's Talk CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#FF7018] hover:bg-[#EA5E08] text-white text-xs font-semibold tracking-wide transition-all shadow-[0_0_18px_rgba(255,112,24,0.28)] transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </a>
          </nav>

          {/* Mobile & Tablet Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-[#12141D] flex items-center justify-center text-slate-600 dark:text-slate-400"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-[#12141D] flex items-center justify-center text-slate-600 dark:text-slate-400"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#14161F]/5 dark:bg-white/5"
      >
        <motion.div
          className="h-full bg-[#FF7018] origin-left"
          style={{
            scaleX: shouldReduceMotion ? scrollYProgress : smoothScrollProgress,
          }}
        />
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#14161F]/10 dark:border-white/10 bg-[#F6F2EA] dark:bg-[#090A10] px-4 pt-3 pb-6 shadow-2xl">
          <nav className="flex flex-col space-y-1 font-mono text-sm" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-md text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white hover:bg-[#14161F]/5 dark:hover:bg-white/5 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#6B7080] dark:text-[#777984]">{item.num}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 px-3 py-3 rounded-md bg-[#FF7018] hover:bg-[#EA5E08] text-white text-xs font-semibold text-center flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,112,24,0.35)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
