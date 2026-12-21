"use client";

import { useRef } from "react";
import { HOME_PROCESS } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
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
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

/**
 * 4-step How It Works vertical animated timeline on mobile (ScrollTrigger
 * fills the vertical gold progress rail as you scroll), expanding into a
 * clean 4-column progression on desktop.
 */
export function ProcessSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      if (!wrap) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        if (railFillRef.current) {
          gsap.fromTo(
            railFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top 78%",
                end: "bottom 68%",
                scrub: true,
              },
            }
          );
        }

        const steps = wrap.querySelectorAll<HTMLElement>("[data-timeline-step]");
        if (steps.length) {
          gsap.from(steps, {
            opacity: 0,
            y: 20,
            duration: GSAP_DURATION.base,
            stagger: 0.1,
            ease: GSAP_EASE.editorial,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wrap,
              start: "top 84%",
              once: true,
            },
          });
        }
      });
    },
    { scope: wrapRef }
  );

  return (
    <section
      data-surface="sand"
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
          />
        </Reveal>

        <div ref={wrapRef} className="relative mt-12">
          {/* Vertical scroll-filled progress line (mobile & tablet) */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-3 w-[2px] bg-ink/15 lg:hidden"
          >
            <span
              ref={railFillRef}
              className="block h-full w-full bg-[var(--accent)]"
            />
          </span>

          <ol className="space-y-8 lg:grid lg:grid-cols-4 lg:gap-8 lg:space-y-0">
            {HOME_PROCESS.steps.map((item) => (
              <li
                key={item.title}
                data-timeline-step
                className="relative pl-12 lg:border-t lg:border-[var(--accent)]/50 lg:pl-0 lg:pt-6"
              >
                {/* Step dot on mobile rail */}
                <span
                  aria-hidden="true"
                  className="absolute left-[7px] top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[var(--accent)] bg-ivory lg:hidden"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>

                <span className="type-eyebrow text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="type-body mt-2.5 text-[0.9375rem] text-stone">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href={HOME_PROCESS.ctaHref}
            variant="primary"
            size="lg"
            className="min-h-[48px] w-full sm:w-auto"
          >
            <span>{HOME_PROCESS.ctaLabel}</span>
            <IconArrowRight size={16} />
          </Button>
          <Button
            href={buildWhatsAppUrl(
              "Hello Private Desert Safari, I would like to start planning my Dubai desert experience."
            )}
            variant="whatsapp"
            size="lg"
            className="min-h-[48px] w-full sm:w-auto"
          >
            <IconWhatsApp size={17} />
            <span>Plan on WhatsApp</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
