"use client"

import Image from "next/image"
import { ImagePlus, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Era } from "@/lib/timeline-data"
import { useExhibit } from "./exhibit-provider"

export function AdSlot({ era, compact = false }: { era: Era; compact?: boolean }) {
  const { openLightbox } = useExhibit()
  const ad = era.advertisement

  if (ad.src) {
    const caption = [ad.alt, ad.credit].filter(Boolean).join(" — ")
    return (
      <figure className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => openLightbox({ src: ad.src, alt: ad.alt, caption })}
          className="group relative aspect-[3/4] w-full overflow-hidden rounded-md border border-border bg-muted"
          aria-label={`Enlarge advertisement: ${ad.alt}`}
        >
          <Image
            src={ad.src}
            alt={ad.alt}
            fill
            sizes="(min-width: 768px) 320px, 100vw"
            className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </button>
        {ad.credit && <figcaption className="text-xs text-muted-foreground">{ad.credit}</figcaption>}
      </figure>
    )
  }

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-border bg-muted/60 p-4 text-center",
        compact ? "aspect-[4/3]" : "aspect-[3/4]",
      )}
    >
      <ImagePlus className="size-6 text-muted-foreground" aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Advertisement slot
      </p>
      <p className="text-pretty text-sm text-foreground">{ad.suggestion}</p>
      {!compact && (
        <p className="text-pretty text-xs text-muted-foreground">
          Place the file in <code className="rounded bg-background px-1">/public/ads/</code> and set{" "}
          <code className="rounded bg-background px-1">advertisement.src</code> for{" "}
          <code className="rounded bg-background px-1">{era.id}</code>.
        </p>
      )}
    </div>
  )
}
