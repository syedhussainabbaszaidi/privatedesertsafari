import { HOME_DIFFERENCE } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function DifferenceSection() {
  return (
    <section
      data-surface="night"
      aria-labelledby="difference-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_DIFFERENCE.eyebrow}
            title={HOME_DIFFERENCE.title}
            lead={HOME_DIFFERENCE.lead}
            headingId="difference-heading"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_DIFFERENCE.pillars.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 0.07}>
              <div className="flex h-full flex-col">
                <span
                  aria-hidden="true"
                  className="mb-5 block h-[1px] w-10 bg-gold-300/70"
                />
                <h3 className="font-display text-[1.55rem] font-medium leading-snug text-ivory">
                  {pillar.title}
                </h3>
                <p className="type-body mt-3 text-[0.9375rem] text-mist">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
