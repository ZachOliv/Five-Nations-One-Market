const QUESTIONS = [
  "What did each campaign promise, and to whom?",
  "How did short slogans compress big cultural ideas?",
  "How did historical events reshape the message?",
  "Did the advertised car match the real one?",
]

export function IntroductionSection() {
  return (
    <section id="introduction" aria-labelledby="intro-heading" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-signal">Introduction</p>
          <h2 id="intro-heading" className="mt-2 text-balance font-serif text-3xl text-navy md:text-4xl">
            Advertisements as Cultural Artifacts
          </h2>
          <div className="mt-5 flex flex-col gap-4 text-pretty leading-relaxed">
            <p>
              Automobile advertisements do more than sell cars. They record what Americans hoped for,
              feared, and valued at particular moments in history. A Depression-era ad about economy,
              a wartime ad about sacrifice, and a modern ad about sustainability each show a culture
              speaking to itself.
            </p>
            <p>
              This exhibit treats advertisements and slogans as primary sources. Moving from the
              1920s to the present, it follows how the message changed: from practical
              transportation, to prosperity and style, to brand identity, and finally to technology
              and innovation.
            </p>
            <p className="text-muted-foreground">
              The focus is not the history of the automobile itself but the history of how it was{" "}
              <em>sold</em>, and what those sales pitches show about the American Dream.
            </p>
          </div>
        </div>
        <aside aria-labelledby="questions-heading" className="self-start rounded-sm border-2 border-double border-charcoal/25 bg-cream p-6 paper-texture">
          <h3 id="questions-heading" className="font-serif text-xl text-navy">
            Guiding Questions
          </h3>
          <ol className="mt-4 flex flex-col gap-3">
            {QUESTIONS.map((q, i) => (
              <li key={q} className="flex gap-3 text-sm leading-relaxed">
                <span className="font-serif text-lg leading-none text-signal tabular-nums">{i + 1}.</span>
                {q}
              </li>
            ))}
          </ol>
          <p className="mt-5 border-t border-charcoal/15 pt-4 text-xs text-muted-foreground">
            How to explore: use the sticky timeline bar to jump between decades, filter by brand,
            expand any card for deeper analysis, and click images to enlarge them.
          </p>
        </aside>
      </div>
    </section>
  )
}
