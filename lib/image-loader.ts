import type { ImageLoaderProps } from "next/image";
import { BASE_PATH } from "./site-config";

/**
 * Custom next/image loader for GitHub Pages static export.
 *
 * Maps requested widths to pre-generated WebP variants in /public/images/opt/
 * (created by `scripts/optimize-images.mjs`). For paths outside `/images/opt/`,
 * it prefixes `BASE_PATH` safely so images never break on GitHub Pages.
 *
 * When moving to Vercel: remove `loader: "custom"` and `loaderFile` from
 * `next.config.ts` to use Vercel's built-in Image Optimization.
 */
const AVAILABLE_WIDTHS = [360, 640, 960, 1280, 1920] as const;

function pickWidth(requested: number): number {
  for (const w of AVAILABLE_WIDTHS) {
    if (w >= requested) return w;
  }
  return AVAILABLE_WIDTHS[AVAILABLE_WIDTHS.length - 1];
}

export default function staticImageLoader({ src, width }: ImageLoaderProps): string {
  if (/^https?:\/\//i.test(src)) return src;

  const cleanSrc =
    BASE_PATH && src.startsWith(`${BASE_PATH}/`)
      ? src.slice(BASE_PATH.length)
      : src.startsWith("/")
        ? src
        : `/${src}`;

  // Pre-generated responsive set: /images/opt/<name>.webp -> /images/opt/<name>-<w>.webp
  if (cleanSrc.startsWith("/images/opt/") && cleanSrc.endsWith(".webp")) {
    const targetW = pickWidth(width);
    const sized = cleanSrc.replace(/(?:-\d+)?\.webp$/, `-${targetW}.webp`);
    return `${BASE_PATH}${sized}`;
  }

  return `${BASE_PATH}${cleanSrc}`;
}
