// Finds wiki text that still describes an activated network upgrade as pending.
//
// NU8 activated on Mainnet at block 3,685,000 on 17 December 2026. Two days
// later the NU8 page still said "No Mainnet activation date is set yet", and
// the app still showed "Mainnet NU8 not active yet". Nothing in CI could know:
// whether a sentence is true depends on the chain, not on the text.
//
// This reads the chain instead. Activation heights come from Zebra's source,
// the current height from a block explorer, and every upgrade whose height
// the chain has passed is checked against the English pages (site/**/*.md,
// archive/ excluded) and, with --app-dir, the wiki app's source strings.
// A finding is a sentence where the upgrade is the subject of a "pending"
// phrase: "NU8 is due for activation", "It has no Mainnet date" on the NU8
// page, "When Bonsai activates". Reporting only: it never edits content.
//
// Usage:
//   node chain-freshness/check-freshness.mjs [--json out.json] [--markdown out.md]
//        [--app-dir ../zechub-wiki] [--heights heights.json] [--tip 3692699]
//
// --heights and --tip replace the network lookups (tests, offline runs).
// Exit status: 0 when the scan ran, 1 when an input could not be read.

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { loadSlugMap, snapshotFileName } from "../translation/lib/override-snapshot.mjs";

const ZEBRA_CONSTANTS =
  "https://raw.githubusercontent.com/ZcashFoundation/zebra/main/zebra-chain/src/parameters/constants.rs";
const TIP_SOURCES = [
  {
    name: "ZecBlock",
    url: "https://api.zecblock.com/v1/blocks?limit=1",
    read: (j) => ({ height: Number(j?.data?.[0]?.height), time: Number(j?.data?.[0]?.timestamp) }),
  },
  {
    name: "Blockchair",
    url: "https://api.blockchair.com/zcash/stats",
    read: (j) => ({
      height: Number(j?.data?.best_block_height),
      time: Date.parse(`${String(j?.data?.best_block_time).replace(" ", "T")}Z`) / 1000,
    }),
  },
];
// A tip older than this is treated as a stalled source, not the chain.
const MAX_TIP_AGE_SECONDS = 6 * 60 * 60;

// Other names a page may use for an upgrade. Bonsai, the hash-based
// transparent signature scheme, ships in NU8 and pages say "when Bonsai
// activates". Add an entry when a new upgrade gets a feature-name.
export const ALIASES = { NU8: ["Bonsai"] };

// Phrases that call an upgrade pending. Each is checked only in a sentence
// where the upgrade is the subject (see findInText), so "ZSAs are not live
// and not part of NU7" is not a finding about NU7.
//
// "stale" phrases state a status that activation made false. "review"
// phrases are future tense ("when NU7 activates, old nodes stop"): stale on
// a how-to page, still fine in an explanation of what the upgrade changed,
// so they are listed separately for a person to judge.
const PENDING = [
  [/\bno mainnet (?:activation )?(?:date|height)\b/i, "stale"],
  [/\bnot (?:yet )?(?:active|activated|live)\b/i, "stale"],
  [/\b(?:isn't|is not|hasn't|has not|haven't|have not) (?:yet )?(?:active|activated|live|been activated|gone live)\b/i, "stale"],
  [/\bdue (?:for activation|to activate)\b/i, "stale"],
  [/\bwill (?:activate|go live)\b/i, "stale"],
  [/\b(?:expected|scheduled|planned|set) to (?:activate|go live)\b/i, "stale"],
  [/\bactivation is (?:expected|planned|scheduled)\b/i, "stale"],
  [/\bactivation height (?:is|will be) set\b/i, "stale"],
  [/\bis the next (?:zcash )?(?:network )?upgrade\b/i, "stale"],
  [/\bupcoming\b/i, "stale"],
  [/\b(?:when|once|after|until) (?:it|this upgrade|the upgrade|NAME) (?:activates|goes live|is activated)\b/i, "review"],
  [/\b(?:targeted|planned|slated|scheduled) for NAME\b/i, "review"],
];

const LABELS = { NU6_1: "NU6.1", NU6_2: "NU6.2", NU6_3: "NU6.3" };

/** Mainnet activation heights from Zebra's constants.rs, NU5 onwards. */
export function parseZebraHeights(source) {
  const start = source.indexOf("pub mod mainnet");
  if (start < 0) throw new Error("no `pub mod mainnet` in Zebra constants");
  const block = source.slice(start, source.indexOf("\n    }", start));
  const heights = {};
  for (const m of block.matchAll(/pub const (NU\d+(?:_\d+)?): Height = Height\(([\d_]+)\)/g)) {
    heights[LABELS[m[1]] ?? m[1]] = Number(m[2].replaceAll("_", ""));
  }
  if (!Object.keys(heights).length) throw new Error("no NU heights in Zebra's mainnet module");
  return heights;
}

/** Turns markdown into the text a reader sees, keeping line numbers. */
export function readableLines(markdown) {
  let fenced = false;
  return markdown.split("\n").map((line) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced;
      return "";
    }
    if (fenced) return "";
    return line
      .replace(/<!--.*?-->/g, " ")
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/[*_`]/g, "");
  });
}

/** Turns a line of TS/TSX into its visible strings, or "" for comments. */
export function appTextLine(line) {
  const t = line.trim();
  if (/^(\/\/|\/\*|\*)/.test(t) || /^import\b/.test(t)) return "";
  return line.replace(/<[^>]+>/g, " ").replace(/\{[^{}]*\}/g, " ").replace(/\s+/g, " ");
}

function nameRegex(name) {
  // "NU6" must not match "NU6.1".
  return new RegExp(`\\b${name.replace(".", "\\.")}\\b(?!\\.\\d)`, "i");
}

/**
 * Pending-status sentences about any upgrade in `active` (name -> height)
 * in one text. `pageUpgrade` is the upgrade the whole page is about, if any:
 * there, a sentence needs no name ("It has no Mainnet date.").
 */
export function findInText(lines, active, pageUpgrade = null) {
  const found = [];
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    for (const [upgrade, height] of Object.entries(active)) {
      const names = [upgrade, ...(ALIASES[upgrade] ?? [])];
      const named = names.map((n) => nameRegex(n).exec(line)).filter(Boolean);
      if (!named.length && pageUpgrade !== upgrade) continue;
      let offset = 0;
      let prevStart = 0;
      for (const sentence of line.split(/(?<=[.!?])\s+/)) {
        const at = line.indexOf(sentence, offset);
        offset = at + sentence.length;
        const scopeStart = prevStart;
        prevStart = at;
        // Mainnet only: a Testnet sentence is about another chain.
        if (/testnet/i.test(sentence) && !/mainnet/i.test(sentence)) continue;
        for (const [pattern, tier] of PENDING) {
          const alt = names.map((n) => n.replace(".", "\\.")).join("|");
          const re = new RegExp(pattern.source.replace("NAME", `(?:${alt})`), "i");
          const m = re.exec(sentence);
          if (!m) continue;
          // The upgrade must be the subject: named in this sentence before the
          // phrase ends, or in the sentence just before it ("...the NU8
          // Testnet. Mainnet activation is expected shortly after."), or the
          // page is about it. A name several sentences back is about something
          // else (a long alt text listing steps).
          const phraseEnd = at + m.index + m[0].length;
          const subject =
            pageUpgrade === upgrade ||
            names.some((n) => {
              const g = new RegExp(nameRegex(n).source, "gi");
              for (let x; (x = g.exec(line)); ) if (x.index >= scopeStart && x.index < phraseEnd) return true;
              return false;
            });
          if (!subject) continue;
          const text = sentence.trim().replace(/^[\["'(\s]+/, "").replace(/["',\])\s]+$/, "");
          found.push({ line: i + 1, upgrade, height, tier, phrase: m[0], text });
          break;
        }
      }
    }
  });
  return found;
}

function walk(dir, keep, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (!["archive", "node_modules", "__tests__", ".next"].includes(name)) walk(path, keep, out);
    } else if (keep(name)) out.push(path);
  }
  return out;
}

/** The upgrade a page is about, from its filename (site/Zcash_Tech/NU8.md). */
export function pageUpgradeOf(file, active) {
  const stem = basename(file).replace(/\.mdx?$/, "").replace(/_/g, ".");
  return Object.keys(active).find((u) => u.toLowerCase() === stem.toLowerCase()) ?? null;
}

/**
 * The English a reader is served for a page: the app's rendered override
 * (served-en-snapshot/) when the page has one, else the markdown itself.
 * Pages with an override are patched at serve time, so their raw markdown
 * can be stale while the site is right, and the other way round.
 */
export function servedSource(root, appDir, rel) {
  const page = rel.replace(/^site\//, "");
  if (appDir) {
    const entry = loadSlugMap(root)[page];
    const slug =
      (typeof entry === "object" ? entry?.slug : entry) ??
      page.replace(/\.md$/, "").split("/").map((s) => s.toLowerCase().replace(/_/g, "-")).join("/");
    const snapshot = join(appDir, "served-en-snapshot", snapshotFileName(slug));
    if (existsSync(snapshot)) {
      return { repo: "zechub-wiki", file: `served-en-snapshot/${snapshotFileName(slug)}`, path: snapshot };
    }
  }
  return { repo: "zechub", file: rel, path: join(root, rel) };
}

export function scan({ root, appDir, active }) {
  const findings = [];
  for (const file of walk(join(root, "site"), (n) => n.endsWith(".md"))) {
    const rel = relative(root, file).split(sep).join("/");
    const src = servedSource(root, appDir, rel);
    const lines = readableLines(readFileSync(src.path, "utf8"));
    for (const f of findInText(lines, active, pageUpgradeOf(file, active))) {
      findings.push({ repo: src.repo, file: src.file, page: rel, ...f });
    }
  }
  if (appDir) {
    // pageOverrides/ holds [stale, fixed] string pairs: its stale halves are
    // what it replaces, and its output is already scanned via the snapshots.
    const isSource = (n) => /\.(tsx?|jsx?)$/.test(n) && !/\.(test|spec)\./.test(n);
    for (const file of walk(join(appDir, "src"), isSource)) {
      const rel = relative(appDir, file).split(sep).join("/");
      if (rel.startsWith("src/lib/pageOverrides/")) continue;
      const lines = readFileSync(file, "utf8").split("\n").map(appTextLine);
      for (const f of findInText(lines, active)) findings.push({ repo: "zechub-wiki", file: rel, ...f });
    }
  }
  return findings;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function chainTip() {
  const errors = [];
  for (const source of TIP_SOURCES) {
    try {
      const { height, time } = source.read(await fetchJson(source.url));
      const age = Date.now() / 1000 - time;
      if (!Number.isSafeInteger(height) || height <= 0) throw new Error("no height in response");
      if (!(age < MAX_TIP_AGE_SECONDS)) throw new Error(`tip is ${Math.round(age / 60)} minutes old`);
      return { height, source: source.name };
    } catch (e) {
      errors.push(`${source.name}: ${e.message}`);
    }
  }
  throw new Error(`no chain tip (${errors.join("; ")})`);
}

const EDIT = {
  zechub: (f, l) => `https://github.com/ZecHub/zechub/blob/main/${f}#L${l}`,
  "zechub-wiki": (f, l) => `https://github.com/ZecHub/zechub-wiki/blob/main/${f}#L${l}`,
};

export function toMarkdown({ tip, tipSource, heights, active, findings }) {
  const out = ["<!-- chain-freshness-dashboard -->", "# Chain freshness", ""];
  out.push(
    `Checked at Mainnet block **${tip.toLocaleString("en-US")}** (${tipSource}). ` +
      `Activation heights from [Zebra](${ZEBRA_CONSTANTS.replace("raw.githubusercontent.com", "github.com").replace("/main/", "/blob/main/")}).`,
    "",
  );
  const pending = Object.entries(heights).filter(([u]) => !active[u]);
  if (pending.length) {
    out.push(`Not yet active: ${pending.map(([u, h]) => `${u} at ${h.toLocaleString("en-US")}`).join(", ")}.`, "");
  }
  if (!findings.length) {
    out.push("No page describes an activated upgrade as pending.");
    return out.join("\n") + "\n";
  }
  const stale = findings.filter((f) => f.tier === "stale");
  const review = findings.filter((f) => f.tier === "review");
  out.push(
    `**${stale.length}** ${stale.length === 1 ? "sentence still describes" : "sentences still describe"} an activated upgrade as pending` +
      (review.length
        ? `, and ${review.length} future-tense ${review.length === 1 ? "sentence is" : "sentences are"} worth a look.`
        : "."),
    "",
  );
  const where = (f) =>
    `[${f.repo === "zechub" ? "" : `${f.repo}: `}${f.file}:${f.line}](${EDIT[f.repo](f.file, f.line)})`;
  for (const [upgrade, height] of Object.entries(active)) {
    const rows = findings.filter((f) => f.upgrade === upgrade);
    if (!rows.length) continue;
    out.push(`## ${upgrade}, active since block ${height.toLocaleString("en-US")}`, "");
    for (const [tier, title] of [["stale", "Stale"], ["review", "Worth a look (future tense)"]]) {
      const list = rows.filter((f) => f.tier === tier);
      if (!list.length) continue;
      out.push(`**${title}**`, "", "| Where | Text |", "|---|---|");
      for (const f of list) {
        // "\|" keeps the table intact; "@" + zero-width space stops a page
        // quoting a handle from pinging that person on every run.
        const text = f.text.slice(0, 200).replace(/\|/g, "\\|").replace(/@/g, "@\u200b");
        out.push(`| ${where(f)} | ${text} |`);
      }
      out.push("");
    }
  }
  out.push("Reporting only. Fix the page, and the next run drops it from this list.");
  return out.join("\n") + "\n";
}

function arg(name) {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const heightsFile = arg("--heights");
  const heights = heightsFile
    ? JSON.parse(readFileSync(heightsFile, "utf8"))
    : parseZebraHeights(await (await fetch(ZEBRA_CONSTANTS, { signal: AbortSignal.timeout(20000) })).text());
  const fixedTip = arg("--tip");
  const { height: tip, source: tipSource } = fixedTip
    ? { height: Number(fixedTip), source: "--tip" }
    : await chainTip();
  const active = Object.fromEntries(Object.entries(heights).filter(([, h]) => tip >= h));
  const findings = scan({ root, appDir: arg("--app-dir"), active });
  const report = { checkedAt: new Date().toISOString(), tip, tipSource, heights, findings };
  if (arg("--json")) writeFileSync(arg("--json"), JSON.stringify(report, null, 2) + "\n");
  const md = toMarkdown({ tip, tipSource, heights, active, findings });
  if (arg("--markdown")) writeFileSync(arg("--markdown"), md);
  else process.stdout.write(md);
  console.error(`chain-freshness: tip ${tip}, ${findings.length} finding(s)`);
}

// Run as a script, not when the tests import it. Compared by file name:
// Windows paths can differ from import.meta.url in drive-letter case.
if (process.argv[1] && basename(process.argv[1]) === "check-freshness.mjs") {
  main().catch((e) => {
    console.error(`chain-freshness: ${e.message}`);
    process.exit(1);
  });
}
