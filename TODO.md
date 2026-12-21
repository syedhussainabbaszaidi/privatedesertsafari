# Private Desert Safari — Remaining Client TODOs

Everything in the site is production-ready without placeholders. The only items left are real-world credentials and optional higher-resolution replacement photography you can drop in whenever ready.

## 1. Verified Reviews & Trust Proof (`data/trust.ts`)
Open `data/trust.ts` and populate any verified details you have. Until you fill them in, the Testimonials section hides cleanly with zero broken layout and no placeholder text.

Fields available in `TRUST_DATA` (`data/trust.ts`):
- `googleReviewsUrl`: Direct link to your Google Business Profile reviews page.
- `ratingScore`: Verified rating string, e.g. `"4.9"` (shown only when paired with `reviewCount`).
- `reviewCount`: Exact verified review count, e.g. `240`.
- `yearsOperating`: Verified years in operation in Dubai.
- `tourismPermitNumber`: Official UAE / Dubai tourism licence or permit number.
- `testimonials`: Array of real guest quotes (`{ id, quote, guestName, guestOrigin?, experience?, source?, date? }`).

## 2. Optional 2000px+ HD Banner Photography Upgrades
All pages currently use your owned local images optimised into WebP (`360w`–`1920w`). To upgrade smaller legacy assets to true 2000px+ landscape HD without losing page accuracy, drop new originals into `public/images/source/` using the exact filename below and run `npm run optimize:images`:

| Page(s) | Target Filename (`public/images/source/`) | Current Size | Shot Needed & Suggested Search / Shoot Brief |
|---|---|---:|---|
| Corporate Desert Events & Events Hub | `corporate-desert-event-dubai.jpg` | uses `hero-vip-camp` | Wide landscape shot of an upscale corporate dinner or reception setup in Dubai desert at twilight (`luxury corporate desert dinner setup dubai twilight`) |
| Birthdays & Anniversaries | `birthday-anniversary-desert-dubai.jpg` | uses `hero-private-dinner` | Wide landscape shot of a private desert milestone dinner table with lanterns & florals (`private desert dinner table lanterns dubai sunset`) |
| Desert BBQ Dinner | `desert-bbq-dinner-dubai.jpg` | uses `evening-desert-safari` | Wide landscape shot of an open-air live grill / desert BBQ table in Dubai dunes (`arabian desert bbq dinner grill dubai camp`) |
| Stargazing Desert Dinner | `stargazing-desert-dinner-dubai.jpg` | uses `overnight-desert-safari` | Wide night shot of a lantern-lit desert table or telescope under starry UAE sky (`desert dinner under stars dubai night sky`) |
| Deira Creek Dhow Cruise | `deira-creek-dhow-cruise.jpg` | uses `dhow-cruise-marina` | Wide evening shot of a traditional wooden dhow on Dubai Creek / Al Seef (`dubai creek traditional wooden dhow cruise night`) |
| Quad Bike Tours | `quad-bike-tour.webp` | 800×533 | 2000px+ landscape shot of quad bikes riding Lahbab red dunes (`quad bike atv riding red sand dunes dubai`) |
| Fujairah East Coast Tour | `fujairah-city-tour.webp` | 800×327 | 2000px+ landscape shot of Khor Fakkan / Fujairah coast & Hajar mountains (`fujairah khor fakkan coast hajar mountains uae`) |
| Hot Air Balloon Dubai | `hot-air-balloon.webp` | 800×533 | 2000px+ landscape sunrise shot of hot air balloons over Dubai dunes (`hot air balloon sunrise dubai desert dunes`) |
| Dubai Helicopter Tour | `dubai-helicopter-tour.webp` | 800×522 | 2000px+ aerial landscape view of Palm Jumeirah & Dubai skyline (`palm jumeirah dubai aerial helicopter view`) |
