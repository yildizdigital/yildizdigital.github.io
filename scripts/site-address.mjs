// The hand-made pages are written with the site's address (https://yildizdigital.net). If the site
// is ever built for another address (SITE_URL), this rewrites those addresses in the built copy only,
// so every page points to the address being built.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const NEW = (process.env.SITE_URL || "https://yildizdigital.net").replace(/\/$/, "");
const KNOWN = ["https://yildizdigital.net"].filter((a) => a !== NEW);
const NEW_HOST = new URL(NEW).host;

const walk = async (dir) => (await readdir(dir, { withFileTypes: true })).flatMap((e) => e).reduce(async (accP, e) => {
  const acc = await accP;
  const p = join(dir, e.name);
  return e.isDirectory() ? [...acc, ...(await walk(p))] : [...acc, p];
}, Promise.resolve([]));

let changed = 0;
for (const file of await walk("dist")) {
  if (!/\.(html|xml|txt|json)$/.test(file)) continue;
  const text = await readFile(file, "utf8");
  let out = text;
  // Full addresses first, then the bare host where a page shows the address as text.
  for (const old of KNOWN) out = out.replaceAll(old, NEW).replaceAll(new URL(old).host, NEW_HOST);
  if (out === text) continue;
  await writeFile(file, out);
  changed++;
}
console.log(`Site address: ${NEW} (${changed} files adjusted)`);
