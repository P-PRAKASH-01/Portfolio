"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Library, Filter } from "lucide-react";
import { PROJECT_BOOKS } from "@/data/projectBooks";
import { ProjectBook } from "@/types";
import { DesktopBookCarousel } from "./DesktopBookCarousel";
import { MobileBookCarousel } from "./MobileBookCarousel";
import { MagazineReader } from "./MagazineReader";
import { CinematicProjectShowcase } from "./CinematicProjectShowcase";

type BookshelfStage = "BROWSING" | "READING";

export function BookshelfView() {
  const [activeBook, setActiveBook] = useState<ProjectBook | null>(null);
  const [stage, setStage] = useState<BookshelfStage>("BROWSING");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  // Default to index 3 (Weather Comfort) so Left = Farmer Pest (-30deg), Center = Weather Comfort (0deg), Right = Garments (+30deg)
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number>(3);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateViewport = () => setIsDesktopViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setMobileActiveIndex(category === "All" ? 3 : 0);
  };

  const categories = [
    "All",
    "Web Engineering",
    "AI & Machine Learning",
    "Aerospace Simulation",
    "Environmental Systems",
    "E-Commerce Systems",
  ];

  const filteredBooks =
    activeCategory === "All"
      ? PROJECT_BOOKS
      : PROJECT_BOOKS.filter((b) => b.category === activeCategory);

  // Directly open magazine on book click
  const handleExtractBook = (book: ProjectBook) => {
    setActiveBook(book);
    setStage("READING");
  };

  // Return to Bookshelf
  const handleCloseAll = () => {
    setActiveBook(null);
    setStage("BROWSING");
  };

  // Switch to Next Volume in the library
  const handleNextVolume = () => {
    if (!activeBook) return;
    const currentIndex = PROJECT_BOOKS.findIndex((b) => b.id === activeBook.id);
    const nextIndex = (currentIndex + 1) % PROJECT_BOOKS.length;
    setActiveBook(PROJECT_BOOKS[nextIndex]);
  };

  // Switch to Previous Volume in the library
  const handlePrevVolume = () => {
    if (!activeBook) return;
    const currentIndex = PROJECT_BOOKS.findIndex((b) => b.id === activeBook.id);
    const prevIndex = (currentIndex - 1 + PROJECT_BOOKS.length) % PROJECT_BOOKS.length;
    setActiveBook(PROJECT_BOOKS[prevIndex]);
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-24 border-t border-[#14161F]/10 dark:border-white/10 bg-transparent text-[#14161F] dark:text-white relative overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 50% 16%, rgba(255,112,24,0.08) 0%, transparent 48%)",
      }}
    >
      {/* Subtle Top Lamp Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#FF7018]/[0.06] blur-[130px] pointer-events-none" />

      <div className="max-w-editorial mx-auto px-4 sm:px-6 md:px-8 lg:px-10 relative z-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
              <span>04</span>
              <span className="h-px w-8 bg-[#FF7018]/70" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#14161F] dark:text-white font-serif">
              Built with intent<span className="text-[#FF7018]">.</span>
            </h2>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 h-px w-24 origin-left bg-[#FF7018]"
            />
            <p className="mt-5 text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] max-w-2xl leading-relaxed">
              A closer look at selected work, the problems each project addresses, and the tools behind it.
            </p>
          </div>
        </div>

        <CinematicProjectShowcase books={PROJECT_BOOKS} onOpen={handleExtractBook} />

        <div className="mt-24 border-t border-[#14161F]/10 dark:border-white/10 pt-12 sm:mt-32 sm:pt-16">
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
              <span>Library</span>
              <span className="h-px w-8 bg-[#FF7018]/70" />
              <span>Case Study Monographs</span>
            </div>
            <h3 className="font-serif text-3xl font-semibold tracking-tight text-[#14161F] dark:text-white sm:text-4xl">
              Engineering Volumes
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#474B59] dark:text-[#B5B5BE] sm:text-base">
              Extended architecture notes, visual plates, and technical retrospectives for each project.
            </p>
          </div>

        {/* Category Filter Pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 hide-scrollbar"
          aria-label="Filter project volumes by domain"
        >
          <div className="flex items-center gap-1.5 text-xs text-[#6B7080] dark:text-[#777984] mr-2 flex-shrink-0">
            <Filter className="w-3.5 h-3.5" />
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-3 py-1.5 rounded-md font-mono text-xs whitespace-nowrap transition-all duration-150 cursor-pointer ${
                activeCategory === category
                  ? "bg-[#FF7018] text-white font-bold shadow-[0_0_15px_rgba(255,112,24,0.4)]"
                  : "bg-[#FFFDF9]/85 dark:bg-white/5 text-[#474B59] dark:text-stone-300 hover:text-[#14161F] dark:hover:text-white border border-[#14161F]/12 dark:border-white/10 hover:border-[#FF7018]/40"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Mobile & Tablet (< 1024px): Dedicated 3D Curved Book Carousel */}
        {isDesktopViewport === false && (
          <MobileBookCarousel
            books={filteredBooks}
            activeIndex={mobileActiveIndex}
            onActiveIndexChange={setMobileActiveIndex}
            onOpen={handleExtractBook}
          />
        )}

        {/* Desktop (1024px+): Automatic Horizontal 3D Book Carousel */}
        {isDesktopViewport === true && (
          <DesktopBookCarousel
            books={filteredBooks}
            onOpen={handleExtractBook}
          />
        )}

        {/* Shelf Ledger Information Bar (Desktop only) */}
        <div className="mt-2 hidden border-t border-[#14161F]/10 dark:border-white/10 pt-4 text-xs text-[#6B7080] dark:text-[#777984] lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="flex items-center gap-2">
            <Library className="w-3.5 h-3.5 text-[#FF7018]" />
            <span>{PROJECT_BOOKS.length} Engineering Case Studies</span>
          </div>
          <div className="text-[11px]">
            <span>2024 &mdash; 2026</span>
          </div>
        </div>
        </div>
      </div>

      {/* Full-Screen Interactive 3D FlipBook Digital Magazine */}
      {stage === "READING" && activeBook && (
        <MagazineReader
          book={activeBook}
          onClose={handleCloseAll}
          onNextVolume={handleNextVolume}
          onPrevVolume={handlePrevVolume}
        />
      )}
    </motion.section>
  );
}
