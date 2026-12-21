"use client";

import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HOME_GALLERY } from "@/data/home";
import { GSAP_DURATION, GSAP_EASE, GSAP_MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconClose } from "@/components/ui/Icon";

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const items = HOME_GALLERY.items;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  // Body scroll lock + hide mobile StickyCTA while lightbox is open
  useEffect(() => {
    const isOpen = lightboxIndex !== null;
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      document.body.dataset.pdsLightboxOpen = "true";
      window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    } else {
      delete document.body.dataset.pdsLightboxOpen;
    }
    window.dispatchEvent(new Event("pds:overlay-change"));

    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.pdsLightboxOpen;
      window.dispatchEvent(new Event("pds:overlay-change"));
    };
  }, [lightboxIndex]);

  // Keyboard controls inside lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  // GSAP Lightbox entrance
  useGSAP(
    () => {
      if (lightboxIndex === null || !dialogRef.current) return;
      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        gsap.fromTo(
          dialogRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: GSAP_EASE.smooth }
        );
        const frame = dialogRef.current?.querySelector("[data-lb-frame]");
        if (frame) {
          gsap.fromTo(
            frame,
            { scale: 0.96, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: GSAP_DURATION.fast,
              ease: GSAP_EASE.editorial,
              clearProps: "transform,opacity",
            }
          );
        }
      });
    },
    { scope: dialogRef, dependencies: [lightboxIndex] }
  );

  function handleSwipeStart(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      dragStartX.current = e.clientX;
    }
  }

  function handleSwipeEnd(e: PointerEvent<HTMLDivElement>) {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) showNext();
      else showPrev();
    }
  }

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      data-surface="ivory"
      aria-labelledby="gallery-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_GALLERY.eyebrow}
            title={HOME_GALLERY.title}
            lead={HOME_GALLERY.lead}
            headingId="gallery-heading"
          />
        </Reveal>

        {/* Mobile swipeable gallery; editorial mixed grid on md+ */}
        <div className="mt-10 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-12 md:gap-4 md:overflow-visible md:pb-0">
          {items.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "md:col-span-7"
                : idx === 1
                  ? "md:col-span-5"
                  : idx === 2
                    ? "md:col-span-4"
                    : idx === 3
                      ? "md:col-span-4"
                      : idx === 4
                        ? "md:col-span-4"
                        : "md:col-span-12";
            const aspectClass =
              idx === 5
                ? "aspect-[4/3] md:aspect-[21/9]"
                : idx === 0
                  ? "aspect-[4/3] md:aspect-[16/10]"
                  : "aspect-[4/3]";

            return (
              <button
                key={item.caption}
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setLightboxIndex(idx);
                }}
                aria-label={`Open full view: ${item.caption}`}
                className={`group flex w-[78vw] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-none border border-[#0B1220]/15 bg-[#0B1220] text-left md:w-auto ${spanClass}`}
              >
                <div className={`relative w-full overflow-hidden bg-night-900 ${aspectClass}`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="eager"
                    decoding="async"
                    sizes="(max-width: 768px) 78vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-[#C9A15B]/25 bg-[#0B1220] px-4 py-3 text-ivory">
                  <span className="font-display text-sm font-medium tracking-wide sm:text-base">
                    {item.caption}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightweight GSAP Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery photo ${lightboxIndex + 1} of ${items.length}: ${activeItem.caption}`}
          onPointerDown={handleSwipeStart}
          onPointerUp={handleSwipeEnd}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-night-950/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="mb-4 flex w-full max-w-5xl items-center justify-between text-ivory">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              {lightboxIndex + 1} / {items.length} · {activeItem.caption}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
            >
              <IconClose size={20} />
            </button>
          </div>

          <div
            data-lb-frame
            className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-none bg-night-900"
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
            >
              <IconArrowRight size={16} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
            >
              <IconArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
