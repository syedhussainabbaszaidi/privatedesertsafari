# Private Desert Safari Redesign — Open TODOs

Items marked `TODO` that need client confirmation or assets before final launch:

1. **Home hero image rights:** `hero-private-dinner`, `hero-romantic-dinner`, and `hero-vip-camp` were localised from `desertdinnerdubai.com` into `public/images/source/` and optimised to WebP in `public/images/opt/`. Confirm ownership/licensing or supply replacement photography.
2. **Real reviews & trust proof:** No invented ratings or testimonials are shown. Supply verified Google Business rating link, 3–6 real guest quotes, years in operation, or UAE tourism permit number to display in the trust strip and testimonial blocks.
3. **Competitor/third-party images on inner pages:** Dining and corporate pages still reference third-party URLs in legacy HTML (`content/*.html`); these will be replaced with owned/licensed local WebP photography as each page is migrated in Phase 2.
4. **Custom domain switch:** When moving from GitHub Pages subpath (`/privatedesertsafari`) to `https://privatedesertsafari.ae` (on GitHub Pages custom domain or Vercel), set `NEXT_PUBLIC_SITE_URL=https://privatedesertsafari.ae` and `NEXT_PUBLIC_BASE_PATH=""`. If moving to Vercel, also remove `output: "export"` and the custom `images.loader` in `next.config.ts`.
