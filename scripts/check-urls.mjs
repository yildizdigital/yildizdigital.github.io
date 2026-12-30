// Safety check run after every build. The site is not published if any of these fail:
// 1. every address of the previous site still exists (CatMouse pages, legal texts, test pages, ad file),
// 2. every link and picture inside the site points to a file that exists.
import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";

const DIST = "dist";
const problems = [];

const exists = async (p) => stat(p).then(() => true, () => false);
const fileFor = (path) => {
  const clean = decodeURIComponent(path.split("#")[0].split("?")[0]);
  return join(DIST, clean.endsWith("/") ? `${clean}index.html` : clean);
};

// 1. Addresses that Google Play, AdMob, testers and search engines already use.
const legacy = await readFile("src/data/legacy-sitemap.xml", "utf8");
const mustKeep = [...legacy.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https:\/\/[^/]+/, ""));
mustKeep.push(
  "/catmouse/test/", "/catmouse/test/en.html", ...["de", "es", "pt-br", "fr", "id", "vi", "hi", "ja", "ko"].map((l) => `/catmouse/test/${l}.html`), "/app-ads.txt", "/robots.txt", "/sitemap.xml", "/404.html",
  "/favicon.ico", "/.nojekyll", "/googlec320c03615477aa6.html", "/9eb66bec88f2b611208f97a698b92d16.txt",
  "/assets/logo-dark.svg", "/assets/logo-light.svg", "/assets/og-home.jpg", "/assets/catmouse/og.jpg",
  "/assets/logo-512.png", "/.well-known/security.txt",
);
for (const path of mustKeep) if (!(await exists(fileFor(path)))) problems.push(`missing old address ${path}`);
const ads = await readFile(join(DIST, "app-ads.txt"), "utf8").catch(() => "");
if (!ads.includes("pub-1515463977122611")) problems.push("app-ads.txt lost its AdMob line");

// 2. Every internal link and picture.
const walk = async (dir) => {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
};
const pages = (await walk(DIST)).filter((f) => f.endsWith(".html"));
let links = 0;
for (const page of pages) {
  const html = await readFile(page, "utf8");
  // Only the company addresses in src/data/site.json are shown; the Gmail box behind them stays private.
  if (/@gmail\.com/i.test(html)) problems.push(`${page.replace(DIST, "")} shows a gmail.com address; use an @yildizdigital.net address`);
  const refs = [...html.matchAll(/(?:href|src|content)="(\/[^"#?]*)/g)].map((m) => m[1]).filter((r) => !r.startsWith("//"));
  // Full addresses of this site (canonical, language links, share images) must point to real files too.
  const self = (process.env.SITE_URL || "https://yildizdigital.net").replace(/\/$/, "");
  const esc = self.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  refs.push(...[...html.matchAll(new RegExp(`(?:href|src|content)="${esc}(/[^"#?]*)`, "g"))].map((m) => m[1]));
  const srcsets = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((s) => s.trim().split(/\s+/)[0]));
  for (const ref of [...refs, ...srcsets]) {
    if (!ref.startsWith("/") || ref.startsWith("//")) continue;
    links++;
    if (!(await exists(fileFor(ref)))) problems.push(`${page.replace(DIST, "")} links to missing ${ref}`);
  }
}

if (problems.length) {
  console.error(`Address check FAILED (${problems.length}):\n- ${[...new Set(problems)].join("\n- ")}`);
  process.exit(1);
}
console.log(`Address check passed: ${mustKeep.length} old addresses kept, ${links} internal links in ${pages.length} pages work.`);
