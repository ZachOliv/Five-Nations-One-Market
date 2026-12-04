import { publicAssetPath } from "@/lib/public-asset-path"
import { ERAS } from "@/lib/timeline-data"
import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-navy text-primary-foreground">
      <Image
        src={publicAssetPath("/images/monument-valley-road.jpg")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[center_58%] opacity-65"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/65 via-navy/55 to-navy" />

      <div className="exhibit-container flex flex-col">
        <div className="flex min-h-[70vh] flex-col justify-center py-16">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[oklch(0.8_0.1_27)]">
            <span className="h-px w-10 bg-current" aria-hidden="true" />
            1908 — Present
          </div>
          <h1 className="mt-5 max-w-4xl text-balance font-serif text-5xl leading-[1.05] md:text-7xl">
            Five Nations, One Market:
          </h1>
          <p className="mt-4 max-w-3xl text-balance font-serif text-xl italic text-primary-foreground/85 md:text-2xl">
            The Evolution of Automobile Advertising and Slogans
          </p>
          <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-primary-foreground/75">
            A century of advertising from Ford, BMW, Toyota, Volvo, and Hyundai in the United States.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/timeline"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-signal px-5 text-sm font-medium text-white transition-colors hover:bg-signal/90"
            >
              Browse the timeline
            </Link>
            <Link
              href="/compare"
              className="inline-flex h-11 items-center rounded-md border border-white/30 px-5 text-sm font-medium transition-colors hover:bg-white/10"
            >
              Compare advertisements
            </Link>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
            {[
              [String(ERAS.length), "Timeline stops"],
              ["100+", "Years of ads"],
              ["5", "Featured brands"],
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
      <p className="exhibit-container pb-4 text-xs text-primary-foreground/70">
        <a className="underline underline-offset-4" href="https://unsplash.com/photos/black-concrete-road-close-up-photography-COak4yGPWfU">
          Monument Valley road photograph by Tamas Szedlak
        </a>
      </p>
    </header>
  )
}
