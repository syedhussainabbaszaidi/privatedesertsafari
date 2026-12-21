import type { Metadata } from "next";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { Button } from "@/components/ui/Button";
import {
  IconArrowRight,
  IconMail,
  IconMapPin,
  IconPhone,
  IconWhatsApp,
} from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/contact/",
  title: "Contact Private Desert Safari Dubai | 24/7 WhatsApp & Office",
  description:
    "Contact Private Desert Safari in Dubai via WhatsApp, phone (+971 55 659 5007), or email (info@privatedesertsafari.ae). Visit our Hor Al Anz office.",
});

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ];

  return (
    <>
      <InnerBanner
        breadcrumbs={crumbs}
        eyebrow="Contact · Dubai, UAE"
        title="Speak Directly With Our Dubai Team"
        intro="Available 24/7 on Call and WhatsApp for private desert dining proposals, corporate event briefs, and UAE tour bookings."
        image="/images/opt/hero-vip-camp.webp"
        imageAlt="Private Desert Safari Dubai evening camp hospitality"
        actions={
          <Button href={buildWhatsAppUrl()} variant="whatsapp" size="lg">
            <IconWhatsApp size={17} />
            <span>Chat on WhatsApp</span>
          </Button>
        }
      />

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7 shadow-[var(--shadow-soft)]">
              <p className="type-eyebrow text-[var(--accent)]">Direct Channels</p>
              <ul className="mt-5 space-y-4 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <IconPhone
                    size={17}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                      className="text-stone hover:text-[var(--accent)]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <IconWhatsApp
                    size={17}
                    className="mt-0.5 shrink-0 text-whatsapp"
                  />
                  <div>
                    <p className="font-semibold">WhatsApp Concierge</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone hover:text-whatsapp"
                    >
                      {SITE_CONFIG.contact.hours}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <IconMail
                    size={17}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-stone hover:text-[var(--accent)]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <IconMapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <div>
                    <p className="font-semibold">Dubai Office</p>
                    <p className="text-stone">
                      {SITE_CONFIG.contact.address.full}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={buildWhatsAppUrl()} variant="whatsapp" size="md">
                  <IconWhatsApp size={16} />
                  <span>WhatsApp Us</span>
                </Button>
                <Button href="/book-now/" variant="primary" size="md">
                  <span>Request a Proposal</span>
                  <IconArrowRight size={15} />
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-sand-100 shadow-[var(--shadow-soft)]">
              <iframe
                title="Private Desert Safari Dubai Office Map"
                src="https://www.google.com/maps?q=Al+Zarooni+Building,+Office+02,+34A+St,+Hor+Al+Anz,+Dubai&output=embed"
                width="100%"
                height="420"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
