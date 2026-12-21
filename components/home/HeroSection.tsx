"use client";

import { useState } from "react";
import Image from "next/image";
import { HOME_HERO_SLIDES, HOME_TRUST_STRIP } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = HOME_HERO_SLIDES[activeIndex];

  return (
    <section
      data-surface="night"
      aria-label="Signature desert experiences"
      className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden bg-night-950 text-ivory lg:min-h-[86vh]"
    >
      {/* Background visual layers — LCP slide 0 is priority eager */}
      <div className="absolute inset-0">
        {HOME_HERO_SLIDES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-[var(--ease-editorial)] ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center ${
                  isActive ? "animate-ken-burns" : ""
                }`}
              />
            </div>
          );
        })}
        {/* Multi-stop editorial scrim for guaranteed WCAG AA+ legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/90 via-night-950/60 to-night-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-transparent to-night-950/35" />
      </div>

      {/* Foreground editorial content */}
      <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center pb-10 pt-16 sm:pt-20 lg:pb-14 lg:pt-24">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-gold-300">{slide.eyebrow}</p>

          <h1 className="type-display mt-4 text-ivory text-balance">
            {slide.title}
          </h1>

          <p className="type-body-lg mt-5 max-w-[54ch] text-ivory/85">
            {slide.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href={slide.ctaHref} variant="gold" size="lg">
              <span>{slide.ctaLabel}</span>
              <IconArrowRight size={16} />
            </Button>
            <Button
              href={buildWhatsAppUrl(slide.whatsappText)}
              variant="whatsapp"
              size="lg"
            >
              <IconWhatsApp size={17} />
              <span>Plan on WhatsApp</span>
            </Button>
          </div>
        </div>

        {/* User-controlled scene switcher (no auto-carousel fighting the reader) */}
        <div
          role="tablist"
          aria-label="Choose a signature desert setting"
          className="mt-12 flex flex-wrap gap-2 border-t border-ivory/15 pt-6 sm:gap-6 lg:mt-16"
        >
          {HOME_HERO_SLIDES.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`group relative pb-2 text-left transition-colors cursor-pointer ${
                  selected
                    ? "text-ivory"
                    : "text-ivory/60 hover:text-ivory/90"
                }`}
              >
                <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.16em]">
                  {item.label}
                </span>
                <span
                  className={`mt-2 block h-[2px] w-full transition-all duration-300 ${
                    selected
                      ? "bg-gold-300"
                      : "bg-ivory/15 group-hover:bg-ivory/40"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Verifiable trust strip anchored at the hero base */}
      <div className="relative z-10 border-t border-ivory/12 bg-night-950/75 backdrop-blur-md">
        <div className="container-editorial grid grid-cols-2 gap-x-6 gap-y-4 py-5 lg:grid-cols-4">
          {HOME_TRUST_STRIP.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-300">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-mist">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
