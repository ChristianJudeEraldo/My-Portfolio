"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronRight,
  Activity,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import { ImageLightbox } from "@/components/image-lightbox";
import type { Project } from "@/data/projects";

interface ProjectRowProps {
  project: Project;
}

export function ProjectRow({ project }: ProjectRowProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Extract top tech items across categories for clean preview chips
  const keyTech = project.techStack
    .flatMap((cat) => cat.items)
    .slice(0, 5);

  const images =
    project.images && project.images.length > 0
      ? project.images
      : [{ src: project.thumbnail, caption: project.title }];

  const previewImage = project.images?.[0]?.src || project.thumbnail;

  const handlePrev = useCallback(() => {
    setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const handleCloseLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  return (
    <article className="card-textured relative group rounded-2xl sm:rounded-3xl border border-black/12 dark:border-white/10 p-4 sm:p-6 md:p-7 dark:shadow-xs hover:shadow-md transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 items-start justify-between">
        {/* Left / Main Details & Telemetry */}
        <div className="flex-1 space-y-3 sm:space-y-4 min-w-0 w-full">
          {/* Tag, Badge, and Title */}
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-(--apple-blue)/10 text-(--apple-blue)">
                <Activity size={11} className="animate-pulse-slow" />
                <span>{project.tag}</span>
              </span>

              {project.badge && (
                <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/8 text-(--ink-secondary)">
                  {project.badge}
                </span>
              )}
            </div>

            <Link href={`/projects/${project.slug}`}>
              <h3 className="font-sans font-semibold text-lg sm:text-2xl text-(--ink) group-hover:text-(--apple-blue) group-hover:underline underline-offset-4 decoration-1 transition-colors leading-snug">
                {project.title}
              </h3>
            </Link>
          </div>

          {/* Summary */}
          <p className="text-[14px] sm:text-[15px] leading-relaxed text-(--ink-secondary) font-normal">
            {project.summary}
          </p>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {keyTech.map((tech, idx) => (
              <span
                key={idx}
                className={`text-[11px] font-mono px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-black/[0.045] dark:bg-white/6 border border-black/10 dark:border-white/8 text-(--ink-secondary) ${
                  idx >= 3 ? "hidden sm:inline-block" : ""
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Direct Actions: Live Demo + Deep Dive Link */}
          <div className="flex flex-row items-center gap-2 pt-2 w-full">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-button-primary px-2.5! sm:px-3.5! py-2! sm:py-1.5! text-[12px]! sm:text-[13px]! h-auto! min-h-11 lg:min-h-9.5 justify-center flex-1 sm:flex-initial text-center whitespace-nowrap gap-1 sm:gap-1.5"
              >
                <span className="sm:hidden">Live Demo</span>
                <span className="hidden sm:inline">Live System Demo</span>
                <ArrowUpRight size={13} className="shrink-0" />
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="apple-button-secondary px-2.5! sm:px-3.5! py-2! sm:py-1.5! text-[12px]! sm:text-[13px]! h-auto! min-h-11 lg:min-h-9.5 justify-center flex-1 sm:flex-initial text-center whitespace-nowrap gap-1 sm:gap-1.5"
            >
              <span className="min-[380px]:inline hidden">Architecture & Details</span>
              <span className="min-[380px]:hidden inline">Architecture</span>
              <ChevronRight size={13} className="shrink-0" />
            </Link>
          </div>
        </div>

        {/* Right: Visual Telemetry / Screenshot Preview (Click opens Lightbox Modal with NO scrolling needed) */}
        <div className="w-full lg:w-72 xl:w-80 shrink-0 self-center lg:self-start">
          <button
            type="button"
            onClick={() => {
              setCurrentImgIndex(0);
              setIsLightboxOpen(true);
            }}
            aria-label={`Open full uncropped screenshots for ${project.title}`}
            className="w-full text-left block relative aspect-video sm:aspect-16/10 rounded-xl sm:rounded-2xl overflow-hidden border border-black/12 dark:border-white/12 bg-black/4 dark:bg-black/40 group/img shadow-sm cursor-zoom-in"
          >
            <Image
              src={previewImage}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
            />

            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover/img:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium shadow-md">
                <Maximize2 size={12} />
                <span>Full Screenshot</span>
              </span>
            </div>
          </button>
        </div>
      </div>

      <ImageLightbox
        isOpen={isLightboxOpen}
        images={images}
        currentIndex={currentImgIndex}
        title={project.title}
        subtitlePrefix="Full Uncropped Screenshot"
        onClose={handleCloseLightbox}
        onPrev={handlePrev}
        onNext={handleNext}
        headerActions={
          <>
            <Link
              href={`/projects/${project.slug}`}
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <span>Architecture</span>
              <ChevronRight size={11} />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-surface="light"
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink size={11} />
              </a>
            )}
          </>
        }
      />
    </article>
  );
}
