// Run: node --test link-health/concurrency.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { test } from "node:test";

const script = fileURLToPath(new URL("./check-links.mjs", import.meta.url));

function scan(concurrency) {
  const dir = mkdtempSync(join(tmpdir(), "zechub-concurrency-"));
  mkdirSync(join(dir, "site"));
  writeFileSync(join(dir, "site", "Test.md"), "[broken](https://broken.zechub.dev/missing)\n");
  // Stub every request, including the app's route/asset inventory. No network.
  const preload = join(dir, "fetch-stub.mjs");
  writeFileSync(preload, `
    import { appendFileSync } from 'node:fs';
    globalThis.fetch = async (url) => {
      appendFileSync('requests.log', String(url) + '\\n');
      return String(url).startsWith('https://api.github.com/')
        ? new Response(JSON.stringify({tree: []}), {status: 200})
        : new Response('Not found', {status: 404});
    };
  `);
  const args = ["--import", pathToFileURL(preload).href, script];
  if (concurrency !== undefined) args.push("--concurrency", concurrency);
  const result = spawnSync(process.execPath, args, { cwd: dir, encoding: "utf8", timeout: 10000 });
  return { dir, result, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

for (const value of ["0", "-1", "0.5", "NaN", "Infinity", "garbage", "9007199254740992"]) {
  test(`reject invalid concurrency ${value} before requests or reports`, () => {
    const run = scan(value);
    try {
      assert.equal(run.result.error, undefined);
      assert.equal(run.result.status, 1);
      assert.match(run.result.stderr, /--concurrency.*positive.*integer/i);
      assert.equal(existsSync(join(run.dir, "requests.log")), false);
      assert.equal(existsSync(join(run.dir, "link-health.json")), false);
      assert.equal(existsSync(join(run.dir, "link-health.md")), false);
    } finally { run.cleanup(); }
  });
}

for (const value of [undefined, "1", "2"]) {
  test(`valid concurrency ${value ?? "default"} checks and reports the broken target`, () => {
    const run = scan(value);
    try {
      assert.equal(run.result.error, undefined);
      assert.equal(run.result.status, 0, run.result.stderr);
      const report = JSON.parse(readFileSync(join(run.dir, "link-health.json"), "utf8"));
      assert.equal(report.uniqueExternalChecked, 1);
      assert.equal(report.totals.broken, 1);
      assert.equal(report.findings[0].url, "https://broken.zechub.dev/missing");
      assert.equal(report.findings[0].status, 404);
      // The checker probes HEAD first and, since the 404-confirm change, re-probes
      // with GET before classifying a 404 as final. Each attempt logs the URL once.
      assert.equal(readFileSync(join(run.dir, "requests.log"), "utf8").split("\n").filter(u => u === "https://broken.zechub.dev/missing").length, 2);
    } finally { run.cleanup(); }
  });
}
