"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, Columns2, ExternalLink, Maximize2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Era, EraStyle } from "@/lib/timeline-data"
import { AdSlot } from "./ad-slot"
import { VideoSlot } from "./video-slot"
import { useExhibit } from "./exhibit-provider"

const STYLE: Record<
  EraStyle,
  { section: string; card: string; heading: string; year: string; image: string; rule: string }
> = {
  vintage: {
    section: "bg-cream paper-texture",
    card: "rounded-sm border-2 border-double border-charcoal/30 bg-[oklch(0.975_0.02_85)] shadow-[4px_4px_0_0_oklch(0.26_0.008_260/0.12)]",
    heading: "font-serif italic",
    year: "font-serif",
    image: "sepia-[.35]",
    rule: "border-charcoal/25",
  },
  midcentury: {
    section: "bg-[oklch(0.975_0.012_85)]",
    card: "rounded-2xl border border-navy/15 bg-card shadow-md shadow-navy/5",
    heading: "font-serif",
    year: "font-serif",
    image: "",
    rule: "border-navy/15",
  },
  modern: {
    section: "bg-background",
    card: "rounded-lg border border-border bg-card shadow-sm",
    heading: "font-sans font-semibold tracking-tight",
    year: "font-sans font-semibold tracking-tighter",
    image: "",
    rule: "border-border",
  },
}

export function EraCard({ era, index }: { era: Era; index: number }) {
  const { setActiveEraId, setCompareSide, openLightbox } = useExhibit()
  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const panelId = useId()
  const style = STYLE[era.style]

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const reveal = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          reveal.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    const active = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActiveEraId(era.id),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    reveal.observe(el)
    active.observe(el)
    return () => {
      reveal.disconnect()
      active.disconnect()
    }
  }, [era.id, setActiveEraId])

  const compareThis = () => {
    setCompareSide(0, era.id)
    document.getElementById("compare")?.scrollIntoView()
  }

  return (
    <section
      ref={sectionRef}
      id={`era-${era.id}`}
      aria-labelledby={`era-title-${era.id}`}
      className={cn("relative py-14 md:py-20", style.section)}
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-[160px_1fr] md:gap-10">
        <div className="md:sticky md:top-36 md:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-signal">
            Stop {String(index + 1).padStart(2, "0")}
          </p>
          <p className={cn("text-5xl leading-none text-navy md:text-6xl", style.year)}>{era.label}</p>
        </div>

        <article
          data-visible={visible}
          className={cn("era-reveal overflow-hidden", style.card)}
        >
          <button
            type="button"
            onClick={() =>
              openLightbox({
                src: era.illustration.src,
                alt: era.illustration.alt,
                caption: "Illustrative image created for this exhibit. Not a historical advertisement.",
              })
            }
            className="group relative block aspect-[21/8] w-full overflow-hidden"
            aria-label={`Enlarge illustration: ${era.illustration.alt}`}
          >
            <Image
              src={era.illustration.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 900px, 100vw"
              className={cn("object-cover transition-transform duration-500 group-hover:scale-[1.03]", style.image)}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-3 text-[11px] text-white/90">
              Illustration, not a historical ad
            </span>
            <span className="absolute right-3 bottom-2 flex size-7 items-center justify-center rounded-full bg-background/90 text-foreground">
              <Maximize2 className="size-3.5" aria-hidden="true" />
            </span>
          </button>

          <div className="flex flex-col gap-6 p-5 md:p-8">
            <header className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-1.5">
                {era.manufacturers.map((m) => (
                  <Badge key={m} variant="secondary" className="border border-navy/15">
                    {m}
                  </Badge>
                ))}
              </div>
              <h3 id={`era-title-${era.id}`} className={cn("text-balance text-2xl text-navy md:text-3xl", style.heading)}>
                {era.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Campaign:</span> {era.campaign}
              </p>
            </header>

            <div className="grid gap-6 md:grid-cols-[1fr_220px]">
              <div className="flex flex-col gap-5">
                <SloganBlock era={era} />
                <p className="text-pretty leading-relaxed">{era.summary}</p>
                <dl className={cn("grid gap-3 border-t pt-4 text-sm sm:grid-cols-2", style.rule)}>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Target audience</dt>
                    <dd className="mt-1">{era.targetAudience}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Core message</dt>
                    <dd className="mt-1">{era.coreMessage}</dd>
                  </div>
                </dl>
              </div>
              <AdSlot era={era} />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {expanded ? "Hide analysis" : "Read the full analysis"}
                <ChevronDown
                  className={cn("size-4 transition-transform", expanded && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={compareThis}
                className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-secondary"
              >
                <Columns2 className="size-4" aria-hidden="true" />
                Compare this ad
              </button>
            </div>

            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out",
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
              inert={!expanded}
            >
              <div className="overflow-hidden">
                <div className={cn("flex flex-col gap-6 border-t pt-6", style.rule)}>
                  <AnalysisBlock title="Historical background" body={era.background} />
                  <AnalysisBlock title="Marketing strategy" body={era.strategy} />
                  <AnalysisBlock title="American culture & consumer preferences" body={era.culture} />
                  <div className="rounded-md border-l-4 border-signal bg-signal/5 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-signal">
                      Advertising claims vs. the actual vehicle
                    </h4>
                    <p className="mt-2 text-pretty leading-relaxed">{era.claimsVsReality}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Television commercial
                    </h4>
                    <VideoSlot era={era} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Sources for this stop
                    </h4>
                    <ul className="flex flex-col gap-1.5 text-sm">
                      {era.sources.map((s) => (
                        <li key={s.label}>
                          {s.url ? (
                            <a
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-navy underline underline-offset-4 hover:text-signal"
                            >
                              {s.label}
                              <ExternalLink className="size-3" aria-hidden="true" />
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          ) : (
                            <span>{s.label}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function SloganBlock({ era }: { era: Era }) {
  if (!era.slogan) {
    return (
      <p className="rounded-md border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
        No single slogan is attributed here. Add one from your primary source in{" "}
        <code className="rounded bg-muted px-1">lib/timeline-data.ts</code>.
      </p>
    )
  }
  return (
    <figure className="border-l-4 border-navy pl-4">
      <p className="font-serif text-2xl text-navy md:text-3xl">{`\u201C${era.slogan.text}\u201D`}</p>
      <figcaption className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>{era.slogan.attribution}</span>
        {era.slogan.status === "verify" && (
          <Badge variant="outline" className="border-signal/40 text-signal">
            Verify with source
          </Badge>
        )}
      </figcaption>
    </figure>
  )
}

function AnalysisBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h4>
      <p className="mt-2 text-pretty leading-relaxed">{body}</p>
    </div>
  )
}
