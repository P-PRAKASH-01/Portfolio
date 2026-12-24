"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { ProjectBook } from "@/types";
import { ProjectVisualStage } from "./ProjectVisualStage";

interface ProjectStageShowcaseProps {
  books: ProjectBook[];
  onOpen: (book: ProjectBook) => void;
}

function getArchitectureFlow(book: ProjectBook) {
  const steps = book.pages?.[2]?.content?.architectureSteps;
  if (steps && steps.length > 0) {
    return steps.map((s) => ({
      step: s.step,
      detail: s.detail,
      tag: s.tag,
    }));
  }
  return [{ step: "Architecture", detail: book.summary.architecture, tag: "FLOW" }];
}

export function ProjectStageShowcase({
  books,
  onOpen,
}: ProjectStageShowcaseProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Synchronize activeIndex with whichever project visual card is centered in viewport
  useEffect(() => {
    const elements = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-project-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [books.length]);

  const handleSelectProject = (idx: number) => {
    setActiveIndex(idx);
    const target = cardRefs.current[idx];
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const activeBook = books[activeIndex] ?? books[0];
  if (!activeBook) return null;

  const activeFlow = getArchitectureFlow(activeBook);

  return (
    <div>
      {/* ================================================================= */}
      {/* DESKTOP STICKY NARRATIVE + DYNAMIC VISUAL STAGE (>= 1024px)       */}
      {/* ================================================================= */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start relative">
        {/* Sticky Left Narrative (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#14161F]/12 dark:border-white/10 bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 backdrop-blur-md p-6 shadow-technical-elevated">
            {/* Project Index Pills */}
            <div
              className="flex flex-wrap items-center gap-1.5 pb-4 mb-5 border-b border-[#14161F]/10 dark:border-white/10"
              role="group"
              aria-label="Featured projects selector"
            >
              {books.map((book, idx) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => handleSelectProject(idx)}
                  aria-pressed={activeIndex === idx}
                  aria-label={`Select ${book.name}`}
                  className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] ${
                    activeIndex === idx
                      ? "bg-[#FF7018] text-white font-semibold"
                      : "bg-[#F3EFE6] dark:bg-[#101116] text-[#474B59] dark:text-[#B5B5BE] hover:text-[#14161F] dark:hover:text-white"
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7080] dark:text-[#777984]">
                {activeBook.volumeNumber}
              </span>
            </div>

            {/* Active Project Title & Tagline */}
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FF7018] mb-1.5">
              {activeBook.category}
            </p>
            <h3 className="font-serif text-2xl xl:text-3xl font-semibold text-[#14161F] dark:text-white leading-tight">
              {activeBook.name}
            </h3>
            <p className="mt-1.5 font-serif italic text-sm text-[#474B59] dark:text-[#B5B5BE]">
              {activeBook.tagline}
            </p>

            {/* Problem, Architecture Flow & Tech Stacks Used */}
            <div className="mt-5 space-y-4 border-t border-[#14161F]/10 dark:border-white/10 pt-4">
              {/* 1. Problem */}
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018]">
                  Problem
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#474B59] dark:text-[#B5B5BE]">
                  {activeBook.summary.problem}
                </p>
              </div>

              {/* 2. Architecture Flow */}
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018]">
                  Architecture Flow
                </h4>
                <ol className="mt-1.5 space-y-1.5">
                  {activeFlow.map((item, i) => (
                    <li
                      key={`${item.step}-${i}`}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#474B59] dark:text-[#B5B5BE]"
                    >
                      <span className="font-mono text-[10px] font-bold text-[#EA580C] dark:text-[#FF7018] mt-0.5 flex-shrink-0">
                        0{i + 1}
                      </span>
                      <span>
                        <strong className="font-semibold text-[#14161F] dark:text-white">
                          {item.step}:
                        </strong>{" "}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 3. Tech Stacks Used */}
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018]">
                  Tech Stacks Used
                </h4>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {activeBook.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full border border-[#14161F]/12 dark:border-white/10 bg-[#F3EFE6]/80 dark:bg-white/[0.04] font-mono text-[10px] text-[#474B59] dark:text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-5 pt-4 border-t border-[#14161F]/10 dark:border-white/10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpen(activeBook)}
                className="inline-flex items-center gap-2 rounded-md bg-[#FF7018] hover:bg-[#EA5E08] px-4 py-2 font-mono text-xs font-bold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] focus-visible:ring-offset-2"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Open case study
              </button>

              {activeBook.live && activeBook.live !== "none" && (
                <a
                  href={activeBook.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#14161F] dark:text-white/80 hover:text-[#EA580C] dark:hover:text-[#FF7018] transition-colors"
                >
                  Live <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href={activeBook.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#14161F] dark:text-white/80 hover:text-[#EA580C] dark:hover:text-[#FF7018] transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Dynamic Visual Stage Stack (7 cols) */}
        <div className="lg:col-span-7 space-y-16">
          {books.map((book, idx) => (
            <div
              key={book.id}
              data-project-index={idx}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
            >
              <ProjectVisualStage
                book={book}
                index={idx}
                isActive={activeIndex === idx}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* MOBILE & TABLET NON-PINNED SHOWCASE (< 1024px)                    */}
      {/* ================================================================= */}
      <div className="lg:hidden space-y-10">
        {books.map((book, idx) => {
          const flow = getArchitectureFlow(book);

          return (
            <motion.article
              key={book.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
              className="space-y-4"
            >
              <ProjectVisualStage
                book={book}
                index={idx}
                isActive={true}
              />

              <div className="rounded-2xl border border-[#14161F]/12 dark:border-white/10 bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 p-5 space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EA580C] dark:text-[#FF7018]">
                    {book.volumeNumber} · {book.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#14161F] dark:text-white">
                    {book.name}
                  </h3>
                  <p className="font-serif italic text-sm text-[#474B59] dark:text-[#B5B5BE]">
                    {book.tagline}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#14161F]/10 dark:border-white/10">
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018]">
                      Problem
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#474B59] dark:text-[#B5B5BE]">
                      {book.summary.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018]">
                      Architecture Flow
                    </h4>
                    <ol className="mt-1 space-y-1">
                      {flow.map((item, i) => (
                        <li
                          key={`${item.step}-${i}`}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#474B59] dark:text-[#B5B5BE]"
                        >
                          <span className="font-mono text-[10px] font-bold text-[#EA580C] dark:text-[#FF7018] mt-0.5 flex-shrink-0">
                            0{i + 1}
                          </span>
                          <span>
                            <strong className="font-semibold text-[#14161F] dark:text-white">
                              {item.step}:
                            </strong>{" "}
                            {item.detail}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018]">
                      Tech Stacks Used
                    </h4>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {book.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full border border-[#14161F]/12 dark:border-white/10 bg-[#F3EFE6]/80 dark:bg-white/[0.04] font-mono text-[10px] text-[#474B59] dark:text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#14161F]/10 dark:border-white/10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpen(book)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#FF7018] hover:bg-[#EA5E08] px-4 py-2 font-mono text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    Open case study
                  </button>
                  {book.live && book.live !== "none" && (
                    <a
                      href={book.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#14161F] dark:text-white/80 hover:text-[#EA580C]"
                    >
                      Live <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={book.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#14161F] dark:text-white/80 hover:text-[#EA580C]"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
