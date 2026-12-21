import Link from "next/link";
import Image from "next/image";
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
  const aspectClass =
    aspect === "4/5"
      ? "aspect-[4/5]"
      : aspect === "16/10"
        ? "aspect-[16/10]"
        : "aspect-[4/3]";

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] transition-colors duration-300 hover:border-[var(--border-strong)]"
    >
      <div className={`relative w-full overflow-hidden bg-night-800 ${aspectClass}`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
        />
        {priceFromAED !== undefined && (
          <div className="absolute left-3.5 top-3.5">
            <PriceBadge priceAED={priceFromAED} basis={priceBasis} variant="dark" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="type-eyebrow text-[var(--accent)] mb-2">{category}</p>
        <h3 className="font-display text-[1.5rem] font-medium leading-snug text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]">
          {title}
        </h3>
        <p className="type-body mt-2.5 flex-1 text-[0.9375rem] text-[var(--text-muted)]">
          {description}
        </p>
        <div className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
          <span>Discover</span>
          <IconArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
