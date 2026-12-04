import type { Metadata } from "next"
import Link from "next/link"
import { CAMPAIGNS, ERAS } from "@/lib/timeline-data"

export const metadata: Metadata = { title: "Advertising Timeline" }

export default function TimelineIndex() {
  return (
    <main className="exhibit-container exhibit-section">
      <h1 className="exhibit-heading text-navy">A Century of Brand Promises</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Choose an era to explore its campaigns and filter by manufacturer.</p>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ERAS.map((era) => {
          const count = CAMPAIGNS.filter(({ periodId }) => periodId === era.id).length
          return (
            <li key={era.id} className="exhibit-panel">
              <Link href={"/timeline/" + era.id} className="block h-full rounded-lg p-5 hover:bg-muted/60">
                <p className="text-sm font-semibold text-signal">{era.label} · {count} {count === 1 ? "campaign" : "campaigns"}</p>
                <h2 className="mt-1 font-serif text-xl text-navy">{era.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{era.context}</p>
              </Link>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
