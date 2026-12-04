export const EXHIBIT_TITLE = "Five Nations, One Market: The Evolution of Automobile Advertising and Slogans"

export const FILTER_BRANDS = ["Ford", "BMW", "Toyota", "Volvo", "Hyundai"] as const
export type Brand = (typeof FILTER_BRANDS)[number]
export type EraStyle = "vintage" | "midcentury" | "modern"
export type PerformanceWindow = "recent" | "hyundai2009" | "volvo2020" | "toyota1974"

export interface SourceRef {
  label: string
  url: string
}

export const MANUFACTURERS: Record<Brand, {
  country: string
  themes: string
  founded: number
  usEntry: number
  source: SourceRef
}> = {
  Ford: {
    country: "United States",
    themes: "Accessibility, strength, quality, and American innovation",
    founded: 1903,
    usEntry: 1903,
    source: {"label":"The Henry Ford, Advertising the Model T","url":"https://www.thehenryford.org/collections/explore/articles/advertising-the-model-t"},
  },
  BMW: {
    country: "Germany",
    themes: "Performance, luxury, prestige, and driving pleasure",
    founded: 1916,
    usEntry: 1950,
    source: {"label":"BMW Group, mid-1950s U.S. importer history","url":"https://www.press.bmwgroup.com/middle-east/article/detail/T0045003EN/bmw-group-mobile-tradition-at-the-techno-classica-2005%3A-a-festival-of-anniversaries/"},
  },
  Toyota: {
    country: "Japan",
    themes: "Reliability, customer satisfaction, and mobility",
    founded: 1937,
    usEntry: 1957,
    source: {"label":"Toyota USA Newsroom, company history","url":"https://pressroom.toyota.com/company-history/"},
  },
  Volvo: {
    country: "Sweden",
    themes: "Safety, family, protection, and social responsibility",
    founded: 1927,
    usEntry: 1955,
    source: {"label":"Volvo Cars, U.S. export history","url":"https://www.volvocars.com/intl/media/press-releases/9CC8B92E443C7AD9/"},
  },
  Hyundai: {
    country: "South Korea",
    themes: "Affordability, consumer confidence, innovation, and brand transformation",
    founded: 1967,
    usEntry: 1986,
    source: {"label":"Hyundai, 1967–2000 corporate history","url":"https://www.hyundai.com/worldwide/en/footer/corporate/history/1967-2000"},
  },
}

export interface Period {
  id: string
  label: string
  navLabel: string
  start: number
  end: number
  title: string
  context: string
  style: EraStyle
}

export const ERAS: Period[] = [
  { id: "1910s", label: "1910s", navLabel: "1910s", start: 1910, end: 1919, title: "Making the case for the motor car", context: "Early Ford advertising emphasized price, ease of operation, and construction.", style: "vintage" },
  { id: "1920s", label: "1920s", navLabel: "1920s", start: 1920, end: 1929, title: "Mass motoring", context: "Ford marketed the automobile as practical everyday transportation.", style: "vintage" },
  { id: "1930s", label: "1930s", navLabel: "1930s", start: 1930, end: 1939, title: "Value in the Depression", context: "Manufacturers gave buyers reasons to justify a major purchase.", style: "vintage" },
  { id: "1940s", label: "1940s", navLabel: "1940s", start: 1940, end: 1949, title: "The wartime and postwar market", context: "Wartime interruption and postwar scarcity changed what manufacturers could sell.", style: "vintage" },
  { id: "1950s", label: "1950s", navLabel: "1950s", start: 1950, end: 1959, title: "Prosperity and new entrants", context: "Personal style gained importance as additional overseas brands entered the market.", style: "midcentury" },
  { id: "1964", label: "1960s", navLabel: "1960s", start: 1960, end: 1969, title: "New identities for new audiences", context: "Manufacturers refined the connection between a car and a buyer’s identity.", style: "midcentury" },
  { id: "1973", label: "1970s", navLabel: "1970s", start: 1970, end: 1979, title: "Efficiency and performance", context: "Fuel costs made efficiency more salient, while premium brands sold a different kind of value.", style: "midcentury" },
  { id: "1980s", label: "1980s", navLabel: "1980s", start: 1980, end: 1989, title: "Quality, satisfaction and affordability", context: "Imported brands and established manufacturers competed for consumers’ confidence.", style: "modern" },
  { id: "1990s", label: "1990s", navLabel: "1990s", start: 1990, end: 1999, title: "A promise worth repeating", context: "Short brand lines helped manufacturers stand for a recognizable benefit.", style: "modern" },
  { id: "2000s", label: "2000s", navLabel: "2000s", start: 2000, end: 2009, title: "New media and new risks", context: "Online film changed where audiences could encounter a brand. The recession changed what buyers feared.", style: "modern" },
  { id: "2010s", label: "2010s", navLabel: "2010s", start: 2010, end: 2019, title: "Mobility and responsibility", context: "Brand campaigns stretched from the everyday trip to questions about who gets protected.", style: "modern" },
  { id: "2020s", label: "2020s", navLabel: "2020s", start: 2020, end: 2029, title: "Brand identity in transition", context: "Electrification, public events and new mobility technologies gave brands new material for established promises.", style: "modern" },
]

export interface Campaign {
  id: string
  periodId: string
  brand: Brand
  date: string
  market: string
  slogan: string
  background: string
  analysis: string
  targetAudience: string
  imagery: string
  positioning: string
  strategy: string
  artifact: SourceRef
  secondary?: SourceRef
  sources?: SourceRef[]
  international?: { analysis: string; source: SourceRef }
  performanceWindow?: PerformanceWindow
  performanceNote?: string
}

export { CAMPAIGNS } from "./campaign-data"

const PERIOD_NOTES: Partial<Record<string, string>> = {
  "1920s-BMW": "BMW began automobile production in Germany after acquiring Fahrzeugfabrik Eisenach in 1928. Its U.S. import history came later.",
  "1920s-Volvo": "Volvo began building cars in Sweden in 1927. Its sustained U.S. export program began in the 1950s.",
  "1930s-Toyota": "Toyota Motor Corporation was established in 1937. Its early passenger-car development took place in Japan.",
  "1950s-Toyota": "Toyota organized its U.S. sales subsidiary in 1957 and brought the Toyopet Crown to the American market.",
  "1950s-BMW": "BMW vehicles reached the United States through importer Max Hoffman in the 1950s. BMW of North America took over U.S. distribution in 1975.",
  "1950s-Volvo": "Volvo began exporting cars commercially to the United States in 1955 and equipped selected Swedish models with the modern three-point safety belt in 1959.",
  "1964-Hyundai": "Hyundai Motor Company was founded in South Korea in 1967. It began selling cars in the United States in 1986.",
  "1973-Hyundai": "Hyundai developed the Pony in South Korea during the 1970s. Its first U.S. sales came in 1986.",
  "1990s-Hyundai": "Contemporary reporting documents the 1992 return to “Cars That Make Sense.” The exhibit includes the contemporary report. The original 1992 execution and campaign-period figures remain unverified.",
}

export function getCoverage(period: Period, brand: Brand) {
  const manufacturer = MANUFACTURERS[brand]
  const key = `${period.id}-${brand}`
  const note = PERIOD_NOTES[key]
  if (period.end < manufacturer.founded) {
    return { status: "Before founding", text: `${brand} was founded in ${manufacturer.founded}.`, source: manufacturer.source }
  }
  if (period.end < manufacturer.usEntry) {
    return { status: "Before U.S. entry", text: note ?? `${brand} entered the U.S. market in the ${Math.floor(manufacturer.usEntry / 10) * 10}s.`, source: manufacturer.source }
  }
  return {
    status: "Artifact unverified",
    text: note ?? "The exhibit has yet to verify an original campaign artifact for this brand and period.",
    source: key === "1990s-Hyundai"
      ? { label: "Los Angeles Times, contemporary report on the 1992 campaign", url: "https://www.latimes.com/archives/la-xpm-1992-09-30-fi-295-story.html" }
      : key === "1950s-Volvo"
        ? { label: "Volvo Cars, U.S. safety heritage", url: "https://history.volvocars.us/" }
        : manufacturer.source,
  }
}

export const BIBLIOGRAPHY = [
  {"label":"Roland Marchand, Advertising the American Dream (University of California Press, 1985)","url":"https://www.ucpress.edu/books/advertising-the-american-dream/epub-pdf"},
  {"label":"James J. Flink, The Automobile Age (MIT Press)","url":"https://mitpress.mit.edu/9780262560559/the-automobile-age/"},
  {"label":"BMW Design: An Analysis of ‘Joy’, Part 2 (Northumbria University research record)","url":"https://researchportal.northumbria.ac.uk/en/publications/bmw-design-an-analysis-of-joy-part-2/"},
  {"label":"Rebecca Hope Smith, Ready, Steady, Go: Toyota’s Advertising in America, 1958–1979 (Georgia Southern University, 2006)","url":"https://digitalcommons.georgiasouthern.edu/etd/593/"},
  {"label":"Mats Urde, The brand core and its management over time, Journal of Product & Brand Management 25(1), 2016","url":"https://doi.org/10.1108/JPBM-05-2015-0875"},
  {"label":"Columbia Business School CaseWorks, Hyundai (A, B, C, and D)","url":"https://caseworks.business.columbia.edu/caseworks/hyundai-b-c-and-d"},
  {"label":"Federal Reserve Bank of Cleveland, Semiconductor Shortages and Vehicle Production and Prices","url":"https://www.clevelandfed.org/publications/economic-commentary/2021/ec-202117-semiconductor-shortages-vehicle-production-prices"},
]
