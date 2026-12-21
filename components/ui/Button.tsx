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

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-ivory border border-ink hover:bg-espresso-900 hover:border-espresso-900",
  gold:
    "bg-gold-300 text-night-900 border border-gold-300 hover:bg-gold-400 hover:border-gold-400 font-semibold",
  secondary:
    "bg-transparent text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
  ghost:
    "bg-transparent text-[var(--text)] border border-transparent hover:text-[var(--accent)] px-0",
  whatsapp:
    "bg-whatsapp text-white border border-whatsapp hover:bg-whatsapp-hover hover:border-whatsapp-hover",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[0.8125rem] gap-2",
  md: "h-12 px-6 text-[0.875rem] gap-2.5",
  lg: "h-[54px] px-7 text-[0.9375rem] gap-2.5",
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
    "inline-flex items-center justify-center rounded-[var(--radius-sm)] font-medium tracking-[0.02em] transition-colors duration-300 cursor-pointer whitespace-nowrap select-none";
  const classes = `${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (href) {
    const isExternal =
      external || /^(https?:|mailto:|tel:)/i.test(href);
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
