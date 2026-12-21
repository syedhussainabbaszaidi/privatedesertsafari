"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MEGA_MENU_PILLARS, type MegaMenuPillar } from "@/data/nav";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import {
  IconArrowRight,
  IconChevronDown,
  IconMail,
  IconPhone,
  IconWhatsApp,
} from "@/components/ui/Icon";

export function Navbar() {
  const pathname = usePathname();
  const [openPillarId, setOpenPillarId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("dining");
  const [scrolled, setScrolled] = useState(false);

  const navWrapRef = useRef<HTMLDivElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);
  const isHiddenRef = useRef(false);

  const activePillar: MegaMenuPillar | undefined = MEGA_MENU_PILLARS.find(
    (p) => p.id === openPillarId
  );

  // Close menus on route change
  useEffect(() => {
    setOpenPillarId(null);
    setMobileOpen(false);
  }, [pathname]);

  // Sticky scroll behaviour: shrink/blur + hide on scroll down, show on scroll up
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (reduced || openPillarId || mobileOpen) {
        if (isHiddenRef.current && navWrapRef.current) {
          gsap.to(navWrapRef.current, {
            yPercent: 0,
            duration: 0.3,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          isHiddenRef.current = false;
        }
        lastScrollY.current = y;
        return;
      }

      const delta = y - lastScrollY.current;
      if (y > 140 && delta > 8 && !isHiddenRef.current && navWrapRef.current) {
        isHiddenRef.current = true;
        gsap.to(navWrapRef.current, {
          yPercent: -100,
          duration: 0.38,
          ease: GSAP_EASE.editorial,
          overwrite: "auto",
        });
      } else if ((delta < -6 || y <= 80) && isHiddenRef.current && navWrapRef.current) {
        isHiddenRef.current = false;
        gsap.to(navWrapRef.current, {
          yPercent: 0,
          duration: 0.38,
          ease: GSAP_EASE.editorial,
          overwrite: "auto",
        });
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openPillarId, mobileOpen]);

  // Close on Escape and outside click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPillarId(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navWrapRef.current && !navWrapRef.current.contains(e.target as Node)) {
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

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // GSAP MegaMenu entrance animation (fade + translate + staggered items)
  useGSAP(
    () => {
      if (!activePillar || !megaPanelRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const panel = megaPanelRef.current!;
        const items = panel.querySelectorAll<HTMLElement>("[data-mega-item]");
        gsap.fromTo(
          panel,
          { opacity: 0, y: -10 },
          {
            opacity: 1,
            y: 0,
            duration: GSAP_DURATION.fast,
            ease: GSAP_EASE.editorial,
            clearProps: "transform,opacity",
          }
        );
        if (items.length) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.03,
              ease: GSAP_EASE.editorial,
              clearProps: "transform,opacity",
            }
          );
        }
      });
    },
    { scope: megaPanelRef, dependencies: [openPillarId] }
  );

  // GSAP MobileMenu slide-in + staggered links
  useGSAP(
    () => {
      if (!mobileOpen || !mobileDrawerRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const drawer = mobileDrawerRef.current!;
        const items = drawer.querySelectorAll<HTMLElement>("[data-mobile-item]");
        gsap.fromTo(
          drawer,
          { xPercent: 100, opacity: 0.6 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.45,
            ease: GSAP_EASE.expo,
            clearProps: "transform,opacity",
          }
        );
        if (items.length) {
          gsap.fromTo(
            items,
            { opacity: 0, x: 16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.4,
              stagger: 0.045,
              delay: 0.08,
              ease: GSAP_EASE.editorial,
              clearProps: "transform,opacity",
            }
          );
        }
      });
    },
    { scope: mobileDrawerRef, dependencies: [mobileOpen] }
  );

  function scheduleClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenPillarId(null), 160);
  }

  function cancelClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }

  return (
    <div
      ref={navWrapRef}
      className="sticky top-0 z-50 will-change-transform"
      data-surface="night"
    >
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-night-900"
      >
        Skip to main content
      </a>

      {/* Slim desktop utility top bar */}
      <div
        className={`hidden border-b border-ivory/10 bg-night-950 text-mist transition-all duration-300 lg:block ${
          scrolled ? "h-0 overflow-hidden border-b-0 opacity-0" : "h-9 opacity-100"
        }`}
      >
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
        className={`border-b transition-all duration-300 ${
          scrolled || openPillarId
            ? "border-ivory/12 bg-night-900/95 backdrop-blur-md"
            : "border-ivory/8 bg-night-900/88 backdrop-blur-sm"
        }`}
      >
        <div
          className={`container-editorial flex items-center justify-between gap-6 transition-all duration-300 ${
            scrolled ? "h-[64px]" : "h-[74px]"
          }`}
        >
          {/* Editorial brand wordmark */}
          <Link
            href="/"
            className="group flex flex-col leading-none text-ivory"
            aria-label="Private Desert Safari — Home"
          >
            <span className="font-display text-[1.2rem] font-medium tracking-[0.18em] text-ivory transition-colors group-hover:text-gold-300 sm:text-[1.3rem]">
              PRIVATE <span className="text-gold-300">DESERT</span>
            </span>
            <span className="mt-1 text-[0.625rem] font-medium uppercase tracking-[0.28em] text-mist">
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
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={`mega-panel-${pillar.id}`}
                    onClick={() =>
                      setOpenPillarId(isOpen ? null : pillar.id)
                    }
                    className={`inline-flex h-11 items-center gap-1.5 rounded-[var(--radius-sm)] px-4 text-[0.875rem] font-medium tracking-[0.03em] transition-colors cursor-pointer ${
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
              className="inline-flex h-11 items-center rounded-[var(--radius-sm)] px-4 text-[0.875rem] font-medium tracking-[0.03em] text-ivory/90 transition-colors hover:text-gold-300"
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

          {/* Mobile actions + animated hamburger-to-close icon */}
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
              className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-ivory/15 text-ivory cursor-pointer"
            >
              <span
                className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[7.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[7.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Desktop MegaMenu panel */}
        {activePillar && (
          <div
            ref={megaPanelRef}
            id={`mega-panel-${activePillar.id}`}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="hidden border-t border-ivory/10 bg-night-900/98 shadow-[var(--shadow-dark)] backdrop-blur-lg lg:block"
          >
            <div className="container-editorial grid grid-cols-12 gap-8 py-9">
              <div className="col-span-7 grid grid-cols-2 gap-8">
                {activePillar.groups.map((group) => (
                  <div key={group.heading}>
                    <p
                      data-mega-item
                      className="type-eyebrow mb-4 text-gold-300"
                    >
                      {group.heading}
                    </p>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item.href + item.label} data-mega-item>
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

                <div
                  data-mega-item
                  className="col-span-2 border-t border-ivory/10 pt-4"
                >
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
              <div data-mega-item className="col-span-5">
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
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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

      {/* Mobile full-height GSAP slide-in drawer */}
      {mobileOpen && (
        <div
          ref={mobileDrawerRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-[64px] z-50 flex flex-col overflow-y-auto bg-night-900 px-5 pb-28 pt-6 text-ivory lg:hidden"
        >
          <div className="divide-y divide-ivory/10">
            {MEGA_MENU_PILLARS.map((pillar) => {
              const expanded = mobileExpanded === pillar.id;
              return (
                <div key={pillar.id} data-mobile-item className="py-3">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpanded(expanded ? null : pillar.id)
                    }
                    className="flex w-full items-center justify-between py-2 text-left font-display text-2xl font-normal text-ivory cursor-pointer"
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

          <div
            data-mobile-item
            className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-ivory/10 pt-6 text-sm text-mist"
          >
            <Link
              href="/blog/"
              onClick={() => setMobileOpen(false)}
              className="hover:text-ivory"
            >
              Journal
            </Link>
            <Link
              href="/about/"
              onClick={() => setMobileOpen(false)}
              className="hover:text-ivory"
            >
              About
            </Link>
            <Link
              href="/contact/"
              onClick={() => setMobileOpen(false)}
              className="hover:text-ivory"
            >
              Contact
            </Link>
          </div>

          <div
            data-mobile-item
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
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

          <div data-mobile-item className="mt-6 space-y-1.5 text-xs text-mist">
            <p>{SITE_CONFIG.contact.phoneDisplay}</p>
            <p>{SITE_CONFIG.contact.email}</p>
            <p>{SITE_CONFIG.contact.address.full}</p>
          </div>
        </div>
      )}
    </div>
  );
}
