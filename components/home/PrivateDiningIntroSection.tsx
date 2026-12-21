import { HOME_DINING_INTRO } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight, IconCheck, IconWhatsApp } from "@/components/ui/Icon";

export function PrivateDiningIntroSection() {
  return (
    <section
      data-surface="sand"
      aria-labelledby="private-dining-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal variant="clip" className="lg:col-span-7">
          <ImageFrame
            src={HOME_DINING_INTRO.image}
            alt={HOME_DINING_INTRO.imageAlt}
            aspect="4/3"
            sizes="(max-width: 1024px) 100vw, 58vw"
            caption={HOME_DINING_INTRO.caption}
          />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="type-eyebrow text-[var(--accent)]">
            {HOME_DINING_INTRO.eyebrow}
          </p>
          <h2
            id="private-dining-heading"
            className="type-h2 mt-3.5 text-[var(--text)] text-balance"
          >
            {HOME_DINING_INTRO.title}
          </h2>
          <p className="type-body mt-5 text-[var(--text-muted)]">
            {HOME_DINING_INTRO.lead}
          </p>

          <ul className="mt-7 space-y-3.5 border-y border-[var(--border)] py-6">
            {HOME_DINING_INTRO.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[0.9375rem] text-[var(--text)]"
              >
                <IconCheck
                  size={16}
                  className="mt-1 shrink-0 text-[var(--accent)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href={HOME_DINING_INTRO.ctaHref} variant="primary" size="md">
              <span>{HOME_DINING_INTRO.ctaLabel}</span>
              <IconArrowRight size={15} />
            </Button>
            <Button
              href={buildWhatsAppUrl(
                "Hello Private Desert Safari, I would like to enquire about Luxury Private Desert Dining in Dubai."
              )}
              variant="secondary"
              size="md"
            >
              <IconWhatsApp size={16} />
              <span>Ask Our Planners</span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
