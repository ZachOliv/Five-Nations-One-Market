"use client"

import { ArrowLeftRight } from "lucide-react"
import { ERAS, type Era } from "@/lib/timeline-data"
import { AdSlot } from "./ad-slot"
import { useExhibit } from "./exhibit-provider"

const ROWS: { label: string; get: (era: Era) => string }[] = [
  { label: "Slogan", get: (e) => (e.slogan ? `\u201C${e.slogan.text}\u201D` : "No single slogan attributed") },
  { label: "Imagery", get: (e) => e.imagery },
  { label: "Target audience", get: (e) => e.targetAudience },
  { label: "Marketing message", get: (e) => e.coreMessage },
  { label: "Strategy", get: (e) => e.strategy },
  { label: "Claims vs. reality", get: (e) => e.claimsVsReality },
]

export function ComparisonSection() {
  const { comparePair, setCompareSide, swapCompare } = useExhibit()
  const eras = comparePair.map((id) => ERAS.find((e) => e.id === id) ?? ERAS[0]) as [Era, Era]

  return (
    <section id="compare" aria-labelledby="compare-heading" className="bg-navy py-16 text-primary-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[oklch(0.75_0.12_27)]">
          Advertising Comparison
        </p>
        <h2 id="compare-heading" className="mt-2 font-serif text-3xl md:text-4xl">
          Two Decades, Side by Side
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-primary-foreground/75">
          Choose any two stops to compare their slogans, imagery, audiences, and marketing messages.
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-end">
          {[0, 1].map((side) => (
            <div key={side} className="flex flex-1 flex-col gap-1.5">
              <label htmlFor={`compare-${side}`} className="text-xs font-medium uppercase tracking-widest text-primary-foreground/70">
                Advertisement {side === 0 ? "A" : "B"}
              </label>
              <select
                id={`compare-${side}`}
                value={comparePair[side]}
                onChange={(e) => setCompareSide(side as 0 | 1, e.target.value)}
                className="h-10 rounded-md border border-white/20 bg-white px-3 text-sm text-charcoal focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none"
              >
                {ERAS.map((era) => (
                  <option key={era.id} value={era.id}>
                    {era.label} — {era.title}
                  </option>
                ))}
              </select>
            </div>
          ))}
          <button
            type="button"
            onClick={swapCompare}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-white/25 px-4 text-sm font-medium transition-colors hover:bg-white/10"
          >
            <ArrowLeftRight className="size-4" aria-hidden="true" />
            Swap
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl bg-card text-card-foreground">
          <div className="grid grid-cols-2 border-b border-border">
            {eras.map((era, i) => (
              <div key={`${era.id}-${i}`} className="flex flex-col gap-4 p-4 md:p-6 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-border">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-signal">
                    {i === 0 ? "A" : "B"} · {era.label}
                  </p>
                  <h3 className="mt-1 text-balance font-serif text-lg text-navy md:text-xl">{era.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{era.manufacturers.join(", ")}</p>
                </div>
                <div className="mx-auto w-full max-w-56">
                  <AdSlot era={era} compact />
                </div>
              </div>
            ))}
          </div>
          <dl>
            {ROWS.map((row) => (
              <div key={row.label} className="border-b border-border last:border-b-0">
                <dt className="bg-muted/60 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground md:px-6">
                  {row.label}
                </dt>
                <div className="grid grid-cols-2">
                  {eras.map((era, i) => (
                    <dd
                      key={`${era.id}-${i}`}
                      className="px-4 py-3 text-sm leading-relaxed text-pretty md:px-6 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-border"
                    >
                      {row.get(era)}
                    </dd>
                  ))}
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
