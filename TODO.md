# Private Desert Safari — Remaining Client TODOs

Everything in the site is production-ready without placeholders. The only items left are optional real-world credentials and reviews you can fill in whenever ready:

## 1. Verified Reviews & Trust Proof (`data/trust.ts`)
Open `data/trust.ts` and populate any verified details you have. Until you fill them in, the Testimonials section hides cleanly with zero broken layout and no placeholder text.

Fields available in `TRUST_DATA` (`data/trust.ts`):
- `googleReviewsUrl`: Direct link to your Google Business Profile reviews page (optional).
- `ratingScore`: Verified rating string, e.g. `"4.9"` (optional — only shown when paired with `reviewCount`).
- `reviewCount`: Exact verified review count, e.g. `240` (optional).
- `yearsOperating`: Verified years in operation in Dubai (optional).
- `tourismPermitNumber`: Official UAE / Dubai tourism licence or permit number (optional).
- `testimonials`: Array of real guest quotes (`{ id, quote, guestName, guestOrigin?, experience?, source?, date? }`). Adding 3–6 real quotes automatically enables the Guest Impressions section on the Home page and all Experience pages.

## 2. Optional Custom Photography Upgrades
All pages currently use your owned, optimised local WebP imagery (including the localised `hero-private-dinner`, `hero-romantic-dinner`, and `hero-vip-camp` images in `public/images/source/`). Whenever you capture new bespoke shoot photos for specific dining, wedding, or corporate setups, drop them into `public/images/source/` and run `npm run optimize:images`.
