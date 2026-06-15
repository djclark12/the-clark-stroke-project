import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const scannedDirs = ["src/pages", "src/components", "src/content", "docs"];
const links = new Set<string>();

async function walk(dir: string) {
  const absolute = path.join(root, dir);
  const entries = await fs.readdir(absolute, { withFileTypes: true });
  for (const entry of entries) {
    const relative = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(relative);
    if (entry.isFile() && /\.(astro|ts|tsx|md|mdx)$/.test(entry.name)) {
      const text = await fs.readFile(path.join(root, relative), "utf8");
      for (const match of text.matchAll(
        /(?:href|url):?\s*["'`]([^"'`]+)["'`]/g,
      )) {
        if (match[1]) links.add(match[1]);
      }
    }
  }
}

for (const dir of scannedDirs) {
  await fs
    .stat(path.join(root, dir))
    .then(() => walk(dir))
    .catch(() => undefined);
}

const internalFailures: string[] = [];
const externalWarnings: string[] = [];

for (const link of links) {
  if (link.startsWith("http://")) {
    externalWarnings.push(`Non-HTTPS external link: ${link}`);
  }
  if (link.startsWith("/") && !link.includes("[") && !link.includes("*")) {
    const clean = link.split("#")[0]?.split("?")[0];
    if (!clean) continue;
    const candidates = [
      path.join(root, "src/pages", `${clean}.astro`),
      path.join(root, "src/pages", clean, "index.astro"),
      path.join(root, "public", clean),
    ];
    const exists = await Promise.any(
      candidates.map((candidate) => fs.stat(candidate)),
    )
      .then(() => true)
      .catch(() => false);
    if (!exists && clean !== "") internalFailures.push(link);
  }
}

console.log(`Internal link failures: ${internalFailures.length}`);
for (const failure of internalFailures) console.log(`ERROR ${failure}`);
console.log(`External warnings: ${externalWarnings.length}`);
for (const warning of externalWarnings) console.log(`WARN ${warning}`);

if (internalFailures.length > 0) process.exitCode = 1;
