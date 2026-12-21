import { TRUST_DATA } from "@/data/trust";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

/**
 * Renders verified guest testimonials and optional Google Reviews link.
 * Returns `null` cleanly when `TRUST_DATA.testimonials` is empty so visitors
 * never see fake quotes or empty layout gaps.
 */
export function TestimonialsSection({
  surface = "sand",
}: {
  surface?: "ivory" | "sand" | "night" | "espresso";
}) {
  if (!TRUST_DATA.testimonials.length) {
    return null;
  }

  return (
    <section
      data-surface={surface}
      aria-labelledby="testimonials-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow="Guest Impressions"
            title="Words From Our Guests"
            lead={
              TRUST_DATA.ratingScore && TRUST_DATA.reviewCount
                ? `Rated ${TRUST_DATA.ratingScore}/5 across ${TRUST_DATA.reviewCount} verified reviews.`
                : undefined
            }
            headingId="testimonials-heading"
            action={
              TRUST_DATA.googleReviewsUrl ? (
                <a
                  href={TRUST_DATA.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
                >
                  Read all reviews
                </a>
              ) : undefined
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRUST_DATA.testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <figure className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] p-7">
                <blockquote className="type-body text-[0.96875rem] text-[var(--text)]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-[var(--border)] pt-4">
                  <p className="font-display text-lg font-medium text-[var(--text)]">
                    {item.guestName}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {[item.experience, item.guestOrigin, item.source]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
