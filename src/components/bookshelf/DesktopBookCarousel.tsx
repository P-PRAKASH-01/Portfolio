"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ProjectBook } from "@/types";

interface DesktopBookCarouselProps {
  books: ProjectBook[];
  onOpen: (book: ProjectBook) => void;
}

const AE_EASE = [0.22, 1, 0.36, 1] as const;

interface DesktopBookCardProps {
  book: ProjectBook;
  index: number;
  isAnyHovered: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onOpen: (book: ProjectBook) => void;
  isDuplicate?: boolean;
}

function DesktopBookCard({
  book,
  index,
  isAnyHovered,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onOpen,
  isDuplicate = false,
}: DesktopBookCardProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const image = book.specimen?.image || book.image;

  return (
    <motion.div
      aria-hidden={isDuplicate ? true : undefined}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              y: isHovered ? -20 : 0,
              scale: isHovered ? 1.06 : isAnyHovered ? 0.96 : 1,
              opacity: isHovered ? 1 : isAnyHovered ? 0.62 : 1,
            }
      }
      transition={{ duration: 0.4, ease: AE_EASE }}
      className="relative flex-shrink-0 py-8 px-1"
      style={{
        perspective: "1300px",
        zIndex: isHovered ? 30 : 10,
      }}
    >
      <button
        type="button"
        tabIndex={isDuplicate ? -1 : 0}
        onClick={() => onOpen(book)}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        aria-label={`Open ${book.name} case study magazine`}
        className="group relative block w-[220px] xl:w-[235px] h-[310px] xl:h-[330px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] rounded-md"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Dynamic Under-Book Shadow & Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-[88%] h-8 rounded-full blur-xl transition-all duration-500"
          style={{
            background: isHovered
              ? `radial-gradient(circle, ${book.theme.accent}77 0%, rgba(0,0,0,0.85) 75%)`
              : "rgba(0,0,0,0.7)",
            opacity: isHovered ? 1 : 0.65,
            transform: isHovered ? "translateX(-50%) scale(1.1)" : "translateX(-50%) scale(0.95)",
          }}
        />

        {/* 3D Book Assembly (tilts on hover to reveal page thickness) */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotateY: isHovered ? -12 : -4,
                  rotateX: isHovered ? 3 : 0,
                }
          }
          transition={{ duration: 0.45, ease: AE_EASE }}
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Stacked Cream Page Edges */}
          <div
            aria-hidden="true"
            className="absolute inset-y-1.5 -right-2 left-2.5 rounded-r-md border border-[#E8DEC9]/75 shadow-lg"
            style={{
              transform: "translateZ(-12px) translateX(4px) translateY(2px)",
              background:
                "repeating-linear-gradient(0deg, #e7dfcf 0px, #fffdf7 1px, #d8cfbe 2px, #faf6eb 3px)",
            }}
          />

          {/* Hardcover Front Face */}
          <div
            className="relative w-full h-full rounded-l-[3px] rounded-r-[7px] border overflow-hidden flex flex-col justify-between transition-shadow duration-400"
            style={{
              background: book.theme.coverGradient,
              color: book.theme.coverText,
              borderColor: isHovered ? `${book.theme.accent}CC` : `${book.theme.accent}55`,
              boxShadow: isHovered
                ? `0 26px 48px -12px rgba(0,0,0,0.9), 0 0 30px -6px ${book.theme.accent}55, inset 2px 0 5px rgba(255,255,255,0.22)`
                : "0 16px 32px -10px rgba(0,0,0,0.8), inset 2px 0 4px rgba(255,255,255,0.14)",
            }}
          >
            {/* Left Spine Binding Groove */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-3.5 z-20 border-r border-white/15 pointer-events-none"
              style={{
                background: `linear-gradient(90deg, rgba(0,0,0,0.55) 0%, ${book.theme.spineBg}AA 38%, rgba(255,255,255,0.18) 56%, rgba(0,0,0,0.2) 100%)`,
              }}
            />

            {/* Linen Grain & Specular Hover Sheen */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 pointer-events-none opacity-15 mix-blend-soft-light"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(115deg, transparent 0, rgba(255,255,255,0.14) 1px, transparent 2px, transparent 5px)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-500"
              style={{
                opacity: isHovered ? 1 : 0.45,
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.2) 0%, transparent 32%, transparent 72%, rgba(0,0,0,0.28) 100%)",
              }}
            />

            {/* Cover Editorial Layout */}
            <div className="relative z-10 flex flex-col h-full pl-6 pr-4 py-4">
              {/* Top Index & Category */}
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/70">
                <span className="font-bold" style={{ color: book.theme.accent }}>
                  {book.volumeNumber}
                </span>
                <span className="truncate opacity-80">{book.category.split(" ")[0]}</span>
              </div>

              {/* Cover Specimen Artwork */}
              <div className="relative h-[108px] xl:h-[118px] mt-3.5 overflow-hidden rounded-[3px] border border-white/25 shadow-md">
                <Image
                  src={image}
                  alt={isDuplicate ? "" : book.name}
                  fill
                  sizes="220px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10" />
              </div>

              {/* Title, Tagline & Hover Action */}
              <div className="mt-auto pt-3">
                <span
                  className="block h-[2px] w-9 rounded-full mb-2 transition-all duration-300 group-hover:w-14"
                  style={{ backgroundColor: book.theme.accent }}
                />
                <h4 className="font-serif text-lg xl:text-xl font-semibold leading-tight tracking-tight line-clamp-2">
                  {book.name}
                </h4>
                <p className="mt-1 text-[11px] text-white/65 line-clamp-1">
                  {book.tagline}
                </p>

                {/* Hover Action Indicator */}
                <div
                  className={`mt-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] transition-all duration-300 ${
                    isHovered
                      ? "opacity-100 translate-y-0 text-white"
                      : "opacity-60 translate-y-0.5 text-white/60"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3 h-3" style={{ color: book.theme.accent }} />
                    <span>{isHovered ? "Open Volume" : `Edition ${String(index + 1).padStart(2, "0")}`}</span>
                  </span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      isHovered ? "translate-x-0.5 -translate-y-0.5 text-[#FF7018]" : ""
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
}

export function DesktopBookCarousel({ books, onOpen }: DesktopBookCarouselProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  if (books.length === 0) return null;

  const shouldLoop = books.length >= 3;

  if (!shouldLoop) {
    return (
      <div className="hidden lg:flex items-center justify-center gap-8 py-6">
        {books.map((book, index) => (
          <DesktopBookCard
            key={book.id}
            book={book}
            index={index}
            isAnyHovered={hoveredKey !== null}
            isHovered={hoveredKey === book.id}
            onHoverStart={() => setHoveredKey(book.id)}
            onHoverEnd={() => setHoveredKey(null)}
            onOpen={onOpen}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className="hidden lg:block relative w-full overflow-hidden py-4"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Engineering volumes showcase"
    >
      {/* Seamless Auto-Scrolling Horizontal Marquee Track (Pauses cleanly on hover/focus) */}
      <div className="desktop-book-marquee flex w-max items-center">
        {/* Track A */}
        <div className="flex items-center gap-7 pr-7">
          {books.map((book, index) => {
            const key = `a-${book.id}`;
            return (
              <DesktopBookCard
                key={key}
                book={book}
                index={index}
                isAnyHovered={hoveredKey !== null}
                isHovered={hoveredKey === key}
                onHoverStart={() => setHoveredKey(key)}
                onHoverEnd={() => setHoveredKey(null)}
                onOpen={onOpen}
              />
            );
          })}
        </div>

        {/* Track B (Seamless Duplicate) */}
        <div className="flex items-center gap-7 pr-7" aria-hidden="true">
          {books.map((book, index) => {
            const key = `b-${book.id}`;
            return (
              <DesktopBookCard
                key={key}
                book={book}
                index={index}
                isAnyHovered={hoveredKey !== null}
                isHovered={hoveredKey === key}
                onHoverStart={() => setHoveredKey(key)}
                onHoverEnd={() => setHoveredKey(null)}
                onOpen={onOpen}
                isDuplicate
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
