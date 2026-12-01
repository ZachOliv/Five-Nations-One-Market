import { ERAS } from "@/lib/timeline-data"

const THEMES = [
  {
    idea: "Freedom",
    eraIds: ["1950s", "2010s"],
    text: "Commands and invitations to travel (see, find) turn the buyer into an explorer. A few words suggest open highways, mobility, and the chance to go anywhere.",
  },
  {
    idea: "Reliability",
    eraIds: ["1990s", "2000s"],
    text: "A simile (like a rock) or a brand name joined to a quality (Ford + tough) creates a lasting link between the product and strength or endurance, without listing a single specification.",
  },
  {
    idea: "Success & the American Dream",
    eraIds: ["1940s", "1950s"],
    text: "Possessive and future-focused phrases (your Chevrolet, your future) present the car as a personal reward and a sign of national prosperity.",
  },
  {
    idea: "Honesty & Nonconformity",
    eraIds: ["1959"],
    text: "Two words that reversed the 'bigger is better' message. By praising smallness, Volkswagen told readers they were too smart to be fooled by excess.",
  },
  {
    idea: "Emotion",
    eraIds: ["1980s"],
    text: "An exclamation says nothing about engineering. It sells a feeling, making reliability something to be happy about rather than just a fact.",
  },
  {
    idea: "Innovation & Inclusion",
    eraIds: ["2020s"],
    text: "A brief, inclusive invitation presents a technology shift as a shared journey, inviting everyone into the future rather than only early adopters.",
  },
]

const DEVICES = [
  { name: "Imperative mood", example: "Think small. · Find New Roads", note: "Speaks directly to the reader and asks for action." },
  { name: "Second person", example: "Your Chevrolet · Your Future", note: "Puts the viewer in the driver's seat." },
  { name: "Figurative language", example: "Like a Rock", note: "Uses a comparison to connect the product with a quality." },
  { name: "Brand embedding", example: "Built Ford Tough", note: "Makes the brand name part of the promise." },
  { name: "Brevity & repetition", example: "Two to five words", note: "Easy to remember, sing, and repeat across years of ads." },
]

export function ShortFormsSection() {
  return (
    <section id="short-forms" aria-labelledby="short-forms-heading" className="bg-cream py-16 paper-texture md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-signal">Short Forms in Advertising</p>
        <h2 id="short-forms-heading" className="mt-2 font-serif text-3xl text-navy md:text-4xl">
          Big Ideas in a Few Words
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-muted-foreground">
          A slogan is a short form: a compressed text that carries cultural meaning far beyond its
          length. In just a few words, automakers linked their vehicles to freedom, success,
          reliability, innovation, and the American Dream.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((theme) => {
            const slogans = theme.eraIds
              .map((id) => ERAS.find((e) => e.id === id))
              .filter((e) => e?.slogan)
            return (
              <li key={theme.idea} className="flex flex-col gap-3 rounded-sm border-2 border-double border-charcoal/25 bg-background/80 p-5">
                <h3 className="font-serif text-xl text-navy">{theme.idea}</h3>
                <ul className="flex flex-col gap-1">
                  {slogans.map((era) => (
                    <li key={era!.id}>
                      <a href={`#era-${era!.id}`} className="font-serif text-lg italic text-signal underline-offset-4 hover:underline">
                        {`\u201C${era!.slogan!.text}\u201D`}
                      </a>
                      <span className="ml-2 text-xs text-muted-foreground tabular-nums">{era!.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-pretty text-sm leading-relaxed">{theme.text}</p>
              </li>
            )
          })}
        </ul>

        <div className="mt-12">
          <h3 className="font-serif text-2xl text-navy">How Short Forms Work</h3>
          <div className="mt-4 overflow-x-auto rounded-md border border-border bg-background">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">Rhetorical devices used in automobile slogans</caption>
              <thead className="bg-navy text-primary-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Device</th>
                  <th scope="col" className="px-4 py-3 font-medium">Example</th>
                  <th scope="col" className="px-4 py-3 font-medium">Effect</th>
                </tr>
              </thead>
              <tbody>
                {DEVICES.map((d) => (
                  <tr key={d.name} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-medium text-navy">{d.name}</th>
                    <td className="px-4 py-3 font-serif italic">{d.example}</td>
                    <td className="px-4 py-3 text-muted-foreground">{d.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
