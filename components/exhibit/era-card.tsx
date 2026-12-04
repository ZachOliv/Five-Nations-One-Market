"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { ChevronDown, Columns2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { MANUFACTURERS, type Campaign, type SourceRef } from "@/lib/timeline-data"
import { FULL_AD_ANALYSES } from "@/lib/ad-analyses"
import { CAMPAIGN_INTERPRETATION } from "@/lib/campaign-interpretation"
import { SUPPLIED_CAMPAIGN_RESEARCH } from "@/lib/campaign-research"
import { CAMPAIGN_UNIT_RECORDS } from "@/lib/campaign-unit-records"
import { CAMPAIGN_VISUAL_READINGS } from "@/lib/campaign-visual-readings"
import { SHORT_FORM_READINGS } from "@/lib/short-form-readings"
import { SupportingEvidence } from "./supporting-evidence"
import { CAMPAIGN_IMAGES } from "@/lib/campaign-images"
import { MODEL_T_PHOTO } from "@/lib/vehicle-photos"
import { AdSlot } from "./ad-slot"
import { VehiclePhotoFigure } from "./vehicle-photo-figure"

function Citation({ source }: { source: SourceRef }) {
  return <a className="text-navy underline underline-offset-4" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
}

export function EraCard({ campaign }: { campaign: Campaign }) {
  const [expanded, setExpanded] = useState(false)
  const panelId = useId()
  const unitRecord = CAMPAIGN_UNIT_RECORDS[campaign.id]
  const reading = SHORT_FORM_READINGS[campaign.id]
  const contextSource = SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]?.scholarship[0] ?? campaign.secondary ?? campaign.sources?.[0]
  const campaignImage = CAMPAIGN_IMAGES[campaign.id]
  const research = SUPPLIED_CAMPAIGN_RESEARCH[campaign.id]
  const interpretation = CAMPAIGN_INTERPRETATION[campaign.id]
  const fullAnalysis = FULL_AD_ANALYSES[campaign.id]

  return (
    <section id={campaign.id} aria-labelledby={`title-${campaign.id}`} className="exhibit-container scroll-mt-36 py-4">
      <article className="exhibit-panel overflow-hidden" data-manufacturer={campaign.brand}>
        <div className="flex flex-col gap-5 p-5 md:p-8">
          <header>
            <Badge variant="secondary" className="manufacturer-text">{campaign.brand} · {MANUFACTURERS[campaign.brand].country}</Badge>
            <p className="mt-2 text-sm text-muted-foreground">{campaign.date} · {campaign.market}</p>
            <h4 id={`title-${campaign.id}`} className="mt-2 border-l-4 border-navy pl-4 font-serif text-2xl text-navy md:text-3xl">“{campaign.slogan}”</h4>
          </header>
          <div className="grid items-start gap-4 md:grid-cols-[1fr_240px]">
            <p className="text-pretty leading-relaxed">{campaign.positioning}</p>
            <AdSlot artifact={campaign.artifact} />
          </div>
          <section>
            <h5 className="font-serif text-xl text-navy">Campaign Analysis</h5>
            <div className="mt-2 space-y-3 text-pretty leading-relaxed">
              {(research?.analysis ?? fullAnalysis?.analysis ?? campaign.analysis).split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h5 className="mt-4 font-serif text-lg text-navy">Main Themes</h5>
            <p className="mt-1 text-sm">{research?.themes ?? fullAnalysis?.themes ?? MANUFACTURERS[campaign.brand].themes}</p>
          </section>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded(!expanded)}
              className="exhibit-action border-primary bg-primary text-primary-foreground hover:bg-primary/90">
              {expanded ? "Hide supporting analysis" : "Show supporting analysis"}
              <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} aria-hidden="true" />
            </button>
            <Link href={"/compare?campaign=" + campaign.id} className="exhibit-action border-border bg-background hover:bg-muted">
              <Columns2 className="size-4" aria-hidden="true" /> Compare this campaign
            </Link>
          </div>
          <div id={panelId} hidden={!expanded} className="space-y-5 border-t border-border pt-5">
            <dl className="grid gap-5 sm:grid-cols-2">
              {[
                ["Historical and Cultural Context", research?.background ?? campaign.background],
                ["Short-Form Analysis", research?.rhetoric ?? campaign.analysis],
                ["Visual Analysis", research?.imagery ?? campaign.imagery],
                ["Intended Audience", research?.audience ?? campaign.targetAudience],
                ["Brand Strategy", research?.strategy ?? campaign.strategy],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-serif text-lg text-navy">{label}</dt>
                  <dd className="mt-1 space-y-2 text-pretty text-sm leading-relaxed">
                    <p>{value}</p>
                    {label === "Short-Form Analysis" && reading && <p>{reading[4]}</p>}
                    {label === "Visual Analysis" && (
                      <>
                        <p>{CAMPAIGN_VISUAL_READINGS[campaign.id]}</p>
                        <p><Citation source={research?.artifact ?? campaign.artifact} /></p>
                      </>
                    )}
                    {label === "Historical and Cultural Context" && contextSource && <p><Citation source={contextSource} /></p>}
                  </dd>
                </div>
              ))}
            </dl>
            {campaign.international && (
              <section className="text-sm leading-relaxed">
                <h5 className="font-serif text-lg text-navy">Domestic and International Comparison</h5>
                <p className="my-1">{campaign.international.analysis}</p>
                <Citation source={campaign.international.source} />
                {(campaign.id === "bmw-ultimate" || campaign.id === "hyundai-next") && (
                  <Link className="ml-3 underline underline-offset-4" href={"/compare#" + (campaign.id === "bmw-ultimate" ? "bmw-localization" : "hyundai-globalization")}>
                    Read the international comparison
                  </Link>
                )}
              </section>
            )}
            <div className="grid gap-5 text-sm leading-relaxed sm:grid-cols-2">
              <section>
                <h5 className="font-serif text-lg text-navy">Historical Significance</h5>
                <p className="mt-1">{research?.significance ?? interpretation?.significance}</p>
              </section>
              <section>
                <h5 className="font-serif text-lg text-navy">Interpretive Limitations</h5>
                <p className="mt-1">{research?.limitations ?? interpretation?.limitations}</p>
              </section>
            </div>
            <SupportingEvidence campaignId={campaign.id} />
            <section className="exhibit-panel p-4 text-sm leading-relaxed sm:p-5">
              <h5 className="font-serif text-lg text-navy">Vehicle Sales and Production</h5>
              {unitRecord && (
                <>
                  <p className="mt-2 text-lg font-semibold tabular-nums text-navy">
                    {unitRecord.qualifier && unitRecord.qualifier + " "}{unitRecord.units.toLocaleString("en-US")}
                  </p>
                  <p className="font-medium">{unitRecord.measure} · {unitRecord.period}</p>
                  <p className="mt-1 text-muted-foreground">{unitRecord.scope}</p>
                  <p className="mt-2"><Citation source={unitRecord.source} /></p>
                </>
              )}
              <p className="mt-2 text-muted-foreground">The available records do not establish how many sales resulted from this campaign.</p>
            </section>
            <section className="text-sm leading-relaxed">
              <h5 className="mb-2 font-serif text-lg text-navy">Sources</h5>
              <ul className="grid gap-1">
                <li>Original advertisement · <Citation source={research?.artifact ?? campaign.artifact} /></li>
                {research?.scholarship.map((source) => <li key={source.url}>Scholarly research · <Citation source={source} /></li>)}
                {research?.additionalSources?.map((source) => <li key={source.url}>{source.kind} · <Citation source={source} /></li>)}
                {campaign.secondary && <li>Scholarly context · <Citation source={campaign.secondary} /></li>}
                {campaign.sources?.map((source) => <li key={source.url}>Primary context · <Citation source={source} /></li>)}
              </ul>
              {research?.sourceNote && <p className="mt-2 text-muted-foreground">{research.sourceNote}</p>}
            </section>
          </div>
        </div>
        {campaign.id === "ford-universal" && <VehiclePhotoFigure photo={MODEL_T_PHOTO} />}
        {campaignImage && <VehiclePhotoFigure photo={campaignImage} campaignImage />}
      </article>
    </section>
  )
}
