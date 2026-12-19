# Translation staleness tracking

Curated translations under `translations/<locale>/site/**` are point-in-time
snapshots of the English source under `site/**`. When an English page changes,
every locale's copy silently goes stale — and with the runtime Google Translate
widget removed from the frontend, a stale curated page is what the reader sees,
permanently, until it is re-synced. This directory holds the machinery that
detects that staleness deterministically.

## Files

| File | Role | Introduced |
|------|------|-----------|
| `protected-terms.json` | Verbatim terms the validator enforces in translations | (pre-existing) |
| `curated-pages.txt` | Canonical curated page list (paths relative to `site/`), one per line | PR1 |
| `sync-state.json` | Per-locale, per-page provenance manifest (see below) | PR1 |
| `lib/normalize-hash.mjs` | Pure normalized-hash module (shared by detection + operator agent) | PR1 |
| `lib/normalize-hash.test.mjs` | Unit tests for the hash module (`node --test`) | PR1 |
| `seed-sync-state.mjs` | Re-runnable seeder that regenerates the two data files above | PR1 |
| `detect-staleness.mjs` | Deterministic detector: classifies each page per locale | PR2 |
| `check-invariants.mjs` | Blocking CI: manifest ⇔ translations ⇔ curated-list bijection | PR3 |
| `override-pages.txt` | Content paths whose served English is a frontend rewrite (exempt from raw-parity gates) | override series |
| `override-slug-map.json` | Content path → served-snapshot slug mapping (`identity: true` = rewrite that bails to raw) | override series |
| `verified-noops.txt` | Hash-pinned no-change exemptions the detector honours (listed.src must equal the current EN hash) | #2991 |
| `lib/numbers.mjs` | Number and digit-token comparison behind `scripts/check-numbers.mjs` (blocking CI on changed translations) | |

## The manifest (`sync-state.json`)

```jsonc
{
  "it": {
    "guides/Zgo_Payment_Processor.md": {
      "src": "sha256:…",         // normalized hash of the English source this
                                 // translation was made from — the staleness key
      "src_commit": "…",         // commit the source was read at; the staleness
                                 //   detector compares against it to decide whether
                                 //   a stale page is high-severity
      "engine": "llm",           // llm | nllb | gt
      "mode": "seed",            // seed | diff | full
      "tool": "gpt-5.4",         // generator tag, for reproducibility
      "edited": false            // true once a human hand-edits — blocks machine clobber
    }
  }
}
```

**Staleness** = current normalized hash of `site/<page>` ≠ recorded `src` for
that locale. Computable with one tree walk plus a JSON diff — no LLM, no API
calls, no PR-history archaeology.

**Normalized, not raw blob SHA.** A raw SHA flips on trailing-newline changes, a
frontmatter `date:` bump, or a repo-wide reformat — none of which change the
translatable prose. `lib/normalize-hash.mjs` strips that churn conservatively
(line endings, volatile frontmatter keys, trailing whitespace, trailing blank
lines) and hashes the result. It deliberately does not canonicalize markdown
formatting: it errs toward flipping the hash, because over-reporting only costs
a little retranslation while under-reporting serves a stale page forever.

## Engine split

| Engine | Locales | Diff-aware? |
|--------|---------|-------------|
| `llm`  | all curated locales | yes — applies only the English delta, preserves prior fixes |

Since the luna-runner migration (Dec 2026) every locale translates via the LLM
runner with the reviewed menu and community glossary; the retired `nllb`/`gt`
rows remain in old manifest entries for history only. `ak` is excluded from
sync entirely (no menu/glossary review). The manifest and gates are identical
across locales; only the operator agent's *translate* step branches on
`engine`, and mapped override pages additionally refuse machine engines (see
below).

## Regenerating the data files

```bash
node translation/seed-sync-state.mjs --commit "$(git rev-parse HEAD)"
node --test translation/lib/normalize-hash.test.mjs
```

The seeder stamps the present (every locale fresh at the current source hash);
it never reconstructs history. Real staleness accrues only as `site/` changes.

## Override pages: served English (PR #2984, snapshot pipeline PR zechub-wiki-i18n-transforms#1364)

About 107 curated pages are **rewritten by the wiki frontend** before visitors
read them: the deployed site shows the frontend's "served English", not the
raw `site/<page>.md` in this repo. For those pages the staleness question is
not "did raw EN change" but "did the text visitors read change". The frontend
repo ships a snapshot of the served English for every rewritten page
(`served-en-snapshot/`, checked by CI so it can never drift from the real
render); this repo pins the mapping in `translation/override-slug-map.json`
(content path → snapshot slug; entries marked `{ "identity": true }` are
rewrites whose guard bails, so served == raw and the ordinary comparison
applies).

### What the detector reports for override pages

| Status | Meaning | Action |
|--------|---------|--------|
| `override-drift` | The served snapshot changed since the translation was last synced against it (raw EN unchanged) | Re-sync the translation **from the snapshot** |
| `override-snapshot-missing` | The page is mapped but its snapshot file is absent although the frontend checkout is present | Repair/regenerate the frontend snapshot; **never** rewrite the translation from raw EN as a fallback |
| `override-unbaselined` | The sync-state entry predates served-hash baselines; informational | The next sync of that page pins the baseline (or run a deliberate `--include-unbaselined` migration window) |
| `override-map-drift` | The mapping disagrees with what sync-state recorded (e.g. identity flag stale after a frontend edit) | Fix `override-slug-map.json` or the sync-state entry |

When the frontend checkout is entirely absent, override pages fall back to
raw-EN verdicts and the report says so (`coverageUnavailable`) — absence of
evidence is reported, never silently turned into a raw verdict.

### New manifest fields

Entries synced against a served snapshot carry:

```jsonc
{
  "served_hash": "sha256:…",  // normalized hash of the frozen served snapshot
                              // the translation was made from — the override
                              // staleness key (checked against the CURRENT
                              // snapshot by the detector)
  "served_slug": "privacy-tools__secure-messengers"
                              // which snapshot file the hash refers to; audit
                              // only — the detector keys solely on served_hash
}
```

The ordinary `src` field keeps its meaning for every page, override or not:
the normalized hash of the RAW English source. Raw edits absorbed by a rewrite
still resync the page next window; served edits alone trigger
`override-drift`.

### Syncing an override page (writer contract)

The sync writer (`zechub/tooling` in the private tooling repo) implements the
rules the detector assumes:

- The snapshot is **frozen to a per-unit temp copy before the engine runs**;
  prompt, gates and the `served_hash` stamp all read that one copy — never the
  live snapshot dir (which can regenerate mid-run).
- Gates and the translation prompt judge the text **the translation was made
  from** (the frozen snapshot), while protected-term selection also scans the
  frozen text.
- Machine engines (`nllb`/`gt`) and `lmstudio` cannot take a frozen source:
  mapped override pages fail closed (explicit SKIP with a reason in the
  report), they are never silently rewritten from raw English.
- A mapped page whose snapshot is missing is **skipped for every status** —
  including raw `stale` — because a raw rewrite would erase `served_hash` and
  can leave the pair looking raw-fresh while visitors read a stale rewrite.

## Known gate limit: copy, then retire (Q5)

The gate identifies a moved translation by matching its normalized text to a
manifest key removed in the same comparison. Copying a page or locale to a new
key while retaining the old key gives it no predecessor. The new record can
therefore claim a newer `src` without a changed translation or a human exception.
Retiring the old key in a later PR does not recover that relationship. This can
leave stale text marked current indefinitely; it is a freshness gap.

Round 9 accepts this limit under the constraints of one content matcher and no
new false refusals. Searching all base entries would also match legitimate new
translations: English passthrough pages already share text across locales.
Even a unique matching hash does not establish that a new translation was copied
rather than independently produced. Allowing ambiguous additions leaves the
copy route open; refusing them blocks honest seeding. A manifest field declaring
an addition to be a seed cannot independently establish its provenance either.

For a move, retain the old record's `src` unless the translation actually changes
or a human verifies it. Prefer moving the key and file in one PR so the existing
predecessor check can apply. This is an operating convention, not enforcement of
the split-PR case. Closing that case requires revisiting the evidence or the
acceptance policy; the gate does not certify the provenance of new keys.
