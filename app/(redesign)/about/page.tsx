import type { Metadata } from "next";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Button } from "@/components/ui/Button";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/about/",
  title: "About Private Desert Safari | Dubai Desert Dining & UAE Experiences",
  description:
    "Meet Private Desert Safari in Dubai — bespoke private desert dining, romantic celebrations, corporate events, and curated UAE desert adventures.",
  image: "/images/opt/vip-desert-safari-1280.webp",
  imageAlt: "Private desert hospitality camp arranged in Dubai",
});

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ];
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />

      <section
        data-surface="night"
        className="bg-night-950 pb-14 pt-16 text-ivory lg:pb-20 lg:pt-20"
      >
        <div className="container-editorial">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="max-w-2xl">
            <p className="type-eyebrow text-gold-300">About Us · Dubai, UAE</p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              Hospitality Rooted in the Dubai Desert
            </h1>
            <p className="type-body-lg mt-5 text-mist">
              Private Desert Safari plans secluded desert dining, romantic
              milestones, corporate gatherings, and curated UAE experiences from
              our Dubai office.
            </p>
          </div>
        </div>
      </section>

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="type-eyebrow text-[var(--accent)]">Our Approach</p>
            <h2 className="type-h2 text-ink">
              Clarity First, Considered Details Throughout
            </h2>
            <p className="type-body text-stone">
              Whether you are arranging a surprise proposal table for two,
              hosting an executive leadership dinner, or booking a family desert
              safari, we believe planning should feel calm and transparent.
            </p>
            <p className="type-body text-stone">
              Every enquiry is handled directly by our Dubai team. Before you
              make any payment, we send a written quotation confirming venue
              privacy, dining format, transfer arrangements, and exact price
              basis.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/book-now/" variant="primary" size="md">
                <span>Request a Proposal</span>
                <IconArrowRight size={15} />
              </Button>
              <Button href={buildWhatsAppUrl()} variant="whatsapp" size="md">
                <IconWhatsApp size={16} />
                <span>Chat on WhatsApp</span>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ImageFrame
              src="/images/opt/vip-desert-safari.webp"
              alt="Private Desert Safari luxury camp hospitality in Dubai"
              caption="Based in Dubai · Open 24/7 for enquiries"
              aspect="4/3"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section
        data-surface="sand"
        className="section-sm bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="type-eyebrow text-[var(--accent)]">Dubai Office</p>
            <p className="mt-2 text-sm text-ink">
              {SITE_CONFIG.contact.address.full}
            </p>
          </div>
          <div>
            <p className="type-eyebrow text-[var(--accent)]">Direct Contact</p>
            <p className="mt-2 text-sm text-ink">
              {SITE_CONFIG.contact.phoneDisplay} · {SITE_CONFIG.contact.email}
            </p>
          </div>
          <div>
            <p className="type-eyebrow text-[var(--accent)]">Availability</p>
            <p className="mt-2 text-sm text-ink">{SITE_CONFIG.contact.hours}</p>
          </div>
        </div>
      </section>
    </>
  );
}
