import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "gold" | "secondary" | "ghost" | "whatsapp";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

/**
 * Architectural luxury buttons — sharp 0px corners, crisp 1px hairline borders,
 * uppercase tracked Jost typography, and refined hover states.
 */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1C1915] text-[#FAF6EE] border border-[#1C1915] hover:bg-[#C9A15B] hover:border-[#C9A15B] hover:text-[#0B1220]",
  gold:
    "bg-[#C9A15B] text-[#0B1220] border border-[#C9A15B] hover:bg-[#E6C98A] hover:border-[#E6C98A]",
  secondary:
    "bg-transparent text-[var(--text)] border border-[var(--border-strong)] hover:border-[#C9A15B] hover:bg-[#C9A15B]/10 hover:text-[var(--accent)]",
  ghost:
    "bg-transparent text-[var(--text)] border border-transparent hover:text-[var(--accent)] px-0",
  whatsapp:
    "bg-whatsapp text-white border border-whatsapp hover:bg-whatsapp-hover hover:border-whatsapp-hover",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-[0.6875rem] gap-1.5 sm:h-10 sm:px-5 sm:text-[0.75rem] sm:gap-2",
  md: "h-9 px-4 text-[0.72rem] gap-1.5 sm:h-11 sm:px-6 sm:text-[0.78rem] sm:gap-2",
  lg: "h-10 px-5 text-[0.75rem] gap-2 sm:h-12 sm:px-7 sm:text-[0.8125rem] sm:gap-2.5",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external,
  className = "",
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-none font-medium uppercase tracking-[0.12em] sm:tracking-[0.16em] transition-all duration-300 cursor-pointer whitespace-nowrap select-none";
  const classes = `${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (href) {
    const isExternal = external || /^(https?:|mailto:|tel:)/i.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
