/**
 * Static image optimisation pipeline for GitHub Pages export.
 *
 * - Localises the 3 Home hero images (previously hotlinked) into public/images/source/
 * - Converts heavy PNGs (assets/images/about/*.png) and core tour imagery into
 *   responsive WebP variants at 640, 960, 1280, and 1920 widths in public/images/opt/
 * - Matches lib/image-loader.ts so <Image src="/images/opt/<name>.webp" /> gets
 *   a real responsive srcset with zero hotlinking and fast mobile LCP.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "public", "images", "source");
const OPT_DIR = path.join(ROOT, "public", "images", "opt");
const WIDTHS = [640, 960, 1280, 1920];

fs.mkdirSync(SOURCE_DIR, { recursive: true });
fs.mkdirSync(OPT_DIR, { recursive: true });

const REMOTE_HEROES = [
  {
    name: "hero-private-dinner",
    url: "https://desertdinnerdubai.com/assets/images/experiences/private-hero.jpg",
    fallback: "public/assets/images/tours/vip-desert-safari.webp",
  },
  {
    name: "hero-romantic-dinner",
    url: "https://desertdinnerdubai.com/assets/images/experiences/romantic-hero.jpg",
    fallback: "public/assets/images/tours/overnight-desert-safari.webp",
  },
  {
    name: "hero-vip-camp",
    url: "https://desertdinnerdubai.com/assets/images/experiences/vip-hero.jpg",
    fallback: "public/assets/images/tours/evening-desert-safari.webp",
  },
];

const LOCAL_SOURCES = [
  { name: "vip-desert-safari", file: "public/assets/images/tours/vip-desert-safari.webp" },
  { name: "overnight-desert-safari", file: "public/assets/images/tours/overnight-desert-safari.webp" },
  { name: "private-desert-safari", file: "public/assets/images/tours/private-desert-safari.webp" },
  { name: "evening-desert-safari", file: "public/assets/images/tours/evening-desert-safari.webp" },
  { name: "morning-desert-safari", file: "public/assets/images/tours/morning-desert-safari.webp" },
  { name: "hummer-desert-safari", file: "public/assets/images/tours/hummer-desert-safari.webp" },
  { name: "premium-red-dunes-safari", file: "public/assets/images/tours/premium-red-dunes-safari.webp" },
  { name: "camel-desert-safari", file: "public/assets/images/tours/camel-desert-safari-800.webp" },
  { name: "sunrise-desert-safari", file: "public/assets/images/tours/sunrise-desert-safari-800.webp" },
  { name: "dune-buggy-dubai", file: "public/assets/images/tours/dune-buggy-dubai.webp" },
  { name: "quad-bike-tour", file: "public/assets/images/tours/quad-bike-tour-800.webp" },
  { name: "raptor-700cc", file: "public/assets/images/tours/raptor-700cc-800.webp" },
  { name: "can-am-maverick-x3", file: "public/assets/images/tours/can-am-maverick-x3.webp" },
  { name: "hot-air-balloon", file: "public/assets/images/tours/hot-air-balloon-800.webp" },
  { name: "dubai-helicopter-tour", file: "public/assets/images/tours/dubai-helicopter-tour-800.webp" },
  { name: "dhow-cruise-marina", file: "public/assets/images/tours/dhow-cruise-marina.webp" },
  { name: "dubai-city-tour", file: "public/assets/images/tours/dubai-city-tour.webp" },
  { name: "abu-dhabi-city-tour", file: "public/assets/images/tours/abu-dhabi-city-tour.webp" },
  { name: "hatta-tour", file: "public/assets/images/tours/hatta-tour.webp" },
  { name: "fujairah-city-tour", file: "public/assets/images/tours/fujairah-city-tour-800.webp" },
  { name: "ferrari-world", file: "public/assets/images/tours/ferrari-world.webp" },
  { name: "yas-water-world", file: "public/assets/images/tours/yas-water-world.webp" },
  { name: "louvre-museum", file: "public/assets/images/tours/louvre-museum.webp" },
  { name: "warner-bros-world", file: "public/assets/images/tours/warner-bros-world-800.webp" },
  { name: "about-event-setup", file: "public/assets/images/about/show-1.png" },
  { name: "about-celebration", file: "public/assets/images/about/show.png" },
];

async function ensureRemoteHero(item) {
  const dest = path.join(SOURCE_DIR, `${item.name}.jpg`);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
    return dest;
  }
  try {
    const res = await fetch(item.url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    console.log(`Downloaded ${item.name} (${Math.round(buf.length / 1024)} KB)`);
    return dest;
  } catch (err) {
    console.warn(`Could not download ${item.url} (${err.message}); using fallback ${item.fallback}`);
    return path.join(ROOT, item.fallback);
  }
}

async function generateVariants(name, inputPath) {
  if (!fs.existsSync(inputPath)) {
    console.warn(`Missing source: ${inputPath}`);
    return;
  }
  const meta = await sharp(inputPath).metadata();
  for (const w of WIDTHS) {
    const outPath = path.join(OPT_DIR, `${name}-${w}.webp`);
    const targetW = meta.width ? Math.min(w, meta.width) : w;
    await sharp(inputPath)
      .resize({ width: targetW, withoutEnlargement: true })
      .webp({ quality: w >= 1280 ? 82 : 78, effort: 5 })
      .toFile(outPath);
  }
  const sampleSize = Math.round(fs.statSync(path.join(OPT_DIR, `${name}-960.webp`)).size / 1024);
  console.log(`Optimised ${name} -> 4 WebP widths (960w = ${sampleSize} KB)`);
}

async function main() {
  for (const hero of REMOTE_HEROES) {
    const src = await ensureRemoteHero(hero);
    await generateVariants(hero.name, src);
  }
  for (const item of LOCAL_SOURCES) {
    await generateVariants(item.name, path.join(ROOT, item.file));
  }
  console.log("Image optimisation complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
