"use client";

import { useState } from "react";
import { site, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Header() {
  const [open, setOpen] = useState(false);
  const wa = whatsappHref(site.contact.whatsapp, site.contact.whatsappMessage);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-xl tracking-tight text-navy">
            {site.profile.displayName}
          </span>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-muted sm:inline">
            Math · Add Math
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-navy md:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-3.5 py-2 text-sm font-medium text-white transition hover:bg-[#0e7a6e]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-line bg-cream px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-navy hover:bg-gold-soft/40"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
