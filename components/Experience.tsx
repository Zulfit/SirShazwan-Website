import { site } from "@/content/site";

export function Experience() {
  const { experience } = site;

  return (
    <section id="teaching" className="scroll-mt-24 bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-sm uppercase tracking-[0.22em] text-gold">Teaching</p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-navy sm:text-4xl">
          Experience &amp; lesson technique
        </h2>
        <p className="mt-4 max-w-2xl text-muted">{experience.intro}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {experience.modes.map((mode) => (
            <article
              key={mode.id}
              className="rounded-2xl border border-line bg-cream p-6 sm:p-8"
            >
              <p className="text-xs uppercase tracking-wider text-gold">
                {mode.id === "face-to-face" ? "In person" : "Remote"}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-navy">{mode.title}</h3>
              <p className="mt-1 text-sm text-muted">{mode.subtitle}</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
                {mode.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experience.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-cream p-5"
            >
              <span className="font-serif text-sm text-gold">
                0{index + 1}
              </span>
              <h3 className="mt-2 font-serif text-xl text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
