import { HOME_CATEGORIES } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
import { IconWhatsApp } from "@/components/ui/Icon";

export function CategorySelectorSection() {
  return (
    <section
      id="celebrating"
      data-surface="ivory"
      aria-labelledby="celebrating-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow="Start Here"
            title="What Are You Celebrating?"
            lead="Tap the experience that fits your evening in Dubai — from intimate candlelit tables for two to open-dune adventures."
            headingId="celebrating-heading"
          />
        </Reveal>

        <StaggerGroup className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {HOME_CATEGORIES.map((tile) => (
            <Card
              key={tile.id}
              variant="compact"
              tone="dark"
              href={tile.href}
              image={{ src: tile.image, alt: tile.imageAlt }}
              title={tile.label}
              description={tile.tagline}
              priceAED={tile.priceFromAED}
            />
          ))}
        </StaggerGroup>

        <Reveal
          delay={0.1}
          className="mt-9 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center"
        >
          <p className="type-body text-sm text-[var(--text-muted)]">
            Not sure which desert setting fits your date or group size? Ask our
            Dubai team for a quick recommendation.
          </p>
          <Button
            href={buildWhatsAppUrl(
              "Hello Private Desert Safari, could you recommend the best desert experience for my occasion in Dubai?"
            )}
            variant="whatsapp"
            size="md"
            className="min-h-[44px] w-full sm:w-auto"
          >
            <IconWhatsApp size={16} />
            <span>Ask on WhatsApp</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
