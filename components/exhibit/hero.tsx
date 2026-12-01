import Image from "next/image"
import { ArrowDown } from "lucide-react"

const LINKS = [
  { href: "#introduction", label: "Introduction" },
  { href: "#timeline", label: "Timeline" },
  { href: "#compare", label: "Compare" },
  { href: "#short-forms", label: "Short Forms" },
  { href: "#conclusion", label: "Conclusion" },
  { href: "#sources", label: "Sources" },
]

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-navy text-primary-foreground">
      <Image
        src="/images/hero-highway.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-55"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/50 to-navy" />

      <div className="mx-auto flex max-w-6xl flex-col px-4">
        <nav aria-label="Sections" className="flex items-center justify-between gap-4 py-5">
          <span className="font-serif text-sm italic tracking-wide">A Digital Humanities Exhibit</span>
          <ul className="hidden gap-5 text-sm md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-primary-foreground/80 transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-h-[70vh] flex-col justify-center py-16">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[oklch(0.8_0.1_27)]">
            <span className="h-px w-10 bg-current" aria-hidden="true" />
            1908 — Present
          </div>
          <h1 className="mt-5 max-w-4xl text-balance font-serif text-5xl leading-[1.05] md:text-7xl">
            Selling the American Dream
          </h1>
          <p className="mt-4 max-w-3xl text-balance font-serif text-xl italic text-primary-foreground/85 md:text-2xl">
            The Evolution of Automobile Advertising and Slogans
          </p>
          <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-primary-foreground/75">
            A museum-style journey through a century of car advertising, showing how Ford, Chevrolet,
            Volkswagen, Toyota, and others used short slogans and powerful images to reflect, and
            shape, American culture.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#timeline"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-signal px-5 text-sm font-medium text-white transition-colors hover:bg-signal/90"
            >
              Begin the journey
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#compare"
              className="inline-flex h-11 items-center rounded-md border border-white/30 px-5 text-sm font-medium transition-colors hover:bg-white/10"
            >
              Compare advertisements
            </a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
            {[
              ["12", "Timeline stops"],
              ["100+", "Years of ads"],
              ["4", "Featured brands"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-serif text-3xl">{value}</dd>
                <dd className="text-xs text-primary-foreground/70">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  )
}
