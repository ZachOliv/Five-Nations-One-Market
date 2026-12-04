import { publicAssetPath } from "@/lib/public-asset-path"
import { ERA_SLOGANS } from "@/lib/era-campaigns"
import { ARCHIVAL_SLOGANS } from "@/lib/archival-campaigns"
import { CAMPAIGNS } from "@/lib/timeline-data"
import { EXHIBIT_RESEARCH } from "@/lib/exhibit-research"
import { SHORT_FORM_READINGS, countSloganWords } from "@/lib/short-form-readings"
import { ResearchParagraphs } from "./research-paragraphs"

const techniques = new Map([...ARCHIVAL_SLOGANS, ...ERA_SLOGANS, ...EXHIBIT_RESEARCH.sloganTechniques]
  .map((entry) => [entry.id, entry]))

export function ShortFormsSection() {
  const campaigns = [...CAMPAIGNS].sort((a, b) => Number(a.date.match(/\d{4}/)?.[0]) - Number(b.date.match(/\d{4}/)?.[0]))

  return (
    <section id="short-forms" aria-labelledby="short-forms-heading" className="exhibit-section bg-cream paper-texture">
      <div className="exhibit-container">
        <h1 id="short-forms-heading" className="exhibit-heading text-navy">How Slogans Make a Promise</h1>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.sloganIntroduction} className="mt-5 max-w-4xl space-y-4 leading-relaxed" />
        <section className="exhibit-panel mt-6 max-w-4xl space-y-3 p-5" aria-labelledby="slogan-history">
          <h2 id="slogan-history" className="font-serif text-2xl text-navy">How the language changed</h2>
          <p>Early Ford headlines paired broad claims with the price and construction details in the print ad. By the Thunderbird years, “Enchantment Unlimited” left much more of the promised experience to the reader’s imagination. The 1970s ads show two approaches working at the same time: Toyota’s “specialists” points to practical expertise, while BMW’s “ultimate” makes driving itself an aspiration.</p>
          <p>“Quality is Job 1” uses a number to compress an organizational promise. “Let’s Go Places” fits a whole brand into an invitation, and “Next Starts Now” uses contrast between two short words to suggest that the future is already arriving. Volvo’s two-word imperative “Drive Safely” shows that even as media and technology changed, a familiar instruction could still do the work of a brand tagline.</p>
        </section>
        <p className="mt-6 text-sm text-muted-foreground">Word counts use the displayed wording. Contractions, hyphenated words, and numerals count as one word each. Punctuation and ampersands are excluded. Labels distinguish recurring taglines, campaign phrases, ad headlines, and program or film titles.</p>
        <ul className="mt-5 grid items-start gap-4 lg:grid-cols-2">
          {campaigns.map((campaign) => {
            const [kind, literal, implied, emotion, culture] = SHORT_FORM_READINGS[campaign.id]
            const technique = techniques.get(campaign.id)
            return (
              <li key={campaign.id} className="exhibit-panel p-4" data-manufacturer={campaign.brand}>
                <details>
                  <summary className="cursor-pointer">
                    <span className="font-serif text-lg text-navy">{campaign.slogan}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      <span className="manufacturer-text font-semibold">{campaign.brand}</span> · {campaign.date} · {countSloganWords(campaign.slogan)} words · {kind}
                    </span>
                  </summary>
                  <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                    {[
                      ["Rhetorical technique", technique?.device],
                      ["Literal meaning", literal],
                      ["Implied meaning", implied],
                      ["Emotional appeal", emotion],
                      ["Cultural significance", culture],
                      ["Brand connection", technique?.interpretation],
                    ].map(([label, value]) => <div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}
                  </dl>
                  <a href={publicAssetPath(`/timeline/${campaign.periodId}/#${campaign.id}`)} className="mt-3 inline-block text-sm underline underline-offset-4">Read the campaign analysis</a>
                </details>
              </li>
            )
          })}
        </ul>
        <p className="mt-5 max-w-4xl leading-relaxed">{EXHIBIT_RESEARCH.sloganConclusion}</p>
      </div>
    </section>
  )
}
