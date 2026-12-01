const STAGES = [
  { span: "1920s–1940s", name: "Practical Transportation", text: "Affordability, durability, and value, followed by wartime patriotism." },
  { span: "1950s–1960s", name: "Lifestyle & Status", text: "Style, prosperity, youth, and the car as proof of the American Dream." },
  { span: "1970s–1990s", name: "Efficiency & Identity", text: "Fuel economy, quality competition, and emotional brand loyalty." },
  { span: "2000s–Today", name: "Technology & Innovation", text: "Lifestyle identity, connectivity, safety, and electrification." },
]

export function ConclusionSection() {
  return (
    <section id="conclusion" aria-labelledby="conclusion-heading" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-signal">Conclusion</p>
        <h2 id="conclusion-heading" className="mt-2 font-serif text-3xl text-navy md:text-4xl">
          From Getting There to Who You Are
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <li key={s.name} className="flex flex-col gap-2 bg-card p-5">
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {String(i + 1).padStart(2, "0")} · {s.span}
              </span>
              <h3 className="font-serif text-lg text-navy">{s.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-5 text-pretty leading-relaxed md:grid-cols-2">
          <p>
            Over the last century, American automobile advertising moved from explaining what a car
            could do to suggesting who its owner could be. Early ads sold practical transportation
            and value. Postwar campaigns sold prosperity, style, and youth. Later decades focused on
            efficiency, quality, and brand loyalty, and today's campaigns promote technology,
            safety, and sustainability.
          </p>
          <p>
            Across every era, short slogans compressed these shifting values into a few memorable
            words. Reading the ads alongside the actual vehicles shows both how closely advertising
            followed American culture and how often the promise went beyond the product. The car
            changed, but the core sales pitch, a vehicle as a path to the American Dream, has lasted.
          </p>
        </div>
      </div>
    </section>
  )
}
