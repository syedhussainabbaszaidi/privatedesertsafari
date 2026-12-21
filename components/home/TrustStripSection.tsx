import { SITE_CONFIG } from "@/lib/site-config";
import { TRUST_DATA } from "@/data/trust";
import { IconCheck } from "@/components/ui/Icon";

/**
 * Horizontal scroll-snap Trust Strip right below the hero.
 * Displays ONLY real verifiable facts + any verified credentials populated
 * in `data/trust.ts` (hiding empty fields cleanly).
 */
export function TrustStripSection() {
  const chips: { label: string; href?: string }[] = [
    { label: "24/7 Direct WhatsApp Support" },
    { label: "Tailored Written Proposal Before Payment" },
    { label: "Pickup Options Vary by Tour & Location" },
    { label: `Dubai Office · ${SITE_CONFIG.contact.address.city}, UAE` },
  ];

  if (TRUST_DATA.ratingScore && TRUST_DATA.reviewCount) {
    chips.unshift({
      label: `${TRUST_DATA.ratingScore}/5 (${TRUST_DATA.reviewCount} Verified Reviews)`,
      href: TRUST_DATA.googleReviewsUrl,
    });
  }
  if (TRUST_DATA.yearsOperating) {
    chips.push({ label: `${TRUST_DATA.yearsOperating}+ Years Operating in Dubai` });
  }
  if (TRUST_DATA.tourismPermitNumber) {
    chips.push({ label: TRUST_DATA.tourismPermitNumber });
  }

  return (
    <section
      data-surface="sand"
      aria-label="Booking assurances"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-4 text-[var(--text)]"
    >
      <div className="container-editorial">
        <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:justify-between lg:overflow-visible lg:pb-0">
          {chips.map((chip) => {
            const inner = (
              <>
                <IconCheck size={14} className="shrink-0 text-[var(--accent)]" />
                <span className="whitespace-nowrap text-xs font-medium tracking-wide text-ink">
                  {chip.label}
                </span>
              </>
            );
            const cls =
              "inline-flex shrink-0 snap-start items-center gap-2 rounded-none border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2";
            return chip.href ? (
              <a
                key={chip.label}
                href={chip.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cls} transition-colors hover:border-[var(--accent)]`}
              >
                {inner}
              </a>
            ) : (
              <span key={chip.label} className={cls}>
                {inner}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
