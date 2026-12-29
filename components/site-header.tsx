"use client"

import { useState, useEffect, useCallback, useMemo, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ModeToggle } from "@/components/mode-toggle"
import { SoundToggle } from "@/components/sound-toggle"
import {
  User,
  Wrench,
  FolderGit2,
  Award,
  FlaskConical,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  Home,
  LayoutGrid,
  ArrowUpRight,
  X,
} from "lucide-react"

interface NavCounts {
  skills: number
  projects: number
  certificates: number
  experiments: number
}

interface NavItem {
  name: string
  href: string
  id: string
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
  count?: number
}

const ALL_SECTION_IDS = ["intro", "about", "skills", "projects", "certificates", "lab", "contact"]

const CLOCK_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Manila",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
})

function SidebarClock() {
  const timeRef = useRef<HTMLTimeElement | null>(null)

  useEffect(() => {
    let timeoutId: number | undefined
    let intervalId: number | undefined

    const updateTime = () => {
      const el = timeRef.current
      if (!el) return
      const formatted = CLOCK_FORMATTER.format(new Date())
      el.textContent = formatted
      el.dateTime = formatted
    }

    const stopClock = () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
        timeoutId = undefined
      }
      if (intervalId !== undefined) {
        window.clearInterval(intervalId)
        intervalId = undefined
      }
    }

    const startClock = () => {
      stopClock()
      updateTime()
      const msUntilNextSecond = 1000 - (Date.now() % 1000)
      timeoutId = window.setTimeout(() => {
        updateTime()
        intervalId = window.setInterval(updateTime, 1000)
      }, msUntilNextSecond)
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopClock()
      } else {
        startClock()
      }
    }

    if (document.visibilityState !== "hidden") {
      startClock()
    } else {
      updateTime()
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => {
      stopClock()
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  return (
    <time
      ref={timeRef}
      title="Philippine Standard Time (GMT+8)"
      aria-label="Current time in GMT+8"
      className="text-[11.5px] font-mono tabular-nums font-medium text-(--ink-tertiary) dark:text-[#737373] pl-0.5 select-none whitespace-nowrap"
    >
      --:--:--
    </time>
  )
}

function GitHubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function LinkedInIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

const SQUARE_ICON_BTN_CLASS =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-black/12 dark:border-white/[0.08] bg-[#f3f4f7] dark:bg-[#1c1c1c] hover:bg-[#e8eaef] dark:hover:bg-[#252525] text-(--ink-secondary) dark:text-[#a1a1aa] hover:text-(--ink) dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"

interface SidebarContentProps {
  collapsed: boolean
  activeSection: string
  primaryNavItems: NavItem[]
  exploreNavItems: NavItem[]
  isMobileDrawer?: boolean
  closeButtonRef?: React.RefObject<HTMLButtonElement | null>
  onToggleCollapse?: () => void
  onCloseDrawer?: () => void
  onNavigateSection: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void
  onNavigateTop: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

function SidebarContent({
  collapsed,
  activeSection,
  primaryNavItems,
  exploreNavItems,
  isMobileDrawer = false,
  closeButtonRef,
  onToggleCollapse,
  onCloseDrawer,
  onNavigateSection,
  onNavigateTop,
}: SidebarContentProps) {
  const renderNavLink = (item: NavItem) => {
    const isActive = activeSection === item.id
    const Icon = item.icon

    return (
      <a
        key={item.id}
        href={item.href}
        onClick={(e) => onNavigateSection(e, item.id)}
        aria-current={isActive ? "page" : undefined}
        title={collapsed ? item.name : undefined}
        aria-label={collapsed ? item.name : undefined}
        className={`group flex items-center rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
          collapsed ? "justify-center w-10 h-10 mx-auto" : "justify-between gap-2.5 px-2.5 py-2"
        } ${
          isActive
            ? "bg-black/8 ring-1 ring-inset ring-black/12 dark:ring-0 dark:bg-white/8 text-(--ink) dark:text-white font-semibold"
            : "text-(--ink-secondary) dark:text-[#c7c7cc] hover:text-(--ink) dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 font-medium"
        }`}
      >
        <span className="flex items-center gap-3 min-w-0">
          <Icon
            size={16}
            strokeWidth={1.65}
            aria-hidden="true"
            className={`shrink-0 transition-colors ${
              isActive
                ? "text-(--ink) dark:text-white"
                : "text-(--ink-secondary) dark:text-[#7c7c80] group-hover:text-(--ink) dark:group-hover:text-white"
            }`}
          />
          {!collapsed && <span className="text-[13.5px] truncate">{item.name}</span>}
        </span>

        {!collapsed && item.count !== undefined && (
          <span className="text-[11.5px] font-mono tabular-nums text-(--ink-tertiary) dark:text-[#686868] shrink-0">
            {item.count}
          </span>
        )}
      </a>
    )
  }

  return (
    <>
      {/* ─── Top Header ─── */}
      <div
        className={`flex items-center shrink-0 ${
          collapsed ? "justify-center" : "justify-between gap-2 px-1"
        }`}
      >
        {!collapsed && (
          <Link
            href="/"
            onClick={onNavigateTop}
            className="text-[15px] font-semibold tracking-tight text-(--ink) dark:text-white hover:opacity-80 transition-opacity truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) rounded-md"
          >
            Christian Jude
          </Link>
        )}

        {isMobileDrawer ? (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onCloseDrawer}
            aria-label="Close navigation drawer"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-(--ink-secondary) dark:text-[#a1a1aa] hover:text-(--ink) dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-(--ink-secondary) dark:text-[#a1a1aa] hover:text-(--ink) dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"
          >
            {collapsed ? (
              <PanelLeftOpen size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* ─── Primary Contact Pill CTA ─── */}
      <div className="mt-4 shrink-0">
        <a
          href="#contact"
          onClick={(e) => onNavigateSection(e, "contact")}
          title={collapsed ? "Contact" : undefined}
          aria-label={collapsed ? "Contact" : undefined}
          className={`flex items-center rounded-full border border-black/14 dark:border-white/9 bg-[#f3f4f7] dark:bg-[#1c1c1c] hover:bg-[#e8eaef] dark:hover:bg-[#242424] shadow-[0_1px_2px_rgba(15,23,42,0.05)] dark:shadow-none text-(--ink) dark:text-white text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
            collapsed ? "justify-center w-10 h-10 mx-auto" : "justify-start gap-3 w-full px-4 py-2.5"
          }`}
        >
          <Mail
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-(--ink-secondary) dark:text-[#a1a1aa]"
          />
          {!collapsed && <span>Contact</span>}
        </a>
      </div>

      {/* ─── Scrollable Middle Navigation List ─── */}
      <div
        className="flex-1 min-h-0 overflow-y-auto my-3 pr-1 sidebar-scroll"
        data-lenis-prevent
      >
        <nav aria-label="Main Navigation" className="flex flex-col">
          <div className="flex flex-col gap-0.5">
            {primaryNavItems.map(renderNavLink)}
          </div>

          {collapsed ? (
            <div
              className="my-2.5 mx-auto w-5 border-t border-black/12 dark:border-white/8"
              aria-hidden="true"
            />
          ) : (
            <p className="px-2.5 pt-5 pb-1.5 text-[11.5px] font-medium text-(--ink-tertiary) dark:text-[#686868] select-none">
              Explore
            </p>
          )}

          <div className="flex flex-col gap-0.5">
            {exploreNavItems.map(renderNavLink)}
          </div>
        </nav>
      </div>

      {/* ─── Pinned Bottom Footer ─── */}
      <div className="shrink-0">
        <div
          className={`border-t border-black/10 dark:border-white/[0.07] pt-3 ${
            collapsed
              ? "flex flex-col items-center gap-1.5"
              : "flex items-center justify-between gap-2"
          }`}
        >
          {!collapsed && <SidebarClock />}

          <div
            className={`flex items-center ${
              collapsed ? "flex-col gap-1.5" : "gap-1.5"
            }`}
          >
            <ModeToggle />
            <SoundToggle />
            <a
              href="https://github.com/ChristianJudeEraldo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className={SQUARE_ICON_BTN_CLASS}
            >
              <GitHubIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/christian-jude-eraldo-012718251/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className={SQUARE_ICON_BTN_CLASS}
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

const SECTION_LABELS: Record<string, string> = {
  about: "About",
  skills: "Skills",
  projects: "Projects",
  certificates: "Certificates",
  lab: "Agentic Lab",
  contact: "Contact",
}

interface LenisHandle {
  scrollTo?: (target: number | HTMLElement | string, options?: { offset?: number; duration?: number }) => void
  stop?: () => void
  start?: () => void
}

function getLenis(): LenisHandle | undefined {
  return (window as unknown as { __lenis?: LenisHandle }).__lenis
}

export function SiteHeader({ counts }: { counts: NavCounts }) {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState<string>("intro")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [sheetDragY, setSheetDragY] = useState(0)
  const [isSheetDragging, setIsSheetDragging] = useState(false)
  const [isSheetClosing, setIsSheetClosing] = useState(false)

  const mobileMoreBtnRef = useRef<HTMLButtonElement | null>(null)
  const sheetDialogRef = useRef<HTMLDialogElement | null>(null)
  const sheetPanelRef = useRef<HTMLDivElement | null>(null)
  const sheetCloseBtnRef = useRef<HTMLButtonElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  const dragRef = useRef<{
    active: boolean
    pointerId: number
    startY: number
    startTime: number
    lastY: number
  }>({
    active: false,
    pointerId: -1,
    startY: 0,
    startTime: 0,
    lastY: 0,
  })

  const primaryNavItems = useMemo<NavItem[]>(
    () => [
      { name: "About", href: "#about", id: "about", icon: User },
      { name: "Skills", href: "#skills", id: "skills", icon: Wrench, count: counts.skills },
      { name: "Projects", href: "#projects", id: "projects", icon: FolderGit2, count: counts.projects },
    ],
    [counts.skills, counts.projects],
  )

  const exploreNavItems = useMemo<NavItem[]>(
    () => [
      { name: "Certificates", href: "#certificates", id: "certificates", icon: Award, count: counts.certificates },
      { name: "Agentic Lab", href: "#lab", id: "lab", icon: FlaskConical, count: counts.experiments },
      { name: "Contact", href: "#contact", id: "contact", icon: Mail },
    ],
    [counts.certificates, counts.experiments],
  )

  const resolvedActiveSection =
    pathname === "/"
      ? activeSection
      : pathname.startsWith("/projects")
        ? "projects"
        : ""

  // Track active section via cached elements & rAF-throttled scroll position (only on home route)
  useEffect(() => {
    if (pathname !== "/") return

    const sections = ALL_SECTION_IDS.map((id) => ({
      id,
      el: document.getElementById(id),
    })).filter((item): item is { id: string; el: HTMLElement } => item.el !== null)

    if (sections.length === 0) return

    let rafId: number | null = null

    const computeActive = () => {
      if (window.location.pathname !== "/") return

      const connectedSections = sections.filter(({ el }) => el.isConnected)
      if (connectedSections.length === 0) return

      const viewportHeight = document.documentElement.clientHeight || window.innerHeight
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0
      const maxScrollY = Math.max(0, document.documentElement.scrollHeight - viewportHeight)

      if (maxScrollY > 0 && scrollY >= maxScrollY - 80) {
        setActiveSection(connectedSections[connectedSections.length - 1].id)
        return
      }

      const threshold = Math.min(Math.max(180, viewportHeight * 0.25), 260)
      for (let i = connectedSections.length - 1; i >= 0; i--) {
        if (connectedSections[i].el.getBoundingClientRect().top <= threshold) {
          setActiveSection(connectedSections[i].id)
          return
        }
      }
      setActiveSection("intro")
    }

    const handleScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        computeActive()
        rafId = null
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    computeActive()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [pathname])

  const activeSectionLabel =
    resolvedActiveSection && resolvedActiveSection !== "intro"
      ? SECTION_LABELS[resolvedActiveSection] ?? ""
      : ""

  const activeDockIndex = isMobileMenuOpen
    ? 4
    : resolvedActiveSection === "skills"
      ? 1
      : resolvedActiveSection === "projects"
        ? 2
        : resolvedActiveSection === "contact"
          ? 3
          : resolvedActiveSection === "certificates" || resolvedActiveSection === "lab"
            ? 4
            : 0

  const isMoreSectionActive =
    !isMobileMenuOpen &&
    (resolvedActiveSection === "certificates" || resolvedActiveSection === "lab")

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const openMobileSheet = useCallback(() => {
    const dialog = sheetDialogRef.current
    if (!dialog || dialog.open) return
    clearCloseTimer()
    setSheetDragY(0)
    setIsSheetDragging(false)
    setIsSheetClosing(false)
    setIsMobileMenuOpen(true)
    dialog.showModal()
    getLenis()?.stop?.()
    requestAnimationFrame(() => {
      sheetCloseBtnRef.current?.focus({ preventScroll: true })
    })
  }, [clearCloseTimer])

  const closeMobileSheet = useCallback(() => {
    const dialog = sheetDialogRef.current
    if (!dialog || !dialog.open) return
    clearCloseTimer()

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReducedMotion) {
      dialog.close()
      return
    }

    setIsSheetDragging(false)
    setIsSheetClosing(true)
    setSheetDragY(Math.max(window.innerHeight * 0.6, 360))
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      if (dialog.open) {
        dialog.close()
      }
    }, 220)
  }, [clearCloseTimer])

  const handleSheetClosed = useCallback(() => {
    clearCloseTimer()
    dragRef.current.active = false
    setIsSheetDragging(false)
    setIsSheetClosing(false)
    setSheetDragY(0)
    setIsMobileMenuOpen(false)
    getLenis()?.start?.()
    mobileMoreBtnRef.current?.focus({ preventScroll: true })
  }, [clearCloseTimer])

  const handleSheetCancel = useCallback(
    (e: React.SyntheticEvent<HTMLDialogElement>) => {
      if (e.cancelable) {
        e.preventDefault()
        closeMobileSheet()
      }
    },
    [closeMobileSheet],
  )

  // Safari light-dismiss fallback for <dialog closedby="any">
  useEffect(() => {
    const dialog = sheetDialogRef.current
    if (!dialog) return
    if (typeof HTMLDialogElement !== "undefined" && "closedBy" in HTMLDialogElement.prototype) {
      return
    }

    const isOutside = (e: PointerEvent) => {
      const panel = sheetPanelRef.current
      if (!panel) return false
      const rect = panel.getBoundingClientRect()
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const handlePointerDown = (e: PointerEvent) => {
      if (!dialog.open) return
      pressedOutside = isOutside(e)
    }
    const handlePointerUp = (e: PointerEvent) => {
      if (!dialog.open) return
      if (pressedOutside && isOutside(e)) {
        closeMobileSheet()
      }
      pressedOutside = false
    }

    dialog.addEventListener("pointerdown", handlePointerDown)
    dialog.addEventListener("pointerup", handlePointerUp)
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown)
      dialog.removeEventListener("pointerup", handlePointerUp)
    }
  }, [closeMobileSheet])

  // Close mobile sheet automatically if resized to desktop (>= 1024px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const handleChange = () => {
      if (mq.matches && sheetDialogRef.current?.open) {
        clearCloseTimer()
        sheetDialogRef.current.close()
      }
    }
    mq.addEventListener("change", handleChange)
    return () => {
      mq.removeEventListener("change", handleChange)
      clearCloseTimer()
      getLenis()?.start?.()
    }
  }, [clearCloseTimer])

  const handleSheetDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return
    if ((e.target as HTMLElement).closest("button, a")) return
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      startTime: performance.now(),
      lastY: e.clientY,
    }
    setIsSheetDragging(true)
    setIsSheetClosing(false)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleSheetDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== e.pointerId) return
    drag.lastY = e.clientY

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const dy = e.clientY - drag.startY
    const damped = dy >= 0 ? dy : dy * 0.18
    setSheetDragY(damped)
  }

  const handleSheetDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== e.pointerId) return
    drag.active = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    const dy = e.clientY - drag.startY
    const elapsed = Math.max(1, performance.now() - drag.startTime)
    const velocity = dy / elapsed

    if (dy > 92 || velocity > 0.45) {
      closeMobileSheet()
    } else {
      setIsSheetDragging(false)
      setSheetDragY(0)
    }
  }

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    if (sheetDialogRef.current?.open) {
      clearCloseTimer()
      sheetDialogRef.current.close()
    }

    const element = document.getElementById(targetId)
    if (element) {
      const lenis = getLenis()
      if (lenis?.scrollTo) {
        lenis.scrollTo(element, { offset: -24, duration: 1.0 })
      } else {
        const top = element.getBoundingClientRect().top + window.scrollY - 24
        window.scrollTo({ top, behavior: "smooth" })
      }

      if (window.history.pushState) {
        window.history.pushState(null, "", `#${targetId}`)
      }
      setActiveSection(targetId)
    } else {
      window.location.href = `/#${targetId}`
    }
  }, [clearCloseTimer])

  const scrollToTop = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (sheetDialogRef.current?.open) {
      clearCloseTimer()
      sheetDialogRef.current.close()
    }
    if (window.location.pathname !== "/") {
      window.location.href = "/"
      return
    }
    const lenis = getLenis()
    if (lenis?.scrollTo) {
      lenis.scrollTo(0, { duration: 1.0 })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
    if (window.history.pushState) {
      window.history.pushState(null, "", "/")
    }
    setActiveSection("intro")
  }, [clearCloseTimer])

  const allSheetNavItems = useMemo<NavItem[]>(
    () => [...primaryNavItems, ...exploreNavItems],
    [primaryNavItems, exploreNavItems],
  )

  return (
    <>
      {/* ─── Mobile & Tablet Compact Morphing Top Bar (< 1024px) ─── */}
      <header className="lg:hidden sticky top-0 z-40 flex h-13 items-center justify-between border-b border-black/10 dark:border-white/8 bg-(--surface-translucent) px-3 sm:px-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:shadow-none backdrop-blur-2xl">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            onClick={scrollToTop}
            className="text-[15px] font-semibold tracking-tight text-(--ink) dark:text-white hover:opacity-80 transition-opacity whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) rounded-md"
          >
            Christian Jude
          </Link>

          <span
            aria-hidden={!activeSectionLabel}
            className={`inline-flex items-center rounded-full border border-black/10 dark:border-white/10 bg-black/4.5 dark:bg-white/8 px-2.5 py-0.5 text-[11px] font-mono font-medium text-(--ink-secondary) dark:text-[#c7c7cc] transition-all duration-200 whitespace-nowrap ${
              activeSectionLabel
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-1 pointer-events-none"
            }`}
          >
            {activeSectionLabel || "Intro"}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <ModeToggle />
          <SoundToggle />
        </div>
      </header>

      {/* ─── Mobile & Tablet Floating Bottom Dock (< 1024px) ─── */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 pointer-events-none px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 flex justify-center">
        <div className="pointer-events-auto sidebar-textured w-full max-w-94 rounded-[22px] border border-black/14 dark:border-white/10 p-1.5 backdrop-blur-2xl">
          <nav aria-label="Mobile Navigation" className="relative grid grid-cols-5 items-center">
            {/* Sliding Active Pill Indicator */}
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/5 rounded-2xl bg-black/8 ring-1 ring-inset ring-black/10 dark:ring-white/6 dark:bg-white/10 transition-transform duration-300 mobile-spring pointer-events-none"
              style={{ transform: `translateX(${activeDockIndex * 100}%)` }}
            />

            {/* Home */}
            <a
              href="#intro"
              onClick={scrollToTop}
              aria-current={!isMobileMenuOpen && activeDockIndex === 0 ? "page" : undefined}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-11 rounded-2xl transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
                !isMobileMenuOpen && activeDockIndex === 0
                  ? "text-(--ink) dark:text-white font-semibold"
                  : "text-(--ink-secondary) dark:text-[#98989d] font-medium"
              }`}
            >
              <Home size={17} strokeWidth={1.8} aria-hidden="true" />
              <span className="text-[10px] leading-none tracking-tight">Home</span>
            </a>

            {/* Skills */}
            <a
              href="#skills"
              onClick={(e) => scrollToSection(e, "skills")}
              aria-current={!isMobileMenuOpen && activeDockIndex === 1 ? "page" : undefined}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-11 rounded-2xl transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
                !isMobileMenuOpen && activeDockIndex === 1
                  ? "text-(--ink) dark:text-white font-semibold"
                  : "text-(--ink-secondary) dark:text-[#98989d] font-medium"
              }`}
            >
              <Wrench size={17} strokeWidth={1.8} aria-hidden="true" />
              <span className="text-[10px] leading-none tracking-tight">Skills</span>
            </a>

            {/* Projects */}
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              aria-current={!isMobileMenuOpen && activeDockIndex === 2 ? "page" : undefined}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-11 rounded-2xl transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
                !isMobileMenuOpen && activeDockIndex === 2
                  ? "text-(--ink) dark:text-white font-semibold"
                  : "text-(--ink-secondary) dark:text-[#98989d] font-medium"
              }`}
            >
              <FolderGit2 size={17} strokeWidth={1.8} aria-hidden="true" />
              <span className="text-[10px] leading-none tracking-tight">Projects</span>
            </a>

            {/* Contact */}
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              aria-current={!isMobileMenuOpen && activeDockIndex === 3 ? "page" : undefined}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-11 rounded-2xl transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
                !isMobileMenuOpen && activeDockIndex === 3
                  ? "text-(--ink) dark:text-white font-semibold"
                  : "text-(--ink-secondary) dark:text-[#98989d] font-medium"
              }`}
            >
              <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
              <span className="text-[10px] leading-none tracking-tight">Contact</span>
            </a>

            {/* More (Bottom Sheet Trigger) */}
            <button
              ref={mobileMoreBtnRef}
              type="button"
              onClick={() => (isMobileMenuOpen ? closeMobileSheet() : openMobileSheet())}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-sidebar-drawer"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open more sections"}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-11 rounded-2xl transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
                isMobileMenuOpen || isMoreSectionActive
                  ? "text-(--ink) dark:text-white font-semibold"
                  : "text-(--ink-secondary) dark:text-[#98989d] font-medium"
              }`}
            >
              <span className="relative">
                <LayoutGrid size={17} strokeWidth={1.8} aria-hidden="true" />
                {isMoreSectionActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full bg-(--apple-blue) ring-2 ring-white dark:ring-[#171719]"
                  />
                )}
              </span>
              <span className="text-[10px] leading-none tracking-tight">More</span>
            </button>
          </nav>
        </div>
      </div>

      {/* ─── Mobile & Tablet Native Top-Layer Bottom Sheet (< 1024px) ─── */}
      <dialog
        ref={sheetDialogRef}
        id="mobile-sidebar-drawer"
        {...({ closedby: "any" } as Record<string, string>)}
        aria-label="Navigation menu"
        data-lenis-prevent
        onCancel={handleSheetCancel}
        onClose={handleSheetClosed}
        className="mobile-sheet-dialog lg:hidden"
      >
        <div
          ref={sheetPanelRef}
          style={{
            transform: sheetDragY !== 0 ? `translateY(${sheetDragY}px)` : undefined,
            transition: isSheetDragging
              ? "none"
              : isSheetClosing
                ? "transform 220ms cubic-bezier(0.32, 0, 0.67, 0)"
                : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="sidebar-textured flex flex-col max-h-[85dvh] rounded-t-3xl border-t border-x border-black/14 dark:border-white/10 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl overflow-hidden"
        >
          {/* Drag-to-Dismiss Handle & Header */}
          <div
            onPointerDown={handleSheetDragStart}
            onPointerMove={handleSheetDragMove}
            onPointerUp={handleSheetDragEnd}
            onPointerCancel={handleSheetDragEnd}
            className="touch-none cursor-grab active:cursor-grabbing shrink-0 px-4 pt-2.5 pb-3 border-b border-black/10 dark:border-white/8"
          >
            <div
              className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-black/20 dark:bg-white/25"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-[14px] font-semibold tracking-tight text-(--ink) dark:text-white">
                  Navigation
                </span>
                <SidebarClock />
              </div>

              <button
                ref={sheetCloseBtnRef}
                type="button"
                onClick={closeMobileSheet}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/12 dark:border-white/10 bg-[#f3f4f7] dark:bg-white/8 text-(--ink-secondary) dark:text-[#c7c7cc] hover:text-(--ink) dark:hover:text-white active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue)"
              >
                <X size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Sections List */}
          <nav
            aria-label="All Sections"
            className="flex-1 min-h-0 overflow-y-auto px-3 py-3 sidebar-scroll"
          >
            <div className="flex flex-col gap-1">
              {allSheetNavItems.map((item) => {
                const isActive = resolvedActiveSection === item.id
                const Icon = item.icon
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between gap-3 min-h-11 px-3 py-2.5 rounded-xl transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
                      isActive
                        ? "bg-black/8 ring-1 ring-inset ring-black/10 dark:ring-white/6 dark:bg-white/10 text-(--ink) dark:text-white font-semibold"
                        : "text-(--ink-secondary) dark:text-[#c7c7cc] hover:bg-black/5 dark:hover:bg-white/6 hover:text-(--ink) dark:hover:text-white font-medium"
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        size={17}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={
                          isActive
                            ? "text-(--ink) dark:text-white shrink-0"
                            : "text-(--ink-secondary) dark:text-[#8e8e93] shrink-0"
                        }
                      />
                      <span className="text-[14.5px] truncate">{item.name}</span>
                    </span>
                    {item.count !== undefined && (
                      <span className="text-[11.5px] font-mono tabular-nums text-(--ink-tertiary) dark:text-[#737373] shrink-0">
                        {item.count}
                      </span>
                    )}
                  </a>
                )
              })}
            </div>
          </nav>

          {/* Sheet Footer Quick Actions */}
          <div className="shrink-0 border-t border-black/10 dark:border-white/8 px-4 pt-3 flex items-center justify-between gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-button-primary min-h-10 gap-1.5 px-4 text-[13px] active:scale-95"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <div className="flex items-center gap-1.5">
              <ModeToggle />
              <SoundToggle />
              <a
                href="https://github.com/ChristianJudeEraldo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className={SQUARE_ICON_BTN_CLASS}
              >
                <GitHubIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/christian-jude-eraldo-012718251/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className={SQUARE_ICON_BTN_CLASS}
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </dialog>

      {/* Desktop Layout Spacer (keeps <main> offset synced with sidebar width) */}
      <div
        className={`hidden lg:block shrink-0 transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCollapsed ? "w-20" : "w-68"
        }`}
        aria-hidden="true"
      />

      {/* Desktop Floating Card Sidebar */}
      <aside
        aria-label="Sidebar"
        className={`sidebar-textured hidden lg:flex fixed top-3 bottom-3 left-3 z-30 flex-col justify-between rounded-[22px] border border-black/14 dark:border-white/8 transition-[width,padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCollapsed ? "w-16 py-4 px-2.5 items-center" : "w-64 p-4"
        }`}
      >
        <SidebarContent
          collapsed={isCollapsed}
          activeSection={resolvedActiveSection}
          primaryNavItems={primaryNavItems}
          exploreNavItems={exploreNavItems}
          onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
          onNavigateSection={scrollToSection}
          onNavigateTop={scrollToTop}
        />
      </aside>
    </>
  )
}
