import type { SourceRef } from "./timeline-data"

interface CitationNote { author?: string; title: string; publication?: string; book?: boolean; details?: string; edition?: string; note: string }

const academic: Record<string, CitationNote> = {
  "https://www.ucpress.edu/books/advertising-the-american-dream/epub-pdf": {
    author: "Marchand, Roland.", title: "Advertising the American Dream: Making Way for Modernity, 1920–1940", book: true,
    details: "University of California Press, 1985.",
    note: "This history of American advertising helps explain how early print ads attached ideas about modern life to ordinary purchases.",
  },
  "https://mitpress.mit.edu/9780262560559/the-automobile-age/": {
    author: "Flink, James J.", title: "The Automobile Age", book: true, details: "MIT Press, 1990.",
    note: "Flink’s history places the automobile within American production and consumer culture. The linked edition is the 1990 paperback.",
  },
  "https://doi.org/10.1017/S0022050725000014": {
    author: "Eli, Shari, et al.", title: "The Model T.", publication: "The Journal of Economic History",
    details: "vol. 85, no. 1, 2025, pp. 110–151.",
    note: "The authors use registration records to study the Model T’s role in U.S. adoption. Their on-road share estimate measures the vehicles in use, distinct from sales during a campaign.",
  },
  "https://ijb.cyut.edu.tw/var/file/10/1010/img/843/V22-3.pdf": {
    author: "Lin, Chyi-Ing, et al.", title: "Product Quality, Gasoline Prices, and Japanese Shares in the U.S. Automobile Market.",
    publication: "International Journal of Business", details: "vol. 2, no. 2, 1997, pp. 61–84.",
    note: "The study examines fuel prices and quality as explanations for Japanese market share. It supplies economic context for Toyota’s small-car pitch and Ford’s quality messaging.",
  },
  "https://ijoc.org/index.php/ijoc/article/view/853": {
    author: "Morris, Pamela K., and Jennifer A. Waldman.", title: "Culture and Metaphors in Advertisements: France, Germany, Italy, the Netherlands, and the United States.",
    publication: "International Journal of Communication", details: "vol. 5, 2011, pp. 942–968.",
    note: "The authors compare metaphor across countries and product groups, including cars. Their method informs the exhibit’s comparison of wording across markets.",
  },
  "https://digitalcommons.georgiasouthern.edu/etd/593/": {
    author: "Smith, Rebecca Hope.", title: "Ready, Steady, Go: Toyota’s Advertising in America, 1958–1979", book: true,
    details: "2006. Georgia Southern University, master’s thesis.",
    note: "The thesis traces Toyota’s early U.S. advertising through the 1970s and provides context for the shift toward small-car expertise.",
  },
  "https://doi.org/10.1108/JPBM-05-2015-0875": {
    author: "Urde, Mats.", title: "The Brand Core and Its Management over Time.",
    publication: "Journal of Product & Brand Management", details: "vol. 25, no. 1, 2016, pp. 26–42.",
    note: "Urde traces how safety stayed central to Volvo while its meaning changed. The exhibit uses the case to connect the early safety imperative with the later E.V.A. initiative. The study predates E.V.A.",
  },
  "https://caseworks.business.columbia.edu/caseworks/hyundai-b-c-and-d": {
    author: "Sexton, Don.", title: "Hyundai (A, B, C, and D)", book: true,
    details: "Columbia Business School CaseWorks, 23 Feb. 2010. Case 102001.",
    note: "The public case summary puts Assurance in a longer history of reliability, warranty, and design investments. This reading uses the summary. The full teaching materials require separate access.",
  },
  "https://researchportal.northumbria.ac.uk/en/publications/bmw-design-an-analysis-of-joy-part-2/": {
    author: "Ghassan, Aysar.", title: "BMW Design: An Analysis of ‘Joy’ Part 2.",
    publication: "Car Body Design", details: "2010.",
    edition: "https://www.carbodydesign.com/archive/2010/04/bmw-design-analysis-of-joy-part-2/",
    note: "This design commentary reads BMW’s later ‘Joy’ campaign as a way to carry a familiar emotion across new products. It addresses a later campaign than the 1975 print ad.",
  },
  "https://www.clevelandfed.org/publications/economic-commentary/2021/ec-202117-semiconductor-shortages-vehicle-production-prices": {
    author: "Krolikowski, Pawel M., and Kristoph Naggert.", title: "Semiconductor Shortages and Vehicle Production and Prices.",
    publication: "Economic Commentary", details: "no. 2021-17, Federal Reserve Bank of Cleveland, 2021.",
    edition: "https://doi.org/10.26509/frbc-ec-202117",
    note: "The authors document production constraints and declining inventories in the pandemic period. This gives the electric-vehicle cases a reason to treat sales as partly a measure of supply.",
  },
  "https://aabri.com/manuscripts/11787.pdf#page=17": {
    author: "Butler, Daniel D., et al.", title: "General Motors’ Bankruptcy: The Impact on Griffin Motors.",
    publication: "Journal of Business Cases and Applications",
    note: "Appendix Table 2 reproduces Ward’s market shares. The exhibit cites it for industry context and uses a separate BEA denominator for its light-vehicle share calculation.",
  },
}

const artifactNotes: Record<string, string> = {
  "ford-speaks": "The original print ad pairs a headline claiming authority with large prices. It provides an early benchmark for Ford’s later affordability appeals.",
  "ford-womans-place": "The print ad puts a woman in the driver’s seat while directing its copy toward family duties. Its wording helps show how postwar advertising could expand and constrain the idea of mobility.",
  "bmw-ultimate": "The archived June 1975 print execution shows how the U.S. tagline turns driving experience into a reason to buy. The archive may redirect to BMW’s retrospective and its embedded scan.",
  "bmw-z3": "The Neiman Marcus offer reproduces the film tie-in in a form shoppers could purchase. It supports the distinction between BMW’s use of product placement and a conventional print pitch.",
  "toyota-corona": "The Michigan State News scan preserves a local dealer’s price and quality comparison, including the sales-growth claim printed by the dealer.",
  "toyota-impossible": "Toyota’s original release and commercial identify the McKeever brothers. The story shows how the brand presented mobility through human experience.",
  "volvo-drive": "The indexed USPTO decision reproduces an excerpt of the 1992 print ad and records the board’s refusal to register its slogan. Open the archive manually if the PDF fails to load. The timeline image comes from a separate 1993 brochure.",
  "hyundai-assurance": "The 2009 commercial makes the purchase-protection offer central to the message. The spot is evidence of what Hyundai promised and how it presented the offer.",
}

export function citationNote(source: SourceRef) {
  return academic[source.url]
}

export function artifactNote(id: string) {
  return artifactNotes[id]
}
