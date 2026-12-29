"use client";

import { useRef, useState } from "react";
import { 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Calendar,
  ExternalLink,
  Copy,
  Check
} from "lucide-react";
import { toast } from "sonner";
import { certificates } from "@/data/certificates";

export function CertificatesDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    startTime: number;
    axis: "none" | "x" | "y";
    captured: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startTime: 0,
    axis: "none",
    captured: false,
  });

  const activeCert = certificates[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  const handleCopyId = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      toast.success(`Copied Credential ID: ${id}`);
      setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2000);
    } catch {
      toast.error("Failed to copy Credential ID to clipboard");
    }
  };

  // Axis-locked pointer drag tracking for mobile & tablet (< 1024px)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("a, button")) return;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      axis: "none",
      captured: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.axis === "none") {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.2) {
        drag.axis = "x";
        if (!drag.captured) {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.captured = true;
        }
        setIsDragging(true);
      } else {
        drag.axis = "y";
        drag.active = false;
        return;
      }
    }

    if (drag.axis !== "x") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const damped = Math.max(-100, Math.min(100, dx * 0.45));
    setDragX(damped);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const elapsed = Math.max(1, performance.now() - drag.startTime);
    const velocity = dx / elapsed;
    const wasHorizontal = drag.axis === "x";

    if (drag.captured && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    drag.active = false;
    drag.axis = "none";
    drag.captured = false;
    setIsDragging(false);
    setDragX(0);

    if (!wasHorizontal) return;

    if (dx < -52 || velocity < -0.35) {
      handleNext();
    } else if (dx > 52 || velocity > 0.35) {
      handlePrev();
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* ─── Main Certificate Card Deck ─── */}
      <div className="relative overflow-x-clip">
        {/* Certificate Display Card */}
        <div 
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          style={{
            transform: dragX !== 0 ? `translateX(${dragX}px)` : undefined,
            transition: isDragging ? "none" : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className={`card-textured relative w-full rounded-2xl border border-black/12 dark:border-white/10 p-5 sm:p-8 dark:shadow-sm touch-pan-y lg:touch-auto ${
            isDragging ? "" : "mobile-spring"
          }`}
        >
          {/* Subtle Watermark (hidden on mobile for cleanliness) */}
          <div className="hidden sm:block absolute top-0 right-0 p-6 pointer-events-none opacity-5 dark:opacity-10 text-(--ink)">
            <Award size={140} strokeWidth={1} />
          </div>

          <div className="relative space-y-4 sm:space-y-5">
            {/* Top Bar: Issuer Eyebrow & Navigation Controls */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 min-w-0 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-wider text-(--ink-secondary)">
                <CheckCircle2 size={13} strokeWidth={2.25} className="text-(--apple-blue) shrink-0" />
                <span className="truncate">{activeCert.issuer}</span>
              </div>

              {/* Prev / Next controls */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous certificate"
                  className="w-10 h-10 lg:w-8 lg:h-8 rounded-full border border-black/12 dark:border-white/10 bg-[#f3f4f7] dark:bg-white/6 hover:bg-[#e6e8ee] dark:hover:bg-white/12 text-(--ink) flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronLeft size={15} strokeWidth={2} />
                </button>
                <span className="text-[11px] sm:text-[12px] font-mono tabular-nums text-(--ink-secondary) px-1 select-none">
                  {activeIndex + 1}/{certificates.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next certificate"
                  className="w-10 h-10 lg:w-8 lg:h-8 rounded-full border border-black/12 dark:border-white/10 bg-[#f3f4f7] dark:bg-white/6 hover:bg-[#e6e8ee] dark:hover:bg-white/12 text-(--ink) flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronRight size={15} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Certificate Title & Skills */}
            <div className="space-y-1.5">
              <h3 className="font-sans text-lg sm:text-2xl font-semibold tracking-tight text-(--ink) leading-snug text-balance">
                {activeCert.title}
              </h3>
              <p className="font-mono text-[11px] sm:text-[11.5px] text-(--ink-tertiary) text-pretty">
                {activeCert.skills.join(" · ")}
              </p>
            </div>

            {/* Bottom Meta & Verify Action */}
            <div className="pt-3.5 sm:pt-4 border-t border-black/10 dark:border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-(--ink-secondary)">
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-(--ink-tertiary)" />
                  <span>{activeCert.issueDate}</span>
                </div>
                {activeCert.credentialId && (
                  <button
                    type="button"
                    onClick={() => handleCopyId(activeCert.credentialId!)}
                    title="Click to copy Credential ID"
                    className="inline-flex items-center gap-1.5 min-h-9 lg:min-h-0 text-[11.5px] font-mono text-(--ink-secondary) hover:text-(--ink) active:scale-95 transition-all cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"
                  >
                    <span className="text-(--ink-tertiary)">ID:</span>
                    <span className="text-(--ink)">{activeCert.credentialId}</span>
                    {copiedId === activeCert.credentialId ? (
                      <Check size={12} className="text-emerald-500" />
                    ) : (
                      <Copy size={12} className="text-(--ink-tertiary)" />
                    )}
                  </button>
                )}
              </div>

              <a
                href={activeCert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-surface="invert"
                className="inline-flex items-center justify-center gap-1.5 min-h-11 lg:min-h-0 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-white bg-black dark:bg-white dark:text-black hover:opacity-90 active:scale-[0.97] transition-all shadow-xs w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"
              >
                <span>Verify Credential</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* ─── Uniform Minimal Pagination Indicator ─── */}
        <div className="flex items-center justify-center gap-2 pt-3">
          {certificates.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to certificate ${index + 1}`}
              data-cursor-surface={index === activeIndex ? "invert" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex
                  ? "w-7 bg-(--ink)"
                  : "w-1.5 bg-black/25 dark:bg-white/20 hover:bg-black/45 dark:hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
