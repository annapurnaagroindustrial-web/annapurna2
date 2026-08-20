import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(root, "src", "data", "westGodavariLocations.ts");
const sitemapPath = path.join(root, "public", "sitemap.xml");
const source = await readFile(dataPath, "utf8");
let sitemap = await readFile(sitemapPath, "utf8");

const paths = new Set();
const customSection = source.split("type DistrictGroup")[0];
for (const block of customSection.matchAll(/\{[\s\S]*?slug:\s*"([^"]+)"[\s\S]*?districtSlug:\s*"([^"]+)"[\s\S]*?\}/g)) {
  paths.add(`/andhra-pradesh/${block[2]}/${block[1]}-farm-equipment`);
}

const groupsSection = source.match(/const districtGroups:[\s\S]*?= \[([\s\S]*?)\n\];/)?.[1] || "";
for (const group of groupsSection.matchAll(/stateSlug:\s*"([^"]+)"[\s\S]*?districtSlug:\s*"([^"]+)"[\s\S]*?names:\s*\[([^\]]+)\]/g)) {
  const [, stateSlug, districtSlug, rawNames] = group;
  for (const name of rawNames.matchAll(/"([^"]+)"/g)) {
    const slug = name[1].toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    paths.add(`/${stateSlug}/${districtSlug}/${slug}-farm-equipment`);
  }
}

sitemap = sitemap.replace(/\s*<url><loc>https:\/\/www\.annapurnaagroindustries\.com\/(?:andhra-pradesh|telangana)\/[^<]+\/[^<]+-farm-equipment<\/loc><changefreq>monthly<\/changefreq><priority>0\.8<\/priority><\/url>/g, "");
const entries = [...paths].sort().map((url) => `  <url><loc>https://www.annapurnaagroindustries.com${url}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join("\n");
const marker = "  <url><loc>https://www.annapurnaagroindustries.com/farm-equipment/tractor-mounted-sprayers";
sitemap = sitemap.replace(marker, `${entries}\n${marker}`);
await writeFile(sitemapPath, sitemap, "utf8");
console.log(`Updated sitemap with ${paths.size} location landing pages.`);
