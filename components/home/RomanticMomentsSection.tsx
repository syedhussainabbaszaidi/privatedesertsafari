import Link from "next/link";
import { HOME_ROMANTIC_MOMENTS } from "@/data/home";
import { Button } from "@/components/ui/Button";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function RomanticMomentsSection() {
  return (
    <section
      data-surface="espresso"
      aria-labelledby="romantic-moments-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="type-eyebrow text-[var(--accent)]">
            {HOME_ROMANTIC_MOMENTS.eyebrow}
          </p>
          <h2
            id="romantic-moments-heading"
            className="type-h2 mt-3.5 text-[var(--text)] text-balance"
          >
            {HOME_ROMANTIC_MOMENTS.title}
          </h2>
          <p className="type-body mt-5 text-[var(--text-muted)]">
            {HOME_ROMANTIC_MOMENTS.lead}
          </p>

          <ul className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {HOME_ROMANTIC_MOMENTS.occasions.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between py-4 text-[1.0625rem] font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>{item.label}</span>
                  <IconArrowRight
                    size={16}
                    className="text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href={HOME_ROMANTIC_MOMENTS.ctaHref} variant="gold" size="md">
              <span>{HOME_ROMANTIC_MOMENTS.ctaLabel}</span>
              <IconArrowRight size={15} />
            </Button>
          </div>
        </Reveal>

        {/* Editorial layered photo diptych */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="grid grid-cols-12 items-end gap-4 sm:gap-6">
            <div className="col-span-7">
              <ImageFrame
                src={HOME_ROMANTIC_MOMENTS.primaryImage.src}
                alt={HOME_ROMANTIC_MOMENTS.primaryImage.alt}
                aspect="4/5"
                sizes="(max-width: 1024px) 58vw, 34vw"
              />
            </div>
            <div className="col-span-5 pb-6 sm:pb-10">
              <ImageFrame
                src={HOME_ROMANTIC_MOMENTS.secondaryImage.src}
                alt={HOME_ROMANTIC_MOMENTS.secondaryImage.alt}
                aspect="4/5"
                sizes="(max-width: 1024px) 42vw, 24vw"
                caption="A moment all yours"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
