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
            <p className="font-medium text-navy">Five manufacturers from different countries competed in the same American market, but their ads used short forms to tell readers to value different things. Looking at the words alongside the image and the moment in which it appeared, this exhibit asks how Ford, BMW, Toyota, Volvo, and Hyundai responded to economic conditions, cultural expectations, and technology while holding on to recognizable identities.</p>
            <p>The exhibit compares slogans and original ads with the conditions in which they appeared. A small selection of domestic-market material shows where brands carried a message across borders and where they adapted it.</p>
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
            <p>This WPI Humanities and Arts exhibit selects U.S. print ads, television spots, and online films with identifiable short forms and traceable copies. The five manufacturers give the exhibit one domestic company and four importers whose U.S. histories make it possible to compare different appeals within one market. The selection is a set of case studies, so gaps reflect the surviving sources and the scope of the project.</p>
            <p>Each reading starts with the wording, then considers the typography, images, composition, or editing that give the line meaning. History helps explain the intended audience and why the appeal was plausible at the time. Where the exhibit uses a period illustration or a thumbnail, that distinction is identified in the caption.</p>
            <p>Sales, registrations, and production help describe the setting. The exhibit records the date, geography, and scope of each figure. A change in units can also reflect price, supply, competition, or a new model, so the figures cannot isolate the effect of an advertisement.</p>
          </div>
        </section>
        <MarketEntryTimeline />
      </div>
    </section>
  )
}
