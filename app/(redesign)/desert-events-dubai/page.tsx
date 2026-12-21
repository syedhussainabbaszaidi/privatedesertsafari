import type { Metadata } from "next";
import Image from "next/image";
import { DESERT_EVENTS_HUB, EVENT_EXPERIENCES } from "@/data/experiences/events";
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
  path: "/desert-events-dubai/",
  title: DESERT_EVENTS_HUB.metaTitle,
  description: DESERT_EVENTS_HUB.metaDescription,
  image: "/images/opt/about-event-setup-1280.webp",
  imageAlt: DESERT_EVENTS_HUB.heroAlt,
});

export default function DesertEventsHubPage() {
  const eventsList = Object.values(EVENT_EXPERIENCES);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Events & Celebrations", path: "/desert-events-dubai/" },
  ];
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);
  const faqLd = buildFaqJsonLd(DESERT_EVENTS_HUB.faqs);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to discuss planning a private or corporate desert event in Dubai."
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
            src={DESERT_EVENTS_HUB.heroImage}
            alt={DESERT_EVENTS_HUB.heroAlt}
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
              {DESERT_EVENTS_HUB.eyebrow}
            </p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              {DESERT_EVENTS_HUB.h1}
            </h1>
            <p className="type-body-lg mt-5 max-w-[54ch] text-ivory/85">
              {DESERT_EVENTS_HUB.lead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>Discuss Your Brief</span>
              </Button>
              <Button href="#event-formats" variant="gold" size="lg">
                <span>Explore Event Formats</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Event Formats */}
      <section
        id="event-formats"
        data-surface="ivory"
        aria-labelledby="event-formats-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Event Formats"
              title="Gatherings Shaped Around Your Occasion"
              lead="Select an event format to explore venue options, catering, production scope, and how our planning process works."
              headingId="event-formats-heading"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {eventsList.map((exp, idx) => (
              <Reveal key={exp.slug} delay={idx * 0.06}>
                <ExperienceCard
                  category={exp.eyebrow}
                  title={exp.h1}
                  description={exp.lead}
                  href={`/${exp.slug}/`}
                  image={exp.hero.src}
                  imageAlt={exp.hero.alt}
                  aspect="16/10"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Split */}
      <section
        data-surface="sand"
        aria-labelledby="event-capabilities-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <p className="type-eyebrow text-[var(--accent)]">
              End-to-End Coordination
            </p>
            <h2
              id="event-capabilities-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              One Brief, Transparent Scope
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Whether you are hosting an intimate celebration or a corporate
              delegation, we coordinate every desert-specific detail into one
              clear written proposal.
            </p>
            <ul className="mt-7 space-y-3 border-y border-[var(--border)] py-6">
              {DESERT_EVENTS_HUB.highlights.map((item) => (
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
            <div className="mt-7">
              <Button href="/book-now/" variant="primary" size="md">
                <span>Request an Event Proposal</span>
                <IconArrowRight size={15} />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <ImageFrame
              src="/images/opt/about-celebration.webp"
              alt="Private desert celebration and hospitality arrangement in Dubai"
              caption="Curated for private & corporate groups"
              aspect="4/3"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        data-surface="ivory"
        aria-labelledby="events-faq-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="type-eyebrow text-[var(--accent)]">Questions</p>
            <h2
              id="events-faq-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              Event Planning FAQs
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Send your date, approximate headcount, and event goals for a fast
              initial consultation.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={DESERT_EVENTS_HUB.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section
        data-surface="espresso"
        aria-labelledby="events-cta-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial text-center">
          <Reveal className="mx-auto max-w-2xl">
            <p className="type-eyebrow text-gold-300">Start Your Brief</p>
            <h2
              id="events-cta-heading"
              className="type-h2 mt-3.5 text-ivory text-balance"
            >
              Bring Your Next Gathering to the Dunes
            </h2>
            <p className="type-body mt-4 text-ivory/80">
              Speak directly with our Dubai planning team on WhatsApp or submit
              your event brief online.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>WhatsApp Our Planners</span>
              </Button>
              <Button href="/book-now/" variant="gold" size="lg">
                <span>Submit Event Brief</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
