"use client";

import React, { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "home", num: "01", label: "Overview" },
  { id: "projects", num: "02", label: "Selected Work" },
  { id: "experience", num: "03", label: "Evolution" },
  { id: "certificates", num: "04", label: "Credentials" },
  { id: "skills", num: "05", label: "Capabilities" },
  { id: "contact", num: "06", label: "Contact" },
] as const;

export function ChapterProgressNav() {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter progress"
      className="hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;

        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-current={isActive ? "location" : undefined}
            aria-label={`Jump to ${chapter.num} ${chapter.label}`}
            className="group relative flex items-center justify-end py-1.5 px-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018]"
          >
            <span
              className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md border border-[#14161F]/12 dark:border-white/10 bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#14161F] dark:text-white shadow-md opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
            >
              <span className="text-[#EA580C] dark:text-[#FF7018] mr-1">{chapter.num}</span>
              {chapter.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-1.5 rounded-full transition-all duration-200 ${
                isActive
                  ? "w-6 bg-[#FF7018]"
                  : "w-2 bg-[#14161F]/25 dark:bg-white/25 group-hover:w-4 group-hover:bg-[#FF7018]/70"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
