// Slug⇄path resolver for override pages.
//
// The frontend snapshot files are named after the page.tsx SLUG
// (lowercase-kebab, `/` → `__`), while the content repo keys pages by repo
// path (`Zcash_Tech/Zaino.md`). The mapping is not derivable by string
// normalization alone (e.g. `zk-snarks` vs `zk_SNARKS.md`), so it is pinned
// in translation/override-slug-map.json, generated from the frontend
// repo's scripts/served-en-manifest.json + served-en-snapshot listing.
//
// override-slug-map.json shape: { "Zcash_Tech/Zaino.md": "zcash-tech/zaino", ... }

import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

let cache = null;

export function loadSlugMap(root) {
  if (cache) return cache;
  const p = join(root, "translation/override-slug-map.json");
  cache = existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : {};
  return cache;
}

export function slugForPage(root, page) {
  const map = loadSlugMap(root);
  if (map[page]) return map[page];
  // Fallback: kebab-case the path — right for most pages, and the snapshot
  // existence check downstream catches any wrong guess.
  const rel = page.replace(/\.md$/, "");
  return rel.split("/").map((s) => s.toLowerCase().replace(/_/g, "-")).join("/");
}

export function snapshotFileName(slug) {
  return `${slug.replace(/\//g, "__")}.md`;
}
