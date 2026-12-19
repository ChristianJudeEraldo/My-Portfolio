"use client"

import { useEffect, useRef } from "react"

const INTERACTIVE_SELECTOR =
  'a[href], button:not([disabled]), [role="button"], [role="tab"], summary, label, input, select, textarea, .deck-card'

const SURFACE_SELECTOR =
  '[data-cursor-surface], .apple-button-primary, dialog.video-theater-dialog'

const MAX_ACTIVE_BURSTS = 12
const BURST_LIFETIME_MS = 460
const WAKE_ANGLES = [112, 138, 164] as const

export function PointerClickEffect() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const activeTimers = new Set<number>()

    function handlePointerDown(e: PointerEvent) {
      if (!layer) return
      if (!e.isPrimary) return
      if (e.pointerType === "mouse" && e.button !== 0) return
      if (document.visibilityState !== "visible") return
      if (reducedMotionQuery.matches) return

      while (layer.childElementCount >= MAX_ACTIVE_BURSTS && layer.firstElementChild) {
        layer.firstElementChild.remove()
      }

      const target = e.target as Element | null
      const isInteractive = Boolean(target?.closest?.(INTERACTIVE_SELECTOR))

      let surfaceClass = ""
      const surfaceEl = target?.closest?.(SURFACE_SELECTOR)
      if (surfaceEl) {
        const explicit = surfaceEl.getAttribute("data-cursor-surface")
        if (explicit === "dark" || (!explicit && surfaceEl.matches("dialog.video-theater-dialog"))) {
          surfaceClass = " is-on-dark"
        } else if (explicit === "light") {
          surfaceClass = " is-on-light"
        } else {
          surfaceClass = document.documentElement.classList.contains("dark")
            ? " is-on-light"
            : " is-on-dark"
        }
      }

      const burst = document.createElement("span")
      burst.className = `pointer-click-burst${isInteractive ? " is-accent" : ""}${surfaceClass}`
      burst.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`

      const ring = document.createElement("span")
      ring.className = "pointer-click-ring"
      burst.appendChild(ring)

      WAKE_ANGLES.forEach((angle, index) => {
        const streak = document.createElement("span")
        streak.className =
          index === 1
            ? "pointer-click-streak is-center"
            : "pointer-click-streak"
        streak.style.setProperty("--wake-angle", `${angle}deg`)
        burst.appendChild(streak)
      })

      layer.appendChild(burst)

      const timerId = window.setTimeout(() => {
        activeTimers.delete(timerId)
        burst.remove()
      }, BURST_LIFETIME_MS)

      activeTimers.add(timerId)
    }

    document.addEventListener("pointerdown", handlePointerDown, {
      capture: true,
      passive: true,
    })

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, {
        capture: true,
      })
      for (const timerId of activeTimers) {
        window.clearTimeout(timerId)
      }
      activeTimers.clear()
      layer.textContent = ""
    }
  }, [])

  return <div ref={layerRef} className="pointer-click-layer" aria-hidden="true" />
}
