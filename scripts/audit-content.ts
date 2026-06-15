import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const resourceDir = path.join(root, "src/content/resources");
const today = new Date();

interface ResourceFrontmatter {
  title?: string;
  status?: string;
  summary?: string;
  officialUrl?: string;
  lastReviewed?: string | Date;
  nextReviewDue?: string | Date;
}

async function resourceFiles() {
  const files = await fs.readdir(resourceDir);
  return files.filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));
}

function toDate(value: unknown) {
  if (!value) return undefined;
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? undefined : date;
}

const issues: string[] = [];
const warnings: string[] = [];
const urls = new Map<string, string[]>();
const titles = new Map<string, string[]>();

for (const file of await resourceFiles()) {
  const fullPath = path.join(resourceDir, file);
  const parsed = matter(await fs.readFile(fullPath, "utf8"));
  const data = parsed.data as ResourceFrontmatter;
  const label = `src/content/resources/${file}`;

  if (!data.title) issues.push(`${label}: missing title`);
  if (!data.summary) issues.push(`${label}: missing summary`);
  if (!data.lastReviewed) issues.push(`${label}: missing lastReviewed`);
  if (!data.nextReviewDue) issues.push(`${label}: missing nextReviewDue`);
  if (data.status === "draft") warnings.push(`${label}: draft resource`);

  if (data.officialUrl) {
    try {
      const url = new URL(data.officialUrl);
      if (url.protocol !== "https:") issues.push(`${label}: non-HTTPS URL`);
      urls.set(url.href, [...(urls.get(url.href) || []), label]);
    } catch {
      issues.push(`${label}: invalid officialUrl`);
    }
  } else {
    issues.push(`${label}: missing officialUrl`);
  }

  if (data.title) {
    const key = data.title.toLowerCase();
    titles.set(key, [...(titles.get(key) || []), label]);
  }

  const nextReviewDue = toDate(data.nextReviewDue);
  if (nextReviewDue && nextReviewDue < today) {
    warnings.push(`${label}: review overdue`);
  }
}

for (const [url, files] of urls) {
  if (files.length > 1)
    issues.push(`Duplicate URL ${url}: ${files.join(", ")}`);
}

for (const [title, files] of titles) {
  if (files.length > 1)
    issues.push(`Duplicate title ${title}: ${files.join(", ")}`);
}

const sourceDirs = ["src/pages", "src/components", "src/content"];
const internalLinks: string[] = [];

async function walk(dir: string) {
  const entries = await fs.readdir(path.join(root, dir), {
    withFileTypes: true,
  });
  for (const entry of entries) {
    const relative = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(relative);
    if (entry.isFile() && /\.(astro|ts|tsx|mdx|md)$/.test(entry.name)) {
      const text = await fs.readFile(path.join(root, relative), "utf8");
      for (const match of text.matchAll(
        /href=["'`]([^"'`#?]+)[#?]?[^"'`]*["'`]/g,
      )) {
        const href = match[1];
        if (!href) continue;
        if (href.startsWith("/") && !href.includes("[") && href !== "/") {
          internalLinks.push(href);
        }
      }
    }
  }
}

for (const dir of sourceDirs) await walk(dir);

for (const href of new Set(internalLinks)) {
  const candidates = [
    path.join(root, "src/pages", `${href}.astro`),
    path.join(root, "src/pages", `${href}.ts`),
    path.join(root, "src/pages", href, "index.astro"),
    path.join(root, "public", href),
  ];
  if (
    !(await Promise.any(
      candidates.map((candidate) => fs.stat(candidate)),
    ).catch(() => false))
  ) {
    warnings.push(`Potential broken internal link: ${href}`);
  }
}

console.log("Content audit");
console.log(`Issues: ${issues.length}`);
for (const issue of issues) console.log(`ERROR ${issue}`);
console.log(`Warnings: ${warnings.length}`);
for (const warning of warnings) console.log(`WARN ${warning}`);

if (issues.length > 0) process.exitCode = 1;
