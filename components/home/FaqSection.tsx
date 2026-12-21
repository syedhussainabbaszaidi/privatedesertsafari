import { HOME_FAQS } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconWhatsApp } from "@/components/ui/Icon";

export function FaqSection() {
  return (
    <section
      data-surface="ivory"
      aria-labelledby="faq-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="type-eyebrow text-[var(--accent)]">Good to Know</p>
            <h2
              id="faq-heading"
              className="type-h2 mt-3.5 text-[var(--text)] text-balance"
            >
              Planning Questions, Answered Clearly
            </h2>
            <p className="type-body mt-4 max-w-[44ch] text-[var(--text-muted)]">
              Have a specific date, group size, or venue setup in mind? Message
              our Dubai team directly for a clear written quotation.
            </p>
            <div className="mt-7">
              <Button
                href={buildWhatsAppUrl(
                  "Hello Private Desert Safari, I have a question about planning a desert experience in Dubai."
                )}
                variant="whatsapp"
                size="md"
              >
                <IconWhatsApp size={16} />
                <span>Ask on WhatsApp</span>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <Accordion items={HOME_FAQS} />
        </Reveal>
      </div>
    </section>
  );
}
