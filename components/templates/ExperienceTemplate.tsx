import Image from "next/image";
import { buildWhatsAppUrl } from "@/lib/site-config";
import {
  buildFaqJsonLd,
  buildTouristTripJsonLd,
  safeJsonLd,
} from "@/lib/seo";
import type { ExperienceData } from "@/data/experiences/types";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Accordion } from "@/components/ui/Accordion";
import { Card } from "@/components/ui/Card";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
import {
  IconArrowRight,
  IconCheck,
} from "@/components/ui/Icon";

export interface RelatedCardSummary {
  slug: string;
  categoryLabel: string;
  h1: string;
  lead: string;
  hero: { src: string; alt: string };
  priceFromAED?: number;
}

const DEFAULT_UAE_TIPS = {
  bestSeason:
    "Dubai and the wider UAE are at their most comfortable outdoors from October through April, when late-afternoon sunshine softens into crisp desert evenings. Warmer months (May–September) are still available with sunset and night-time timings confirmed in your proposal.",
  whatToBring:
    "Breathable smart-casual clothing, sunglasses for golden-hour light, comfortable footwear suited to sand, and a light jacket or shawl between November and March when desert temperatures dip after sunset.",
  pickupAreas:
    "Pickup availability depends on your selected package and location across Dubai (Downtown, DIFC, Palm Jumeirah, Dubai Marina, JBR, Deira, Bur Dubai, Jumeirah) as well as Sharjah or Abu Dhabi on request. Exact pickup or meeting details are confirmed in writing before payment.",
};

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

  const tripLd = buildTouristTripJsonLd({
    name: experience.h1,
    description: experience.metaDescription,
    path,
    priceFromAED: experience.facts.priceFromAED,
    image: experience.hero.src,
  });
  const faqLd = buildFaqJsonLd(experience.faqs);
  const whatsappHref = buildWhatsAppUrl(experience.whatsappMessage);

  const factsBar = (
    <div className="border-t border-ivory/12 bg-night-950/80 backdrop-blur-md">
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
            Pickup &amp; Transfers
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
  );

  return (
    <>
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

      {/* 1. Consistent InnerBanner + Breadcrumbs + Key Facts Bar */}
      <InnerBanner
        breadcrumbs={crumbs}
        eyebrow={experience.eyebrow}
        title={experience.h1}
        intro={experience.lead}
        image={experience.hero.src}
        imageAlt={experience.hero.alt}
        actions={
          <>
            <Button href={whatsappHref} variant="whatsapp" size="lg">
              <span>Enquire on WhatsApp</span>
            </Button>
            <Button href="/book-now/" variant="gold" size="lg">
              <span>Request a Proposal</span>
              <IconArrowRight size={16} />
            </Button>
          </>
        }
        bottomBar={factsBar}
      />

      {/* 2. Editorial Overview & Pillars */}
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

            <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {experience.overview.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  data-stagger-item
                  className="flex h-full flex-col rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-soft)]"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 block h-[1px] w-8 bg-gold-500"
                  />
                  <h3 className="font-display text-[1.3rem] font-medium leading-snug text-[var(--text)]">
                    {pillar.title}
                  </h3>
                  <p className="type-body mt-2.5 text-[0.9375rem] text-[var(--text-muted)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </StaggerGroup>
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
                title="Compare Options & Starting Rates in Dubai"
                lead="All rates below are indicative starting prices in AED. Your written quotation confirms the exact price basis, pickup arrangement, and inclusions before payment."
                headingId="packages-heading"
              />
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {experience.packages.map((pkg) => {
                const pkgImage = pkg.image || experience.hero.src;
                const pkgImageAlt = pkg.imageAlt || `${pkg.name} — Dubai`;
                return (
                  <article
                    key={pkg.id}
                    id={pkg.id}
                    data-stagger-item
                    className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-none border border-[#15120F]/10 bg-white shadow-[0_14px_38px_-20px_rgba(11,18,32,0.18)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-full bg-[#C9A15B]/40 transition-colors duration-300 group-hover:bg-[#C9A15B]"
                    />
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1220]">
                      <Image
                        src={pkgImage}
                        alt={pkgImageAlt}
                        fill
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 32vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-[1.25rem] font-normal leading-snug text-[#15120F] sm:text-[1.35rem]">
                          {pkg.name}
                        </h3>
                        {pkg.badge && (
                          <span className="shrink-0 rounded-none border border-[#946B25]/35 px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-[#946B25]">
                            {pkg.badge}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 border-b border-[#15120F]/10 pb-3.5">
                        <span className="block text-[0.58rem] font-medium uppercase tracking-[0.22em] text-[#946B25]">
                          From
                        </span>
                        <p className="mt-0.5 flex items-baseline gap-1 text-[#15120F]">
                          <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] opacity-70">
                            AED
                          </span>
                          <strong className="font-display text-[1.5rem] font-medium leading-none tracking-tight">
                            {pkg.priceAED.toLocaleString("en-US")}
                          </strong>
                        </p>
                        <p className="mt-1 text-[0.72rem] text-[#5D5348]">
                          {pkg.priceBasis}
                        </p>
                      </div>

                      <p className="mt-3.5 text-[0.875rem] font-light leading-relaxed text-[#5D5348]">
                        {pkg.summary}
                      </p>

                      <ul className="mt-4 flex-1 space-y-1.5 border-t border-[#15120F]/10 pt-4 text-[0.8125rem] text-[#15120F]">
                        {pkg.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <IconCheck
                              size={13}
                              className="mt-0.5 shrink-0 text-[#C9A15B]"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5">
                        <Button
                          href={buildWhatsAppUrl(
                            `Hello Private Desert Safari, I would like to enquire about ${pkg.name} (from AED ${pkg.priceAED}).`
                          )}
                          variant="primary"
                          size="sm"
                          className="w-full"
                        >
                          <span>Enquire for This Option</span>
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </StaggerGroup>
          </div>
        </section>
      )}

      {/* 3. Inclusions, Exclusions & Practical Dubai Visitor Guide */}
      <section
        data-surface={experience.packages?.length ? "ivory" : "sand"}
        aria-labelledby="inclusions-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="What to Expect"
              title="Inclusions, Exclusions & Dubai Planning Guide"
              lead="Every confirmed detail appears in your written proposal before payment so there are no surprises on the day."
              headingId="inclusions-heading"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] p-7 shadow-[var(--shadow-soft)] sm:p-8">
              <h3 className="type-eyebrow text-[var(--accent)]">
                Typically Included / Available
              </h3>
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
              className="rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] p-7 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <h3 className="type-eyebrow text-stone">
                Optional / Excluded Unless Confirmed
              </h3>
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
                    Eligibility &amp; safety:{" "}
                  </strong>
                  {experience.safetyNotice}
                </div>
              )}
            </Reveal>
          </div>

          {/* Practical UAE Visitor Guidance (Best season, What to bring, Pickup areas) */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal className="rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
              <h3 className="font-display text-lg font-medium text-[var(--text)]">
                Best Season in Dubai &amp; UAE
              </h3>
              <p className="type-body mt-2.5 text-sm text-[var(--text-muted)]">
                {DEFAULT_UAE_TIPS.bestSeason}
              </p>
            </Reveal>
            <Reveal
              delay={0.06}
              className="rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
            >
              <h3 className="font-display text-lg font-medium text-[var(--text)]">
                What to Wear &amp; Bring
              </h3>
              <p className="type-body mt-2.5 text-sm text-[var(--text-muted)]">
                {DEFAULT_UAE_TIPS.whatToBring}
              </p>
            </Reveal>
            <Reveal
              delay={0.12}
              className="rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
            >
              <h3 className="font-display text-lg font-medium text-[var(--text)]">
                Dubai &amp; UAE Pickup Areas
              </h3>
              <p className="type-body mt-2.5 text-sm text-[var(--text-muted)]">
                {DEFAULT_UAE_TIPS.pickupAreas}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Itinerary / Planning Timeline */}
      <section
        data-surface="night"
        aria-labelledby="itinerary-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="How It Unfolds"
              title="From First Enquiry to Confirmed Experience"
              lead="A calm, step-by-step planning flow designed around clarity and timing."
              headingId="itinerary-heading"
            />
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {experience.itinerary.map((step) => (
              <div
                key={step.title}
                data-stagger-item
                className="flex h-full flex-col border-t border-ivory/20 pt-6"
              >
                <span className="type-eyebrow text-gold-300">{step.stage}</span>
                <h3 className="mt-3 font-display text-[1.4rem] font-medium leading-snug text-ivory">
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

      {/* 5. Gallery */}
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
              <Reveal key={img.caption} variant="clip" delay={idx * 0.07}>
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

      {/* 6. Verified Testimonials (hides cleanly when empty) */}
      <TestimonialsSection surface="sand" />

      {/* 7. FAQ */}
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
                confirmation in Dubai? Our local team replies directly on
                WhatsApp.
              </p>
              <div className="mt-7">
                <Button href={whatsappHref} variant="whatsapp" size="md">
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

      {/* 8. Related Experiences (UnifiedCard) */}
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
                title="Related Dubai & UAE Experiences"
                headingId="related-heading"
              />
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Card
                  key={item.slug}
                  variant="default"
                  tone="dark"
                  category={item.categoryLabel}
                  title={item.h1}
                  description={item.lead}
                  href={`/${item.slug}/`}
                  image={{ src: item.hero.src, alt: item.hero.alt }}
                  priceAED={item.priceFromAED}
                  ctaLabel="Discover"
                />
              ))}
            </StaggerGroup>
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
