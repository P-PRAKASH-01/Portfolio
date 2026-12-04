"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
  MotionValue,
} from "motion/react";
import { BookOpen } from "lucide-react";
import { ProjectBook } from "@/types";

interface MobileBookCarouselProps {
  books: ProjectBook[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onOpen: (book: ProjectBook) => void;
}

/**
 * Computes the shortest signed circular offset from `virtualIndex` to `itemIndex`.
 * For 3+ books, wraps seamlessly across the array boundary so books travel along an endless arc.
 */
function getWrappedOffset(itemIndex: number, virtualIndex: number, total: number): number {
  if (total <= 1) return 0;
  if (total === 2) return itemIndex - virtualIndex;

  let offset = (((itemIndex - virtualIndex) % total) + total) % total;
  if (offset > total / 2) {
    offset -= total;
  }
  return offset;
}

interface ArcBookItemProps {
  book: ProjectBook;
  index: number;
  total: number;
  virtualIndex: MotionValue<number>;
  activeIndex: number;
  arcSpreadX: number;
  arcDropY: number;
  isDragging: boolean;
  isOpening: boolean;
  shouldReduceMotion: boolean;
  onSelectSide: (index: number) => void;
  onOpenCenter: (book: ProjectBook) => void;
}

function ArcBookItem({
  book,
  index,
  total,
  virtualIndex,
  activeIndex,
  arcSpreadX,
  arcDropY,
  isDragging,
  isOpening,
  shouldReduceMotion,
  onSelectSide,
  onOpenCenter,
}: ArcBookItemProps) {
  const image = book.specimen?.image || book.image;
  const isCenter = index === activeIndex;

  // Real-time continuous interpolation along the curved 3D arc
  const offset = useTransform(virtualIndex, (v) => getWrappedOffset(index, v, total));

  const x = useTransform(offset, (o) => o * arcSpreadX);
  const y = useTransform(offset, (o) => {
    const absO = Math.min(Math.abs(o), 2.2);
    return Math.pow(absO, 1.55) * arcDropY;
  });
  const rotateZ = useTransform(offset, [-2, -1, 0, 1, 2], [-50, -30, 0, 30, 50]);
  const rotateY = useTransform(offset, [-2, -1, 0, 1, 2], [22, 12, -5, -16, -24]);
  const scale = useTransform(offset, [-2, -1, 0, 1, 2], [0.58, 0.78, 1, 0.78, 0.58]);
  const opacity = useTransform(offset, [-2, -1.55, -1, 0, 1, 1.55, 2], [0, 0.35, 0.88, 1, 0.88, 0.35, 0]);
  const zIndex = useTransform(offset, (o) => Math.max(1, Math.round(30 - Math.abs(o) * 14)));
  const pointerEvents = useTransform(offset, (o) => (Math.abs(o) <= 1.35 ? "auto" : "none"));

  // Subtle staggered floating phase per book
  const floatAmplitude = isCenter ? -8 : -5;
  const floatDelay = isCenter ? 0 : index % 2 === 0 ? 0.85 : 1.65;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDragging) return;
    if (isCenter) {
      onOpenCenter(book);
    } else {
      onSelectSide(index);
    }
  };

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ transformStyle: "preserve-3d", zIndex: isCenter ? 30 : 15 }}
    >
      <motion.div
        style={{
          x,
          y,
          rotateZ,
          rotateY,
          scale,
          opacity,
          zIndex,
          pointerEvents,
          transformStyle: "preserve-3d",
        }}
        className="arc-book-slot select-none"
      >
      {/* Idle Floating Layer (pauses during drag or reduced motion) */}
      <motion.div
        animate={
          shouldReduceMotion || isDragging || isOpening
            ? { y: 0 }
            : { y: [0, floatAmplitude, 0] }
        }
        transition={
          shouldReduceMotion || isDragging || isOpening
            ? { duration: 0.25, ease: "easeOut" }
            : {
                duration: isCenter ? 3.8 : 4.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: floatDelay,
              }
        }
      >
        {/* Selection / Opening Forward Lift Layer */}
        <motion.div
          role="button"
          tabIndex={isCenter ? 0 : -1}
          aria-label={
            isCenter
              ? `Open ${book.name} case study magazine`
              : `Bring ${book.name} to center`
          }
          onClick={handleClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (isCenter) onOpenCenter(book);
              else onSelectSide(index);
            }
          }}
          animate={
            isOpening
              ? { scale: 1.09, y: -14 }
              : { scale: 1, y: 0 }
          }
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="arc-book-scene cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018] rounded-md"
        >
          {/* Ambient Under-Book Glow for Active Centre Volume */}
          <div
            className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 h-7 w-[86%] rounded-full blur-xl transition-opacity duration-500"
            style={{
              background: isCenter
                ? `radial-gradient(circle, ${book.theme.accent}66 0%, rgba(0,0,0,0.75) 75%)`
                : "rgba(0,0,0,0.55)",
              opacity: isCenter ? 0.95 : 0.45,
            }}
          />

          {/* 3D Page Thickness Block (Visible Stacked Cream Pages) */}
          <div className="arc-book-pages" aria-hidden="true" />

          {/* 3D Hardcover Front Cover (hinged at left spine for cover-open animation) */}
          <motion.div
            animate={
              isOpening
                ? { rotateY: -32 }
                : { rotateY: 0 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              background: book.theme.coverGradient,
              color: book.theme.coverText,
              borderColor: isCenter ? `${book.theme.accent}CC` : `${book.theme.accent}66`,
              boxShadow: isCenter
                ? `0 22px 40px -10px rgba(0,0,0,0.85), 0 0 26px -6px ${book.theme.accent}44, inset 2px 0 4px rgba(255,255,255,0.22), inset -3px 0 6px rgba(0,0,0,0.45)`
                : "0 14px 28px -8px rgba(0,0,0,0.75), inset 2px 0 3px rgba(255,255,255,0.14), inset -2px 0 4px rgba(0,0,0,0.4)",
            }}
            className="arc-book-cover"
          >
            {/* Left Spine Crease & Binding Ridge */}
            <div
              className="arc-book-spine"
              style={{
                background: `linear-gradient(90deg, rgba(0,0,0,0.52) 0%, ${book.theme.spineBg}99 36%, rgba(255,255,255,0.18) 54%, rgba(0,0,0,0.22) 100%)`,
              }}
            />

            {/* Linen Grain & Specular Lighting */}
            <div className="arc-book-grain" />
            <div className="arc-book-light" />

            {/* Hardcover Editorial Layout */}
            <div className="arc-book-content">
              <div className="flex items-center justify-between gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/70">
                <span className="font-bold">{book.volumeNumber}</span>
                <span className="truncate opacity-80">{book.category.split(" ")[0]}</span>
              </div>

              {/* Cover Specimen Artwork */}
              <div className="arc-book-art">
                <Image
                  src={image}
                  alt={book.name}
                  fill
                  sizes="(max-width: 640px) 160px, 210px"
                  loading={isCenter ? "eager" : "lazy"}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10" />
              </div>

              {/* Cover Title & Accent Rule */}
              <div className="mt-auto">
                <span
                  className="mb-1.5 block h-[2px] w-8 rounded-full"
                  style={{ backgroundColor: book.theme.accent }}
                />
                <h4 className="font-serif text-[1.1rem] sm:text-[1.25rem] font-semibold leading-[1.08] tracking-tight line-clamp-2">
                  {book.name}
                </h4>
                <p className="mt-1.5 font-mono text-[7.5px] uppercase tracking-[0.16em] text-white/55">
                  EDITION · {String(index + 1).padStart(2, "0")}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
    </div>
  );
}

export function MobileBookCarousel({
  books,
  activeIndex,
  onActiveIndexChange,
  onOpen,
}: MobileBookCarouselProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState<number>(360);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [openingBookId, setOpeningBookId] = useState<string | null>(null);

  const safeActiveIndex = Math.min(Math.max(activeIndex, 0), Math.max(0, books.length - 1));
  const virtualIndex = useMotionValue(safeActiveIndex);
  const activeAnimationRef = useRef<ReturnType<typeof animate> | null>(null);
  const openTimerRef = useRef<number | null>(null);

  // Pointer gesture state
  const gestureRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    lockedAxis: "x" | "y" | null;
    baseVirtual: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    lockedAxis: null,
    baseVirtual: safeActiveIndex,
    moved: false,
  });

  // Measure carousel stage width responsively for phones & tablets (< 1024px)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setStageWidth(el.clientWidth || 360);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // Sync virtualIndex when activeIndex or books list changes externally
  useEffect(() => {
    if (isDragging) return;
    const currentV = virtualIndex.get();
    const total = books.length;
    if (total === 0) return;

    // Normalize virtualIndex so it animates along shortest path if triggered externally
    if (total >= 3) {
      const diff = getWrappedOffset(safeActiveIndex, currentV, total);
      const target = currentV + diff;
      if (Math.abs(diff) > 0.001) {
        activeAnimationRef.current?.stop();
        activeAnimationRef.current = animate(virtualIndex, target, {
          type: "spring",
          stiffness: 165,
          damping: 24,
          mass: 0.9,
          duration: shouldReduceMotion ? 0.01 : undefined,
          onComplete: () => {
            virtualIndex.set(safeActiveIndex);
          },
        });
      } else {
        virtualIndex.set(safeActiveIndex);
      }
    } else {
      activeAnimationRef.current?.stop();
      activeAnimationRef.current = animate(virtualIndex, safeActiveIndex, {
        type: "spring",
        stiffness: 165,
        damping: 24,
        mass: 0.9,
        duration: shouldReduceMotion ? 0.01 : undefined,
      });
    }
  }, [safeActiveIndex, books.length, isDragging, shouldReduceMotion, virtualIndex]);

  // Cleanup timers and animations on unmount
  useEffect(() => {
    return () => {
      activeAnimationRef.current?.stop();
      if (openTimerRef.current) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const stepTo = useCallback(
    (delta: number) => {
      const total = books.length;
      if (total <= 1) return;

      let nextIdx: number;
      if (total >= 3) {
        nextIdx = (((safeActiveIndex + delta) % total) + total) % total;
      } else {
        nextIdx = Math.min(Math.max(safeActiveIndex + delta, 0), total - 1);
      }

      if (nextIdx !== safeActiveIndex) {
        onActiveIndexChange(nextIdx);
      }
    },
    [books.length, safeActiveIndex, onActiveIndexChange]
  );

  const handleOpenCenter = useCallback(
    (book: ProjectBook) => {
      if (openingBookId) return;
      if (shouldReduceMotion) {
        onOpen(book);
        return;
      }
      setOpeningBookId(book.id);
      openTimerRef.current = window.setTimeout(() => {
        onOpen(book);
        setOpeningBookId(null);
      }, 280);
    },
    [openingBookId, onOpen, shouldReduceMotion]
  );

  // Responsive arc geometry
  const arcSpreadX = Math.min(Math.max(stageWidth * 0.30, 108), 215);
  const arcDropY = stageWidth >= 640 ? 30 : 24;
  const dragStepPx = stageWidth >= 640 ? 185 : 145;

  // Pointer & Touch Drag Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (books.length <= 1 || openingBookId) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    activeAnimationRef.current?.stop();
    const now = performance.now();
    gestureRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      lockedAxis: null,
      baseVirtual: safeActiveIndex,
      moved: false,
    };
    virtualIndex.set(safeActiveIndex);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active) return;

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;

    if (!g.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.1) {
        g.lockedAxis = "x";
        g.moved = true;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors on synthetic events
        }
      } else {
        // Vertical page scroll intended; release carousel lock
        g.lockedAxis = "y";
        g.active = false;
        return;
      }
    }

    if (g.lockedAxis === "x") {
      const now = performance.now();
      const dt = Math.max(now - g.lastTime, 8);
      const instantVel = (e.clientX - g.lastX) / dt;
      g.velocityX = g.velocityX * 0.4 + instantVel * 0.6;
      g.lastX = e.clientX;
      g.lastTime = now;

      let nextVirtual = g.baseVirtual - dx / dragStepPx;
      if (books.length === 2) {
        nextVirtual = Math.min(Math.max(nextVirtual, -0.35), 1.35);
      }
      virtualIndex.set(nextVirtual);
    }
  };

  const finishGesture = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active) return;
    g.active = false;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    // Clear moved flag slightly after pointer release so child onClick can read it reliably
    const wasMoved = g.moved;
    window.setTimeout(() => {
      if (gestureRef.current === g) {
        g.moved = false;
      }
    }, 50);

    if (g.lockedAxis !== "x") {
      setIsDragging(false);
      return;
    }
    void wasMoved;

    const totalDx = e.clientX - g.startX;
    // Project final delta incorporating swipe momentum
    const rawDelta = -totalDx / dragStepPx - g.velocityX * 0.32;
    let stepDelta = Math.round(rawDelta);

    // Ensure crisp single-step advance on deliberate flicks
    if (stepDelta === 0 && (Math.abs(totalDx) > 38 || Math.abs(g.velocityX) > 0.28)) {
      stepDelta = totalDx < 0 || g.velocityX < -0.2 ? 1 : -1;
    }
    stepDelta = Math.min(Math.max(stepDelta, -2), 2);

    const total = books.length;
    let targetIndex: number;
    let targetVirtual: number;

    if (total >= 3) {
      targetIndex = (((g.baseVirtual + stepDelta) % total) + total) % total;
      targetVirtual = g.baseVirtual + stepDelta;
    } else {
      targetIndex = Math.min(Math.max(g.baseVirtual + stepDelta, 0), total - 1);
      targetVirtual = targetIndex;
    }

    setIsDragging(false);

    activeAnimationRef.current?.stop();
    activeAnimationRef.current = animate(virtualIndex, targetVirtual, {
      type: "spring",
      stiffness: 155,
      damping: 23,
      mass: 0.95,
      duration: shouldReduceMotion ? 0.01 : undefined,
      onComplete: () => {
        virtualIndex.set(targetIndex);
      },
    });

    if (targetIndex !== safeActiveIndex) {
      onActiveIndexChange(targetIndex);
    }
  };

  if (books.length === 0) return null;

  const activeBook = books[safeActiveIndex];

  return (
    <div
      className="lg:hidden relative w-full overflow-hidden select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project books 3D curved carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepTo(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepTo(1);
        }
      }}
    >
      {/* Top Volume Counter */}
      <div className="mb-2 flex items-center justify-end px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF7018]">
        <span aria-live="polite" aria-atomic="true" className="font-bold">
          {String(safeActiveIndex + 1).padStart(2, "0")} / {String(books.length).padStart(2, "0")}
        </span>
      </div>

          {/* 3D Curved Arc Wheel Stage */}
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishGesture}
            onPointerCancel={finishGesture}
            className="relative h-[335px] sm:h-[385px] w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
            style={{
              perspective: "1300px",
              perspectiveOrigin: "50% 45%",
            }}
          >
            {/* Left & Right Side-Book Tap Zones (guarantees reliable 1-tap rotation on mobile) */}
            {books.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepTo(-1)}
                  aria-label="Bring previous volume to center"
                  className="absolute left-0 top-0 bottom-0 w-[24%] z-25 bg-transparent cursor-pointer focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => stepTo(1)}
                  aria-label="Bring next volume to center"
                  className="absolute right-0 top-0 bottom-0 w-[24%] z-25 bg-transparent cursor-pointer focus:outline-none"
                />
              </>
            )}
        {/* Subtle Curved Arc Horizon Guide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-5 -translate-x-1/2 w-[92%] max-w-[560px] h-28 rounded-[100%] border-t border-white/[0.07]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(255,112,24,0.08) 0%, transparent 70%)",
          }}
        />

        {books.map((book, index) => (
          <ArcBookItem
            key={book.id}
            book={book}
            index={index}
            total={books.length}
            virtualIndex={virtualIndex}
            activeIndex={safeActiveIndex}
            arcSpreadX={arcSpreadX}
            arcDropY={arcDropY}
            isDragging={isDragging}
            isOpening={openingBookId === book.id}
            shouldReduceMotion={shouldReduceMotion}
            onSelectSide={(idx) => onActiveIndexChange(idx)}
            onOpenCenter={handleOpenCenter}
          />
        ))}
      </div>

      {/* Synchronized Active Project Metadata */}
      <div className="mt-3 mx-auto max-w-md px-2 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBook.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
              PROJECT {String(safeActiveIndex + 1).padStart(2, "0")} /{" "}
              {String(books.length).padStart(2, "0")} &bull; {activeBook.category}
            </p>

            <h4 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#14161F] dark:text-white">
              {activeBook.name}
            </h4>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#474B59] dark:text-[#B5B5BE]">
              {activeBook.description}
            </p>

            <p className="mt-2.5 font-mono text-[11px] text-[#6B7080] dark:text-[#777984] tracking-wide">
              {activeBook.tech.join(" · ")}
            </p>

            <button
              type="button"
              onClick={() => handleOpenCenter(activeBook)}
              className="mt-5 inline-flex min-h-12 w-full sm:w-auto sm:px-8 items-center justify-center gap-2 rounded-lg bg-[#FF7018] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_22px_rgba(255,112,24,0.35)] transition-all hover:bg-[#EA5E08] active:scale-[0.98] cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explore Case Study</span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
