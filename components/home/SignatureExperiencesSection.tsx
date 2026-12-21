import { HOME_SIGNATURE_EXPERIENCES } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnifiedCard } from "@/components/ui/UnifiedCard";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";

export function SignatureExperiencesSection() {
  const [featured, ...rest] = HOME_SIGNATURE_EXPERIENCES;

  return (
    <section
      id="signature-experiences"
      data-surface="ivory"
      aria-labelledby="signature-experiences-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow="Signature Experiences"
            title="Experiences Worth Remembering"
            lead="Every occasion deserves a setting as considered as the moment itself. Explore our private desert dining, celebrations, and curated UAE journeys in Dubai."
            headingId="signature-experiences-heading"
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <UnifiedCard
            variant="featured"
            href={featured.href}
            image={featured.image}
            imageAlt={featured.imageAlt}
            category={featured.category}
            title={featured.title}
            description={featured.description}
            ctaLabel="Explore Private Dining"
          />
        </Reveal>

        <StaggerGroup className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((item) => (
            <UnifiedCard
              key={item.id}
              variant="default"
              category={item.category}
              title={item.title}
              description={item.description}
              href={item.href}
              image={item.image}
              imageAlt={item.imageAlt}
              priceFromAED={item.priceFromAED}
              priceBasis={item.priceBasis}
              ctaLabel="Discover"
            />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
