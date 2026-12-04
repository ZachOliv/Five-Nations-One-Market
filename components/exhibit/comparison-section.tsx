"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { ArrowLeftRight } from "lucide-react"
import { CAMPAIGNS, FILTER_BRANDS, MANUFACTURERS, type Campaign } from "@/lib/timeline-data"
import { SUPPLIED_CAMPAIGN_RESEARCH } from "@/lib/campaign-research"
import { AdSlot } from "./ad-slot"

const ROWS = [
  { label: "Historical context", get: (campaign: Campaign) => SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]?.background ?? campaign.background },
  { label: "Language and rhetoric", get: (campaign: Campaign) => SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]?.rhetoric ?? campaign.analysis },
  { label: "Imagery", get: (campaign: Campaign) => SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]?.imagery ?? campaign.imagery },
  { label: "Audience", get: (campaign: Campaign) => SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]?.audience ?? campaign.targetAudience },
  { label: "Brand positioning", get: (campaign: Campaign) => campaign.positioning },
  { label: "Competitive strategy", get: (campaign: Campaign) => SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]?.strategy ?? campaign.strategy },
]

export function ComparisonFromUrl() {
  const id = useSearchParams().get("campaign")
  const selected = CAMPAIGNS.find(({ id: campaignId }) => campaignId === id)?.id
  return <ComparisonSection key={selected} initialCampaign={selected} />
}

function ComparisonSection({ initialCampaign }: { initialCampaign?: string }) {
  const [comparePair, setComparePair] = useState<[string, string]>(() => [
    initialCampaign ?? "ford-universal",
    initialCampaign === "bmw-ultimate" ? "ford-universal" : "bmw-ultimate",
  ])
  function setCompareSide(side: 0 | 1, id: string) {
    setComparePair(([left, right]) => side === 0 ? [id, right] : [left, id])
  }
  const campaigns = comparePair.map((id) => CAMPAIGNS.find((campaign) => campaign.id === id) ?? CAMPAIGNS[0])

  return (
    <section id="compare" aria-labelledby="compare-heading" className="exhibit-section bg-navy text-primary-foreground">
      <div className="exhibit-container">
        <h1 id="compare-heading" className="exhibit-heading">Campaigns, Side by Side</h1>
        <p className="mt-3 max-w-2xl text-primary-foreground/75">Choose two campaigns to compare language, imagery, and strategy.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end">
          {([0, 1] as const).map((side) => (
            <label key={side} className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm">
              Campaign {side === 0 ? "A" : "B"}
              <select value={comparePair[side]} onChange={(event) => setCompareSide(side, event.target.value)}
                className="exhibit-field w-full">
                {FILTER_BRANDS.map((brand) => (
                  <optgroup key={brand} label={`${brand} · ${MANUFACTURERS[brand].country}`}>
                    {CAMPAIGNS.filter((campaign) => campaign.brand === brand).map((campaign) => (
                      <option key={campaign.id} value={campaign.id}>{campaign.date} · {campaign.slogan}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          ))}
          <button type="button" onClick={() => setComparePair(([left, right]) => [right, left])} className="exhibit-action border-white/25 hover:bg-white/10">
            <ArrowLeftRight className="size-4" aria-hidden="true" /> Swap
          </button>
        </div>
        <div className="mt-8 exhibit-panel overflow-hidden">
          <div className="grid grid-cols-2 divide-x divide-border">
            {campaigns.map((campaign, side) => (
              <div key={side} data-manufacturer={campaign.brand} className="flex min-w-0 flex-col gap-3 p-3 sm:p-6">
                <p className="manufacturer-text text-xs font-semibold">{campaign.brand} · {campaign.date}</p>
                <h2 className="font-serif text-lg text-navy sm:text-xl">“{campaign.slogan}”</h2>
                <p className="text-xs text-muted-foreground">{campaign.market}</p>
                <AdSlot artifact={campaign.artifact} />
              </div>
            ))}
          </div>
          <dl>
            {ROWS.map((row) => (
              <div key={row.label} className="border-t border-border">
                <dt className="bg-muted/60 px-3 py-2 text-xs font-semibold uppercase tracking-widest sm:px-6">{row.label}</dt>
                <div className="grid grid-cols-2 divide-x divide-border">
                  {campaigns.map((campaign, index) => <dd key={index} className="p-3 text-sm leading-relaxed sm:px-6">{row.get(campaign)}</dd>)}
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
