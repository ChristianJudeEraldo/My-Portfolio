"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2 } from "lucide-react";
import { ImageLightbox } from "@/components/image-lightbox";
import type { ProjectImage } from "@/data/projects";

interface ProjectCarouselProps {
  images: ProjectImage[];
  title: string;
}

export function ProjectCarousel({ images, title }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const count = images?.length ?? 0;

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      setCurrentIndex((prev) => (prev === 0 ? count - 1 : prev - 1));
    },
    [count]
  );

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      setCurrentIndex((prev) => (prev === count - 1 ? 0 : prev + 1));
    },
    [count]
  );

  const handleCloseLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  if (!images || count === 0) {
    return null;
  }

  const currentImage = images[currentIndex];

  return (
    <div className="space-y-2.5">
      {/* Main Image Viewport (Click to open full uncropped screenshot) */}
      <div
        onClick={() => setIsLightboxOpen(true)}
        className="relative w-full aspect-video rounded-2xl overflow-hidden border border-black/8 dark:border-white/10 bg-black/4 dark:bg-white/4 shadow-sm group cursor-zoom-in"
      >
        <Image
          src={currentImage.src}
          alt={currentImage.caption || `${title} screenshot ${currentIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover transition-opacity duration-300"
          preload
        />

        {/* Hover Fullscreen Hint Badge */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] font-medium shadow-md">
            <Maximize2 size={12} />
            <span>Click for Full View</span>
          </span>
        </div>

        {/* Carousel Navigation Buttons */}
        {count > 1 && (
          <div className="absolute inset-0 flex items-center justify-between p-3 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-black/10 dark:border-white/15 text-(--ink) flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <ChevronLeft size={18} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-black/10 dark:border-white/15 text-(--ink) flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Counter Pill */}
        {count > 1 && (
          <div
            data-cursor-surface="dark"
            className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-sm z-10"
          >
            <ImageIcon size={12} className="opacity-80" />
            <span>
              {currentIndex + 1} / {count}
            </span>
          </div>
        )}
      </div>

      {/* Caption & Full-view toggle trigger */}
      <div className="flex items-center justify-between gap-2 text-[12px] text-(--ink-secondary) px-1">
        <p className="font-medium italic truncate">
          {currentImage.caption || `Screenshot preview of ${title}`}
        </p>
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="shrink-0 inline-flex items-center gap-1 text-[11px] font-medium text-(--apple-blue) hover:underline cursor-pointer"
        >
          <Maximize2 size={11} />
          <span>Show Full Screenshot</span>
        </button>
      </div>

      <ImageLightbox
        isOpen={isLightboxOpen}
        images={images}
        currentIndex={currentIndex}
        title={title}
        subtitlePrefix="Full Uncropped View"
        onClose={handleCloseLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
