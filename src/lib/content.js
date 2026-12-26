// Reads every record in src/data and checks it before the site is built.
// A missing required field stops the build with a clear message, so half-finished
// entries never reach the live site.
import { LANGS } from "./i18n.js";
import site from "../data/site.json";

const load = (files) =>
  Object.entries(files).map(([path, mod]) => ({ ...(mod.default ?? mod), _file: path.replace(/^.*\/data\//, "src/data/") }));

const games = load(import.meta.glob("../data/games/*.json", { eager: true }));
const apps = load(import.meta.glob("../data/apps/*.json", { eager: true }));
const videos = load(import.meta.glob("../data/videos/*.json", { eager: true }));
const social = load(import.meta.glob("../data/social/*.json", { eager: true }));
const projects = load(import.meta.glob("../data/projects/*.json", { eager: true }));
const now = load(import.meta.glob("../data/now/*.json", { eager: true }));

const STATUSES = ["live", "testing", "development", "planned"];
const VIDEO_KINDS = ["trailer", "short", "animation", "film"];
const PROJECT_KINDS = ["design", "video", "game", "app"];

const problems = [];
const need = (item, field, test = (v) => v !== undefined && v !== null && v !== "") => {
  const value = field.split(".").reduce((v, k) => (v == null ? v : v[k]), item);
  if (!test(value)) problems.push(`${item._file}: "${field}" is missing or wrong`);
};
const inEveryLang = (v) => v && LANGS.every((l) => typeof v[l] === "string" && v[l].trim());
const listInEveryLang = (v) => v && LANGS.every((l) => Array.isArray(v[l]) && v[l].length);
const localPath = (v) => typeof v === "string" && v.startsWith("/");

for (const g of [...games, ...apps]) {
  need(g, "slug", (v) => /^[a-z0-9-]+$/.test(v ?? ""));
  need(g, "name");
  need(g, "shortName");
  need(g, "status", (v) => STATUSES.includes(v));
  need(g, "image", localPath);
  need(g, "summary", inEveryLang);
  need(g, "facts", listInEveryLang);
  if (g.status === "live") need(g, "store.googlePlay", (v) => /^https:\/\//.test(v ?? ""));
  if (g.existingPage) need(g, "page", (v) => v && LANGS.every((l) => localPath(v[l])));
  else need(g, "description", inEveryLang);
}
for (const v of videos) {
  need(v, "id");
  need(v, "kind", (k) => VIDEO_KINDS.includes(k));
  need(v, "youtube", (y) => /^[A-Za-z0-9_-]{11}$/.test(y ?? ""));
  need(v, "title", inEveryLang);
  need(v, "poster", localPath);
}
for (const s of social) {
  need(s, "platform");
  need(s, "handle");
  need(s, "url", (u) => /^https:\/\//.test(u ?? ""));
  need(s, "about", inEveryLang);
}
for (const p of projects) {
  need(p, "id");
  need(p, "kind", (k) => PROJECT_KINDS.includes(k));
  need(p, "title", inEveryLang);
  need(p, "summary", inEveryLang);
  need(p, "image", localPath);
}
for (const n of now) {
  need(n, "id");
  need(n, "status", (v) => STATUSES.includes(v));
  need(n, "title", inEveryLang);
  need(n, "text", inEveryLang);
  need(n, "image", localPath);
}
if (problems.length) {
  throw new Error(`The site was not built. Fix these entries first:\n- ${problems.join("\n- ")}`);
}

const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99);
const games_ = games.sort(byOrder);
const apps_ = apps.sort(byOrder);

// Address of a game or app page. Older pages keep their existing addresses.
export const pageOf = (item, lang) =>
  item.existingPage ? item.page[lang] : lang === "en" ? `/${item.slug}/` : `/${item.slug}/${lang}/`;

export const content = {
  site,
  games: games_,
  apps: apps_,
  videos: videos.sort(byOrder),
  social: social.filter((s) => s.active).sort(byOrder),
  projects: projects.sort(byOrder),
  now: now.sort(byOrder),
};

// Everything we have made, newest first, for the Projects page.
export const allWorks = () => [
  ...games_.map((g) => ({ kind: "game", item: g })),
  ...apps_.map((a) => ({ kind: "app", item: a })),
  ...content.projects.map((p) => ({ kind: p.kind, item: p })),
];
