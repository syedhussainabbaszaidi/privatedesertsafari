"use client";

import { useId, useRef, useState } from "react";
import { GSAP_DURATION, GSAP_EASE, gsap } from "@/lib/gsap";
import { IconPlus } from "./Icon";

export interface FaqItem {
  question: string;
  answer: string;
}

function AccordionRow({
  item,
  index,
  baseId,
}: {
  item: FaqItem;
  index: number;
  baseId: string;
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const panelId = `${baseId}-panel-${index}`;
  const buttonId = `${baseId}-btn-${index}`;

  function toggle() {
    const nextOpen = !open;
    setOpen(nextOpen);

    const panel = panelRef.current;
    const icon = iconRef.current;
    if (!panel) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(panel, {
        height: nextOpen ? "auto" : 0,
        opacity: nextOpen ? 1 : 0,
      });
      if (icon) gsap.set(icon, { rotation: nextOpen ? 45 : 0 });
      return;
    }

    if (nextOpen) {
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: GSAP_DURATION.fast,
          ease: GSAP_EASE.editorial,
          overwrite: "auto",
        }
      );
      if (icon) {
        gsap.to(icon, {
          rotation: 45,
          duration: 0.3,
          ease: GSAP_EASE.editorial,
          overwrite: "auto",
        });
      }
    } else {
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.32,
        ease: GSAP_EASE.smooth,
        overwrite: "auto",
      });
      if (icon) {
        gsap.to(icon, {
          rotation: 0,
          duration: 0.28,
          ease: GSAP_EASE.editorial,
          overwrite: "auto",
        });
      }
    }
  }

  return (
    <div className="py-5 sm:py-6">
      <button
        id={buttonId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="group flex w-full cursor-pointer items-center justify-between gap-6 text-left"
      >
        <span className="font-display text-[1.2rem] font-medium leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)] md:text-[1.35rem]">
          {item.question}
        </span>
        <span
          ref={iconRef}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-[var(--border-strong)] text-[var(--accent)]"
        >
          <IconPlus size={16} />
        </span>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        style={{ height: 0, opacity: 0, overflow: "hidden" }}
      >
        <p className="type-body max-w-[65ch] pb-1 pr-10 pt-4 text-[var(--text-muted)]">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export function Accordion({ items }: { items: FaqItem[] }) {
  const baseId = useId();

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item, idx) => (
        <AccordionRow
          key={item.question}
          item={item}
          index={idx}
          baseId={baseId}
        />
      ))}
    </div>
  );
}
