"use client"

import Image from "next/image"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useExhibit } from "./exhibit-provider"

export function Lightbox() {
  const { lightbox, closeLightbox } = useExhibit()

  return (
    <Dialog open={lightbox !== null} onOpenChange={(open) => !open && closeLightbox()}>
      <DialogContent className="max-h-[92vh] gap-3 bg-charcoal p-3 text-white ring-white/10 sm:max-w-5xl sm:p-4">
        {lightbox && (
          <>
            <div className="relative h-[70vh] w-full">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="(min-width: 1024px) 1000px, 100vw"
                className="object-contain"
              />
            </div>
            <DialogTitle className="font-serif text-lg text-white">{lightbox.alt}</DialogTitle>
            <DialogDescription className="text-white/70">{lightbox.caption}</DialogDescription>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
