import { BIBLIOGRAPHY, CAMPAIGNS, MANUFACTURERS, type SourceRef } from "@/lib/timeline-data"
import { CAMPAIGN_UNIT_RECORDS } from "@/lib/campaign-unit-records"
import { SUPPLIED_CAMPAIGN_RESEARCH } from "@/lib/campaign-research"
import { MARKET_ENTRY } from "@/lib/market-entry"
import { BRAND_DATASETS, MARKET_EVENTS } from "@/lib/advertising-performance"
import { MARKET_SOURCE } from "@/lib/market-data"
import { AD_EVIDENCE } from "@/lib/advertising-evidence"
import { CAMPAIGN_SCHOLARSHIP } from "@/lib/campaign-scholarship"
import { artifactNote, citationNote } from "@/lib/source-annotations"

const research = Object.values(SUPPLIED_CAMPAIGN_RESEARCH).filter((entry) => entry !== undefined)
const additional = research.flatMap(({ additionalSources }) => additionalSources ?? [])
const artifacts = [
  ...CAMPAIGNS.map(({ artifact }) => artifact),
  ...research.map(({ artifact }) => artifact),
  ...additional.filter(({ kind }) => kind === "Original advertisement"),
]
const marketEntrySources = MARKET_ENTRY.flatMap(({ milestones }) => milestones.map(({ source }) => source))
const artifactNotes = new Map(CAMPAIGNS.map(({ id, artifact }) => [artifact.url, artifactNote(id)]))

function uniqueSources(sources: SourceRef[]) {
  const seen = new Set<string>()
  return sources.filter(({ url }) => {
    const canonical = new URL(url)
    canonical.searchParams.delete("utm_source")
    canonical.pathname = canonical.pathname.replace(/\/$/, "")
    if (seen.has(canonical.href)) return false
    seen.add(canonical.href)
    return true
  })
}

const GROUPS = [
  { title: "Primary Sources and Original Advertisements", sources: artifacts },
  { title: "Scholarly and Academic Secondary Sources", sources: [
    ...BIBLIOGRAPHY,
    ...Object.values(CAMPAIGN_SCHOLARSHIP).flatMap((entry) => entry ? [entry.source] : []),
    { label: "Butler et al., General Motors’ Bankruptcy", url: "https://aabri.com/manuscripts/11787.pdf#page=17" },
    ...CAMPAIGNS.flatMap(({ secondary }) => secondary ? [secondary] : []),
    ...research.flatMap(({ scholarship }) => scholarship),
    ...additional.filter(({ kind }) => kind === "Scholarly research"),
  ] },
  { title: "Historical and Cultural Research", sources: [
    ...MARKET_EVENTS.map(({ source }) => source),
    ...Object.values(AD_EVIDENCE).flatMap((entries) => (entries ?? []).map(({ source: label, url }) => ({ label, url }))),
  ] },
  { title: "Sales and Production Data", sources: [
    ...Object.values(CAMPAIGN_UNIT_RECORDS).flatMap((entry) => entry ? [entry.source] : []),
    ...BRAND_DATASETS.flatMap(({ sources }) => sources),
    ...additional.filter(({ kind }) => kind === "Quantitative evidence"),
    MARKET_SOURCE,
  ] },
  { title: "Manufacturer Archives and Market Entry", sources: [
    ...marketEntrySources,
    ...Object.values(MANUFACTURERS).map(({ source }) => source),
    ...CAMPAIGNS.flatMap(({ sources, international }) => [
      ...(sources ?? []),
      ...(international ? [international.source] : []),
    ]),
    ...additional.filter(({ kind }) => kind === "Primary context"),
  ] },
]

function BibliographyEntry({ source }: { source: SourceRef }) {
  const citation = citationNote(source)
  const note = citation?.note ?? artifactNotes.get(source.url)
  return (
    <li className="leading-relaxed">
      {citation ? (
        <p>
          {citation.author && citation.author + " "}
          <a href={citation.edition ?? source.url} className="underline underline-offset-4">
            {citation.book ? <><cite>{citation.title}</cite>.</> : <>“{citation.title}”</>}
          </a>
          {citation.publication && <> <cite>{citation.publication}</cite>,</>}
          {citation.details && " " + citation.details}
          {source.url.startsWith("https://doi.org/") && <> <a className="underline underline-offset-4" href={source.url}>{source.url}</a>.</>}
        </p>
      ) : <a className="underline underline-offset-4" href={source.url}>{source.label}</a>}
      {note && <p className="mt-1 text-muted-foreground">{note}</p>}
    </li>
  )
}

export function SourcesSection() {
  return (
    <section id="sources" aria-labelledby="sources-heading" className="border-t border-border bg-muted/40 exhibit-section">
      <div className="exhibit-container">
        <h1 id="sources-heading" className="exhibit-heading text-navy">Sources and References</h1>
        <p className="mt-3 max-w-3xl leading-relaxed">The entries below distinguish the ads themselves from research and numerical records. Academic entries use MLA 9 and explain how each source informs the exhibit. Publication records and public case summaries identify the version available to readers.</p>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">An excerpt of Volvo’s 1992 “Drive Safely” ad appears on page 8 of the <a className="underline underline-offset-4" href="https://ttab-reading-room.uspto.gov/cms/rest/legal-proceeding/74212578/decision/EXA_16.pdf#page=8">USPTO trademark decision</a>. For background on the E.V.A. campaign film, see <a className="underline underline-offset-4" href="https://www.volvocars.com/us/safety/legacy/">Volvo’s safety history</a>. BMW’s <a className="underline underline-offset-4" href="https://newsroom.bmwgroup.com/americas/chapter-6-the-ultimate-ad-slogan-bmw-becomes-the-ultimate-driving-machine">campaign retrospective</a> includes a scan of the June 1975 <cite>Road &amp; Track</cite> ad. Toyota’s “Brothers” campaign has both a video page and a release PDF in the campaign sources. The date and original placement of the Hyundai ERIC print ad remain unconfirmed.</p>
        <div className="mt-6 max-w-5xl space-y-4">
          {GROUPS.map(({ title, sources }) => {
            const entries = uniqueSources(sources)
            if (title === "Scholarly and Academic Secondary Sources") {
              entries.sort((a, b) => (citationNote(a)?.author ?? a.label).localeCompare(citationNote(b)?.author ?? b.label))
            }
            return (
              <details key={title} className="exhibit-panel p-5">
                <summary className="cursor-pointer font-serif text-xl text-navy">{title} <span className="text-sm text-muted-foreground">({entries.length})</span></summary>
                <ul className="mt-4 space-y-4 text-sm">
                  {entries.map((source) => <BibliographyEntry key={source.url} source={source} />)}
                </ul>
              </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}
