"use client";

import { type ReactNode, useRef } from "react";
import Image from "next/image";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";
import {
  GSAP_DURATION,
  GSAP_EASE,
  GSAP_MEDIA,
  gsap,
  useGSAP,
} from "@/lib/gsap";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";

export interface InnerBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
  bottomBar?: ReactNode;
}

/**
 * Consistent Inner Page Banner used on EVERY inner page (experiences, tours,
 * category hubs, tickets, blog, about, contact, book-now, and policy pages).
 * - Full-width HD next/image with priority + subtle GSAP parallax
 * - Uniform dark editorial overlay, spacing, height, and Jost typography
 * - Visible breadcrumbs + automatic BreadcrumbList JSON-LD
 * - Respects prefers-reduced-motion via gsap.matchMedia
 */
export function InnerBanner({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  actions,
  bottomBar,
}: InnerBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const breadcrumbLd = buildBreadcrumbJsonLd(breadcrumbs);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.motion, () => {
        const textItems = section.querySelectorAll<HTMLElement>("[data-banner-in]");
        if (textItems.length) {
          gsap.from(textItems, {
            opacity: 0,
            y: 18,
            duration: GSAP_DURATION.base,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
            clearProps: "transform,opacity",
          });
        }

        if (bgRef.current) {
          gsap.fromTo(
            bgRef.current,
            { yPercent: -3, scale: 1.06 },
            {
              yPercent: 7,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />
      <section
        ref={sectionRef}
        data-surface="night"
        className="relative flex min-h-[46vh] flex-col justify-between overflow-hidden bg-night-950 text-ivory sm:min-h-[50vh] lg:min-h-[56vh]"
      >
        {/* Background HD image with light GSAP parallax */}
        <div className="absolute inset-0 overflow-hidden">
          <div ref={bgRef} className="relative h-full w-full will-change-transform">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          {/* Lightened overlay so the full HD banner photo stays bright and crisp */}
          <div className="absolute inset-0 bg-night-950/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/75 via-transparent to-night-950/30" />
        </div>

        {/* Foreground banner content */}
        <div className="container-editorial relative z-10 flex flex-1 flex-col justify-end pb-12 pt-14 sm:pt-16 lg:pb-16 lg:pt-20">
          <div data-banner-in>
            <Breadcrumbs items={breadcrumbs} tone="dark" />
          </div>
          <div className="max-w-3xl">
            <p data-banner-in className="type-eyebrow text-gold-300">
              {eyebrow}
            </p>
            <h1
              data-banner-in
              className="type-h1 mt-3 text-ivory text-balance"
            >
              {title}
            </h1>
            <p
              data-banner-in
              className="type-body-lg mt-4 max-w-[58ch] text-ivory/85"
            >
              {intro}
            </p>
            {actions && (
              <div
                data-banner-in
                className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6"
              >
                {actions}
              </div>
            )}
          </div>
        </div>

        {/* Optional anchored bottom bar (e.g. Key Facts Bar on experience pages) */}
        {bottomBar && <div className="relative z-10">{bottomBar}</div>}
      </section>
    </>
  );
}
