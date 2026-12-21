import type { Metadata } from "next";
import {
  ADVENTURE_EXPERIENCES,
  DESERT_ADVENTURES_HUB,
} from "@/data/experiences/adventures";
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
  path: "/desert-adventures-dubai/",
  title: DESERT_ADVENTURES_HUB.metaTitle,
  description: DESERT_ADVENTURES_HUB.metaDescription,
  image: "/images/opt/evening-desert-safari-1280.webp",
  imageAlt: DESERT_ADVENTURES_HUB.heroAlt,
});

export default function DesertAdventuresHubPage() {
  const list = Object.values(ADVENTURE_EXPERIENCES);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Desert Adventures", path: "/desert-adventures-dubai/" },
  ];
  const faqLd = buildFaqJsonLd(DESERT_ADVENTURES_HUB.faqs);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to book a Desert Adventure in Dubai."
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
        eyebrow={DESERT_ADVENTURES_HUB.eyebrow}
        title={DESERT_ADVENTURES_HUB.h1}
        intro={DESERT_ADVENTURES_HUB.lead}
        image={DESERT_ADVENTURES_HUB.heroImage}
        imageAlt={DESERT_ADVENTURES_HUB.heroAlt}
        actions={
          <>
            <Button href={whatsappHref} variant="whatsapp" size="lg">
              <IconWhatsApp size={17} />
              <span>Book on WhatsApp</span>
            </Button>
            <Button href="#adventures-grid" variant="gold" size="lg">
              <span>Browse Adventures</span>
              <IconArrowRight size={16} />
            </Button>
          </>
        }
      />

      {/* Adventures Grid */}
      <section
        id="adventures-grid"
        data-surface="ivory"
        aria-labelledby="adventures-hub-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Dunes & Aerial"
              title="Eight Ways to Experience Dubai's Desert & Skies"
              lead="All starting prices are transparent indicative rates; your written quote confirms pickup, price basis, and exact inclusions before payment."
              headingId="adventures-hub-heading"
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
        aria-labelledby="adventures-faq-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="type-eyebrow text-[var(--accent)]">Good to Know</p>
            <h2
              id="adventures-faq-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              Adventure Booking FAQs
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Not sure whether to choose a buggy, quad bike, or private 4x4 in
              Lahbab? Ask our Dubai team directly on WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={DESERT_ADVENTURES_HUB.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section
        data-surface="espresso"
        aria-labelledby="adventures-cta-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial text-center">
          <Reveal className="mx-auto max-w-2xl">
            <p className="type-eyebrow text-gold-300">Ready to Ride</p>
            <h2
              id="adventures-cta-heading"
              className="type-h2 mt-3.5 text-ivory text-balance"
            >
              Reserve Your Desert Adventure Today
            </h2>
            <p className="type-body mt-4 text-ivory/80">
              Send your preferred date and group size for instant availability
              and a clear written quotation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>WhatsApp Our Team</span>
              </Button>
              <Button href="/book-now/" variant="gold" size="lg">
                <span>Book Online</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
