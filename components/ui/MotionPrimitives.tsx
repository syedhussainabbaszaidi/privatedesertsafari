"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  ScrollTrigger,
  gsap,
  useGSAP,
} from "@/lib/gsap";

/**
 * Keeps ScrollTrigger measurements accurate across Next.js client navigations,
 * font loads (Jost via next/font), and late image decodes.
 */
export function GsapRouteRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };

    const rafId = window.requestAnimationFrame(refresh);
    const timeoutId = window.setTimeout(refresh, 350);

    if ("fonts" in document) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    window.addEventListener("load", refresh);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      window.removeEventListener("load", refresh);
    };
  }, [pathname]);

  return null;
}

/**
 * Scroll-triggered GSAP reveal wrapper.
 * - Uses gsap.from() inside gsap.matchMedia(prefers-reduced-motion: no-preference)
 *   so content is ALWAYS visible in SSR HTML and if JS is slow/disabled.
 * - Automatically reverts all ScrollTriggers on unmount via useGSAP().
 */
export function Reveal({
  children,
  delay = 0,
  variant = "fadeUp",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "fadeUp" | "clip";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        if (variant === "clip") {
          gsap.from(el, {
            clipPath: "inset(8% 0% 0% 0%)",
            opacity: 0,
            y: 18,
            duration: GSAP_DURATION.slow,
            delay,
            ease: GSAP_EASE.expo,
            clearProps: "transform,opacity,clipPath",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        } else {
          gsap.from(el, {
            opacity: 0,
            y: 22,
            duration: GSAP_DURATION.base,
            delay,
            ease: GSAP_EASE.editorial,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        }
      });
    },
    { scope: ref, dependencies: [delay, variant] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Scroll-triggered staggered reveal container for card grids or lists.
 * Targets direct children or `[data-stagger-item]` elements.
 */
export function StaggerGroup({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = ref.current;
      if (!container) return;
      const items = container.querySelectorAll<HTMLElement>("[data-stagger-item]");
      const targets = items.length ? items : Array.from(container.children);
      if (!targets.length) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        gsap.from(targets, {
          opacity: 0,
          y: 40,
          scale: 0.98,
          duration: 0.9,
          stagger,
          ease: GSAP_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: ref, dependencies: [stagger] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
