import Link from "next/link";
import Image from "next/image";
import { HOME_SIGNATURE_EXPERIENCES } from "@/data/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { IconArrowRight } from "@/components/ui/Icon";

export function SignatureExperiencesSection() {
  const [featured, ...rest] = HOME_SIGNATURE_EXPERIENCES;

  return (
    <section
      id="signature-experiences"
      data-surface="ivory"
      aria-labelledby="signature-experiences-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            eyebrow="Signature Experiences"
            title="Experiences Worth Remembering"
            lead="Every occasion deserves a setting as considered as the moment itself. Explore our private dining, celebrations, and curated desert journeys."
            headingId="signature-experiences-heading"
          />
        </Reveal>

        {/* Asymmetric editorial lead card */}
        <Reveal delay={0.06} className="mt-12">
          <Link
            href={featured.href}
            className="group grid overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-elevated)] transition-colors hover:border-[var(--border-strong)] lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-night-800 lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.035]"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <p className="type-eyebrow text-[var(--accent)]">
                {featured.category}
              </p>
              <h3 className="mt-3 font-display text-[2rem] font-medium leading-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-[2.375rem]">
                {featured.title}
              </h3>
              <p className="type-body mt-4 text-[var(--text-muted)]">
                {featured.description}
              </p>
              <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <span>Explore Private Dining</span>
                <IconArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Curated 5-card grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((item, idx) => (
            <Reveal key={item.id} delay={0.05 * (idx + 1)}>
              <ExperienceCard
                category={item.category}
                title={item.title}
                description={item.description}
                href={item.href}
                image={item.image}
                imageAlt={item.imageAlt}
                priceFromAED={item.priceFromAED}
                priceBasis={item.priceBasis}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
