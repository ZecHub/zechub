// Unit cases for check-freshness.mjs. The network lookups are not exercised
// here; these pin the parts that fail silently: a heights parser that finds
// nothing, or a sentence rule that flags history as stale (or misses a page
// that is), reads exactly like a wiki with nothing to fix.
//
// Run: node --test chain-freshness/check-freshness.test.mjs
import { strict as assert } from "node:assert";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  appTextLine,
  findInText,
  pageUpgradeOf,
  parseZebraHeights,
  readableLines,
  scan,
  toMarkdown,
} from "./check-freshness.mjs";

const ACTIVE = { NU7: 3_543_405, NU8: 3_685_000 };
const find = (text, page = null, active = ACTIVE) => findInText(readableLines(text), active, page);
const tiers = (text, page) => find(text, page).map((f) => `${f.upgrade}:${f.tier}`);

test("parses Mainnet heights from Zebra's constants, not Testnet's", () => {
  const src = `
    pub mod testnet {
        pub const NU8: Height = Height(4_726_000);
    }
    pub mod mainnet {
        use crate::block::Height;
        pub const CANOPY: Height = Height(1_046_400);
        pub const NU6_1: Height = Height(3_146_400);
        /// The NU8 activation height on Mainnet.
        pub const NU8: Height = Height(3_685_000);
    }
}`;
  assert.deepEqual(parseZebraHeights(src), { "NU6.1": 3_146_400, NU8: 3_685_000 });
  assert.throws(() => parseZebraHeights("pub mod testnet {}"), /mainnet/);
});

test("flags pending-status sentences about an activated upgrade", () => {
  assert.deepEqual(tiers("> Status: NU8 is due for activation at block height 3,685,000."), ["NU8:stale"]);
  assert.deepEqual(tiers("- NU8 is the next Zcash [network upgrade](/start-here/network-upgrades)."), ["NU8:stale"]);
  assert.deepEqual(tiers('"Mainnet NU8 not active yet. No data."'), ["NU8:stale"]);
  assert.deepEqual(tiers("NU8 / Bonsai activates on Testnet. Mainnet activation is expected shortly after."), ["NU8:stale"]);
});

test("on an upgrade's own page, a sentence needs no name", () => {
  assert.deepEqual(tiers("- It has no Mainnet date.", "NU8"), ["NU8:stale"]);
  assert.deepEqual(tiers("- It has no Mainnet date."), []);
  assert.equal(pageUpgradeOf("site/Zcash_Tech/NU8.md", ACTIVE), "NU8");
  assert.equal(pageUpgradeOf("site/Zcash_Tech/NU6_1.md", { "NU6.1": 1 }), "NU6.1");
  assert.equal(pageUpgradeOf("site/Zcash_Tech/Blossom.md", ACTIVE), null);
});

test("the upgrade must be named in the sentence or the one before it", () => {
  // Named in the sentence just before: still a finding.
  assert.deepEqual(
    tiers("Use Zebra 8.0.0-rc.0 to follow the NU8 Testnet. Mainnet activation is expected shortly after."),
    ["NU8:stale"],
  );
  // Named several sentences back, on one long line: about something else.
  assert.deepEqual(
    tiers(
      "Step one: a bonsai lock (NU8, transparent ZEC). A note says Ironwood alone is not enough. " +
        "Step two: planned encryption. Step three: a new shielded pool, Tachyon, not yet activated.",
    ),
    [],
  );
});

test("the upgrade must be the subject of the phrase", () => {
  // ZSAs are what is not live here; NU7 is named after the phrase.
  assert.deepEqual(tiers("- **Status:** not live on mainnet and not part of Network Upgrade 7 (NU7)."), []);
});

test("leaves history, Testnet-only text and unactivated upgrades alone", () => {
  assert.deepEqual(tiers("NU7 activated on Mainnet at block 3,543,405 on 6 November 2026."), []);
  assert.deepEqual(tiers("Blossom cut blocks from 150 to 75 seconds."), []);
  assert.deepEqual(tiers("NU8 is not yet active on Testnet."), []);
  assert.deepEqual(find("NU9 will activate next year.", null, { ...ACTIVE }), []);
  assert.deepEqual(find("NU8 will activate soon.", null, { NU7: 3_543_405 }), []);
});

test("NU6 does not match NU6.1", () => {
  assert.deepEqual(find("NU6.1 will activate soon.", null, { NU6: 1 }), []);
  assert.equal(find("NU6.1 will activate soon.", null, { "NU6.1": 1 }).length, 1);
});

test("future tense goes to review, aliases count as the upgrade", () => {
  assert.deepEqual(tiers("When Bonsai activates, update your wallet."), ["NU8:review"]);
  assert.deepEqual(tiers("Bonsai signatures, targeted for NU8."), ["NU8:review"]);
});

test("skips fenced code, comments and link targets", () => {
  assert.deepEqual(tiers("```\nNU8 will activate\n```"), []);
  assert.deepEqual(tiers("<!-- NU8 will activate -->"), []);
  assert.deepEqual(tiers("See [the notes](https://example.com/nu8-will-activate)."), []);
  assert.equal(appTextLine("  // NU8 not active yet on this path"), "");
  assert.match(appTextLine('<strong>NU8</strong> activates on Testnet.'), /NU8 activates on Testnet/);
});

test("scans the served override instead of the raw page", () => {
  const root = mkdtempSync(join(tmpdir(), "freshness-"));
  const app = join(root, "app");
  mkdirSync(join(root, "site/Zcash_Tech"), { recursive: true });
  mkdirSync(join(root, "site/archive"), { recursive: true });
  mkdirSync(join(root, "translation"), { recursive: true });
  mkdirSync(join(app, "served-en-snapshot"), { recursive: true });
  mkdirSync(join(app, "src/lib/pageOverrides"), { recursive: true });
  mkdirSync(join(app, "src/components"), { recursive: true });
  writeFileSync(join(root, "translation/override-slug-map.json"), "{}");
  // Raw page is stale, but the site serves a fixed override.
  writeFileSync(join(root, "site/Zcash_Tech/NU8.md"), "# NU8\n\nNU8 is due for activation.\n");
  writeFileSync(join(app, "served-en-snapshot/zcash-tech__nu8.md"), "# NU8\n\nNU8 activated on 17 December 2026.\n");
  // No override: the raw page is what readers see.
  writeFileSync(join(root, "site/Zcash_Tech/Bonsai.md"), "# Bonsai\n\nNU8 will activate soon.\n");
  writeFileSync(join(root, "site/archive/Old.md"), "NU8 will activate soon.\n");
  writeFileSync(join(app, "src/lib/pageOverrides/nu8.ts"), '["NU8 is due for activation.", "NU8 activated."]\n');
  writeFileSync(join(app, "src/components/Chart.tsx"), '  ? "Mainnet NU8 not active yet."\n');

  const found = scan({ root, appDir: app, active: ACTIVE }).map((f) => `${f.repo}:${f.file}:${f.line}`);
  assert.deepEqual(found.sort(), [
    "zechub-wiki:src/components/Chart.tsx:1",
    "zechub:site/Zcash_Tech/Bonsai.md:3",
  ]);
});

test("dashboard text: counts, links and an all-clear", () => {
  const findings = find("NU8 is due for activation.").map((f) => ({ repo: "zechub", file: "site/X.md", ...f }));
  const md = toMarkdown({ tip: 3_692_699, tipSource: "ZecBlock", heights: ACTIVE, active: ACTIVE, findings });
  assert.match(md, /<!-- chain-freshness-dashboard -->/);
  assert.match(md, /block \*\*3,692,699\*\*/);
  assert.match(md, /\*\*1\*\* sentence still describes/);
  assert.match(md, /blob\/main\/site\/X\.md#L1/);
  assert.doesNotMatch(md, /\u2014/);
  const pinged = find("NU8 is due for activation, says @someone.").map((f) => ({ repo: "zechub", file: "site/X.md", ...f }));
  assert.match(toMarkdown({ tip: 1, tipSource: "t", heights: ACTIVE, active: ACTIVE, findings: pinged }), /@\u200bsomeone/);
  const clear = toMarkdown({ tip: 1, tipSource: "t", heights: ACTIVE, active: {}, findings: [] });
  assert.match(clear, /No page describes an activated upgrade as pending/);
  assert.match(clear, /Not yet active: NU7 at 3,543,405, NU8 at 3,685,000/);
});
