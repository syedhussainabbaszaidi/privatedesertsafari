import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import { InnerBanner } from "@/components/ui/InnerBanner";
import { BookingForm } from "@/components/forms/BookingForm";
import {
  IconCheck,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/ui/Icon";

export const metadata: Metadata = buildPageMetadata({
  path: "/book-now/",
  title: "Book Now & Request a Proposal | Private Desert Safari Dubai",
  description:
    "Request a tailored written quotation for private desert dining, proposals, events, desert safaris, or UAE tours in Dubai. Fast WhatsApp response.",
});

export default function BookNowPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Book Now", path: "/book-now/" },
  ];

  return (
    <>
      <InnerBanner
        breadcrumbs={crumbs}
        eyebrow="Tailored Proposals & Bookings"
        title="Plan Your Desert Experience"
        intro="Share your experience, preferred date, and guest count. Takes under a minute — no payment required until you review and approve your written quotation."
        image="/images/opt/hero-private-dinner.webp"
        imageAlt="Private desert dining setup in Dubai ready for evening guests"
      />

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-soft)] sm:p-10 lg:col-span-7">
            <h2 className="font-display text-[1.75rem] font-medium text-ink">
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
                  <IconCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <span>
                    We check date-specific venue, camp, or tour availability in
                    Dubai.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <span>
                    You receive a clear written quote confirming inclusions,
                    transfers, and price basis.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <span>Approve and confirm only when every detail feels right.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7 shadow-[var(--shadow-soft)]">
              <p className="type-eyebrow text-[var(--accent)]">
                Direct Dubai Office
              </p>
              <ul className="mt-5 space-y-3.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <IconPhone
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay} ({SITE_CONFIG.contact.hours})
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconMail
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <IconMapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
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
