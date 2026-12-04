import type { Metadata } from "next"
import { ConclusionSection } from "@/components/exhibit/conclusion-section"

export const metadata: Metadata = { title: "Conclusion" }

export default function ConclusionPage() {
  return <main><ConclusionSection standalone /></main>
}
