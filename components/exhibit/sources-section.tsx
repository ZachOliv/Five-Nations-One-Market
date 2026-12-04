import { BIBLIOGRAPHY, CAMPAIGNS, type SourceRef } from "@/lib/timeline-data"
import { CAMPAIGN_UNIT_RECORDS } from "@/lib/campaign-unit-records"
import { SUPPLIED_CAMPAIGN_RESEARCH } from "@/lib/campaign-research"

const research = Object.values(SUPPLIED_CAMPAIGN_RESEARCH).filter((entry) => entry !== undefined)
const additionalSources = research.flatMap(({ additionalSources }) => additionalSources ?? [])
const comparisonArtifacts = ["bmw-localization", "hyundai-globalization"].flatMap((id) => {
  const entry = SUPPLIED_CAMPAIGN_RESEARCH[id]
  return entry ? [entry.artifact] : []
})

function uniqueSources(sources: SourceRef[]) {
  const seen = new Set<string>()
  return sources.filter(({ url }) => {
    const canonical = new URL(url)
    canonical.searchParams.delete("utm_source")
    canonical.pathname = canonical.pathname.replace(/\/$/, "")
    const key = canonical.href
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const GROUPS = [
  { title: "Vehicle sales and production records", sources: uniqueSources(
    Object.values(CAMPAIGN_UNIT_RECORDS).flatMap((entry) => entry ? [entry.source] : []),
  ) },
  { title: "Original advertisements and commercials", sources: uniqueSources([
    ...CAMPAIGNS.map(({ artifact }) => artifact),
    ...comparisonArtifacts,
    ...additionalSources.filter(({ kind }) => kind === "Original advertisement"),
  ]) },
  { title: "Scholarly research", sources: uniqueSources([
    ...BIBLIOGRAPHY,
    ...CAMPAIGNS.flatMap(({ secondary }) => secondary ? [secondary] : []),
    ...research.flatMap(({ scholarship }) => scholarship),
    ...additionalSources.filter(({ kind }) => kind === "Scholarly research"),
  ]) },
  { title: "Historical context and archives", sources: uniqueSources([
    ...CAMPAIGNS.flatMap(({ sources, international }) => [
      ...(sources ?? []),
      ...(international ? [international.source] : []),
    ]),
    ...additionalSources.filter(({ kind }) => kind === "Primary context"),
  ]) },
]

export function SourcesSection() {
  return (
    <section id="sources" aria-labelledby="sources-heading" className="border-t border-border bg-muted/40 exhibit-section">
      <div className="exhibit-container">
        <h1 id="sources-heading" className="exhibit-heading text-navy">Sources and References</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">Find original ads, scholarly research, and historical sources and sales records used in the campaign analyses and international comparisons.</p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          {GROUPS.map(({ title, sources }) => (
            <details key={title} className="rounded-md border border-border bg-card p-4">
              <summary className="cursor-pointer font-serif text-lg text-navy">{title} <span className="text-sm text-muted-foreground">({sources.length})</span></summary>
              <ul className="mt-3 space-y-2 text-sm">
                {sources.map((source) => <li key={source.url}><a className="underline underline-offset-4" href={source.url}>{source.label}</a></li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
