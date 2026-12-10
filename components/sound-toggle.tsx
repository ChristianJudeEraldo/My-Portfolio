"use client"

import { useSound } from "@/components/sound-provider"
import { useState, useEffect } from "react"
import { Volume2, VolumeX } from "lucide-react"

export function SoundToggle() {
  const { enabled, setEnabled, play } = useSound()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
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

  const handleToggle = () => {
    const next = !enabled
    setEnabled(next)
    if (next) {
      setTimeout(() => {
        play("chime")
      }, 50)
    }
  }

  return (
    <button
      type="button"
      data-sound-toggle
      onClick={handleToggle}
      className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--apple-blue) ${
        enabled
          ? "border-black/18 dark:border-white/[0.14] bg-[#e6e8ee] dark:bg-[#252525] text-(--ink) dark:text-white"
          : "border-black/12 dark:border-white/8 bg-[#f3f4f7] dark:bg-[#1c1c1c] hover:bg-[#e8eaef] dark:hover:bg-[#252525] text-(--ink-secondary) dark:text-[#a1a1aa] hover:text-(--ink) dark:hover:text-white"
      }`}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute interface sounds" : "Enable interface sounds"}
      title={enabled ? "Sound effects enabled" : "Sound effects muted"}
    >
      {enabled ? (
        <Volume2 size={14} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <VolumeX size={14} strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  )
}
