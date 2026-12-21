export interface PriceBadgeProps {
  priceAED: number;
  basis?: string;
  variant?: "light" | "dark";
}

export function PriceBadge({
  priceAED,
  basis,
  variant = "light",
}: PriceBadgeProps) {
  const tone =
    variant === "dark"
      ? "bg-night-900/80 text-gold-300 border-gold-300/30"
      : "bg-ivory/95 text-ink border-ink/12";

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 rounded-[var(--radius-xs)] border px-2.5 py-1 text-xs font-medium backdrop-blur-sm ${tone}`}
      title={basis}
    >
      <span className="opacity-75">From</span>
      <strong className="font-semibold tracking-tight">AED {priceAED}</strong>
    </span>
  );
}
