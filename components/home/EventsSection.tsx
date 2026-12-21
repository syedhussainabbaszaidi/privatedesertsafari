import { HOME_EVENTS } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { UnifiedCard } from "@/components/ui/UnifiedCard";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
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
              <Button href="/desert-events-dubai/" variant="primary" size="md">
                <span>{HOME_EVENTS.ctaLabel}</span>
                <IconArrowRight size={15} />
              </Button>
            }
          />
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_EVENTS.cards.map((card) => (
            <UnifiedCard
              key={card.href}
              variant="default"
              category={card.category}
              title={card.title}
              description={card.description}
              href={card.href}
              image={card.image}
              imageAlt={card.imageAlt}
              ctaLabel="Explore"
            />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
