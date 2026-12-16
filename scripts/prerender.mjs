// Writes every page as real HTML so Google, AI search tools and visitors without JavaScript see the full content.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle). See "build" in package.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const { render, pages, headHtml, SITE } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// Preload the font so headings don't jump when it loads.
const font = fs.readdirSync(path.join(dist, "assets")).find((f) => /^outfit-latin-wght-normal.*\.woff2$/.test(f));
const fontPreload = font
  ? `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    `
  : "";

async function write(url, file) {
  let body = await render(url);
  // React puts image preload hints at the start of the markup. Move them into <head>,
  // otherwise the browser sees extra elements when React takes over the page.
  const hoisted = [];
  body = body.replace(/^(?:<link [^>]*\/?>)+/, (m) => {
    hoisted.push(m.replace(/\/>/g, " />").replace(/></g, ">\n    <"));
    return "";
  });
  const html = template
    .replace("<!--head-->", fontPreload + hoisted.join("") + (hoisted.length ? "\n    " : "") + headHtml(url))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!html.includes("<h1")) throw new Error(`Pre-render of ${url} has no <h1>; something failed.`);
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`  pre-rendered ${url} -> ${file} (${Math.round(html.length / 1024)} KB)`);
}

for (const p of pages) {
  // /about is written as about.html, which Netlify serves at /about with no trailing-slash redirect.
  await write(p.path, p.path === "/" ? "index.html" : `${p.path.slice(1)}.html`);
}
await write("/this-page-does-not-exist", "404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url><loc>${SITE.url}${p.path === "/" ? "/" : p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("  wrote sitemap.xml");
