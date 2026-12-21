import fs from "node:fs";
import path from "node:path";

const BASE = "/privatedesertsafari";

/** Recursively discover all exported HTML route directories under `out/`. */
function collectHtmlFiles(dir, rel = "") {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === "_next" ||
      entry.name === "404" ||
      entry.name === "images"
    ) {
      continue;
    }
    const full = path.join(dir, entry.name);
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full, nextRel));
    } else if (entry.name === "index.html") {
      results.push({ route: rel, file: full });
    }
  }
  return results;
}

const discovered = collectHtmlFiles("out");
const canonicalRoutes = [];
const redirectRoutes = new Map();
let totalJsonLdBlocks = 0;
let totalImagesChecked = 0;

for (const { route, file } of discovered) {
  const html = fs.readFileSync(file, "utf8");
  if (html.includes('<meta name="pds-redirect" content="true"')) {
    const canonical =
      (html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
        [])[1] || "";
    const refresh =
      (html.match(/<meta[^>]+http-equiv=["']refresh["'][^>]*content=["']0;url=([^"']+)["']/i) ||
        [])[1] || "";
    if (!canonical || canonical.includes(`${BASE}${BASE}/`)) {
      throw new Error(`Invalid redirect canonical on ${route}: ${canonical}`);
    }
    if (!refresh) {
      throw new Error(`Missing refresh target on redirect ${route}`);
    }
    redirectRoutes.set(route, refresh);
    continue;
  }

  canonicalRoutes.push({ route, file });

  // 1. Heading check (exactly one H1)
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    throw new Error(`${route || "home"} has ${h1Count} H1 tags; expected 1`);
  }

  // 2. Title, meta description, canonical, OG tags
  if (!/<title>[^<]+<\/title>/i.test(html)) {
    throw new Error(`Missing title: ${route || "home"}`);
  }
  if (!/<meta[^>]+name=["']description["']/i.test(html)) {
    throw new Error(`Missing meta description: ${route || "home"}`);
  }
  const canonical =
    (html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
      [])[1] || "";
  if (!canonical) {
    throw new Error(`Missing canonical URL: ${route || "home"}`);
  }
  if (canonical.includes(`${BASE}${BASE}/`)) {
    throw new Error(`Doubled basePath in canonical on ${route || "home"}: ${canonical}`);
  }
  for (const og of ["og:title", "og:description", "og:url", "og:type"]) {
    if (!new RegExp(`property=["']${og}["']`, "i").test(html)) {
      throw new Error(`Missing ${og} on ${route || "home"}`);
    }
  }

  // 3. Zero legacy assets
  if (html.includes("bootstrap.min.css") || html.includes("three.min.js")) {
    throw new Error(`Legacy asset leaked into ${route || "home"}`);
  }

  // 4. Image alt text + zero external hotlinked <img>
  for (const imgMatch of html.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = imgMatch[1];
    totalImagesChecked++;
    const src = (attrs.match(/\bsrc=["']([^"']+)["']/i) || [])[1] || "";
    if (/^https?:\/\//i.test(src)) {
      throw new Error(`External hotlinked <img> in ${route || "home"}: ${src}`);
    }
    const ariaHidden = /aria-hidden=["']true["']/i.test(attrs);
    const altMatch = attrs.match(/\balt=["']([^"']*)["']/i);
    if (!ariaHidden && (!altMatch || !altMatch[1].trim())) {
      throw new Error(`Missing or empty alt text on ${route || "home"} for ${src}`);
    }
  }

  // 5. JSON-LD validity
  for (const ldMatch of html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  )) {
    totalJsonLdBlocks++;
    let parsed;
    try {
      parsed = JSON.parse(ldMatch[1]);
    } catch (err) {
      throw new Error(`Invalid JSON-LD on ${route || "home"}: ${err.message}`);
    }
    if (!parsed["@context"] || !parsed["@type"]) {
      throw new Error(`JSON-LD missing @context/@type on ${route || "home"}`);
    }
  }

  // 6. Mobile StickyCTA presence (WhatsApp + Book Now)
  if (!html.includes("wa.me/971556595007") || !html.includes(`${BASE}/book-now/`)) {
    throw new Error(`Missing WhatsApp or Book Now CTA on ${route || "home"}`);
  }
}

// 7. Redirect target validation & loop check
for (const [from, to] of redirectRoutes.entries()) {
  if (!to.startsWith(`${BASE}/`)) {
    throw new Error(`Redirect ${from} points outside basePath: ${to}`);
  }
  const cleanTarget = to.slice(BASE.length).split("#")[0].replace(/^\/+|\/+$/g, "");
  if (redirectRoutes.has(cleanTarget)) {
    throw new Error(`Redirect loop/chain detected: ${from} -> ${cleanTarget}`);
  }
  const targetFile = cleanTarget ? `out/${cleanTarget}/index.html` : "out/index.html";
  if (!fs.existsSync(targetFile)) {
    throw new Error(`Redirect ${from} points to missing target: ${to}`);
  }
}

// 8. robots.txt & sitemap.xml
for (const file of ["out/robots.txt", "out/sitemap.xml"]) {
  if (!fs.existsSync(file)) throw new Error(`Missing SEO file: ${file}`);
}

// 9. Every internal href/src resolves
for (const { file } of canonicalRoutes) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(
    /(?:href|src)=["'](\/privatedesertsafari\/[^"'?#]+)(?:[?#][^"']*)?["']/gi
  )) {
    const relative = decodeURIComponent(match[1].slice(`${BASE}/`.length));
    const direct = `out/${relative}`;
    const target = /\.[a-z0-9]{2,5}$/i.test(relative)
      ? direct
      : `${direct.replace(/\/$/, "")}/index.html`;
    if (!fs.existsSync(target)) {
      throw new Error(`Broken local URL in ${file}: ${match[1]}`);
    }
  }
}

const sitemap = fs.readFileSync("out/sitemap.xml", "utf8");
const urlCount = (sitemap.match(/<url>/g) || []).length;
if (urlCount !== canonicalRoutes.length) {
  throw new Error(
    `Sitemap has ${urlCount} URLs; expected ${canonicalRoutes.length}`
  );
}

// 10. Optimised image stats
const optFiles = fs.readdirSync("out/images/opt");
const optBytes = optFiles.reduce(
  (sum, f) => sum + fs.statSync(path.join("out/images/opt", f)).size,
  0
);
const maxOptKB = Math.round(
  Math.max(...optFiles.map((f) => fs.statSync(path.join("out/images/opt", f)).size)) / 1024
);

console.log(
  `QA PASSED: ${canonicalRoutes.length} canonical routes, ${redirectRoutes.size} redirects (0 loops/404s), ${totalImagesChecked} images checked (0 hotlinks, 0 missing alts), ${totalJsonLdBlocks} valid JSON-LD blocks.`
);
console.log(
  `Optimised WebP bundle: ${optFiles.length} variants, ${(optBytes / 1024 / 1024).toFixed(2)} MB total (largest variant: ${maxOptKB} KB).`
);
