"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { GSAP_EASE, GSAP_MEDIA, gsap, useGSAP } from "@/lib/gsap";
import { IconArrowRight } from "./Icon";
import { PriceBadge } from "./PriceBadge";

export interface ExperienceCardProps {
  category: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  priceFromAED?: number;
  priceBasis?: string;
  sizes?: string;
  aspect?: "4/3" | "4/5" | "16/10";
}

export function ExperienceCard({
  category,
  title,
  description,
  href,
  image,
  imageAlt,
  priceFromAED,
  priceBasis,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  aspect = "4/3",
}: ExperienceCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MEDIA.pointerMotion, () => {
        const onEnter = () => {
          gsap.to(card, {
            y: -4,
            duration: 0.4,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          if (imgWrapRef.current) {
            gsap.to(imgWrapRef.current, {
              scale: 1.045,
              duration: 0.7,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowRef.current) {
            gsap.to(arrowRef.current, {
              x: 5,
              duration: 0.35,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
        };

        const onLeave = () => {
          gsap.to(card, {
            y: 0,
            duration: 0.45,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          if (imgWrapRef.current) {
            gsap.to(imgWrapRef.current, {
              scale: 1,
              duration: 0.65,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowRef.current) {
            gsap.to(arrowRef.current, {
              x: 0,
              duration: 0.35,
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
    { scope: cardRef }
  );

  const aspectClass =
    aspect === "4/5"
      ? "aspect-[4/5]"
      : aspect === "16/10"
        ? "aspect-[16/10]"
        : "aspect-[4/3]";

  return (
    <Link
      ref={cardRef}
      href={href}
      data-stagger-item
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] transition-colors duration-300 hover:border-[var(--border-strong)]"
    >
      <div
        className={`relative w-full overflow-hidden bg-night-800 ${aspectClass}`}
      >
        <div ref={imgWrapRef} className="relative h-full w-full will-change-transform">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={sizes}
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
        <p className="type-eyebrow mb-2 text-[var(--accent)]">{category}</p>
        <h3 className="font-display text-[1.35rem] font-medium leading-snug text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          {title}
        </h3>
        <p className="type-body mt-2.5 flex-1 text-[0.9375rem] text-[var(--text-muted)]">
          {description}
        </p>
        <div className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          <span>Discover</span>
          <span ref={arrowRef} className="inline-flex">
            <IconArrowRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
