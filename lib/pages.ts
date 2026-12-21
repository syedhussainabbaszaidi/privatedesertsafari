import fs from "node:fs";
import path from "node:path";
import { TOUR_PRICING, MENU_PRICE_OVERRIDES } from "./tour-pricing";
import { enhanceTourPage } from "./experience-enhancer";
import { ACTIVE_REDIRECT_SLUGS } from "@/data/redirects";

const contentDir = path.join(process.cwd(), "content");
export type PageData = { slug: string; title: string; description: string; html: string; scripts: { src?: string; code?: string }[] };

function decode(value: string) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function getFile(slug: string) {
  const file = slug ? slug + ".html" : "index.html";
  return path.join(contentDir, file);
}
export const MIGRATED_SLUGS = new Set<string>([
  "",
  "luxury-desert-dining-dubai",
  "private-desert-dinner-dubai",
  "romantic-desert-dinner-dubai",
  "desert-proposal-dinner-dubai",
  "desert-bbq-dinner-dubai",
  "stargazing-desert-dinner-dubai",
  "vip-desert-camp-dining-dubai",
  "desert-events-dubai",
  "birthday-anniversary-desert-dinner-dubai",
  "desert-weddings-dubai",
  "corporate-desert-events-dubai",
  "gala-dinner-dubai",
  "desert-adventures-dubai",
  "evening-desert-safari",
  "morning-desert-safari",
  "overnight-desert-safari",
  "hummer-desert-safari",
  "quad-bike-ride",
  "buggy-ride",
  "hot-air-balloon-dubai",
  "dubai-helicopter-skyline-tour",
  "uae-tours-cruises",
  "dubai-city-tour",
  "abu-dhabi-city-tour",
  "hatta-dam-tour",
  "fujairah-east-coast-tour",
  "marina-cruise-dinner",
  "deira-cruise-dinner",
  "tickets",
]);

export function getAllSlugs() {
  return fs
    .readdirSync(contentDir)
    .filter(
      (file) =>
        file.endsWith(".html") &&
        file !== "christmas-offers.html" &&
        file !== "offers.html"
    )
    .map((file) => (file === "index.html" ? [] : [file.replace(/\.html$/, "")]))
    .filter((slug) => slug.length === 0 || !ACTIVE_REDIRECT_SLUGS.has(slug.join("/")));
}

export function getLegacySlugs() {
  return getAllSlugs().filter(
    (slug) =>
      slug.length > 0 &&
      !MIGRATED_SLUGS.has(slug.join("/")) &&
      !ACTIVE_REDIRECT_SLUGS.has(slug.join("/"))
  );
}
export function getPage(slug: string): PageData | null {
  const file = getFile(slug);
  if (!fs.existsSync(file)) return null;
  const source = fs.readFileSync(file, "utf8");
  const title = decode((source.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [,"Private Desert Safari Dubai"])[1].trim()).replace(/Private Desert Safari(?: LLC)?/gi, "Private Desert Safari");
  const description = decode((source.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) || [,"Explore Dubai tours and experiences with Private Desert Safari."])[1])
    .replace(/free 4x4 hotel pickup/gi, "tour-specific pickup options")
    .replace(/DTCM[- ](?:licensed|certified)/gi, "experienced local")
    .replace(/4\.9\s*\/\s*5|4\.9★\s*Rated/gi, "guest-first service")
    .replace(/20,000\+\s*(?:happy guests|guests|international travelers)/gi, "guests from around the world");
  const headMatch = source.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const bodyMatch = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  // Legacy pages keep page-specific responsive CSS in <head>. Preserve those
  // styles when moving the body markup into the Next.js page container.
  const headStyles = slug === "christmas-offers"
    ? ""
    : headMatch
      ? Array.from(headMatch[1].matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi), match => match[0]).join("\n")
      : "";
  let html = (headStyles ? headStyles + "\n" : "") + (bodyMatch ? bodyMatch[1] : source);
  // Keep About and Contact pages available, but remove them from desktop and mobile header navigation.
  const removeHeaderLinks = (markup: string) => markup.replace(
    /<a\b(?=[^>]*\bhref=["'](?:about|contact)\.html(?:[?#][^"']*)?["'])[^>]*>[\s\S]*?<\/a>/gi,
    ""
  );
  html = html.replace(/(<nav\b[^>]*>)([\s\S]*?)(<\/nav>)/gi, (_match, open, inner, close) => open + removeHeaderLinks(inner) + close);
  html = html.replace(/(<aside\b(?=[^>]*\bid=["']mobileDrawer["'])[^>]*>)([\s\S]*?)(<\/aside>)/gi, (_match, open, inner, close) => open + removeHeaderLinks(inner) + close);
  // Add a page-specific visual treatment to every redesigned experience page.
  // Photography is sourced from Unsplash images published under the Unsplash License.
  const visualSets: Record<string, { hero: string; images: { src: string; alt: string; caption: string }[] }> = {
    dining: {
      hero: "https://images.unsplash.com/photo-1752857015560-d5c05b3f7ecb?auto=format&fit=crop&w=2200&q=85",
      images: [
        { src: "https://images.unsplash.com/photo-1781184307914-00ea8c9b3f6f?auto=format&fit=crop&w=1200&q=85", alt: "Elegant outdoor dining table styled with candles and flowers", caption: "Thoughtful table styling" },
        { src: "https://images.unsplash.com/photo-1774509621816-8c097e4f2d88?auto=format&fit=crop&w=1200&q=85", alt: "Candlelit fine dining table setting for an evening celebration", caption: "Candlelit details" },
        { src: "https://images.unsplash.com/photo-1763535375949-7055412bd678?auto=format&fit=crop&w=1200&q=85", alt: "Golden Dubai desert dunes at sunset", caption: "Golden-hour atmosphere" }
      ]
    },
    romance: {
      hero: "https://images.unsplash.com/photo-1767961054378-4092dbeb7c3b?auto=format&fit=crop&w=2200&q=85",
      images: [
        { src: "https://images.unsplash.com/photo-1774509621816-8c097e4f2d88?auto=format&fit=crop&w=1200&q=85", alt: "Intimate candlelit table setting", caption: "An intimate setting" },
        { src: "https://images.unsplash.com/photo-1781184307914-00ea8c9b3f6f?auto=format&fit=crop&w=1200&q=85", alt: "Outdoor celebration table with floral details", caption: "Personal touches" },
        { src: "https://images.unsplash.com/photo-1783579192602-7d8082f042a0?auto=format&fit=crop&w=1200&q=85", alt: "Soft pastel light across Dubai desert dunes", caption: "Desert at dusk" }
      ]
    },
    camp: {
      hero: "https://images.unsplash.com/photo-1763535375949-7055412bd678?auto=format&fit=crop&w=2200&q=85",
      images: [
        { src: "https://images.unsplash.com/photo-1648647954806-4cd47df0a3e5?auto=format&fit=crop&w=1200&q=85", alt: "Outdoor deck and dining furniture in Dubai desert reserve", caption: "Open-air dining" },
        { src: "https://images.unsplash.com/photo-1767961054378-4092dbeb7c3b?auto=format&fit=crop&w=1200&q=85", alt: "Lantern-lit outdoor table setting", caption: "Warm evening light" },
        { src: "https://images.unsplash.com/photo-1783579192602-7d8082f042a0?auto=format&fit=crop&w=1200&q=85", alt: "Expansive desert ridges at twilight", caption: "The desert beyond" }
      ]
    },
    safari: {
      hero: "https://images.unsplash.com/photo-1763535375949-7055412bd678?auto=format&fit=crop&w=2200&q=85",
      images: [
        { src: "https://images.unsplash.com/photo-1783579192602-7d8082f042a0?auto=format&fit=crop&w=1200&q=85", alt: "Layered sand dunes in the Dubai desert", caption: "The open dunes" },
        { src: "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?auto=format&fit=crop&w=1200&q=85", alt: "Golden desert light at sunset", caption: "Golden-hour drive" },
        { src: "https://images.unsplash.com/photo-1648647954806-4cd47df0a3e5?auto=format&fit=crop&w=1200&q=85", alt: "Outdoor setting in Dubai Desert Conservation Reserve", caption: "A quiet desert pause" }
      ]
    },
    balloon: {
      hero: "https://images.unsplash.com/photo-1783579192602-7d8082f042a0?auto=format&fit=crop&w=2200&q=85",
      images: [
        { src: "https://images.unsplash.com/photo-1763535375949-7055412bd678?auto=format&fit=crop&w=1200&q=85", alt: "Sunrise tones across a desert horizon", caption: "First light" },
        { src: "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?auto=format&fit=crop&w=1200&q=85", alt: "Warm sun over desert sand", caption: "A wide-open horizon" },
        { src: "https://images.unsplash.com/photo-1783579192602-7d8082f042a0?auto=format&fit=crop&w=1200&q=85", alt: "Pastel desert ridges at dawn", caption: "A new perspective" }
      ]
    }
  };
  const visualCategory = /proposal|romantic|birthday|anniversary|wedding|celebration|gala/i.test(slug) ? "romance"
    : /dining|dinner|bbq/i.test(slug) ? "dining"
    : /camp|stargazing|overnight/i.test(slug) ? "camp"
    : /balloon|sunrise/i.test(slug) ? "balloon"
    : /safari|camel|buggy|quad|dune|hummer|vip|family/i.test(slug) ? "safari"
    : "";
  const visualSet = visualCategory ? visualSets[visualCategory] : null;
  // Use the site's own compressed UAE experience photography instead of unrelated stock images.
  if (visualSet) {
    const local = (file: string) => "/privatedesertsafari/assets/images/tours/" + file;
    const localSets: Record<string, { hero: string; images: { src: string; alt: string; caption: string }[] }> = {
      dining: { hero: local("vip-desert-safari.webp"), images: [
        { src: local("vip-desert-safari.webp"), alt: "Private VIP desert camp set among Dubai's golden dunes", caption: "A private desert setting" },
        { src: local("overnight-desert-safari.webp"), alt: "Desert camp prepared for an overnight experience beneath the stars", caption: "An evening beneath the stars" },
        { src: local("evening-desert-safari.webp"), alt: "Golden-hour desert safari landscape in Dubai", caption: "Golden-hour in the dunes" }
      ]},
      romance: { hero: local("vip-desert-safari.webp"), images: [
        { src: local("vip-desert-safari.webp"), alt: "Private desert camp for a special occasion", caption: "A private setting" },
        { src: local("overnight-desert-safari.webp"), alt: "Desert camp after sunset", caption: "After sunset" },
        { src: local("evening-desert-safari.webp"), alt: "Dubai desert dunes in warm evening light", caption: "The desert at dusk" }
      ]},
      camp: { hero: local("overnight-desert-safari.webp"), images: [
        { src: local("overnight-desert-safari.webp"), alt: "Overnight desert safari camp", caption: "Stay beneath the night sky" },
        { src: local("vip-desert-safari.webp"), alt: "VIP desert camp in Dubai", caption: "Private camp comfort" },
        { src: local("evening-desert-safari.webp"), alt: "Evening desert safari dunes", caption: "The open desert" }
      ]},
      safari: { hero: local("evening-desert-safari.webp"), images: [
        { src: local("evening-desert-safari.webp"), alt: "Evening desert safari in Dubai", caption: "Golden-hour safari" },
        { src: local("premium-red-dunes-safari.webp"), alt: "Premium red dunes safari landscape", caption: "The red dunes" },
        { src: local("camel-desert-safari.webp"), alt: "Camel desert safari experience", caption: "A classic desert journey" }
      ]},
      balloon: { hero: local("hot-air-balloon-800.webp"), images: [
        { src: local("hot-air-balloon-800.webp"), alt: "Hot air balloon experience over the Dubai desert", caption: "A sunrise perspective" },
        { src: local("sunrise-desert-safari.webp"), alt: "Sunrise over Dubai desert dunes", caption: "First light" },
        { src: local("evening-desert-safari.webp"), alt: "Desert landscape in warm evening light", caption: "The desert horizon" }
      ]}
    };
    const localSet = localSets[visualCategory];
    if (localSet) { visualSet.hero = localSet.hero; visualSet.images = localSet.images; }
  }
  if (visualSet && html.includes('class="experience-page"') && html.includes('class="ex-hero"') && slug === "__legacy-gallery-disabled__") {
    const visualStyle = '<style id="pds-page-visuals">.experience-page .ex-hero:before{background-image:linear-gradient(90deg,rgba(12,9,7,.88),rgba(12,9,7,.48) 58%,rgba(12,9,7,.16)),url("' + visualSet.hero + '")!important;background-position:center 52%!important;background-size:cover!important}.pds-photo-gallery{padding:58px 0 20px;background:#f7f2e9}.pds-photo-gallery .pds-gallery-head{max-width:780px;margin:0 auto 24px;text-align:center}.pds-photo-gallery .pds-gallery-head span{font:800 10px Outfit,Arial,sans-serif;letter-spacing:.2em;color:#a47a42;text-transform:uppercase}.pds-photo-gallery .pds-gallery-head h2{font:400 clamp(30px,4vw,44px)/1.08 Georgia,serif;color:#241a12;margin:12px 0}.pds-photo-gallery .pds-gallery-grid{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:14px}.pds-photo-gallery figure{position:relative;margin:0;min-height:245px;overflow:hidden;border-radius:5px;background:#21170f}.pds-photo-gallery figure:first-child{min-height:310px}.pds-photo-gallery img{display:block;width:100%;height:100%;min-height:inherit;object-fit:cover;transition:transform .65s ease}.pds-photo-gallery figure:hover img{transform:scale(1.045)}.pds-photo-gallery figcaption{position:absolute;left:0;right:0;bottom:0;padding:36px 16px 14px;background:linear-gradient(transparent,#100d0be0);color:#fff8ed;font:400 18px Georgia,serif}@media(max-width:767px){.pds-photo-gallery{padding:36px 0 8px}.pds-photo-gallery .pds-gallery-grid{grid-template-columns:1fr 1fr;gap:9px}.pds-photo-gallery figure,.pds-photo-gallery figure:first-child{min-height:170px}.pds-photo-gallery figure:first-child{grid-column:1/-1;min-height:220px}.pds-photo-gallery figcaption{font-size:15px;padding:30px 11px 10px}}</style>';
    const visualGallery = '<section class="pds-photo-gallery" aria-label="Experience photography"><div class="container"><div class="pds-gallery-head"><span>THE EXPERIENCE IN PICTURES</span><h2>See the details that make the evening.</h2></div><div class="pds-gallery-grid">' + visualSet.images.map(item => '<figure><img src="' + item.src + '" alt="' + item.alt + '" loading="lazy" decoding="async"><figcaption>' + item.caption + '</figcaption></figure>').join("") + '</div></div></section>';
    const cardPhotos = [
      visualSet.hero, visualSet.images[0].src, visualSet.images[1].src,
      visualSet.images[2].src,
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1519225421980-888cb4f4f6a5?auto=format&fit=crop&w=1000&q=85"
    ];
    let cardIndex = 0;
    html = html.replace(/(<a\\b[^>]*class=["'][^"']*\\bex-related-card\\b[^"']*["'][^>]*>)/gi, (tag) => {
      const photo = cardPhotos[cardIndex++ % cardPhotos.length];
      return tag + '<img class="pds-related-card-image" src="' + photo + '" alt="" loading="lazy" decoding="async" aria-hidden="true">';
    });
    html = html.replace(/<section class="ex-content">/i, visualGallery + '<section class="ex-content">');
    html = html.replace(/<style id="pds-page-visuals">[\s\S]*?<\/style>/i, "");
    const cardStyles = '<style id="pds-card-image-system">.ex-related-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:16px!important}.ex-related-card{position:relative!important;isolation:isolate!important;overflow:hidden!important;min-height:255px!important;justify-content:flex-end!important;padding:22px!important;border:1px solid #d8ad6855!important;border-radius:5px!important;background:#1b140f!important;box-shadow:0 14px 36px #0002!important}.ex-related-card:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#100b08ed 0%,#100b0860 55%,#100b0810 100%)!important}.ex-related-card .pds-related-card-image{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover!important;transition:transform .7s ease}.ex-related-card:hover .pds-related-card-image{transform:scale(1.06)}.ex-related-card>span,.ex-related-card>strong,.ex-related-card>i{position:relative;z-index:1}.ex-related-card>strong{font-size:clamp(20px,2vw,26px)!important;text-shadow:0 2px 12px #0008}.ex-related-card>span{color:#f0d49e!important}.ex-related-card>i{color:#f0d49e!important}@media(max-width:767px){.ex-related-grid{grid-template-columns:1fr 1fr!important;gap:10px!important}.ex-related-card{min-height:205px!important;padding:15px!important}.ex-related-card>strong{font-size:19px!important}}@media(max-width:420px){.ex-related-grid{grid-template-columns:1fr!important}.ex-related-card{min-height:190px!important}}</style>';
    html = visualStyle + cardStyles + html;
  }
  const scripts: { src?: string; code?: string }[] = [];
  const activitySlugs = new Set(["evening-desert-safari", "buggy-ride", "quad-bike-ride", "marina-cruise-dinner", "tickets"]);

  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_all, attrs, code) => {
    const src = (attrs.match(/src=["']([^"']+)["']/i) || [])[1];
    const type = (attrs.match(/type=["']([^"']+)["']/i) || [])[1] || "";
    if (type.toLowerCase() !== "application/ld+json") {
      if (src) {
        // The five refreshed activity pages use native motion; do not load GSAP or ScrollTrigger there.
        if (activitySlugs.has(slug) && /(?:gsap|ScrollTrigger)(?:\.min)?\.js(?:[?#].*)?$/i.test(src)) return "";
        scripts.push({ src });
      }
      else if (code.trim()) scripts.push({ code });
    }
    return "";
  });
  html = html.replace(/<a\b(?=[^>]*class=["'][^"']*\bwafab-pill\b[^"']*["'])[^>]*>[\s\S]*?<\/a>/gi, "");
  // Use the homepage navigation as the single source of truth on every route.
  const homeSource = fs.readFileSync(path.join(contentDir, "index.html"), "utf8");
  const homeBody = (homeSource.match(/<body[^>]*>([\s\S]*?)<\/body>/i) || [,""])[1];
  const homeTopbar = (homeBody.match(/<!-- Dark Espresso Topbar -->[\s\S]*?(?=<!-- Sticky Dark Espresso Header)/i) || [])[0];
  const homeHeader = ((homeBody.match(/<header\b[\s\S]*?<\/header>/i) || [])[0] || "").replace(/<a\b(?=[^>]*\bhref=["\x27](?:about|contact)\.html(?:[?#][^"\x27]*)?["\x27])[^>]*>[\s\S]*?<\/a>/gi, "");
  const homeDrawer = ((homeBody.match(/<aside\b[^>]*id=["']mobileDrawer["'][\s\S]*?<\/aside>/i) || [])[0] || "").replace(/<a\b(?=[^>]*\bhref=["'](?:about|contact)\.html(?:[?#][^"']*)?["'])[^>]*>[\s\S]*?<\/a>/gi, "");
  const homeFooter = (homeBody.match(/<footer\b[\s\S]*?<\/footer>/i) || [])[0];
  // Inject the shared site chrome even when a legacy landing page has none.
  if (homeTopbar) {
    const topbarOnly = homeTopbar.replace(/^\s*<!-- Dark Espresso Topbar -->\s*/i, "");
    if (/<!-- Dark Espresso Topbar -->[\s\S]*?(?=<header\b)/i.test(html)) {
      html = html.replace(/<!-- Dark Espresso Topbar -->[\s\S]*?(?=<header\b)/i, homeTopbar + "\n");
    } else if (/<div\b[^>]*class=["'][^"']*topbar[^"']*["'][\s\S]*?(?=<header\b)/i.test(html)) {
      html = html.replace(/<div\b[^>]*class=["'][^"']*topbar[^"']*["'][\s\S]*?(?=<header\b)/i, topbarOnly + "\n");
    } else {
      const headerPos = html.search(/<header\b/i);
      html = headerPos >= 0 ? html.slice(0, headerPos) + topbarOnly + "\n" + html.slice(headerPos) : topbarOnly + "\n" + html;
    }
  }
  if (homeHeader) {
    if (/<header\b[\s\S]*?<\/header>/i.test(html)) html = html.replace(/<header\b[\s\S]*?<\/header>/i, homeHeader);
    else {
      const drawerPos = html.search(/<div\b[^>]*id=["']drawerScrim["']/i);
      const at = drawerPos >= 0 ? drawerPos : html.search(/<main\b/i);
      html = at >= 0 ? html.slice(0, at) + homeHeader + "\n" + html.slice(at) : homeHeader + "\n" + html;
    }
  }
  if (homeDrawer) {
    if (/<aside\b[^>]*id=["']mobileDrawer["'][\s\S]*?<\/aside>/i.test(html)) html = html.replace(/<aside\b[^>]*id=["']mobileDrawer["'][\s\S]*?<\/aside>/i, homeDrawer);
    else {
      const footerPos = html.search(/<footer\b/i);
      const at = footerPos >= 0 ? footerPos : html.search(/<main\b/i);
      html = at >= 0 ? html.slice(0, at) + homeDrawer + "\n" + html.slice(at) : homeDrawer + "\n" + html;
    }
  }
  if (homeFooter) {
    if (/<footer\b[\s\S]*?<\/footer>/i.test(html)) html = html.replace(/<footer\b[\s\S]*?<\/footer>/i, homeFooter);
    else {
      const floatPos = html.search(/<a\b[^>]*class=["'][^"']*wafab-pill/i);
      const at = floatPos >= 0 ? floatPos : html.length;
      html = html.slice(0, at) + homeFooter + "\n" + html.slice(at);
    }
  }
  // Route named package links to their own dedicated landing pages.
  const variantLinkRules: [RegExp, string][] = [
    [/private[^<]*family|private desert safari/i, "private-desert-safari-family"],
    [/premium red dunes/i, "premium-red-dunes-safari"],
    [/vip desert safari|vip safari/i, "vip-desert-safari"],
    [/family desert safari/i, "family-desert-safari-dubai"],
    [/sunrise desert safari|sunrise safari/i, "sunrise-desert-safari-dubai"],
    [/camel desert safari/i, "camel-desert-safari-dubai"],
    [/red dunes[^<]*camel|red dunes & camel/i, "red-dunes-camel-safari"],
    [/extreme dune bashing/i, "extreme-dune-bashing-adventure"],
    [/desert safari[^<]*quad bike|quad bike[^<]*combo/i, "desert-safari-quad-bike-combo"],
    [/quad bike open desert|open desert quad/i, "quad-bike-open-desert-tour"],
    [/raptor 700cc (?:yamaha )?ride/i, "raptor-700cc-yamaha-ride"],
    [/dune buggy dubai adventure/i, "dune-buggy-dubai-adventure"],
    [/ferrari world/i, "ferrari-world-abu-dhabi"],
    [/yas waterworld/i, "yas-waterworld-abu-dhabi"],
    [/louvre/i, "louvre-museum-abu-dhabi"],
    [/warner bros/i, "warner-bros-world-abu-dhabi"],
    [/helicopter skyline/i, "dubai-helicopter-skyline-tour"],
    [/hot air balloon/i, "hot-air-balloon-dubai"],
    [/full.day city tour/i, "dubai-full-day-city-tour"],
    [/abu dhabi grand city/i, "abu-dhabi-grand-city-tour"],
    [/fossil dunes[^<]*salt lake/i, "fossil-dunes-salt-lake-tour"]
  ];
  html = html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (all, attrs: string, inner: string) => {
    const label = inner.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    const match = variantLinkRules.find(([pattern]) => pattern.test(label));
    if (!match) return all;
    const nextAttrs = attrs.replace(/\bhref=(["'])[^"']*\1/i, 'href="' + match[1] + '.html"');
    return "<a" + nextAttrs + ">" + inner + "</a>";
  });

  html = html.replace(/href=(["'])index\.html((?:[?#][^"']*)?)\1/gi, 'href="/privatedesertsafari/$2"');
  html = html.replace(/href=(["'])(?!https?:|mailto:|tel:|#|javascript:)([^"'#?]+)\.html((?:[?#][^"']*)?)\1/gi, (_m, q, name, suffix) => 'href="/privatedesertsafari/' + name.replace(/^\.\//, "") + '/' + suffix + '"');
  html = html.replace(/((?:src|href)=["'])assets\//gi, "$1/privatedesertsafari/assets/");
  html = html.replace(/((?:src|href)=["'])css\//gi, "$1/privatedesertsafari/css/");
  html = html.replace(/((?:src|href)=["'])js\//gi, "$1/privatedesertsafari/js/");
  html = html.replace(/url\((["']?)assets\//gi, "url($1/privatedesertsafari/assets/");
  // Christmas-only presentation additions; all original booking content and URLs stay intact.
  if (slug === "christmas-offers") {
    const countdown = `<section class="christmas-countdown" aria-label="Christmas offer countdown">
      <h2>Offer Ends In</h2>
      <div class="countdown-grid">
        <div class="countdown-unit"><strong data-countdown-days>00</strong><span>Days</span></div>
        <div class="countdown-unit"><strong data-countdown-hours>00</strong><span>Hours</span></div>
        <div class="countdown-unit"><strong data-countdown-minutes>00</strong><span>Minutes</span></div>
        <div class="countdown-unit"><strong data-countdown-seconds>00</strong><span>Seconds</span></div>
      </div>
      <p class="countdown-hurry">Hurry! Limited Seats Available</p>
    </section>`;
    html = html.replace('<main class="section" id="offers">', countdown + '<main class="section" id="offers">');
    html = html.replace('</div></main>\n<section class="section" style="padding-top:0">', '</div></main><div class="christmas-mid-marquee" aria-hidden="true">🎅 MERRY CHRISTMAS ✦ 🎄 HAPPY NEW YEAR ✦ 🎁 MERRY CHRISTMAS ✦ 🎄 HAPPY NEW YEAR</div>\n<section class="section" style="padding-top:0">');
  }
  // Apply the central catalogue to shared navigation and booking form prices.
  for (const [label, price] of Object.entries(MENU_PRICE_OVERRIDES)) {
    const start = html.indexOf("<b>" + label + "</b><span>From AED ");
    if (start >= 0) {
      const valueStart = start + ("<b>" + label + "</b><span>From AED ").length;
      const valueEnd = html.indexOf("</span>", valueStart);
      if (valueEnd > valueStart) html = html.slice(0, valueStart) + price + html.slice(valueEnd);
    }
  }
  if (slug === "book-now") {
    for (const item of TOUR_PRICING) {
      const optionName = item.name.replace(/&/g, "&amp;");
      const start = html.indexOf('<option value="' + optionName + '">');
      if (start >= 0) {
        const end = html.indexOf("</option>", start);
        if (end > start) {
          const option = html.slice(start, end);
          html = html.slice(0, start) + option.replace(/\(AED\s+\d+\)/, "(AED " + item.priceAED + ")") + html.slice(end);
        }
      }
    }
  }
  const catalogItem = TOUR_PRICING.find(item => item.slug === slug);
  if (catalogItem) {
    html = html.replace(/Indicative starting rate: AED\s+\d+/i, "Indicative starting rate: AED " + catalogItem.priceAED);
    html = html.replace(/(<span class="tc-price"><small>From<\/small>\s*)AED\s+\d+(<\/span>)/i, "$1AED " + catalogItem.priceAED + "$2");
  }
  // Global header wording must not promise complimentary transfers on every product.
  html = html.replace(/Free 4x4(?: Hotel)? Pickup(?: in Dubai)?/gi, "Pickup options vary by tour");
  html = html.replace(/Free 4x4 hotel pickup/gi, "Pickup options vary by tour");
  html = html.replace(/Free 4x4 Pickup/gi, "Pickup options vary by tour");
  html = html.replace(/(?:Complimentary|Free) (?:Dubai )?hotel pickup (?:is )?included (?:on|in) all tours/gi, "Pickup arrangements vary by tour and location");
  html = html.replace(/pickup is included on all tours/gi, "pickup availability depends on the selected tour and location");
  html = html.replace(/free 4x4 hotel pickup across Dubai &amp; Sharjah/gi, "pickup options vary by tour and location");
  html = html.replace(/free 4x4 hotel pickup, licensed safari drivers/gi, "tour-specific pickup options and experienced local teams");
  html = html.replace(/licensed safari drivers/gi, "experienced local safari teams");
  html = html.replace(/verified traveler rating/gi, "guest support");
  // Clarify the displayed rate basis before customers submit a booking.
  html = html.replace(/(<span class="tc-price"[\s\S]*?<\/span>)/gi, '$1<small class="price-basis-note">Final quote confirms whether the rate is per person or per vehicle before payment.</small>');
  // Remove blanket licence claims and unverified driver eligibility promises.
  html = html.replace(/NO DRIVING LICEN[CS]E NEEDED/gi, "DRIVER REQUIREMENTS APPLY");
  html = html.replace(/No driving licen[cs]e (?:is )?needed/gi, "Driver age and licence requirements depend on the selected vehicle");
  html = html.replace(/without (?:a )?driving licen[cs]e/gi, "subject to the activity operator's driver eligibility rules");
  html = html.replace(/No licen[cs]e required/gi, "Driver eligibility rules apply");
  html = html.replace(/No licen[cs]e needed/gi, "Driver eligibility rules apply");
  html = html.replace(/No (?:driving )?licen[cs]e(?: is)? (?:needed|required)/gi, "Driver eligibility rules apply");
  html = html.replace(/No driving licen[cs]e required/gi, "Driver eligibility rules apply");
  html = html.replace(/licensed driver/gi, "experienced driver");
  html = html.replace(/licensed guides?/gi, "experienced guides");
  html = html.replace(/Licensed UAE Operator/gi, "Dubai Tour Experiences");
  html = html.replace(/licensed guide/gi, "local guide");
  html = html.replace(/DTCM/gi, "local tourism");
  html = html.replace(/Complimentary Dubai hotel pickup included/gi, "Pickup arrangements are confirmed for your selected package and location");
  if (["buggy-ride", "quad-bike-ride", "dune-buggy-dubai-adventure", "desert-safari-quad-bike-combo", "quad-bike-open-desert-tour", "raptor-700cc-yamaha-ride"].includes(slug)) {
    const safety = '<section class="sec" aria-labelledby="activity-safety"><div class="container"><div class="why" style="background:var(--paper-alt);border-left:4px solid var(--gold);padding:1.25rem;border-radius:12px"><h2 id="activity-safety">Activity eligibility &amp; safety</h2><p>Driver minimum age, valid driving-licence requirements, passenger age/height limits and vehicle eligibility vary by activity and operator. Confirm the exact rules before paying. Please tell our team about pregnancy, back or neck problems, heart conditions or other relevant medical concerns before booking. Wear the supplied safety equipment and follow the marshal’s instructions throughout the ride.</p></div></div></section>';
    html = html.replace(/(<\/main>)/i, safety + "$1");
  }

  // Use the direct WhatsApp destination consistently; avoid third-party short-link redirects.
  html = html.replace(/https:\/\/wa\.link\/8fte4f/gi, "https://wa.me/971556595007?text=Hello%20Smart%20Point%20Tourism%2C%20I%20would%20like%20to%20enquire%20about%20your%20UAE%20tours.");
  // Remove unverified licence and guest-rating claims until the operator supplies verifiable details.
  html = html.replace(/DTCM[- ](?:licensed|certified|certified drivers|licensed operator)/gi, "experienced local");
  html = html.replace(/4\.9\s*\/\s*5|4\.9★\s*Rated/gi, "Guest-first service");
  html = html.replace(/20,000\+\s*(?:happy guests|guests|international travelers)/gi, "guests from around the world");
  // Keep copyright current for the current audit year.
  html = html.replace(/©\s*2025/gi, "© 2026");

  // Policy pages and the evergreen offers route share the homepage navigation/footer.
  if (slug === "contact") {
    const map = '<section class="sec"><div class="container"><h2>Find our Dubai office</h2><p>Al Zarooni Building, Office #02, 34A St, Hor Al Anz, Dubai, UAE</p><div style="border-radius:16px;overflow:hidden;min-height:320px"><iframe title="Private Desert Safari Dubai office map" src="https://www.google.com/maps?q=Al+Zarooni+Building,+Office+02,+34A+St,+Hor+Al+Anz,+Dubai&output=embed" width="100%" height="320" style="border:0" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></section>';
    html = html.replace(/(<\/main>)/i, map + "$1");
  }
  if (slug === "offers") {
    html = html.replace(/Christmas/g, "Seasonal");
    html = html.replace(/christmas/gi, "seasonal");
    html = html.replace(/Make this Seasonal<br><em>one to remember\.<\/em>/i, "Explore our latest<br><em>UAE tour offers.</em>");
    html = html.replace(/Offer Ends In/g, "Ask About Current Offers");
    html = html.replace(/Hurry! Limited Seats Available/g, "Availability and rates are confirmed by our team");
  }

  // Add standard FAQ markup to the individual variants so they receive matching FAQ schema.
  if (["vip-desert-safari", "private-desert-safari-family", "premium-red-dunes-safari", "dune-buggy-dubai-adventure", "desert-safari-quad-bike-combo", "quad-bike-open-desert-tour", "raptor-700cc-yamaha-ride", "extreme-dune-bashing-adventure", "family-desert-safari-dubai", "red-dunes-camel-safari", "sunrise-desert-safari-dubai", "camel-desert-safari-dubai", "ferrari-world-abu-dhabi", "yas-waterworld-abu-dhabi", "louvre-museum-abu-dhabi", "warner-bros-world-abu-dhabi", "dubai-helicopter-skyline-tour", "hot-air-balloon-dubai", "dubai-full-day-city-tour", "abu-dhabi-grand-city-tour", "fossil-dunes-salt-lake-tour"].includes(slug)) {
    const faq = '<section class="sec"><div class="container"><h2>Frequently asked questions</h2><div class="faq-item"><button class="faq-btn" type="button"><span>How do I confirm the final price?</span></button><div class="faq-body"><div class="faq-inner">Send your date and guest count to our team. Your written quotation will confirm the current price, price basis, inclusions and any additional charges before payment.</div></div></div><div class="faq-item"><button class="faq-btn" type="button"><span>Is hotel pickup included?</span></button><div class="faq-body"><div class="faq-inner">Pickup depends on the selected experience and location. Your written quotation will confirm whether pickup is included or available as an optional transfer.</div></div></div></div></section>';
    html = html.replace(/(<\/main>)/i, faq + "$1");
  }

  html = html.replace(/(<div class="qb-price"[\s\S]*?<\/div>)/gi, "$1<small class=\"price-basis-note\">Price basis confirmed in your written quote.</small>");

  // Defer below-the-fold content imagery while keeping brand marks eager.
  // The hero visual is handled separately with a page-specific preload in the route.
  const primaryHeroSrc = slug === "" ? ((html.match(/<div\b[^>]*class=["'][^"']*\bhc-slide active\b[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*src=["']([^"']+)["']/i) || [])[1] || "") : "";
  html = html.replace(/<img\b([^>]*)>/gi, (_tag, rawAttrs: string) => {
    let attrs = rawAttrs;
    const src = (attrs.match(/\bsrc=["']([^"']+)["']/i) || [])[1] || "";
    const isBrandAsset = /(?:logo|brand|icon|avatar)/i.test(src);
    if (!/\balt\s*=/.test(attrs)) { const label = src.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") || "Private Desert Safari image"; attrs += ' alt="' + label + '"'; }
    const isPrimaryHero = !!primaryHeroSrc && src === primaryHeroSrc;

    if (!/\bdecoding\s*=/.test(attrs)) attrs += ' decoding="async"';
    if (isPrimaryHero) {
      attrs = attrs.replace(/\sloading=["']lazy["']/i, '');
      if (!/\bloading\s*=/.test(attrs)) attrs += ' loading="eager"';
      if (!/\bfetchpriority\s*=/.test(attrs)) attrs += ' fetchpriority="high"';
    } else if (!isBrandAsset && !/\bloading\s*=/.test(attrs)) {
      attrs += ' loading="lazy"';
    }
    return '<img' + attrs + '>';
  });

  // Rebrand all legacy page content and contact destinations consistently.
  html = html.replace(/Smart Point Tourism(?: LLC)?/gi, "Private Desert Safari");
  html = html.replace(/privatedesertsafari\.com/gi, "privatedesertsafari.ae");
  html = html.replace(/smartpointtourism\.com/gi, "privatedesertsafari.ae");
  html = html.replace(/(?:\+971\s*50\s*464\s*7655|971504647655|0504647655)/gi, "+971 55 659 5007");
  html = html.replace(/tel:\+971(?:%20|\s)*50(?:%20|\s)*464(?:%20|\s)*7655/gi, "tel:+971556595007");
  html = html.replace(/https:\/\/wa\.me\/971504647655[^"\s]*/gi, "https://wa.me/971556595007?text=Hello%20Private%20Desert%20Safari%2C%20I%20would%20like%20to%20enquire%20about%20a%20desert%20safari.");
  html = html.replace(/<img[^>]+(?:logo|brand)[^>]*>/gi, '<span class="pds-wordmark" role="img" aria-label="Private Desert Safari"><strong>PRIVATE</strong><span>DESERT SAFARI</span><small>privatedesertsafari.ae</small></span>');
  const pdsBrandStyles = '<style id="pds-brand-system">.pds-wordmark{display:inline-flex;flex-direction:column;justify-content:center;gap:1px;line-height:1.05;text-decoration:none!important;color:#fff!important;white-space:nowrap;letter-spacing:1.4px}.pds-wordmark strong{font-size:clamp(15px,1.5vw,20px);font-weight:850;letter-spacing:2.2px;color:#d7ad69}.pds-wordmark span{font-size:clamp(11px,1.1vw,15px);font-weight:800;letter-spacing:1.8px;color:inherit}.pds-wordmark small{font-size:8px;letter-spacing:1.1px;opacity:.78;color:inherit}@media(max-width:767px){.pds-wordmark strong{font-size:15px}.pds-wordmark span{font-size:11px}}</style>';
  html = pdsBrandStyles + html;
  html = enhanceTourPage(slug, title, description, html, TOUR_PRICING);
  return { slug, title, description, html, scripts };
}
