import type { Metadata } from "next";
import Image from "next/image";
import { DINING_EXPERIENCES, LUXURY_DINING_HUB } from "@/data/experiences/dining";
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
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  IconArrowRight,
  IconCheck,
  IconWhatsApp,
} from "@/components/ui/Icon";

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
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);
  const faqLd = buildFaqJsonLd(LUXURY_DINING_HUB.faqs);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to plan a Luxury Desert Dining experience in Dubai."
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
            src={LUXURY_DINING_HUB.heroImage}
            alt={LUXURY_DINING_HUB.heroAlt}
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
              {LUXURY_DINING_HUB.eyebrow}
            </p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              {LUXURY_DINING_HUB.h1}
            </h1>
            <p className="type-body-lg mt-5 max-w-[54ch] text-ivory/85">
              {LUXURY_DINING_HUB.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>Plan on WhatsApp</span>
              </Button>
              <Button href="#dining-experiences" variant="gold" size="lg">
                <span>Explore Experiences</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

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
              title="Different Occasions, One Unforgettable Landscape"
              lead="Explore the six private dining formats we arrange in the Dubai desert. Select any experience to view details and request a written proposal."
              headingId="dining-grid-heading"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {diningList.map((exp, idx) => (
              <Reveal key={exp.slug} delay={idx * 0.05}>
                <ExperienceCard
                  category={exp.eyebrow}
                  title={exp.h1}
                  description={exp.lead}
                  href={`/${exp.slug}/`}
                  image={exp.hero.src}
                  imageAlt={exp.hero.alt}
                />
              </Reveal>
            ))}
          </div>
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
              Tell us what matters most for your evening. We confirm available
              desert venues, menu preferences, styling touches, and optional
              transfers in one clear written proposal.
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

          <Reveal delay={0.08} className="lg:col-span-6">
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

          <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LUXURY_DINING_HUB.processSteps.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 0.06}>
                <li className="flex h-full flex-col border-t border-ivory/20 pt-6">
                  <span className="type-eyebrow text-gold-300">
                    {step.stage}
                  </span>
                  <h3 className="mt-3 font-display text-[1.5rem] font-medium text-ivory">
                    {step.title}
                  </h3>
                  <p className="type-body mt-3 text-[0.9375rem] text-mist">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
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
