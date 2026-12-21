"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconCheck } from "@/components/ui/Icon";
import { type LuxuryCardVariant, useCardHover } from "./useCardMotion";

export interface CardImage {
  src: string;
  alt: string;
  focalPoint?: string; // e.g. "center 35%"
}

export interface CardProps {
  variant?: LuxuryCardVariant;
  tone?: "dark" | "light";
  href: string;
  image: CardImage;
  eyebrow?: string;
  category?: string;
  title: string;
  description?: string;
  priceAED?: number;
  priceBasis?: string;
  badge?: string;
  meta?: string;
  date?: string;
  readTime?: string;
  highlights?: string[];
  ctaLabel?: string;
  priority?: boolean;
  onClick?: () => void;
  id?: string;
  className?: string;
}

/**
 * Single Unified "Cinematic Luxury Card" System across the entire website.
 *
 * Variants:
 * 1. `default`    — Image-first 4:5 portrait card with glass category pill,
 *                   bottom gradient, expanding gold hairline, price, and 44px circular arrow.
 * 2. `featured`   — Tall/wide cinematic hero card with larger title and full Enquire button.
 * 3. `compact`    — Lightweight menu/drawer/category tile card (image-first, 1-line title, tiny arrow).
 * 4. `horizontal` — Image-left / refined panel-right list card (Tickets, lists).
 * 5. `editorial`  — Blog/Journal card with image on top, date & read-time pill, and ivory/dark body below.
 *
 * Semantic `<article>` wrapping a single `<Link>` (no nested interactive conflicts).
 */
export function Card({
  variant = "default",
  tone = "dark",
  href,
  image,
  eyebrow,
  category,
  title,
  description,
  priceAED,
  priceBasis,
  badge,
  meta,
  date,
  readTime,
  highlights,
  ctaLabel,
  priority = false,
  onClick,
  id,
  className = "",
}: CardProps) {
  const cardRef = useRef<HTMLElement>(null);
  useCardHover(cardRef, variant);

  const isExternal = /^(https?:|mailto:|tel:)/i.test(href);
  const objectPosition = image.focalPoint || "center center";

  const LinkWrapper = ({
    children,
    linkClass,
  }: {
    children: React.ReactNode;
    linkClass: string;
  }) =>
    isExternal ? (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={linkClass}
      >
        {children}
      </a>
    ) : (
      <Link href={href} onClick={onClick} className={linkClass}>
        {children}
      </Link>
    );

  /* ========================================================================
     VARIANT 1: COMPACT (MegaMenu, Mobile 2nd Drawer, Category Tiles)
     ======================================================================== */
  if (variant === "compact") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group h-full overflow-hidden border border-white/10 bg-[#0B1220] will-change-transform ${className}`.trim()}
      >
        <span data-card-border className="luxury-card-border" aria-hidden="true" />
        <LinkWrapper linkClass="relative flex aspect-[4/4.3] h-full w-full flex-col justify-end overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C98A]">
          <div
            data-card-img
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 46vw, 240px"
              style={{ objectPosition }}
              className="object-cover"
            />
          </div>
          <div
            data-card-scrim
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-90 bg-[linear-gradient(180deg,rgba(11,18,32,0.18)_0%,rgba(11,18,32,0.22)_42%,rgba(11,18,32,0.92)_100%)]"
          />
          <div className="luxury-card-grain" aria-hidden="true" />

          {priceAED !== undefined && (
            <span className="absolute right-2.5 top-2.5 z-20 rounded-full border border-white/15 bg-[#0B1220]/65 px-2.5 py-0.5 text-[0.6875rem] font-medium text-[#E6C98A] backdrop-blur-md">
              From AED {priceAED}
            </span>
          )}

          <div className="relative z-20 p-3.5 sm:p-4">
            <span
              data-card-line
              aria-hidden="true"
              className="mb-2 block h-[1px] w-7 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
            />
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <h3
                  data-card-title
                  className="truncate font-display text-[0.96875rem] font-medium leading-tight text-[#FAF6EE] sm:text-[1.0625rem]"
                >
                  {title}
                </h3>
                {description && (
                  <p
                    data-card-desc
                    className="mt-0.5 truncate text-[0.75rem] font-light text-[#FAF6EE]/75"
                  >
                    {description}
                  </p>
                )}
              </div>
              <span
                data-card-arrow
                aria-hidden="true"
                className="mb-0.5 inline-flex shrink-0 text-[#E6C98A]"
              >
                <IconArrowRight size={14} />
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* ========================================================================
     VARIANT 2: EDITORIAL / BLOG (Image on top + date/read-time + clean panel)
     ======================================================================== */
  if (variant === "editorial") {
    const isLight = tone === "light";
    const panelBg = isLight
      ? "bg-[#FAF6EE] text-[#1C1915] border-[#1C1915]/10"
      : "bg-[#121826] text-[#FAF6EE] border-white/10";
    const mutedText = isLight ? "text-[#5C5247]" : "text-[#FAF6EE]/75";

    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group flex h-full flex-col overflow-hidden border will-change-transform ${panelBg} ${className}`.trim()}
      >
        <span data-card-border className="luxury-card-border" aria-hidden="true" />
        <LinkWrapper linkClass="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/55 via-transparent to-[#0B1220]/30"
            />
            {category && (
              <span className="absolute left-4 top-4 z-20 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#E6C98A] backdrop-blur-md">
                {category}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col p-5 md:p-6">
            {(date || readTime) && (
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-[#8A6424]">
                {[date, readTime].filter(Boolean).join(" · ")}
              </p>
            )}
            <span
              data-card-line
              aria-hidden="true"
              className="mt-2.5 block h-[1px] w-10 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
            />
            <h3
              data-card-title
              className="mt-2 font-display text-[1.35rem] font-medium leading-[1.2] tracking-[-0.015em]"
            >
              {title}
            </h3>
            {description && (
              <p
                data-card-desc
                className={`mt-2.5 flex-1 text-[0.9375rem] font-light leading-relaxed line-clamp-3 ${mutedText}`}
              >
                {description}
              </p>
            )}
            <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-4">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6424]">
                {ctaLabel || "Read Guide"}
              </span>
              <span
                data-card-arrow-btn
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A15B]/60 text-[#8A6424] transition-colors duration-300 group-hover:bg-[#C9A15B] group-hover:text-[#0B1220]"
              >
                <span data-card-arrow className="inline-flex">
                  <IconArrowRight size={15} />
                </span>
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* ========================================================================
     VARIANT 3: HORIZONTAL (Tickets, Long Lists)
     ======================================================================== */
  if (variant === "horizontal") {
    const isLight = tone === "light";
    const panelBg = isLight
      ? "bg-[#FAF6EE] text-[#1C1915] border-[#1C1915]/10"
      : "bg-[#121826] text-[#FAF6EE] border-white/10";
    const mutedText = isLight ? "text-[#5C5247]" : "text-[#FAF6EE]/75";

    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group scroll-mt-28 overflow-hidden border will-change-transform ${panelBg} ${className}`.trim()}
      >
        <span data-card-border className="luxury-card-border" aria-hidden="true" />
        <LinkWrapper linkClass="grid md:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1220] md:col-span-5 md:aspect-auto md:min-h-[280px]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, 42vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/55 via-transparent to-[#0B1220]/25"
            />
            {category && (
              <span className="absolute left-4 top-4 z-20 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#E6C98A] backdrop-blur-md">
                {category}
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7 md:p-7">
            <div>
              <span
                data-card-line
                aria-hidden="true"
                className="mb-2.5 block h-[1px] w-10 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
              />
              <h3
                data-card-title
                className="font-display text-[1.4rem] font-medium leading-[1.15] sm:text-[1.6rem]"
              >
                {title}
              </h3>
              {description && (
                <p
                  data-card-desc
                  className={`mt-2.5 text-[0.9375rem] font-light leading-relaxed line-clamp-3 ${mutedText}`}
                >
                  {description}
                </p>
              )}
              {highlights && highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-current/10 pt-4 text-sm">
                  {highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <IconCheck
                        size={14}
                        className="mt-1 shrink-0 text-[#C9A15B]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 flex items-end justify-between gap-4 border-t border-current/10 pt-4">
              <div>
                {priceAED !== undefined ? (
                  <p className="flex items-baseline gap-1.5" title={priceBasis}>
                    <span className="text-[0.75rem] uppercase tracking-[0.14em] opacity-70">
                      From
                    </span>
                    <strong className="font-display text-[1.5rem] font-medium tracking-tight">
                      AED {priceAED}
                    </strong>
                  </p>
                ) : meta ? (
                  <p className={`text-xs font-medium ${mutedText}`}>{meta}</p>
                ) : null}
              </div>

              <span
                data-card-arrow-btn
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C9A15B]/70 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A15B] transition-colors duration-300 group-hover:bg-[#C9A15B] group-hover:text-[#0B1220]"
              >
                <span>{ctaLabel || "Enquire"}</span>
                <span data-card-arrow className="inline-flex">
                  <IconArrowRight size={14} />
                </span>
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* ========================================================================
     VARIANT 4: FEATURED (Large Hero Card — Home Signature Carousel / Spotlights)
     ======================================================================== */
  if (variant === "featured") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group h-full overflow-hidden border border-white/10 bg-[#0B1220] will-change-transform ${className}`.trim()}
      >
        <span data-card-border className="luxury-card-border" aria-hidden="true" />
        <LinkWrapper linkClass="relative flex aspect-[4/5] min-h-[440px] w-full flex-col justify-between overflow-hidden p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C98A] sm:aspect-[16/10] sm:min-h-[460px] md:p-7">
          <div data-card-img className="absolute inset-0 will-change-transform">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 86vw, 78vw"
              style={{ objectPosition }}
              className="object-cover"
            />
          </div>
          <div
            data-card-scrim
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-90 bg-[linear-gradient(180deg,rgba(11,18,32,0.42)_0%,rgba(11,18,32,0.18)_36%,rgba(11,18,32,0.94)_100%)]"
          />
          <div className="luxury-card-grain" aria-hidden="true" />

          {/* Top glass badges row */}
          <div className="relative z-20 flex items-start justify-between gap-3">
            {category ? (
              <span className="rounded-full border border-white/20 bg-white/12 px-3.5 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#E6C98A] backdrop-blur-md">
                {category}
              </span>
            ) : (
              <span />
            )}
            {badge && (
              <span className="rounded-full border border-[#E6C98A]/35 bg-[#0B1220]/65 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#E6C98A] backdrop-blur-md">
                {badge}
              </span>
            )}
          </div>

          {/* Bottom cinematic content block */}
          <div className="relative z-20 max-w-xl">
            {eyebrow && (
              <p className="mb-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#E6C98A]">
                {eyebrow}
              </p>
            )}
            <span
              data-card-line
              aria-hidden="true"
              className="mb-3 block h-[1px] w-10 origin-left scale-x-0 bg-[#E6C98A] opacity-0"
            />
            <h3
              data-card-title
              className="font-display text-[1.75rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#FAF6EE] md:text-[2rem]"
            >
              {title}
            </h3>
            {description && (
              <p
                data-card-desc
                className="mt-3 text-[0.9375rem] font-light leading-relaxed text-[#FAF6EE]/80 line-clamp-3"
              >
                {description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
              <div>
                {priceAED !== undefined ? (
                  <p
                    className="flex items-baseline gap-1.5 text-[#FAF6EE]"
                    title={priceBasis}
                  >
                    <span className="text-[0.75rem] uppercase tracking-[0.14em] text-[#E9D8B8]/80">
                      From
                    </span>
                    <strong className="font-display text-[1.625rem] font-medium tracking-tight text-[#FAF6EE]">
                      AED {priceAED}
                    </strong>
                  </p>
                ) : meta ? (
                  <p className="text-xs font-medium tracking-wide text-[#E9D8B8]/85">
                    {meta}
                  </p>
                ) : null}
              </div>

              <span
                data-card-arrow-btn
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6C98A]/70 bg-[#C9A15B]/15 px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C98A] backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#C9A15B] group-hover:text-[#0B1220]"
              >
                <span>{ctaLabel || "Enquire"}</span>
                <span data-card-arrow className="inline-flex">
                  <IconArrowRight size={15} />
                </span>
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* ========================================================================
     VARIANT 5: DEFAULT (Image-First 4:5 Portrait Cinematic Luxury Card)
     ======================================================================== */
  return (
    <article
      ref={cardRef}
      id={id}
      data-stagger-item
      data-tone={tone}
      className={`luxury-card group h-full scroll-mt-28 overflow-hidden border border-white/10 bg-[#0B1220] will-change-transform ${className}`.trim()}
    >
      <span data-card-border className="luxury-card-border" aria-hidden="true" />
      <LinkWrapper linkClass="relative flex aspect-[4/5] h-full w-full flex-col justify-between overflow-hidden p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C98A] md:p-6">
        <div data-card-img className="absolute inset-0 will-change-transform">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 84vw, (max-width: 1200px) 48vw, 33vw"
            style={{ objectPosition }}
            className="object-cover"
          />
        </div>
        {/* Bottom-up rich night gradient + subtle top vignette for badge legibility */}
        <div
          data-card-scrim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-90 bg-[linear-gradient(180deg,rgba(11,18,32,0.45)_0%,rgba(11,18,32,0.14)_34%,rgba(11,18,32,0.94)_100%)]"
        />
        <div className="luxury-card-grain" aria-hidden="true" />

        {/* Top row: Category glass pill + optional real badge */}
        <div className="relative z-20 flex items-start justify-between gap-2.5">
          {category ? (
            <span className="rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#E6C98A] backdrop-blur-md">
              {category}
            </span>
          ) : (
            <span />
          )}
          {badge && (
            <span className="rounded-full border border-[#E6C98A]/35 bg-[#0B1220]/65 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#E6C98A] backdrop-blur-md">
              {badge}
            </span>
          )}
        </div>

        {/* Bottom content block over gradient */}
        <div className="relative z-20">
          {eyebrow && (
            <p className="mb-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[#E6C98A]">
              {eyebrow}
            </p>
          )}
          {/* Expanding 1px gold hairline (0 -> 40px on hover/focus) */}
          <span
            data-card-line
            aria-hidden="true"
            className="mb-2.5 block h-[1px] w-10 origin-left scale-x-0 bg-[#E6C98A] opacity-0"
          />
          <h3
            data-card-title
            className="font-display text-[1.375rem] font-medium leading-[1.15] tracking-[-0.015em] text-[#FAF6EE] md:text-[1.55rem]"
          >
            {title}
          </h3>
          {description && (
            <p
              data-card-desc
              className="mt-2 text-[0.9rem] font-light leading-relaxed text-[#FAF6EE]/78 line-clamp-2"
            >
              {description}
            </p>
          )}

          {/* Bottom row: Price / Meta left + 44px circular gold arrow button right */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/15 pt-3.5">
            <div className="min-w-0">
              {priceAED !== undefined ? (
                <p
                  className="flex items-baseline gap-1.5 text-[#FAF6EE]"
                  title={priceBasis}
                >
                  <span className="text-[0.72rem] uppercase tracking-[0.14em] text-[#E9D8B8]/80">
                    From
                  </span>
                  <strong className="font-display text-[1.375rem] font-medium tracking-tight text-[#FAF6EE]">
                    AED {priceAED}
                  </strong>
                </p>
              ) : meta ? (
                <p className="truncate text-xs font-medium tracking-wide text-[#E9D8B8]/80">
                  {meta}
                </p>
              ) : (
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C98A]">
                  {ctaLabel || "Explore"}
                </span>
              )}
            </div>

            <span
              data-card-arrow-btn
              aria-hidden="true"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E6C98A]/65 bg-[#0B1220]/40 text-[#E6C98A] backdrop-blur-sm transition-colors duration-300 group-hover:border-[#C9A15B] group-hover:bg-[#C9A15B] group-hover:text-[#0B1220]"
            >
              <span data-card-arrow className="inline-flex">
                <IconArrowRight size={16} />
              </span>
            </span>
          </div>
        </div>
      </LinkWrapper>
    </article>
  );
}
