"use client";

import { useRef, useState } from "react";
import { HOME_SIGNATURE_EXPERIENCES } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export function SignatureExperiencesSection() {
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
    const step = Math.round(el.clientWidth * 0.82);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      id="signature-experiences"
      data-surface="sand"
      aria-labelledby="signature-experiences-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow="Signature Collection"
            title="Curated Dubai Desert Experiences"
            lead="Swipe through our most requested private dining, camp, and safari settings. Every booking starts with a clear written quotation."
            headingId="signature-experiences-heading"
            action={
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Scroll signature experiences left"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-[var(--border-strong)] text-ink transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
                >
                  <IconArrowRight size={15} className="rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Scroll signature experiences right"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-[var(--border-strong)] text-ink transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
                >
                  <IconArrowRight size={15} />
                </button>
              </div>
            }
          />
        </Reveal>

        {/* Swipeable snap carousel with peeking next card */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
        >
          {HOME_SIGNATURE_EXPERIENCES.map((item) => (
            <div
              key={item.id}
              className="w-[84vw] shrink-0 snap-start sm:w-[74vw] lg:w-[68%]"
            >
              <Card
                variant="featured"
                tone="dark"
                href={item.href}
                image={{ src: item.image, alt: item.imageAlt }}
                category={item.category}
                title={item.title}
                description={item.description}
                priceAED={item.priceFromAED}
                meta={item.meta}
                ctaLabel="Enquire"
              />
            </div>
          ))}
        </div>

        {/* Scroll progress bar */}
        <div
          aria-hidden="true"
          className="mt-1 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-ink/15"
        >
          <div
            className="h-full bg-[#C9A15B] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <Reveal
          delay={0.08}
          className="mt-6 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone">
            Swipe to browse all {HOME_SIGNATURE_EXPERIENCES.length} signature
            experiences
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              href={buildWhatsAppUrl(
                "Hello Private Desert Safari, I would like to enquire about your Signature Desert Experiences in Dubai."
              )}
              variant="whatsapp"
              size="md"
              className="min-h-[44px]"
            >
              <IconWhatsApp size={16} />
              <span>Enquire on WhatsApp</span>
            </Button>
            <Button
              href="/luxury-desert-dining-dubai/"
              variant="secondary"
              size="md"
              className="min-h-[44px]"
            >
              <span>All Dining Options</span>
              <IconArrowRight size={15} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
