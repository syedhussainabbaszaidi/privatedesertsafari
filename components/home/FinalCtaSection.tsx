import { HOME_FINAL_CTA } from "@/data/home";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconPhone, IconWhatsApp } from "@/components/ui/Icon";

export function FinalCtaSection() {
  return (
    <section
      data-surface="espresso"
      aria-labelledby="final-cta-heading"
      className="section-lg relative overflow-hidden bg-[var(--surface)] text-[var(--text)]"
    >
      {/* Subtle radial warm dusk glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(216,176,106,0.14),transparent_62%)]"
      />

      <div className="container-editorial relative z-10 text-center">
        <Reveal className="mx-auto max-w-2xl">
          <p className="type-eyebrow text-gold-300">{HOME_FINAL_CTA.eyebrow}</p>
          <h2
            id="final-cta-heading"
            className="type-h1 mt-4 text-ivory text-balance"
          >
            {HOME_FINAL_CTA.title}
          </h2>
          <p className="type-body-lg mx-auto mt-5 max-w-[54ch] text-ivory/80">
            {HOME_FINAL_CTA.lead}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Button href={HOME_FINAL_CTA.primaryHref} variant="gold" size="lg">
              <span>{HOME_FINAL_CTA.primaryLabel}</span>
              <IconArrowRight size={16} />
            </Button>
            <Button
              href={buildWhatsAppUrl(HOME_FINAL_CTA.whatsappMessage)}
              variant="whatsapp"
              size="lg"
            >
              <IconWhatsApp size={17} />
              <span>{HOME_FINAL_CTA.whatsappLabel}</span>
            </Button>
          </div>

          <p className="mt-7 text-xs tracking-wide text-mist">
            Prefer to speak directly?{" "}
            <a
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              className="inline-flex items-center gap-1 font-medium text-gold-300 hover:text-ivory"
            >
              <IconPhone size={12} />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>{" "}
            · {SITE_CONFIG.contact.hours}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
