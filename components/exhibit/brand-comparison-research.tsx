import { PeriodComparisons } from "./period-comparisons"
import { ADDITIONAL_CAMPAIGN_RESEARCH } from "@/lib/additional-campaign-research"
import { EXHIBIT_RESEARCH } from "@/lib/exhibit-research"
import { ResearchParagraphs } from "./research-paragraphs"

const comparisons = [
  { id: "bmw-localization", title: "BMW · German and U.S. slogans" },
  { id: "hyundai-globalization", title: "Hyundai · Global and Korean campaign versions" },
]

export function BrandComparisonResearch() {
  return (
    <div className="exhibit-container space-y-12 py-12">
      <section aria-labelledby="campaign-evolution">
        <h2 id="campaign-evolution" className="exhibit-heading text-navy">Campaign Evolution Across Manufacturers</h2>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.campaignEvolution} className="mt-5 max-w-4xl space-y-4 leading-relaxed" />
        <div className="exhibit-panel mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="p-4 text-left font-serif text-xl text-navy">Brand Identity Comparison</caption>
            <thead className="bg-muted/60">
              <tr>{["Manufacturer", "Earlier identity", "Modern identity", "Consistent characteristics"].map((label) => <th key={label} scope="col" className="p-3">{label}</th>)}</tr>
            </thead>
            <tbody>
              {EXHIBIT_RESEARCH.brandIdentity.map(({ brand, earlier, modern, consistent }) => (
                <tr key={brand} className="border-t border-border">
                  <th scope="row" className="p-3">{brand}</th>
                  <td className="p-3">{earlier}</td><td className="p-3">{modern}</td><td className="p-3">{consistent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.brandIdentityNote} className="mt-5 max-w-4xl space-y-4 leading-relaxed" />
      </section>
      <PeriodComparisons />
      <section aria-labelledby="international">
        <h2 id="international" className="exhibit-heading text-navy">International Comparisons</h2>
        <div className="mt-5 grid gap-4">
          {comparisons.map(({ id, title }) => {
            const research = ADDITIONAL_CAMPAIGN_RESEARCH[id]
            const sections = [
              ["Historical and Cultural Context", research.background],
              ["Language and Rhetoric", research.rhetoric],
              ["Imagery and Visual Communication", research.imagery],
              ["Intended Audience", research.audience],
              ["Competitive Strategy", research.strategy],
              ["Historical Significance", research.significance],
              ["Interpretive Limitations", research.limitations],
            ]
            return (
              <article key={id} id={id} className="exhibit-panel p-5 sm:p-6">
                <h3 className="font-serif text-xl text-navy">{title}</h3>
                <ResearchParagraphs text={research.analysis} className="mt-3 space-y-3 leading-relaxed" />
                <p className="mt-3 text-sm"><strong>Main Themes</strong> · {research.themes}</p>
                <details className="mt-4 border-t border-border pt-4">
                  <summary className="cursor-pointer font-medium text-navy">Show supporting analysis and sources</summary>
                  <dl className="mt-4 grid gap-5 text-sm sm:grid-cols-2">
                    {sections.map(([label, text]) => (
                      <div key={label}>
                        <dt className="font-serif text-lg text-navy">{label}</dt>
                        <dd className="mt-1 leading-relaxed"><ResearchParagraphs text={text} className="space-y-2" /></dd>
                      </div>
                    ))}
                  </dl>
                  <h4 className="mt-5 font-serif text-lg text-navy">Sources</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>Original advertisement · <a href={research.artifact.url} className="underline underline-offset-4">{research.artifact.label}</a></li>
                    {research.additionalSources?.map((source) => (
                      <li key={source.url}>{source.kind} · <a href={source.url} className="underline underline-offset-4">{source.label}</a></li>
                    ))}
                  </ul>
                </details>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
