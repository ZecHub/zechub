// Regression suite for translation/glossary/validate.mjs CLI behaviour.
//
// Each test runs the real CLI inside a throwaway git repository so the
// base-resolution, git-read, symlink-invocation, and site-directory paths are
// exercised end to end rather than mocked.
import { strict as assert } from "node:assert";
import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { test } from "node:test";

const here = (p) => new URL(p, import.meta.url);
const SRC_VALIDATE = fileURLToPath(here("../validate.mjs"));
const SRC_GLOSSARY = fileURLToPath(here("./glossary.mjs"));

const TERMS_EN = {
  version: 1,
  terms: [
    {
      id: "wallet",
      english: "wallet",
      pos: "noun",
      definition: "Software that holds keys and sends transactions.",
      match: ["wallet", "wallets"],
      category: "concept",
      default_policy: "translate",
      applies_to: "both",
    },
  ],
};

const PROTECTED_TERMS = {
  preserveVerbatim: ["Zcash"],
};

function makeGlossary({
  locale = "id",
  version = 1,
  target = "dompet",
  prefixes = ["guides/"],
  changelog = [],
} = {}) {
  return {
    locale,
    version,
    meta: {
      language_name: "Indonesian",
      native_name: "Bahasa Indonesia",
      engine: "llm",
      script: "Latn",
      dir: "ltr",
      language_lead: [],
      last_review: "2026-10-09",
    },
    style: {
      register: {
        default: "anda",
        rules: [{ register: "kamu", prefixes }],
        ui: "anda",
        text: { kamu: "Use kamu.", anda: "Use Anda." },
      },
      english_in_brackets: "never",
      loanwords: "keep-english",
    },
    terms: {
      wallet: {
        target,
        forms: [target],
        applies_to: "both",
        status: "approved",
        reviewed_by: ["@reviewer"],
        reviewed_at: "2026-10-09",
      },
    },
    phrases: {},
    changelog,
  };
}

function writeJson(path, value) {
  writeFileSync(path, JSON.stringify(value, null, 2) + "\n");
}

function initRepo(t, { glossary = makeGlossary(), siteFiles = ["site/guides/intro.md"] } = {}) {
  const repo = mkdtempSync(join(tmpdir(), "glossary-validate-"));
  t.after(() => rmSync(repo, { recursive: true, force: true }));

  mkdirSync(join(repo, "translation/glossary/lib"), { recursive: true });
  copyFileSync(SRC_VALIDATE, join(repo, "translation/glossary/validate.mjs"));
  copyFileSync(SRC_GLOSSARY, join(repo, "translation/glossary/lib/glossary.mjs"));
  writeJson(join(repo, "translation/protected-terms.json"), PROTECTED_TERMS);
  writeJson(join(repo, "translation/glossary/terms.en.json"), TERMS_EN);
  if (glossary !== null) {
    writeJson(join(repo, `translation/glossary/${glossary.locale}.json`), glossary);
  }
  for (const rel of siteFiles) {
    const abs = join(repo, rel);
    mkdirSync(join(abs, ".."), { recursive: true });
    writeFileSync(abs, "# Page\n");
  }

  const git = (...args) =>
    execFileSync("git", ["-C", repo, ...args], { encoding: "utf8" });
  git("init", "-q");
  git("config", "core.autocrlf", "false");
  git("config", "user.email", "test@example.invalid");
  git("config", "user.name", "Test");
  git("add", "-A");
  git("commit", "-qm", "base", "--no-verify");
  git("branch", "-M", "main");

  const run = (args = [], scriptPath = join(repo, "translation/glossary/validate.mjs")) =>
    spawnSync(process.execPath, [scriptPath, ...args], { cwd: repo, encoding: "utf8" });

  return { repo, git, run };
}

test("--base compares against merge-base, not a main tip that moved ahead of the branch", (t) => {
  const { repo, git, run } = initRepo(t);

  // Branch cut while main is at version 1.
  git("checkout", "-qb", "pr");
  writeFileSync(join(repo, "site/guides/intro.md"), "# Updated page\n");
  git("add", "site/guides/intro.md");
  git("commit", "-qm", "unrelated page edit", "--no-verify");

  // Meanwhile, main bumps id.json to version 2.
  git("checkout", "-q", "main");
  writeJson(
    join(repo, "translation/glossary/id.json"),
    makeGlossary({
      version: 2,
      target: "dompet digital",
      changelog: [{ version: 2, date: "2026-10-10", terms: ["wallet"] }],
    }),
  );
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "main bumps glossary to v2", "--no-verify");

  // Checking the branch against main must use merge-base (v1), not main's tip (v2).
  git("checkout", "-q", "pr");
  const r = run(["--base", "main"]);
  assert.equal(r.status, 0, `expected exit 0, got ${r.status}\nstdout: ${r.stdout}\nstderr: ${r.stderr}`);
  assert.match(r.stdout, /glossary OK/);
});

test("--base still catches an unbumped approved glossary edit on the branch", (t) => {
  const { repo, git, run } = initRepo(t);

  git("checkout", "-qb", "pr");
  writeJson(
    join(repo, "translation/glossary/id.json"),
    makeGlossary({ version: 1, target: "dompet baru" }),
  );
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "edit approved entry without version bump", "--no-verify");

  const r = run(["--base", "main"]);
  assert.equal(r.status, 1, `expected exit 1, got ${r.status}\nstdout: ${r.stdout}\nstderr: ${r.stderr}`);
  assert.match(r.stderr, /\[rule 7\].*version must be 2/);
});

test("--base fails closed when an existing base glossary is malformed JSON instead of skipping rule 7", (t) => {
  const { repo, git, run } = initRepo(t, { glossary: null });

  // Commit malformed JSON at base so the file exists in the base tree.
  writeFileSync(join(repo, "translation/glossary/id.json"), "{ not valid json\n");
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "corrupt base glossary", "--no-verify");

  git("checkout", "-qb", "pr");
  writeJson(join(repo, "translation/glossary/id.json"), makeGlossary({ version: 1 }));
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "replace corrupt glossary", "--no-verify");

  const r = run(["--base", "main"]);
  assert.equal(r.status, 1, `expected fail-closed exit 1, got ${r.status}\nstdout: ${r.stdout}\nstderr: ${r.stderr}`);
  assert.match(r.stderr, /id\.json/);
});

test("--base fails closed when an existing base glossary parses to null instead of skipping rule 7", (t) => {
  const { repo, git, run } = initRepo(t, { glossary: null });

  writeFileSync(join(repo, "translation/glossary/id.json"), "null\n");
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "null base glossary", "--no-verify");

  git("checkout", "-qb", "pr");
  writeJson(join(repo, "translation/glossary/id.json"), makeGlossary({ version: 1 }));
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "replace null glossary", "--no-verify");

  const r = run(["--base", "main"]);
  assert.equal(r.status, 1, `expected fail-closed exit 1, got ${r.status}\nstdout: ${r.stdout}\nstderr: ${r.stderr}`);
  assert.match(r.stderr, /id\.json/);
});

test("--base accepts a genuinely new locale glossary absent at the base", (t) => {
  const { repo, git, run } = initRepo(t, { glossary: null });

  git("checkout", "-qb", "pr");
  writeJson(join(repo, "translation/glossary/id.json"), makeGlossary({ version: 1 }));
  git("add", "translation/glossary/id.json");
  git("commit", "-qm", "introduce id glossary", "--no-verify");

  const r = run(["--base", "main"]);
  assert.equal(r.status, 0, `expected exit 0, got ${r.status}\nstdout: ${r.stdout}\nstderr: ${r.stderr}`);
  assert.match(r.stdout, /glossary OK/);
});

test("invoking validate.mjs through a symlink or junction still executes validation", (t) => {
  const { repo, run } = initRepo(t);
  const linkParent = mkdtempSync(join(tmpdir(), "gv-link "));
  t.after(() => rmSync(linkParent, { recursive: true, force: true }));
  const link = join(linkParent, "checkout");
  symlinkSync(repo, link, process.platform === "win32" ? "junction" : "dir");
  const linkedScript = join(link, "translation/glossary/validate.mjs");

  // Valid glossary through symlink must print confirmation, not silently exit 0.
  const ok = run([], linkedScript);
  assert.equal(ok.status, 0, `expected exit 0, got ${ok.status}\nstderr: ${ok.stderr}`);
  assert.match(ok.stdout, /glossary OK/);

  // Broken glossary through symlink must FAIL (exit 1), never silently exit 0.
  const broken = makeGlossary();
  broken.terms.unknown_id = { ...broken.terms.wallet };
  writeJson(join(repo, "translation/glossary/id.json"), broken);

  const bad = run([], linkedScript);
  assert.equal(bad.status, 1, `expected exit 1 through symlink, got ${bad.status}\nstdout: ${bad.stdout}\nstderr: ${bad.stderr}`);
  assert.match(bad.stderr, /\[rule 1\]/);
});

test("siteDirectories handles non-ASCII folder names when core.quotePath is enabled", (t) => {
  const { repo, git, run } = initRepo(t, {
    glossary: makeGlossary({ prefixes: ["Café/"] }),
    siteFiles: ["site/Café/intro.md"],
  });
  git("config", "core.quotePath", "true");

  const r = run();
  assert.equal(r.status, 0, `expected exit 0 for non-ASCII site folder, got ${r.status}\nstdout: ${r.stdout}\nstderr: ${r.stderr}`);
  assert.match(r.stdout, /glossary OK/);
});

test("--base with missing, empty, or unresolvable ref fails closed", (t) => {
  const { run } = initRepo(t);
  for (const args of [["--base"], ["--base", ""], ["--base", "--other"], ["--base", "no-such-ref-xyz"]]) {
    const r = run(args);
    assert.equal(r.status, 1, `expected exit 1 for ${JSON.stringify(args)}`);
    assert.equal(r.stdout, "");
  }
});

test("importing validate.mjs does not execute the CLI", () => {
  const out = execFileSync(
    process.execPath,
    ["--input-type=module", "--eval", `await import(${JSON.stringify(pathToFileURL(SRC_VALIDATE).href)})`],
    { encoding: "utf8" },
  );
  assert.equal(out, "");
});
