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
        </div>
      </div>
    </section>
  );
}
