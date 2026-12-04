import type { Brand, PerformanceWindow, SourceRef } from "./timeline-data"

export const MARKET_SOURCE: SourceRef = {
  label: "BEA via FRED, monthly U.S. light-vehicle sales (LTOTALNSA)",
  url: "https://fred.stlouisfed.org/data/LTOTALNSA",
}

// Annual totals sum the published, unadjusted monthly observations and convert thousands to units.
export const MARKET_TOTALS: Partial<Record<number, number>> = {"1997":15121900,"1998":15543000,"1999":16893700,"2000":17349700,"2001":17122400,"2002":16816213,"2003":16639102,"2004":16866865,"2005":16948171,"2006":16504108,"2007":16088988,"2008":13194834,"2009":10402292,"2010":11554824,"2011":12741816,"2012":14433203,"2013":15530101,"2014":16452190,"2015":17407991,"2016":17477311,"2017":17150085,"2018":17224948,"2019":16961062,"2020":14471848,"2021":14946923,"2022":13754339,"2023":15502479,"2024":15851418,"2025":16259249}

export interface SalesWindow {
  id: PerformanceWindow
  label: string
  start: number
  focus: number
  end: number
  scope: string
  series: Partial<Record<Brand, number[]>>
  sources: SourceRef[]
}

export const SALES_WINDOWS: SalesWindow[] = [
  {
    id: "recent",
    label: "2022 U.S. campaign window",
    start: 2021,
    focus: 2022,
    end: 2023,
    scope: "U.S. brand sales compared with the U.S. light-vehicle market. Ford’s published brand total can include heavy trucks, so its share is an approximation.",
    series: {"Ford":[1819026,1780978,1914094],"BMW":[336644,332388,362244],"Toyota":[2027786,1849754,1928228],"Volvo":[122173,102038,128701],"Hyundai":[738081,724265,801195]},
    sources: [{"label":"Ford 2022 U.S. results (2021–22 brand totals)","url":"https://media.ford.com/content/dam/fordmedia/North%20America/US/2023/01/05/December%202022%20Sales%20Release%20Final.pdf#page=2"},{"label":"Ford 2023 U.S. results (Sales by Brand)","url":"https://shareholder.ford.com/files/doc_news/2024/Jan/04/q4-2023-sales-final.pdf#page=4"},{"label":"BMW 2022 U.S. results (2021–22)","url":"https://www.press.bmwgroup.com/usa/article/attachment/T0407207EN_US/571910#page=2"},{"label":"BMW 2023 U.S. results","url":"https://newsroom.bmwgroup.com/americas/bmw-of-north-america-reports-q4-2023-and-full-year-2023-us-sales-results/"},{"label":"Toyota division 2021 U.S. results","url":"https://pressroom.toyota.com/toyota-motor-north-america-reports-u-s-december-year-end-2021-sales/"},{"label":"Automotive News, U.S. nameplate sales (Toyota, 2022–23)","url":"https://s3-prod.automobilwoche.de/Datacenter-Files-Arc-AMW/AutomotiveNews/2023/USA-Zulassungen-Modelle-2023-12.pdf"},{"label":"Volvo U.S. 2021 results","url":"https://www.volvocars.com/us/media/press-releases/E91AB7D50DB80FF7/"},{"label":"Volvo U.S. 2022–23 results","url":"https://www.volvocars.com/intl/media/press-releases/ED992527B101F8A7/"},{"label":"Hyundai U.S. 2022 results (2021–22)","url":"https://www.hyundainews.com/releases/3732?lang=en_US"},{"label":"Hyundai U.S. 2023 results","url":"https://www.prnewswire.com/news-releases/hyundai-motor-america-reports-record-breaking-december-q4-and-2023-sales-302025189.html"}],
  },
  {
    id: "hyundai2009",
    label: "Hyundai Assurance, 2009",
    start: 2008,
    focus: 2009,
    end: 2010,
    scope: "Hyundai U.S. annual sales during the financial crisis and early recovery.",
    series: {"Hyundai":[401742,435064,538228]},
    sources: [{"label":"Associated Press, Hyundai U.S. sales by year","url":"https://wtop.com/news/2012/04/a-look-at-hyundais-us-sales-growth/"},{"label":"Hyundai Motor America, 2010 U.S. results with 2009 comparison","url":"https://www.prnewswire.com/news-releases/hyundai-motor-america-reports-december-sales-and-sets-a-full-year-sales-record-112880234.html"}],
  },
  {
    id: "volvo2020",
    label: "Volvo safety campaigns, 2019–20",
    start: 2019,
    focus: 2020,
    end: 2021,
    scope: "Volvo Cars U.S. retail sales across the E.V.A. launch, A Million More and the following year.",
    series: {"Volvo":[108234,110129,122173]},
    sources: [{"label":"Volvo Cars, 2020 annual report (2019–20 U.S. retail sales)","url":"https://investors.volvocars.com/~/media/Files/V/Volvo-Cars-IR/results-center/2020/volvocargroupannualreport2020.pdf#page=25"},{"label":"Volvo Cars, U.S. 2021 results","url":"https://www.volvocars.com/us/media/press-releases/E91AB7D50DB80FF7/"}],
  },
  {
    id: "toyota1974",
    label: "Toyota small-car advertising, 1974",
    start: 1974,
    focus: 1974,
    end: 1975,
    scope: "Toyota’s contemporary early report covers imported passenger cars only. A matching market denominator and pre-campaign observation remain research gaps.",
    series: {"Toyota":[238135,283909]},
    sources: [{"label":"Toyota, early report of U.S. imported passenger-car sales, 1974–75","url":"https://global.toyota/en/detail/7576190"}],
  },
]

export function getSales(window: SalesWindow, brand: Brand) {
  const series = window.series[brand] ?? []
  return series.map((units, index) => {
    const year = window.start + index
    const total = MARKET_TOTALS[year]
    return {
      year,
      units,
      share: total === undefined ? null : units / total * 100,
      growth: index === 0 ? null : (units / series[index - 1] - 1) * 100,
    }
  })
}

export function formatSales(units: number) {
  return units.toLocaleString("en-US")
}

export function formatPercent(value: number | null) {
  return value === null ? "—" : `${value.toFixed(2)}%`
}
