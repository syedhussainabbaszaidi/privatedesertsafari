"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { HOME_HERO_SLIDES, QUICK_ENQUIRY_OPTIONS } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { IconArrowRight, IconChevronDown } from "@/components/ui/Icon";

const AUTOPLAY_SECONDS = 6.5;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Quick-enquiry bar state
  const [experience, setExperience] = useState<string>(QUICK_ENQUIRY_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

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

  // GSAP slide transition (cross-fade + slow scale, staggered text reveal)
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
              duration: 1.5,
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
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: GSAP_DURATION.base,
              stagger: 0.08,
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

  // Autoplay with GSAP progress bar (pauses on hover/focus, disabled for reduced-motion)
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
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "SELECT") return;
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
    if (Math.abs(delta) > 50) {
      if (delta < 0) goNext();
      else goPrev();
    }
  }

  function handleQuickEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parts = [
      `Hello Private Desert Safari, I would like a tailored proposal for: ${experience}.`,
      date ? `Preferred Date: ${date}.` : null,
      guests ? `Guests: ${guests}.` : null,
    ].filter(Boolean);
    window.open(buildWhatsAppUrl(parts.join(" ")), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      ref={sectionRef}
      data-surface="night"
      aria-roledescription="carousel"
      aria-label="Signature Dubai desert experiences"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative flex flex-col justify-between overflow-hidden bg-night-950 text-ivory lg:min-h-[100svh] lg:pt-[110px]"
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {activeIndex + 1} of {slideCount}: {slide.title}
      </p>

      {/* Visual Hero Stage — Clean unobstructed mobile showcase + full-bleed desktop */}
      <div className="relative flex min-h-[70svh] flex-col justify-end pt-[74px] lg:static lg:min-h-0 lg:flex-1 lg:justify-center lg:pt-0">
        {/* Background images — LCP slide 0 is priority preloaded */}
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
                    loading="eager"
                    decoding="async"
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            );
          })}
          {/* Soft bottom-only scrim on mobile so top 65% of HD desert photo stays bright and crisp */}
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-night-950/25 to-night-950/35 lg:bg-night-950/30" />
          <div className="hidden absolute inset-0 bg-gradient-to-t from-night-950/75 via-transparent to-night-950/35 lg:block" />
        </div>

        {/* Main Above-the-Fold Hero Copy & Compact CTAs */}
        <div className="container-editorial relative z-10 pb-6 pt-12 sm:pb-8 lg:py-12">
          <div className="max-w-2xl">
            <p
              data-hero-copy
              className="inline-flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-gold-300 sm:text-xs"
            >
              <span className="h-[1px] w-5 bg-gold-300" aria-hidden="true" />
              <span>{slide.eyebrow}</span>
            </p>

            <h1
              data-hero-copy
              className="mt-2.5 font-display text-[1.9rem] font-normal leading-[1.12] tracking-[-0.02em] text-ivory text-balance sm:text-[2.6rem] lg:type-display lg:mt-3.5"
            >
              {slide.title}
            </h1>

            <p
              data-hero-copy
              className="mt-3 max-w-[48ch] text-[0.9rem] font-light leading-relaxed text-ivory/85 sm:text-base lg:type-body-lg lg:mt-4"
            >
              {slide.description}
            </p>

            <div
              data-hero-copy
              className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6"
            >
              <Button
                href={buildWhatsAppUrl(slide.whatsappText)}
                variant="whatsapp"
                size="md"
              >
                <span>Plan on WhatsApp</span>
              </Button>
              <Button
                href={slide.ctaHref}
                variant="gold"
                size="md"
              >
                <span>{slide.ctaLabel}</span>
                <IconArrowRight size={14} />
              </Button>
            </div>
          </div>

          {/* Slide Progress Indicators + Arrows (visible on mobile & desktop) */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-ivory/15 pt-4 sm:mt-8 lg:mt-10 lg:border-t-0 lg:pt-0">
            <div
              role="tablist"
              aria-label="Choose a signature desert setting"
              className="flex items-center gap-4 sm:gap-6"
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
                    className={`group flex flex-col justify-center py-1 text-left transition-colors cursor-pointer ${
                      selected ? "text-ivory" : "text-ivory/55 hover:text-ivory/90"
                    }`}
                  >
                    <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] sm:text-xs">
                      {item.label}
                    </span>
                    <span className="relative mt-1.5 block h-[2px] w-12 overflow-hidden rounded-none bg-ivory/20 sm:w-20">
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

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220] cursor-pointer sm:h-10 sm:w-10"
              >
                <IconArrowRight size={13} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220] cursor-pointer sm:h-10 sm:w-10"
              >
                <IconArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Quick-Enquiry Bar — Clean solid architectural strip below image on mobile, anchored bottom on desktop */}
      <div className="relative z-10 border-t-2 border-[#C9A15B]/45 bg-[#0B1220] lg:border-t lg:border-ivory/12 lg:bg-night-950/85 lg:backdrop-blur-md">
        <div className="container-editorial py-4 sm:py-5">
          <form
            onSubmit={handleQuickEnquiry}
            aria-label="Quick desert proposal enquiry"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-4">
              <label
                htmlFor="hero-experience"
                className="mb-1 block text-[0.625rem] font-medium uppercase tracking-[0.18em] text-gold-300"
              >
                Experience
              </label>
              <select
                id="hero-experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="h-9 w-full rounded-none border border-ivory/20 bg-night-900 px-3 text-xs text-ivory focus:border-[#C9A15B] focus:outline-none sm:h-10 sm:text-sm"
              >
                {QUICK_ENQUIRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-night-900 text-ivory">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:col-span-5">
              <div>
                <label
                  htmlFor="hero-date"
                  className="mb-1 block text-[0.625rem] font-medium uppercase tracking-[0.18em] text-gold-300"
                >
                  Date
                </label>
                <input
                  id="hero-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-9 w-full rounded-none border border-ivory/20 bg-night-900 px-2.5 text-xs text-ivory focus:border-[#C9A15B] focus:outline-none sm:h-10 sm:px-3 sm:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="hero-guests"
                  className="mb-1 block text-[0.625rem] font-medium uppercase tracking-[0.18em] text-gold-300"
                >
                  Guests
                </label>
                <input
                  id="hero-guests"
                  type="number"
                  min={1}
                  max={500}
                  required
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="h-9 w-full rounded-none border border-ivory/20 bg-night-900 px-2.5 text-xs text-ivory focus:border-[#C9A15B] focus:outline-none sm:h-10 sm:px-3 sm:text-sm"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-none border border-[#C9A15B] bg-[#C9A15B] px-4 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#0B1220] transition-colors hover:bg-[#E6C98A] hover:border-[#E6C98A] sm:h-10 sm:text-xs"
              >
                <span>Get My Proposal</span>
              </button>
            </div>
          </form>

          {/* Subtle scroll cue */}
          <div className="mt-3 hidden justify-center lg:flex">
            <a
              href="#celebrating"
              aria-label="Scroll to experience categories"
              className="inline-flex items-center gap-1.5 text-[0.6875rem] uppercase tracking-[0.2em] text-mist transition-colors hover:text-gold-300"
            >
              <span>Scroll to explore</span>
              <IconChevronDown size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
