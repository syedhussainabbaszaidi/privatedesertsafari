# Private Desert Safari — Redesign Audit
Generated from the `main` branch source inventory.

## Architecture
- Next.js 15.3.3, React 19, TypeScript, static export for GitHub Pages.
- Catch-all route: `app/[[...slug]]/page.tsx`; content is read from `content/*.html` by `lib/pages.ts`.
- Shared root layout: `app/layout.tsx`; legacy page renderer: `components/LegacyPage.tsx`.
- GSAP 3.14.2 and @gsap/react 2.1.2 are already installed; no new dependency required.
- Existing pricing source: `lib/tour-pricing.ts`.
- Deployment: `.github/workflows/deploy.yml`, branch `main`, GitHub Pages base path `/privatedesertsafari/`.

## Route inventory
| Route | Source |
|---|---|
| / | content/index.html |
| /about/ | content/about.html |
| /abu-dhabi-city-tour/ | content/abu-dhabi-city-tour.html |
| /abu-dhabi-grand-city-tour/ | content/abu-dhabi-grand-city-tour.html |
| /birthday-anniversary-desert-dinner-dubai/ | content/birthday-anniversary-desert-dinner-dubai.html |
| /blog/ | content/blog.html |
| /book-now/ | content/book-now.html |
| /buggy-ride/ | content/buggy-ride.html |
| /camel-desert-safari-dubai/ | content/camel-desert-safari-dubai.html |
| /cancellation-refund-policy/ | content/cancellation-refund-policy.html |
| /contact/ | content/contact.html |
| /corporate-desert-events-dubai/ | content/corporate-desert-events-dubai.html |
| /deira-cruise-dinner/ | content/deira-cruise-dinner.html |
| /desert-bbq-dinner-dubai/ | content/desert-bbq-dinner-dubai.html |
| /desert-proposal-dinner-dubai/ | content/desert-proposal-dinner-dubai.html |
| /desert-safari-quad-bike-combo/ | content/desert-safari-quad-bike-combo.html |
| /desert-weddings-dubai/ | content/desert-weddings-dubai.html |
| /dubai-city-tour/ | content/dubai-city-tour.html |
| /dubai-full-day-city-tour/ | content/dubai-full-day-city-tour.html |
| /dubai-helicopter-skyline-tour/ | content/dubai-helicopter-skyline-tour.html |
| /dune-buggy-dubai-adventure/ | content/dune-buggy-dubai-adventure.html |
| /evening-desert-safari/ | content/evening-desert-safari.html |
| /extreme-dune-bashing-adventure/ | content/extreme-dune-bashing-adventure.html |
| /family-desert-safari-dubai/ | content/family-desert-safari-dubai.html |
| /ferrari-world-abu-dhabi/ | content/ferrari-world-abu-dhabi.html |
| /fossil-dunes-salt-lake-tour/ | content/fossil-dunes-salt-lake-tour.html |
| /gala-dinner-dubai/ | content/gala-dinner-dubai.html |
| /hatta-dam-tour/ | content/hatta-dam-tour.html |
| /hot-air-balloon-dubai/ | content/hot-air-balloon-dubai.html |
| /hummer-desert-safari/ | content/hummer-desert-safari.html |
| /louvre-museum-abu-dhabi/ | content/louvre-museum-abu-dhabi.html |
| /luxury-desert-dining-dubai/ | content/luxury-desert-dining-dubai.html |
| /marina-cruise-dinner/ | content/marina-cruise-dinner.html |
| /morning-desert-safari/ | content/morning-desert-safari.html |
| /oman-musandam-tour/ | content/oman-musandam-tour.html |
| /overnight-desert-safari/ | content/overnight-desert-safari.html |
| /premium-red-dunes-safari/ | content/premium-red-dunes-safari.html |
| /private-desert-dinner-dubai/ | content/private-desert-dinner-dubai.html |
| /private-desert-safari-family/ | content/private-desert-safari-family.html |
| /privacy-policy/ | content/privacy-policy.html |
| /quad-bike-open-desert-tour/ | content/quad-bike-open-desert-tour.html |
| /quad-bike-ride/ | content/quad-bike-ride.html |
| /raptor-700cc-yamaha-ride/ | content/raptor-700cc-yamaha-ride.html |
| /red-dunes-camel-safari/ | content/red-dunes-camel-safari.html |
| /romantic-desert-dinner-dubai/ | content/romantic-desert-dinner-dubai.html |
| /stargazing-desert-dinner-dubai/ | content/stargazing-desert-dinner-dubai.html |
| /sunrise-desert-safari-dubai/ | content/sunrise-desert-safari-dubai.html |
| /terms-and-conditions/ | content/terms-and-conditions.html |
| /tickets/ | content/tickets.html |
| /vip-desert-camp-dining-dubai/ | content/vip-desert-camp-dining-dubai.html |
| /vip-desert-safari/ | content/vip-desert-safari.html |
| /warner-bros-world-abu-dhabi/ | content/warner-bros-world-abu-dhabi.html |
| /yas-waterworld-abu-dhabi/ | content/yas-waterworld-abu-dhabi.html |

The source directory also contains `offers.html` and `christmas-offers.html`; these are excluded from the current static route list by `lib/pages.ts`.

## Existing tour price index
Values below are the current `TOUR_PRICING` entries, AED; confirm each against its page before publishing price UI.
| Tour | Listed from |
|---|---:|
| Evening Desert Safari Dubai | 99 |
| Morning Desert Safari Dubai | 139 |
| Overnight Desert Safari Dubai | 299 |
| VIP Desert Safari Experience | 169 |
| Private Desert Safari for Family | 680 |
| Premium Red Dunes Safari | 219 |
| Can-Am Maverick X3 Buggy | 750 |
| Dune Buggy Dubai Adventure | 490 |
| Desert Safari & Quad Bike | 225 |
| Quad Bike Open Desert Tour | 260 |
| Raptor 700CC Yamaha Ride | 440 |
| Extreme Dune Bashing Adventure | 179 |
| Family Desert Safari Dubai | 159 |
| Hummer H2 Desert Safari Dubai | 799 |
| Red Dunes & Camel Safari | 175 |
| Sunrise Desert Safari Dubai | 165 |
| Camel Desert Safari Dubai | 189 |
| Ferrari World Abu Dhabi | 325 |
| Yas Waterworld Abu Dhabi | 275 |
| Louvre Museum Abu Dhabi | 65 |
| Warner Bros. World Abu Dhabi | 325 |
| Dubai Marina Dhow Cruise Dinner | 119 |
| Dubai Helicopter Skyline Tour | 660 |
| Hot Air Balloon Dubai | 980 |
| Dubai Full-Day City Tour | 99 |
| Abu Dhabi Grand City Tour | 119 |
| Hatta Mountain & Dam Tour | 599 |
| Fujairah East Coast City Tour | 630 |
| Fossil Dunes & Salt Lake Tour | 620 |
| Deira Creek Dhow Cruise Dinner | 69 |
| Dubai City Tour | 99 |
| 350CC Open-Desert Quad Bike Ride | 140 |

## Current image inventory
The repository contains local, responsive WebP tour assets in `public/assets/images/tours/`, including dedicated files for safari, buggy, quad bike, camel, overnight, hot-air balloon, cruise, city tours, museums, theme parks and Hatta. It also contains legacy PNG/JPG campaign and banner assets. A visual-by-visual image-to-route mapping still requires image inspection; do not treat filenames alone as proof that an image matches a page.

## Initial issues / implementation notes
- Current content architecture renders legacy HTML for all routes; homepage has a separate redesign stylesheet while inner pages retain multiple legacy templates.
- `components/LegacyPage.tsx` handles same-site navigation and injects legacy page scripts.
- Existing page visuals in `lib/pages.ts` use remote Unsplash URLs; this conflicts with the requirement to use repository-owned/licensed imagery only and needs to be replaced after mapping local assets.
- About and Contact currently appear in desktop navigation and mobile drawer on the homepage source; other content files must be checked for shared header variants before removing them consistently.
- Gilroy font files were not found in the repository inventory. Per instruction, do not silently substitute; keep Outfit as the active fallback and report Gilroy as unavailable unless licensed files are supplied.
- The route and price inventories above are source-derived. Package-level inclusion, exclusions, duration and pickup details need a page-by-page extraction pass before any copy or pricing changes.
