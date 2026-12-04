"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const pages = [
  { href: "/", label: "Overview" },
  { href: "/timeline", label: "Timeline" },
  { href: "/compare", label: "Compare" },
  { href: "/slogans", label: "Slogans" },
  { href: "/market-data", label: "Market Data" },
  { href: "/conclusion", label: "Conclusion" },
  { href: "/sources", label: "Sources" },
]

export function SiteNavigation() {
  const pathname = usePathname()
  const current = pages.find(({ href }) => pathname === href || pathname.startsWith(href + "/"))

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-navy text-primary-foreground">
      <nav aria-label="Exhibit pages" className="exhibit-container flex min-h-14 items-stretch justify-between gap-4">
        <Link href="/" className="hidden self-center whitespace-nowrap font-serif text-lg lg:block">Five Nations, One Market</Link>
        <ul className="flex min-w-0 w-full overflow-x-auto md:w-auto">
          {pages.map(({ href, label }) => (
            <li key={href} className="flex shrink-0">
              <Link href={href} aria-current={href === current?.href ? "page" : undefined}
                className="flex min-h-14 w-full items-center justify-center border-b-2 border-transparent whitespace-nowrap px-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white aria-[current=page]:border-cream aria-[current=page]:bg-white/10 aria-[current=page]:text-white sm:px-4">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
