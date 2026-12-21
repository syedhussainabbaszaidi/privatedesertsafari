import type { Metadata } from "next";
import { DINING_EXPERIENCES, LUXURY_DINING_HUB } from "@/data/experiences/dining";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { buildFaqJsonLd, buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconCheck, IconWhatsApp } from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/luxury-desert-dining-dubai/",
  title: LUXURY_DINING_HUB.metaTitle,
  description: LUXURY_DINING_HUB.metaDescription,
  image: "/images/opt/hero-private-dinner-1280.webp",
  imageAlt: LUXURY_DINING_HUB.heroAlt,
});

export default function LuxuryDesertDiningPage() {
  const diningList = Object.values(DINING_EXPERIENCES);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Luxury Desert Dining", path: "/luxury-desert-dining-dubai/" },
  ];
  const faqLd = buildFaqJsonLd(LUXURY_DINING_HUB.faqs);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to plan a Luxury Desert Dining experience in Dubai."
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
        eyebrow={LUXURY_DINING_HUB.eyebrow}
        title={LUXURY_DINING_HUB.h1}
        intro={LUXURY_DINING_HUB.lead}
        image={LUXURY_DINING_HUB.heroImage}
        imageAlt={LUXURY_DINING_HUB.heroAlt}
        actions={
          <>
            <Button href={whatsappHref} variant="whatsapp" size="lg">
              <IconWhatsApp size={17} />
              <span>Plan on WhatsApp</span>
            </Button>
            <Button href="#dining-experiences" variant="gold" size="lg">
              <span>Explore Experiences</span>
              <IconArrowRight size={16} />
            </Button>
          </>
        }
      />

      {/* 6 Dining Experiences Grid */}
      <section
        id="dining-experiences"
        data-surface="ivory"
        aria-labelledby="dining-grid-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Choose Your Setting"
              title="Different Occasions, One Unforgettable Dubai Landscape"
              lead="Explore the six private desert dining formats we arrange across Dubai's dunes. Select any experience to view details and request a written proposal."
              headingId="dining-grid-heading"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {diningList.map((exp) => (
              <Card
                key={exp.slug}
                variant="default"
                tone="dark"
                category={exp.eyebrow}
                title={exp.h1}
                description={exp.lead}
                href={`/${exp.slug}/`}
                image={{ src: exp.hero.src, alt: exp.hero.alt }}
                meta={exp.facts.duration}
                ctaLabel="Discover"
              />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Made Personal */}
      <section
        data-surface="sand"
        aria-labelledby="personal-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <p className="type-eyebrow text-[var(--accent)]">Made Personal</p>
            <h2
              id="personal-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              The Details Make the Evening
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Tell us what matters most for your evening in Dubai. We confirm
              available desert venues, menu preferences, styling touches, and
              optional transfers in one clear written proposal.
            </p>
            <ul className="mt-7 space-y-3 border-y border-[var(--border)] py-6">
              {LUXURY_DINING_HUB.personalisationPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[0.9375rem] text-[var(--text)]"
                >
                  <IconCheck
                    size={16}
                    className="mt-1 shrink-0 text-[var(--accent)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button href={whatsappHref} variant="primary" size="md">
                <IconWhatsApp size={16} />
                <span>Discuss Your Plans</span>
              </Button>
            </div>
          </Reveal>

          <Reveal variant="clip" delay={0.08} className="lg:col-span-6">
            <ImageFrame
              src="/images/opt/hero-romantic-dinner.webp"
              alt="Candlelit private desert dining table prepared in Dubai"
              caption="Thoughtfully styled for your date"
              aspect="4/3"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      {/* Planning Process */}
      <section
        data-surface="night"
        aria-labelledby="dining-process-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Before You Book"
              title="Know Every Detail Before You Confirm"
              lead="We keep planning calm and transparent so you always know what is arranged before making payment."
              headingId="dining-process-heading"
            />
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LUXURY_DINING_HUB.processSteps.map((step) => (
              <div
                key={step.title}
                data-stagger-item
                className="flex h-full flex-col border-t border-ivory/20 pt-6"
              >
                <span className="type-eyebrow text-gold-300">{step.stage}</span>
                <h3 className="mt-3 font-display text-[1.4rem] font-medium text-ivory">
                  {step.title}
                </h3>
                <p className="type-body mt-3 text-[0.9375rem] text-mist">
                  {step.description}
                </p>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FAQ */}
      <section
        data-surface="ivory"
        aria-labelledby="dining-faq-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="type-eyebrow text-[var(--accent)]">Questions</p>
            <h2
              id="dining-faq-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              Desert Dining FAQs
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Not sure which dining setting fits your date or group size? Ask
              our Dubai planners directly on WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={LUXURY_DINING_HUB.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section
        data-surface="espresso"
        aria-labelledby="dining-cta-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial text-center">
          <Reveal className="mx-auto max-w-2xl">
            <p className="type-eyebrow text-gold-300">Start Planning</p>
            <h2
              id="dining-cta-heading"
              className="type-h2 mt-3.5 text-ivory text-balance"
            >
              Reserve Your Private Evening in the Dunes
            </h2>
            <p className="type-body mt-4 text-ivory/80">
              Share your occasion, preferred date, and guest count for a clear,
              bespoke quotation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>WhatsApp Our Team</span>
              </Button>
              <Button href="/book-now/" variant="gold" size="lg">
                <span>Request a Proposal</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
