"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { GSAP_EASE, GSAP_MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { IconArrowRight, IconCheck } from "./Icon";
import { PriceBadge } from "./PriceBadge";

export type CardVariant = "default" | "compact" | "horizontal" | "featured";

export interface UnifiedCardProps {
  variant?: CardVariant;
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  category?: string;
  description?: string;
  priceFromAED?: number;
  priceBasis?: string;
  meta?: string;
  ctaLabel?: string;
  highlights?: string[];
  priority?: boolean;
  onClick?: () => void;
  id?: string;
  className?: string;
}

/**
 * Single Unified Card System across the entire website.
 * Allowed variants: "default" | "compact" | "horizontal" | "featured".
 * Shares identical radius, border, shadow, Jost typography, focus states,
 * and pointer-only GSAP hover physics (lift, image zoom, arrow slide).
 */
export function UnifiedCard({
  variant = "default",
  href,
  image,
  imageAlt,
  title,
  category,
  description,
  priceFromAED,
  priceBasis,
  meta,
  ctaLabel = "Explore",
  highlights,
  priority = false,
  onClick,
  id,
  className = "",
}: UnifiedCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.pointerMotion, () => {
        const liftY = variant === "compact" ? -2 : -4;
        const zoomScale = variant === "compact" ? 1.04 : 1.05;

        const onEnter = () => {
          gsap.to(card, {
            y: liftY,
            duration: 0.38,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          if (imgWrapRef.current) {
            gsap.to(imgWrapRef.current, {
              scale: zoomScale,
              duration: 0.65,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowRef.current) {
            gsap.to(arrowRef.current, {
              x: 5,
              duration: 0.32,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
        };

        const onLeave = () => {
          gsap.to(card, {
            y: 0,
            duration: 0.42,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          if (imgWrapRef.current) {
            gsap.to(imgWrapRef.current, {
              scale: 1,
              duration: 0.6,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowRef.current) {
            gsap.to(arrowRef.current, {
              x: 0,
              duration: 0.32,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
        };

        card.addEventListener("pointerenter", onEnter);
        card.addEventListener("pointerleave", onLeave);
        return () => {
          card.removeEventListener("pointerenter", onEnter);
          card.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: cardRef, dependencies: [variant] }
  );

  const sharedBase =
    "group block overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-[var(--shadow-soft)] transition-colors duration-300 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]";

  /* 1. COMPACT VARIANT — Mobile 2nd-level drawer & menu thumbnail cards */
  if (variant === "compact") {
    return (
      <Link
        ref={cardRef}
        id={id}
        href={href}
        onClick={onClick}
        data-stagger-item
        className={`${sharedBase} flex h-full flex-col ${className}`.trim()}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-night-800">
          <div ref={imgWrapRef} className="relative h-full w-full will-change-transform">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 46vw, 240px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-3">
          <span className="font-display text-[0.9375rem] font-medium leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)] line-clamp-2">
            {title}
          </span>
          {priceFromAED !== undefined ? (
            <span className="mt-1.5 text-[0.75rem] font-semibold tracking-wide text-[var(--accent)]">
              From AED {priceFromAED}
            </span>
          ) : description ? (
            <span className="mt-1 text-[0.75rem] leading-snug text-[var(--text-muted)] line-clamp-2">
              {description}
            </span>
          ) : null}
        </div>
      </Link>
    );
  }

  /* 2. FEATURED VARIANT — Large editorial spotlight card (12-col split) */
  if (variant === "featured") {
    return (
      <Link
        ref={cardRef}
        id={id}
        href={href}
        onClick={onClick}
        data-stagger-item
        className={`${sharedBase} grid lg:grid-cols-12 ${className}`.trim()}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-night-800 lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
          <div ref={imgWrapRef} className="relative h-full w-full will-change-transform">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          {priceFromAED !== undefined && (
            <div className="absolute left-4 top-4">
              <PriceBadge
                priceAED={priceFromAED}
                basis={priceBasis}
                variant="dark"
              />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
          {category && (
            <p className="type-eyebrow text-[var(--accent)]">{category}</p>
          )}
          <h3 className="mt-3 font-display text-[1.75rem] font-medium leading-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-[2.125rem]">
            {title}
          </h3>
          {description && (
            <p className="type-body mt-4 text-[var(--text-muted)] line-clamp-3">
              {description}
            </p>
          )}
          {meta && (
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {meta}
            </p>
          )}
          <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            <span>{ctaLabel}</span>
            <span ref={arrowRef} className="inline-flex">
              <IconArrowRight size={15} />
            </span>
          </span>
        </div>
      </Link>
    );
  }

  /* 3. HORIZONTAL VARIANT — Structured list / ticket / package cards */
  if (variant === "horizontal") {
    return (
      <Link
        ref={cardRef}
        id={id}
        href={href}
        onClick={onClick}
        data-stagger-item
        className={`${sharedBase} grid scroll-mt-28 md:grid-cols-12 ${className}`.trim()}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-night-800 md:col-span-5 md:aspect-auto md:min-h-[250px]">
          <div ref={imgWrapRef} className="relative h-full w-full will-change-transform">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          {priceFromAED !== undefined && (
            <div className="absolute left-3.5 top-3.5">
              <PriceBadge
                priceAED={priceFromAED}
                basis={priceBasis}
                variant="dark"
              />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-7">
          <div>
            {category && (
              <p className="type-eyebrow mb-2 text-[var(--accent)]">
                {category}
              </p>
            )}
            <h3 className="font-display text-[1.45rem] font-medium leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
              {title}
            </h3>
            {description && (
              <p className="type-body mt-2.5 text-[0.9375rem] text-[var(--text-muted)] line-clamp-3">
                {description}
              </p>
            )}
            {highlights && highlights.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4 text-sm text-[var(--text)]">
                {highlights.slice(0, 3).map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <IconCheck
                      size={14}
                      className="mt-1 shrink-0 text-[var(--accent)]"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 pt-2">
            {meta ? (
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {meta}
              </span>
            ) : (
              <span />
            )}
            <span className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              <span>{ctaLabel}</span>
              <span ref={arrowRef} className="inline-flex">
                <IconArrowRight size={15} />
              </span>
            </span>
          </div>
        </div>
      </Link>
    );
  }

  /* 4. DEFAULT VARIANT — Standard vertical card across all grids */
  return (
    <Link
      ref={cardRef}
      id={id}
      href={href}
      onClick={onClick}
      data-stagger-item
      className={`${sharedBase} flex h-full scroll-mt-28 flex-col ${className}`.trim()}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-night-800">
        <div ref={imgWrapRef} className="relative h-full w-full will-change-transform">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
        {priceFromAED !== undefined && (
          <div className="absolute left-3.5 top-3.5">
            <PriceBadge
              priceAED={priceFromAED}
              basis={priceBasis}
              variant="dark"
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {category && (
          <p className="type-eyebrow mb-2 text-[var(--accent)]">{category}</p>
        )}
        <h3 className="font-display text-[1.35rem] font-medium leading-snug text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          {title}
        </h3>
        {description && (
          <p className="type-body mt-2.5 flex-1 text-[0.9375rem] text-[var(--text-muted)] line-clamp-3">
            {description}
          </p>
        )}
        {meta && (
          <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
            {meta}
          </p>
        )}
        <div className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          <span>{ctaLabel}</span>
          <span ref={arrowRef} className="inline-flex">
            <IconArrowRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
