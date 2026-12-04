import Link from "next/link"

export function ConclusionSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2"
  return (
    <section id="conclusion" aria-labelledby="conclusion-heading" className="pt-8 pb-12 md:pb-16">
      <div className="exhibit-container">
        <Heading id="conclusion-heading" className="exhibit-heading text-navy">Five Different Reasons to Buy</Heading>
        <p className="mt-5 max-w-4xl leading-relaxed">The strongest promises in this exhibit changed meaning as the market changed. The continuity lies in the question each advertiser wanted buyers to ask. Who can own a car? What makes a drive enjoyable? What counts as good value, and who is responsible when driving or buying becomes risky?</p>
        {standalone ? (
          <div className="mt-5 max-w-4xl space-y-4 leading-relaxed">
            <p>Ford’s “Universal Car” made access a question of affordability and scale. A century later, the F-150 Lightning launch made a different kind of access imaginable by showing electric power doing the work of a familiar pickup. Toyota and BMW had already separated practical and experiential reasons to buy in the 1970s. “Specialists” made Toyota’s small cars sound like the result of accumulated expertise. “Ultimate” made BMW’s driving experience sound like the standard by which competing cars should be judged.</p>
            <p>Volvo and Hyundai show how a short phrase can shift responsibility. “Drive Safely” sounds like advice for the individual. “Equal Vehicles for All” asks how well the manufacturer protects different occupants. Hyundai Assurance brings a similar shift into the sale itself. The return offer makes the dealership and manufacturer part of the buyer’s response to job loss. The risks differ, but both brands turn an abstract reassurance into a claim about who can act.</p>
            <p>These patterns also explain why the exhibit reads the line with its medium. A price beside a small car gives Toyota’s claim something a reader can check. BMW’s films stage the pleasure the slogan promises. Volvo’s archive shows how a familiar instruction can acquire a brand association through placement and repetition. The surviving ads record the arguments these companies made about American car ownership. They leave open how particular audiences received those arguments.</p>
          </div>
        ) : (
          <Link href="/conclusion" className="mt-4 inline-block underline underline-offset-4">Read the conclusion</Link>
        )}
      </div>
    </section>
  )
}
