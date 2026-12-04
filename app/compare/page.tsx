import type { Metadata } from "next"
import { Suspense } from "react"
import { BrandComparisonResearch } from "@/components/exhibit/brand-comparison-research"
import { ComparisonFromUrl } from "@/components/exhibit/comparison-section"

export const metadata: Metadata = { title: "Compare Advertisements" }

export default function ComparePage() {
  return (
    <main>
      <Suspense fallback={<p className="exhibit-container py-8">Loading campaign comparison…</p>}>
        <ComparisonFromUrl />
      </Suspense>
      <BrandComparisonResearch />
    </main>
  )
}
