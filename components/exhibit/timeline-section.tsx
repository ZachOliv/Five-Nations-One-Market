"use client"

import { ERAS } from "@/lib/timeline-data"
import { EraCard } from "./era-card"
import { useExhibit } from "./exhibit-provider"

export function TimelineSection() {
  const { visibleEras, activeBrands, clearBrands } = useExhibit()

  return (
    <section id="timeline" aria-labelledby="timeline-heading">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-signal">The Exhibit</p>
        <h2 id="timeline-heading" className="mt-2 font-serif text-3xl text-navy md:text-4xl">
          A Century of Selling the Automobile
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
          Twelve stops, from the Model T to the electric vehicle. Each stop gives a campaign, its
          slogan, the history behind it, and how the ads compared with the actual cars. The design
          changes from vintage print to modern as you move forward in time.
        </p>
        {activeBrands.length > 0 && (
          <p className="mt-4 text-sm" aria-live="polite">
            Showing {visibleEras.length} of {ERAS.length} stops featuring {activeBrands.join(", ")}.{" "}
            <button type="button" onClick={clearBrands} className="font-medium text-navy underline underline-offset-4">
              Clear filters
            </button>
          </p>
        )}
      </div>
      <ol className="list-none">
        {visibleEras.map((era) => (
          <li key={era.id}>
            <EraCard era={era} index={ERAS.indexOf(era)} />
          </li>
        ))}
      </ol>
    </section>
  )
}
