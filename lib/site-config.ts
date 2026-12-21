/**
 * Central site configuration and URL helpers.
 *
 * Hosting notes:
 * - GitHub Pages (current):
 *     NEXT_PUBLIC_SITE_URL="https://syedhussainabbaszaidi.github.io"
 *     NEXT_PUBLIC_BASE_PATH="/privatedesertsafari"
 * - Custom domain / Vercel (future):
 *     NEXT_PUBLIC_SITE_URL="https://privatedesertsafari.ae"
 *     NEXT_PUBLIC_BASE_PATH=""
 */

export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://syedhussainabbaszaidi.github.io"
).replace(/\/+$/, "");

export const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ?? "/privatedesertsafari"
).replace(/\/+$/, "");

/** Full canonical origin + basePath, e.g. https://.../privatedesertsafari */
export const SITE_ROOT_URL = `${SITE_ORIGIN}${BASE_PATH}`;

export const SITE_CONFIG = {
  name: "Private Desert Safari",
  brandDomain: "privatedesertsafari.ae",
  tagline: "Luxury Desert Dining, Private Celebrations & Curated UAE Experiences",
  defaultTitle:
    "Luxury Desert Dining & Private Events in Dubai | Private Desert Safari",
  defaultDescription:
    "Bespoke private desert dinners, romantic celebrations, proposals, VIP desert camps and curated UAE adventures in Dubai. Request a tailored quotation.",
  locale: "en_AE",
  language: "en-AE",
  contact: {
    phoneDisplay: "+971 55 659 5007",
    phoneE164: "+971556595007",
    whatsappNumber: "971556595007",
    email: "info@privatedesertsafari.ae",
    address: {
      street: "Al Zarooni Building, Office #02, 34A St, Hor Al Anz",
      city: "Dubai",
      region: "Dubai",
      country: "AE",
      full: "Al Zarooni Building, Office #02, 34A St, Hor Al Anz, Dubai, UAE",
    },
    hours: "Open 24/7 (Call & WhatsApp)",
  },
} as const;

/** Prefix an internal asset or href with BASE_PATH (idempotent). */
export function withBasePath(path: string): string {
  if (!path) return BASE_PATH || "/";
  if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (BASE_PATH && (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

/**
 * Build a canonical absolute URL for a route path (always trailing slash).
 * Example: canonicalUrl("/") -> "https://.../privatedesertsafari/"
 * Example: canonicalUrl("/buggy-ride") -> "https://.../privatedesertsafari/buggy-ride/"
 */
export function canonicalUrl(routePath: string = "/"): string {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  return clean ? `${SITE_ROOT_URL}/${clean}/` : `${SITE_ROOT_URL}/`;
}

/** Build a context-aware WhatsApp enquiry link. */
export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ||
    "Hello Private Desert Safari, I would like to plan a private desert experience in Dubai.";
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
