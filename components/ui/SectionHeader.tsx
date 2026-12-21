import type { ReactNode } from "react";

export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  headingId?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  headingId,
  action,
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${
        isCenter
          ? "mx-auto max-w-2xl text-center"
          : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      } ${className}`.trim()}
    >
      <div className={isCenter ? "" : "max-w-2xl"}>
        <p className="type-eyebrow text-[var(--accent)] mb-3.5">{eyebrow}</p>
        <h2
          id={headingId}
          className="type-h2 text-[var(--text)] text-balance"
        >
          {title}
        </h2>
        {lead && (
          <p
            className={`type-body text-[var(--text-muted)] mt-4 ${
              isCenter ? "mx-auto max-w-[60ch]" : "max-w-[58ch]"
            }`}
          >
            {lead}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </div>
  );
}
