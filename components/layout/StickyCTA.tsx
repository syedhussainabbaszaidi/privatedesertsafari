"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import {
  IconArrowRight,
  IconPhone,
  IconWhatsApp,
} from "@/components/ui/Icon";

/**
 * Persistent mobile-only 3-action conversion bar: WhatsApp | Call | Book Now.
 * - Appears after scrolling past the hero on Home (or after 220px on inner pages)
 * - Hides cleanly when:
 *   1. Mobile navigation drawer or Gallery lightbox is open
 *   2. User is typing inside an input/select/textarea
 *   3. Footer is visible in the viewport (never covers footer links)
 * - Respects iOS safe-area insets and >= 44px tap targets.
 */
export function StickyCTA({ whatsappMessage }: { whatsappMessage?: string }) {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const threshold = pathname === "/" ? Math.round(window.innerHeight * 0.72) : 220;
    const onScroll = () => setPastHero(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const syncOverlay = () => {
      setOverlayOpen(
        Boolean(
          document.body.dataset.pdsDrawerOpen ||
            document.body.dataset.pdsLightboxOpen
        )
      );
    };
    syncOverlay();
    window.addEventListener("pds:overlay-change", syncOverlay);
    return () => window.removeEventListener("pds:overlay-change", syncOverlay);
  }, []);

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") {
        setInputFocused(true);
      }
    };
    const onFocusOut = () => setInputFocused(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => setFooterVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  const visible = pastHero && !overlayOpen && !inputFocused && !footerVisible;

  return (
    <div
      aria-label="Quick booking actions"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ivory/15 bg-night-950/95 px-3 pt-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 ease-out lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-12 gap-2">
        <a
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="col-span-5 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-none border border-whatsapp bg-whatsapp px-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-whatsapp-hover"
        >
          <IconWhatsApp size={15} />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${SITE_CONFIG.contact.phoneE164}`}
          tabIndex={visible ? 0 : -1}
          className="col-span-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-none border border-ivory/25 bg-night-800 px-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-[#C9A15B] hover:text-[#E6C98A]"
        >
          <IconPhone size={14} />
          <span>Call</span>
        </a>
        <Link
          href="/book-now/"
          tabIndex={visible ? 0 : -1}
          className="col-span-4 inline-flex min-h-[44px] items-center justify-center gap-1 rounded-none border border-[#C9A15B] bg-[#C9A15B] px-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#0B1220] transition-colors hover:bg-[#E6C98A]"
        >
          <span>Book Now</span>
          <IconArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
