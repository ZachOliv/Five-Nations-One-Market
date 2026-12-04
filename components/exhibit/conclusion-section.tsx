import { EXHIBIT_RESEARCH } from "@/lib/exhibit-research"
import { MANUFACTURER_CAMPAIGN_ANALYSIS } from "@/lib/manufacturer-campaign-analysis"
import { FILTER_BRANDS } from "@/lib/timeline-data"
import { ResearchParagraphs } from "./research-paragraphs"

export function ConclusionSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2"
  return (
    <section id="conclusion" aria-labelledby="conclusion-heading" className="pt-8 pb-12 md:pb-16">
      <div className="exhibit-container">
        <Heading id="conclusion-heading" className="exhibit-heading text-navy">Five Different Reasons to Buy</Heading>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.conclusion} className="mt-5 max-w-4xl space-y-4 text-pretty leading-relaxed" />
        {standalone && (
          <>
            <h2 className="mt-8 font-serif text-2xl text-navy">What changed, and what carried through</h2>
            <div className="mt-3 max-w-4xl space-y-4 leading-relaxed">
              <p>The exhibit starts with dense print ads that ask shoppers to examine prices, body styles, and mechanical details. Later campaigns let a short phrase carry a larger share of the argument. Film, online distribution, and global sporting events give viewers stories and settings through which to interpret the phrase. The change is clearest when a line such as “Start Your Impossible” can stand for a company even when a vehicle is absent.</p>
              <p>Volvo and BMW offer the clearest cases of continuity in this collection. Volvo expands safety from advice to drivers to the design of protection for different occupants. BMW moves from magazine copy to films and electric vehicles while keeping driving enjoyment in view. Hyundai changes the most visibly, addressing the cost of entering the market, then the risks of buying during a recession, and eventually technological progress.</p>
              <p>International comparisons show two possibilities for localization. BMW can name driving enjoyment in German and emphasize the engineering claim in U.S. copy. Hyundai can circulate “Next Starts Now” across markets while changing how individual audiences encounter the film. Global distribution makes shared wording easier, while the promise each manufacturer chooses to repeat still distinguishes it.</p>
            </div>
            <h2 className="mt-8 font-serif text-2xl text-navy">Findings by manufacturer</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {FILTER_BRANDS.map((brand) => <li key={brand} data-manufacturer={brand} className="exhibit-panel p-4"><h3 className="manufacturer-text font-serif text-xl">{brand}</h3><p className="mt-2 text-sm leading-relaxed">{MANUFACTURER_CAMPAIGN_ANALYSIS[brand]}</p></li>)}
            </ul>
            <p className="mt-6 max-w-4xl leading-relaxed">These short forms matter as historical artifacts because they preserve the terms on which companies asked Americans to imagine a purchase. A headline can make a social role sound natural, a small car sound expert, or a costly technology sound familiar. Reading the words with their images, sources, and timing shows how advertising participated in debates over access, work, safety, and progress.</p>
          </>
        )}
      </div>
    </section>
  )
}
