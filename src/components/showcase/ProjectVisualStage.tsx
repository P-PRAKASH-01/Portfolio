"use client";

import React from "react";
import Image from "next/image";
import { Activity, Cpu, Globe, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { ProjectBook } from "@/types";

interface ProjectVisualStageProps {
  book: ProjectBook;
  index: number;
  isActive: boolean;
  onOpen: (book: ProjectBook) => void;
}

const STAGE_META: Record<
  string,
  {
    headerLabel: string;
    nodes: string[];
    badge: string;
    icon: "cpu" | "sparkles" | "terminal" | "shield" | "globe" | "activity";
  }
> = {
  "engine-twin": {
    headerLabel: "SIMULATION-FIRST DIGITAL TWIN · SYNTHETIC DATA",
    nodes: ["960 Scenarios", "EHI / SDQI", "Fault Classifier"],
    badge: "Research R&D · Not Physically Validated",
    icon: "cpu",
  },
  "farmer-pest": {
    headerLabel: "TWO-STAGE MOBILENET INFERENCE API",
    nodes: ["224×224 RGB", "Health Gate", "9 Classes · EN/HI/TA"],
    badge: "Flask + TensorFlow / Keras",
    icon: "sparkles",
  },
  prephub: {
    headerLabel: "preparationtool.vercel.app",
    nodes: ["JD Analyzer", "Skill Tracker", "Opportunity Board"],
    badge: "React 19 · Firebase · PWA",
    icon: "terminal",
  },
  "garments-ecommerce": {
    headerLabel: "sri-sai-garments.vercel.app",
    nodes: ["Storefront", "Supabase Auth + RLS", "Admin + Storage"],
    badge: "React 19 · Postgres RLS",
    icon: "shield",
  },
  "weather-comfort": {
    headerLabel: "weather-comfort-checker.vercel.app",
    nodes: ["Nominatim Geocode", "Open-Meteo", "Comfort Verdict"],
    badge: "Flask · Heuristic Scoring",
    icon: "globe",
  },
  "cafe-shop": {
    headerLabel: "ARTISAN COFFEEHOUSE STOREFRONT",
    nodes: ["Menu Categories", "Responsive Grid", "Interactive Cart"],
    badge: "HTML5 · CSS3 · JavaScript",
    icon: "activity",
  },
};

function StageIcon({ type }: { type: string }) {
  const cls = "w-3.5 h-3.5 text-[#FF7018]";
  switch (type) {
    case "cpu":
      return <Cpu className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    default:
      return <Activity className={cls} aria-hidden="true" />;
  }
}

export function ProjectVisualStage({
  book,
  index,
  isActive,
  onOpen,
}: ProjectVisualStageProps) {
  const image = book.specimen?.image || book.image;
  const meta = STAGE_META[book.id] ?? {
    headerLabel: book.category.toUpperCase(),
    nodes: book.tech.slice(0, 3),
    badge: book.edition,
    icon: "terminal",
  };

  return (
    <div
      className={`group rounded-2xl border transition-all duration-300 overflow-hidden bg-[#FFFDF9]/95 dark:bg-[#15161D]/95 backdrop-blur-md ${
        isActive
          ? "border-[#FF7018]/60 shadow-2xl"
          : "border-[#14161F]/12 dark:border-white/10 shadow-technical"
      }`}
    >
      {/* Custom Device / Telemetry Mockup Top Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#14161F]/10 dark:border-white/10 bg-[#F6F2EA]/80 dark:bg-[#101116]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#FF7018]/80" />
            <span className="w-2 h-2 rounded-full bg-[#14161F]/20 dark:bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#14161F]/20 dark:bg-white/20" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#474B59] dark:text-[#B5B5BE] truncate ml-1">
            {meta.headerLabel}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EA580C] dark:text-[#FF7018] flex-shrink-0">
          {book.volumeNumber}
        </span>
      </div>

      {/* Specimen Preview Frame */}
      <button
        type="button"
        onClick={() => onOpen(book)}
        aria-label={`Open ${book.name} case study magazine`}
        className="relative block w-full aspect-[16/10] overflow-hidden bg-[#101116] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF7018]"
      >
        <Image
          src={image}
          alt={book.specimen?.artifactTitle || `${book.name} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 56vw"
          priority={index === 0}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A10]/80 via-[#090A10]/15 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF7018]">
              {book.category}
            </p>
            <p className="font-serif text-lg sm:text-xl font-semibold text-white">
              {book.name}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-black/55 border border-white/20 font-mono text-[10px] text-white/90 backdrop-blur-sm">
            Inspect Volume &rarr;
          </span>
        </div>
      </button>

      {/* Custom Technical Architecture Flow Strip */}
      <div className="p-4 bg-[#FFFDF9]/90 dark:bg-[#101116]/90 border-t border-[#14161F]/10 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <StageIcon type={meta.icon} />
            {meta.nodes.map((node, i) => (
              <React.Fragment key={node}>
                <span className="px-2 py-0.5 rounded bg-[#F3EFE6] dark:bg-[#15161D] border border-[#14161F]/10 dark:border-white/10 font-mono text-[10px] text-[#14161F] dark:text-white/85">
                  {node}
                </span>
                {i < meta.nodes.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] text-[#FF7018]"
                  >
                    &rarr;
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
          <span className="font-mono text-[10px] text-[#6B7080] dark:text-[#9CA3AF]">
            {meta.badge}
          </span>
        </div>
      </div>
    </div>
  );
}
