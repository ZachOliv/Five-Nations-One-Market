import type { Metadata } from "next"
import { SalesExplorer } from "@/components/exhibit/sales-explorer"
import { MarketEntryTimeline } from "@/components/exhibit/market-entry-timeline"
import { EXHIBIT_RESEARCH } from "@/lib/exhibit-research"
import { ResearchParagraphs } from "@/components/exhibit/research-paragraphs"

export const metadata: Metadata = { title: "Market Data" }

export default function MarketDataPage() {
  return (
    <main className="exhibit-container exhibit-section space-y-10">
      <header>
        <h1 className="exhibit-heading text-navy">Market Data</h1>
        <p className="mt-3 max-w-3xl leading-relaxed">Explore available U.S. sales, market share, campaign dates, and historical events. These records show the conditions in which advertising appeared. They cannot tell us how many purchases an ad caused.</p>
      </header>
      <SalesExplorer />
      <MarketEntryTimeline />
      <section aria-labelledby="interpreting-effectiveness">
        <h2 id="interpreting-effectiveness" className="exhibit-heading text-navy">Reading Sales Alongside Advertising</h2>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.effectiveness} className="mt-4 max-w-4xl space-y-4 leading-relaxed" />
        <a href="https://aabri.com/manuscripts/11787.pdf#page=17" className="mt-3 inline-block underline underline-offset-4">Ward’s historical shares, Appendix Table 2</a>
      </section>
    </main>
  )
}
