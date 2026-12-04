import { MARKET_SOURCE, MARKET_TOTALS, SALES_WINDOWS } from "./market-data"
import { CAMPAIGNS, FILTER_BRANDS, type Brand, type SourceRef } from "./timeline-data"

interface BrandDataset {
  brand: Brand
  start: number
  sales: number[]
  scope: string
  sources: SourceRef[]
  comparableWith?: string
  market?: Partial<Record<number, number>>
  referenceOnly?: boolean
}

const ref = (label: string, url: string): SourceRef => ({ label, url })
const usitc = ref("USITC, Motor Vehicles, table 5 (Ward’s)", "https://www.govinfo.gov/content/pkg/GOVPUB-ITC1-PURL-LPS31631/pdf/GOVPUB-ITC1-PURL-LPS31631.pdf#page=50")
const bts = ref("BTS, Transportation Statistics Annual Report, historical passenger-car totals", "https://rosap.ntl.bts.gov/view/dot/11971/dot_11971_DS1.pdf#page=136")
const modernScopes: Record<Brand, string> = {
  Ford: "Ford brand excluding Lincoln. Ford’s reported volume includes heavy trucks, so its share of the BEA light-vehicle market is approximate.",
  BMW: "BMW passenger cars and light trucks, excluding MINI, Rolls-Royce, and motorcycles.",
  Toyota: "Toyota division excluding Lexus. Toyota division totals in this period cover Toyota-branded vehicles.",
  Volvo: "Volvo Cars U.S. retail sales as reported by Volvo. Excludes Volvo Group commercial vehicles and other Geely brands.",
  Hyundai: "Hyundai brand total sales, including fleet where reported. Excludes Kia and Genesis.",
}

const recent = SALES_WINDOWS.find(({ id }) => id === "recent")!
const recentSources: Record<Brand, SourceRef[]> = {
  Ford: recent.sources.slice(0, 2),
  BMW: recent.sources.slice(2, 4),
  Toyota: recent.sources.slice(4, 6),
  Volvo: recent.sources.slice(6, 8),
  Hyundai: recent.sources.slice(8, 10),
}
const historical = SALES_WINDOWS.filter(({ id }) => id !== "recent")
const modernSeries = (brand: Brand, sales: number[], source: SourceRef): BrandDataset => ({
  brand, start: 2024, sales, sources: [source], comparableWith: brand, scope: modernScopes[brand],
})

export const BRAND_DATASETS: BrandDataset[] = [
  ...FILTER_BRANDS.map((brand) => ({
    brand, start: recent.start, sales: recent.series[brand]!, sources: recentSources[brand],
    comparableWith: brand, scope: modernScopes[brand],
  })),
  ...historical.flatMap((window) => FILTER_BRANDS.flatMap((brand) => {
    const sales = window.series[brand]
    if (!sales) return []
    return [{
      brand, start: window.start, sales, scope: window.id === "hyundai2009" ? window.scope + " Hyundai brand excludes Kia and predates Genesis as a standalone brand." : window.scope, sources: window.sources,
      comparableWith: brand === "Volvo" ? brand : undefined,
      market: brand === "Toyota" ? {} : undefined,
      referenceOnly: window.id === "toyota1974",
    }]
  })),
  modernSeries("Ford", [1974009, 2097256], ref("Ford, Q4 2025 sales by brand", "https://s205.q4cdn.com/882619693/files/doc_news/2026/Jan/06/Ford-U-S-Q4-2025-Sales-Release.pdf#page=6")),
  modernSeries("BMW", [371346, 388897], ref("BMW North America, full-year 2025 sales", "https://newsroom.bmwgroup.com/americas/bmw-of-north-america-reports-full-year-2025-us-sales-results/")),
  modernSeries("Toyota", [1986954, 2147811], ref("Toyota Motor North America, 2025 U.S. results", "https://pressroom.toyota.com/toyota-motor-north-america-reports-2025-u-s-sales-results/")),
  modernSeries("Volvo", [125243, 121607], ref("Volvo Cars, December 2025 U.S. retail sales table", "https://www.volvocars.com/us/media/corporate/sales-volumes/2025-12/")),
  modernSeries("Hyundai", [836802, 901686], ref("Hyundai Motor America, full-year 2025 sales", "https://www.prnewswire.com/news-releases/hyundai-motor-america-achieves-record-december-and-fifth-consecutive-year-of-record-retail-sales-302652033.html")),
  {
    brand: "Ford", start: 1958, sales: [1028893, 1468451], referenceOnly: true,
    scope: "U.S. new passenger-car registrations for the Ford make, used as a proxy for retail sales. The Ward’s 1959 tally is a contemporaneous count. Other reporting gives a slightly different final count. Share uses registrations across all makes.",
    market: { 1958: 4684814, 1959: 6306500 },
    sources: [
      ref("Ward’s Automotive Reports, quoted in The Pontiac Press, February 22, 1960", "https://our.oakland.edu/server/api/core/bitstreams/90cc0888-04e6-4ec1-8b61-883bac89693e/content#page=2"),
      ref("Curbside Classic, 1958 registration count and archival comparison", "https://www.curbsideclassic.com/analysis/the-1957-1959-ford-chevrolet-sales-race-busting-some-myths-about-when-ford-finally-beat-chevrolet-twice/"),
    ],
  },
  {
    brand: "Volvo", start: 1997, sales: [90894],
    scope: "U.S. Volvo passenger vehicles separately reported by USITC in 1997. Later entries in the table group Volvo under Ford and provide no comparable standalone figures.",
    sources: [usitc],
  },
  {
    brand: "BMW", start: 1974, sales: [15007, 19419, 26040],
    scope: "BMW’s retrospective reports U.S. car sales. Shares use U.S. new passenger-car sales, a narrower denominator than the modern light-vehicle series.",
    market: { 1974: 8853000, 1975: 8624000, 1976: 10110000 },
    sources: [ref("BMW North America, early U.S. brand sales", "https://newsroom.bmwgroup.com/americas/chapter-6-the-ultimate-ad-slogan-bmw-becomes-the-ultimate-driving-machine"), bts],
  },
  {
    brand: "BMW", start: 2000, sales: [189423, 213127, 232032],
    scope: "BMW U.S. cars and light trucks. Uses the BMW brand from 2000 onward because earlier USITC group figures can include Land Rover.",
    sources: [usitc, ref("BMW North America, 2003 release with 2002 comparison", "https://www.press.bmwgroup.com/usa/article/detail/T0022241EN_US/bmw-group-sales-for-2003-topple-all-previous-records?language=en_US")],
  },
  {
    brand: "Toyota", start: 2011, sales: [1446109 - 49271, 1838338 - 73507, 1962195 - 68321],
    scope: "Toyota division totals exclude Lexus. Subtracted Toyota’s published Scion calendar-year sales to isolate the Toyota brand. The 2012 contemporary release differs from the later Scion ledger by two units. This series uses the later ledger.",
    sources: [ref("Toyota Motor Sales, December 2011 and year-end sales", "https://pressroom.toyota.com/toyota-reports-december-2011-year-end-sales/"), ref("Toyota USA, Scion sales history", "https://pressroom.toyota.com/scion-fact-sheet/"), ref("Toyota Motor Sales, 2013 and 2012 U.S. division totals", "https://www.prnewswire.com/news-releases/toyota-division-no-1-retail-brand-in-2013-238622271.html")],
  },
  {
    brand: "Hyundai", start: 1986, sales: [168882, 263610],
    scope: "Hyundai U.S. new-car sales in its first two years of distribution. Shares use the new passenger-car market, not the later light-vehicle market.",
    market: { 1986: 11460000, 1987: 10277000 },
    sources: [ref("Hyundai Motor Manufacturing Alabama, U.S. market history", "https://www.hmmausa.com/a-look-back-hyundai-enters-the-u-s-market/"), bts],
  },
  {
    brand: "Hyundai", start: 1997, sales: [113186, 90217, 164190, 244391, 346235],
    scope: "U.S. cars and light trucks sold as Hyundai, with Kia separately reported.",
    sources: [usitc],
  },
]

const documentedDates: Partial<Record<string, { label: string; source: SourceRef }>> = {
  "ford-lightning": { label: "April 26, 2022 product launch", source: ref("Ford, Lightning launch announcement", "https://corporate.ford.com/articles/products/f-150-lightning/") },
  "bmw-ultimate": { label: "June 1975 U.S. print ad", source: ref("BMW, archived Road & Track advertisement", "https://www.press.bmwgroup.com/usa/article/attachment/T0447993EN_US/627933#page=1") },
  "bmw-hire": { label: "April 2001 film premiere", source: ref("BMW, The Hire campaign history", "https://newsroom.bmwgroup.com/americas/bmw-na-50th-anniversary--50-stories-for-50-years--chapter-27-the-hire-bmws-revolutionary-brand-campaign/") },
  "toyota-specialists": { label: "July 25, 1974 newspaper ad", source: ref("Oklahoma Historical Society, archived ad", "https://gateway.okhistory.org/ark:/67531/metadc2038049/m1/11/") },
  "toyota-places": { label: "September 2012 tagline announcement", source: ref("Toyota, tagline announcement", "https://pressroom.toyota.com/toyota-reveals-new-tagline-lets-go-places/") },
  "volvo-eva": { label: "March 2019 initiative launch", source: ref("Volvo Cars, Q1 2019 interim report", "https://investors.volvocars.com/~/media/Files/V/Volvo-Cars-IR/results-center/2019/volvoq12019report.pdf#page=3") },
  "hyundai-next": { label: "June 1, 2026 global film release", source: ref("Hyundai, campaign film release", "https://www.hyundai.com/worldwide/en/newsroom/detail/0000001187?category=brand&topic=brand-digital") },
}

export const PERFORMANCE_CAMPAIGNS = CAMPAIGNS.map((campaign) => ({
  ...campaign,
  markerDate: documentedDates[campaign.id]?.label ?? campaign.date,
  dateSource: documentedDates[campaign.id]?.source ?? campaign.artifact,
  year: campaign.id === "ford-quality" ? 1985 : Number(campaign.date.match(/\d{4}/)?.[0]),
  approximate: /^(c\.|\d{4}s)|archive series|–/.test(campaign.date),
}))

export const MARKET_EVENTS = [
  { year: 1932, label: "Depression-era banking crisis", context: "Bank distress and falling demand constrained big-ticket purchases.", source: ref("Federal Reserve History", "https://www.federalreservehistory.org/essays/banking-panics-1931-33") },
  { year: 1945, label: "End of World War II", context: "Manufacturers shifted capacity from military to civilian goods.", source: ref("Smithsonian", "https://folklife.si.edu/national-wwii-reunion/military-equipment-display/smithsonian") },
  { year: 1974, label: "Oil shock and rising gasoline prices", context: "Average leaded regular gasoline rose from 38.8¢ per gallon in 1973 to 53.2¢ in 1974.", source: ref("EIA, annual gasoline prices", "https://www.eia.gov/totalenergy/data/annual/txt/ptb0524.html") },
  { year: 1985, label: "Growing passenger-car imports", context: "U.S. retail new imported passenger-car sales reached 2.838 million.", source: ref("BTS, Table 1-14", "https://www.bts.gov/archive/publications/national_transportation_statistics/2001/table_01_14") },
  { year: 2001, label: "Growth of home internet access", context: "About half of U.S. households had internet access by September.", source: ref("U.S. Census Bureau", "https://www2.census.gov/programs-surveys/demo/tables/computer-internet/2001/computer-use-2001/tab01a.pdf#page=1") },
  { year: 2009, label: "Great Recession", context: "U.S. unemployment averaged 9.3% and the annual light-vehicle market contracted.", source: ref("Bureau of Labor Statistics", "https://www.bls.gov/opub/mlr/2010/04/cls1004.pdf#page=16") },
  { year: 2011, label: "Japan earthquake and tsunami", context: "Toyota reported U.S. inventory shortages after the disaster, an important factor when comparing the 2011 baseline with 2012 sales.", source: ref("Toyota USA, 2011 sales release", "https://pressroom.toyota.com/toyota-reports-december-2011-year-end-sales/") },
  { year: 2020, label: "Pandemic disruption", context: "U.S. light-vehicle sales fell from 16.96 million in 2019 to 14.47 million in 2020.", source: MARKET_SOURCE },
  { year: 2021, label: "Semiconductor shortages", context: "Chip supply constrained new-vehicle production and inventory.", source: ref("Federal Reserve Bank of Cleveland", "https://www.clevelandfed.org/publications/economic-commentary/2021/ec-202117-semiconductor-shortages-vehicle-production-prices") },
  { year: 2022, label: "Higher gasoline prices and plug-in adoption", context: "Regular gasoline averaged $3.951 per gallon in the United States.", source: ref("EIA, U.S. gasoline prices", "https://www.eia.gov/dnav/pet/pet_pri_gnd_dcus_nus_a.htm") },
  { year: 2025, label: "Battery-electric sales share", context: "Battery-electric vehicles made up 7.5% of U.S. new light-duty sales.", source: ref("EIA, electric vehicle sales", "https://www.eia.gov/Todayinenergy/detail.php?id=67144") },
]

export const PERFORMANCE_METRICS = {
  units: "Annual sales",
  share: "U.S. market share",
  growth: "Year-over-year sales growth",
} as const
export type PerformanceMetric = keyof typeof PERFORMANCE_METRICS

function observations(brand: Brand) {
  const series = new Map<number, { units: number; seriesKey: string; market?: number }>()
  BRAND_DATASETS.forEach((dataset, index) => {
    if (dataset.brand !== brand || dataset.referenceOnly) return
    dataset.sales.forEach((units, offset) => {
      const year = dataset.start + offset
      if (series.has(year)) return
      series.set(year, {
        units, seriesKey: dataset.comparableWith ?? String(index),
        market: dataset.market || brand === "Ford" ? undefined : MARKET_TOTALS[year],
      })
    })
  })
  return series
}

const observationsByBrand = Object.fromEntries(FILTER_BRANDS.map((brand) => [brand, observations(brand)]))

export function marketObservation(brand: Brand, year: number) {
  const observations = observationsByBrand[brand]
  const row = observations.get(year)
  const previous = observations.get(year - 1)
  return {
    year,
    units: row?.units ?? null,
    share: row?.market ? row.units / row.market * 100 : null,
    growth: row && previous?.units && row.seriesKey === previous.seriesKey ? (row.units / previous.units - 1) * 100 : null,
    seriesKey: row?.seriesKey,
  }
}
