// Site map for search engines: brand pages from the address list, plus the older pages
// (CatMouse and its legal texts) copied from the previous site map, so none is dropped.
import { LANGS, ROUTES } from "../lib/i18n.js";
import { content, pageOf } from "../lib/content.js";
import legacy from "../data/legacy-sitemap.xml?raw";

export function GET({ site }) {
  const abs = (p) => new URL(p, site).href;
  const updated = content.site.updated; // change it in src/data/site.json when page texts change
  const groups = [];
  for (const route of Object.values(ROUTES)) {
    if (route.needs && !content[route.needs].length) continue;
    groups.push(Object.fromEntries(LANGS.map((l) => [l, route[l]])));
  }
  for (const item of [...content.games, ...content.apps].filter((i) => !i.existingPage)) {
    groups.push(Object.fromEntries(LANGS.map((l) => [l, pageOf(item, l)])));
  }
  const entry = (group, lang) => {
    const alt = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(group[l])}"/>`).join("\n");
    return `  <url>\n    <loc>${abs(group[lang])}</loc>\n    <lastmod>${updated}</lastmod>\n${alt}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(group.en)}"/>\n  </url>`;
  };
  const brand = groups.flatMap((g) => LANGS.map((l) => entry(g, l)));
  const ownPaths = new Set(groups.flatMap((g) => LANGS.map((l) => abs(g[l]))));
  // Older entries keep their text, but their address follows the current site address.
  // The hand-made pages' entries are written with the site's address; use whatever address this build serves.
  const written = ["https://yildizdigital.net/"];
  const older = [...legacy.matchAll(/<url>[\s\S]*?<\/url>/g)]
    .map((m) => written.reduce((block, prefix) => block.replaceAll(prefix, abs("/")), m[0]))
    .filter((block) => !ownPaths.has(block.match(/<loc>([^<]+)<\/loc>/)[1]))
    .map((block) => `  ${block.trim()}`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[...brand, ...older].join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
