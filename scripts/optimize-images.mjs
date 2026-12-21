/**
 * Static image optimisation pipeline for GitHub Pages export.
 *
 * Reads owned local source photography from `public/images/source/` and emits
 * responsive WebP variants at 640, 960, 1280, and 1920 widths into
 * `public/images/opt/` for `lib/image-loader.ts`. Never hotlinks external domains.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "public", "images", "source");
const OPT_DIR = path.join(ROOT, "public", "images", "opt");
const WIDTHS = [360, 640, 960, 1280, 1920];

fs.mkdirSync(OPT_DIR, { recursive: true });

async function generateVariants(fileName) {
  const inputPath = path.join(SOURCE_DIR, fileName);
  const name = fileName.replace(/\.[^.]+$/, "");
  const meta = await sharp(inputPath).metadata();
  for (const w of WIDTHS) {
    const outPath = path.join(OPT_DIR, `${name}-${w}.webp`);
    const targetW = meta.width ? Math.min(w, meta.width) : w;
    await sharp(inputPath)
      .resize({ width: targetW, withoutEnlargement: true })
      .webp({ quality: w >= 1280 ? 82 : 78, effort: 5 })
      .toFile(outPath);
  }
}

async function main() {
  const files = fs
    .readdirSync(SOURCE_DIR)
    .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));

  for (const file of files) {
    await generateVariants(file);
  }
  console.log(`Optimised ${files.length} local source images -> ${files.length * WIDTHS.length} WebP variants.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
