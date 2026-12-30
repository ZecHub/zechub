#!/usr/bin/env node
// Link health scan for the ZecHub wiki.
//
// Reporting only. Reads site/**/*.md, resolves every link it finds, and writes a
// JSON result plus a Markdown summary. It never edits content and never opens a
// pull request; the workflow publishes the Markdown to a single dashboard issue.
//
//   node link-health/check-links.mjs --json link-health.json --markdown link-health.md
//
// Flags:
//   --json <path>       machine-readable result (default link-health.json)
//   --markdown <path>   dashboard issue body (default link-health.md)
//   --root <dir>        content root (default site)
//   --offline           skip network checks; only resolve internal routes and relative links
//   --concurrency <n>   parallel external requests (default 12)

import { readFile, writeFile, readdir, stat } from "node:fs/promises";
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { join, dirname, basename, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// ── args ─────────────────────────────────────────────────────────────────────

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i !== -1 && argv[i + 1] ? argv[i + 1] : fallback;
};
const OUT_JSON = arg("json", "link-health.json");
const OUT_MD = arg("markdown", "link-health.md");
const ROOT = arg("root", "site");
const OFFLINE = argv.includes("--offline");
const CONCURRENCY = Number(arg("concurrency", "8"));
if (!Number.isSafeInteger(CONCURRENCY) || CONCURRENCY <= 0) {
  console.error("Error: --concurrency must be a positive safe integer.");
  process.exit(1);
}
const TIMEOUT_MS = 15000;
const ALLOWLIST_PATH = "link-health/allowlist.txt";
const SYNC_STATE_PATH = fileURLToPath(new URL("../translation/sync-state.json", import.meta.url));

// ── the wiki's URL → filename convention ─────────────────────────────────────
// Mirrors transformUri() in the zechub-wiki app (src/lib/helpers.ts). A route is
// title-cased with hyphens becoming underscores, then a small set of words is
// forced lower or upper case. Getting this wrong is the difference between a
// useful report and a page of false positives, so it is kept in step with the app.

const LOWERCASE_WORDS = ["Guides", "Tutorials", "Contribute", "In", "The", "Vs", "And", "Is", "Zk"];
const UPPERCASE_WORDS = ["Zec", "Dex", "Nft", "Zcap", "Zfav", "Snarks", "Frost", "2fa", "Pgp", "I2p", "Dao"];
// Same keys, values and ORDER as specialWordsMap in the app's helpers.ts.
const SPECIAL_WORDS = {
  Non_Custodial: "Non-Custodial",
  Zero_Knowledge: "Zero-Knowledge",
  "Zero_To_Zero-Knowledge": "Zero_to_Zero_Knowledge",
  Defi: "DeFi",
  "Glossary And FAQs": "Glossary & FAQ's",
  Z2z: "z2z",
  Faq: "FAQ",
  ZECHub: "ZecHub",
  ZEChub: "ZecHub",
  Zechub: "ZecHub",
  Zecweekly: "ZecWeekly",
  Av_Club: "AV_Club",
  guides_For_Creators: "Guides_for_Creators",
  Grapheneos: "GrapheneOS",
  Vpn: "VPN",
  Dvpn: "DVPN",
  zk_Shielded: "ZK_Shielded",
  ZECweekly: "ZecWeekly",
  ZECWeekly: "ZecWeekly",
  Help_Build_ZecHub: "Help_build_ZecHub",
  zkool_Multisig: "Zkool_Multisig",
  Zenith_installation: "Zenith_Installation",
  Raspberry_Pi5_Zebra_Lightwalletd_Zingo: "Raspberry_pi5_Zebra_Lightwalletd_Zingo",
  Btcpayserver_Zcash_Plugin: "BTCPayServer_Zcash_Plugin",
  Uris: "URIs",
  Free2z_Livestreaming: "Free2Z_Livestreaming",
  Avalanche_Redbridge: "Avalanche_RedBridge",
  Raspberry_Pi_4_Full_Node: "Raspberry_Pi_4_Full_Node",
  Raspberry_Pi_4_Zebra_Node: "Raspberry_pi_4_Zebra_Node",
  Coinholder_Directed_Retroactive_Grants: "CoinHolder_Directed_Retroactive_Grants",
  zkav: "ZKAV",
};

// The app applies the word lists to whole path segments only (bounded by start,
// end, "/" or "_"), so "Zec" does not rewrite inside "Zecmap" or "ZecHub".
function replaceWholeSegments(input, word, replacement) {
  const re = new RegExp(`(^|[_/])${word}(?=[_/]|$)`, "g");
  return input.replace(re, (_m, boundary) => boundary + replacement);
}

function transformUri(uri) {
  let t = uri.replace(/\b\w/g, (l) => l.toUpperCase()).replace(/-/g, "_");
  for (const w of LOWERCASE_WORDS) t = replaceWholeSegments(t, w, w.toLowerCase());
  for (const w of UPPERCASE_WORDS) t = replaceWholeSegments(t, w, w.toUpperCase());
  for (const [w, target] of Object.entries(SPECIAL_WORDS)) if (t.includes(w)) t = t.replaceAll(w, target);
  return t;
}

/** Loose comparison used by the app's fallback lookup: case and separators dropped. */
const normalize = (s) => s.replace(/\.md$/i, "").toLowerCase().replace(/[-_ ]+/g, "");

// Locale prefixes the wiki app routes (src/i18n/routing.ts). The source of truth
// is the translation manifest, so adding a locale there does not need a change
// here. The static list only covers extraction/unit tests and a missing file.
const FALLBACK_LOCALES = ["en", "it", "fr", "es", "de", "pt", "ar", "zh", "hi", "ru", "ja", "ko", "tr", "uk", "sw", "yo", "ig", "ak", "ee", "id", "el", "fa"];
function loadLocalePrefixes() {
  const prefixes = new Set(FALLBACK_LOCALES);
  try {
    if (typeof readFileSync === "function") {
      const path = typeof SYNC_STATE_PATH === "string" ? SYNC_STATE_PATH : "translation/sync-state.json";
      const manifest = JSON.parse(readFileSync(path, "utf8"));
      for (const locale of Object.keys(manifest)) {
        if (/^[a-z]{2}$/.test(locale)) prefixes.add(locale);
      }
    }
  } catch { /* fall back to the static list */ }
  return prefixes;
}
const LOCALES = loadLocalePrefixes();

// ── file walking ─────────────────────────────────────────────────────────────

async function walk(dir, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.isFile() && e.name.toLowerCase().endsWith(".md")) out.push(p);
  }
  return out;
}

// ── link extraction ──────────────────────────────────────────────────────────

const PATTERNS = [
  // ![alt](target) and [text](target) — target stops at whitespace or at the ")"
  // closing the link; one level of balanced parentheses stays in the target, as
  // in CommonMark (https://en.wikipedia.org/wiki/501(c)(3)).
  { re: /!?\[[^\]]*\]\(\s*<?((?:[^()\s>]|\([^()\s>]*\))+)>?[^)]*\)/g, group: 1 },
  // An image whose alt text contains a credit link: ![caption [author](url)](image).
  // The normal pattern above finds the inner link; this one also surfaces the
  // image target so a missing image is still reported.
  { re: /!\[[^\]]*\[[^\]]*\]\([^)]*\)[^\]]*\]\(\s*<?((?:[^()\s>]|\([^()\s>]*\))+)>?[^)]*\)/g, group: 1 },
  // HTML attributes used by the icon markup in these pages
  { re: /\bsrc\s*=\s*["']([^"']+)["']/gi, group: 1 },
  { re: /\bhref\s*=\s*["']([^"']+)["']/gi, group: 1 },
];

function extractLinks(text, file) {
  const lines = text.split("\n");
  const found = [];
  const seenPerFile = new Map();

  // Fenced code blocks are examples, not live links. Keep the existing
  // whitespace tolerance (including indented list content), not full CommonMark.
  let fence = null;
  lines.forEach((line, idx) => {
    const delimiter = /^\s*(`{3,}|~{3,})([^\n]*)$/.exec(line);
    if (fence) {
      if (delimiter &&
          delimiter[1][0] === fence.char &&
          delimiter[1].length >= fence.length &&
          /^\s*$/.test(delimiter[2])) {
        fence = null;
      }
      return;
    }
    if (delimiter && (delimiter[1][0] === "~" || !delimiter[2].includes("`"))) {
      fence = { char: delimiter[1][0], length: delimiter[1].length };
      return;
    }

    for (const { re, group } of PATTERNS) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        const raw = (m[group] || "").trim();
        if (!raw) continue;
        found.push({ url: raw, file, line: idx + 1 });
        seenPerFile.set(raw, (seenPerFile.get(raw) || 0) + 1);
      }
    }
  });
  return { found, seenPerFile };
}

function classify(url) {
  if (/^https?:\/\//i.test(url)) return "external";
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return "scheme";
  if (url.startsWith("#")) return "anchor";
  if (url.startsWith("//")) return "protocol-relative";
  if (url.startsWith("/content-images/") || url.startsWith("/content-banners/")) return "asset";
  // Other files the app serves from public/ (logos such as /changelly.png).
  if (/^\/[^?#]*\.(png|jpe?g|gif|svg|webp|avif|ico|pdf|mp4|webm|mp3)($|[?#])/i.test(url)) return "asset";
  // Absolute links ending in .md point at repository files (contributing docs do
  // this deliberately), not at wiki routes, so they are not route failures.
  if (url.startsWith("/") && /\.md($|[?#])/i.test(url)) return "repo-file";
  if (url.startsWith("/")) return "route";
  return "relative";
}

// Documentation placeholders, never real links: RFC 2606 / RFC 6761 reserved
// names (example.com/.net/.org, *.example, *.test, *.invalid, *.localhost) and
// loopback addresses in setup guides (http://localhost:3000).
function isPlaceholderHost(hostname) {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  if (h === "localhost" || h === "0.0.0.0" || h === "[::1]") return true;
  if (/^127(\.\d{1,3}){3}$/.test(h)) return true; // the whole 127.0.0.0/8 loopback range
  if (/(^|\.)example\.(com|net|org)$/.test(h)) return true;
  return /\.(example|test|invalid|localhost)$/.test(h);
}

// The public/ path an asset link points at: query and fragment dropped
// ("/doc.pdf#p2" is the file /doc.pdf).
function assetKey(url) {
  return url.split(/[?#]/)[0];
}

/**
 * Routes served by the Next.js app rather than by a markdown file — /wallets,
 * /dashboard, /hackathon and so on. Fetched from the app repo so the list stays
 * correct as pages are added; falls back to a static set when offline.
 */
async function loadAppRoutes(offline) {
  const fallback = [
    "wallets", "mobile-wallets", "desktop-wallets", "web-wallets", "hardware-wallets",
    "dashboard", "visualizer", "hackathon", "explore", "tools", "map", "dex", "privacy",
    "proposals", "dao", "newsletter", "tutorials", "developers", "zips", "zips-grants",
    "gallery", "welcome", "sitemap", "donation", "zebra", "zcash-projects",
    "protocol-parameters", "zcash-evolution", "visual-identity", "governance-howto",
    "zcash-global-ambassadors", "zcash-payment-uri", "zcash-pool-visualizer",
    "zksnark-proof-visualizer", "zcash-infrastructure-visualizer", "omniflix",
    "arborist-calls", "research/zec-pool-migration/view", "zechub-tutorial", "zechub-tutorials", "using-zcash",
  ];
  if (offline) return new Set(fallback);
  try {
    const res = await fetch("https://api.github.com/repos/ZecHub/zechub-wiki/git/trees/main?recursive=1", {
      headers: {
        accept: "application/vnd.github+json",
        "user-agent": "ZecHubLinkHealth/1.0",
        ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (!res.ok) return new Set(fallback);
    const tree = await res.json();
    const prefix = "src/app/[locale]/";
    const routes = new Set(fallback);
    for (const n of tree.tree) {
      if (!n.path.startsWith(prefix) || !n.path.endsWith("/page.tsx")) continue;
      const seg = n.path.slice(prefix.length, -"/page.tsx".length);
      if (seg && !seg.includes("[")) routes.add(seg);
    }
    return routes;
  } catch {
    return new Set(fallback);
  }
}

// ── internal route resolution ────────────────────────────────────────────────

function routeExists(route, mdFiles, appRoutes, root = "site") {
  // The directory the full site route space is rooted at. A --root subset such
  // as site/Zcash_Tech still resolves /zcash-tech/... against its enclosing
  // site directory; an absolute root elsewhere resolves the same way.
  const scanBase = (() => {
    if (root === "site") return "site";
    const abs = resolve(root);
    const parts = abs.split(/[\\/]/);
    const siteIndex = parts.lastIndexOf("site");
    return siteIndex >= 0 ? parts.slice(0, siteIndex + 1).join("/") : abs;
  })();
  // /pt/x renders the translation of /x, or the English page when there is
  // none, so a localized route resolves exactly when its English route does.
  let clean = route.split("#")[0].split("?")[0].replace(/\/+$/, "");
  const locale = clean.match(/^\/([a-z]{2})(?=\/|$)/);
  if (locale && LOCALES.has(locale[1])) clean = clean.slice(3);
  if (!clean || clean === "/") return { ok: true, how: "site root" };

  // Pages rendered by the app itself have no markdown behind them.
  const segs = clean.replace(/^\//, "");
  if (appRoutes.has(segs)) {
    return { ok: true, how: "app route" };
  }

  const target = `${scanBase}${transformUri(clean)}.md`;
  if (existsSync(target)) return { ok: true, how: "exact" };

  // The app falls back to a loose match inside the same folder, so a report that
  // ignored this would flag links that actually resolve in production.
  const wanted = normalize(basename(clean));
  // walk() uses native separators and may start from an absolute --root. On
  // macOS /var resolves through /private/var, so compare canonical paths
  // rather than one resolved and one lexical path.
  const canonical = (path) => {
    try {
      return typeof realpathSync === "function" ? realpathSync(path) : resolve(path);
    } catch {
      return resolve(path);
    }
  };
  const folder = canonical(dirname(target));
  const sibling = mdFiles.find(
    (f) => canonical(dirname(f)) === folder && normalize(basename(f)) === wanted,
  );
  if (sibling) return { ok: true, how: `fuzzy → ${sibling}` };

  // Some routes are app pages rather than markdown (for example /wallets).
  return { ok: false, how: `no file at ${target}` };
}

// A page's app route, derived from its site-relative path. Used as the base
// when resolving a relative link or image the same way a browser would.
function siteRouteFor(file, root) {
  const abs = resolve(file);
  const parts = abs.split(/[\\/]/);
  const siteIndex = parts.lastIndexOf("site");
  const rel = siteIndex >= 0
    ? parts.slice(siteIndex + 1).join("/")
    : relative(resolve(root), abs).split(/[\\/]/).join("/");
  return "/" + rel.replace(/\.md$/i, "").split("/").map((s) => s.toLowerCase().replace(/_/g, "-")).join("/");
}

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

const ASSET_EXTENSION = /\.(png|jpe?g|gif|svg|webp|avif|ico|pdf|mp4|webm|mp3)$/i;

function decodePathPart(url) {
  const pathPart = url.split("#")[0].split("?")[0];
  try {
    return decodeURIComponent(pathPart);
  } catch {
    return pathPart;
  }
}

function checkRelativeLink(url, file, mdFiles, appRoutes, root, assetSet) {
  const decoded = decodePathPart(url);
  if (decoded && isFile(resolve(dirname(file), decoded))) return null;

  let resolvedPath;
  try {
    resolvedPath = new URL(url, `https://zechub.wiki${siteRouteFor(file, root)}`).pathname;
  } catch {
    return { kind: "invalid", detail: "relative URL could not be resolved" };
  }

  if (ASSET_EXTENSION.test(decoded)) {
    if (assetSet && assetSet.has(assetKey(resolvedPath))) return null;
    return { kind: "asset", detail: `relative asset not found: ${resolvedPath}` };
  }

  let r = routeExists(resolvedPath, mdFiles, appRoutes, root);
  if (!r.ok && /\.md$/i.test(resolvedPath)) {
    r = routeExists(resolvedPath.replace(/\.md$/i, ""), mdFiles, appRoutes, root);
  }
  if (r.ok) return null;
  return { kind: "route", detail: `relative link resolves to ${resolvedPath} (${r.how})` };
}

// ── external checking ────────────────────────────────────────────────────────

async function checkExternal(url) {
  // Statuses a host sends when it refuses an automated client rather than
  // because the page is gone: login or paywall (401, 402), bot protection
  // (403, LinkedIn's 999), legal block (451), rate limit (429). In the 2026-10
  // sweep about two thirds of the links reported with these opened normally in
  // a browser, so they are reported as unverified, not as broken.
  const BLOCKED = new Set([401, 402, 403, 429, 451, 999]);
  const attempt = async (method) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method,
        redirect: "manual",
        signal: ctrl.signal,
        headers: {
          "user-agent":
            "Mozilla/5.0 (compatible; ZecHubLinkHealth/1.0; +https://github.com/ZecHub/zechub)",
          accept: "*/*",
        },
      });
      // GET fallbacks (including manual redirects) can have a streaming body.
      // We only need the headers. Leaving that body unread retains a socket
      // until the server finishes or GC runs, starving later link checks.
      if (res.body) await res.body.cancel().catch(() => {});
      return {
        status: res.status,
        location: res.headers.get("location"),
        retryAfter: res.headers.get("retry-after"),
      };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let r = await attempt("HEAD");
    // Some hosts (including Bluesky profile pages) return 404 to HEAD but serve the page on GET.
    // Confirm those and explicit HEAD refusals before classifying the link.
    if ([403, 404, 405, 501].includes(r.status)) r = await attempt("GET");

    if (r.status >= 200 && r.status < 300) return { state: "ok", status: r.status };
    if (r.status >= 300 && r.status < 400) {
      // Signed-out GitHub edit links lead to login, not a new content location.
      // Keep them unverified instead of advising replacement with /login.
      try {
        const from = new URL(url);
        const to = new URL(r.location, from);
        if (from.origin === "https://github.com" && to.origin === from.origin && to.pathname === "/login") {
          return { state: "blocked", status: r.status, detail: "GitHub login required" };
        }
      } catch { /* Keep malformed locations in the existing redirect report. */ }
      return { state: "redirect", status: r.status, to: r.location };
    }
    if (BLOCKED.has(r.status)) {
      // Retry-After in seconds only; the HTTP-date form is rare and ignored.
      const wait = /^\d+$/.test(String(r.retryAfter ?? "").trim()) ? Number(r.retryAfter) : null;
      return wait === null
        ? { state: "blocked", status: r.status }
        : { state: "blocked", status: r.status, retryAfter: wait };
    }
    return { state: "broken", status: r.status };
  } catch (err) {
    const msg = String(err?.cause?.code || err?.name || err?.message || err);
    if (/abort/i.test(msg)) return { state: "timeout", detail: `no response in ${TIMEOUT_MS / 1000}s` };
    if (/ENOTFOUND|EAI_AGAIN|DNS/i.test(msg)) return { state: "dns", detail: msg };
    if (/CERT|SSL|TLS/i.test(msg)) return { state: "tls", detail: msg };
    return { state: "error", detail: msg };
  }
}

async function pool(items, limit, worker) {
  const out = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await worker(items[i], i);
    }
  });
  await Promise.all(runners);
  return out;
}

// A rate limit (429), a server error (5xx) or a network failure during the fast
// sweep often says more about our request rate than about the link. Those are
// probed once more, slowly: a few hosts in parallel, one request at a time per
// host, with a pause before each request (longer when the host sent
// Retry-After). Without the per-host queue the second pass hammers the same
// forum again and gets the same 429s. Returns how many URLs were re-probed.
function needsRetry(r) {
  if (["timeout", "error", "dns", "tls"].includes(r.state)) return true;
  if (r.state === "blocked" && r.status === 429) return true;
  return r.state === "broken" && r.status >= 500;
}

async function retryPass(urls, results, check, opts = {}) {
  const { hosts = 4, gapMs = 2000, maxWaitMs = 30000, budgetMs = 15 * 60 * 1000 } = opts;
  const sleep = opts.sleep || ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const byHost = new Map();
  results.forEach((r, i) => {
    if (!needsRetry(r)) return;
    let host;
    try {
      host = new URL(urls[i]).host;
    } catch {
      host = urls[i];
    }
    if (!byHost.has(host)) byHost.set(host, []);
    byHost.get(host).push(i);
  });
  const deadline = Date.now() + budgetMs;
  let retried = 0;
  await pool([...byHost.values()], hosts, async (indexes) => {
    for (const i of indexes) {
      const prev = results[i];
      const wait = prev.retryAfter ? Math.min(maxWaitMs, Math.max(gapMs, prev.retryAfter * 1000)) : gapMs;
      // Out of time: keep the first result rather than stretch the weekly job.
      if (Date.now() + wait > deadline) return;
      await sleep(wait);
      // A timer can fire late; never start a probe after the deadline.
      if (Date.now() >= deadline) return;
      // The budget covers the request too: a probe still running at the
      // deadline is abandoned (its own 15 s timeout ends it) and the first
      // result stands.
      let timer;
      const late = new Promise((resolve) => {
        timer = setTimeout(() => resolve(null), Math.max(0, deadline - Date.now()));
      });
      const next = await Promise.race([check(urls[i]), late]);
      clearTimeout(timer);
      if (next === null) return;
      results[i] = next;
      retried++;
    }
  });
  return retried;
}

// ── archived links ───────────────────────────────────────────────────────────
// A Wayback link records a judgement made on one day: the original was dead
// then. Sites come back — zeme.team returned three weeks after a correct fix
// pointed past it, and nothing re-examined the decision, so the wiki kept
// sending readers to a 2025 snapshot of a live site. Extracting the original
// is the whole trick; the probe is the same one every other link gets.
//
// Timestamps carry an optional flag suffix (20240419175552if_ / im_ / id_).
function originalOf(url) {
  if (typeof url !== "string") return null;
  // The original must have a HOST: ".../web/2022/https://?" parsed as a URL to
  // re-probe, which is not one. Wayback also serves "/web/2/" and "/web/*/"
  // for "latest", so the timestamp is digits OR a star.
  const m = /^https?:\/\/web\.archive\.org\/web\/(\d{1,14}|\*)(?:[a-z_]{2,3})?\/(https?:\/\/[^\s/?#]+[^\s]*)$/i.exec(url);
  return m ? { when: m[1], original: m[2] } : null;
}

// ── suggested actions ────────────────────────────────────────────────────────

const ACTIONS = {
  broken: "Confirm the page moved or was removed, then update or drop the link.",
  blocked: "The host refused an automated check (login, paywall, bot protection or rate limit). Open the link in a browser: if it works, nothing to do. Add hosts that always refuse to the allowlist.",
  dns: "Domain does not resolve. The site is likely gone; replace or remove the link.",
  timeout: "No response in time. Recheck manually; add to the allowlist if the host is simply slow.",
  tls: "Certificate problem. Verify the host before trusting the link.",
  error: "Request failed. Recheck manually.",
  redirect: "Point the link at its final destination so readers skip the hop.",
  route: "Internal route resolves to no file. Check spelling and the In/The/And/Is/Vs casing rule.",
  asset: "Asset is not in the wiki repo. Upload it or correct the path.",
  invalid: "Malformed URL. Fix the link syntax.",
  duplicate: "Same URL repeated in one file. Usually harmless, sometimes a copy-paste slip.",
  revived: "The original answers again. Point the link back at it, or keep the snapshot deliberately if the live page has changed beyond use.",
};

// ── main ─────────────────────────────────────────────────────────────────────

async function main() {
  const startedAt = new Date().toISOString();

  let allowlist = [];
  try {
    allowlist = (await readFile(ALLOWLIST_PATH, "utf8"))
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"));
  } catch {
    /* optional file */
  }
  const allowed = (url) => allowlist.some((p) => url.includes(p));

  // Missing --root used to walk() into ENOENT, return [], and exit 0 with a
  // clean report. Treat a missing or non-directory root as an operational error.
  // Origin: openkoder, https://github.com/ZecHub/zechub/pull/2045
  try {
    const rootStat = await stat(ROOT);
    if (!rootStat.isDirectory()) {
      console.error(`Error: --root "${ROOT}" is a file, not a directory.`);
      process.exit(1);
    }
  } catch (err) {
    if (err && err.code === "ENOENT") {
      console.error(`Error: --root "${ROOT}" does not exist.`);
    } else {
      console.error(`Error: --root "${ROOT}" cannot be accessed.`);
    }
    process.exit(1);
  }

  const mdFiles = await walk(ROOT);
  const appRoutes = await loadAppRoutes(OFFLINE);

  // Assets live in the wiki app repo, so confirm them over the API when we can.
  let assetSet = null;
  if (!OFFLINE) {
    try {
      const res = await fetch(
        "https://api.github.com/repos/ZecHub/zechub-wiki/git/trees/main?recursive=1",
        {
          headers: {
            accept: "application/vnd.github+json",
            "user-agent": "ZecHubLinkHealth/1.0",
            ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
          },
        },
      );
      if (res.ok) {
        const tree = await res.json();
        assetSet = new Set(
          tree.tree
            .filter((n) => n.path.startsWith("public/"))
            .map((n) => "/" + n.path.slice("public/".length)),
        );
      }
    } catch {
      /* asset checking is best effort */
    }
  }

  const findings = [];
  const externalTargets = new Map(); // url -> occurrences
  let linkCount = 0;

  for (const file of mdFiles) {
    const text = await readFile(file, "utf8");
    const { found, seenPerFile } = extractLinks(text, file);
    linkCount += found.length;

    for (const [url, count] of seenPerFile) {
      if (count > 1 && classify(url) === "external") {
        findings.push({ kind: "duplicate", url, file, count, detail: `appears ${count} times in this file` });
      }
    }

    for (const link of found) {
      const kind = classify(link.url);
      if (kind === "anchor" || kind === "scheme" || kind === "repo-file") continue;

      if (kind === "relative") {
        const r = checkRelativeLink(link.url, link.file, mdFiles, appRoutes, ROOT, assetSet);
        if (r) findings.push({ kind: r.kind, url: link.url, file: link.file, line: link.line, detail: r.detail });
        continue;
      }

      if (kind === "protocol-relative") {
        findings.push({ kind: "invalid", url: link.url, file: link.file, line: link.line, detail: "protocol-relative URL" });
        continue;
      }

      if (kind === "route") {
        const r = routeExists(link.url, mdFiles, appRoutes, ROOT);
        if (!r.ok) findings.push({ kind: "route", url: link.url, file: link.file, line: link.line, detail: r.how });
        continue;
      }

      if (kind === "asset") {
        if (assetSet && !assetSet.has(assetKey(link.url))) {
          findings.push({ kind: "asset", url: link.url, file: link.file, line: link.line, detail: "not found in zechub-wiki/public" });
        }
        continue;
      }

      if (kind === "external") {
        let parsed;
        try {
          parsed = new URL(link.url);
        } catch {
          findings.push({ kind: "invalid", url: link.url, file: link.file, line: link.line, detail: "unparseable URL" });
          continue;
        }
        if (allowed(parsed.href)) continue;
        if (isPlaceholderHost(parsed.hostname)) continue;
        if (!externalTargets.has(parsed.href)) externalTargets.set(parsed.href, []);
        externalTargets.get(parsed.href).push(link);
      }
    }
  }

  // One request per distinct URL no matter how many pages cite it.
  const urls = [...externalTargets.keys()];
  let checked = 0;
  let retried = 0;
  if (!OFFLINE && urls.length) {
    let results = await pool(urls, CONCURRENCY, (u) => checkExternal(u));
    checked = urls.length;

    // A single connection failure usually means we saturated the local socket
    // pool, not that the site is down; a 429 or 5xx usually means we asked too
    // fast. Those are retried once, slowly, and only reported if they fail
    // again. Without this a large sweep reports hundreds of live sites as broken.
    retried = await retryPass(urls, results, checkExternal);

    results.forEach((r, i) => {
      const url = urls[i];
      const where = externalTargets.get(url);
      if (r.state === "ok") return;
      findings.push({
        kind: r.state,
        url,
        file: where[0].file,
        line: where[0].line,
        alsoIn: where.length > 1 ? where.length - 1 : 0,
        status: r.status,
        detail: r.to ? `→ ${r.to}` : r.detail || `HTTP ${r.status}`,
      });
    });
  }

  // Re-examine every Wayback repoint: probe the ORIGINAL, not the snapshot.
  // Advisory, never counted as serious — a snapshot is a working link, just
  // possibly an unnecessary one.
  if (!OFFLINE) {
    const archived = new Map();
    for (const [url, where] of externalTargets) {
      const o = originalOf(url);
      if (!o) continue;
      if (!archived.has(o.original)) archived.set(o.original, { where, archive: url, when: o.when });
    }
    const originals = [...archived.keys()];
    if (originals.length) {
      const back = await pool(originals, CONCURRENCY, (u) => checkExternal(u));
      back.forEach((r, i) => {
        if (r.state !== "ok") return;                 // still dead: the snapshot earns its place
        const { where, archive, when } = archived.get(originals[i]);
        findings.push({
          kind: "revived", url: archive, file: where[0].file, line: where[0].line,
          alsoIn: where.length > 1 ? where.length - 1 : 0, status: r.status,
          detail: `${originals[i]} answers ${r.status} again (snapshot taken ${when.slice(0, 4)}-${when.slice(4, 6)}-${when.slice(6, 8)})`,
        });
      });
    }
  }

  const order = ["dns", "broken", "route", "asset", "tls", "timeout", "error", "invalid", "blocked", "redirect", "duplicate", "revived"];
  findings.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || a.file.localeCompare(b.file));

  const totals = Object.fromEntries(order.map((k) => [k, findings.filter((f) => f.kind === k).length]));
  const serious = totals.dns + totals.broken + totals.route + totals.asset + totals.invalid;

  const report = {
    generatedAt: startedAt,
    filesScanned: mdFiles.length,
    linksFound: linkCount,
    uniqueExternalChecked: checked,
    // Key name kept for artifact readers; it now also counts 429/5xx re-probes.
    retriedAfterNetworkFailure: retried,
    allowlistEntries: allowlist.length,
    totals,
    serious,
    findings,
  };
  await writeFile(OUT_JSON, JSON.stringify(report, null, 2));
  await writeFile(OUT_MD, renderMarkdown(report));

  console.log(
    `Scanned ${mdFiles.length} files, ${linkCount} links, ${checked} unique external ` +
      `(${retried} re-probed slowly after a network error, rate limit or server error). ` +
      `${serious} needing attention, ${totals.redirect} redirects, ${totals.duplicate} duplicates.`,
  );
}

// ── markdown ─────────────────────────────────────────────────────────────────

const LABELS = {
  dns: "Domain does not resolve",
  broken: "Broken links",
  route: "Broken internal routes",
  asset: "Missing assets",
  tls: "Certificate problems",
  timeout: "Timeouts",
  error: "Request errors",
  invalid: "Invalid URLs",
  blocked: "Could not verify (bot protection or rate limit)",
  redirect: "Redirects",
  duplicate: "Duplicate URLs",
  revived: "Archived links whose original is live again",
};

// GitHub issue bodies cap at 65536 characters, so rows are capped per section and
// anything dropped is stated rather than silently trimmed.
const MAX_ROWS = 40;

function renderMarkdown(r) {
  const L = [];
  L.push("<!-- link-health-dashboard -->");
  L.push("");
  L.push(
    `Scanned **${r.filesScanned}** pages and **${r.linksFound}** links ` +
      `(**${r.uniqueExternalChecked}** unique external targets) at ${r.generatedAt}.`,
  );
  L.push("");
  L.push(
    r.serious === 0
      ? "**No broken links, dead domains, missing assets or bad routes.**"
      : `**${r.serious} link${r.serious === 1 ? "" : "s"} need attention.**`,
  );
  L.push("");

  const counts = Object.entries(r.totals).filter(([, n]) => n > 0);
  if (counts.length) {
    L.push("| Category | Count |");
    L.push("|---|---|");
    for (const [k, n] of counts) L.push(`| ${LABELS[k] || k} | ${n} |`);
    L.push("");
  }

  for (const kind of Object.keys(LABELS)) {
    const rows = r.findings.filter((f) => f.kind === kind);
    if (!rows.length) continue;
    L.push(`### ${LABELS[kind]} (${rows.length})`);
    L.push("");
    L.push(`_${ACTIONS[kind]}_`);
    L.push("");
    L.push("| URL | Source | Detail |");
    L.push("|---|---|---|");
    for (const f of rows.slice(0, MAX_ROWS)) {
      const url = f.url.length > 90 ? f.url.slice(0, 87) + "..." : f.url;
      const src = f.line ? `${f.file}:${f.line}` : f.file;
      const extra = f.alsoIn ? ` (+${f.alsoIn} more page${f.alsoIn === 1 ? "" : "s"})` : "";
      L.push(`| ${url.replace(/\|/g, "\\|")} | ${src}${extra} | ${(f.detail || "").replace(/\|/g, "\\|")} |`);
    }
    if (rows.length > MAX_ROWS) {
      L.push("");
      L.push(`_${rows.length - MAX_ROWS} more not shown. Full list in the workflow artifact._`);
    }
    L.push("");
  }

  L.push("---");
  L.push("");
  L.push(
    `Reporting only, no content is modified. Allowlist: \`${ALLOWLIST_PATH}\` ` +
      `(${r.allowlistEntries} entr${r.allowlistEntries === 1 ? "y" : "ies"}). ` +
      "Runs weekly and on demand from the Actions tab.",
  );
  return L.join("\n");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
