"use client";

import { useRef } from "react";
import { HOME_PROCESS } from "@/data/home";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const lines = list.querySelectorAll<HTMLElement>("[data-step-line]");
        const items = list.querySelectorAll<HTMLElement>("[data-step-item]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: list,
            start: "top 84%",
            once: true,
          },
        });

        tl.from(lines, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: GSAP_DURATION.base,
          stagger: 0.1,
          ease: GSAP_EASE.expo,
          clearProps: "transform",
        }).from(
          items,
          {
            opacity: 0,
            y: 18,
            duration: GSAP_DURATION.base,
            stagger: 0.1,
            ease: GSAP_EASE.editorial,
            clearProps: "transform,opacity",
          },
          "<0.08"
        );
      });
    },
    { scope: listRef }
  );

  return (
    <section
      data-surface="ivory"
      aria-labelledby="process-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_PROCESS.eyebrow}
            title={HOME_PROCESS.title}
            lead={HOME_PROCESS.lead}
            headingId="process-heading"
            action={
              <Button href={HOME_PROCESS.ctaHref} variant="primary" size="md">
                <span>{HOME_PROCESS.ctaLabel}</span>
                <IconArrowRight size={15} />
              </Button>
            }
          />
        </Reveal>

        <ol
          ref={listRef}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HOME_PROCESS.steps.map((item) => (
            <li key={item.title} className="flex h-full flex-col pt-6 relative">
              <span
                data-step-line
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[1.5px] bg-[var(--accent)]/60"
              />
              <div data-step-item className="flex flex-1 flex-col">
                <span className="type-eyebrow text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-[1.4rem] font-medium leading-snug text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="type-body mt-3 text-[0.9375rem] text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
