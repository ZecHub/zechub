// Deterministic translation-staleness detector.
//
// Compares the recorded source hash in translation/sync-state.json against the
// CURRENT normalized hash of each English source page, per curated locale, and
// classifies every (locale, page) pair. No LLM, no network, no secrets — just a
// tree walk and a JSON diff. Reports; never mutates translations, never merges.
//
// This is the shared brain: the upstream GitHub Action runs it to update the
// public staleness dashboard, and the operator sync agent runs it to build its
// work list. Same code, same verdicts.
//
// Classifications per (locale, page):
//   fresh   — recorded src == current normalized source hash.
//   stale   — source changed; a translation exists and must be re-synced.
//   missing — page is curated but this locale has no translation (a gap).
//   orphan  — the English source is gone but a translation/manifest entry
//             remains; the translation must be DELETED (the frontend prefers
//             translations over English, so an orphan serves stale content
//             forever). Rename reconciliation is left to the operator agent.
//   override-drift        -- override page whose SERVED-English snapshot changed
//             since the translation was synced against it, even though raw EN
//             is unchanged. Visitors read the rewrite, not raw EN.
//   override-snapshot-missing -- override page with no snapshot file although
//             the frontend checkout IS present; raw comparison undecidable.
//   override-unbaselined  -- override page whose sync-state entry predates
//             served-hash baselines; informational until the next sync pins.
//   override-map-drift    -- sync-state has an entry for a mapped override
//             page, but that mapping disagrees with the pinned slug map
//             (e.g. identity flag stale after a frontend edit). Reported, not
//             silently compared raw.
// Plus, informationally:
//   uncurated — a non-global page exists in site/ but is not in the curated
//               list (candidate to add). A page deliberately served in English
//               in every locale is listed in translation/english-only-pages.txt
//               instead, and is not reported.
//
// A `stale` (or `orphan`) page is additionally flagged `highSeverity` when the
// English change touches security/deprecation/warning content — those must not
// wait for the weekly window. Severity is judged on the DELTA when the prior
// source is reachable via git (run the Action with fetch-depth: 0), else it
// falls back to scanning the current source. It fails safe: unsure -> not
// flagged high only downgrades urgency, never correctness.
//
// Usage:
//   node translation/detect-staleness.mjs [--json out.json] [--markdown out.md]
// Always exits 0 (reporting only). Run from the content repo root.

import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { hashPage } from "./lib/normalize-hash.mjs";
import { parseVerifiedNoops } from "./lib/verified-noops.mjs";
import { slugForPage, snapshotFileName } from "./lib/override-snapshot.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));

// Frontend checkout with served-en-snapshot/ (shallow-cloned by the workflow;
// optional locally -- without it, override pages fall back to raw-EN verdicts
// and are marked so in the report).
const WIKI_FRONTEND = process.env.WIKI_FRONTEND_DIR
  ? fileURLToPath(new URL(process.env.WIKI_FRONTEND_DIR, import.meta.url))
  : "/home/runner/work/zechub/zechub/wiki-frontend";
const snapshotDir = join(WIKI_FRONTEND, "served-en-snapshot");
// "Checkout present" = the frontend repo dir itself exists (clone succeeded),
// NOT the snapshot dir: a renamed/deleted served-en-snapshot/ inside a present
// checkout must be reported, not silently treated as checkout-free.
const checkoutPresent = existsSync(WIKI_FRONTEND);
const snapshotsAvailable = existsSync(snapshotDir);

// Override pages: SERVED English is a frontend rewrite, so translations must
// be compared against the snapshot, not raw site/<page>.md. Entries marked
// { identity: true } are rewrites whose guard bails -- served == raw -- so the
// ordinary raw comparison is correct for them.
const overrideMap = JSON.parse(
  readFileSync(join(root, "translation/override-slug-map.json"), "utf8"),
);

function servedEnglishFor(page, entry) {
  const mapped = overrideMap[page];
  if (!mapped) return { kind: "raw" };
  if (typeof mapped === "object" && mapped.identity) {
    // Identity = rewrite guard bails at MAP-CREATION time. If the frontend
    // later edits the rewrite so it fires, raw comparison would silently hide
    // real drift — so a stale identity flag must be visible, not trusted.
    if (typeof entry.served_hash === "string" && entry.served_hash !== entry.src) {
      // A previous sync recorded served != raw: identity flag is stale.
      return { kind: "map-drift" };
    }
    return { kind: "identity" };
  }
  if (!checkoutPresent) return { kind: "raw-fallback" };
  const slug = typeof mapped === "object" ? mapped.slug : mapped;
  const snapshotFile = join(snapshotDir, snapshotFileName(slug));
  if (existsSync(snapshotFile)) {
    return { kind: "snapshot", file: snapshotFile, text: readFileSync(snapshotFile, "utf8") };
  }
  // Checkout present but snapshot absent: undecidable, must be visible.
  return { kind: "snapshot-missing" };
}

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

const curatedList = readFileSync(join(root, "translation/curated-pages.txt"), "utf8")
  .split("\n")
  .map((s) => s.trim())
  .filter(Boolean);
const curatedSet = new Set(curatedList);

const manifest = JSON.parse(
  readFileSync(join(root, "translation/sync-state.json"), "utf8"),
);
// verified-noops.txt, parsed once: the hand-authored exemption list check-
// invariants already honours. The detector honours the same statements, or a
// provenance-lagged pair (steward hand-edits EN + translations in one commit,
// a28c40fea 2026-12-07; #2990 recorded the exception) is re-flagged stale
// forever even after the invariant gate has accepted it.
const verifiedNoops = (() => {
  const abs = join(root, "translation/verified-noops.txt");
  if (!existsSync(abs)) return new Map();
  const { entries } = parseVerifiedNoops(readFileSync(abs, "utf8"));
  return entries;
})();
const locales = Object.keys(manifest).sort();

// Signals that an English change is safety-critical. Deliberately broad: a
// false positive just triggers an earlier sync; a false negative delays a real
// safety fix behind the weekly window.
const SECURITY_PATTERNS = [
  /\bwarn(?:ing|ed|s)?\b/i,
  /\bcaution\b/i,
  /\bdanger(?:ous)?\b/i,
  /\bsecur(?:e|ity)\b/i,
  /\bdeprecat/i,
  /\bphishing\b/i,
  /\bscam\b/i,
  /\bmalware\b/i,
  /\bseed\s+phrase\b/i,
  /\brecovery\s+phrase\b/i,
  /\bprivate\s+key\b/i,
  /\bnever\s+(?:share|send|give)\b/i,
  /\bdo\s+not\s+(?:share|send|use|install)\b/i,
  /\bvulnerab/i,
  /\bexploit\b/i,
  /\bno\s+longer\s+(?:safe|supported|maintained)\b/i,
];

function isSecurityText(text) {
  return SECURITY_PATTERNS.some((re) => re.test(text));
}

// Fetch a page's text at a specific commit, or null if unreachable (shallow
// clone, garbage-collected commit, path didn't exist there).
function sourceAtCommit(page, commit) {
  if (!commit || commit === "HEAD") return null;
  try {
    return execFileSync("git", ["show", `${commit}:site/${page}`], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
}

// Decide whether a stale change is safety-critical. Prefer the delta (lines
// added or removed) when the prior source is reachable; else scan current.
function judgeSeverity(page, currentText, srcCommit) {
  const prior = sourceAtCommit(page, srcCommit);
  if (prior === null) {
    // No prior text: flag if the current page is security-related at all.
    return isSecurityText(currentText) ? "current-scan" : null;
  }
  const before = new Set(prior.split("\n"));
  const after = new Set(currentText.split("\n"));
  const added = [...after].filter((l) => !before.has(l));
  const removed = [...before].filter((l) => !after.has(l));
  const changed = [...added, ...removed].join("\n");
  return isSecurityText(changed) ? "delta" : null;
}

function currentSourceHash(page) {
  const abs = join(root, "site", page);
  if (!existsSync(abs) || !statSync(abs).isFile()) return null;
  const text = readFileSync(abs, "utf8"); // read once — hash and text from the same bytes
  return { hash: hashPage(text), text };
}

// Tracked translation files for a locale (relative to translations/<loc>/site/).
function translationFiles(loc) {
  try {
    const out = execFileSync("git", ["ls-files", `translations/${loc}/site/`], { cwd: root, encoding: "utf8" });
    return out.split("\n").filter((p) => p.endsWith(".md")).map((p) => p.replace(`translations/${loc}/site/`, ""));
  } catch {
    return [];
  }
}

function translationExists(loc, page) {
  const abs = join(root, "translations", loc, "site", page);
  return existsSync(abs) && statSync(abs).isFile();
}

// ---- classify -------------------------------------------------------------

const findings = []; // {locale, page, status, engine, highSeverity, severityBasis, sinceCommit}

// Union of curated pages, pages any manifest entry mentions, AND pages that
// actually have a translation file on disk. The last is essential: a translation
// whose source was deleted AND whose manifest entry was lost (bad conflict
// resolution) would otherwise be invisible — exactly the dangerous, permanently-
// served orphan the design must never miss.
const allPages = new Set(curatedList);
for (const loc of locales) {
  for (const p of Object.keys(manifest[loc])) allPages.add(p);
  for (const p of translationFiles(loc)) allPages.add(p);
}

const sourceHashCache = new Map();
function sourceInfo(page) {
  if (!sourceHashCache.has(page)) sourceHashCache.set(page, currentSourceHash(page));
  return sourceHashCache.get(page);
}

for (const page of [...allPages].sort()) {
  const src = sourceInfo(page);
  for (const loc of locales) {
    const entry = manifest[loc][page];
    const hasFile = translationExists(loc, page);

    if (src === null) {
      // English source is gone.
      if (entry || hasFile) {
        let highSeverity = false;
        let severityBasis = null;
        // Deleting a safety page is itself worth surfacing urgently.
        const prior = sourceAtCommit(page, entry?.src_commit);
        if (prior && isSecurityText(prior)) {
          highSeverity = true;
          severityBasis = "deleted-security-page";
        }
        findings.push({
          locale: loc, page, status: "orphan", engine: entry?.engine ?? null,
          highSeverity, severityBasis, sinceCommit: entry?.src_commit ?? null,
        });
      }
      continue;
    }

    if (!curatedSet.has(page)) {
      // Source still exists but the page was DE-CURATED. A lingering translation
      // (or manifest entry) will keep being served and will drift from the
      // source unnoticed — surface it so it gets deleted or re-curated.
      if (entry || hasFile) {
        findings.push({
          locale: loc, page, status: "decurated", engine: entry?.engine ?? null,
          highSeverity: false, severityBasis: null, sinceCommit: entry?.src_commit ?? null,
        });
      }
      continue;
    }

    if (!entry || !hasFile) {
      findings.push({
        locale: loc, page, status: "missing",
        engine: entry?.engine ?? null, highSeverity: false, severityBasis: null,
        sinceCommit: null,
      });
      continue;
    }

    const served = servedEnglishFor(page, entry);
    if (entry.src !== src.hash) {
      // verified-noops.txt exemption (mirrors check-invariants): a human-written
      // line naming THIS English hash and THIS translation hash records that the
      // committed translation was verified already correct for the new English.
      // Hash-pinned both ways: either side changing invalidates the line and the
      // pair is flagged again. listed.src is compared against the CURRENT English
      // hash (the English the line says was verified), entry.src being the old
      // stamp is the very lag the line settles. edited:true pages stay excluded,
      // same rule as the invariant gate — a deliberate hold must not be settled
      // by a listing.
      const listed = verifiedNoops.get(`${loc}/${page}`);
      const currentTranslationHash = hasFile
        ? hashPage(readFileSync(join(root, "translations", loc, "site", page), "utf8"))
        : null;
      if (listed && listed.src === src.hash && listed.translation === currentTranslationHash && entry.edited === false) {
        continue;
      }
      const basis = judgeSeverity(page, src.text, entry.src_commit);
      findings.push({
        locale: loc, page, status: "stale", engine: entry.engine,
        highSeverity: basis !== null, severityBasis: basis,
        sinceCommit: entry.src_commit,
      });
      // Raw ALSO changed: for snapshot-based override pages that does NOT make
      // raw the verdict — the translation was synced against the rewrite, so
      // fall through to the served comparison as well (both may report).
      if (served.kind === "raw" || served.kind === "identity" || served.kind === "raw-fallback") continue;
    } else if (served.kind === "raw") {
      // Non-override page, raw fresh: no finding.
      continue;
    }

    // For override pages the comparison target is the SERVED
    // English snapshot: raw-vs-translation equality says nothing about what
    // visitors actually read. Drift = snapshot changed since the translation
    // was synced against it (entry.served_hash, recorded by the sync step).
    if (served.kind === "snapshot") {
      const servedHash = hashPage(served.text);
      if (entry.served_hash === undefined) {
        findings.push({
          locale: loc, page, status: "override-unbaselined", engine: entry.engine,
          highSeverity: false, severityBasis: null, sinceCommit: entry.src_commit,
        });
      } else if (entry.served_hash !== servedHash) {
        findings.push({
          locale: loc, page, status: "override-drift", engine: entry.engine,
          highSeverity: false, severityBasis: "served-english-changed", sinceCommit: entry.src_commit,
        });
      }
    } else if (served.kind === "snapshot-missing") {
      // Checkout exists but this snapshot does not: undecidable, visible.
      findings.push({
        locale: loc, page, status: "override-snapshot-missing", engine: entry.engine,
        highSeverity: false, severityBasis: null, sinceCommit: entry.src_commit,
      });
    } else if (served.kind === "raw-fallback") {
      // Checkout-free run: raw comparison above is all we have (notice printed).
    } else if (served.kind === "map-drift") {
      findings.push({
        locale: loc, page, status: "override-map-drift", engine: entry.engine,
        highSeverity: false, severityBasis: "identity-flag-vs-baseline", sinceCommit: entry.src_commit,
      });
    }
    // identity pages and non-override pages: raw comparison above is the
    // verdict; fresh is not recorded as a finding.
  }
}

// Uncurated non-global source pages (informational; not per-locale).
function walkSourcePages() {
  const out = execFileSync("git", ["ls-files", "site/"], { cwd: root, encoding: "utf8" });
  return out.split("\n")
    .filter((p) => p.endsWith(".md") && !p.startsWith("site/zechubglobal/"))
    .map((p) => p.replace(/^site\//, ""));
}
// Pages served in English in every locale BY DECISION (the wallet page: every
// line on it is a brand, a logo or data the wiki parses by its English labels).
// Listing them keeps "uncurated" meaning "candidate to translate".
const englishOnlyPath = join(root, "translation/english-only-pages.txt");
const englishOnly = new Set(existsSync(englishOnlyPath)
  ? readFileSync(englishOnlyPath, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
  : []);
const uncurated = walkSourcePages().filter((p) => !curatedSet.has(p) && !englishOnly.has(p)).sort();

// ---- summarize ------------------------------------------------------------

const byStatus = { stale: 0, missing: 0, orphan: 0, decurated: 0, "override-drift": 0, "override-snapshot-missing": 0, "override-unbaselined": 0, "override-map-drift": 0 };
const highSev = findings.filter((f) => f.highSeverity);
for (const f of findings) byStatus[f.status] = (byStatus[f.status] ?? 0) + 1;

const perLocale = {};
for (const loc of locales) {
  perLocale[loc] = { stale: 0, missing: 0, orphan: 0, decurated: 0, "override-drift": 0, "override-snapshot-missing": 0, "override-unbaselined": 0, "override-map-drift": 0, highSeverity: 0 };
}
for (const f of findings) {
  if (perLocale[f.locale][f.status] === undefined) perLocale[f.locale][f.status] = 0;
  perLocale[f.locale][f.status] += 1;
  if (f.highSeverity) perLocale[f.locale].highSeverity += 1;
}

const totalCurated = curatedList.length;
const totalPairs = totalCurated * locales.length;
const clean = byStatus.stale === 0 && byStatus.missing === 0 && byStatus.orphan === 0 && byStatus.decurated === 0
  && (byStatus["override-drift"] ?? 0) === 0 && (byStatus["override-snapshot-missing"] ?? 0) === 0 && (byStatus["override-map-drift"] ?? 0) === 0;

const coverageUnavailable = checkoutPresent && !snapshotsAvailable;
// Frontend provenance: which upstream revision the snapshot checkout is at,
// recorded in the JSON report for reproducibility.
const frontendSha = (() => {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { cwd: WIKI_FRONTEND, encoding: "utf8" }).trim();
  } catch { return null; }
})();
const report = {
  coverageUnavailable,
  generatedAgainstCommit: (() => {
    try {
      return execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
    } catch { return null; }
  })(),
  frontendCheckout: checkoutPresent ? { dir: WIKI_FRONTEND, head: frontendSha, snapshotDirPresent: snapshotsAvailable } : null,
  totals: { curatedPages: totalCurated, locales: locales.length, pairs: totalPairs, ...byStatus, highSeverity: highSev.length },
  perLocale,
  uncuratedSourcePages: uncurated,
  findings,
};

// ---- outputs --------------------------------------------------------------

const jsonOut = arg("--json");
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(report, null, 2) + "\n");

const mdOut = arg("--markdown");
if (mdOut) writeFileSync(mdOut, renderMarkdown(report));

// human stdout summary
console.log(`Curated: ${totalCurated} pages × ${locales.length} locales = ${totalPairs} pairs`);
console.log(`stale=${byStatus.stale} missing=${byStatus.missing} orphan=${byStatus.orphan} decurated=${byStatus.decurated} override-drift=${byStatus["override-drift"] ?? 0} override-snapshot-missing=${byStatus["override-snapshot-missing"] ?? 0} override-unbaselined=${byStatus["override-unbaselined"] ?? 0} high-severity=${highSev.length}`);
if (!checkoutPresent) console.log("(served-EN checkout not found -- override pages judged on raw EN only)");
else if (!snapshotsAvailable) console.log("(WARNING: checkout present but served-en-snapshot/ missing -- coverage unavailable for override pages)");
const unbaselined = byStatus["override-unbaselined"] ?? 0;
if (clean && (unbaselined > 0 || coverageUnavailable)) console.log(`No actionable findings, but freshness NOT fully verified: ${unbaselined} override pair(s) lack a served baseline${coverageUnavailable ? "; served-EN coverage unavailable" : ""}.`);
else if (clean) console.log("Tree is clean — every curated page is fresh in every locale.");
else {
  for (const loc of locales) {
    const s = perLocale[loc];
    if (s.stale || s.missing || s.orphan || s.decurated || s["override-drift"] || s["override-snapshot-missing"] || s["override-map-drift"]) {
      console.log(`  ${loc}: stale=${s.stale} missing=${s.missing} orphan=${s.orphan} decurated=${s.decurated} override-drift=${s["override-drift"]} override-snapshot-missing=${s["override-snapshot-missing"]} map-drift=${s["override-map-drift"] ?? 0}` + (s.highSeverity ? ` HIGH-SEVERITY=${s.highSeverity}` : ""));
    }
  }
}
if (uncurated.length) {
  // Print the FULL list, not `e.g.` + three. The truncated form is how six pages
  // hid for three weeks: the line looked like a note rather than a work item.
  console.log(`Uncurated source pages (not curated, untranslated in all locales): ${uncurated.length}`);
  for (const p of uncurated) console.log(`  - ${p}`);
}

// Reporting tool: always succeed.
process.exit(0);

function renderMarkdown(r) {
  const marker = "<!-- translation-staleness-dashboard -->";
  const t = r.totals;
  const clean = t.stale === 0 && t.missing === 0 && t.orphan === 0 && (t.decurated ?? 0) === 0
    && (t["override-drift"] ?? 0) === 0 && (t["override-snapshot-missing"] ?? 0) === 0 && (t["override-map-drift"] ?? 0) === 0;
  const unbaselined = t["override-unbaselined"] ?? 0;
  const coverageUnavailable = r.coverageUnavailable === true;
  let md = `${marker}\n# 🌐 Translation staleness dashboard\n\n`;
  md += `_Auto-generated by \`translation/detect-staleness.mjs\`. Do not edit by hand — edits are overwritten._\n\n`;
  md += `**📖 [Category glossary — what each column means](#category-glossary)**\n\n`;
  if (r.generatedAgainstCommit) md += `Against \`${r.generatedAgainstCommit.slice(0, 12)}\` · ${t.curatedPages} curated pages × ${t.locales} locales.\n\n`;
  if (coverageUnavailable) md += `⚠️ **Served-EN coverage unavailable** — the frontend checkout is present but its \`served-en-snapshot/\` is missing; override pages were judged on raw EN only.\n\n`;
  const nUncurated = r.uncuratedSourcePages.length;
  if (clean) {
    // Shared verdict with stdout: only claim full freshness when nothing is
    // actionable AND no verification gaps remain.
    if (unbaselined > 0 || coverageUnavailable) {
      md += `✅ **No actionable findings**, but freshness is NOT fully verified: ${unbaselined} override pair(s) lack a served baseline${coverageUnavailable ? " and served-EN coverage is unavailable" : ""}.\n\n`;
    } else {
      md += `✅ **All ${t.pairs} curated (page × locale) pairs are fresh.** Nothing to sync.\n\n`;
    }
    if (nUncurated) {
      md += `⚠️ **${nUncurated} English page(s) are not curated**, so they are invisible to `;
      md += `every count above — untranslated, and not reported as missing. See below.\n`;
    }
    if (nUncurated) md += renderUncurated(r);
    return md;
  }
  // `uncurated` belongs in the summary table, not only in a section at the bottom.
  // It was already rendered — as the LAST section, under a details list that can
  // run to hundreds of rows — so it was technically visible and never seen. A
  // number in the first screenful is the whole fix.
  md += `| | stale | missing | orphan | decurated | override-drift | snapshot-missing | map-drift | unbaselined | uncurated | high-severity |\n|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n`;
  md += `| **total** | ${t.stale} | ${t.missing} | ${t.orphan} | ${t.decurated ?? 0} | ${t["override-drift"] ?? 0} | ${t["override-snapshot-missing"] ?? 0} | ${t["override-map-drift"] ?? 0} | ${t["override-unbaselined"] ?? 0} | ${nUncurated} | ${t.highSeverity} |\n\n`;
  if (nUncurated) {
    md += `> ⚠️ **${nUncurated} uncurated English page(s)** — untranslated in all ${t.locales} locales and `;
    md += `counted in none of the columns above, because a page that was never curated cannot be `;
    md += `stale or missing. [Jump to the list](#uncurated-source-pages).\n\n`;
  }
  if (t.highSeverity) {
    md += `## 🚨 High-severity (safety-critical — out-of-band sync)\n\n`;
    for (const f of r.findings.filter((x) => x.highSeverity)) {
      md += `- \`${f.page}\` — **${f.locale}** (${f.status}, ${f.engine ?? "?"}${f.severityBasis ? `, ${f.severityBasis}` : ""})\n`;
    }
    md += `\n`;
  }
  md += `## Per-locale\n\n| locale | stale | missing | orphan | decurated | override-drift | snapshot-missing | map-drift |\n|---|---:|---:|---:|---:|---:|---:|---:|\n`;
  for (const loc of Object.keys(r.perLocale).sort()) {
    const s = r.perLocale[loc];
    if (s.stale || s.missing || s.orphan || s.decurated || s["override-drift"] || s["override-snapshot-missing"] || s["override-map-drift"]) {
      md += `| ${loc} | ${s.stale} | ${s.missing} | ${s.orphan} | ${s.decurated ?? 0} | ${s["override-drift"]} | ${s["override-snapshot-missing"]} | ${s["override-map-drift"] ?? 0} |\n`;
    }
  }
  md += `\n## Details\n\n`;
  for (const status of ["stale", "override-drift", "override-snapshot-missing", "override-map-drift", "orphan", "decurated", "missing", "override-unbaselined"]) {
    const rows = r.findings.filter((f) => f.status === status);
    if (!rows.length) continue;
    md += `### ${status} (${rows.length})\n\n`;
    const byPage = {};
    for (const f of rows) (byPage[f.page] = byPage[f.page] || []).push(f.locale);
    for (const page of Object.keys(byPage).sort()) {
      md += `- \`${page}\` → ${byPage[page].sort().join(", ")}\n`;
    }
    md += `\n`;
  }
  md += renderUncurated(r);
  md += renderGlossary();
  return md;
}

function renderGlossary() {
  let md = `\n## Category glossary\n\n`;
  md += `What each column of the dashboard means and the remedy each implies — every category has a *different* fix, which is why they are tracked separately:\n\n`;
  md += `| Category | Meaning | Remedy |\n|---|---|---|\n`;
  md += `| **stale** | English changed since the last sync; translation exists but is behind the source (delta ≈ how far). | Retranslate the drifted parts (Luna round). |\n`;
  md += `| **missing** | No translation exists at all. | First translation. |\n`;
  md += `| **orphan** | Translated page exists but its English counterpart was renamed or deleted. | Rename or delete the translation to match. |\n`;
  md += `| **decurated** | English page was removed from the curation list but translations still exist. | Remove the translations (they are no longer synced). |\n`;
  md += `| **override-drift** | For override-managed pages (English sourced from the served snapshot), the snapshot changed since the stamp. | Snapshot-path sync: restamp/re-derive rather than plain retranslate. |\n`;
  md += `| **snapshot-missing** | An override page's served snapshot file is absent — drift can't even be judged. | Fix snapshot generation/checkout. |\n`;
  md += `| **map-drift** | The slug→snapshot mapping changed since the stamp; translation may point at the wrong source path. | Re-map and restamp. |\n`;
  md += `| **unbaselined** | Translation has no baseline stamp (no recorded src/served hash), so currency can't be judged — usually arrived outside the sync pipeline. | One-time baselining, then normal drift tracking. |\n`;
  md += `| **uncurated** | Translated page exists for something not on the curated page list. | Curate it or remove it. |\n`;
  md += `| **high-severity** | Not a drift kind — a risk overlay: safety-critical pages (wallet setup, keys, addresses, funding) that are in any bad state above. A stale fee table is cosmetic; a stale seed-key warning can cost money. | Same remedy as the underlying state, but prioritized. |\n`;
  return md;
}

function renderUncurated(r) {
  if (!r.uncuratedSourcePages.length) return "";
  let md = `## Uncurated source pages\n\n`;
  md += `In \`site/\` but not in \`curated-pages.txt\`. These are **untranslated in every locale** and the `;
  md += `frontend serves English for them. That is legal and sometimes intended — but nothing else `;
  md += `reports them, so each one is either a deliberate scope decision or a silent gap.\n\n`;
  md += `To translate one: add its path to \`translation/curated-pages.txt\`. It then shows up as `;
  md += `\`missing\` × ${r.totals.locales} and the next sync fills it.\n\n`;
  for (const p of r.uncuratedSourcePages) md += `- \`${p}\`\n`;
  return md + `\n`;
}
