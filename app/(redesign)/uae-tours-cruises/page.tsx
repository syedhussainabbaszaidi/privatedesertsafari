import type { Metadata } from "next";
import {
  TOURS_CRUISES_EXPERIENCES,
  UAE_TOURS_CRUISES_HUB,
} from "@/data/experiences/tours-cruises";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { buildFaqJsonLd, buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/uae-tours-cruises/",
  title: UAE_TOURS_CRUISES_HUB.metaTitle,
  description: UAE_TOURS_CRUISES_HUB.metaDescription,
  image: "/images/opt/dubai-city-tour-1280.webp",
  imageAlt: UAE_TOURS_CRUISES_HUB.heroAlt,
});

export default function UaeToursCruisesHubPage() {
  const list = Object.values(TOURS_CRUISES_EXPERIENCES);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "UAE Tours & Cruises", path: "/uae-tours-cruises/" },
  ];
  const faqLd = buildFaqJsonLd(UAE_TOURS_CRUISES_HUB.faqs);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to enquire about UAE City Tours and Dhow Cruises."
  );

  return (
    <>
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }}
        />
      )}

      <InnerBanner
        breadcrumbs={crumbs}
        eyebrow={UAE_TOURS_CRUISES_HUB.eyebrow}
        title={UAE_TOURS_CRUISES_HUB.h1}
        intro={UAE_TOURS_CRUISES_HUB.lead}
        image={UAE_TOURS_CRUISES_HUB.heroImage}
        imageAlt={UAE_TOURS_CRUISES_HUB.heroAlt}
        actions={
          <>
            <Button href={whatsappHref} variant="whatsapp" size="lg">
              <IconWhatsApp size={17} />
              <span>Plan on WhatsApp</span>
            </Button>
            <Button href="#tours-grid" variant="gold" size="lg">
              <span>Browse Tours &amp; Cruises</span>
              <IconArrowRight size={16} />
            </Button>
          </>
        }
      />

      {/* Tours & Cruises Grid */}
      <section
        id="tours-grid"
        data-surface="ivory"
        aria-labelledby="tours-grid-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Cities, Mountains & Waterways"
              title="Curated Day Trips & Evening Cruises"
              lead="Explore Dubai, Abu Dhabi, the Hajar Mountains, the East Coast, and waterfront dhow dinners."
              headingId="tours-grid-heading"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {list.map((exp) => (
              <Card
                key={exp.slug}
                variant="default"
                tone="dark"
                category={exp.eyebrow}
                title={exp.h1}
                description={exp.lead}
                href={`/${exp.slug}/`}
                image={{ src: exp.hero.src, alt: exp.hero.alt }}
                priceAED={exp.facts.priceFromAED}
                priceBasis={exp.facts.priceBasis}
                meta={exp.facts.duration}
                ctaLabel="Discover"
              />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FAQ */}
      <section
        data-surface="sand"
        aria-labelledby="tours-faq-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="type-eyebrow text-[var(--accent)]">Planning</p>
            <h2
              id="tours-faq-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              Tour &amp; Cruise FAQs
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Want to combine a city tour with private desert dining on another
              evening? Ask our Dubai planners for one coordinated schedule.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={UAE_TOURS_CRUISES_HUB.faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
