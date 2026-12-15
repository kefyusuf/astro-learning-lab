// @ts-check
/**
 * Lightweight doc-link gate: every relative Markdown link in the
 * repo must resolve to an existing file or directory. External,
 * anchor-only, and site-absolute links are out of scope.
 * Run via `pnpm docs:check` (also in CI).
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const SKIP = new Set([
  "node_modules",
  "dist",
  ".git",
  ".astro",
  "graft",
  "test-results",
  "playwright-report",
  ".wrangler",
]);

/**
 * @param {string} dir
 * @returns {string[]}
 */
function markdownFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...markdownFiles(path));
    else if (entry.name.endsWith(".md")) out.push(path);
  }
  return out;
}

const broken = [];
let checked = 0;

for (const file of markdownFiles(".")) {
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(/\]\((<[^>]+>|[^)\s]+)/g)) {
    const raw = match[1].replace(/^<|>$/g, "");
    if (
      ["http://", "https://", "mailto:", "#", "/"].some((prefix) =>
        raw.startsWith(prefix),
      ) ||
      /^[a-z][a-z0-9+.-]*:/i.test(raw)
    ) {
      continue;
    }
    const target = raw.split("#")[0];
    if (!target) continue;
    checked += 1;
    const decoded = decodeURIComponent(target);
    if (!existsSync(resolve(dirname(file), decoded))) {
      broken.push(`${file} -> ${raw}`);
    }
  }
}

if (broken.length > 0) {
  console.error(`Broken relative doc links (${broken.length}):`);
  for (const line of broken) console.error(`  ${line}`);
  process.exit(1);
}
console.log(`doc links ok (${checked} relative links checked)`);
