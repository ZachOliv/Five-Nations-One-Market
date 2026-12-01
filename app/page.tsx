import { ExhibitProvider } from "@/components/exhibit/exhibit-provider"
import { Hero } from "@/components/exhibit/hero"
import { IntroductionSection } from "@/components/exhibit/introduction-section"
import { TimelineNav } from "@/components/exhibit/timeline-nav"
import { TimelineSection } from "@/components/exhibit/timeline-section"
import { ComparisonSection } from "@/components/exhibit/comparison-section"
import { ShortFormsSection } from "@/components/exhibit/short-forms-section"
import { ConclusionSection } from "@/components/exhibit/conclusion-section"
import { SourcesSection } from "@/components/exhibit/sources-section"
import { Lightbox } from "@/components/exhibit/lightbox"

export default function Page() {
  return (
    <ExhibitProvider>
      <Hero />
      <main>
        <TimelineNav />
        <IntroductionSection />
        <TimelineSection />
        <ComparisonSection />
        <ShortFormsSection />
        <ConclusionSection />
        <SourcesSection />
      </main>
      <footer className="bg-charcoal py-8 text-sm text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 md:flex-row md:justify-between">
          <p className="font-serif italic text-white">Selling the American Dream</p>
          <p>
            A Digital Humanities exhibit. Advertisements remain the property of their respective
            rights holders. Illustrations are not historical advertisements.
          </p>
        </div>
      </footer>
      <Lightbox />
    </ExhibitProvider>
  )
}
