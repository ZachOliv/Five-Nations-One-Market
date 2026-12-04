import Link from "next/link"
import { Hero } from "@/components/exhibit/hero"
import { IntroductionSection } from "@/components/exhibit/introduction-section"
import { ConclusionSection } from "@/components/exhibit/conclusion-section"
import { LegacyExhibitLinks } from "@/components/exhibit/legacy-exhibit-links"

const destinations = [
  { href: "/timeline", title: "Advertising timeline", description: "Browse original campaigns by era and filter by manufacturer." },
  { href: "/compare", title: "Compare advertisements", description: "Read two campaigns side by side." },
  { href: "/slogans", title: "Slogans", description: "See how short phrases make different promises." },
  { href: "/market-data", title: "Market Data", description: "Explore sourced U.S. sales, market share, and campaign dates." },
  { href: "/conclusion", title: "Conclusion", description: "Read the findings across manufacturers and eras." },
  { href: "/sources", title: "Sources", description: "Find advertisements, historical research, and datasets." },
]

export default function Page() {
  return (
    <>
      <LegacyExhibitLinks />
      <Hero />
      <main>
        <section className="pt-12 pb-6 md:pt-16" aria-labelledby="explore-heading">
          <div className="exhibit-container">
            <h2 id="explore-heading" className="exhibit-heading text-navy">Explore the exhibit</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map(({ href, title, description }) => (
                <li key={href} className="exhibit-panel">
                  <Link href={href} className="block h-full rounded-lg p-5 hover:bg-muted/60">
                    <h3 className="font-serif text-xl text-navy">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <IntroductionSection />
        <ConclusionSection />
      </main>
    </>
  )
}
