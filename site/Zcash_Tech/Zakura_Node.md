<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Node

Zakura is a free, open-source full node implementation for Zcash, built for scale. Forked from [Zebra](Zebra_Full_Node.md) and developed through a collaboration between **Valar Group** and **Project Tachyon**, Zakura delivers dramatically faster synchronization, native block pruning, and a compatibility layer for legacy `zcashd` tooling. Version 1.0.0 was released on July 15, 2026. Releases have come quickly since then: 1.7.0 (October 22, 2026) activated NU7 on Mainnet, and the 1.8 series followed in November.

---

## TL;DR

- Zakura is a **consensus-compatible Zcash full node** — an alternative to Zebra and zcashd, forked from Zebra.
- Blockchain sync is approximately **5× faster than Zebra**; snapshot bootstrapping completes in **under 2 minutes**.
- **Native block pruning** allows operators to run a full node with dramatically less disk space (~11 GB pruned snapshot vs. 300 GB for a full Zebra node).
- A **zcashd RPC compatibility mode** lets existing wallets and integrations work without modification.
- An **experimental P2P transport layer** (disabled by default) targets sub-500ms block propagation with DoS-resistant gossip.
- Compatible with **Ironwood (NU6.3)**, the Zcash network upgrade activated in mid-2026.
- Follows **NU7** and **NU8**: Zakura 1.7.0 activated NU7 on Mainnet, and 1.10.0 activated NU8 at block 3,685,000 (17 December 2026). Each release also halts at an end-of-support block a few weeks after it ships, so plan to upgrade regularly (see Before You Run It below).
- **Zakura Common** (v1.3.0, August 2026) speeds up the cryptography wallets use to build private transactions: from over 3 seconds to under 200 ms in many cases, per Zakura's benchmarks.
- Led by **Sean Bowe** (Zcash cofounder, Project Tachyon) and **Dev Ojha** (Valar Group).

---

## What is Zakura?

Zakura is a Zcash full node designed from the ground up to be production-ready at scale. While it shares consensus compatibility with Zebra — meaning it validates and follows the same Zcash protocol rules — Zakura introduces significant engineering improvements aimed at lowering the barrier to running a Zcash full node.

The project is a joint effort between **Project Tachyon** (led by Sean Bowe, one of Zcash's original cryptographic engineers) and **Valar Group** (led by Dev Ojha). Together they focus on next-generation Zcash protocol improvements, and Zakura serves as the reference node for that work.

---

## Key Features

### 5× Faster Chain Synchronization

Zakura achieves approximately 5× faster blockchain synchronization compared to Zebra. This makes it significantly more practical for operators who need to spin up a node quickly or recover from downtime.

### Snapshot Bootstrapping

Zakura publishes pre-built chain snapshots that dramatically reduce initial sync time:

| Bootstrap Method | Time |
|-----------------|------|
| Archive snapshot | ~37 minutes |
| Pruned snapshot | **Under 2 minutes** |
| Zebra (full sync) | ~20 hours |

Pruned snapshots are approximately **11 GB**, enabling a **680× faster** node bootstrap compared to syncing from genesis.

### Native Block Pruning

Zakura supports configurable block pruning, allowing node operators to define how much chain history to retain. This makes it practical to run a full node on hardware with limited storage — useful for validators, developers, and infrastructure providers who do not need the full historical chain.

### zcashd RPC Compatibility Mode

Zakura includes a compatibility mode that reproduces the legacy `zcashd` JSON-RPC interface. Existing wallets, exchanges, and integrations that rely on `zcashd` RPCs can switch to Zakura without requiring code changes.

### Experimental P2P Transport Layer

Zakura ships with a next-generation peer-to-peer transport layer, currently **disabled by default**. When enabled, it targets:

- Sub-500ms worst-case block propagation across the network
- Mempool aggregation for more efficient transaction relay
- DoS-resistant gossip protocol to improve network resilience

This layer represents a preview of future Zcash network-level improvements being developed under Project Tachyon.

### Ironwood (NU6.3) Compatible

Zakura is fully compatible with the Ironwood network upgrade (NU6.3), activated on the Zcash mainnet in mid-2026.

### NU7

Zakura 1.7.0, released on October 22, 2026, is the release that activates NU7 on Mainnet ([release notes](https://github.com/zakura-core/zakura/releases/tag/v1.7.0)). A node needs 1.7.0 or newer to follow the chain after the upgrade. [NU7](NU7.md) covers what the upgrade changes.

### NU8

NU8 activated on Mainnet at block 3,685,000 on December 17, 2026. Zakura 1.10.0, released on December 14, 2026, is the first release that follows it, and every 1.9.x release stopped at block 3,678,627 two days earlier ([release notes](https://github.com/zakura-core/zakura/releases/tag/v1.10.0)). A node on 1.9.x or older no longer follows Mainnet: upgrade to the newest release. What changes for operators:

- **Separate zcashd sidecar.** The managed sidecar is updated for NU8. If you run your own sidecar, upgrade it together with Zakura.
- **Miners and pools.** From NU8, `getblocktemplate` returns a v7 coinbase with no transparent inputs, and `mining.miner_address` can be a Unified Address with a post-quantum (Bonsai) receiver. Pools that submit `coinbasetxn` as returned need no change; pools that build or edit their own coinbase do.
- **RPC consumers.** `getblocksubsidy` now always includes `fundingstreams`, as an empty list from NU8 on Mainnet, so pool software that reads the field keeps working.

[NU8](NU8.md) covers what the upgrade changes.

---

## Zakura Common: Faster Wallet Cryptography

In August 2026 the Zakura team released Zakura Common, a set of accelerated forks of the cryptography libraries that Zcash wallets and nodes rely on. Zakura switched to the new stack in version 1.3.0, and Vizor Wallet is among the first wallets to integrate it.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

According to Zakura's own benchmarks:

| Operation | Speedup |
|--|--|
| Proof generation on mobile | more than 14× (desktop: more than 5×) |
| Sinsemilla hashing | more than 21× |
| zk-SNARK verification | 4–8× |
| Trial decryption | more than 1.5× |

For users, the most visible change is waiting time. Building a private transaction used to take a wallet more than three seconds. With Zakura Common it can take under 200 ms in many cases. This is the time your device spends preparing the transaction, not the time the network needs to confirm it.


---

## How Zakura Relates to Other Zcash Nodes

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Language | C++ (forked from Bitcoin) | Rust | Rust (forked from Zebra) |
| Status | Deprecated | Active | Active (v1.0.0 Jul 2026; v1.11.1 Jan 2027) |
| Sync speed | Baseline | ~1× | ~5× faster |
| Block pruning | No | No | Yes |
| zcashd RPC compat | Native | Partial | Yes (compat mode) |
| Snapshot bootstrap | No | No | Yes (less than 2 min) |
| Experimental P2P | No | No | Yes (opt-in) |

---

## Getting Started

Download options, snapshots, and configuration documentation are available at:

- **Download & setup guide:** [zakura.com/download](https://zakura.com/download/)
- **Chain snapshots:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Source code:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Release notes:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Serving Light Wallets

Zakura is not a light-wallet server. It doesn't implement `CompactTxStreamer`, the gRPC protocol that light wallets such as Zodl (formerly Zashi) use, so a wallet can't connect to `zakurad` directly. To serve light wallets, run one of these in front of it:

- [Zaino](Zaino.md) (preferred)
- [lightwalletd](Lightwallet_Nodes.md)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), Zcash Labs' indexer and light-wallet server, which reads the chain from a Zakura node, either embedded in its own process or a remote one over JSON-RPC

Zakura's own indexer gRPC (`indexer_listen_addr` in the `[rpc]` section, off by default) is a separate interface: block, mempool and chain-tip streams for trusted software you run yourself, not the light-wallet protocol. Plaintext is only allowed on loopback, and any other address requires mutual TLS ([config reference](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Before You Run It

A few things from the 1.8 to 1.11 release notes that catch operators out:

- **Releases expire.** Every Zakura release has an end-of-support height, and a Mainnet node running it halts at that block. The 1.10.x releases stop after block 3,728,739, projected for December 29, 2026. 1.11.0 stops after block 3,752,904, around January 4, 2027. The current release, 1.11.1, is "Supported on Mainnet until block 3,773,636, around January 10, 2027", with upgrade warnings about three days earlier ([v1.11.1](https://github.com/zakura-core/zakura/releases/tag/v1.11.1)). Check the newest release before that date, and don't pin an old version in scripts or deployment templates without a plan to bump it.
- **x86-64 CPU requirement since 1.8.0.** Release binaries and Docker images use BMI2/ADX instructions, which means Intel Broadwell, AMD Zen or newer. On an older CPU `zakurad` exits at startup with an error naming the missing extensions. Build from source with `--features portable` to run on those machines ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Old generated configs and native P2P.** `zakurad generate` used to write `peer_memory_budget_bytes = 8589934592` (8 GiB). Since 1.8.3 that admits about half as many native P2P connections, and 4 GiB or less won't start a node that runs native P2P. Raise `[network.zakura] peer_memory_budget_bytes` to at least 15 GiB, or delete the line to use the new 15 GiB default ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **State tools moved into `zakurad`.** Since 1.8.3 the standalone `zakura-prune-state` and `zakura-rollback-state` binaries are no longer shipped, including in Docker. Use `zakurad prune-state` and `zakurad rollback-state` instead. They take the same arguments but load `zakura.toml`, so pass `--cache-dir` to point at a specific state directory.

---

## Related Pages

- [Zebra Full Node](Zebra_Full_Node.md) — the upstream Zcash full node Zakura was forked from
- [Zaino Indexer](Zaino.md) — a Rust-based indexer compatible with Zebra and Zakura
- [Full Nodes](Full_Nodes.md) — overview of Zcash full node options
- [Lightwallet Nodes](Lightwallet_Nodes.md) — lightweight client alternatives

## Resources

- [Introducing Zakura — announcement](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Website](https://zakura.com/)
- [Zakura on X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Common announcement](https://zakura.com/announcements/zakura-common/)
