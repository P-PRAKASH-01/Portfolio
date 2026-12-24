"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { X, Award, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Certificate } from "@/types";

interface CertificateModalProps {
  certificate: Certificate | null;
  currentIndex: number | null;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onClose,
}: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose, onPrev, onNext]);

  if (!certificate) return null;

  const displayIndex =
    currentIndex !== null ? String(currentIndex + 1).padStart(2, "0") : "01";
  const displayTotal = String(totalCount).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate: ${certificate.title}`}
      className="fixed inset-0 z-[60] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full fieldnote-card rounded-xl overflow-hidden shadow-2xl border border-slate-700/50 dark:border-white/20 bg-white dark:bg-[#10121A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-white/5">
          <span className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
            <Award className="w-4 h-4 text-[#FF7018]" aria-hidden="true" />
            <span>
              CREDENTIAL_INSPECTION &middot; {displayIndex} / {displayTotal}
            </span>
          </span>
          <div className="flex items-center gap-1.5">
            {totalCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  className="w-8 h-8 rounded-md border border-slate-200 dark:border-white/10 hover:border-[#FF7018] bg-white dark:bg-[#151824] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="w-8 h-8 rounded-md border border-slate-200 dark:border-white/10 hover:border-[#FF7018] bg-white dark:bg-[#151824] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  aria-label="Next certificate"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-md border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 bg-white dark:bg-[#151824] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close certificate inspection modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Image Display */}
        <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-slate-950/30 overflow-hidden">
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            className="object-contain p-2 sm:p-4"
            sizes="(max-width: 1024px) 95vw, 768px"
            priority
          />
        </div>

        {/* Modal Metadata Footer */}
        <div className="p-5 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#10121A]">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {certificate.title}
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
              Issued by:{" "}
              <span className="text-slate-800 dark:text-slate-200 font-medium">
                {certificate.issuer}
              </span>{" "}
              &bull; {certificate.year}
            </p>
          </div>

          <a
            href={certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 dark:border-white/10 hover:border-[#FF7018] font-mono text-xs text-slate-700 dark:text-slate-200 hover:text-[#FF7018] transition-colors w-fit"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Full Resolution</span>
          </a>
        </div>
      </div>
    </div>
  );
}
