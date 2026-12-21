# Private Desert Safari (`privatedesertsafari.ae`)

Luxury private desert dining, romantic celebrations, proposals, VIP desert camps, corporate events, and curated UAE experiences in Dubai.

## Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 with semantic surface tokens (`app/design-system.css`)
- **Typography:** `Jost` (weights 300–700) via `next/font/google` with system fallback
- **Motion:** `gsap` + `@gsap/react` (`ScrollTrigger`, `useGSAP()`, `gsap.matchMedia()` respecting `prefers-reduced-motion`)
- **Images:** Static responsive WebP sets (`640`, `960`, `1280`, `1920`) generated via `sharp` (`scripts/optimize-images.mjs`) and served through `lib/image-loader.ts`
- **Hosting:** GitHub Pages static export (`output: "export"`, `basePath: "/privatedesertsafari"`, `trailingSlash: true`)

## Commands
```bash
# Install dependencies
npm install

# Local development server
npm run dev

# Regenerate responsive WebP image sets from local sources
npm run optimize:images

# Typecheck
npx tsc --noEmit

# Production static export + static redirect stubs into out/
npm run build

# Full automated SEO, canonical, link, redirect, and HTML QA
node scripts/qa-export.mjs
```

## Deploying to GitHub Pages
Pushes to `main` automatically run `.github/workflows/deploy.yml`, which executes:
1. `npm install`
2. `npm run build` (exports static HTML into `out/` and emits 20 redirect stubs)
3. `node scripts/qa-export.mjs` (verifies all canonical routes, redirects, sitemap, robots.txt, H1s, meta tags, canonicals, OG tags, JSON-LD, and internal links)
4. Deploys `out/` to GitHub Pages.

## Migrating to a Custom Domain or Vercel Later
No page or component code needs to change:

### Option A: Custom Domain on GitHub Pages (`privatedesertsafari.ae`)
Set environment variables in GitHub Actions:
```bash
NEXT_PUBLIC_SITE_URL=https://privatedesertsafari.ae
NEXT_PUBLIC_BASE_PATH=
```

### Option B: Moving to Vercel
1. Set environment variables in Vercel:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://privatedesertsafari.ae
   NEXT_PUBLIC_BASE_PATH=
   ```
2. In `next.config.ts`:
   - Remove `output: "export"`.
   - Remove the custom `images: { loader: "custom", loaderFile: "./lib/image-loader.ts" }` block to enable Vercel's native Image Optimization.
   - Import `ROUTE_REDIRECTS` from `data/redirects.ts` and return them from `async redirects()` for native HTTP 308 permanent redirects.
3. In `package.json`, simplify `"build"` to `"next build"` (no meta-refresh redirect stubs needed on Vercel).
