# Zcash Network Upgrades

Zcash improves through network upgrades: coordinated changes to the rules every node agrees on, each activated at a set block height. Every upgrade below has its own page that explains, in plain language, what it changed and why. New to Zcash? Read them in order, from Sprout to NU8.

For the visual story of how Zcash's privacy has evolved across these upgrades, see [The Evolution of Privacy](https://zechub.wiki/zcash-evolution). This page is the index. That one is the timeline.

| Upgrade | Activation (UTC) | Block | Branch id | What it changed |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | October 28, 2016 | genesis | 00000000 | The launch: the first shielded pool and zk-SNARK private transactions |
| [Overwinter](../zcash-tech/overwinter) | June 26, 2018 | 347,500 | 5ba81b19 | Replay protection, transaction versioning, and expiry, so safe upgrades became possible |
| [Sapling](../zcash-tech/sapling) | October 29, 2018 | 419,200 | 76b809bb | Efficient shielded transactions, fast enough for phones and hardware wallets |
| [Blossom](../zcash-tech/blossom) | December 11, 2019 | 653,600 | 2bb40e60 | Faster blocks, about 75 seconds, and higher throughput |
| [Heartwood](../zcash-tech/heartwood) | July 16, 2020 | 903,000 | f5b9230b | Shielded mining rewards and lighter clients (FlyClient) |
| [Canopy](../zcash-tech/canopy) | November 18, 2020 | 1,046,400 | e9ff75a6 | The Development Fund, the first halving, and winding down the Sprout pool |
| [NU5](../zcash-tech/nu5) | May 31, 2022 | 1,687,104 | c2d6d0b4 | The Orchard pool on Halo 2 (no trusted setup), unified addresses, and v5 transactions |
| [NU6](../zcash-tech/nu6) | November 23, 2024 | 2,726,400 | c8e71055 | The Deferred Dev Fund Lockbox and a new development funding split |
| [NU6.1](../zcash-tech/nu6-1) | November 24, 2025 | 3,146,400 | 4dec4df0 | Community and coin-holder governance of that funding |
| [NU6.2](../zcash-tech/nu6-2) | June 3, 2026 | 3,364,600 | 5437f330 | An emergency fix that corrected the Orchard circuit |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | July 28, 2026 | 3,428,143 | 37a5165b | The Ironwood pool and a public turnstile that lets anyone audit the supply |
| [NU7](../zcash-tech/nu7) | November 6, 2026 | 3,543,405 | 77190ad9 | 25-second blocks (ZIP 218), NSM fee recycling (ZIP 235+237), Sprout retirement (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | December 17, 2026 | 3,685,000 | 42e13092 | Post-quantum transparent addresses with Bonsai signatures (ZIP 273+274), no new deposits into Sapling (ZIP 219), v7 transactions (ZIP 248) |

Dates are shown in UTC. Some dashboards show them in local time, which is the same block and the same moment. The fixed trigger for every upgrade is its activation block height, not the calendar date.

### NU8 status

NU8 activated on Mainnet at height **3,685,000** ([ZIP 280](https://zips.z.cash/zip-0280), still Draft) on **17 December 2026** (03:33 UTC; the evening of 16 December in US time zones). It went live on public Testnet earlier, at height **4,726,000**. Node releases without NU8 Mainnet support stopped before the activation height; see the [NU8 page](../zcash-tech/nu8) for what changes and what to upgrade. Consensus branch ID: `0x42E13092`.

### NU7 status

NU7 activated on Mainnet at height **3,543,405** ([ZIP 259](https://zips.z.cash/zip-0259)) on **6 November 2026** (02:34 UTC; the evening of 5 November in US time zones). It went live on public Testnet earlier, at height **4,465,026** (4 October 2026).

Scope (ZIP 259):

- **25-second blocks** (ZIP 218) — first confirmation ~3× faster; daily ZEC issuance unchanged.
- **Network Sustainability Mechanism** (ZIP 235 + ZIP 237) — 60% of transaction fees removed from circulation into a reserve, reissued to miners on a halving-preserving schedule starting ~February 2031.
- **Sprout retirement** (ZIP 2003) — version 4 transactions become invalid; remaining Sprout funds become unspendable.
- Shielded action limits and a wider difficulty averaging window (17 → 102 blocks).

No new transaction format is introduced. Consensus branch ID: `0x77190ad9`.

See the [Evolution of Privacy](https://zechub.wiki/zcash-evolution) timeline and [ZIP 259](https://zips.z.cash/zip-0259) for full details. Forum timeline: [NU7 Timeline](https://forum.zcashcommunity.com/t/nu7-timeline/57655).
