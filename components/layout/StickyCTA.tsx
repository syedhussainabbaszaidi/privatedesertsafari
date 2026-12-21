"use client";

import { useRef } from "react";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export function StickyCTA({ whatsappMessage }: { whatsappMessage?: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = barRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        gsap.from(el, {
          yPercent: 100,
          opacity: 0,
          duration: GSAP_DURATION.fast,
          delay: 0.4,
          ease: GSAP_EASE.editorial,
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: barRef }
  );

  return (
    <div
      ref={barRef}
      aria-label="Quick booking actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory/12 bg-night-950/95 px-3 py-2.5 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-whatsapp px-4 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
        >
          <IconWhatsApp size={17} />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book-now/"
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-gold-300 px-4 text-sm font-semibold text-night-900 transition-colors hover:bg-gold-400"
        >
          <span>Book Now</span>
          <IconArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
