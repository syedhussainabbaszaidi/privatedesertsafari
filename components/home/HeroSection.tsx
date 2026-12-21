"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { HOME_HERO_SLIDES, HOME_TRUST_STRIP } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

const AUTOPLAY_SECONDS = 6.5;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const dragStartX = useRef<number | null>(null);
  const slideCount = HOME_HERO_SLIDES.length;
  const slide = HOME_HERO_SLIDES[activeIndex];

  const goTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex((nextIndex + slideCount) % slideCount);
    },
    [slideCount]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  // GSAP slide transition (cross-fade + subtle scale on image, staggered text reveal)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const activeImg = sectionRef.current?.querySelector<HTMLElement>(
          `[data-hero-img="${activeIndex}"]`
        );
        if (activeImg) {
          gsap.fromTo(
            activeImg,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.4,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            }
          );
        }

        const copyEls = sectionRef.current?.querySelectorAll<HTMLElement>(
          "[data-hero-copy]"
        );
        if (copyEls?.length) {
          gsap.fromTo(
            copyEls,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: GSAP_DURATION.base,
              stagger: 0.09,
              ease: GSAP_EASE.editorial,
              clearProps: "transform,opacity",
              overwrite: "auto",
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [activeIndex] }
  );

  // Subtle entrance for trust strip on initial load
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        gsap.from("[data-hero-trust]", {
          opacity: 0,
          y: 12,
          duration: GSAP_DURATION.base,
          stagger: 0.06,
          delay: 0.3,
          ease: GSAP_EASE.editorial,
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: sectionRef }
  );

  // Autoplay + GSAP progress bar (pauses on hover/focus, disabled for reduced-motion)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isPaused) {
      if (progressRef.current) gsap.killTweensOf(progressRef.current);
      return;
    }

    const bar = progressRef.current;
    let tween: gsap.core.Tween | undefined;
    if (bar) {
      tween = gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: AUTOPLAY_SECONDS,
          ease: "none",
          transformOrigin: "left center",
          onComplete: () => {
            setActiveIndex((prev) => (prev + 1) % slideCount);
          },
        }
      );
    }

    return () => {
      tween?.kill();
    };
  }, [activeIndex, isPaused, slideCount]);

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  }

  function handlePointerDown(e: PointerEvent<HTMLElement>) {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      dragStartX.current = e.clientX;
    }
  }

  function handlePointerUp(e: PointerEvent<HTMLElement>) {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  }

  return (
    <section
      ref={sectionRef}
      data-surface="night"
      aria-roledescription="carousel"
      aria-label="Signature desert experiences"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative flex min-h-[82vh] flex-col justify-between overflow-hidden bg-night-950 text-ivory lg:min-h-[86vh]"
    >
      {/* Screen-reader live announcement for slide changes */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {activeIndex + 1} of {slideCount}: {slide.title}
      </p>

      {/* Background visual layers — LCP slide 0 is priority preloaded */}
      <div className="absolute inset-0">
        {HOME_HERO_SLIDES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div
                data-hero-img={idx}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          );
        })}
        {/* Multi-stop editorial scrim for WCAG AA+ contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/92 via-night-950/62 to-night-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-transparent to-night-950/35" />
      </div>

      {/* Foreground editorial content */}
      <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center pb-10 pt-16 sm:pt-20 lg:pb-14 lg:pt-24">
        <div className="max-w-2xl">
          <p data-hero-copy className="type-eyebrow text-gold-300">
            {slide.eyebrow}
          </p>

          <h1
            data-hero-copy
            className="type-display mt-4 text-ivory text-balance"
          >
            {slide.title}
          </h1>

          <p
            data-hero-copy
            className="type-body-lg mt-5 max-w-[54ch] text-ivory/85"
          >
            {slide.description}
          </p>

          <div
            data-hero-copy
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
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

        {/* Slider controls: tabs with progress bar + prev/next arrows */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-ivory/15 pt-6 lg:mt-16">
          <div
            role="tablist"
            aria-label="Choose a signature desert setting"
            className="flex flex-wrap gap-4 sm:gap-7"
          >
            {HOME_HERO_SLIDES.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => goTo(idx)}
                  className={`group relative pb-2 text-left transition-colors cursor-pointer ${
                    selected
                      ? "text-ivory"
                      : "text-ivory/60 hover:text-ivory/90"
                  }`}
                >
                  <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.18em]">
                    {item.label}
                  </span>
                  <span className="relative mt-2 block h-[2px] w-full overflow-hidden bg-ivory/15">
                    {selected && (
                      <span
                        ref={progressRef}
                        className="absolute inset-0 bg-gold-300"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold-300 hover:text-gold-300 cursor-pointer"
            >
              <IconArrowRight size={15} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold-300 hover:text-gold-300 cursor-pointer"
            >
              <IconArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Verifiable trust strip anchored at the hero base */}
      <div className="relative z-10 border-t border-ivory/12 bg-night-950/75 backdrop-blur-md">
        <div className="container-editorial grid grid-cols-2 gap-x-6 gap-y-4 py-5 lg:grid-cols-4">
          {HOME_TRUST_STRIP.map((item) => (
            <div key={item.label} data-hero-trust>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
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
