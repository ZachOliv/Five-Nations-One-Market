import { MARKET_ENTRY } from "@/lib/market-entry"

export function MarketEntryTimeline() {
  return (
    <section className="pt-6" aria-labelledby="market-entry-heading">
      <h2 id="market-entry-heading" className="exhibit-heading text-navy">Entering the American Market</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Imports, company-run distribution, and domestic assembly were separate milestones. Ford began as a domestic manufacturer.</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MARKET_ENTRY.map(({ brand, milestones }) => (
          <li key={brand} className="exhibit-panel p-4" data-manufacturer={brand}>
            <h3 className="font-serif text-xl text-navy">{brand}</h3>
            <ol className="mt-3 space-y-3 text-sm">
              {milestones.map(({ year, phase, detail, source }) => (
                <li key={phase}>
                  <p className="font-semibold"><span className="manufacturer-text">{year}</span> · {phase}</p>
                  <p className="mt-1 leading-relaxed">{detail}</p>
                  <a className="underline underline-offset-4" href={source.url}>{source.label}</a>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </section>
  )
}
