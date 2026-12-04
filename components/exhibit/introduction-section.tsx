import { MarketEntryTimeline } from "./market-entry-timeline"
import { MANUFACTURER_CAMPAIGN_ANALYSIS } from "@/lib/manufacturer-campaign-analysis"
import { FILTER_BRANDS, MANUFACTURERS } from "@/lib/timeline-data"

export function IntroductionSection() {
  return (
    <section id="introduction" aria-labelledby="intro-heading" className="pt-6 pb-5 md:pt-8 md:pb-6">
      <div className="exhibit-container grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 id="intro-heading" className="exhibit-heading text-navy">Five Manufacturers in the U.S. Market</h2>
          <div className="mt-5 space-y-4 text-pretty leading-relaxed">
            <p className="font-medium text-navy">In the U.S. market, a short automobile slogan taught readers what to value about a car. Ford made ownership sound widely attainable, BMW turned driving into a pleasure worth paying for, Toyota moved from small-car expertise to the satisfaction of owning one, Volvo made safety a responsibility, and Hyundai offered reassurance in a purchase that could feel risky.</p>
            <p>Across the five brands, lasting identities came from changing what a familiar promise meant. A safer drive could come to mean designing for more kinds of occupants. Reassurance could shift from the price of a car to what happened if a buyer lost a job. The words, images, and terms of each offer make those shifts visible.</p>
            <p>Choose a manufacturer in the timeline to follow its campaigns and market entry, or use the comparison tool to read two campaigns side by side.</p>
          </div>
        </div>
        <aside className="rounded-sm border-2 border-double border-charcoal/25 bg-cream p-6 paper-texture" aria-label="Manufacturer themes">
          <ul className="space-y-3 text-sm">
            {FILTER_BRANDS.map((brand) => (
              <li key={brand}>
                <h3 className="font-serif text-lg text-navy">{brand} · {MANUFACTURERS[brand].country}</h3>
                <p>{MANUFACTURERS[brand].themes}</p>
                <details className="mt-2">
                  <summary className="cursor-pointer font-medium text-navy">Overall {brand} analysis</summary>
                  <p className="mt-2 leading-relaxed">{MANUFACTURER_CAMPAIGN_ANALYSIS[brand]}</p>
                </details>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <div className="exhibit-container mt-8">
        <section className="exhibit-panel mb-6 p-5" aria-labelledby="methodology">
          <h2 id="methodology" className="font-serif text-2xl text-navy">Research Methodology</h2>
          <div className="mt-3 max-w-4xl space-y-3 leading-relaxed">
            <p>This WPI Humanities and Arts exhibit uses a deliberately selected set of U.S. print ads, television spots, and online films. Entries were chosen for their identifiable headlines or slogans, relevance to a recurring brand promise, and surviving documentation. A small set of foreign-market examples tests how those promises traveled. Archive survival and uneven coverage limit what this sample can say about any decade or national audience.</p>
            <p>Each reading asks who is speaking, whom the line addresses, and what its wording leaves implied. The image, layout, or editing can supply the missing part of the argument. Comparisons place ads from the same period side by side and account for differences in medium, audience, and price segment. For incomplete artifacts, the analysis identifies available evidence, such as a reproduced excerpt or a manufacturer’s account. Captions identify contextual images.</p>
            <p>Original ads document the pitch. Scholarship helps explain the conditions that made it plausible, and dated records describe the market around it. Sales, registrations, and production are identified by scope. Price, supply, competition, and model changes limit what sales can tell us about an ad’s reception.</p>
          </div>
        </section>
        <MarketEntryTimeline />
      </div>
    </section>
  )
}
