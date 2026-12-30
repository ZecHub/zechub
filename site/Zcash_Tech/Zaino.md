<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Indexer

> **Zaino's development split in November 2026.** Zaino's lead developer moved Zaino to Umbriel Systems ([umbriel-sys/zaino](https://github.com/umbriel-sys/zaino)), which released zainod 0.11.0 with NU7 and Zebra 7 support on December 4, 2026, and zainod 0.12.0 with NU8 support on December 16, 2026. Zingo Labs released its own indexer, [Zingod](/zcash-tech/zingod), on November 7, 2026 as its replacement for Zaino 0.10; Zingod is a new daemon, not an upgrade, so a move means a fresh setup. The last Zingo Labs release of Zaino is 0.10.1 (September 2026), and per the Umbriel announcement 0.10.x stalled at NU7 activation on mainnet, so operators still on it should move to Zaino 0.12 or to Zingod. The Z3 stack's `indexer` profile still runs a Zaino image (`zainod` 0.6.0) as of December 4, 2026.

## TL;DR

* **Zebra** validates the Zcash chain.
* **Zaino** indexes Zebra's chain data and exposes client-facing APIs.
* **Zallet** is the wallet component in the Z3 stack. In the default Z3 setup, Zallet talks to Zebra directly and does not require the standalone Zaino service.
* The standalone Zaino service is useful when operators need a lightwalletd-compatible gRPC endpoint, a JSON-RPC proxy, or infrastructure for light wallets, explorers, faucets, and similar services.
* Zaino is active infrastructure, but operators should check the official Zaino and Z3 documentation for current deployment details before running it in production.

## Core Explanation

Zaino is a Rust indexer for the Zcash blockchain. It reads chain data from a Zebra full node. It serves the data wallets, explorers, faucets, and other services need, without making Zebra responsible for every client-facing index.

### What Zaino Does

Zaino sits between Zebra and client software. Zebra is the consensus node: it downloads, verifies, and follows the Zcash blockchain. Zaino uses Zebra as its source of chain data, then prepares indexed views that client applications can query efficiently.

This separation keeps the roles clear:

| Component | Role |
|:--|:--|
| Zebra | Full node and validator |
| Zaino | Indexer and client-facing API service |
| Zallet | Wallet service |
| lightwalletd | Older light wallet server that Zaino is designed to replace or complement |

Zaino provides functionality for light clients, full clients or wallets, and block explorers. It gives access to the finalised chain, the non-finalised best chain, and mempool data held by Zebra.

### How It Fits in the Current Zcash Stack

The current Z3 stack is built around Zebra, Zallet, and optional Zaino.

In the default Z3 deployment, Zebra and Zallet run together. Zallet reaches Zebra directly, so an operator running only a local wallet stack does not need to start the standalone Zaino service.

Zaino is added when the operator wants to serve external clients. In Z3, it runs behind the `indexer` Compose profile and adds:

* a lightwalletd-compatible gRPC endpoint for light wallet clients
* a JSON-RPC proxy for explorers, faucets, and service backends
* an indexer database separate from Zebra's chain state

This makes Zaino especially relevant for wallet backends, public infrastructure operators, explorers, faucets, and developers testing services that need indexed Zcash chain data.

### Zaino and lightwalletd

lightwalletd is the original light wallet server. Zaino is the Rust-based successor path for this role. Its goal is to provide compatible APIs where possible so wallets and services can migrate without being fully rewritten at once.

That does not mean every lightwalletd deployment has already moved to Zaino. Operators should treat Zaino as part of the current Zebra-based stack and check the latest project documentation, releases, and service dashboards before choosing what to run.

### Who Maintains Zaino

Zaino was started at Zingo Labs, and its releases up to 0.10.1 (September 2026) came from the [zingolabs/zaino](https://github.com/zingolabs/zaino) repository. In November 2026 its lead developer moved development and releases to **Umbriel Systems**, at [umbriel-sys/zaino](https://github.com/umbriel-sys/zaino) ([announcement](https://forum.zcashcommunity.com/t/zaino-0-11-0-rc1-a-new-home-at-umbriel-systems-and-a-big-step-forward/59544)).

The first stable release from the new home is **zainod 0.11.0** (4 December 2026). It supports NU7 and Zebra 7: zainod checks the validator's activation schedule at start-up and refuses to start on a consensus branch it does not know. Per the announcement, 0.10.x stalled at NU7 activation on mainnet, so operators still running it should upgrade. 0.11.0 also brings:

* a rebuilt store with selectable index sets: `lightclient` (the default), `zcash_rpc`, `full` or `empty`, so a wallet server does not build indexes only an explorer needs
* lightwallet-protocol v0.6.0, including `GetStandardFee`
* serving within seconds of start-up, with Zebra answering whatever Zaino has not indexed yet
* two experimental gRPC methods for light clients: `GetBlockHeaders` and `GetHistoryProof` (ZIP 221 history proofs)

**zainod 0.12.0** (16 December 2026) adds NU8: v7 transactions and post-quantum transparent coins are served over JSON-RPC and gRPC, and gRPC follows lightwallet-protocol v0.7.0. 0.11 cannot read an NU8 block: it keeps running and answering, but its chain stops at the block before 3,685,000. Upgrade the validator first (zebrad 8.0.0 or Zakura 1.10.0, or later), then start the new `zainod` on the same config and store; the first start rebuilds the indexes whose format changed ([Upgrading from 0.11](https://github.com/umbriel-sys/zaino/blob/zainod-0.12.0/docs/running.md#upgrading-from-011)).

Configuration and deployment notes are in the repository's [Running Zaino](https://github.com/umbriel-sys/zaino/blob/HEAD/docs/running.md) guide, with example configs for the default lightwallet setup and a full setup with JSON-RPC.

## Visual / Analogy

Think of the Zcash blockchain as a huge archive of ledger pages.

Zebra is the archivist. It receives every new page, checks that the page follows the rules, and files it in the right place.

Zaino is the reference desk in front of the archive. It reads what Zebra has filed, builds catalogues for quick lookups, and answers visitors fast. Light wallets, explorers and faucets come to this desk with questions such as "what is in this block?" or "which transactions are waiting in the mempool?". The reference desk never decides which pages are genuine. That job belongs to the archivist.

Zallet, in the default Z3 setup, works in the same building and walks straight to the archivist. It has no need for the reference desk.

### Some diagrams showing how Zaino works

#### Zaino Internal Architecture

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Zaino Live Service Architecture

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Zaino System Architecture

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Deep Dive

### Operator Notes

The easiest authoritative deployment path is the Z3 repository. Z3 includes Zaino as an optional service:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Run the normal Z3 setup first and wait for Zebra to sync before starting dependent services on mainnet or testnet.

Zaino exposes two kinds of network services. The gRPC service is the lightwallet-facing API. The JSON-RPC service is intended for loopback or trusted private networks unless an external layer provides protection. Do not expose an unauthenticated or unencrypted JSON-RPC endpoint to the public internet.

## Common Mistakes

**Treating Zaino as a full node.** Zaino is not the validator. Zebra validates the chain; Zaino indexes data from Zebra.

**Assuming every Z3 deployment needs standalone Zaino.** Zallet can reach Zebra directly in the default Z3 stack. Start Zaino when you need the standalone indexer service for external clients.

**Presenting planned features as already deployed.** Zaino is actively developed, so check the current release notes and docs before describing a feature as available.

**Exposing JSON-RPC carelessly.** Zaino's JSON-RPC interface is for loopback or trusted private networks unless protected by another layer.

## Related Pages

- [Zingod](/zcash-tech/zingod): Zingo Labs' own indexer, its replacement for Zaino 0.10, and how to migrate.
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): the servers light wallets connect to, lightwalletd and Zaino, and how to switch between them.
- [Zinder](/zcash-tech/zinder), another Rust indexer, from the Zcash Foundation (alpha)
- [Zebra Full Node](/zcash-tech/zebra-full-node): the node Zaino reads its chain data from.
- [Zallet](/zcash-tech/zallet): the full-node wallet in the Z3 stack.
- [Z3 Stack](/zcash-tech/z3-stack): Zebra, Zallet and the optional Zaino indexer packaged together.
- [Indexer Benchmark: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): a reproducible comparison of two lightwallet indexers.
- [Full Nodes](/zcash-tech/full-nodes): an overview of Zcash full node software.
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing): why shielded wallets need a sync process at all.

### Resources

* [Zaino GitHub repository (Umbriel Systems)](https://github.com/umbriel-sys/zaino)
* [Zaino releases](https://github.com/umbriel-sys/zaino/releases)
* [Zaino 0.11.0-rc1 announcement: a new home at Umbriel Systems](https://forum.zcashcommunity.com/t/zaino-0-11-0-rc1-a-new-home-at-umbriel-systems-and-a-big-step-forward/59544)
* [Earlier Zaino repository (Zingo Labs, releases up to 0.10.1)](https://github.com/zingolabs/zaino)
* [Z3 deployment repository](https://github.com/ZcashFoundation/z3)
* [Zebra documentation](https://zebra.zfnd.org/)
* [Zaino grant and project discussion](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Last updated:** December 2026
