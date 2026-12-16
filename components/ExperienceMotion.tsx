"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export default function ExperienceMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      document.documentElement.classList.add("pds-motion-ready");
      if (reduce) return;
      const targets = gsap.utils.toArray<HTMLElement>(
        ".experience-page section, .lux-section, .redesign-home section, .ex-content > section, .site-f"
      ).filter(el => !el.closest(".site-h,.drawer,.sp-chat-window"));
      targets.forEach((el, index) => {
        if (el.dataset.pdsMotion === "done") return;
        el.dataset.pdsMotion = "done";
        gsap.fromTo(el, { y: 24, autoAlpha: 0.72 }, {
          y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>(".lux-feature,.ex-related-card,.redesign-event-card,.dtour-card").forEach(card => {
        gsap.fromTo(card, { y: 18, autoAlpha: 0.7 }, {
          y: 0, autoAlpha: 1, duration: 0.65, ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 94%", once: true }
        });
      });
      ScrollTrigger.refresh();
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
      document.documentElement.classList.remove("pds-motion-ready");
    };
  }, [pathname]);

  return null;
}
