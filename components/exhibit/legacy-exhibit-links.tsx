"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { CAMPAIGNS, ERAS } from "@/lib/timeline-data"

const sections: Partial<Record<string, string>> = {
  timeline: "/timeline",
  "era-1959": "/timeline/1950s",
  compare: "/compare",
  "market-performance": "/market-data",
  "short-forms": "/slogans#short-forms",
  sources: "/sources#sources",
}

export function LegacyExhibitLinks() {
  const router = useRouter()
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const campaign = CAMPAIGNS.find(({ id }) => id === hash)
    const era = ERAS.find(({ id }) => "era-" + id === hash)
    const destination = campaign ? "/timeline/" + campaign.periodId + "#" + hash
      : era ? "/timeline/" + era.id : sections[hash]
    if (destination) router.replace(destination)
  }, [router])
  return null
}
