"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { flushSync } from "react-dom"

export function ModeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const isTransitioningRef = React.useRef(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div
        className="h-8 w-8 shrink-0 rounded-[10px] border border-black/12 dark:border-white/8 bg-[#f3f4f7] dark:bg-[#1c1c1c]"
        aria-hidden="true"
      />
    )
  }

  const activeTheme = theme === "system" ? resolvedTheme : theme
  const isDark = activeTheme === "dark"

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioningRef.current) return
    const nextTheme = isDark ? "light" : "dark"

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion || typeof document === "undefined" || !("startViewTransition" in document)) {
      setTheme(nextTheme)
      return
    }

    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2

    isTransitioningRef.current = true

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const docWithVT = document as Document & {
      startViewTransition: (cb: () => void) => { ready: Promise<void> }
    }

    const transition = docWithVT.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme)
      })
      document.documentElement.classList.toggle("dark", nextTheme === "dark")
    })

    transition.ready
      .then(() => {
        const anim = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 450,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          } as KeyframeAnimationOptions & { pseudoElement?: string }
        )

        anim.finished.finally(() => {
          isTransitioningRef.current = false
        })
      })
      .catch(() => {
        isTransitioningRef.current = false
      })
  }

  return (
    <button
      type="button"
      data-theme-toggle
      aria-pressed={isDark}
      onClick={toggleTheme}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-black/12 dark:border-white/8 bg-[#f3f4f7] dark:bg-[#1c1c1c] hover:bg-[#e8eaef] dark:hover:bg-[#252525] text-(--ink-secondary) dark:text-[#a1a1aa] hover:text-(--ink) dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-300 ${isDark ? "rotate-0" : "rotate-180"}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none" />
      </svg>
    </button>
  )
}
