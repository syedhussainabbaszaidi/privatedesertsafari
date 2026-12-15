import fs from "node:fs";
import path from "node:path";

const contentDir = path.join(process.cwd(), "content");
export type PageData = { slug: string; title: string; description: string; html: string; scripts: { src?: string; code?: string }[] };

function decode(value: string) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function getFile(slug: string) {
  const file = slug ? slug + ".html" : "index.html";
  return path.join(contentDir, file);
}
export function getAllSlugs() {
  return fs.readdirSync(contentDir).filter(file => file.endsWith(".html")).map(file => file === "index.html" ? [] : [file.replace(/\.html$/, "")]);
}
export function getPage(slug: string): PageData | null {
  const file = getFile(slug);
  if (!fs.existsSync(file)) return null;
  const source = fs.readFileSync(file, "utf8");
  const title = decode((source.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [,"Smart Point Tourism Dubai"])[1].trim());
  const description = decode((source.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) || [,"Explore Dubai tours and experiences with Smart Point Tourism."])[1]);
  const headMatch = source.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const bodyMatch = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  // Legacy pages keep page-specific responsive CSS in <head>. Preserve those
  // styles when moving the body markup into the Next.js page container.
  const headStyles = headMatch
    ? Array.from(headMatch[1].matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi), match => match[0]).join("\n")
    : "";
  let html = (headStyles ? headStyles + "\n" : "") + (bodyMatch ? bodyMatch[1] : source);
  const scripts: { src?: string; code?: string }[] = [];
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_all, attrs, code) => {
    const src = (attrs.match(/src=["']([^"']+)["']/i) || [])[1];
    const type = (attrs.match(/type=["']([^"']+)["']/i) || [])[1] || "";
    if (type.toLowerCase() !== "application/ld+json") {
      if (src) scripts.push({ src });
      else if (code.trim()) scripts.push({ code });
    }
    return "";
  });
  html = html.replace(/<a\b(?=[^>]*class=["'][^"']*\bwafab-pill\b[^"']*["'])[^>]*>[\s\S]*?<\/a>/gi, "");
  html = html.replace(/href=(["'])index\.html((?:[?#][^"']*)?)\1/gi, 'href="/smartpointtourism/$2"');
  html = html.replace(/href=(["'])(?!https?:|mailto:|tel:|#|javascript:)([^"'#?]+)\.html((?:[?#][^"']*)?)\1/gi, (_m, q, name, suffix) => 'href="/smartpointtourism/' + name.replace(/^\.\//, "") + '/' + suffix + '"');
  html = html.replace(/((?:src|href)=["'])assets\//gi, "$1/smartpointtourism/assets/");
  html = html.replace(/((?:src|href)=["'])css\//gi, "$1/smartpointtourism/css/");
  html = html.replace(/((?:src|href)=["'])js\//gi, "$1/smartpointtourism/js/");
  html = html.replace(/url\((["']?)assets\//gi, "url($1/smartpointtourism/assets/");
  return { slug, title, description, html, scripts };
}
