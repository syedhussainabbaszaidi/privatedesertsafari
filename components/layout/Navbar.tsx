"use client";

import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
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
import { Card } from "@/components/ui/Card";
import {
  IconArrowRight,
  IconChevronDown,
  IconClose,
  IconMail,
  IconPhone,
} from "@/components/ui/Icon";

export function Navbar() {
  const pathname = usePathname();
  const [openPillarId, setOpenPillarId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubPillarId, setMobileSubPillarId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navWrapRef = useRef<HTMLDivElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileSubDrawerRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const subBackBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);
  const isHiddenRef = useRef(false);
  const swipeStartX = useRef<number | null>(null);

  const activePillar: MegaMenuPillar | undefined = MEGA_MENU_PILLARS.find(
    (p) => p.id === openPillarId
  );
  const activeMobileSubPillar: MegaMenuPillar | undefined = MEGA_MENU_PILLARS.find(
    (p) => p.id === mobileSubPillarId
  );

  const closeAllMobile = useCallback(() => {
    setMobileSubPillarId(null);
    setMobileOpen(false);
    window.setTimeout(() => menuTriggerRef.current?.focus(), 0);
  }, []);

  const closeSubDrawer = useCallback(() => {
    const subEl = mobileSubDrawerRef.current;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (subEl && !reduced) {
      gsap.to(subEl, {
        xPercent: 100,
        opacity: 0.7,
        duration: 0.32,
        ease: GSAP_EASE.smooth,
        onComplete: () => setMobileSubPillarId(null),
      });
    } else {
      setMobileSubPillarId(null);
    }
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenPillarId(null);
    setMobileSubPillarId(null);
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

  // Escape key, outside click, and focus trap inside active mobile drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileSubPillarId) {
          closeSubDrawer();
          return;
        }
        if (mobileOpen) {
          closeAllMobile();
          return;
        }
        setOpenPillarId(null);
      }

      if (e.key === "Tab" && mobileOpen) {
        const activeContainer = mobileSubPillarId
          ? mobileSubDrawerRef.current
          : mobileDrawerRef.current;
        if (!activeContainer) return;

        const focusables = Array.from(
          activeContainer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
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
  }, [mobileOpen, mobileSubPillarId, closeAllMobile, closeSubDrawer]);

  // Lock body scroll & signal overlay state (hides mobile StickyCTA while drawer is open)
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) {
      document.body.dataset.pdsDrawerOpen = "true";
    } else {
      delete document.body.dataset.pdsDrawerOpen;
    }
    window.dispatchEvent(new Event("pds:overlay-change"));
    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.pdsDrawerOpen;
      window.dispatchEvent(new Event("pds:overlay-change"));
    };
  }, [mobileOpen]);

  // Move focus to Back button when 2nd-level drawer opens
  useEffect(() => {
    if (mobileSubPillarId) {
      window.setTimeout(() => subBackBtnRef.current?.focus(), 60);
    }
  }, [mobileSubPillarId]);

  // GSAP Desktop MegaMenu entrance animation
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

  // GSAP Mobile Level-1 Drawer slide-in + staggered links
  useGSAP(
    () => {
      if (!mobileOpen || !mobileDrawerRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const drawer = mobileDrawerRef.current!;
        const items = drawer.querySelectorAll<HTMLElement>("[data-mobile-item]");
        gsap.fromTo(
          drawer,
          { xPercent: 100, opacity: 0.7 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.42,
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
              duration: 0.36,
              stagger: 0.04,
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

  // GSAP Mobile Level-2 Sub-Drawer slide-in + staggered 2-column thumbnail cards
  useGSAP(
    () => {
      if (!activeMobileSubPillar || !mobileSubDrawerRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const sub = mobileSubDrawerRef.current!;
        const cards = sub.querySelectorAll<HTMLElement>("[data-stagger-item]");
        gsap.fromTo(
          sub,
          { xPercent: 100, opacity: 0.7 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.4,
            ease: GSAP_EASE.expo,
            clearProps: "transform,opacity",
          }
        );
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: 0.04,
              delay: 0.1,
              ease: GSAP_EASE.editorial,
              clearProps: "transform,opacity",
            }
          );
        }
      });
    },
    { scope: mobileSubDrawerRef, dependencies: [mobileSubPillarId] }
  );

  function scheduleClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenPillarId(null), 160);
  }

  function cancelClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }

  function handleSubSwipeStart(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      swipeStartX.current = e.clientX;
    }
  }

  function handleSubSwipeEnd(e: PointerEvent<HTMLDivElement>) {
    if (swipeStartX.current === null) return;
    const delta = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (delta > 55) {
      closeSubDrawer();
    }
  }

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !openPillarId && !mobileOpen;

  return (
    <>
      <div
        ref={navWrapRef}
        className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50 will-change-transform`}
        data-surface="night"
      >
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-none focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-night-900"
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
              <span>Direct WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky header — transparent over Home hero, solid blurred on scroll */}
      <header
        className={`border-b transition-all duration-300 ${
          isTransparent
            ? "border-transparent bg-gradient-to-b from-night-950/75 via-night-950/35 to-transparent"
            : "border-ivory/12 bg-night-900/95 backdrop-blur-md"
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
                    className={`inline-flex h-11 items-center gap-1.5 rounded-none px-4 text-[0.875rem] font-medium tracking-[0.03em] transition-colors cursor-pointer ${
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
              className="inline-flex h-11 items-center rounded-none px-4 text-[0.875rem] font-medium tracking-[0.03em] text-ivory/90 transition-colors hover:text-gold-300"
            >
              Journal
            </Link>
            <Link
              href="/contact/"
              className="inline-flex h-11 items-center rounded-none px-4 text-[0.875rem] font-medium tracking-[0.03em] text-ivory/90 transition-colors hover:text-gold-300"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu trigger only (all header buttons removed) */}
          <div className="flex items-center lg:hidden">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => {
                if (mobileOpen) {
                  closeAllMobile();
                } else {
                  setMobileSubPillarId(null);
                  setMobileOpen(true);
                }
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-none border border-ivory/25 text-ivory cursor-pointer"
            >
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[7.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-current transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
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
              <div className="col-span-8 grid grid-cols-2 gap-8">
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
                            className="group flex items-baseline justify-between gap-3 rounded-none px-3 py-2 transition-colors hover:bg-night-800"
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

              {/* Cinematic Card spotlight */}
              <div data-mega-item className="col-span-4">
                <Card
                  variant="default"
                  tone="dark"
                  href={activePillar.featured.href}
                  image={{
                    src: activePillar.featured.image,
                    alt: activePillar.featured.imageAlt,
                  }}
                  category={activePillar.featured.eyebrow}
                  title={activePillar.featured.title}
                  description={activePillar.featured.description}
                  ctaLabel="Explore"
                  onClick={() => setOpenPillarId(null)}
                />
              </div>
            </div>
          </div>
        )}
      </header>
      </div>

      {/* Mobile Level-1 Main Drawer — rendered OUTSIDE navWrapRef so transforms never clip fixed positioning */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-night-950/75 backdrop-blur-sm lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeAllMobile();
          }}
        >
          <div
            ref={mobileDrawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            aria-hidden={Boolean(mobileSubPillarId)}
            className="flex h-[100dvh] w-full max-w-md flex-col overflow-y-auto bg-night-900 text-ivory shadow-2xl"
          >
            {/* Drawer Header Row */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory/12 bg-night-950 px-5 py-4">
              <Link
                href="/"
                onClick={closeAllMobile}
                className="flex flex-col leading-none text-ivory"
              >
                <span className="font-display text-base font-medium tracking-[0.18em] text-ivory">
                  PRIVATE <span className="text-gold-300">DESERT</span>
                </span>
                <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.26em] text-mist">
                  Safari · Dubai
                </span>
              </Link>
              <button
                type="button"
                onClick={closeAllMobile}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-gold-300 hover:text-gold-300"
              >
                <IconClose size={17} />
              </button>
            </div>

            <div className="flex flex-1 flex-col px-5 pb-16 pt-6">
              <p className="type-eyebrow mb-3 text-gold-300">Explore Experiences</p>
              <div className="divide-y divide-ivory/10 border-y border-ivory/10">
                {MEGA_MENU_PILLARS.map((pillar) => (
                  <div key={pillar.id} data-mobile-item>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-expanded={mobileSubPillarId === pillar.id}
                      aria-controls={`mobile-subdrawer-${pillar.id}`}
                      onClick={() => setMobileSubPillarId(pillar.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                    >
                      <div>
                        <span className="block font-display text-[1.25rem] font-normal leading-tight text-ivory">
                          {pillar.label}
                        </span>
                        <span className="mt-1 block text-xs text-mist">
                          {pillar.tagline}
                        </span>
                      </div>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-ivory/15 text-gold-300">
                        <IconArrowRight size={14} />
                      </span>
                    </button>
                  </div>
                ))}
              </div>

              <div
                data-mobile-item
                className="mt-6 grid grid-cols-2 gap-2.5 text-xs text-ivory/90"
              >
                <Link
                  href="/blog/"
                  onClick={closeAllMobile}
                  className="rounded-none border border-ivory/12 bg-night-800 px-3.5 py-3 font-medium hover:border-gold-300/40"
                >
                  Travel Journal
                </Link>
                <Link
                  href="/tickets/"
                  onClick={closeAllMobile}
                  className="rounded-none border border-ivory/12 bg-night-800 px-3.5 py-3 font-medium hover:border-gold-300/40"
                >
                  Tickets &amp; Parks
                </Link>
                <Link
                  href="/about/"
                  onClick={closeAllMobile}
                  className="rounded-none border border-ivory/12 bg-night-800 px-3.5 py-3 font-medium hover:border-gold-300/40"
                >
                  About Us
                </Link>
                <Link
                  href="/contact/"
                  onClick={closeAllMobile}
                  className="rounded-none border border-ivory/12 bg-night-800 px-3.5 py-3 font-medium hover:border-gold-300/40"
                >
                  Contact Office
                </Link>
              </div>

              <div
                data-mobile-item
                className="mt-6 grid grid-cols-2 gap-2.5"
              >
                <Button
                  href={buildWhatsAppUrl()}
                  variant="whatsapp"
                  size="sm"
                  className="w-full"
                >
                  <span>WhatsApp</span>
                </Button>
                <Button
                  href="/book-now/"
                  variant="gold"
                  size="sm"
                  className="w-full"
                  onClick={closeAllMobile}
                >
                  <span>Book Now</span>
                  <IconArrowRight size={13} />
                </Button>
              </div>

              <div data-mobile-item className="mt-6 space-y-1 text-xs text-mist">
                <p>{SITE_CONFIG.contact.phoneDisplay}</p>
                <p>{SITE_CONFIG.contact.email}</p>
                <p>{SITE_CONFIG.contact.address.full}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Level-2 Sub-Drawer (slides in over Level-1 with 2-col image card grid) */}
      {mobileOpen && activeMobileSubPillar && (
        <div
          ref={mobileSubDrawerRef}
          id={`mobile-subdrawer-${activeMobileSubPillar.id}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeMobileSubPillar.label}
          onPointerDown={handleSubSwipeStart}
          onPointerUp={handleSubSwipeEnd}
          className="fixed inset-0 z-[80] flex h-[100dvh] flex-col overflow-y-auto bg-night-950 pb-20 text-ivory lg:hidden"
        >
          {/* Sticky Sub-Drawer Header Row: Back + Category Title + Close */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-ivory/12 bg-night-950/98 px-4 py-3.5 backdrop-blur-md">
            <button
              ref={subBackBtnRef}
              type="button"
              onClick={closeSubDrawer}
              className="inline-flex h-8 items-center gap-1.5 rounded-none border border-ivory/20 px-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold-300 cursor-pointer"
            >
              <IconArrowRight size={12} className="rotate-180" />
              <span>Back</span>
            </button>

            <span className="truncate font-display text-sm font-medium uppercase tracking-[0.12em] text-ivory">
              {activeMobileSubPillar.label}
            </span>

            <button
              type="button"
              onClick={closeAllMobile}
              aria-label="Close navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-ivory/20 text-ivory cursor-pointer"
            >
              <IconClose size={16} />
            </button>
          </div>

          {/* Two-Column Stacked Grid of Compact Image Cards */}
          <div className="space-y-6 px-4 pt-5">
            {activeMobileSubPillar.groups.map((group) => (
              <div key={group.heading}>
                <p className="type-eyebrow mb-3 text-gold-300">
                  {group.heading}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {group.items.map((item) => (
                    <Card
                      key={item.href + item.label}
                      variant="compact"
                      tone="dark"
                      href={item.href}
                      image={{ src: item.image, alt: item.imageAlt }}
                      title={item.label}
                      description={item.description}
                      priceAED={item.priceFromAED}
                      onClick={closeAllMobile}
                    />
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t border-ivory/12 pt-4">
              <Button
                href={activeMobileSubPillar.hubHref}
                variant="gold"
                size="sm"
                className="w-full"
                onClick={closeAllMobile}
              >
                <span>{activeMobileSubPillar.hubLabel}</span>
                <IconArrowRight size={13} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
