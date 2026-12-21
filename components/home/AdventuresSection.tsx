import { HOME_ADVENTURES } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { UnifiedCard } from "@/components/ui/UnifiedCard";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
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
              <Button href="/desert-adventures-dubai/" variant="gold" size="md">
                <span>{HOME_ADVENTURES.ctaLabel}</span>
                <IconArrowRight size={15} />
              </Button>
            }
          />
        </Reveal>

        <Reveal delay={0.07} className="mt-12">
          <UnifiedCard
            variant="featured"
            href={heroCard.href}
            image={heroCard.image}
            imageAlt={heroCard.imageAlt}
            category={heroCard.eyebrow}
            title={heroCard.title}
            description={heroCard.description}
            priceFromAED={heroCard.priceFromAED}
            ctaLabel="Discover Dune Buggies"
          />
        </Reveal>

        <StaggerGroup className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_ADVENTURES.cards.map((card) => (
            <UnifiedCard
              key={card.href}
              variant="default"
              category={card.category}
              title={card.title}
              description={card.description}
              href={card.href}
              image={card.image}
              imageAlt={card.imageAlt}
              priceFromAED={card.priceFromAED}
              ctaLabel="Discover"
            />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
