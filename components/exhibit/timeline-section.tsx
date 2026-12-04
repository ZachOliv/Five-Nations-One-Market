"use client"

import { EraPagination, TimelineNav } from "./timeline-nav"
import { CAMPAIGNS, FILTER_BRANDS, getCoverage, type Brand, type Period } from "@/lib/timeline-data"
import { EraCard } from "./era-card"
import { useExhibit } from "./exhibit-provider"

function TimelineStop({ period, brands, filtered }: { period: Period; brands: readonly Brand[]; filtered: boolean }) {
  const campaigns = CAMPAIGNS.filter((campaign) => campaign.periodId === period.id && brands.includes(campaign.brand))
    .sort((a, b) => Number(a.date.match(/\d{4}/)?.[0]) - Number(b.date.match(/\d{4}/)?.[0]))
  const gaps = brands.filter((brand) => !campaigns.some((campaign) => campaign.brand === brand))
  const coverage = (
    <ul className="grid gap-3 pt-3 sm:grid-cols-2">
      {gaps.map((brand) => {
        const entry = getCoverage(period, brand)
        return (
          <li key={brand} className="rounded-md border border-border bg-card p-4 text-sm">
            <h4 className="font-semibold text-navy">{brand} <span className="font-normal text-muted-foreground">· {entry.status}</span></h4>
            <p className="mt-1">{entry.text}</p>
            <a className="mt-2 inline-block text-xs underline underline-offset-4" href={entry.source.url}>{entry.source.label}</a>
          </li>
        )
      })}
    </ul>
  )

  return (
    <section id={`era-${period.id}`} aria-labelledby="era-heading">
      <div className="exhibit-container pt-10">
        <p className="text-xs font-semibold tracking-widest text-signal">{period.label}</p>
        <h1 id="era-heading" className="mt-1 exhibit-heading text-navy">{period.title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{period.context}</p>
        {campaigns.length > 1 && (
          <nav className="mt-4" aria-label="Campaigns in this era">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {campaigns.map(({ id, slogan }) => <li key={id}><a href={"#" + id} className="text-navy underline underline-offset-4">{slogan}</a></li>)}
            </ul>
          </nav>
        )}
        {gaps.length > 0 && (filtered || campaigns.length === 0 ? coverage : (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-medium">Market entry and research gaps</summary>
            {coverage}
          </details>
        ))}
      </div>
      {campaigns.map((campaign) => <EraCard key={campaign.id} campaign={campaign} />)}
    </section>
  )
}

export function TimelineSection({ period }: { period: Period }) {
  const { activeBrands, clearBrands } = useExhibit()
  const filtered = activeBrands.length > 0
  return (
    <div id="timeline">
      <TimelineNav period={period} />
      {filtered && (
        <p className="exhibit-container pt-4 text-sm" aria-live="polite">
          Showing {activeBrands.join(", ")}.{" "}
          <button type="button" onClick={clearBrands} className="font-medium text-navy underline underline-offset-4">Clear filters</button>
        </p>
      )}
      <TimelineStop period={period} brands={filtered ? activeBrands : FILTER_BRANDS} filtered={filtered} />
      <EraPagination period={period} />
    </div>
  )
}
