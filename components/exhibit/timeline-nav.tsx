"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { ERAS, FILTER_BRANDS, type Period } from "@/lib/timeline-data"
import { useExhibit } from "./exhibit-provider"

export function TimelineNav({ period }: { period: Period }) {
  const { activeBrands, toggleBrand, clearBrands } = useExhibit()
  const current = ERAS.findIndex(({ id }) => id === period.id)
  const eraTabs = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tabs = eraTabs.current
    const selected = tabs?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!tabs || !selected) return
    const offset = selected.getBoundingClientRect().left - tabs.getBoundingClientRect().left
    tabs.scrollLeft += offset - (tabs.clientWidth - selected.clientWidth) / 2
  }, [period.id])

  return (
    <nav aria-label="Timeline navigation" className="sticky top-14 z-40 border-b border-border bg-background">
      <div className="exhibit-container grid min-w-0 gap-2 py-3">
        <div ref={eraTabs} className="min-w-0 overflow-x-auto pb-1">
          <ul aria-label="Timeline eras" className="flex w-max gap-1">
            {ERAS.map((era) => (
              <li key={era.id}>
                <Link href={"/timeline/" + era.id} aria-current={era.id === period.id ? "page" : undefined}
                  title={era.title} className="inline-flex min-h-9 items-center rounded-md px-3 text-sm font-medium hover:bg-secondary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">
                  {era.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div role="group" aria-label="Filter by manufacturer" className="flex flex-wrap gap-1.5">
          <button type="button" aria-pressed={activeBrands.length === 0} onClick={clearBrands}
            className={cn("min-h-9 rounded-md border px-2.5 text-sm font-medium", activeBrands.length === 0
              ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary")}>
            All brands
          </button>
          {FILTER_BRANDS.map((brand) => {
            const pressed = activeBrands.includes(brand)
            return <button key={brand} type="button" aria-pressed={pressed} onClick={() => toggleBrand(brand)}
              className={cn("min-h-9 rounded-md border px-2.5 text-sm font-medium", pressed
                ? "border-signal bg-signal text-white" : "border-border hover:bg-secondary")}>{brand}</button>
          })}
        </div>
      </div>
      <div role="progressbar" aria-label="Progress through timeline eras" aria-valuemin={1} aria-valuemax={ERAS.length}
        aria-valuenow={current + 1} aria-valuetext={`${period.label}, era ${current + 1} of ${ERAS.length}`}
        className="h-1 bg-secondary">
        <div className="h-full bg-signal" style={{ width: `${(current + 1) / ERAS.length * 100}%` }} />
      </div>
    </nav>
  )
}

export function EraPagination({ period }: { period: Period }) {
  const index = ERAS.findIndex(({ id }) => id === period.id)
  const previous = ERAS[index - 1]
  const next = ERAS[index + 1]
  return (
    <nav aria-label="Adjacent timeline eras" className="exhibit-container flex flex-wrap items-center justify-between gap-3 border-t border-border py-6 text-sm">
      {previous && <Link className="exhibit-action border-border hover:bg-muted" href={"/timeline/" + previous.id}>Previous · {previous.label}</Link>}
      <Link href="/timeline" className="underline underline-offset-4">All eras</Link>
      {next && <Link className="exhibit-action border-border hover:bg-muted" href={"/timeline/" + next.id}>Next · {next.label}</Link>}
    </nav>
  )
}
