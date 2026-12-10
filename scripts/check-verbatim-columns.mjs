// Table columns a translation must carry VERBATIM from the English page.
//
// A glossary's term column is vocabulary: readers must be able to look the
// English term up. Russian may add a reading label before the exact source term
// in parentheses; it may not replace the English lookup vocabulary. Otherwise,
// only the explanation is translated. Translated, the terms became glosses —
// sw "Wito wa Mtaalamu wa Miti" ("call of the tree expert") for Arborist Call —
// in all 18 locales, 1,954 cells on 2026-09-26. Identifier columns are the
// same: RPC parameter names (`timeout`, `passphrase`) in a Parameter column
// were translated into ordinary words.
//
// A column is verbatim when its header — the table row just above the |---|
// separator — is one of HEADERS. The header cell itself stays translatable (it
// is a label for readers); every data cell in that column must equal the
// English cell on the same line, except the narrowly scoped Russian bilingual
// vocabulary/display labels below. A page or row that cannot be aligned (line or
// cell count differs from English) is reported as a notice, never guessed at
// and never a failure: that is drift the next sync of the page repairs, and it
// must not block an unrelated change. Code blocks are skipped.
//
// Usage: node scripts/check-verbatim-columns.mjs [--fix] [--files a.md,b.md]
//   --files limits to translation paths (translations/<loc>/site/<page>).
//   --fix   copies the English cells into place.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const HEADERS = new Set([
  "term", "terms", "parameter", "parameters", "param", "field", "fields", "flag", "flags",
  "option", "options", "argument", "arguments", "key", "method", "endpoint", "variable", "env",
]);
const SEPARATOR = /^\s*\|[\s:\-|]+\|\s*$/;
const isRow = (l) => l.trim().startsWith("|");
export const cells = (l) => l.split(/(?<!\\)\|/);
const headerKey = (c) => c.trim().replace(/^[*`_]+|[*`_]+$/g, "").trim().toLowerCase();

// These are reviewed human-facing display labels, not RPC methods, parameter
// names or certificate identifiers. Keep this allowlist both page- and
// source-cell-specific: a different Field/Key/Method table on the same page must
// still preserve identifiers verbatim. English labels and embedded code remain
// intact in the bilingual suffix.
export const RU_DISPLAY_LABELS = {
  "Using_Zcash/Zecmap.md": {
    field: new Set(["Business name", "Website or contact", "Location", "Category", "Evidence", "Payment notes"]),
  },
  "guides/Verifying_Zcash_Releases.md": {
    field: new Set(["OIDC issuer", "Source repository", "Build commit", "Ref", "Runner environment", "Workflow run", "Repository visibility", "Rekor log index", "Entry type", "Integrated at"]),
    method: new Set(["`SHA256SUMS` + Sigstore bundle", "Detached GPG `.asc`, SLSA provenance, SBOM", "Store signing; standalone Android binaries GPG-signed"]),
  },
  "Research/FROST_and_Viewing_Keys_Zcash_Dash_Interop.md": {
    key: new Set(["Spending key", "Spend authorizing key (`ask`)", "Full Viewing Key (`ak`, `nk`, `rivk`)", "Incoming Viewing Key", "Outgoing Viewing Key", "Diversified address"]),
  },
  "Zcash_Tech/Orchard.md": {
    field: new Set(["Value commitment (`cv`)", "Nullifier (`nf`)", "Randomized verification key (`rk`)", "Note commitment (`cmx`)", "Ephemeral key", "Note ciphertext (`encCiphertext`)", "Outgoing ciphertext (`outCiphertext`)"]),
  },
  "Zcash_Tech/Payment_Disclosures.md": {
    method: new Set(["Transaction ID", "Screenshot or receipt", "Payment disclosure", "Incoming Viewing Key", "Full Viewing Key"]),
  },
};

// Strip surrounding emphasis only; preserve the text and code delimiters inside.
const unEmphasize = (s) => {
  let text = s.trim(), previous;
  do {
    previous = text;
    text = text.replace(/^(\*\*|__|\*|_)([\s\S]+)\1$/, "$2");
  } while (text !== previous);
  return text;
};
const visibleReadingLabel = (s) => s
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
  .replace(/<[^>]*>/g, "")
  .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
  .replace(/\]\([^)]*\)/g, "]")
  .replace(/(`+)[\s\S]*?\1/g, "")
  .replace(/https?:\/\/\S+/g, "");
export function isRussianBilingualCell(english, translated, { locale, page, header }) {
  if (locale !== "ru") return false;
  const source = unEmphasize(english), target = unEmphasize(translated);
  if (/^(`+)[\s\S]*?\1$/.test(source)) return false; // A code identifier is never vocabulary.
  const key = headerKey(header);
  if (key !== "term" && key !== "terms" && !RU_DISPLAY_LABELS[page]?.[key]?.has(english.trim())) return false;
  const suffix = ` (${source})`;
  if (!target.endsWith(suffix)) return false;
  const prefix = target.slice(0, -suffix.length).trim();
  return /[А-Яа-яЁё]/.test(visibleReadingLabel(prefix));
}

// { line index: [cell indexes] } for every data row of a table with a verbatim column.
export function verbatimCells(enLines) {
  const out = new Map();
  let cols = null;
  let fence = null;
  enLines.forEach((line, i) => {
    const f = line.match(/^\s*(```|~~~)/);
    if (fence) { if (f && f[1] === fence) fence = null; return; }
    if (f) { fence = f[1]; return; }
    if (!isRow(line)) { cols = null; return; }
    if (i + 1 < enLines.length && SEPARATOR.test(enLines[i + 1])) {
      const c = cells(line).map((x, n) => (HEADERS.has(headerKey(x)) ? n : -1)).filter((n) => n >= 0);
      cols = c.length ? c : null;
      return;                     // the header row: its label stays translatable
    }
    if (cols && !SEPARATOR.test(line)) out.set(i, cols);
  });
  return out;
}

function main() {
  const arg = (n, d = "") => { const i = process.argv.indexOf(n); return i > -1 ? (process.argv[i + 1] ?? d) : d; };
  const fix = process.argv.includes("--fix");
  const only = new Set(arg("--files").split(",").map((s) => s.trim()).filter(Boolean));
  const curated = readFileSync("translation/curated-pages.txt", "utf8").split("\n")
    .map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
  const locales = readdirSync("translations").filter((l) => !l.startsWith(".")).sort();
  let checked = 0, fixedCells = 0;
  const problems = [];
  const notices = [];
  for (const page of curated) {
    const enPath = `site/${page}`;
    if (!existsSync(enPath)) continue;
    const en = readFileSync(enPath, "utf8").split("\n");
    const want = verbatimCells(en);
    const rowHeaders = new Map();
    let activeHeader = null;
    en.forEach((line, i) => {
      if (!isRow(line)) activeHeader = null;
      if (i + 1 < en.length && isRow(line) && SEPARATOR.test(en[i + 1])) activeHeader = cells(line);
      if (want.has(i)) rowHeaders.set(i, activeHeader);
    });
    if (!want.size) continue;
    for (const loc of locales) {
      const trPath = `translations/${loc}/site/${page}`;
      if (!existsSync(trPath) || (only.size && !only.has(trPath))) continue;
      checked++;
      const tr = readFileSync(trPath, "utf8").split("\n");
      if (tr.length !== en.length) { notices.push(`${trPath}: ${tr.length} lines vs ${en.length} in English — not checked`); continue; }
      let changed = false;
      for (const [i, cols] of want) {
        const ec = cells(en[i]), tc = cells(tr[i]);
        if (tc.length !== ec.length) { notices.push(`${trPath}:${i + 1}: ${tc.length - 1} cells vs ${ec.length - 1} in English — not checked`); continue; }
        for (const n of cols) {
          if (tc[n].trim() === ec[n].trim()) continue;
          if (isRussianBilingualCell(ec[n], tc[n], { locale: loc, page, header: rowHeaders.get(i)?.[n] ?? "" })) continue;
          if (fix) { tc[n] = ec[n]; changed = true; fixedCells++; }
          else problems.push(`${trPath}:${i + 1}: column must be verbatim English\n    want: ${ec[n].trim()}\n    got:  ${tc[n].trim()}`);
        }
        if (fix) tr[i] = tc.join("|");
      }
      if (changed) writeFileSync(trPath, tr.join("\n"));
    }
  }
  for (const n of notices) console.log(`notice: ${n}`);
  if (fix) console.log(`verbatim columns: restored ${fixedCells} cell(s) across ${checked} translation(s).`);
  if (problems.length) {
    for (const p of problems.slice(0, 40)) console.error(p);
    if (problems.length > 40) console.error(`…and ${problems.length - 40} more`);
    console.error(`\nverbatim-columns check FAILED — ${problems.length} problem(s). Run with --fix to copy the English cells.`);
    process.exit(1);
  }
  if (!fix) console.log(`verbatim columns OK — ${checked} translation(s).`);
}

// Compare file URLs after platform-specific path conversion and URL escaping.
// Importing the helpers from an eval or another module must not run the CLI.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
