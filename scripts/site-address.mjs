// When the site moves to its own domain (SITE_URL set to the new address), the older hand-made
// pages still name the old address in their canonical, hreflang and share tags. This rewrites
// those addresses in the built copy only, so all pages point to the new domain.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OLD = "https://yildizdigital.github.io";
const NEW = (process.env.SITE_URL || OLD).replace(/\/$/, "");
if (NEW === OLD) process.exit(0);

const walk = async (dir) => (await readdir(dir, { withFileTypes: true })).flatMap((e) => e).reduce(async (accP, e) => {
  const acc = await accP;
  const p = join(dir, e.name);
  return e.isDirectory() ? [...acc, ...(await walk(p))] : [...acc, p];
}, Promise.resolve([]));

let changed = 0;
for (const file of await walk("dist")) {
  if (!/\.(html|xml|txt|json)$/.test(file)) continue;
  const text = await readFile(file, "utf8");
  if (!text.includes(OLD)) continue;
  await writeFile(file, text.replaceAll(OLD, NEW));
  changed++;
}
console.log(`Site address: ${OLD} -> ${NEW} in ${changed} files`);
