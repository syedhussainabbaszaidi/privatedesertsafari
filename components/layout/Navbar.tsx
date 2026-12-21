"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MEGA_MENU_PILLARS, type MegaMenuPillar } from "@/data/nav";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import {
  IconArrowRight,
  IconChevronDown,
  IconClose,
  IconMail,
  IconMenu,
  IconPhone,
  IconWhatsApp,
} from "@/components/ui/Icon";

export function Navbar() {
  const pathname = usePathname();
  const [openPillarId, setOpenPillarId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("dining");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const activePillar: MegaMenuPillar | undefined = MEGA_MENU_PILLARS.find(
    (p) => p.id === openPillarId
  );

  useEffect(() => {
    setOpenPillarId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPillarId(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenPillarId(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function scheduleClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenPillarId(null), 140);
  }

  function cancelClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }

  return (
    <div ref={navRef} className="sticky top-0 z-50" data-surface="night">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-night-900"
      >
        Skip to main content
      </a>

      {/* Slim desktop utility top bar */}
      <div className="hidden border-b border-ivory/10 bg-night-950 text-mist lg:block">
        <div className="container-editorial flex h-9 items-center justify-between text-xs tracking-wide">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
            >
              <IconPhone size={13} className="text-gold-300" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
            >
              <IconMail size={13} className="text-gold-300" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span>Dubai, UAE · {SITE_CONFIG.contact.hours}</span>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-gold-300 transition-colors hover:text-ivory"
            >
              <IconWhatsApp size={13} />
              <span>Direct WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header
        className={`border-b transition-colors duration-300 ${
          scrolled || openPillarId
            ? "border-ivory/12 bg-night-900/95 backdrop-blur-md"
            : "border-ivory/8 bg-night-900/88 backdrop-blur-sm"
        }`}
      >
        <div className="container-editorial flex h-[74px] items-center justify-between gap-6">
          {/* Editorial brand wordmark */}
          <Link
            href="/"
            className="group flex flex-col leading-none text-ivory"
            aria-label="Private Desert Safari — Home"
          >
            <span className="font-display text-[1.35rem] font-medium tracking-[0.14em] text-ivory transition-colors group-hover:text-gold-300 sm:text-[1.45rem]">
              PRIVATE <span className="text-gold-300">DESERT</span>
            </span>
            <span className="mt-1 text-[0.625rem] font-medium uppercase tracking-[0.26em] text-mist">
              Safari · Dubai
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {MEGA_MENU_PILLARS.map((pillar) => {
              const isOpen = openPillarId === pillar.id;
              return (
                <div
                  key={pillar.id}
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenPillarId(pillar.id);
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mega-panel-${pillar.id}`}
                    onClick={() =>
                      setOpenPillarId(isOpen ? null : pillar.id)
                    }
                    className={`inline-flex h-11 items-center gap-1.5 rounded-[var(--radius-sm)] px-4 text-[0.875rem] font-medium tracking-[0.02em] transition-colors cursor-pointer ${
                      isOpen
                        ? "text-gold-300"
                        : "text-ivory/90 hover:text-gold-300"
                    }`}
                  >
                    <span>{pillar.label}</span>
                    <IconChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-gold-300" : "opacity-70"
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            <Link
              href="/blog/"
              className="inline-flex h-11 items-center rounded-[var(--radius-sm)] px-4 text-[0.875rem] font-medium tracking-[0.02em] text-ivory/90 transition-colors hover:text-gold-300"
            >
              Journal
            </Link>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              href={buildWhatsAppUrl()}
              variant="whatsapp"
              size="sm"
              ariaLabel="Enquire on WhatsApp"
            >
              <IconWhatsApp size={15} />
              <span>WhatsApp</span>
            </Button>
            <Button href="/book-now/" variant="gold" size="sm">
              <span>Plan Your Evening</span>
              <IconArrowRight size={14} />
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-whatsapp text-white"
            >
              <IconWhatsApp size={18} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-ivory/15 text-ivory"
            >
              {mobileOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Desktop MegaMenu panel */}
        {activePillar && (
          <div
            id={`mega-panel-${activePillar.id}`}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="hidden border-t border-ivory/10 bg-night-900/98 shadow-[var(--shadow-dark)] backdrop-blur-lg lg:block"
          >
            <div className="container-editorial grid grid-cols-12 gap-8 py-9">
              {/* Two structured link groups */}
              <div className="col-span-7 grid grid-cols-2 gap-8">
                {activePillar.groups.map((group) => (
                  <div key={group.heading}>
                    <p className="type-eyebrow mb-4 text-gold-300">
                      {group.heading}
                    </p>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item.href + item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setOpenPillarId(null)}
                            className="group flex items-baseline justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 transition-colors hover:bg-night-800"
                          >
                            <div>
                              <span className="block text-[0.9375rem] font-medium text-ivory transition-colors group-hover:text-gold-300">
                                {item.label}
                              </span>
                              {item.description && (
                                <span className="mt-0.5 block text-xs text-mist">
                                  {item.description}
                                </span>
                              )}
                            </div>
                            {item.priceFromAED !== undefined && (
                              <span className="shrink-0 text-xs font-medium text-gold-300/90">
                                From AED {item.priceFromAED}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="col-span-2 border-t border-ivory/10 pt-4">
                  <Link
                    href={activePillar.hubHref}
                    onClick={() => setOpenPillarId(null)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300 transition-colors hover:text-ivory"
                  >
                    <span>{activePillar.hubLabel}</span>
                    <IconArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Editorial featured card */}
              <div className="col-span-5">
                <Link
                  href={activePillar.featured.href}
                  onClick={() => setOpenPillarId(null)}
                  className="group relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-[var(--radius-sm)] border border-ivory/12 bg-night-800 p-6"
                >
                  <Image
                    src={activePillar.featured.image}
                    alt={activePillar.featured.imageAlt}
                    fill
                    sizes="420px"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-950/92 via-night-950/45 to-night-950/15" />
                  <div className="relative z-10">
                    <p className="type-eyebrow text-gold-300">
                      {activePillar.featured.eyebrow}
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-medium text-ivory">
                      {activePillar.featured.title}
                    </p>
                    <p className="mt-2 text-sm text-ivory/80">
                      {activePillar.featured.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300">
                      <span>Explore</span>
                      <IconArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile full-height sheet */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-[74px] z-50 flex flex-col overflow-y-auto bg-night-900 px-5 pb-28 pt-6 text-ivory lg:hidden"
        >
          <div className="divide-y divide-ivory/10">
            {MEGA_MENU_PILLARS.map((pillar) => {
              const expanded = mobileExpanded === pillar.id;
              return (
                <div key={pillar.id} className="py-3">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpanded(expanded ? null : pillar.id)
                    }
                    className="flex w-full items-center justify-between py-2 text-left font-display text-2xl text-ivory"
                  >
                    <span>{pillar.label}</span>
                    <IconChevronDown
                      size={18}
                      className={`text-gold-300 transition-transform duration-200 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="mt-2 space-y-5 pb-3 pl-1">
                      {pillar.groups.map((group) => (
                        <div key={group.heading}>
                          <p className="type-eyebrow mb-2 text-gold-300/90">
                            {group.heading}
                          </p>
                          <ul className="space-y-1.5">
                            {group.items.map((item) => (
                              <li key={item.href + item.label}>
                                <Link
                                  href={item.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-baseline justify-between py-1.5 text-[0.9375rem] text-ivory/90 hover:text-gold-300"
                                >
                                  <span>{item.label}</span>
                                  {item.priceFromAED !== undefined && (
                                    <span className="text-xs text-gold-300">
                                      From AED {item.priceFromAED}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-ivory/10 pt-6 text-sm text-mist">
            <Link href="/blog/" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
              Journal
            </Link>
            <Link href="/about/" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
              About
            </Link>
            <Link href="/contact/" onClick={() => setMobileOpen(false)} className="hover:text-ivory">
              Contact
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              href={buildWhatsAppUrl()}
              variant="whatsapp"
              size="md"
              className="w-full"
            >
              <IconWhatsApp size={16} />
              <span>WhatsApp Our Team</span>
            </Button>
            <Button
              href="/book-now/"
              variant="gold"
              size="md"
              className="w-full"
            >
              <span>Request a Proposal</span>
              <IconArrowRight size={15} />
            </Button>
          </div>

          <div className="mt-6 space-y-1.5 text-xs text-mist">
            <p>{SITE_CONFIG.contact.phoneDisplay}</p>
            <p>{SITE_CONFIG.contact.email}</p>
            <p>{SITE_CONFIG.contact.address.full}</p>
          </div>
        </div>
      )}
    </div>
  );
}
