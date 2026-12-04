import { publicAssetPath } from "@/lib/public-asset-path"
import { ERA_SLOGANS } from "@/lib/era-campaigns"
import { ARCHIVAL_SLOGANS } from "@/lib/archival-campaigns"
import { CAMPAIGNS } from "@/lib/timeline-data"
import { EXHIBIT_RESEARCH } from "@/lib/exhibit-research"
import { ResearchParagraphs } from "./research-paragraphs"

export function ShortFormsSection() {
  return (
    <section id="short-forms" aria-labelledby="short-forms-heading" className="exhibit-section bg-cream paper-texture">
      <div className="exhibit-container">
        <h1 id="short-forms-heading" className="exhibit-heading text-navy">How Slogans Make a Promise</h1>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.sloganIntroduction} className="mt-5 max-w-4xl space-y-4 leading-relaxed" />
        <div className="exhibit-panel mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Rhetorical techniques across the exhibit’s campaigns</caption>
            <thead className="bg-muted/60">
              <tr>{["Slogan", "Rhetorical technique", "Interpretation"].map((label) => <th key={label} scope="col" className="p-3">{label}</th>)}</tr>
            </thead>
            <tbody>
              {[...ARCHIVAL_SLOGANS, ...ERA_SLOGANS, ...EXHIBIT_RESEARCH.sloganTechniques].map(({ id, device, interpretation }) => {
                const campaign = CAMPAIGNS.find((item) => item.id === id)
                if (!campaign) return null
                return (
                  <tr key={id} className="border-t border-border">
                    <th scope="row" className="p-3 font-medium">
                      <a href={publicAssetPath(`/timeline/${campaign.periodId}/#${id}`)} className="text-navy underline underline-offset-4">{campaign.slogan}</a>
                      <span className="mt-1 block font-normal text-muted-foreground">{campaign.brand}</span>
                    </th>
                    <td className="p-3">{device}</td>
                    <td className="p-3">{interpretation}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-5 max-w-4xl leading-relaxed">{EXHIBIT_RESEARCH.sloganConclusion}</p>
      </div>
    </section>
  )
}
