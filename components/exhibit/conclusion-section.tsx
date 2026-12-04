import { EXHIBIT_RESEARCH } from "@/lib/exhibit-research"
import { ResearchParagraphs } from "./research-paragraphs"

export function ConclusionSection() {
  return (
    <section id="conclusion" aria-labelledby="conclusion-heading" className="pt-5 pb-12 md:pt-6 md:pb-16">
      <div className="exhibit-container">
        <h2 id="conclusion-heading" className="exhibit-heading text-navy">Five Different Reasons to Buy</h2>
        <ResearchParagraphs text={EXHIBIT_RESEARCH.conclusion} className="mt-5 max-w-4xl space-y-4 text-pretty leading-relaxed" />
      </div>
    </section>
  )
}
