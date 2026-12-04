import type { Metadata } from "next"
import { LegacyRoute } from "@/components/exhibit/legacy-route"
import { notFound } from "next/navigation"
import { ERAS } from "@/lib/timeline-data"
import { TimelineSection } from "@/components/exhibit/timeline-section"

type Props = { params: Promise<{ period: string }> }

export function generateStaticParams() {
  return [...ERAS.map(({ id }) => ({ period: id })), { period: "1959" }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { period } = await params
  const era = ERAS.find(({ id }) => id === period)
  return { title: era ? era.label + " · " + era.title : "Advertising Timeline" }
}

export default async function TimelinePage({ params }: Props) {
  const { period } = await params
  const era = ERAS.find(({ id }) => id === period)
  if (period === "1959") return <LegacyRoute destination="/timeline/1950s" label="Continue to the 1950s timeline" />
  if (!era) notFound()
  return <main><TimelineSection period={era} /></main>
}
