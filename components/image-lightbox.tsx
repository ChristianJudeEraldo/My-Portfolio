"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";

interface ImageLightboxProps {
  isOpen: boolean;
  images: ProjectImage[];
  currentIndex: number;
  title: string;
  subtitlePrefix?: string;
  headerActions?: React.ReactNode;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ImageLightbox({
  isOpen,
  images,
  currentIndex,
  title,
  subtitlePrefix = "Full Uncropped View",
  headerActions,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        onPrev();
      } else if (e.key === "ArrowRight" && images.length > 1) {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, images.length, onClose, onPrev, onNext]);

  if (!isOpen || typeof document === "undefined" || images.length === 0) {
    return null;
  }

  const currentImage = images[currentIndex] || images[0];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshot full view`}
      data-cursor-surface="dark"
      className="fixed inset-0 z-100 h-screen w-screen flex flex-col justify-between overflow-hidden p-3 sm:p-6 bg-black/95 backdrop-blur-2xl select-none"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="shrink-0 flex items-center justify-between gap-3 text-white max-w-7xl mx-auto w-full px-2 py-1"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 pr-2">
          <h4 className="font-sans font-semibold text-[14px] sm:text-[16px] text-white truncate">
            {title}
          </h4>
          <p className="text-[11px] sm:text-[12px] text-white/70 truncate">
            {subtitlePrefix} · {currentIndex + 1} of {images.length}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline-block text-[11px] font-mono text-white/50 px-2">
            ESC to close · Arrows to navigate
          </span>

          {headerActions}

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close full view"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Uncropped Viewport */}
      <div
        className="flex-1 min-h-0 w-full max-w-7xl mx-auto flex items-center justify-center relative p-2 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Native img with max constraints guarantees 100% visible, centered, uncropped, zero scroll */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentImage.src}
          alt={currentImage.caption || `${title} full view`}
          className="max-h-[76vh] max-w-[92vw] w-auto h-auto object-contain rounded-xl shadow-2xl select-none mx-auto block"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous screenshot"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95 z-10"
            >
              <ChevronLeft size={24} strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next screenshot"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95 z-10"
            >
              <ChevronRight size={24} strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>

      {/* Bottom Caption Bar */}
      <div
        className="shrink-0 max-w-4xl mx-auto w-full px-2 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {currentImage.caption && (
          <p className="text-[12px] sm:text-[13px] text-white/90 leading-relaxed font-normal bg-white/10 dark:bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 truncate sm:whitespace-normal">
            {currentImage.caption}
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}
