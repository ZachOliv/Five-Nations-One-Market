import { CAMPAIGN_UNIT_RECORDS } from "@/lib/campaign-unit-records"
import { AD_EVIDENCE } from "@/lib/advertising-evidence"

const salesReadings: Partial<Record<string, string>> = {
  "ford-speaks": "The tally functions as social proof. Ford asks readers to take the number of buyers as a reason to trust the car.",
  "ford-universal": "The scale of production gives the word universal a material basis. An affordable car could reach a broad audience only if Ford could build it in volume.",
  "ford-lightning": "The launch-year count gives a sense of how many electric pickups reached buyers as Ford used familiar truck imagery to introduce a new powertrain.",
  "hyundai-sense": "First-year sales establish the scale of Hyundai's U.S. entry, when its appeal to practical judgment introduced shoppers to a new badge.",
  "hyundai-assurance": "Hyundai's brand volume rose while the U.S. light-vehicle market contracted. The return offer addressed one barrier to buying in that climate. Pricing, incentives, and the model mix also shaped annual sales.",
}

export function SupportingEvidence({ campaignId }: { campaignId: string }) {
  const evidence = AD_EVIDENCE[campaignId]
  const salesReading = salesReadings[campaignId]
  const record = salesReading ? CAMPAIGN_UNIT_RECORDS[campaignId] : undefined
  if (!evidence?.length && !record) return null

  return (
    <section className="exhibit-panel p-4 sm:p-5">
      <h5 className="font-serif text-lg text-navy">Supporting Evidence</h5>
      <ul className="mt-3 space-y-4">
        {evidence?.map((item) => (
          <li key={item.measure} className="text-sm leading-relaxed">
            <p><span className="font-semibold">{item.measure}:</span> {item.value}</p>
            <p className="mt-1 text-muted-foreground">{item.market} · {item.units}</p>
            <p className="mt-1">{item.interpretation}</p>
            <p className="mt-1 text-muted-foreground">{item.limitation}</p>
            <a href={item.url} className="mt-1 inline-block underline underline-offset-4">{item.source}</a>
            {item.measure === "Hyundai share of light-vehicle sales" && (
              <><span aria-hidden="true"> · </span><a href="https://fred.stlouisfed.org/data/LTOTALNSA" className="underline underline-offset-4">BEA light-vehicle totals via FRED</a></>
            )}
          </li>
        ))}
        {record && (
          <li className="text-sm leading-relaxed">
            <p><span className="font-semibold">{record.measure}:</span> {record.qualifier && record.qualifier + " "}{record.units.toLocaleString("en-US")} ({record.period})</p>
            <p className="mt-1">{salesReading}</p>
            <p className="mt-1 text-muted-foreground">{record.scope}</p>
            <a href={record.source.url} className="mt-1 inline-block underline underline-offset-4">{record.source.label}</a>
          </li>
        )}
      </ul>
    </section>
  )
}
