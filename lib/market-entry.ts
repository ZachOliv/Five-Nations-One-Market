import type { Brand, SourceRef } from "./timeline-data"

export const MARKET_ENTRY: { brand: Brand; milestones: { year: string; phase: string; detail: string; source: SourceRef }[] }[] = [
  { brand: "Ford", milestones: [
    { year: "1903", phase: "Domestic assembly and sales", detail: "Ford sold its first car, a Model A assembled at the Mack Avenue plant in Detroit.", source: { label: "The Henry Ford, company chronology", url: "https://www.thehenryford.org/collections/explore/popular-research-topics/ford-motor-co-chronology-1903-2003" } },
  ] },
  { brand: "BMW", milestones: [
    { year: "Mid-1950s", phase: "Independent imports", detail: "Max Hoffman began bringing BMW cars to American buyers. He later became the sole U.S. distributor.", source: { label: "BMW Group, the Max Hoffman era", url: "https://newsroom.bmwgroup.com/americas/bmw-na-50th-anniversary--50-stories-for-50-years--chapter-2-before-bmw-of-north-america-the-max-hoffman-era-written-by-jackie-jouret" } },
    { year: "1975", phase: "Factory distribution", detail: "BMW of North America took over U.S. import and distribution operations.", source: { label: "BMW Group, BMW North America anniversary", url: "https://www.bmwgroup.com/en/news/general/2025/bmw-of-north-america-celebrates-50-years.html" } },
    { year: "1994", phase: "U.S. production", detail: "Vehicle production began at BMW’s South Carolina plant.", source: { label: "BMW Group, Spartanburg plant history", url: "https://www.bmwgroup-werke.com/spartanburg/en/history.html" } },
  ] },
  { brand: "Toyota", milestones: [
    { year: "1957–58", phase: "Samples, subsidiary, and imports", detail: "Toyota brought Crown samples to the U.S. and established its U.S. sales company in 1957. Commercial Crown shipments began in 1958.", source: { label: "Toyota, Crown exports and U.S. sales subsidiary", url: "https://www.toyota-global.com/company/history_of_toyota/75years/text/taking_on_the_automotive_business/chapter2/section9/item5.html" } },
    { year: "1984 / 1988", phase: "U.S. production", detail: "Production began at the NUMMI joint venture with GM in 1984. Toyota’s wholly owned Kentucky plant built its first Camry in 1988.", source: { label: "Toyota USA Newsroom, U.S. manufacturing history", url: "https://pressroom.toyota.com/toyota-u-s-manufacturing-a-history-of-local-production-a-future-of-expansion/" } },
  ] },
  { brand: "Volvo", milestones: [
    { year: "1955", phase: "Commercial exports", detail: "Volvo began exporting passenger cars commercially to the United States.", source: { label: "Volvo Cars, U.S. export history", url: "https://www.volvocars.com/us/media/press-releases/A83AF9BCBD4E4264/" } },
    { year: "2018", phase: "U.S. production", detail: "Volvo began producing the S60 in Ridgeville, South Carolina, at its first American passenger-car plant.", source: { label: "Volvo Cars, U.S. production announcement", url: "https://www.volvocars.com/us/media/press-releases/2D2FD126B1271B60/" } },
  ] },
  { brand: "Hyundai", milestones: [
    { year: "1986", phase: "Official U.S. sales launch", detail: "Hyundai introduced the imported Excel in the American market in February.", source: { label: "Hyundai, U.S. market entry", url: "https://www.hmmausa.com/a-look-back-hyundai-enters-the-u-s-market/" } },
    { year: "2005", phase: "U.S. production", detail: "Hyundai Motor Manufacturing Alabama began producing cars in Montgomery in May.", source: { label: "Hyundai, Montgomery production history", url: "https://www.hmmausa.com/hyundai-motor-manufacturing-alabama-celebrates-production-of-5-millionth-vehicle-built-in-montgomery/" } },
  ] },
]
