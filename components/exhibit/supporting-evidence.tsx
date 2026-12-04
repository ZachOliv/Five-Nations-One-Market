import Link from "next/link"
import { AD_EVIDENCE } from "@/lib/advertising-evidence"

export function SupportingEvidence({ campaignId }: { campaignId: string }) {
  const evidence = AD_EVIDENCE[campaignId]
  if (!evidence) return null

  return (
    <section className="exhibit-panel p-4 sm:p-5">
      <h6 className="font-serif text-base text-navy">Quantitative evidence</h6>
      <ul className="mt-3 space-y-4">
        {evidence.map((item) => (
          <li key={item.measure} className="text-sm leading-relaxed">
            <p className="font-semibold">{item.measure}</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-navy">{item.value}</p>
            <p className="mt-1 text-muted-foreground">{item.market} · {item.units}</p>
            <p className="mt-1">{item.interpretation}</p>
            <p className="mt-1 text-muted-foreground">{item.limitation}</p>
            <a href={item.url} className="mt-1 inline-block underline underline-offset-4">{item.source}</a>
            {item.measure === "Hyundai share of light-vehicle sales" && (
              <><span aria-hidden="true"> · </span><a href="https://fred.stlouisfed.org/data/LTOTALNSA" className="underline underline-offset-4">BEA light-vehicle totals via FRED</a></>
            )}
          </li>
        ))}
      </ul>
      <Link href={"/advertising-effectiveness?campaign=" + campaignId} className="mt-4 inline-block text-sm font-medium text-navy underline underline-offset-4">
        Explore sales and market context
      </Link>
    </section>
  )
}
