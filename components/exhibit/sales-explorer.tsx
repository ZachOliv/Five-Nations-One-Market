"use client"

import { useState } from "react"
import { publicAssetPath } from "@/lib/public-asset-path"
import { FILTER_BRANDS, type Brand } from "@/lib/timeline-data"
import { formatPercent, formatSales, MARKET_SOURCE } from "@/lib/market-data"
import {
  BRAND_DATASETS, MARKET_EVENTS, PERFORMANCE_CAMPAIGNS, PERFORMANCE_METRICS,
  marketObservation, type PerformanceMetric,
} from "@/lib/advertising-performance"

const FIRST_YEAR = Math.min(...PERFORMANCE_CAMPAIGNS.map(({ year }) => year)) - 2
const LAST_YEAR = Math.max(...PERFORMANCE_CAMPAIGNS.map(({ year }) => year))
const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index)
const COLORS: Record<Brand, string> = {
  Ford: "#26395e", BMW: "#9a4526", Toyota: "#00766b", Volvo: "#6a4087", Hyundai: "#795309",
}
const SELECT = "exhibit-field font-normal"
const BUTTON = "exhibit-action border-border bg-background hover:bg-muted"

function valueLabel(value: number | null, metric: PerformanceMetric) {
  if (value === null) return "Unavailable"
  return metric === "units" ? formatSales(value) : formatPercent(value)
}

type ChartSeries = { brand: Brand; rows: ReturnType<typeof marketObservation>[] }

function SalesChart({ series, years, metric, focus, campaigns, events }: {
  series: ChartSeries[]
  years: number[]
  metric: PerformanceMetric
  focus?: number
  campaigns: number[]
  events: number[]
}) {
  const values = series.flatMap(({ rows }) => rows.flatMap((row) => row[metric] ?? []))
  const lower = Math.min(0, ...values)
  const upper = Math.max(metric === "units" ? 1000 : 1, ...values)
  const left = 72
  const right = 822
  const top = 30
  const bottom = 238
  const first = years[0]
  const last = years[years.length - 1]
  const x = (year: number) => first === last ? (left + right) / 2 : left + (year - first) / (last - first) * (right - left)
  const y = (value: number) => bottom - (value - lower) / (upper - lower) * (bottom - top)
  const ticks = years.filter((_, index) => index % Math.ceil(years.length / 9) === 0)
  if (last - ticks[ticks.length - 1] > Math.floor(years.length / 18)) ticks.push(last)
  const grid = Array.from({ length: 5 }, (_, index) => lower + (upper - lower) * index / 4)
  const axisValue = (value: number) => metric === "units"
    ? Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value)
    : Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(value) + "%"

  return (
    <figure className="exhibit-panel p-4 sm:p-6">
      <figcaption className="font-serif text-2xl text-navy">{PERFORMANCE_METRICS[metric]}</figcaption>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Chart legend">
        {series.map(({ brand }) => <li key={brand} className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: COLORS[brand] }} />{brand}
        </li>)}
        <li className="text-muted-foreground">▲ Campaign year</li>
        <li className="text-muted-foreground">◆ Historical event</li>
      </ul>
      <div className="mt-2 overflow-x-auto">
        <svg viewBox="0 0 850 291" className="w-full min-w-[570px]" role="img" aria-label={PERFORMANCE_METRICS[metric] + " from " + first + " to " + last + ". Exact values appear in the table below."}>
          {grid.map((value) => <g key={value}>
            <line x1={left} x2={right} y1={y(value)} y2={y(value)} stroke="currentColor" opacity="0.13" />
            <text x={left - 9} y={y(value) + 4} textAnchor="end" fill="currentColor" fontSize="12">{axisValue(value)}</text>
          </g>)}
          {lower < 0 && <line x1={left} x2={right} y1={y(0)} y2={y(0)} stroke="currentColor" opacity="0.45" />}
          {focus !== undefined && focus >= first && focus <= last && <line x1={x(focus)} x2={x(focus)} y1={top} y2={bottom} stroke="#9a4526" strokeDasharray="5 4" />}
          {campaigns.map((year) => <text key={year} x={x(year)} y="13" textAnchor="middle" fontSize="12" fill="#9a4526">▲</text>)}
          {events.map((year) => <text key={year} x={x(year)} y="26" textAnchor="middle" fontSize="11" fill="#26395e">◆</text>)}
          {series.map(({ brand, rows }) => <g key={brand} stroke={COLORS[brand]} fill={COLORS[brand]}>
            {rows.map((row, index) => {
              const value = row[metric]
              if (value === null) return null
              const previous = rows[index - 1]
              const previousValue = previous?.[metric]
              return <g key={row.year}>
                {previousValue != null && previous.seriesKey === row.seriesKey &&
                  <line x1={x(previous.year)} x2={x(row.year)} y1={y(previousValue)} y2={y(value)} strokeWidth="2.5" />}
                <circle cx={x(row.year)} cy={y(value)} r="3.5">
                  <title>{[brand, row.year, valueLabel(value, metric)].join(" · ")}</title>
                </circle>
              </g>
            })}
          </g>)}
          <text x="448" y="281" textAnchor="middle" fill="currentColor" fontSize="12">Calendar year</text>
          <text x="14" y="134" textAnchor="middle" transform="rotate(-90 14 134)" fill="currentColor" fontSize="12">
            {metric === "units" ? "Vehicles" : "Percent"}
          </text>
          {ticks.map((year) => <text key={year} x={x(year)} y={bottom + 20} textAnchor="middle" fill="currentColor" fontSize="12">{year}</text>)}
        </svg>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Points show reported annual observations. Gaps represent unavailable or incompatible data. Campaign and event markers show timing; they do not establish cause.</p>
      <p className="mt-1 text-sm"><a href="#market-data-sources" className="underline underline-offset-4">Sources and scope for this selection</a></p>
      {values.length === 0 && <p className="mt-2 font-medium">Data unavailable for this selection.</p>}
    </figure>
  )
}

export function SalesExplorer({ initialCampaign }: { initialCampaign?: string }) {
  const initial = PERFORMANCE_CAMPAIGNS.find(({ id }) => id === initialCampaign)
  const [brand, setBrand] = useState<Brand | "all">(initial?.brand ?? "all")
  const [start, setStart] = useState(initial ? Math.max(FIRST_YEAR, initial.year - 2) : 2019)
  const [end, setEnd] = useState(initial ? Math.min(LAST_YEAR, initial.year + 2) : LAST_YEAR)
  const [metric, setMetric] = useState<PerformanceMetric>("units")
  const [campaignId, setCampaignId] = useState(initial?.id ?? "")
  const brands = brand === "all" ? FILTER_BRANDS : [brand]
  const years = YEARS.filter((year) => year >= start && year <= end)
  const allCampaigns = PERFORMANCE_CAMPAIGNS.filter((entry) => brands.includes(entry.brand))
  const campaign = allCampaigns.find(({ id }) => id === campaignId)
  const campaigns = allCampaigns.filter(({ year }) => year >= start && year <= end)
  const events = MARKET_EVENTS.filter(({ year }) => year >= start && year <= end)
  const series = brands.map((name) => ({ brand: name, rows: years.map((year) => marketObservation(name, year)) }))
  const datasets = BRAND_DATASETS.filter((data) => brands.includes(data.brand) && data.start <= end && data.start + data.sales.length - 1 >= start)

  function selectCampaign(id: string) {
    setCampaignId(id)
    const selection = allCampaigns.find((entry) => entry.id === id)
    if (!selection) return
    setStart(Math.max(FIRST_YEAR, selection.year - 2))
    setEnd(Math.min(LAST_YEAR, selection.year + 2))
  }

  return (
    <div className="space-y-8">
      <div className="exhibit-panel p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1 text-sm font-medium">Manufacturer
            <select className={SELECT} value={brand} onChange={(event) => {
              const next = event.target.value as Brand | "all"
              setBrand(next)
              if (next !== "all" && campaign?.brand !== next) setCampaignId("")
            }}>
              <option value="all">All five brands</option>
              {FILTER_BRANDS.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">From year
            <select className={SELECT} value={start} onChange={(event) => setStart(Number(event.target.value))}>
              {YEARS.filter((year) => year <= end).map((year) => <option key={year}>{year}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">To year
            <select className={SELECT} value={end} onChange={(event) => setEnd(Number(event.target.value))}>
              {YEARS.filter((year) => year >= start).map((year) => <option key={year}>{year}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">Metric
            <select className={SELECT} value={metric} onChange={(event) => setMetric(event.target.value as PerformanceMetric)}>
              {Object.entries(PERFORMANCE_METRICS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="flex min-w-0 flex-col gap-1 text-sm font-medium">Compare before and after a campaign
            <select className={SELECT + " max-w-full"} value={campaignId} onChange={(event) => selectCampaign(event.target.value)}>
              <option value="">Choose a campaign</option>
              {allCampaigns.map((entry) => <option key={entry.id} value={entry.id}>{entry.brand} · {entry.markerDate} · {entry.slogan}</option>)}
            </select>
          </label>
          <button type="button" className={BUTTON} onClick={() => { setStart(FIRST_YEAR); setEnd(LAST_YEAR) }}>Full date range</button>
        </div>
      </div>
      <SalesChart series={series} years={years} metric={metric} focus={campaign?.year}
        campaigns={[...new Set(campaigns.map(({ year }) => year))]} events={events.map(({ year }) => year)} />
      {campaign && (
        <section className="exhibit-panel p-4 sm:p-6">
          <h2 className="font-serif text-2xl text-navy">{campaign.brand} · {campaign.slogan}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{campaign.markerDate}. {campaign.approximate ? "The comparison uses a reference year within the date shown." : "The reference year is the exhibit’s documented campaign or ad date."} This view compares calendar years, which can include months before and after an ad aired.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[-1, 0, 1].map((offset) => {
              const row = marketObservation(campaign.brand, campaign.year + offset)
              return <div className="rounded-md bg-muted p-4" key={offset}>
                <p className="text-sm">{offset < 0 ? "Before" : offset > 0 ? "After" : "Reference year"} · {row.year}</p>
                <p className="mt-1 text-lg font-semibold tabular-nums">{valueLabel(row[metric], metric)}</p>
              </div>
            })}
          </div>
          <a className="mt-4 inline-block underline underline-offset-4" href={publicAssetPath("/timeline/" + campaign.periodId + "/#" + campaign.id)}>Read the advertisement analysis</a>
        </section>
      )}
      <details className="exhibit-panel p-4 sm:p-6">
        <summary className="cursor-pointer font-semibold">View annual values</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums">
            <caption className="mb-2 text-left text-muted-foreground">{PERFORMANCE_METRICS[metric]} by calendar year</caption>
            <thead><tr><th scope="col" className="p-2">Year</th>{brands.map((name) => <th scope="col" className="p-2" key={name}>{name}</th>)}</tr></thead>
            <tbody>{years.map((year, index) => <tr key={year} className="border-t border-border">
              <th scope="row" className="p-2">{year}</th>
              {series.map(({ brand: name, rows }) => <td className="p-2" key={name}>{valueLabel(rows[index][metric], metric)}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
      </details>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="exhibit-panel p-4 sm:p-6">
          <h2 className="font-serif text-2xl text-navy">Campaign dates</h2>
          <p className="mt-2 text-sm text-muted-foreground">Markers use documented launch or ad dates. Approximate dates and ranges use a reference year and retain their original label.</p>
          {campaigns.length ? <ul className="mt-4 space-y-3">{campaigns.map((entry) => (
            <li key={entry.id}>
              <button className="text-left text-sm font-medium underline underline-offset-4" type="button" onClick={() => selectCampaign(entry.id)}>
                {entry.markerDate} · {entry.brand} · {entry.slogan}
              </button>
              <a className="mt-0.5 block text-sm text-muted-foreground underline underline-offset-4" href={entry.dateSource.url}>{entry.dateSource.label}</a>
            </li>
          ))}</ul> : <p className="mt-4 text-sm">No exhibit campaign dates in this range.</p>}
        </section>
        <section className="exhibit-panel p-4 sm:p-6">
          <h2 className="font-serif text-2xl text-navy">Historical and economic events</h2>
          {events.length ? <ul className="mt-4 space-y-4">{events.map((event) => (
            <li key={event.year} className="text-sm">
              <h3 className="font-semibold">{event.year} · {event.label}</h3>
              <p>{event.context}</p>
              <a className="underline underline-offset-4" href={event.source.url}>{event.source.label}</a>
            </li>
          ))}</ul> : <p className="mt-4 text-sm">No annotated events in this range.</p>}
        </section>
      </div>
      <section className="exhibit-panel p-4 sm:p-6">
        <h2 id="market-data-sources" className="font-serif text-2xl text-navy">Sources and methodology</h2>
        <p className="mt-2">Sales are annual U.S. vehicle counts. Historical Ford registrations and Toyota imported passenger-car counts remain in the source list for reference. When the brand total and the national market measure cover the same type of vehicles, share uses the sum of the 12 unadjusted monthly BEA light-vehicle totals. Growth compares adjacent years within the same series, including a preceding year just outside the visible range.</p>
        <p className="mt-2">Missing years and incompatible comparisons are unavailable. Lines connect only adjacent observations in the same series. The share chart excludes historical passenger-car denominators and Ford totals that may include heavy trucks. Some sources report retail sales while others include fleet volume.</p>
        <a className="mt-2 inline-block underline underline-offset-4" href={MARKET_SOURCE.url}>{MARKET_SOURCE.label}</a>
        <h3 className="mt-5 font-semibold">Datasets in this view</h3>
        {datasets.length ? <ul className="mt-3 space-y-4">{datasets.map((data) => (
          <li key={data.brand + data.start} className="text-sm">
            <p className="font-semibold">{data.brand} · {data.start}–{data.start + data.sales.length - 1} · U.S. vehicle units</p>
            <p>{data.scope}{data.referenceOnly ? " Shown here for reference." : ""}</p>
            <ul className="mt-1 space-y-1">{data.sources.map((source) => <li key={source.url}>
              <a href={source.url} className="underline underline-offset-4">{source.label}</a>
            </li>)}</ul>
          </li>
        ))}</ul> : <p className="mt-2">No sourced brand sales in this selection.</p>}
      </section>
    </div>
  )
}
