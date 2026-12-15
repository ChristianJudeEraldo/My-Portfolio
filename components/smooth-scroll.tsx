"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import type Lenis from "lenis"

export function SmoothScroll() {
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches
    if (prefersReducedMotion || isCoarsePointer) return

    let cancelled = false
    let rafId: number | null = null
    let instance: Lenis | null = null
    let onVisibilityChange: (() => void) | null = null

    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return

      const lenis = new LenisCtor({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
        anchors: { offset: -24, duration: 1.0 },
      })

      instance = lenis
      lenisRef.current = lenis
      ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis

      const raf = (time: number)  => {
        if (document.visibilityState === "hidden") {
          rafId = null
          return
        }
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }

      const startRaf = () => {
        if (rafId === null && document.visibilityState !== "hidden") {
          rafId = requestAnimationFrame(raf)
        }
      }

      onVisibilityChange = () => {
        if (document.visibilityState === "hidden") {
          if (rafId !== null) {
            cancelAnimationFrame(rafId)
            rafId = null
          }
        } else {
          startRaf()
        }
      }

      document.addEventListener("visibilitychange", onVisibilityChange)
      startRaf()
    })

    return () => {
      cancelled = true
      if (onVisibilityChange) {
        document.removeEventListener("visibilitychange", onVisibilityChange)
      }
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (instance) {
        instance.destroy()
      }
      lenisRef.current = null
      delete (window as unknown as { __lenis?: Lenis }).__lenis
    }
  }, [])

  // On route change or initial hash load, handle scroll position
  useEffect(() => {
    if (typeof window === "undefined" || !window.location.hash) return

    const rawId = window.location.hash.slice(1)
    let id: string
    try {
      id = decodeURIComponent(rawId)
    } catch {
      return
    }

    if (!id) return

    const target = document.getElementById(id)
    if (target && lenisRef.current) {
      const timeoutId = setTimeout(() => {
        lenisRef.current?.scrollTo(target, { offset: -24, duration: 1.0 })
      }, 150)

      return () => {
        clearTimeout(timeoutId)
      }
    }
  }, [pathname])

  return null
}
