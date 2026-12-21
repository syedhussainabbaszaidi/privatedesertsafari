import fs from "node:fs";

const allDirs = [""];
for (const entry of fs.readdirSync("out", { withFileTypes: true })) {
  if (
    entry.isDirectory() &&
    entry.name !== "404" &&
    fs.existsSync(`out/${entry.name}/index.html`)
  ) {
    allDirs.push(entry.name);
  }
}

const routes = [];
let redirectCount = 0;

for (const route of allDirs) {
  const file = route ? `out/${route}/index.html` : "out/index.html";
  if (!fs.existsSync(file)) throw new Error(`Missing exported route: ${file}`);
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
  routes.push(route);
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
    throw new Error(`Doubled basePath in canonical on ${route || "home"}: ${canonical}`);
  }
}

for (const file of ["out/robots.txt", "out/sitemap.xml"]) {
  if (!fs.existsSync(file)) throw new Error(`Missing SEO file: ${file}`);
}

const htmlFiles = routes.map((r) => (r ? `out/${r}/index.html` : "out/index.html"));
for (const file of htmlFiles) {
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
if (urlCount !== routes.length) {
  throw new Error(`Sitemap has ${urlCount} URLs; expected ${routes.length}`);
}

const homeHtml = fs.readFileSync("out/index.html", "utf8");
const homeCanonical =
  (homeHtml.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
    [])[1] || "";
const homeHasHotlink = homeHtml.includes("desertdinnerdubai.com");
const homeHasBootstrap = homeHtml.includes("bootstrap.min.css");
const homeHasThree = homeHtml.includes("three.min.js");

console.log(`QA PASSED for ${routes.length} canonical routes + ${redirectCount} redirect stubs.`);
console.log(`Home canonical: ${homeCanonical}`);
console.log(`Home HTML size: ${Math.round(homeHtml.length / 1024)} KB`);
console.log(
  `Home checks -> hotlink=${homeHasHotlink}, bootstrap=${homeHasBootstrap}, three=${homeHasThree}`
);
