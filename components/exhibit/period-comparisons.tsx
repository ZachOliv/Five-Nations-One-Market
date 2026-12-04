import { publicAssetPath } from "@/lib/public-asset-path"
import { CAMPAIGNS } from "@/lib/timeline-data"

const comparisons = [
  [
    "1970s · Engineering and economy",
    "bmw-ultimate",
    "toyota-specialists",
    "After the 1973 oil crisis, the U.S. annual average price of leaded regular gasoline rose from 38.8 to 53.2 cents per gallon between 1973 and 1974. That rise helps explain the appeal of Toyota’s emphasis on the practical costs of buying and running a car. Toyota’s newspaper ad puts the small car in a practical frame through reproduction-friendly pictures, price, and equipment details. “Specialists” makes size evidence of experience. BMW’s magazine execution shows the car in motion and uses “ultimate” to raise the stakes of the driving experience. The ads address different segments of the same market. Toyota’s newspaper layout gives a shopper prices and features to compare. BMW’s magazine image sells the experience of being behind the wheel.",
    { url: "https://www.eia.gov/totalenergy/data/annual/txt/ptb0524.html", label: "EIA, historical retail fuel prices" }
  ],
  [
    "1980s · Quality and value",
    "ford-quality",
    "hyundai-sense",
    "Hyundai entered a U.S. market where an established domestic manufacturer was already defending its reputation for quality. Ford’s brochure places “Job 1” beside vehicle information and a company pledge, turning the factory into part of the story. The Korean-made Hyundai ad uses a close view through a vehicle window and a short judgment about what “makes sense.” Ford asks readers to trust a process they cannot see. Hyundai asks them to consider whether a new name offers enough everyday value."
  ],
  [
    "1990s · Adventure and customer satisfaction",
    "bmw-z3",
    "toyota-love",
    "The Z3 catalog offer and the Toyota dealership ad both show how manufacturers could extend a message beyond a national brand spot. BMW uses a large image of Bond with the roadster, letting the character supply adventure and exclusivity. Toyota’s Hawaii newspaper ad gives the space to staff portraits and boxed used-car prices. Its first-person slogan sounds like a customer speaking. BMW invites participation in a film fantasy, while Toyota connects satisfaction to people a shopper could meet at a dealership."
  ],
  [
    "2000s · Entertainment and purchase risk",
    "bmw-hire",
    "hyundai-assurance",
    "The two campaigns bookend a decade in which digital video gave advertisers new ways to hold attention and the recession gave buyers reasons to delay a purchase. BMW’s films use pursuit and the driver’s point of view to make the car part of a story viewers choose to watch. U.S. annual unemployment rose from 5.8% in 2008 to 9.3% in 2009. Hyundai’s television spot puts the return offer at the center, giving the fear of losing a job a concrete answer. “Assurance” gives a practical policy an emotional name. The contrast shows how different barriers can shape an ad: BMW needed to earn attention, while Hyundai addressed the financial risk of saying yes.",
    { url: "https://www.bls.gov/opub/mlr/2010/04/cls1004.pdf#page=16", label: "BLS, annual employment status" }
  ],
  [
    "2010s · Mobility and protection",
    "toyota-places",
    "volvo-eva",
    "Toyota’s television montage pairs movement with the invitation “Let’s Go Places.” The plural voice makes a brand promise sound like a shared activity. Volvo uses crash-test and research imagery to support “Equal Vehicles for All,” giving its claim about inclusion a technical basis. Toyota presents movement as opportunity. Volvo asks how to make that movement safer for people whose experiences may differ from those of the standard test occupant."
  ],
  [
    "2020s · Familiar capability and technological change",
    "ford-lightning",
    "hyundai-evolution",
    "As electric vehicles entered more familiar segments, both ads gave viewers a way to place new technology in an existing story. Ford’s launch footage puts the electric pickup in a manufacturing setting and demonstrates what a truck can do. Hyundai’s shifts across periods turn the IONIQ 5 into the latest step in an illustrated history of inventions. Ford addresses owners who already know what they expect from a pickup. Hyundai uses humor to reduce the distance between an unfamiliar technology and everyday life."
  ]
] as const

export function PeriodComparisons() {
  return (
    <section aria-labelledby="period-comparisons">
      <h2 id="period-comparisons" className="exhibit-heading text-navy">Different Appeals in the Same U.S. Market</h2>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {comparisons.map(([title, first, second, analysis, evidence]) => (
          <article key={title} className="exhibit-panel p-5">
            <h3 className="font-serif text-xl text-navy">{title}</h3>
            <p className="mt-3 leading-relaxed">{analysis}</p>
            {evidence && <a className="mt-2 inline-block text-sm underline underline-offset-4" href={evidence.url}>{evidence.label}</a>}
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {[first, second].map((id) => {
                const campaign = CAMPAIGNS.find((entry) => entry.id === id)
                return campaign && <li key={id} data-manufacturer={campaign.brand}><a className="manufacturer-text font-medium underline underline-offset-4" href={publicAssetPath(`/timeline/${campaign.periodId}/#${id}`)}>{campaign.brand} · {campaign.slogan}</a></li>
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
