import Image from "next/image";
import { site, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Hero() {
  const { profile, stats } = site;
  const wa = whatsappHref(site.contact.whatsapp, site.contact.whatsappMessage);

  return (
    <section id="top" className="relative overflow-hidden bg-navy text-paper">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-gold-soft">
            {profile.location}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {profile.displayName}
          </h1>
          <p className="mt-3 text-lg text-gold-soft">{profile.title}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">
            {profile.pitch}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0e7a6e]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book a trial lesson
            </a>
            <a
              href="#teaching"
              className="inline-flex items-center rounded-full border border-paper/25 px-5 py-3 text-sm font-medium text-paper transition hover:border-gold hover:text-gold-soft"
            >
              How lessons work
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-paper/15 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs uppercase tracking-wider text-paper/55">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-serif text-2xl text-gold-soft sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/30" />
          <div className="relative overflow-hidden rounded-[1.6rem] bg-navy-deep">
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              width={800}
              height={1000}
              priority
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
