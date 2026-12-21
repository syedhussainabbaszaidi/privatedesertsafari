import fs from "node:fs";
import path from "node:path";

/** Recursively discover all exported HTML route directories under `out/`. */
function collectHtmlFiles(dir, rel = "") {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === "_next" ||
      entry.name === "404" ||
      entry.name === "assets" ||
      entry.name === "images" ||
      entry.name === "css" ||
      entry.name === "js"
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
let redirectCount = 0;

for (const { route, file } of discovered) {
  const html = fs.readFileSync(file, "utf8");
  if (html.includes('<meta name="pds-redirect" content="true"')) {
    redirectCount++;
    const canonical =
      (html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
        [])[1] || "";
    if (!canonical || canonical.includes("/privatedesertsafari/privatedesertsafari/")) {
      throw new Error(`Invalid redirect canonical on ${route}: ${canonical}`);
    }
    continue;
  }

  canonicalRoutes.push({ route, file });

  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    throw new Error(`${route || "home"} has ${h1Count} H1 tags; expected 1`);
  }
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
  if (canonical.includes("/privatedesertsafari/privatedesertsafari/")) {
    throw new Error(
      `Doubled basePath in canonical on ${route || "home"}: ${canonical}`
    );
  }
  if (html.includes("bootstrap.min.css") || html.includes("three.min.js")) {
    throw new Error(`Legacy asset leaked into ${route || "home"}`);
  }
}

for (const file of ["out/robots.txt", "out/sitemap.xml"]) {
  if (!fs.existsSync(file)) throw new Error(`Missing SEO file: ${file}`);
}

for (const { file } of canonicalRoutes) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(
    /(?:href|src)=["'](\/privatedesertsafari\/[^"'?#]+)(?:[?#][^"']*)?["']/gi
  )) {
    const relative = decodeURIComponent(
      match[1].slice("/privatedesertsafari/".length)
    );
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

console.log(
  `QA PASSED for ALL ${canonicalRoutes.length} canonical routes + ${redirectCount} redirect stubs (0 legacy Bootstrap/Three.js routes remaining).`
);
