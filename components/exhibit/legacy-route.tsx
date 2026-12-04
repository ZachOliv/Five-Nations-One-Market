"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function LegacyRoute({ destination, label }: { destination: string; label: string }) {
  const router = useRouter()

  useEffect(() => {
    router.replace(destination + window.location.hash)
  }, [destination, router])

  return (
    <main className="exhibit-container exhibit-section">
      <Link href={destination} className="underline underline-offset-4">{label}</Link>
    </main>
  )
}
