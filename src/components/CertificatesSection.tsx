"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Award, ChevronDown, ChevronUp, Eye } from "lucide-react";
import { CERTIFICATES } from "@/data/portfolio";
import { Certificate } from "@/types";
import { CertificateModal } from "./CertificateModal";

const INITIAL_VISIBLE_COUNT = 3;

export function CertificatesSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleCertificates = showAll
    ? CERTIFICATES
    : CERTIFICATES.slice(0, INITIAL_VISIBLE_COUNT);

  const remainingCount = CERTIFICATES.length - INITIAL_VISIBLE_COUNT;

  const selectedCertificate: Certificate | null =
    selectedIndex !== null ? visibleCertificates[selectedIndex] ?? null : null;

  const handlePrev = () => {
    if (selectedIndex === null || visibleCertificates.length === 0) return;
    setSelectedIndex(
      (selectedIndex - 1 + visibleCertificates.length) % visibleCertificates.length
    );
  };

  const handleNext = () => {
    if (selectedIndex === null || visibleCertificates.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % visibleCertificates.length);
  };

  return (
    <motion.section
      id="certificates"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
      }
      className="py-24 border-t border-[#14161F]/10 dark:border-white/10 bg-transparent relative"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EA580C] dark:text-[#FF7018]">
            <span>04</span>
            <span className="h-px w-8 bg-[#FF7018]/70" />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14161F] dark:text-white font-serif">
            Gallery of Certifications
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#474B59] dark:text-[#B5B5BE] max-w-xl">
            Accredited certifications across cloud infrastructure, database management, programming paradigms, and national hackathons.
          </p>
        </div>

        {/* Responsive Editorial Gallery Grid (3 visible initially) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCertificates.map((cert, index) => {
            const certIndex = String(index + 1).padStart(2, "0");

            return (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                whileHover={shouldReduceMotion ? undefined : { y: -4, transition: { duration: 0.2 } }}
                aria-label={`Inspect ${cert.title} certificate issued by ${cert.issuer}`}
                className="text-left bg-[#FFFDF9]/90 dark:bg-[#15161D] backdrop-blur-md border border-[#14161F]/10 dark:border-white/10 hover:border-[#FF7018]/50 rounded-xl p-4 flex flex-col justify-between group shadow-technical hover:shadow-technical-elevated cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018]"
              >
                <div className="w-full">
                  {/* Card Index Bar */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#14161F]/10 dark:border-white/10 font-mono text-[11px] text-[#6B7080] dark:text-[#777984]">
                    <span className="flex items-center gap-1.5 font-medium text-[#474B59] dark:text-[#B5B5BE]">
                      <Award className="w-3.5 h-3.5 text-[#FF7018]" aria-hidden="true" />
                      <span>{certIndex}</span>
                    </span>
                    <span>{cert.year}</span>
                  </div>

                  {/* Thumbnail Image */}
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-3.5 bg-[#F3EFE6] dark:bg-[#101116] border border-[#14161F]/10 dark:border-white/10">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#090A10]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FF7018] text-white font-mono text-xs font-bold shadow-lg">
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" /> Inspect
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold text-[#14161F] dark:text-white tracking-tight line-clamp-2 mb-1 group-hover:text-[#EA580C] dark:group-hover:text-[#FF7018] transition-colors">
                    {cert.title}
                  </h3>
                </div>

                {/* Issuer Footer */}
                <div className="w-full mt-3 pt-3 border-t border-[#14161F]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#474B59] dark:text-[#B5B5BE]">
                  <span className="truncate pr-2">{cert.issuer}</span>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                    Verified
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* View More / Show Less Toggle */}
        {remainingCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#14161F]/15 dark:border-white/12 hover:border-[#FF7018] bg-[#FFFDF9]/90 dark:bg-[#15161D] text-[#14161F] dark:text-white font-mono text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7018]"
            >
              {showAll ? (
                <>
                  <span>Show less</span>
                  <ChevronUp className="w-4 h-4 text-[#FF7018]" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>View more ({remainingCount})</span>
                  <ChevronDown className="w-4 h-4 text-[#FF7018]" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Preview Lightbox Modal with Prev/Next */}
      <CertificateModal
        certificate={selectedCertificate}
        currentIndex={selectedIndex}
        totalCount={visibleCertificates.length}
        onPrev={handlePrev}
        onNext={handleNext}
        onClose={() => setSelectedIndex(null)}
      />
    </motion.section>
  );
}
