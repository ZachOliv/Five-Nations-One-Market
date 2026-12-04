"use client"

import Image from "next/image"
import { publicAssetPath } from "@/lib/public-asset-path"
import { useState } from "react"
import { Maximize2 } from "lucide-react"
import type { VehiclePhoto } from "@/lib/vehicle-photos"
import { useExhibit } from "./exhibit-provider"

export function VehiclePhotoFigure({ photo, campaignImage = false }: { photo: VehiclePhoto; campaignImage?: boolean }) {
  const { openLightbox } = useExhibit()
  const [src, setSrc] = useState<string | null>(photo.src)

  return (
    <figure className="bg-muted/50">
      {src && (
        <button
          type="button"
          onClick={() => openLightbox({ src: publicAssetPath(src), alt: photo.alt, caption: campaignImage ? `${photo.alt} · ${photo.author}` : `Photograph by ${photo.author}` })}
          className="group relative block aspect-[16/10] w-full overflow-hidden md:aspect-[16/8]"
          aria-label={`Enlarge image: ${photo.alt}`}
        >
          <Image
            src={publicAssetPath(src)}
            alt={photo.alt}
            fill
            unoptimized
            sizes="(min-width: 1024px) 900px, 100vw"
            onError={() => setSrc(src === photo.src ? photo.original ?? null : null)}
            className="object-contain"
          />
          <span className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground">
            <Maximize2 className="size-4" aria-hidden="true" />
          </span>
        </button>
      )}
      <figcaption className="px-4 py-3 text-xs text-muted-foreground">
        <a className="font-medium text-foreground underline underline-offset-4" href={photo.source}>
          {photo.alt}
        </a>
        {" · "}{photo.author}{" · "}
        {photo.licenseUrl ? (
          <a className="underline underline-offset-4" href={photo.licenseUrl}>{photo.license}</a>
        ) : photo.license}
      </figcaption>
    </figure>
  )
}
