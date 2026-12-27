# Chain freshness

Daily check for text that still calls an activated network upgrade pending,
published to a single "Chain freshness dashboard" issue. Reporting only: it
never edits content and never opens a pull request. The issue closes itself
when the list is empty.

## Why

Whether "NU8 is due for activation" is true depends on the chain, not on the
text, so no text check can catch it. NU8 activated on Mainnet at block
3,685,000 on 17 December 2026, and the NU8 page was patched by hand within
hours. Two days later the Developer Quick Start still said "Mainnet
activation is expected shortly after", and the Bonsai and Post-Quantum
Designs pages still spoke of NU8 in the future tense.

## How it decides

1. **Activation heights** come from Zebra's
   [`constants.rs`](https://github.com/ZcashFoundation/zebra/blob/main/zebra-chain/src/parameters/constants.rs)
   (Mainnet, NU5 onwards).
2. **The current height** comes from ZecBlock, with Blockchair as a fallback.
   A tip more than 6 hours old is rejected, so a stalled API cannot mark an
   upgrade active or pending.
3. Every upgrade at or below that height is checked against:
   - the English a reader is served for each page in `site/` (`archive/`
     excluded): the app's `served-en-snapshot/` when the page has an
     override, the markdown otherwise;
   - the wiki app's source strings (`src/`, tests and `pageOverrides/` excluded).

A sentence is a finding when the upgrade (or an alias such as Bonsai for
NU8) is its subject and it uses a pending phrase: "not yet active", "due for
activation", "no Mainnet date", "is the next network upgrade",
"activation is expected", "upcoming". On an upgrade's own page
(`Zcash_Tech/NU8.md`) the sentence needs no name.

Future-tense sentences ("when Bonsai activates", "targeted for NU8") are
listed separately as **worth a look**: stale on a how-to page, but fine in
an explanation of what an upgrade changed.

Mainnet only: a sentence about Testnet is skipped.

## Run it

```sh
# needs a zechub-wiki checkout for served pages and app strings
node chain-freshness/check-freshness.mjs --app-dir ../zechub-wiki --markdown out.md

# offline: fixed heights and tip
node chain-freshness/check-freshness.mjs --heights heights.json --tip 3692699

node --test chain-freshness/check-freshness.test.mjs
```

To add a name for an upgrade, edit `ALIASES` in `check-freshness.mjs`.
