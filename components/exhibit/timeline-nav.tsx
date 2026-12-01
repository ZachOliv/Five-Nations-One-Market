"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { ERAS, FILTER_BRANDS } from "@/lib/timeline-data"
import { useExhibit } from "./exhibit-provider"

export function TimelineNav() {
  const { activeBrands, toggleBrand, clearBrands, isEraVisible, visibleEras, activeEraId } =
    useExhibit()
  const [progress, setProgress] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const timeline = document.getElementById("timeline")
      if (!timeline) return
      const rect = timeline.getBoundingClientRect()
      const viewport = window.innerHeight
      const total = rect.height - viewport * 0.5
      const traveled = viewport * 0.5 - rect.top
      setProgress(Math.min(1, Math.max(0, total > 0 ? traveled / total : 0)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector<HTMLElement>(`[data-era="${activeEraId}"]`)
    if (!list || !active) return
    const offset = active.offsetLeft - list.clientWidth / 2 + active.clientWidth / 2
    list.scrollTo({ left: offset, behavior: "smooth" })
  }, [activeEraId])

  const activeEra = ERAS.find((e) => e.id === activeEraId)
  const percent = Math.round(progress * 100)

  return (
    <nav
      aria-label="Timeline navigation"
      className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center gap-3 pt-3">
          <span className="hidden shrink-0 font-serif text-sm italic text-muted-foreground sm:block">
            Journey
          </span>
          <ol
            ref={listRef}
            className="flex flex-1 gap-1 overflow-x-auto pb-1 [scrollbar-width:none]"
          >
            {ERAS.map((era) => {
              const visible = isEraVisible(era)
              const active = era.id === activeEraId
              return (
                <li key={era.id} data-era={era.id} className="shrink-0">
                  {visible ? (
                    <a
                      href={`#era-${era.id}`}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "inline-flex h-8 items-center rounded-full px-3 text-sm font-medium tabular-nums transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-secondary",
                      )}
                    >
                      {era.navLabel}
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="Hidden by brand filter"
                      className="inline-flex h-8 items-center rounded-full px-3 text-sm tabular-nums text-muted-foreground/50 line-through"
                    >
                      {era.navLabel}
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-2 [scrollbar-width:none]">
          <span id="brand-filter-label" className="shrink-0 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Filter
          </span>
          <div role="group" aria-labelledby="brand-filter-label" className="flex shrink-0 gap-1.5">
            <button
              type="button"
              aria-pressed={activeBrands.length === 0}
              onClick={clearBrands}
              className={cn(
                "h-7 rounded-md border px-2.5 text-xs font-medium transition-colors",
                activeBrands.length === 0
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-secondary",
              )}
            >
              All brands
            </button>
            {FILTER_BRANDS.map((brand) => {
              const pressed = activeBrands.includes(brand)
              return (
                <button
                  key={brand}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleBrand(brand)}
                  className={cn(
                    "h-7 rounded-md border px-2.5 text-xs font-medium transition-colors",
                    pressed
                      ? "border-signal bg-signal text-white"
                      : "border-border hover:bg-secondary",
                  )}
                >
                  {brand}
                </button>
              )
            })}
          </div>
          <span className="ml-auto shrink-0 pl-2 text-xs text-muted-foreground" aria-live="polite">
            {visibleEras.length} of {ERAS.length} stops
          </span>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Progress through automotive history"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent}% through the timeline${activeEra ? `, currently ${activeEra.label}` : ""}`}
        className="relative h-1 w-full bg-secondary"
      >
        <div
          className="absolute inset-y-0 left-0 bg-signal transition-[width] duration-150"
          style={{ width: `${percent}%` }}
        />
      </div>
    </nav>
  )
}
