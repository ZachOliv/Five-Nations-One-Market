"use client"

import { createContext, useContext, useState } from "react"
import { type Brand } from "@/lib/timeline-data"

export interface LightboxImage {
  src: string
  alt: string
  caption: string
}

function useExhibitState() {
  const [activeBrands, setActiveBrands] = useState<Brand[]>([])
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null)

  return {
    activeBrands,
    lightbox,
    toggleBrand: (brand: Brand) => setActiveBrands((current) =>
      current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand],
    ),
    clearBrands: () => setActiveBrands([]),
    openLightbox: setLightbox,
    closeLightbox: () => setLightbox(null),
  }
}

const ExhibitContext = createContext<ReturnType<typeof useExhibitState> | null>(null)

export function ExhibitProvider({ children }: { children: React.ReactNode }) {
  const value = useExhibitState()
  return <ExhibitContext.Provider value={value}>{children}</ExhibitContext.Provider>
}

export function useExhibit() {
  const context = useContext(ExhibitContext)
  if (!context) throw new Error("useExhibit must be used within ExhibitProvider")
  return context
}
