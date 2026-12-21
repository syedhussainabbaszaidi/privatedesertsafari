"use client";

import { useEffect, useRef, useState } from "react";
import { HOME_CATEGORIES } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function CategorySelectorSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function scrollByCard(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.78);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section
      id="celebrating"
      data-surface="ivory"
      aria-labelledby="celebrating-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Start Here"
              title="What Are You Celebrating?"
              lead="Swipe to explore our Dubai desert settings — from intimate candlelit tables for two to open-dune adventures."
              headingId="celebrating-heading"
            />
            <div className="flex items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous celebration category"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-[var(--border-strong)] text-[var(--text)] transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
              >
                <IconArrowRight size={14} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next celebration category"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none border border-[var(--border-strong)] text-[var(--text)] transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
              >
                <IconArrowRight size={14} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Swipeable horizontal slider across mobile, tablet, and desktop */}
        <div
          ref={trackRef}
          aria-label="Celebration categories slider"
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
        >
          {HOME_CATEGORIES.map((tile) => (
            <div
              key={tile.id}
              className="w-[74vw] shrink-0 snap-start sm:w-[44vw] md:w-[31vw] lg:w-[24%]"
            >
              <Card
                variant="compact"
                tone="light"
                href={tile.href}
                image={{ src: tile.image, alt: tile.imageAlt }}
                title={tile.label}
                description={tile.tagline}
                priceAED={tile.priceFromAED}
              />
            </div>
          ))}
        </div>

        {/* Slider progress track */}
        <div className="mt-2 flex items-center gap-3">
          <div className="h-[2px] flex-1 bg-[var(--border)]">
            <div
              className="h-full bg-[#C9A15B] transition-all duration-150"
              style={{ width: `${Math.max(18, Math.round(progress * 100))}%` }}
            />
          </div>
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Swipe · {HOME_CATEGORIES.length} Categories
          </span>
        </div>

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center"
        >
          <p className="type-body text-sm text-[var(--text-muted)]">
            Not sure which desert setting fits your date or group size? Ask our
            Dubai team for a quick recommendation.
          </p>
          <Button
            href={buildWhatsAppUrl(
              "Hello Private Desert Safari, could you recommend the best desert experience for my occasion in Dubai?"
            )}
            variant="whatsapp"
            size="sm"
          >
            <span>Ask on WhatsApp</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
