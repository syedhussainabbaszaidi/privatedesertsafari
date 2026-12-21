"use client";

import { useState } from "react";
import Link from "next/link";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/data/nav";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import {
  IconChevronDown,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/ui/Icon";

export function Footer() {
  const [openCols, setOpenCols] = useState<Record<string, boolean>>({});

  function toggleCol(heading: string) {
    setOpenCols((prev) => ({ ...prev, [heading]: !prev[heading] }));
  }

  return (
    <footer
      data-surface="night"
      className="border-t border-ivory/10 bg-night-950 pb-20 pt-14 text-ivory lg:pb-12 lg:pt-20"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Dubai office column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="font-display text-[1.4rem] font-medium tracking-[0.14em] text-ivory sm:text-[1.5rem]">
                PRIVATE <span className="text-gold-300">DESERT</span>
              </span>
              <span className="mt-1 text-[0.625rem] font-medium uppercase tracking-[0.26em] text-mist">
                Safari · {SITE_CONFIG.brandDomain}
              </span>
            </Link>

            <p className="type-body mt-4 max-w-[38ch] text-[0.9rem] text-mist">
              Bespoke private desert dining, romantic celebrations, corporate
              gatherings, and curated UAE experiences planned from Dubai.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <IconMapPin size={15} className="mt-0.5 shrink-0 text-gold-300" />
                <span>{SITE_CONFIG.contact.address.full}</span>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-300"
                >
                  <IconPhone size={14} className="shrink-0 text-gold-300" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-300"
                >
                  <IconMail size={14} className="shrink-0 text-gold-300" />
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
                  <span>WhatsApp Concierge · {SITE_CONFIG.contact.hours}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation columns — collapsible dropdowns on mobile, open grid on sm+ */}
          <div className="divide-y divide-ivory/10 border-y border-ivory/10 sm:grid sm:grid-cols-3 sm:gap-10 sm:divide-y-0 sm:border-y-0 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => {
              const isOpen = Boolean(openCols[col.heading]);
              const listId = `footer-col-${col.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

              return (
                <div key={col.heading} className="py-1 sm:py-0">
                  {/* Mobile dropdown trigger */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={listId}
                    onClick={() => toggleCol(col.heading)}
                    className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left sm:hidden"
                  >
                    <span className="type-eyebrow text-gold-300">
                      {col.heading}
                    </span>
                    <IconChevronDown
                      size={16}
                      className={`text-gold-300 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Desktop static heading */}
                  <p className="type-eyebrow mb-4 hidden text-gold-300 sm:block">
                    {col.heading}
                  </p>

                  {/* Links list */}
                  <ul
                    id={listId}
                    className={`${
                      isOpen ? "block pb-4" : "hidden"
                    } space-y-2.5 text-[0.875rem] text-mist sm:block sm:pb-0`}
                  >
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-block py-0.5 transition-colors hover:text-ivory"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-xs text-mist sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-7">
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
