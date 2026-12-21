import type { Metadata } from "next";
import Image from "next/image";
import {
  TOURS_CRUISES_EXPERIENCES,
  UAE_TOURS_CRUISES_HUB,
} from "@/data/experiences/tours-cruises";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/MotionPrimitives";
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
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);
  const faqLd = buildFaqJsonLd(UAE_TOURS_CRUISES_HUB.faqs);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to enquire about UAE City Tours and Dhow Cruises."
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }}
        />
      )}

      {/* Hero */}
      <section
        data-surface="night"
        className="relative flex min-h-[68vh] flex-col justify-end overflow-hidden bg-night-950 pb-14 pt-16 text-ivory lg:min-h-[72vh] lg:pb-20"
      >
        <div className="absolute inset-0">
          <Image
            src={UAE_TOURS_CRUISES_HUB.heroImage}
            alt={UAE_TOURS_CRUISES_HUB.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night-950/92 via-night-950/65 to-night-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-transparent to-night-950/40" />
        </div>

        <div className="container-editorial relative z-10">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="max-w-2xl">
            <p className="type-eyebrow text-gold-300">
              {UAE_TOURS_CRUISES_HUB.eyebrow}
            </p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              {UAE_TOURS_CRUISES_HUB.h1}
            </h1>
            <p className="type-body-lg mt-5 max-w-[54ch] text-ivory/85">
              {UAE_TOURS_CRUISES_HUB.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>Plan on WhatsApp</span>
              </Button>
              <Button href="#tours-grid" variant="gold" size="lg">
                <span>Browse Tours & Cruises</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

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

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((exp, idx) => (
              <Reveal key={exp.slug} delay={idx * 0.05}>
                <ExperienceCard
                  category={exp.eyebrow}
                  title={exp.h1}
                  description={exp.lead}
                  href={`/${exp.slug}/`}
                  image={exp.hero.src}
                  imageAlt={exp.hero.alt}
                  priceFromAED={exp.facts.priceFromAED}
                  priceBasis={exp.facts.priceBasis}
                />
              </Reveal>
            ))}
          </div>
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
              Tour & Cruise FAQs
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
