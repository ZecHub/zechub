# Zinder Indexer

Zinder is a self-hosted Zcash indexer written in Rust and published by the Zcash Foundation. It reads the chain once from a Zebra or Zakura full node, stores one consistent view of it, and serves that view to several wallets, applications and explorers at the same time. Existing light wallets can reach it through a lightwalletd-compatible adapter. On 1 December 2026 the Zcash Foundation launched public Mainnet and Testnet endpoints so wallets and applications can point at Zinder without self-hosting.

> **Zinder is in beta.** The current release is [1.0.0-beta.1](https://github.com/ZcashFoundation/zinder/releases/tag/v1.0.0-beta.1), published on 23 December 2026. Pin the exact version and read the release notes before you upgrade.

## TL;DR

* **Zebra** or **Zakura** validates the chain. **Zinder** indexes what the node has and serves it to clients.
* Two ways in: Zinder's own gRPC API (`ChainIndex` and `WalletIndex`), and a separate adapter that speaks lightwalletd's `CompactTxStreamer` protocol, so wallets built for lightwalletd can point at it without code changes.
* Every read is pinned to one chain state (an "epoch"), so a sync batch never mixes data from two competing chain tips. Keys and shielded scanning stay in the wallet.
* It is built for one operator running one node and serving many consumers. Public endpoints go behind your own TLS, authentication and rate limits. The Foundation also runs public TLS endpoints for both the lightwalletd protocol and the native API.
* The current release is 1.0.0-beta.1. It ships as one `zinder` program, one container image and Linux and macOS archives. Read the changelog before every upgrade.
* In Foundation Mainnet benchmarks Zinder delivered about 8× the concurrent restore throughput of Go lightwalletd and built its `wallet` index in 42 minutes from a node that was already synced (about 6× faster than Go lightwalletd).

## Where Zinder fits

Light wallets never talk to a full node directly. They ask an indexer for compact blocks, tree states and transaction data (see [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). The Zcash ecosystem now has several indexers that can do this:

| Indexer | Language | Maintainer | Talks to | Notes |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / Zcash community | Zebra or zcashd | The original light wallet server |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra or zcashd | Optional indexer profile in the Z3 stack |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Embedded Zakura node | See the [Zaino vs Ztreamer benchmark](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 8.0.1 or Zakura 1.10.2 (archive node) | Beta. Native API plus a lightwalletd adapter and optional explorer reads. Public endpoints live. |

Zinder's documentation is direct about when it is the right choice: it is strongest when chain access should outlive one wallet process, serve several independent consumers, or stay separate from any one wallet's code. For a single tightly coupled wallet an embedded indexer can be simpler, and a consumer that only needs data the node already owns can use Zebra's RPC directly.

## How it is built

Zinder is framed as a core plus plugins. The core reads the chain from a node once, builds the canonical index, and keeps that index correct as new blocks arrive (including through reorgs). Everything that talks to a wallet, explorer or other application is a plugin that reads from the same index: the lightwalletd plugin speaks `CompactTxStreamer`, the native `ChainIndex` and `WalletIndex` APIs offer richer capabilities, and optional explorer / CipherScan plugins serve additional surfaces. Any number of plugins can share the one index.

Zinder ships as a single `zinder` program and splits the work into roles, each with one job. `zinder serve` starts all the roles a preset needs, and `zinder run <role>` starts one on its own:

| Role | What it does |
|:--|:--|
| `ingest` | The only writer to the canonical chain store (RocksDB). Follows the node, handles reorgs, keeps live mempool state |
| `wallet-projector` | The only writer to the wallet store. Builds and follows the wallet-shaped view of the chain |
| `query` | Serves the native `ChainIndex` and `WalletIndex` gRPC APIs |
| `lightwalletd` | Serves lightwalletd's `CompactTxStreamer` API on top of the same data |

An optional explorer plane (the `explorer-query` role with `ExplorerQuery`) serves block summaries, transaction details, mempool views and search, and an optional adapter serves the CipherScan explorer's REST and WebSocket API. Both are part of the same program and start with the `explorer` preset.

Every runtime exposes `/healthz`, `/readyz` and `/metrics`. The readers only report ready once their copies of the chain store and wallet store point at exactly the same chain state.

Browser wallets can connect directly: each gRPC API accepts gRPC-Web by default and serves browsers once `cors_origins` is set. The indexer continues answering stored queries while a node is down and supports ingest and broadcast failover across certified nodes. After the initial archive-node build it can follow a pruned node; a store built with full-block retention continues to serve the full history.

## Ways to connect

### Public Foundation endpoints

The Zcash Foundation runs public TLS endpoints you can use without deploying anything:

| What you are building | Mainnet | Testnet |
|:--|:--|:--|
| A wallet that speaks lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| An application on Zinder’s native API | https://wallet.zfnd.org:443 | https://testnet.wallet.zfnd.org:443 |

If your wallet lets you choose a server, enter the lightwalletd URL and use it as usual.

The native endpoints support gRPC reflection, so you can check them with [grpcurl](https://github.com/fullstorydev/grpcurl):

```bash
grpcurl -d '{}' wallet.zfnd.org:443 zinder.v1.chain.ChainIndex/ServerInfo
grpcurl -d '{}' testnet.wallet.zfnd.org:443 zinder.v1.chain.ChainIndex/ServerInfo
```

* **Existing light wallets** keep their lightwalletd integration and point it at the `lightwalletd` role. Zinder's docs separate protocol compatibility from support: a named wallet counts as supported only after its current release passes end-to-end certification.
* **Native clients** call the `query` role for pinned reads, compact blocks, chain and mempool event streams, and broadcast results with typed rejection reasons.
* **Rust applications** use the `zinder-client` crate, a remote-first SDK that connects to the native API without linking the storage stack. Add it with `cargo add zinder-client` (Rust 1.100 or later).
* **Explorers and backends** combine the wallet reads with the optional `ExplorerQuery` plane.

## Running it

Each release includes a Docker Compose file that starts an archive Zebra node and a Zinder wallet server together on Mainnet. You need Docker Compose, `curl` and OpenSSL:

```bash
curl -fsSLO https://github.com/ZcashFoundation/zinder/releases/download/v1.0.0-beta.1/zinder-personal-compose.yaml

# Generate the RPC password once and keep it for later starts
(umask 077 && openssl rand -hex 32 > zinder-rpc-password)
export ZINDER_NODE__AUTH__PASSWORD="$(cat zinder-rpc-password)"

docker compose -f zinder-personal-compose.yaml up -d
```

On x86-64 CPUs without AVX2 or ADX, use `zinder-personal-compose-portable.yaml` instead. The file runs the `light-wallet` preset, which serves the lightwalletd protocol only. To connect Zinder to a node you already run, or to serve the native API, follow [Deploying Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md).

Default host ports (Testnet adds 10000 in the upstream network profiles):

| Service | Mainnet | Testnet |
|:--|:--|:--|
| Native `ChainIndex` and `WalletIndex` gRPC (`wallet` and `explorer` presets) | 9102 | 19102 |
| lightwalletd-compatible gRPC | 9067 | 19067 |
| Readiness: `zinder serve` / `zinder index` | 9108 / 9105 | 19108 / 19105 |

The ports bind to loopback. Follow the first sync with:

```bash
curl -i http://127.0.0.1:9108/readyz
```

HTTP 503 is normal until Zebra and Zinder reach the tip. Once it returns HTTP 200, check the wallet port, and the native port if your preset serves it:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:9067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
grpcurl -plaintext -d '{}' 127.0.0.1:9102 zinder.v1.chain.ChainIndex/ServerInfo
```

Other ways to deploy:

* **Release image**: `ghcr.io/zcashfoundation/zinder:v1.0.0-beta.1` contains every role. Use `v1.0.0-beta.1-portable` on older x86-64 CPUs.
* **Binaries** for x86-64 and AArch64 Linux, with glibc 2.34 or newer, and for Apple Silicon. On x86-64, the `x86_64-v3` archive needs AVX2 and ADX, and the plain `x86_64` archive runs on older CPUs. Each release ships an SBOM and signed SLSA provenance.

### What the node must provide

* An **archive node** for the first build. After that, Zinder can follow a pruned node that keeps enough recent history; only a store built with full-block retention can serve transaction bodies the node later pruned.
* Zebra **8.0.1** or Zakura **1.10.2**. These are the two node versions the release lanes certify.
* Optionally, the node's **indexer gRPC endpoint** (`ZINDER_NODE__INDEXER_GRPC_ADDR`), which streams mempool events instead of polling for them. A Zakura indexer on a non-loopback address requires mutual TLS, which Zinder supports.
* The `wallet` preset supports node failover: the indexer continues answering stored queries while a node is down and can fail over ingest and broadcast across certified nodes.

### Mainnet sizing

From the deployment guide:

* Start with **8 vCPUs, 32 GiB of memory** and a local SSD. Smaller hosts work but take longer to sync.
* Free disk space for Zinder, in addition to the space the node needs: at least **45 GB** for the `light-wallet` preset, **120 GB** for `wallet`, and about **500 GB** for `explorer` with full blocks.

In Foundation benchmarks, building the `wallet` index took 42 minutes with a node that was already synced. A new Zebra node must sync the chain first, which takes much longer.

## Release notes worth knowing

| Version | Date | What changed for operators |
|:--|:--|:--|
| 1.0.0-beta.1 | 2026-12-23 | Current release. One `zinder` program and one image replace the separate runtimes. It needs a new index: indexes built by the alpha releases can't be upgraded in place. Upgrade native clients together with the server |

Always read the changelog before upgrading.

## Common Mistakes

**Treating it as production software.** Zinder 1.0 is still in beta. A local Compose deployment that reports ready is a starting point, not proof that it can carry production traffic.

**Pointing it at a pruned node.** The first build needs the full block history. Use an archive Zebra or Zakura node for the initial build.

**Exposing the gRPC ports directly.** Both wallet ports bind to loopback for a reason. Put TLS, authentication, rate limits and quotas in a proxy you control before you open them to the internet. Prefer the public Foundation endpoints when they meet your needs.

**Upgrading one role at a time.** A release can change the native protocol revision or the store format. Upgrade all Zinder roles together, and update native clients in the same cut-over.

**Assuming a wallet is supported because the protocol is.** The lightwalletd adapter speaks the protocol, but Zinder only claims support for a named wallet after that wallet's current release has been certified end to end.

## Related pages

* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) — what a light wallet server does and what it can see
* [Zaino](/zcash-tech/zaino) — Zingo Labs' Rust indexer
* [Indexer Benchmark: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Z3 Stack](/zcash-tech/z3-stack) — Zebra + Zallet, another way to run the Zebra node Zinder reads from
* [Zebra Full Node](/zcash-tech/zebra-full-node) and [Zakura Node](/zcash-tech/zakura-node) — the two nodes Zinder certifies

## Where can I learn more?

* [Zinder GitHub repository](https://github.com/ZcashFoundation/zinder)
* [Zinder website and documentation](https://zinder.zfnd.org/docs/)
* [Zinder releases](https://github.com/ZcashFoundation/zinder/releases) and [changelog](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [How Zinder works](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Deploying Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) and [deploying on a VM](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Foundation announcement (1 December 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Public performance results](https://perf.zinder.zfnd.org/)

**Last updated:** December 2026
