import Link from "next/link";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/data/nav";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import {
  IconMail,
  IconMapPin,
  IconPhone,
  IconWhatsApp,
} from "@/components/ui/Icon";

export function Footer() {
  return (
    <footer
      data-surface="night"
      className="border-t border-ivory/10 bg-night-950 pb-24 pt-16 text-ivory lg:pb-12 lg:pt-20"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Dubai office column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="font-display text-[1.5rem] font-medium tracking-[0.14em] text-ivory">
                PRIVATE <span className="text-gold-300">DESERT</span>
              </span>
              <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.26em] text-mist">
                Safari · {SITE_CONFIG.brandDomain}
              </span>
            </Link>

            <p className="type-body mt-5 max-w-[38ch] text-[0.9375rem] text-mist">
              Bespoke private desert dining, romantic celebrations, corporate
              gatherings, and curated UAE experiences planned from Dubai.
            </p>

            <ul className="mt-7 space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <IconMapPin size={16} className="mt-0.5 shrink-0 text-gold-300" />
                <span>{SITE_CONFIG.contact.address.full}</span>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-300"
                >
                  <IconPhone size={15} className="shrink-0 text-gold-300" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-300"
                >
                  <IconMail size={15} className="shrink-0 text-gold-300" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-gold-300 transition-colors hover:text-ivory"
                >
                  <IconWhatsApp size={15} className="shrink-0" />
                  <span>WhatsApp Concierge · {SITE_CONFIG.contact.hours}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="type-eyebrow mb-4 text-gold-300">{col.heading}</p>
                <ul className="space-y-2.5 text-[0.9rem] text-mist">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-7 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-ivory"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
