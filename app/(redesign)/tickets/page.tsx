import type { Metadata } from "next";
import { TICKET_ATTRACTIONS, TICKETS_FAQS } from "@/data/tickets";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { buildFaqJsonLd, buildPageMetadata, safeJsonLd } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnifiedCard } from "@/components/ui/UnifiedCard";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/tickets/",
  title: "UAE Theme Parks & Attraction Tickets | Ferrari World & Louvre",
  description:
    "Book UAE attraction tickets from AED 65: Louvre Museum Abu Dhabi, Yas Waterworld, Ferrari World, and Warner Bros. World with optional Dubai transfers.",
  image: "/images/opt/louvre-museum-1280.webp",
  imageAlt: "Louvre Museum Abu Dhabi and UAE theme park attractions",
});

export default function TicketsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Attractions & Tickets", path: "/tickets/" },
  ];
  const faqLd = buildFaqJsonLd(TICKETS_FAQS);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to enquire about UAE Theme Park and Attraction Tickets."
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
        eyebrow="Theme Parks & Cultural Landmarks · UAE"
        title="UAE Attractions & Tickets"
        intro="Curated entry passes for Abu Dhabi's Yas Island theme parks and Saadiyat cultural icons — starting from AED 65, with optional private round-trip transport from Dubai."
        image="/images/opt/louvre-museum.webp"
        imageAlt="Louvre Museum Abu Dhabi iconic architectural dome"
        actions={
          <>
            <Button href={whatsappHref} variant="whatsapp" size="lg">
              <IconWhatsApp size={17} />
              <span>Book Tickets on WhatsApp</span>
            </Button>
            <Button href="#attractions-list" variant="gold" size="lg">
              <span>View Attractions</span>
              <IconArrowRight size={16} />
            </Button>
          </>
        }
      />

      {/* Attractions List (UnifiedCard horizontal variant) */}
      <section
        id="attractions-list"
        data-surface="ivory"
        aria-labelledby="tickets-grid-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial">
          <Reveal>
            <SectionHeader
              eyebrow="Abu Dhabi & Yas Island"
              title="Museums, Coasters & Family Waterparks"
              lead="Indicative starting rates per ticket. Tap any attraction to request current availability and optional private Dubai transfers on WhatsApp."
              headingId="tickets-grid-heading"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6">
            {TICKET_ATTRACTIONS.map((item) => (
              <UnifiedCard
                key={item.id}
                id={item.id}
                variant="horizontal"
                href={buildWhatsAppUrl(item.whatsappText)}
                image={item.image}
                imageAlt={item.imageAlt}
                category={item.location}
                title={item.name}
                description={item.summary}
                priceFromAED={item.priceFromAED}
                highlights={item.highlights}
                meta="Written quote confirms ticket date & optional Dubai transfer"
                ctaLabel="Enquire on WhatsApp"
              />
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Aerial Add-ons Callout */}
      <section
        data-surface="night"
        aria-labelledby="aerial-tickets-heading"
        className="section-sm bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-gold-300">Aerial Experiences</p>
            <h2
              id="aerial-tickets-heading"
              className="type-h2 mt-2.5 text-ivory"
            >
              Looking for Helicopter Flights or Sunrise Hot Air Balloons?
            </h2>
            <p className="type-body mt-3 text-mist">
              Explore our scenic Dubai Helicopter Skyline Tours (from AED 660)
              and Sunrise Hot Air Balloon flights (from AED 980).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href="/dubai-helicopter-skyline-tour/"
              variant="gold"
              size="md"
            >
              <span>Helicopter Tours</span>
              <IconArrowRight size={15} />
            </Button>
            <Button
              href="/hot-air-balloon-dubai/"
              variant="secondary"
              size="md"
            >
              <span>Hot Air Balloon</span>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        data-surface="sand"
        aria-labelledby="tickets-faq-heading"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="type-eyebrow text-[var(--accent)]">Good to Know</p>
            <h2
              id="tickets-faq-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              Ticket Booking FAQs
            </h2>
            <p className="type-body mt-4 text-[var(--text-muted)]">
              Need child rates, multi-park Yas Island passes, or private
              transfers from your Dubai hotel? Message our team directly.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={TICKETS_FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
