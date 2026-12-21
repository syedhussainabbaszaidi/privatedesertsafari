import Image from "next/image";
import { HOME_FINAL_CTA } from "@/data/home";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconPhone, IconWhatsApp } from "@/components/ui/Icon";

export function FinalCtaSection() {
  return (
    <section
      data-surface="night"
      aria-labelledby="final-cta-heading"
      className="section-lg relative overflow-hidden bg-night-950 text-ivory"
    >
      {/* Full-width background desert camp photograph */}
      <div className="absolute inset-0">
        <Image
          src={HOME_FINAL_CTA.image}
          alt={HOME_FINAL_CTA.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-night-950/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/45 to-night-950/75" />
      </div>

      <div className="container-editorial relative z-10 text-center">
        <Reveal className="mx-auto max-w-2xl">
          <p className="type-eyebrow text-gold-300">{HOME_FINAL_CTA.eyebrow}</p>
          <h2
            id="final-cta-heading"
            className="type-h1 mt-4 text-ivory text-balance"
          >
            {HOME_FINAL_CTA.title}
          </h2>
          <p className="type-body-lg mx-auto mt-5 max-w-[54ch] text-ivory/85">
            {HOME_FINAL_CTA.lead}
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              href={buildWhatsAppUrl(HOME_FINAL_CTA.whatsappMessage)}
              variant="whatsapp"
              size="lg"
              className="min-h-[48px]"
            >
              <IconWhatsApp size={18} />
              <span>Chat on WhatsApp</span>
            </Button>
            <Button
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              variant="secondary"
              size="lg"
              className="min-h-[48px] border-ivory/30 text-ivory hover:border-gold-300 hover:text-gold-300"
            >
              <IconPhone size={16} />
              <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
            </Button>
            <Button
              href="/book-now/"
              variant="gold"
              size="lg"
              className="min-h-[48px]"
            >
              <span>Book Now</span>
              <IconArrowRight size={16} />
            </Button>
          </div>

          <p className="mt-6 text-xs tracking-wide text-mist">
            {SITE_CONFIG.contact.address.full} · {SITE_CONFIG.contact.hours}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
