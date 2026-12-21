import { HOME_PROCESS } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function ProcessSection() {
  return (
    <section
      data-surface="ivory"
      aria-labelledby="process-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow={HOME_PROCESS.eyebrow}
            title={HOME_PROCESS.title}
            lead={HOME_PROCESS.lead}
            headingId="process-heading"
            action={
              <Button href={HOME_PROCESS.ctaHref} variant="primary" size="md">
                <span>{HOME_PROCESS.ctaLabel}</span>
                <IconArrowRight size={15} />
              </Button>
            }
          />
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PROCESS.steps.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.07}>
              <li className="flex h-full flex-col border-t border-[var(--border-strong)] pt-6">
                <span className="type-eyebrow text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-[1.5rem] font-medium leading-snug text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="type-body mt-3 text-[0.9375rem] text-[var(--text-muted)]">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
