import { site, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Contact() {
  const { contact } = site;
  const wa = whatsappHref(contact.whatsapp, contact.whatsappMessage);

  return (
    <section id="contact" className="scroll-mt-24 bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 rounded-[2rem] border border-line bg-cream p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-gold">Contact</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-navy sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-4 max-w-xl text-muted">{contact.blurb}</p>
            <div className="mt-8">
              <h3 className="text-xs uppercase tracking-wider text-gold">
                {contact.rates.heading}
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {contact.rates.items.map((rate) => (
                  <div
                    key={rate.subject}
                    className="flex flex-col rounded-2xl border border-line bg-paper p-5"
                  >
                    <h4 className="font-serif text-xl text-navy">{rate.subject}</h4>
                    <p className="mt-1 text-sm text-muted">{rate.format}</p>
                    <dl className="mt-auto divide-y divide-line pt-3">
                      {rate.prices.map((price) => (
                        <div
                          key={price.mode}
                          className="flex items-baseline justify-between gap-3 py-2.5 last:pb-0"
                        >
                          <dt className="text-sm text-ink">{price.mode}</dt>
                          <dd className="whitespace-nowrap text-sm text-muted">
                            <span className="font-serif text-lg text-navy">
                              RM {price.perHour}
                            </span>
                            /hour
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-gold">WhatsApp</dt>
                <dd className="mt-1 text-navy">{contact.whatsappDisplay}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-gold">Email</dt>
                <dd className="mt-1">
                  <a className="text-navy hover:text-gold" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-gold">Area</dt>
                <dd className="mt-1 text-navy">{contact.area}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-gold">Hours</dt>
                <dd className="mt-1 text-navy">{contact.hours}</dd>
              </div>
            </dl>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0e7a6e]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
