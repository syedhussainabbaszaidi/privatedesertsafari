"use client";

import { useRef } from "react";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { IconWhatsApp } from "@/components/ui/Icon";

export function WhatsAppFloat({ message }: { message?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: GSAP_DURATION.base,
          delay: 0.65,
          ease: GSAP_EASE.editorial,
          clearProps: "transform,opacity",
        });
      });

      mm.add(GSAP_MEDIA.pointerMotion, () => {
        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          gsap.to(el, {
            x: dx,
            y: dy - 2,
            duration: 0.35,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
        };
        const onLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.45,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: ref }
  );

  return (
    <a
      ref={ref}
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Private Desert Safari on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-none border border-[#E6C98A]/35 bg-whatsapp px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[var(--shadow-lift)] transition-colors duration-300 hover:bg-whatsapp-hover lg:inline-flex"
    >
      <IconWhatsApp size={18} />
      <span>WhatsApp Concierge</span>
    </a>
  );
}
