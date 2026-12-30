// Validate the community-reviewed glossaries.
//
// Usage: node translation/glossary/validate.mjs [--base <ref>]
//   (run from anywhere; paths are resolved from this file)
//
// Checks translation/glossary/terms.en.json, then every
// translation/glossary/<loc>.json against it and against
// translation/protected-terms.json, with the rules in lib/glossary.mjs.
// Passes cleanly when no locale file exists yet, so the shared list can land
// before the first review does.
//
// Rule 8 (register prefixes must name real folders) reads the directories
// under site/ from git, not from the disk: the steward's checkout is sparse,
// and a folder missing from a sparse checkout still exists for every reader.
// Outside a git checkout it falls back to walking the disk.
//
// With --base, rule 7 also runs: a change to an approved entry must bump
// `version` by one and name the change in the changelog. A glossary absent at
// the base is new and has nothing to compare against. A base that was
// REQUESTED but cannot be resolved is fatal, never a silent skip, in the same
// way as scripts/check-protected-terms.mjs.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  checkVersionBump,
  formatError,
  validateLocale,
  validateTermsEn,
} from "./lib/glossary.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const dir = join(root, "translation/glossary");
const NOT_LOCALES = new Set(["terms.en.json", "schema.json", "review-instructions.json"]);
const MAX_GIT_OUTPUT = 64 * 1024 * 1024;

function die(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function git(args) {
  return execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: MAX_GIT_OUTPUT,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function resolveBase() {
  const i = process.argv.indexOf("--base");
  if (i < 0) return null;
  const ref = process.argv[i + 1];
  if (!ref || ref.startsWith("--")) die("--base requires a ref. Omit --base to skip the version check.");
  let baseSha;
  try {
    baseSha = git(["rev-parse", "--verify", "--quiet", `${ref}^{commit}`]).trim();
  } catch {
    die(`base ref "${ref}" could not be resolved; refusing to skip the version check (shallow clone? run CI with fetch-depth: 0).`);
  }
  // Compare against the merge-base rather than the base tip, so commits that
  // landed on the base branch after this branch was cut do not look like
  // version regressions here.
  try {
    return git(["merge-base", baseSha, "HEAD"]).trim() || baseSha;
  } catch {
    return baseSha; // unrelated history — compare against the base commit itself
  }
}

export function siteDirectories() {
  try {
    // -z prevents git from C-quoting non-ASCII folder names when core.quotePath is enabled.
    const out = git(["ls-tree", "-r", "-d", "-z", "--name-only", "HEAD", "site"]);
    return out.split("\0").filter(Boolean).map((p) => p.replace(/^site\//, "")).filter((p) => p !== "site");
  } catch {
    const dirs = [];
    const walk = (abs, rel) => {
      for (const e of readdirSync(abs, { withFileTypes: true })) {
        if (!e.isDirectory()) continue;
        const r = rel ? `${rel}/${e.name}` : e.name;
        dirs.push(r);
        walk(join(abs, e.name), r);
      }
    };
    if (existsSync(join(root, "site"))) walk(join(root, "site"), "");
    return dirs;
  }
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    die(`${path}: ${e.message}`);
  }
}

// Probe existence with ls-tree rather than inferring absence from a failed
// `git show` or `JSON.parse`: an unreadable blob or corrupt base file must fail
// closed instead of silently treating an existing glossary as newly added.
function readBaseGlossary(baseSha, file) {
  const rel = `translation/glossary/${file}`;
  let listed;
  try {
    listed = git(["ls-tree", "-z", "--name-only", baseSha, "--", rel]);
  } catch (e) {
    die(`could not check whether ${rel} exists at base ${baseSha.slice(0, 9)}: ${e.message}`);
  }
  if (listed.replace(/\0+$/, "").length === 0) return null; // new in this change

  let raw;
  try {
    raw = git(["show", `${baseSha}:${rel}`]);
  } catch (e) {
    die(`${rel} exists at base ${baseSha.slice(0, 9)} but could not be read: ${e.message}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    die(`${rel} at base ${baseSha.slice(0, 9)} is not valid JSON: ${e.message}`);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    die(`${rel} at base ${baseSha.slice(0, 9)} is not a JSON object — refusing to skip rule 7.`);
  }
  return parsed;
}

// Compare real paths so invoking through a symlinked/junctioned checkout does
// not skip the CLI and exit 0 silently.
const isMain = (() => {
  try {
    return !!process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]);
  } catch {
    return false;
  }
})();
if (isMain) {
  const baseSha = resolveBase();
  const termsEn = readJson(join(dir, "terms.en.json"));
  const { preserveVerbatim = [] } = readJson(join(root, "translation/protected-terms.json"));
  const problems = [];

  problems.push(...validateTermsEn(termsEn, { preserveVerbatim }));

  const files = readdirSync(dir).filter((f) => f.endsWith(".json") && !NOT_LOCALES.has(f)).sort();
  const siteDirs = files.length ? siteDirectories() : [];
  for (const file of files) {
    const loc = file.replace(/\.json$/, "");
    const glossary = readJson(join(dir, file));
    problems.push(...validateLocale(glossary, { termsEn, preserveVerbatim, siteDirs, fileLocale: loc }));
    if (baseSha) {
      const base = readBaseGlossary(baseSha, file);
      problems.push(...checkVersionBump(base, glossary));
    }
    const n = Object.keys(glossary.terms ?? {}).length;
    const p = Object.keys(glossary.phrases ?? {}).length;
    console.log(`${file}: ${n} terms, ${p} phrases, version ${glossary.version}`);
  }

  if (problems.length) {
    for (const e of problems) console.error(`::error::${formatError(e)}`);
    die(`${problems.length} glossary problem(s)`);
  }
  console.log(`glossary OK: terms.en.json (${termsEn.terms.length} terms), ${files.length} locale file(s)${baseSha ? `, version checked against ${baseSha.slice(0, 9)}` : ""}`);
}
