import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BookingForm } from "@/components/forms/BookingForm";
import { IconCheck, IconMail, IconMapPin, IconPhone } from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/book-now/",
  title: "Book Now & Request a Proposal | Private Desert Safari Dubai",
  description:
    "Request a tailored written quotation for private desert dining, proposals, events, desert safaris, or UAE tours in Dubai. Fast WhatsApp and email response.",
});

export default function BookNowPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Book Now", path: "/book-now/" },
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
        className="bg-night-950 pb-12 pt-16 text-ivory lg:pb-16 lg:pt-20"
      >
        <div className="container-editorial">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="max-w-2xl">
            <p className="type-eyebrow text-gold-300">
              Tailored Proposals &amp; Bookings
            </p>
            <h1 className="type-display mt-3.5 text-ivory text-balance">
              Plan Your Desert Experience
            </h1>
            <p className="type-body-lg mt-4 text-mist">
              Share your experience, preferred date, and guest count. Takes under
              a minute — no payment required until you review and approve your
              written quotation.
            </p>
          </div>
        </div>
      </section>

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-[1.875rem] font-medium text-ink">
              Enquiry Details
            </h2>
            <p className="type-body mt-2 text-sm text-stone">
              Complete the essentials below to send a formatted brief directly
              to our Dubai planners.
            </p>
            <div className="mt-7">
              <BookingForm />
            </div>
          </div>

          <aside className="space-y-8 lg:col-span-5">
            <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-sand-100 p-7">
              <p className="type-eyebrow text-[var(--accent)]">
                What Happens Next
              </p>
              <ul className="mt-5 space-y-3.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <IconCheck size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>We check date-specific venue, camp, or tour availability.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconCheck size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>You receive a clear written quote confirming inclusions, transfers, and price basis.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconCheck size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>Approve and confirm only when every detail feels right.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7">
              <p className="type-eyebrow text-[var(--accent)]">
                Direct Dubai Office
              </p>
              <ul className="mt-5 space-y-3.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <IconPhone size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <a href={`tel:${SITE_CONFIG.contact.phoneE164}`} className="hover:text-[var(--accent)]">
                    {SITE_CONFIG.contact.phoneDisplay} ({SITE_CONFIG.contact.hours})
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconMail size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-[var(--accent)]">
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconMapPin size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{SITE_CONFIG.contact.address.full}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
