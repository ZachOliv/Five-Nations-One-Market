import { ExternalLink } from "lucide-react"
import { BIBLIOGRAPHY, type BibliographyEntry } from "@/lib/timeline-data"

const GROUPS: { type: BibliographyEntry["type"]; title: string }[] = [
  { type: "archive", title: "Advertisement Archives & Collections" },
  { type: "book", title: "Academic Sources" },
  { type: "government", title: "Government & Historical Records" },
  { type: "industry", title: "Industry Sources" },
]

export function SourcesSection() {
  return (
    <section id="sources" aria-labelledby="sources-heading" className="border-t border-border bg-muted/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-signal">Sources and References</p>
        <h2 id="sources-heading" className="mt-2 font-serif text-3xl text-navy md:text-4xl">
          Bibliography
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-sm text-muted-foreground">
          These are starting references for further research. Before publishing, confirm each
          claim against the specific page, advertisement, or record you cite, and link directly to
          the original advertisements you use. Edit this list in{" "}
          <code className="rounded bg-background px-1">lib/timeline-data.ts</code>.
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {GROUPS.map((group) => {
            const entries = BIBLIOGRAPHY.filter((b) => b.type === group.type)
            if (entries.length === 0) return null
            return (
              <div key={group.type}>
                <h3 className="border-b border-border pb-2 font-serif text-xl text-navy">{group.title}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {entries.map((entry) => (
                    <li key={entry.citation} className="pl-6 -indent-6 text-sm leading-relaxed">
                      {entry.url ? (
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground underline decoration-border underline-offset-4 hover:text-navy hover:decoration-navy"
                        >
                          {entry.citation}
                          <ExternalLink className="ml-1 inline size-3" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        entry.citation
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
