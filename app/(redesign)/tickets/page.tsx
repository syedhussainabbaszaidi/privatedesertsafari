import type { Metadata } from "next";
import Image from "next/image";
import { TICKET_ATTRACTIONS, TICKETS_FAQS } from "@/data/tickets";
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
import { PriceBadge } from "@/components/ui/PriceBadge";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  IconArrowRight,
  IconCheck,
  IconWhatsApp,
} from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/tickets/",
  title: "UAE Theme Parks & Attraction Tickets | Ferrari World, Louvre & Yas Island",
  description:
    "Book UAE attraction tickets from AED 65: Louvre Museum Abu Dhabi, Yas Waterworld, Ferrari World, and Warner Bros. World, with optional Dubai transfers.",
  image: "/images/opt/louvre-museum-1280.webp",
  imageAlt: "Louvre Museum Abu Dhabi and UAE theme park attractions",
});

export default function TicketsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Attractions & Tickets", path: "/tickets/" },
  ];
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);
  const faqLd = buildFaqJsonLd(TICKETS_FAQS);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Private Desert Safari, I would like to enquire about UAE Theme Park and Attraction Tickets."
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
        className="relative flex min-h-[64vh] flex-col justify-end overflow-hidden bg-night-950 pb-14 pt-16 text-ivory lg:min-h-[68vh] lg:pb-20"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/opt/louvre-museum.webp"
            alt="Louvre Museum Abu Dhabi iconic architectural dome"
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
              Theme Parks & Cultural Landmarks · UAE
            </p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              UAE Attractions &amp; Tickets
            </h1>
            <p className="type-body-lg mt-5 max-w-[54ch] text-ivory/85">
              Curated entry passes for Abu Dhabi&apos;s Yas Island theme parks and
              Saadiyat cultural icons — starting from AED 65, with optional
              private round-trip transport from Dubai.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href={whatsappHref} variant="whatsapp" size="lg">
                <IconWhatsApp size={17} />
                <span>Book Tickets on WhatsApp</span>
              </Button>
              <Button href="#attractions-list" variant="gold" size="lg">
                <span>View Attractions</span>
                <IconArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Attractions Grid */}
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
              lead="Indicative starting rates per ticket. Message our team with your date and guest count for instant availability and optional private Dubai transfers."
              headingId="tickets-grid-heading"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {TICKET_ATTRACTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article
                  id={item.id}
                  className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-night-800">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute left-4 top-4">
                      <PriceBadge priceAED={item.priceFromAED} variant="dark" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="type-eyebrow text-[var(--accent)]">
                      {item.location}
                    </p>
                    <h3 className="mt-2 font-display text-[1.75rem] font-medium leading-tight text-[var(--text)]">
                      {item.name}
                    </h3>
                    <p className="type-body mt-3 text-[0.9375rem] text-[var(--text-muted)]">
                      {item.summary}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--text)]">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <IconCheck
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--accent)]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button
                        href={buildWhatsAppUrl(item.whatsappText)}
                        variant="whatsapp"
                        size="sm"
                        className="flex-1"
                      >
                        <IconWhatsApp size={15} />
                        <span>Enquire on WhatsApp</span>
                      </Button>
                      <Button href="/book-now/" variant="secondary" size="sm">
                        <span>Book Online</span>
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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
            <Button href="/dubai-helicopter-skyline-tour/" variant="gold" size="md">
              <span>Helicopter Tours</span>
              <IconArrowRight size={15} />
            </Button>
            <Button href="/hot-air-balloon-dubai/" variant="secondary" size="md">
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
