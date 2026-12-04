import { MANUFACTURER_CAMPAIGN_ANALYSIS } from "@/lib/manufacturer-campaign-analysis"
import { FILTER_BRANDS, MANUFACTURERS } from "@/lib/timeline-data"

export function IntroductionSection() {
  return (
    <section id="introduction" aria-labelledby="intro-heading" className="pt-6 pb-5 md:pt-8 md:pb-6">
      <div className="exhibit-container grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 id="intro-heading" className="exhibit-heading text-navy">Five Manufacturers in the U.S. Market</h2>
          <div className="mt-5 space-y-4 text-pretty leading-relaxed">
            <p>From the 1910s to the present, the exhibit follows five manufacturers and their efforts to reach American buyers. Their advertising shows how value, prestige, reliability, safety, and confidence became promises people could remember.</p>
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
    </section>
  )
}
