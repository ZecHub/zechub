# Link health

Weekly scan of the wiki's links, published to a single pinned dashboard issue.

Reporting only. The workflow never edits content and never opens a pull request.

## What it checks

Every link in `site/**/*.md`, including markdown links, images, and the inline
`src` / `href` attributes the icon markup uses. Links inside fenced code blocks
are skipped, since those are examples rather than live links.

| Category | Meaning |
|---|---|
| Domain does not resolve | DNS failure, the site is likely gone |
| Broken links | 404 or 410, other 4xx, or a 5xx that fails again on a slow retry |
| Broken internal routes | An in-site link, including a relative link or image, that resolves to no page |
| Missing assets | `/content-images/...` or a relative image not found locally or in the app repo |
| Certificate problems | TLS failure |
| Timeouts | No response within 15 seconds |
| Invalid URLs | Malformed or protocol-relative |
| Could not verify | 401, 402, 403, 429, 451 or 999: the host refused an automated check (login, paywall, bot protection, rate limit). Not counted as needing attention; open it in a browser |
| Redirects | 3xx, worth pointing at the final destination |
| Duplicate URLs | The same external link repeated within one page |

GitHub links that redirect to GitHub's sign-in page are also reported as
**Could not verify**. Keep an "Edit this page" link pointed at its edit target:
the sign-in redirect does not mean the content moved.

Rate limits (429), server errors (5xx) and network failures from the fast sweep
get one more probe at the end, one request at a time per host with a pause
before each (longer if the host sends `Retry-After`, capped at 30 seconds), so
a busy forum is not reported as hundreds of dead links.

## Internal routes

Resolving an in-site link is not a plain file lookup. The app converts a URL to a
filename by title-casing each word and turning hyphens into underscores, then
forcing a small set of words to lower or upper case, so `/zcash-use-cases/sign-in-with-zcash`
resolves to `site/Zcash_Use_Cases/Sign_in_With_Zcash.md` with a lowercase `in`.

`check-links.mjs` mirrors that conversion, including the loose fallback match the
app falls back on, so a link that works in production is not reported as broken.
The fallback compares complete basenames after ignoring case and separators;
a shorter slug must not match a page merely because its name contains that slug.
If the rules in the app's `src/lib/helpers.ts` change, update `transformUri` here
to match.

Relative links and images are resolved against the page's route the way the app
does, and also checked relative to the page's file path on disk. A relative
link or image missing from both places is reported as a broken route or missing
asset. Protocol-relative links (`//host/path`) stay invalid.

Locale prefixes are read from `translation/sync-state.json` at scan time, with a
built-in fallback list. Adding a locale to the translation manifest is enough
for `/<locale>/...` routes to resolve.

Three things are deliberately not treated as broken routes:

- Pages served by the app rather than by markdown, such as `/wallets` and
  `/dashboard`. The route list is read from the app repo at scan time.
- Absolute links ending in `.md`, which point at repository files. The
  contributing docs use these on purpose.
- Files the app serves from its `public/` folder, such as `/changelly.png`.
  They are checked as assets against the app repo instead.

The word lists and special-case map in `transformUri` are a copy of the app's
`src/lib/helpers.ts`, including its whole-segment rule (`Zec` does not rewrite
inside `Zecmap`). Copy them again when the app changes.

External links to documentation placeholders are skipped: `example.com`,
`.example`, `.test`, `.invalid`, `.localhost` and loopback addresses such as
`http://localhost:3000` in setup guides.

## Allowlist

`allowlist.txt` holds substrings of URLs to skip. Use it for hosts that block
automated requests or rate-limit hard enough to produce false timeouts, not for
links that are genuinely broken.

```
x.com
medium.com
```

## Running it

```bash
node link-health/check-links.mjs                    # full scan
node link-health/check-links.mjs --offline          # routes, relative links and local assets only; no network
node link-health/check-links.mjs --concurrency 20   # more parallel requests
```

`--concurrency` must be a positive safe integer (default: 8). Invalid values
exit with an error before making requests or writing reports, rather than
silently skipping checks. Run the offline, stubbed CLI regression tests with
`node --test link-health/concurrency.test.mjs`.

Outputs `link-health.json` for machines and `link-health.md` for the issue body.

Run from the repository root. `--root <dir>` narrows the scanned Markdown files;
it accepts relative or absolute paths, including paths with spaces. The loose
route lookup uses the scanned files in either case, comparing canonical paths so
symlinked roots (such as macOS `/var` → `/private/var`) match. It does not search
additional folders outside the scan.

`--offline` skips all network requests, so it checks internal routes, relative
links and files on disk. Asset links that live in the app repo's `public/`
folder (`/content-images/...` and other absolute asset paths) need the network
lookup and are not checked offline.

The workflow runs on Mondays and can be started by hand from the Actions tab.
Because a GitHub issue body is capped, the dashboard shows the first 40 rows per
category and says how many were left out; the complete list is attached to the
run as an artifact.
