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
 * Unobstructed HD Architectural Luxury Card System.
 * - Sharp 0px corners everywhere (zero border-radius)
 * - ZERO dark gradient wash or grain covering the photograph: every HD photo
 *   is displayed bright, crisp, properly centered in landscape aspect ratio
 *   so nothing is darkened or cropped awkwardly
 * - Refined luxury editorial panel below (or beside for horizontal) with
 *   prominent structured pricing (`STARTING FROM AED X` or `Tailored Quote`)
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
  const panelBg = isLight
    ? "bg-[#FAF6EE] text-[#1C1915] border-[#1C1915]/14"
    : "bg-[#0E151D] text-[#FAF6EE] border-[#C9A15B]/22";
  const mutedText = isLight ? "text-[#5C5247]" : "text-[#FAF6EE]/75";
  const accentText = isLight ? "text-[#8A6424]" : "text-[#E6C98A]";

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

  const renderPriceBlock = (lightPanel: boolean) => {
    const labelColor = lightPanel ? "text-[#8A6424]" : "text-[#E6C98A]";
    const valueColor = lightPanel ? "text-[#1C1915]" : "text-[#FAF6EE]";

    if (priceAED !== undefined) {
      return (
        <div className="min-w-0" title={priceBasis}>
          <span
            className={`block text-[0.625rem] font-semibold uppercase tracking-[0.2em] ${labelColor}`}
          >
            Starting From
          </span>
          <p className={`mt-0.5 flex items-baseline gap-1 ${valueColor}`}>
            <span className="text-xs font-medium tracking-wider opacity-80">
              AED
            </span>
            <strong className="font-display text-[1.45rem] font-medium leading-none tracking-tight">
              {priceAED}
            </strong>
          </p>
        </div>
      );
    }

    return (
      <div className="min-w-0">
        <span
          className={`block text-[0.625rem] font-semibold uppercase tracking-[0.2em] ${labelColor}`}
        >
          Pricing
        </span>
        <p
          className={`mt-0.5 font-display text-[1.0625rem] font-medium leading-tight ${valueColor}`}
        >
          {priceLabel || "Tailored Quote"}
        </p>
      </div>
    );
  };

  /* 1. COMPACT VARIANT — Clean unobstructed HD image on top + crisp dark panel below */
  if (variant === "compact") {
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
                sizes="(max-width: 768px) 46vw, 280px"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
            <div>
              <span
                data-card-line
                aria-hidden="true"
                className="mb-1.5 block h-[1px] w-7 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
              />
              <h3
                data-card-title
                className="font-display text-[0.96875rem] font-medium leading-snug line-clamp-1 sm:text-[1.05rem]"
              >
                {title}
              </h3>
              {description && (
                <p
                  data-card-desc
                  className={`mt-0.5 text-[0.75rem] font-light line-clamp-1 ${mutedText}`}
                >
                  {description}
                </p>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-current/12 pt-2.5">
              <span
                className={`text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${accentText}`}
              >
                {priceAED !== undefined ? `From AED ${priceAED}` : "Tailored Quote"}
              </span>
              <span
                data-card-arrow
                aria-hidden="true"
                className={`inline-flex shrink-0 ${accentText}`}
              >
                <IconArrowRight size={13} />
              </span>
            </div>
          </div>
        </LinkWrapper>
      </article>
    );
  }

  /* 2. EDITORIAL / BLOG VARIANT — Pure HD 16:10 photo on top + clean text panel below */
  if (variant === "editorial") {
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
          </div>

          <div className="flex flex-1 flex-col p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {category && (
                <span
                  className={`text-[0.6875rem] font-semibold uppercase tracking-[0.18em] ${accentText}`}
                >
                  {category}
                </span>
              )}
              {(date || readTime) && (
                <span className={`text-[0.72rem] font-medium ${mutedText}`}>
                  {[date, readTime].filter(Boolean).join(" · ")}
                </span>
              )}
            </div>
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
            <div className="mt-6 flex items-center justify-between border-t border-current/12 pt-4">
              <span
                className={`text-[0.75rem] font-semibold uppercase tracking-[0.18em] ${accentText}`}
              >
                {ctaLabel || "Read Guide"}
              </span>
              <span
                data-card-arrow-btn
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A15B]/75 text-[#C9A15B] transition-colors duration-300 group-hover:bg-[#C9A15B] group-hover:text-[#0B1220]"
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

  /* 3. HORIZONTAL VARIANT — Pure HD photo left + refined details & pricing right */
  if (variant === "horizontal") {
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
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
            <div>
              {category && (
                <p
                  className={`mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] ${accentText}`}
                >
                  {category}
                </p>
              )}
              <span
                data-card-line
                aria-hidden="true"
                className="mb-2.5 block h-[1px] w-10 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
              />
              <h3
                data-card-title
                className="font-display text-[1.45rem] font-medium leading-[1.15] sm:text-[1.65rem]"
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
                <ul className="mt-4 space-y-1.5 border-t border-current/12 pt-4 text-sm">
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

            <div className="mt-6 flex items-end justify-between gap-4 border-t border-current/12 pt-4">
              {renderPriceBlock(isLight)}

              <span
                data-card-arrow-btn
                className="inline-flex h-11 items-center gap-2 border border-[#C9A15B] bg-[#C9A15B] px-5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#0B1220] transition-colors duration-300 group-hover:bg-[#E6C98A] group-hover:border-[#E6C98A]"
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

  /* 4. FEATURED VARIANT — Pure HD 16:10 photo + spacious luxury dark/light editorial panel */
  if (variant === "featured") {
    return (
      <article
        ref={cardRef}
        id={id}
        data-stagger-item
        data-tone={tone}
        className={`luxury-card group h-full overflow-hidden border will-change-transform ${panelBg} ${className}`.trim()}
      >
        <span data-card-border className="luxury-card-border" aria-hidden="true" />
        <LinkWrapper linkClass="grid h-full lg:grid-cols-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
            <div data-card-img className="relative h-full w-full will-change-transform">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                sizes="(max-width: 1024px) 86vw, 56vw"
                style={{ objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5 lg:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                {category && (
                  <span
                    className={`text-[0.6875rem] font-semibold uppercase tracking-[0.2em] ${accentText}`}
                  >
                    {category}
                  </span>
                )}
                {badge && (
                  <span className="border border-[#C9A15B]/45 px-2.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-[#E6C98A]">
                    {badge}
                  </span>
                )}
              </div>
              {eyebrow && (
                <p className={`mt-1.5 text-xs font-medium ${mutedText}`}>
                  {eyebrow}
                </p>
              )}
              <span
                data-card-line
                aria-hidden="true"
                className="mt-3 block h-[1px] w-12 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
              />
              <h3
                data-card-title
                className="mt-2.5 font-display text-[1.6rem] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[1.875rem]"
              >
                {title}
              </h3>
              {description && (
                <p
                  data-card-desc
                  className={`mt-3 text-[0.9375rem] font-light leading-relaxed line-clamp-3 ${mutedText}`}
                >
                  {description}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-current/12 pt-4">
              {renderPriceBlock(isLight)}

              <span
                data-card-arrow-btn
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#C9A15B] bg-[#C9A15B] px-5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#0B1220] transition-colors duration-300 group-hover:bg-[#E6C98A] group-hover:border-[#E6C98A]"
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

  /* 5. DEFAULT VARIANT — Pure unobstructed HD 16:10 photo on top + luxury panel below */
  return (
    <article
      ref={cardRef}
      id={id}
      data-stagger-item
      data-tone={tone}
      className={`luxury-card group flex h-full scroll-mt-28 flex-col overflow-hidden border will-change-transform ${panelBg} ${className}`.trim()}
    >
      <span data-card-border className="luxury-card-border" aria-hidden="true" />
      <LinkWrapper linkClass="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A15B]">
        {/* Pure, bright, centered HD landscape image — ZERO dark gradient overlay */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220]">
          <div data-card-img className="relative h-full w-full will-change-transform">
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
        </div>

        {/* Crisp architectural editorial panel below */}
        <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              {category && (
                <span
                  className={`text-[0.6875rem] font-semibold uppercase tracking-[0.2em] ${accentText}`}
                >
                  {category}
                </span>
              )}
              {badge && (
                <span className="border border-[#C9A15B]/45 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#E6C98A]">
                  {badge}
                </span>
              )}
            </div>
            {eyebrow && (
              <p className={`mt-1 text-[0.72rem] font-medium ${mutedText}`}>
                {eyebrow}
              </p>
            )}
            <span
              data-card-line
              aria-hidden="true"
              className="mt-2.5 block h-[1px] w-10 origin-left scale-x-0 bg-[#C9A15B] opacity-0"
            />
            <h3
              data-card-title
              className="mt-2 font-display text-[1.35rem] font-medium leading-[1.18] tracking-[-0.015em] md:text-[1.45rem]"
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
          </div>

          <div className="mt-5 flex items-end justify-between gap-3 border-t border-current/12 pt-4">
            {renderPriceBlock(isLight)}

            <span
              data-card-arrow-btn
              aria-hidden="true"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#C9A15B]/75 text-[#E6C98A] transition-colors duration-300 group-hover:border-[#C9A15B] group-hover:bg-[#C9A15B] group-hover:text-[#0B1220]"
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
