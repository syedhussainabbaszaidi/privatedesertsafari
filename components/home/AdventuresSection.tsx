"use client";

import { useRef, useState } from "react";
import { HOME_ADVENTURES_CAROUSEL } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function AdventuresSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(20);

  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    setProgress(Math.max(15, Math.min(100, Math.round((el.scrollLeft / max) * 100))));
  }

  function scrollByCard(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.78);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      data-surface="night"
      aria-labelledby="adventures-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow="Safaris, Buggies, Cruises & Tours"
            title="Explore More Across Dubai & the UAE"
            lead="Transparent starting rates in AED. Your written quote confirms pickup options and exact inclusions before payment."
            headingId="adventures-heading"
            action={
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Scroll adventures left"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
                >
                  <IconArrowRight size={15} className="rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Scroll adventures right"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
                >
                  <IconArrowRight size={15} />
                </button>
              </div>
            }
          />
        </Reveal>

        {/* Swipeable horizontal carousel with peeking next card */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
        >
          {HOME_ADVENTURES_CAROUSEL.map((card) => (
            <div
              key={card.id}
              className="w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31.5%]"
            >
              <Card
                variant="default"
                tone="dark"
                category={card.category}
                title={card.title}
                description={card.description}
                href={card.href}
                image={{ src: card.image, alt: card.imageAlt }}
                priceAED={card.priceFromAED}
                ctaLabel="Explore"
              />
            </div>
          ))}
        </div>

        {/* Scroll progress bar */}
        <div
          aria-hidden="true"
          className="mt-1 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-ivory/15"
        >
          <div
            className="h-full bg-[#E6C98A] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <Reveal delay={0.08} className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            href="/desert-adventures-dubai/"
            variant="gold"
            size="md"
            className="min-h-[44px]"
          >
            <span>All Desert Adventures</span>
            <IconArrowRight size={15} />
          </Button>
          <Button
            href="/uae-tours-cruises/"
            variant="secondary"
            size="md"
            className="min-h-[44px]"
          >
            <span>City Tours &amp; Cruises</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
