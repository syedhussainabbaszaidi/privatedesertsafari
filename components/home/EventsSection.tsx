import Link from "next/link";
import Image from "next/image";
import { HOME_EVENTS } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function EventsSection() {
  return (
    <section
      data-surface="ivory"
      aria-labelledby="events-section-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_EVENTS.eyebrow}
            title={HOME_EVENTS.title}
            lead={HOME_EVENTS.lead}
            headingId="events-section-heading"
            action={
              <Button href={HOME_EVENTS.ctaHref} variant="primary" size="md">
                <span>{HOME_EVENTS.ctaLabel}</span>
                <IconArrowRight size={15} />
              </Button>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_EVENTS.cards.map((card, idx) => (
            <Reveal key={card.href} delay={idx * 0.08}>
              <Link
                href={card.href}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[var(--radius-sm)] bg-night-900 p-7 text-ivory"
              >
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-950/92 via-night-950/40 to-transparent" />
                <div className="relative z-10">
                  <p className="type-eyebrow text-gold-300">{card.category}</p>
                  <h3 className="mt-2 font-display text-[1.875rem] font-medium leading-tight text-ivory">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
                    {card.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-300">
                    <span>Explore</span>
                    <IconArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
