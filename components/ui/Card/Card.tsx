"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconArrowRight, IconCheck } from "@/components/ui/Icon";
import { type LuxuryCardVariant, useCardHover } from "./useCardMotion";

export interface CardImage {
  src: string;
  alt: string;
  focalPoint?: string;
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
  priceLabel?: string;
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
 * Architectural Luxury Editorial Card System (Aman / Six Senses aesthetic).
 * - Sharp 0px architectural corners everywhere
 * - Pure, bright, unobstructed HD photography (ZERO dark wash or grain on photos)
 * - Subtle 2px champagne-gold top signature rule, refined white/obsidian surface
 *   contrast, generous editorial spacing, structured pricing, and understated
 *   luxury "Explore →" micro-interaction.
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
  priceLabel,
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

  const isLight = tone === "light";
  const surfaceClass = isLight
    ? "bg-white text-[#15120F] border-[#E4DBCC] shadow-[0_10px_30px_-18px_rgba(21,18,15,0.14)]"
    : "bg-[#111927] text-[#FAF6EE] border-[#C9A15B]/25 shadow-[0_16px_42px_-20px_rgba(0,0,0,0.6)]";
  const mutedText = isLight ? "text-[#6A6054]" : "text-[#EAE2D3]/75";
  const accentText = isLight ? "text-[#9A6F26]" : "text-[#DFC180]";
  const dividerClass = isLight ? "border-[#ECE4D7]" : "border-[#FAF6EE]/12";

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

  const renderPrice = () => {
    if (priceAED !== undefined) {
      return (
        <div className="min-w-0" title={priceBasis}>
          <span
            className={`block text-[0.58rem] font-medium uppercase tracking-[0.22em] ${accentText}`}
          >
            From
          </span>
          <p className="mt-0.5 flex items-baseline gap-1">
            <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] opacity-70">
              AED
            </span>
            <strong className="font-display text-[1.25rem] font-medium leading-none tracking-tight sm:text-[1.4rem]">
              {priceAED.toLocaleString("en-US")}
            </strong>
          </p>
        </div>
      );
    }

    return (
      <div className="min-w-0">
        <span
          className={`block text-[0.58rem] font-medium uppercase tracking-[0.22em] ${accentText}`}
        >
          Pricing
        </span>
        <p className="mt-0.5 font-display text-[0.95rem] font-medium leading-tight sm:text-[1.05rem]">
          {priceLabel || "Tailored Quote"}
        </p>
      </div>
    );
  };

  /* 1. COMPACT VARIANT — Category tiles & mobile drawer 2-column grid */
  if (variant === "compact") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group relative flex h-full flex-col overflow-hidden rounded-none border will-change-transform ${surfaceClass} ${className}`.trim()}
      >
        <span
          aria-hidden="true"
          className="h-[2px] w-full bg-[#C9A15B]/35 transition-colors duration-300 group-hover:bg-[#C9A15B]"
        />
        <LinkWrapper linkClass="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE5D8]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                loading="eager"
                decoding="async"
                sizes="(max-width: 768px) 76vw, (max-width: 1200px) 44vw, 25vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div>
              <span
                aria-hidden="true"
                className="mb-2.5 block h-[1px] w-7 bg-[#C9A15B] transition-all duration-300 group-hover:w-12"
              />
              <h3
                data-card-title
                className="font-display text-[1.125rem] font-normal leading-snug tracking-[-0.01em] line-clamp-1 sm:text-[1.2rem]"
              >
                {title}
              </h3>
              {description && (
                <p
                  data-card-desc
                  className={`mt-1 text-[0.8125rem] font-light leading-relaxed line-clamp-1 ${mutedText}`}
                >
                  {description}
                </p>
              )}
            </div>

            <div className={`mt-4 flex items-center justify-between gap-2 border-t pt-3 ${dividerClass}`}>
              <span
                className={`text-[0.6875rem] font-medium uppercase tracking-[0.16em] ${accentText}`}
              >
                {priceAED !== undefined ? `From AED ${priceAED.toLocaleString("en-US")}` : "Tailored Quote"}
              </span>
              <span
                data-card-arrow
                aria-hidden="true"
                className={`inline-flex shrink-0 ${accentText}`}
              >
                <IconArrowRight size={14} />
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* 2. EDITORIAL / BLOG VARIANT */
  if (variant === "editorial") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group relative flex h-full flex-col overflow-hidden rounded-none border will-change-transform ${surfaceClass} ${className}`.trim()}
      >
        <span
          aria-hidden="true"
          className="h-[2px] w-full bg-[#C9A15B]/35 transition-colors duration-300 group-hover:bg-[#C9A15B]"
        />
        <LinkWrapper linkClass="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                loading="eager"
                decoding="async"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {category && (
                <span
                  className={`inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.22em] ${accentText}`}
                >
                  <span className="h-[1px] w-4 bg-[#C9A15B]" aria-hidden="true" />
                  {category}
                </span>
              )}
              {(date || readTime) && (
                <span className={`text-[0.7rem] font-normal ${mutedText}`}>
                  {[date, readTime].filter(Boolean).join(" · ")}
                </span>
              )}
            </div>

            <h3
              data-card-title
              className="mt-3 font-display text-[1.25rem] font-normal leading-[1.25] tracking-[-0.01em] sm:text-[1.35rem]"
            >
              {title}
            </h3>

            {description && (
              <p
                data-card-desc
                className={`mt-2.5 flex-1 text-[0.875rem] font-light leading-relaxed line-clamp-3 ${mutedText}`}
              >
                {description}
              </p>
            )}

            <div className={`mt-5 flex items-center justify-between border-t pt-4 ${dividerClass}`}>
              <span
                className={`text-[0.6875rem] font-medium uppercase tracking-[0.18em] ${accentText}`}
              >
                {ctaLabel || "Read Article"}
              </span>
              <span
                data-card-arrow
                aria-hidden="true"
                className={`inline-flex items-center ${accentText}`}
              >
                <IconArrowRight size={15} />
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* 3. HORIZONTAL VARIANT */
  if (variant === "horizontal") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group relative scroll-mt-28 overflow-hidden rounded-none border will-change-transform ${surfaceClass} ${className}`.trim()}
      >
        <span
          aria-hidden="true"
          className="block h-[2px] w-full bg-[#C9A15B]/35 transition-colors duration-300 group-hover:bg-[#C9A15B]"
        />
        <LinkWrapper linkClass="grid md:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1220] md:col-span-5 md:aspect-auto md:min-h-[260px]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                loading="eager"
                decoding="async"
                sizes="(max-width: 768px) 100vw, 42vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7 md:p-8">
            <div>
              {category && (
                <p
                  className={`inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.22em] ${accentText}`}
                >
                  <span className="h-[1px] w-4 bg-[#C9A15B]" aria-hidden="true" />
                  {category}
                </p>
              )}
              <h3
                data-card-title
                className="mt-2.5 font-display text-[1.35rem] font-normal leading-[1.2] sm:text-[1.6rem]"
              >
                {title}
              </h3>
              {description && (
                <p
                  data-card-desc
                  className={`mt-2.5 text-[0.875rem] font-light leading-relaxed line-clamp-3 sm:text-[0.9375rem] ${mutedText}`}
                >
                  {description}
                </p>
              )}
              {highlights && highlights.length > 0 && (
                <ul className={`mt-4 space-y-1.5 border-t pt-4 text-[0.8125rem] ${dividerClass}`}>
                  {highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <IconCheck
                        size={13}
                        className="mt-1 shrink-0 text-[#C9A15B]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={`mt-5 flex items-end justify-between gap-4 border-t pt-4 ${dividerClass}`}>
              {renderPrice()}
              <span
                className={`inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.18em] transition-colors group-hover:text-[#C9A15B] ${accentText}`}
              >
                <span>{ctaLabel || "View Details"}</span>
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

  /* 4. FEATURED VARIANT — Home signature carousel & spotlight */
  if (variant === "featured") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group relative flex h-full flex-col overflow-hidden rounded-none border will-change-transform ${surfaceClass} ${className}`.trim()}
      >
        <span
          aria-hidden="true"
          className="h-[2px] w-full bg-[#C9A15B]/45 transition-colors duration-300 group-hover:bg-[#C9A15B]"
        />
        <LinkWrapper linkClass="grid h-full lg:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                loading="eager"
                decoding="async"
                sizes="(max-width: 768px) 86vw, (max-width: 1200px) 60vw, 55vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5 lg:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                {(eyebrow || category) && (
                  <span
                    className={`inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.22em] ${accentText}`}
                  >
                    <span className="h-[1px] w-4 bg-[#C9A15B]" aria-hidden="true" />
                    {eyebrow || category}
                  </span>
                )}
                {badge && (
                  <span
                    className={`border px-2 py-0.5 text-[0.58rem] font-medium uppercase tracking-[0.18em] ${
                      isLight
                        ? "border-[#946B25]/35 text-[#946B25]"
                        : "border-[#C9A15B]/35 text-[#DFC180]"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </div>

              <h3
                data-card-title
                className="mt-3 font-display text-[1.4rem] font-normal leading-[1.18] tracking-[-0.015em] sm:text-[1.65rem]"
              >
                {title}
              </h3>

              {description && (
                <p
                  data-card-desc
                  className={`mt-2.5 text-[0.875rem] font-light leading-relaxed line-clamp-3 sm:text-[0.9375rem] ${mutedText}`}
                >
                  {description}
                </p>
              )}

              {meta && (
                <p
                  className={`mt-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] opacity-75 ${mutedText}`}
                >
                  {meta}
                </p>
              )}
            </div>

            <div className={`mt-6 flex items-end justify-between gap-4 border-t pt-4 ${dividerClass}`}>
              {renderPrice()}
              <span
                className={`inline-flex items-center gap-2 border-b border-[#C9A15B]/60 pb-1 text-[0.6875rem] font-medium uppercase tracking-[0.18em] transition-colors group-hover:border-[#C9A15B] ${accentText}`}
              >
                <span>{ctaLabel || "Explore"}</span>
                <span data-card-arrow className="inline-flex">
                  <IconArrowRight size={13} />
                </span>
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* 5. DEFAULT VARIANT — Architectural luxury card used sitewide */
  return (
    <article
      ref={cardRef}
      id={id}
      data-stagger-item
      data-tone={tone}
      className={`luxury-card group relative flex h-full flex-col overflow-hidden rounded-none border will-change-transform ${surfaceClass} ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="h-[2px] w-full bg-[#C9A15B]/35 transition-colors duration-300 group-hover:bg-[#C9A15B]"
      />
      <LinkWrapper linkClass="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220]">
          <div data-card-img className="relative h-full w-full will-change-transform">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              loading="eager"
              decoding="async"
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 32vw"
              style={{ objectPosition }}
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              {(eyebrow || category) && (
                <span
                  className={`inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.22em] ${accentText}`}
                >
                  <span className="h-[1px] w-3.5 bg-[#C9A15B]" aria-hidden="true" />
                  {eyebrow || category}
                </span>
              )}
              {badge && (
                <span
                  className={`border px-2 py-0.5 text-[0.58rem] font-medium uppercase tracking-[0.16em] ${
                    isLight
                      ? "border-[#946B25]/35 text-[#946B25]"
                      : "border-[#C9A15B]/35 text-[#DFC180]"
                  }`}
                >
                  {badge}
                </span>
              )}
            </div>

            <h3
              data-card-title
              className="mt-2.5 font-display text-[1.22rem] font-normal leading-[1.22] tracking-[-0.01em] sm:text-[1.35rem]"
            >
              {title}
            </h3>

            {description && (
              <p
                data-card-desc
                className={`mt-2 text-[0.875rem] font-light leading-relaxed line-clamp-2 ${mutedText}`}
              >
                {description}
              </p>
            )}

            {meta && (
              <p
                className={`mt-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] opacity-75 ${mutedText}`}
              >
                {meta}
              </p>
            )}
          </div>

          <div className={`mt-5 flex items-end justify-between gap-3 border-t pt-4 ${dividerClass}`}>
            {renderPrice()}
            <span
              className={`inline-flex items-center gap-1.5 border-b border-[#C9A15B]/55 pb-0.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors group-hover:border-[#C9A15B] ${accentText}`}
            >
              <span>{ctaLabel || "Explore"}</span>
              <span data-card-arrow className="inline-flex">
                <IconArrowRight size={13} />
              </span>
            </span>
          </div>
        </div>
      </LinkWrapper>
    </article>
  );
}
