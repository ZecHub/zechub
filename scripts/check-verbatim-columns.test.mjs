// Self-test for check-verbatim-columns.mjs, run against a throwaway repo.
// Run: node scripts/check-verbatim-columns.test.mjs
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { isRussianBilingualCell } from "./check-verbatim-columns.mjs";

const SCRIPT = resolve("scripts/check-verbatim-columns.mjs");
let failures = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log(`  ${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) { failures++; console.log(`       want: ${JSON.stringify(want)}\n       got:  ${JSON.stringify(got)}`); }
};

const EN = [
  "# Glossary", "",
  "| Term | Definition |", "|------|-----------|",
  "| Arborist Call | A fortnightly developer call |",
  "| Sapling | The second shielded pool |", "",
  "| Parameter | Description |", "|---|---|", "| timeout | Seconds to wait |", "",
  "| Feature | Status |", "|---|---|", "| Memo | Live |", "",
  "```", "| Term | Meaning |", "|---|---|", "| Foo | not a real table |", "```",
].join("\n");
const SW_OK = [
  "# Kamusi", "",
  "| Neno | Ufafanuzi |", "|------|-----------|",
  "| Arborist Call | Simu ya wasanidi kila wiki mbili |",
  "| Sapling | Bwawa la pili lililolindwa |", "",
  "| Kigezo | Maelezo |", "|---|---|", "| timeout | Sekunde za kusubiri |", "",
  "| Kipengele | Hali |", "|---|---|", "| Memo | Hai |", "",
  "```", "| Neno | Maana |", "|---|---|", "| Fuu | si jedwali halisi |", "```",
].join("\n");

function repo(sw) {
  const d = mkdtempSync(join(tmpdir(), "vc-"));
  mkdirSync(join(d, "translation"));
  mkdirSync(join(d, "site/G"), { recursive: true });
  mkdirSync(join(d, "translations/sw/site/G"), { recursive: true });
  writeFileSync(join(d, "translation/curated-pages.txt"), "G/Glossary.md\n");
  writeFileSync(join(d, "site/G/Glossary.md"), EN);
  writeFileSync(join(d, "translations/sw/site/G/Glossary.md"), sw);
  return d;
}
function run(d, ...args) {
  try { return { code: 0, out: execFileSync("node", [SCRIPT, ...args], { cwd: d, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) }; }
  catch (e) { return { code: e.status, out: `${e.stdout}${e.stderr}` }; }
}
const sw = (d) => readFileSync(join(d, "translations/sw/site/G/Glossary.md"), "utf8");

let d = repo(SW_OK);
check("verbatim term and parameter cells pass; headers, prose columns and code blocks stay translated", run(d).code, 0);
check("a passing CLI actually checks and reports the translation",
  /verbatim columns OK.*1 translation\(s\)/.test(run(d).out), true);
check("importing the helpers does not execute the CLI",
  execFileSync(process.execPath, ["--input-type=module", "--eval",
    `await import(${JSON.stringify(pathToFileURL(SCRIPT).href)})`],
    { cwd: d, encoding: "utf8" }), "");
rmSync(d, { recursive: true });

for (const [label, bad] of [
  ["a translated glossary term fails", SW_OK.replace("| Arborist Call |", "| Wito wa Mtaalamu wa Miti |")],
  ["a translated parameter name fails", SW_OK.replace("| timeout |", "| muda wa kuisha |")],
]) {
  d = repo(bad);
  const r = run(d);
  check(label, [r.code, /column must be verbatim English/.test(r.out)], [1, true]);
  rmSync(d, { recursive: true });
}

d = repo(SW_OK.replace("| Memo | Hai |", "| Kumbukumbu | Hai |"));
check("a column not headed as vocabulary or identifiers is not checked", run(d).code, 0);
rmSync(d, { recursive: true });

d = repo(SW_OK.replace("| Fuu |", "| Fuu2 |"));
check("rows inside a code block are ignored", run(d).code, 0);
rmSync(d, { recursive: true });

d = repo(SW_OK.replace("| Arborist Call |", "| Wito wa Mtaalamu wa Miti |").replace("| timeout |", "| muda wa kuisha |"));
const f = run(d, "--fix");
check("--fix restores the English cells and leaves every other cell alone", [f.code, sw(d)], [0, SW_OK]);
check("after --fix the check passes", run(d).code, 0);
rmSync(d, { recursive: true });

d = repo(SW_OK.replace("| Sapling | Bwawa la pili lililolindwa |", "| Sapling | Bwawa | la pili |"));
const m = run(d, "--fix");
check("a row whose cell count differs is reported, not failed, and not touched",
  [m.code, /cells vs .* not checked/.test(m.out), sw(d).includes("| Sapling | Bwawa | la pili |")], [0, true, true]);
rmSync(d, { recursive: true });

d = repo(SW_OK.replace("| timeout |", "| muda wa kuisha |"));
check("--files limits the check",
  [run(d, "--files", "translations/xx/site/G/Glossary.md").code, run(d, "--files", "translations/sw/site/G/Glossary.md").code], [0, 1]);
rmSync(d, { recursive: true });

// Russian reading labels preserve the exact English lookup vocabulary. The
// exception is deliberately unavailable to identifiers and other locales.
const context = { locale: "ru", page: "G/Glossary.md", header: "Term" };
for (const [name, source, target, extra, expected] of [
  ["Russian glossary label retains its English suffix", "Formal verification", "Формальная верификация (Formal verification)", {}, true],
  ["plural Terms header is supported", "Proof", "Доказательство (Proof)", { header: "Terms" }, true],
  ["bold vocabulary keeps emphasis", "**Knowledge soundness**", "**Надёжность знания (Knowledge soundness)**", {}, true],
  ["embedded mathematical identifier stays exact", "**Finite field `F_p`**", "**Конечное поле (Finite field `F_p`)**", {}, true],
  ["English capitalization may not change", "Formal verification", "Формальная верификация (formal verification)", {}, false],
  ["English suffix may not disappear", "Proof", "Доказательство", {}, false],
  ["English suffix cannot be followed by unrelated text", "Proof", "Доказательство (Proof) далее", {}, false],
  ["empty reading label is rejected", "Proof", " (Proof)", {}, false],
  ["an English-only prefix is rejected", "Proof", "Evidence (Proof)", {}, false],
  ["another locale retains the verbatim rule", "Proof", "Доказательство (Proof)", { locale: "sw" }, false],
  ["code-only Term stays an identifier", "`timeout`", "Задержка (`timeout`)", {}, false],
  ["double-backtick code-only Term stays exact", "``timeout``", "Задержка (``timeout``)", {}, false],
  ["italic code-only Term stays exact", "*`timeout`*", "Задержка (`timeout`)", {}, false],
  ["nested emphasis around code stays exact", "***``timeout``***", "Задержка (``timeout``)", {}, false],
  ["Russian only in an HTML comment is not a reading label", "Proof", "<!-- русский --> (Proof)", {}, false],
  ["Russian only in an HTML attribute is not a reading label", "Proof", '<span title="русский"></span> (Proof)', {}, false],
  ["Russian only in code is not a reading label", "Proof", "`русский` (Proof)", {}, false],
  ["Russian only in an image alt is not a reading label", "Proof", "![русский](image.png) (Proof)", {}, false],
  ["a visible linked Russian label is allowed", "Proof", "[Доказательство](https://example.invalid) (Proof)", {}, true],
  ["Parameter timeout remains exact", "timeout", "Задержка (timeout)", { header: "Parameter" }, false],
  ["Field passphrase remains exact", "passphrase", "Пароль (passphrase)", { header: "Field" }, false],
  ["Method getinfo remains exact", "getinfo", "Сведения (getinfo)", { header: "Method" }, false],
  ["a reviewed human label is allowed on its page", "Business name", "Название компании (Business name)", { page: "Using_Zcash/Zecmap.md", header: "Field" }, true],
  ["the human-label exception does not leak to other pages", "Business name", "Название компании (Business name)", { page: "G/Other.md", header: "Field" }, false],
  ["an unrelated Field on an allowlisted page stays exact", "passphrase", "Пароль (passphrase)", { page: "Using_Zcash/Zecmap.md", header: "Field" }, false],
  ["an unrelated Method on an allowlisted page stays exact", "getinfo", "Сведения (getinfo)", { page: "guides/Verifying_Zcash_Releases.md", header: "Method" }, false],
  ["an allowlisted Method still requires its embedded code", "Detached GPG `.asc`, SLSA provenance, SBOM", "Отделённая подпись (Detached GPG `.sig`, SLSA provenance, SBOM)", { page: "guides/Verifying_Zcash_Releases.md", header: "Method" }, false],
]) {
  check(name, isRussianBilingualCell(source, target, { ...context, ...extra }), expected);
}

function russianRepo(page, en, ru) {
  const dir = mkdtempSync(join(tmpdir(), "vc-ru-"));
  mkdirSync(join(dir, "translation"));
  for (const base of ["site", "translations/ru/site"]) mkdirSync(join(dir, base, page.slice(0, page.lastIndexOf("/"))), { recursive: true });
  writeFileSync(join(dir, "translation/curated-pages.txt"), `${page}\n`);
  writeFileSync(join(dir, "site", page), en);
  writeFileSync(join(dir, "translations/ru/site", page), ru);
  return dir;
}
const RU_EN = "| Term | Definition |\n|---|---|\n| **Proof** | Evidence |\n\n| Parameter | Meaning |\n|---|---|\n| timeout | Seconds |";
const RU_OK = RU_EN.replace("**Proof**", "**Доказательство (Proof)**").replace("Evidence", "Аргумент").replace("Seconds", "Секунды");
d = russianRepo("G/Glossary.md", RU_EN, RU_OK);
check("CLI accepts bilingual RU vocabulary", run(d).code, 0);
check("--fix preserves accepted Russian vocabulary", [run(d, "--fix").code, readFileSync(join(d, "translations/ru/site/G/Glossary.md"), "utf8")], [0, RU_OK]);
rmSync(d, { recursive: true });
d = russianRepo("G/Glossary.md", RU_EN, RU_OK.replace("| timeout |", "| Задержка (timeout) |"));
check("CLI still rejects a bilingual RU parameter beside an allowed glossary", run(d).code, 1);
rmSync(d, { recursive: true });
const DISPLAY_EN = "| Field | Value |\n|---|---|\n| OIDC issuer | https://example.invalid |\n| passphrase | secret |\n\n| Method | Purpose |\n|---|---|\n| getinfo | RPC |";
const DISPLAY_RU = DISPLAY_EN.replace("| OIDC issuer |", "| Издатель OIDC (OIDC issuer) |");
d = russianRepo("guides/Verifying_Zcash_Releases.md", DISPLAY_EN, DISPLAY_RU);
check("CLI accepts the exact reviewed display label", run(d).code, 0);
rmSync(d, { recursive: true });
for (const [name, before, after] of [
  ["passphrase field on an allowlisted page", "| passphrase |", "| Пароль (passphrase) |"],
  ["getinfo method on an allowlisted page", "| getinfo |", "| Сведения (getinfo) |"],
]) {
  d = russianRepo("guides/Verifying_Zcash_Releases.md", DISPLAY_EN, DISPLAY_RU.replace(before, after));
  check(`CLI rejects ${name}`, run(d).code, 1);
  rmSync(d, { recursive: true });
}

if (failures) { console.log(`\n${failures} failure(s)`); process.exit(1); }
console.log("\nall passed");
