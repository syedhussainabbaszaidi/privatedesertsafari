import Image from "next/image";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildTouristTripJsonLd,
  safeJsonLd,
} from "@/lib/seo";
import type { ExperienceData } from "@/data/experiences/types";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Accordion } from "@/components/ui/Accordion";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  IconArrowRight,
  IconCheck,
  IconWhatsApp,
} from "@/components/ui/Icon";

export interface RelatedCardSummary {
  slug: string;
  categoryLabel: string;
  h1: string;
  lead: string;
  hero: { src: string; alt: string };
  priceFromAED?: number;
}

export function ExperienceTemplate({
  experience,
  related,
}: {
  experience: ExperienceData;
  related: RelatedCardSummary[];
}) {
  const path = `/${experience.slug}/`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: experience.categoryLabel, path: experience.categoryHref },
    { name: experience.h1, path },
  ];

  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);
  const tripLd = buildTouristTripJsonLd({
    name: experience.h1,
    description: experience.metaDescription,
    path,
    priceFromAED: experience.facts.priceFromAED,
    image: experience.hero.src,
  });
  const faqLd = buildFaqJsonLd(experience.faqs);

  const whatsappHref = buildWhatsAppUrl(experience.whatsappMessage);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(tripLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }}
        />
      )}

      {/* 1. Cinematic Hero */}
      <section
        data-surface="night"
        className="relative flex min-h-[70vh] flex-col justify-between overflow-hidden bg-night-950 text-ivory lg:min-h-[76vh]"
      >
        <div className="absolute inset-0">
          <Image
            src={experience.hero.src}
            alt={experience.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night-950/92 via-night-950/65 to-night-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-transparent to-night-950/40" />
        </div>

        <div className="container-editorial relative z-10 flex flex-1 flex-col justify-end pb-12 pt-14 lg:pb-16 lg:pt-20">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="max-w-2xl">
            <p className="type-eyebrow text-gold-300">{experience.eyebrow}</p>
            <h1 className="type-h1 mt-3.5 text-ivory text-balance">
              {experience.h1}
            </h1>
            <p className="type-body-lg mt-5 max-w-[56ch] text-ivory/85">
              {experience.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>Enquire on WhatsApp</span>
              </Button>
              <Button href="/book-now/" variant="gold" size="lg">
                <span>Request a Proposal</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* 2. Key Facts Bar */}
        <div className="relative z-10 border-t border-ivory/12 bg-night-950/80 backdrop-blur-md">
          <dl className="container-editorial grid grid-cols-2 gap-x-6 gap-y-4 py-5 lg:grid-cols-4">
            <div>
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
                Duration
              </dt>
              <dd className="mt-1 text-sm text-ivory/90">
                {experience.facts.duration}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
                Pickup & Transfers
              </dt>
              <dd className="mt-1 text-sm text-ivory/90">
                {experience.facts.pickup}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
                Group Size
              </dt>
              <dd className="mt-1 text-sm text-ivory/90">
                {experience.facts.groupSize}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
                Pricing
              </dt>
              <dd className="mt-1 text-sm font-medium text-ivory">
                {experience.facts.priceDisplay}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Editorial Overview & Pillars */}
      <section
        data-surface="ivory"
        aria-labelledby="overview-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="type-eyebrow text-[var(--accent)]">
                {experience.overview.eyebrow}
              </p>
              <h2
                id="overview-heading"
                className="type-h2 mt-3.5 text-[var(--text)] text-balance"
              >
                {experience.overview.title}
              </h2>
              <div className="mt-5 space-y-4">
                {experience.overview.paragraphs.map((p) => (
                  <p key={p} className="type-body text-[var(--text-muted)]">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {experience.overview.pillars.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
                    <span
                      aria-hidden="true"
                      className="mb-4 block h-[1px] w-8 bg-gold-500"
                    />
                    <h3 className="font-display text-[1.45rem] font-medium leading-snug text-[var(--text)]">
                      {pillar.title}
                    </h3>
                    <p className="type-body mt-2.5 text-[0.9375rem] text-[var(--text-muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional Package Options (for consolidated tour pages) */}
      {experience.packages && experience.packages.length > 0 && (
        <section
          id="packages"
          data-surface="sand"
          aria-labelledby="packages-heading"
          className="section-md bg-[var(--surface)] text-[var(--text)]"
        >
          <div className="container-editorial">
            <Reveal>
              <SectionHeader
                eyebrow="Package Options"
                title="Choose the Option That Suits Your Group"
                lead="All rates below are indicative starting prices. Your written quotation confirms the exact price basis and inclusions before payment."
                headingId="packages-heading"
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {experience.packages.map((pkg, idx) => (
                <Reveal key={pkg.id} delay={idx * 0.05}>
                  <article
                    id={pkg.id}
                    className="flex h-full scroll-mt-28 flex-col rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[1.6rem] font-medium leading-snug text-[var(--text)]">
                        {pkg.name}
                      </h3>
                      {pkg.badge && (
                        <span className="shrink-0 rounded-[var(--radius-xs)] bg-sand-200 px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 flex items-baseline gap-1.5 text-ink">
                      <span className="text-xs uppercase tracking-wider text-stone">
                        From
                      </span>
                      <strong className="font-display text-3xl font-medium">
                        AED {pkg.priceAED}
                      </strong>
                    </p>
                    <p className="mt-1 text-xs text-stone">{pkg.priceBasis}</p>
                    <p className="type-body mt-4 text-[0.9375rem] text-[var(--text-muted)]">
                      {pkg.summary}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--text)]">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <IconCheck
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--accent)]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button
                        href={buildWhatsAppUrl(
                          `Hello Private Desert Safari, I would like to enquire about ${pkg.name} (from AED ${pkg.priceAED}).`
                        )}
                        variant="primary"
                        size="sm"
                        className="w-full"
                      >
                        <IconWhatsApp size={15} />
                        <span>Enquire for This Option</span>
                      </Button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Inclusions & Exclusions */}
      <section
        data-surface={experience.packages?.length ? "ivory" : "sand"}
        aria-labelledby="inclusions-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="What to Expect"
              title="Inclusions & Practical Notes"
              lead="Every confirmed detail appears in your written proposal before payment so there are no surprises on the day."
              headingId="inclusions-heading"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7 sm:p-8">
              <p className="type-eyebrow text-[var(--accent)]">
                Typically Included / Available
              </p>
              <ul className="mt-5 space-y-3.5">
                {experience.inclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.9375rem] text-[var(--text)]"
                  >
                    <IconCheck
                      size={16}
                      className="mt-1 shrink-0 text-[var(--accent)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7 sm:p-8"
            >
              <p className="type-eyebrow text-stone">
                Optional / Excluded Unless Confirmed
              </p>
              <ul className="mt-5 space-y-3.5">
                {experience.exclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.9375rem] text-[var(--text-muted)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 block h-[1px] w-3.5 shrink-0 bg-stone/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {experience.safetyNotice && (
                <div className="mt-6 border-t border-[var(--border)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
                  <strong className="font-semibold text-[var(--text)]">
                    Eligibility & safety:{" "}
                  </strong>
                  {experience.safetyNotice}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Itinerary / Planning Timeline (Stepper) */}
      <section
        data-surface="night"
        aria-labelledby="itinerary-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="How It Unfolds"
              title="From First Conversation to Confirmed Experience"
              lead="A calm, step-by-step flow designed around clarity and timing."
              headingId="itinerary-heading"
            />
          </Reveal>

          <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {experience.itinerary.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 0.07}>
                <li className="flex h-full flex-col border-t border-ivory/20 pt-6">
                  <span className="type-eyebrow text-gold-300">
                    {step.stage}
                  </span>
                  <h3 className="mt-3 font-display text-[1.5rem] font-medium leading-snug text-ivory">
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

      {/* 6. Gallery */}
      <section
        data-surface="ivory"
        aria-labelledby="experience-gallery-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Atmosphere"
              title="A Glimpse of the Setting"
              headingId="experience-gallery-heading"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {experience.gallery.map((img, idx) => (
              <Reveal key={img.caption} delay={idx * 0.07}>
                <ImageFrame
                  src={img.src}
                  alt={img.alt}
                  caption={img.caption}
                  aspect="4/3"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Verified Testimonials (hides cleanly when empty) */}
      <TestimonialsSection surface="sand" />

      {/* 8. FAQ */}
      <section
        data-surface="sand"
        aria-labelledby="experience-faq-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="type-eyebrow text-[var(--accent)]">Questions</p>
              <h2
                id="experience-faq-heading"
                className="type-h2 mt-3.5 text-[var(--text)] text-balance"
              >
                Planning Details, Clearly Explained
              </h2>
              <p className="type-body mt-4 text-[var(--text-muted)]">
                Need a tailored menu, specific timing, or private transfer
                confirmation? Our Dubai team replies directly on WhatsApp.
              </p>
              <div className="mt-7">
                <Button href={whatsappHref} variant="whatsapp" size="md">
                  <IconWhatsApp size={16} />
                  <span>Ask on WhatsApp</span>
                </Button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={experience.faqs} />
          </Reveal>
        </div>
      </section>

      {/* 8. Related Experiences */}
      {related.length > 0 && (
        <section
          data-surface="ivory"
          aria-labelledby="related-heading"
          className="section-md bg-[var(--surface)] text-[var(--text)]"
        >
          <div className="container-editorial">
            <Reveal>
              <SectionHeader
                eyebrow="Continue Exploring"
                title="Related Desert Experiences"
                headingId="related-heading"
              />
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item, idx) => (
                <Reveal key={item.slug} delay={idx * 0.07}>
                  <ExperienceCard
                    category={item.categoryLabel}
                    title={item.h1}
                    description={item.lead}
                    href={`/${item.slug}/`}
                    image={item.hero.src}
                    imageAlt={item.hero.alt}
                    priceFromAED={item.priceFromAED}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Final CTA */}
      <section
        data-surface="espresso"
        aria-labelledby="experience-cta-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial text-center">
          <Reveal className="mx-auto max-w-2xl">
            <p className="type-eyebrow text-gold-300">Tailored Proposal</p>
            <h2
              id="experience-cta-heading"
              className="type-h2 mt-3.5 text-ivory text-balance"
            >
              Ready to Plan Your {experience.h1}?
            </h2>
            <p className="type-body mt-4 text-ivory/80">
              Share your preferred date, guest count, and any special requests.
              We will send a clear written quotation with every inclusion
              confirmed upfront.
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
