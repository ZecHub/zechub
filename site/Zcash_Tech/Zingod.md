# Zingod Indexer

Zingod is Zingo Labs' Zcash indexer, written in Rust. It follows the chain from one or more validators it trusts ([Zebra](/zcash-tech/zebra-full-node) or [Zakura](/zcash-tech/zakura-node)), builds its own indexes, and serves light wallets over lightwalletd's `CompactTxStreamer` gRPC service. A wallet that works with lightwalletd works with Zingod without changes.

> **Zingod is Zingo Labs' replacement for Zaino.** Zingod 1.0.0 (November 7, 2026) is Zingo Labs' successor to [Zaino](/zcash-tech/zaino) 0.10. Its changelog says "Before 1.0.0 the project was Zaino". It is a new daemon, not an in-place upgrade: it reads nothing from a Zaino install, a Zaino config will not load, and Zaino's JSON-RPC server is gone. Zaino itself continues separately: its lead developer moved it to Umbriel Systems, which released Zaino 0.11.0 with NU7 support on December 4, 2026 and 0.12.0 with NU8 support on December 16, 2026 ([announcement](https://forum.zcashcommunity.com/t/zaino-0-11-0-rc1-a-new-home-at-umbriel-systems-and-a-big-step-forward/59544)).

## TL;DR

* **The validator validates, Zingod indexes.** The two run as separate processes, on separate hosts if you like, and a new index needs no change to the validator.
* **Light wallets connect as they would to lightwalletd**, on one gRPC port (8137 by default). Zingod serves no JSON-RPC: send node RPC to the validator.
* **Several validators for failover.** Up to 64 `[[trusted_validators]]`, all equal. They do not vote: each one only adds failover, so two validators survive one going down. Optional Zcash p2p peers keep the tip and mempool served through a validator outage.
* **NU8 on Mainnet.** NU8 activated on Mainnet at block 3,685,000 on 17 December 2026. Run Zingod 1.3.0 or later, with validators on Zebra 8.0.0+ or Zakura 1.10.0+; older releases cannot follow the chain past the upgrade.
* **First sync** takes about an hour on NVMe with the validator on the same host, or you can install a published index snapshot instead.
* Current release: **1.3.0** (December 16, 2026, NU8 and v7 transactions), with Docker images at `zingodevops/zingod`.

## Where Zingod fits

Light wallets never talk to a full node directly. They ask an indexer for compact blocks, tree states and transaction data (see [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zingod is one of several indexers that can do this:

| Indexer | Language | Maintainer | Reads from | Notes |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | ECC / Zcash community | Zebra or zcashd | The original light wallet server |
| [Zaino](/zcash-tech/zaino) | Rust | Umbriel Systems (Zingo Labs up to 0.10) | Zebra or Zakura | 0.12.0 (December 2026) adds NU8. Zingo Labs replaced it with Zingod |
| **Zingod** | Rust | Zingo Labs | Zebra 8.0.0+ or Zakura 1.10.0+, optionally p2p peers | Released 1.0.0 on November 7, 2026; NU8 since 1.3.0 |
| [Zinder](/zcash-tech/zinder) | Rust | Zcash Foundation | Zebra or Zakura (archive node) | Alpha. Native API plus a lightwalletd adapter |
| [ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | Zcash Labs | Embedded Zakura node | Powers fastz.cash |

## How it works

Zingod keeps each index in its own directory, with atomic commits and a checksum on every page. Blocks above the finality depth (`sync.finalised_depth`, 1000 blocks by default) stay in memory, so a reorg never touches disk. The indexes are:

| Index | Serves |
|:--|:--|
| `compact_block` | `GetBlock` and `GetBlockRange`: the compact blocks wallets sync from |
| `utxo_set` | The fee index behind each `CompactTx.fee`. Always enabled together with `compact_block` |
| `block_hash` | `GetBlock` and `GetTreeState` by block hash |
| `tree_state` | `GetTreeState`, `GetLatestTreeState` and `GetSubtreeRoots` (Sapling, Orchard and Ironwood) |
| `transparent_address` | `GetAddressUtxos`, `GetTaddressBalance` and `GetTaddressTransactions` |
| `txid_location` | `GetTransaction` when no validator answers: the block it names is fetched from p2p peers |

Each index can be switched off. A disabled index makes its gRPC methods return `UNIMPLEMENTED`.

`SendTransaction` first asks a validator to admit the transaction, then keeps relaying it until it spreads. A rejection carries the validator's own JSON-RPC error code, as lightwalletd does.

The node reports one state on `/readyz`, on the public `/status` page, in metrics and in the log: `provisioning`, `syncing`, `serving`, `degraded`, `held` or `down`. `zingod hold` and `zingod resume` take a server out of rotation and bring it back, and the hold survives restarts.

## Running it

You need a validator with JSON-RPC enabled (`[rpc] listen_addr` set in its config) and local storage for the indexes, preferably NVMe. Zingod reads the indexes through mmap, so network storage performs poorly.

With Docker, the upstream quick start is:

```sh
# 1. A config with every key at its default
docker run --rm zingodevops/zingod generate-config -o /dev/stdout > zingod.toml

# 2. Edit zingod.toml: network, jsonrpc_address under [[trusted_validators]], and tls under [serve]

# 3. Start it
docker run -d --name zingod -p 127.0.0.1:8137:8137 \
  -v ./zingod.toml:/etc/zingod/zingod.toml:ro \
  -v zingod-data:/var/lib/zingod \
  zingodevops/zingod
```

Check progress on the gRPC port:

```sh
curl -s http://localhost:8137/status                     # state and tip
curl -sf http://localhost:8137/readyz && echo serving    # 200 once ready
```

On a host, `cargo install --locked --git https://github.com/zingolabs/zingod zingod` builds it (`protoc` must be on `PATH`), then `zingod generate-config` and `zingod start`. The book has a matching pair of `zebrad.toml` and `zingod.toml` files for trying it on the Public Testnet.

### TLS and exposure

The `tls` setting under `[serve]` must be set before Zingod will listen on anything other than loopback:

| Value | Behaviour |
|:--|:--|
| unset | Plaintext on a loopback address. Any other address refuses to start |
| `{ cert_path, key_path }` | TLS with your own PEM files, reloaded without a restart when renewed |
| `"off"` | Plaintext on any address, for use behind a TLS-terminating proxy |
| `"self_signed"` | A generated certificate. Wallets that check against system roots, including zingolib, reject it |

A public server therefore needs a CA-issued certificate. Behind a proxy, list it in `trusted_proxies` and have it send a PROXY protocol header, so the per-client connection limit still counts real clients. The admin listener (`[metrics]`, off by default) has no authentication and its metrics include validator addresses: keep it on loopback or a private network.

Browser wallets can connect over gRPC-web once `[serve] grpc_web = true` is set (since 1.2.0). CORS then allows any origin, and `zingod origin block <domain>` refuses a site that sends too much load.

### First sync and index snapshots

Each index syncs from genesis on first start and resumes after a restart. Zingod serves wallets while it syncs, at the height every index has reached. To skip most of the first sync, point `[snapshot]` at a published snapshot:

```toml
[snapshot]
manifest = "https://snapshots.zingolabs.dev/zingod-snapshot-1.0.0/manifest.json"
connections = 8
```

That Mainnet manifest is taken at height 3,544,662. Its archives total about 45 GB to download and about 71 GB once installed (as of December 3, 2026). Only empty indexes are filled, free space is checked first, and every archive's SHA-256 is verified. It needs `aria2c`, which the Docker image includes.

## Coming from Zaino

Set Zingod up fresh, then delete Zaino's data once Zingod is serving. The main differences, from the migration guide:

| Zaino 0.10 | Zingod 1.0 |
|:--|:--|
| repo `zingolabs/zaino`, binary `zainod` | repo `zingolabs/zingod`, binary `zingod` |
| image `zingodevops/zainod` | image `zingodevops/zingod`, config at `/etc/zingod/zingod.toml`, data at `/var/lib/zingod` |
| `network = "Mainnet"` | `network = "mainnet"` (lower case) |
| `[validator_settings]` | one `[[trusted_validators]]` table per validator |
| JSON-RPC server on port 8237 | none: send node RPC to the validator |
| one LMDB database | one directory per index |
| `zaino_*` metrics | `zingod_*` metrics |

Wallet-facing changes: `GetBlockNullifiers`, `Ping` and Zaino's `IndexedTipService` return `UNIMPLEMENTED` (poll `GetLatestBlock` instead, and use `GetBlockRange` with `poolTypes`). `GetBlockRangeNullifiers` and `GetTaddressTxids` still work but are deprecated.

## Common Mistakes

**Loading a Zaino config.** Zingod rejects unknown keys, so a `zainod.toml` will not start it. Run `zingod generate-config` and carry the values over.

**Pointing it at an old validator.** NU8 is active on Mainnet, so Zingod's validators and peers must run Zebra 8.0.0+ or Zakura 1.10.0+. A pre-NU8 validator stops at block 3,684,999.

**Using `validator_client = "grpc"` with stock Zebra or with Zakura.** That mode needs a Zebra build whose indexer serves `GetBlockRange`. Stock zebrad does not, and Zakura's returns a different message type. Keep the default `legacy_rpc`.

**Running a public server on a self-signed certificate.** Most wallets will refuse to connect. Use a CA-issued certificate, or `tls = "off"` behind your own TLS proxy.

**Putting the indexes on network storage.** Zingod memory-maps them, and a network disk makes it slow.

**Keeping old config keys after an upgrade.** Version 1.2.0 removed several `[grpc]` limits and the `[grpc.overload]` table. Zingod refuses to start while they are still in the file. Read the changelog before every upgrade.

## Related pages

* [Zaino](/zcash-tech/zaino): the indexer Zingod replaces at Zingo Labs, now maintained by Umbriel Systems
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): what a light wallet server does and what it can see
* [Zinder](/zcash-tech/zinder): the Zcash Foundation's alpha indexer
* [Zebra Full Node](/zcash-tech/zebra-full-node) and [Zakura Node](/zcash-tech/zakura-node): the validators Zingod reads from
* [ZingoLabs](/zcash-organizations/zingo-labs): the team behind Zingod, Zingo! and zingolib

## Where can I learn more?

* [Zingod GitHub repository](https://github.com/zingolabs/zingod)
* [Zingod book](https://zingolabs.github.io/zingod/): wallet developers, operators and contributors
* [Changelog](https://github.com/zingolabs/zingod/blob/main/CHANGELOG.md)
* [Migrating from Zaino](https://github.com/zingolabs/zingod/blob/main/book/src/operators/migrating-from-zaino.md)
* [Docker Hub image](https://hub.docker.com/r/zingodevops/zingod)

**Last updated:** December 2026
