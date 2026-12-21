/**
 * Generates static HTML redirect stubs inside `out/` for GitHub Pages.
 *
 * Reads `active` redirects from `data/redirects.ts` and writes a minimal
 * `<meta http-equiv="refresh" content="0;url=...">` + `<link rel="canonical">`
 * + `noindex` HTML file at each old URL so bookmarks and search engines
 * forward cleanly to the consolidated canonical page + package anchor.
 */
import fs from "node:fs";
import path from "node:path";

const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://syedhussainabbaszaidi.github.io"
).replace(/\/+$/, "");

const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ?? "/privatedesertsafari"
).replace(/\/+$/, "");

const redirectsSource = fs.readFileSync(
  path.join(process.cwd(), "data", "redirects.ts"),
  "utf8"
);

const activeRedirects = Array.from(
  redirectsSource.matchAll(
    /\{\s*from:\s*"([^"]+)",\s*to:\s*"([^"]+)"[^}]*status:\s*"active"\s*\}/g
  )
).map((m) => ({ from: m[1], to: m[2] }));

for (const { from, to } of activeRedirects) {
  const cleanFrom = from.replace(/^\/+|\/+$/g, "");
  const destPath = `${BASE_PATH}${to.startsWith("/") ? to : `/${to}`}`;
  const canonicalPath = destPath.split("#")[0];
  const canonicalAbsolute = `${SITE_ORIGIN}${canonicalPath}`;

  const outDir = path.join(process.cwd(), "out", cleanFrom);
  fs.mkdirSync(outDir, { recursive: true });

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Redirecting — Private Desert Safari</title>
  <meta name="robots" content="noindex, follow" />
  <meta name="pds-redirect" content="true" />
  <link rel="canonical" href="${canonicalAbsolute}" />
  <meta http-equiv="refresh" content="0;url=${destPath}" />
  <script>window.location.replace(${JSON.stringify(destPath)});</script>
</head>
<body>
  <p>This page has moved to <a href="${destPath}">${destPath}</a>.</p>
</body>
</html>
`;

  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

console.log(`Emitted ${activeRedirects.length} static redirect stubs.`);
