import { HOME_DIFFERENCE } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal, StaggerGroup } from "@/components/ui/MotionPrimitives";
import {
  IconCheck,
  IconMapPin,
  IconWhatsApp,
} from "@/components/ui/Icon";

function PillarIcon({ kind }: { kind: "shield" | "sparkles" | "whatsapp" | "map" }) {
  if (kind === "whatsapp") return <IconWhatsApp size={20} />;
  if (kind === "map") return <IconMapPin size={20} />;
  if (kind === "shield") return <IconCheck size={20} />;
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 1.9 5.8L20 10.7l-5 3.6 1.9 5.7L12 16.5 7.1 20 9 14.3l-5-3.6 6.1-1.9L12 3Z" />
    </svg>
  );
}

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

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HOME_DIFFERENCE.pillars.map((pillar) => (
            <div
              key={pillar.title}
              data-stagger-item
              className="flex h-full flex-col rounded-[var(--radius-sm)] border border-ivory/12 bg-night-800/80 p-6"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/35 bg-gold-300/10 text-gold-300">
                <PillarIcon kind={pillar.icon} />
              </span>
              <h3 className="mt-5 font-display text-[1.3rem] font-medium leading-snug text-ivory">
                {pillar.title}
              </h3>
              <p className="type-body mt-2.5 text-[0.9375rem] text-mist">
                {pillar.description}
              </p>
            </div>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center gap-3">
          <Button
            href={buildWhatsAppUrl(
              "Hello Private Desert Safari, I would like to discuss planning a private desert experience in Dubai."
            )}
            variant="whatsapp"
            size="md"
            className="min-h-[44px]"
          >
            <IconWhatsApp size={16} />
            <span>Speak With a Dubai Planner</span>
          </Button>
          <Button
            href="/about/"
            variant="secondary"
            size="md"
            className="min-h-[44px]"
          >
            <span>About Our Team</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
