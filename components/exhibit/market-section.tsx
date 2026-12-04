"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { FILTER_BRANDS } from "@/lib/timeline-data"
import { MARKET_SOURCE, SALES_WINDOWS, formatPercent, formatSales, getSales } from "@/lib/market-data"

const METRICS = [
  { id: "units", label: "Annual sales" },
  { id: "share", label: "Market share" },
  { id: "growth", label: "Year-over-year growth" },
] as const

export function MarketSection() {
  const [windowId, setWindowId] = useState<string>(SALES_WINDOWS[0].id)
  const [metric, setMetric] = useState<(typeof METRICS)[number]["id"]>("units")
  const window = SALES_WINDOWS.find(({ id }) => id === windowId) ?? SALES_WINDOWS[0]
  const brands = FILTER_BRANDS.filter((brand) => window.series[brand])
  const series = brands.map((brand) => ({ brand, rows: getSales(window, brand) }))
  const values = series.flatMap(({ rows }) => rows.map((row) => row[metric] ?? 0))
  const max = Math.max(1, ...values)
  const min = Math.min(0, ...values)
  const baseline = -min / (max - min) * 100

  return (
    <section id="market-performance" aria-labelledby="market-heading" className="bg-muted/40 exhibit-section">
      <div className="exhibit-container">
        <h2 id="market-heading" className="exhibit-heading text-navy">U.S. Market Performance</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          These figures show what happened around the campaigns. They cannot isolate an advertising effect. Inventory, pricing, financing, model changes, and the wider economy also affect sales.
        </p>
        <Link href="#market-explorer" className="mt-4 exhibit-action border-primary bg-primary text-primary-foreground hover:bg-primary/90">Open the market explorer</Link>
        <div className="mt-6 flex flex-wrap items-end gap-4">
          <label className="flex flex-1 flex-col gap-1 text-sm font-medium sm:flex-none">
            Campaign window
            <select value={window.id} onChange={(event) => setWindowId(event.target.value)}
              className="exhibit-field">
              {SALES_WINDOWS.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
          </label>
          <div role="group" aria-label="Chart metric" className="flex flex-wrap gap-2">
            {METRICS.map((option) => (
              <button key={option.id} type="button" aria-pressed={metric === option.id} onClick={() => setMetric(option.id)}
                className={cn("exhibit-action border-border", metric === option.id ? "bg-primary text-primary-foreground" : "bg-background")}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{window.scope}</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2" aria-live="polite">
          {series.map(({ brand, rows }) => (
            <figure key={brand} className="exhibit-panel p-4 sm:p-5">
              <figcaption className="mb-3 font-serif text-xl text-navy">{brand} · {METRICS.find(({ id }) => id === metric)?.label}</figcaption>
              <ul className="space-y-2">
                {rows.map((row) => {
                  const value = row[metric]
                  const width = value === null ? 0 : Math.abs(value) / (max - min) * 100
                  const left = value !== null && value < 0 ? baseline - width : baseline
                  return (
                    <li key={row.year} className="grid grid-cols-[3rem_1fr_6rem] items-center gap-2 text-sm tabular-nums">
                      <span className={cn(row.year === window.focus && "font-semibold text-signal")}>{row.year}</span>
                      <span className="relative h-4 rounded-sm bg-muted" aria-hidden="true">
                        {baseline > 0 && <span className="absolute inset-y-0 w-px bg-foreground/40" style={{ left: `${baseline}%` }} />}
                        {value !== null && <span className={cn("absolute inset-y-0 rounded-sm", row.year === window.focus ? "bg-signal" : "bg-navy")}
                          style={{ left: `${left}%`, width: `${width}%` }} />}
                      </span>
                      <span className="text-right">{value === null ? <><span aria-hidden="true">—</span><span className="sr-only">Unavailable</span></> : metric === "units" ? formatSales(value) : formatPercent(value)}</span>
                    </li>
                  )
                })}
              </ul>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Highlighted bars mark the reference campaign year. Share divides reported brand units by the BEA light-vehicle total when the scopes can be compared. Growth compares adjacent years in the selected window. An em dash indicates missing comparable data.
        </p>
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-medium">Sources and calculation notes</summary>
          <ul className="mt-2 space-y-1">
            {[MARKET_SOURCE, ...window.sources].map((source) => (
              <li key={source.url}><a className="underline underline-offset-4" href={source.url}>{source.label}</a></li>
            ))}
            <li><a className="underline underline-offset-4" href="https://www.clevelandfed.org/publications/economic-commentary/2021/ec-202117-semiconductor-shortages-vehicle-production-prices">Cleveland Fed research on production and chip shortages</a></li>
          </ul>
        </details>
      </div>
    </section>
  )
}
