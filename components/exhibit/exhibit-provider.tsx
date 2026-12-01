"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { ERAS, type Brand, type Era } from "@/lib/timeline-data"

export interface LightboxImage {
  src: string
  alt: string
  caption: string
}

interface ExhibitState {
  activeBrands: Brand[]
  toggleBrand: (brand: Brand) => void
  clearBrands: () => void
  visibleEras: Era[]
  isEraVisible: (era: Era) => boolean
  activeEraId: string
  setActiveEraId: (id: string) => void
  comparePair: [string, string]
  setCompareSide: (side: 0 | 1, eraId: string) => void
  swapCompare: () => void
  lightbox: LightboxImage | null
  openLightbox: (image: LightboxImage) => void
  closeLightbox: () => void
}

const ExhibitContext = createContext<ExhibitState | null>(null)

export function ExhibitProvider({ children }: { children: React.ReactNode }) {
  const [activeBrands, setActiveBrands] = useState<Brand[]>([])
  const [activeEraId, setActiveEraId] = useState(ERAS[0].id)
  const [comparePair, setComparePair] = useState<[string, string]>(["1950s", "1959"])
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null)

  const toggleBrand = useCallback((brand: Brand) => {
    setActiveBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    )
  }, [])

  const isEraVisible = useCallback(
    (era: Era) =>
      activeBrands.length === 0 || era.brands.some((b) => activeBrands.includes(b)),
    [activeBrands],
  )

  const visibleEras = useMemo(() => ERAS.filter(isEraVisible), [isEraVisible])

  const setCompareSide = useCallback((side: 0 | 1, eraId: string) => {
    setComparePair((prev) => {
      const next: [string, string] = [...prev]
      next[side] = eraId
      return next
    })
  }, [])

  const value = useMemo<ExhibitState>(
    () => ({
      activeBrands,
      toggleBrand,
      clearBrands: () => setActiveBrands([]),
      visibleEras,
      isEraVisible,
      activeEraId,
      setActiveEraId,
      comparePair,
      setCompareSide,
      swapCompare: () => setComparePair(([a, b]) => [b, a]),
      lightbox,
      openLightbox: setLightbox,
      closeLightbox: () => setLightbox(null),
    }),
    [activeBrands, toggleBrand, visibleEras, isEraVisible, activeEraId, comparePair, setCompareSide, lightbox],
  )

  return <ExhibitContext.Provider value={value}>{children}</ExhibitContext.Provider>
}

export function useExhibit() {
  const ctx = useContext(ExhibitContext)
  if (!ctx) throw new Error("useExhibit must be used within ExhibitProvider")
  return ctx
}
