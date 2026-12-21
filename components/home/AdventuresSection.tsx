import Link from "next/link";
import Image from "next/image";
import { HOME_ADVENTURES } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { PriceBadge } from "@/components/ui/PriceBadge";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function AdventuresSection() {
  const { heroCard } = HOME_ADVENTURES;

  return (
    <section
      data-surface="night"
      aria-labelledby="adventures-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_ADVENTURES.eyebrow}
            title={HOME_ADVENTURES.title}
            lead={HOME_ADVENTURES.lead}
            headingId="adventures-heading"
            action={
              <Button href={HOME_ADVENTURES.ctaHref} variant="gold" size="md">
                <span>{HOME_ADVENTURES.ctaLabel}</span>
                <IconArrowRight size={15} />
              </Button>
            }
          />
        </Reveal>

        {/* Flagship self-drive banner card */}
        <Reveal delay={0.07} className="mt-12">
          <Link
            href={heroCard.href}
            className="group relative grid overflow-hidden rounded-[var(--radius-sm)] border border-ivory/14 bg-night-800 lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={heroCard.image}
                alt={heroCard.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
              />
              <div className="absolute left-4 top-4">
                <PriceBadge priceAED={heroCard.priceFromAED} variant="dark" />
              </div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <p className="type-eyebrow text-gold-300">{heroCard.eyebrow}</p>
              <h3 className="mt-3 font-display text-[2rem] font-medium leading-tight text-ivory transition-colors group-hover:text-gold-300 sm:text-[2.25rem]">
                {heroCard.title}
              </h3>
              <p className="type-body mt-4 text-mist">{heroCard.description}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                <span>Discover Dune Buggies</span>
                <IconArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Three supporting adventure & tour cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_ADVENTURES.cards.map((card, idx) => (
            <Reveal key={card.href} delay={0.08 * (idx + 1)}>
              <ExperienceCard
                category={card.category}
                title={card.title}
                description={card.description}
                href={card.href}
                image={card.image}
                imageAlt={card.imageAlt}
                priceFromAED={card.priceFromAED}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
