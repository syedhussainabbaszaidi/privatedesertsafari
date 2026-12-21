"use client";

import { useEffect, useRef, useState } from "react";
import { HOME_DIFFERENCE } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  IconArrowRight,
  IconCheck,
  IconMapPin,
  IconPhone,
} from "@/components/ui/Icon";

function PillarIcon({ kind }: { kind: "shield" | "sparkles" | "whatsapp" | "map" }) {
  if (kind === "whatsapp") return <IconPhone size={20} />;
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function scrollByCard(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.82), behavior: "smooth" });
  }

  return (
    <section
      data-surface="night"
      aria-labelledby="difference-heading"
      className="section-md bg-[var(--surface)] text-[var(--text)]"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={HOME_DIFFERENCE.eyebrow}
              title={HOME_DIFFERENCE.title}
              lead={HOME_DIFFERENCE.lead}
              headingId="difference-heading"
            />
            <div className="flex items-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous highlight"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
              >
                <IconArrowRight size={13} className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next highlight"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-ivory/25 text-ivory transition-colors hover:border-[#C9A15B] hover:bg-[#C9A15B] hover:text-[#0B1220]"
              >
                <IconArrowRight size={13} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal snap slider on mobile, 2/4-column grid on sm+ */}
        <div
          ref={trackRef}
          aria-label="The Private Desert Difference highlights"
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4 lg:gap-6"
        >
          {HOME_DIFFERENCE.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex w-[82vw] shrink-0 snap-start flex-col rounded-none border border-ivory/12 bg-night-800/80 p-6 sm:w-auto sm:shrink"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-gold-300/35 bg-gold-300/10 text-gold-300">
                <PillarIcon kind={pillar.icon} />
              </span>
              <h3 className="mt-5 font-display text-[1.25rem] font-normal leading-snug text-ivory sm:text-[1.3rem]">
                {pillar.title}
              </h3>
              <p className="type-body mt-2.5 text-[0.9rem] text-mist sm:text-[0.9375rem]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile slider progress bar */}
        <div className="mt-2 flex items-center gap-3 sm:hidden">
          <div className="h-[2px] flex-1 bg-ivory/15">
            <div
              className="h-full bg-[#C9A15B] transition-all duration-150"
              style={{ width: `${Math.max(25, Math.round(progress * 100))}%` }}
            />
          </div>
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-mist">
            Swipe · {HOME_DIFFERENCE.pillars.length} Highlights
          </span>
        </div>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-2.5 sm:mt-9 sm:gap-3">
          <Button
            href={buildWhatsAppUrl(
              "Hello Private Desert Safari, I would like to discuss planning a private desert experience in Dubai."
            )}
            variant="whatsapp"
            size="md"
          >
            <span>Speak With a Dubai Planner</span>
          </Button>
          <Button
            href="/about/"
            variant="secondary"
            size="md"
          >
            <span>About Our Team</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
