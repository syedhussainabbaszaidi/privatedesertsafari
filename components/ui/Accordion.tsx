import { IconPlus } from "./Icon";

export interface FaqItem {
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => (
        <details key={item.question} className="group py-6">
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-left">
            <span className="font-display text-[1.375rem] font-medium leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)] md:text-[1.5rem]">
              {item.question}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--accent)] transition-transform duration-300 group-open:rotate-45">
              <IconPlus size={16} />
            </span>
          </summary>
          <p className="type-body mt-4 max-w-[65ch] pr-10 text-[var(--text-muted)]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
