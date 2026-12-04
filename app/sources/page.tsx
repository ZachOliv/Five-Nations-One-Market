import type { Metadata } from "next"
import { SourcesSection } from "@/components/exhibit/sources-section"

export const metadata: Metadata = { title: "Sources and References" }

export default function SourcesPage() {
  return <main><SourcesSection /></main>
}
