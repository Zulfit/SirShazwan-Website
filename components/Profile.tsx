import { site } from "@/content/site";

export function Profile() {
  const { profile } = site;

  return (
    <section id="about" className="scroll-mt-24 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-sm uppercase tracking-[0.22em] text-gold">Profile</p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-navy sm:text-4xl">
          Background &amp; teaching focus
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-base leading-relaxed text-muted">
            <p className="text-ink">{profile.bio}</p>
            <p>{profile.journey}</p>
          </div>
          <dl className="divide-y divide-line rounded-2xl border border-line bg-paper px-6">
            {profile.education.map((item) => (
              <div key={item.label} className="py-5">
                <dt className="text-xs uppercase tracking-wider text-gold">
                  {item.label}
                </dt>
                <dd className="mt-1 text-navy">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {profile.subjects.map((subject) => (
            <article
              key={subject.name}
              className="rounded-2xl border border-line bg-paper p-6"
            >
              <h3 className="font-serif text-2xl text-navy">{subject.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {subject.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
