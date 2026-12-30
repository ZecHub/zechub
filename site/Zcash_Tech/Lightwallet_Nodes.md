<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcash Lightwallet Nodes

## TL;DR

* Most people use Zcash through a light wallet, which does not download the whole blockchain. Instead, it talks to a server that has already done that work.
* Several open-source servers implement the light-wallet protocol (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (original, Go) — longest track record; v0.7.0 (December 2026) adds NU8 / post-quantum transparent address support.
  - **Zaino** (`zainod`, Rust) — indexer built for the post-zcashd world; drop-in replacement for lightwalletd, now maintained by Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs) — high-performance indexer that powers the public [fastz.cash](https://fastz.cash) network; supports embedded or remote Zakura.
  - **zingod** (Zingo Labs) — production high-throughput indexer; public endpoint at `zec.global`.
  - **Zinder** (Zcash Foundation, alpha) — self-hosted indexer with a lightwalletd-compatible adapter and its own richer API.
  - **zero-indexer** (Shielded Labs) — specialized attested front-end that batches and shuffles pool-boundary (turnstile) transactions for extra privacy.
  - Others (experimental or early): zebrad’s native CompactTxStreamer, lightwalletd-rs.
* Your keys never leave your device, and the server cannot spend your funds or read the amounts and memos inside fully shielded transactions.
* What the server is well placed to learn is your IP address and the timing of your activity — shielded transactions protect what goes on the blockchain, not your connection to the server.
* Tor removes the IP identifier; it is available in wallets built on `zcash_client_backend`, and in ZODL it is a setting in Advanced Settings.
* ZODL for Android (3.20.0 and later) also hides your IP by default with a private connection over [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): a relay sees your IP but not your requests, and ZODL's gateway sees your requests but not your IP.
* You can change which server your wallet uses, or run your own. All of the servers above are open source and read from a full node (Zebra or Zakura).

## Core Explanation

Most people use Zcash through a light wallet, which does not download the whole blockchain. Instead, it talks to a server that has already done that work. This page explains what those servers are, what they can and cannot see about you, how to route your connection over Tor, and how to change the server your wallet uses.

Several pieces of software commonly serve light wallets today. **lightwalletd** is the original service, written in Go. **Zaino** is a newer indexer written in Rust, built as part of the zcashd deprecation work. **ztreamer** is a high-performance Rust indexer from Zcash Labs that powers the public fastz.cash network. **zingod** is a production indexer from Zingo Labs. **Zinder** is the Zcash Foundation’s self-hosted indexer (alpha). **zero-indexer** is a specialized privacy front-end from Shielded Labs for pool-boundary transactions. Experimental and early options also exist (zebrad native CompactTxStreamer, lightwalletd-rs).

### What a light wallet server does

A light wallet server sits between your wallet and the Zcash blockchain and gives it a bandwidth-efficient view of the chain. It does three things for you.

It serves compact blocks. Rather than whole blocks, it sends a compact form carrying only what a wallet needs to detect a payment to its shielded address, detect a spend of its notes, and update its witnesses.

It relays your transactions. When you send, your wallet hands the finished transaction to the server, which broadcasts it to the network.

It answers chain queries, such as the current height and the fee information your wallet needs.

Your wallet still does the private work locally. It holds your keys, trial-decrypts blocks to find your notes, and builds and signs transactions on your device.

### What the server can and cannot see

This is the part that is easy to get wrong. Your keys never leave your device, but that is not the same as the server learning nothing about you.

The reference here is the [Zcash wallet app threat model](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), which is worth reading in full if you care about this. It sets out several kinds of adversary. The one that matters for this page is an adversary who can watch traffic between your wallet and the internet, and between the server and the internet. Whoever runs the server is inherently in part of that position, because your wallet connects to them directly.

Start with what is protected. Against every adversary in the model, including one who has compromised the server, it "can't learn any of the user's cryptographic key material (spending keys, viewing keys, seed phrase, etc.)", cannot steal your funds, and cannot make you send funds you did not intend to send. The amounts and memos inside fully shielded transactions stay encrypted.

Then there is what is not protected. The threat model lists these as known weaknesses against a traffic-observing adversary:

| Weakness | How |
|:--|:--|
| Telling who you are | "The adversary knows the user's IP address, which could lead them to the user's real identity" |
| Telling roughly where you are | Looking your IP up "in a geolocation database to approximate their location" |
| Telling that and when you sent or received a shielded transaction | Sending "uses more bandwidth, which is visible even though the connection is encrypted". The model notes that the act of sending and receiving is visible to the server itself |
| Counting how many transactions you have made over time | Same bandwidth patterns, observed over a longer period |
| Spotting recurring payment patterns | Observing when activity happens |
| Working out whether an address is yours | An adversary who already knows an address "could send funds to that address and watch to see if there are bandwidth spikes" from your wallet fetching it |

The model also notes that the ordinary case assumes "a trust relationship between the user and the lightwalletd server operator".

So the honest summary is this. A light wallet server cannot spend your money, and it cannot read the amounts or memos in your shielded transactions. What it is well placed to learn is your IP address and the timing of your activity, and those two together can say a lot about a person. Shielded transactions protect what goes on the blockchain. They do not, on their own, hide your connection to the server.

## Visual / Analogy

Think of a public library that holds every newspaper ever printed. A full node is a reader who takes home the entire archive. A light wallet is a reader who asks the librarian for a daily digest instead — a thin sheet carrying just enough to spot whether anything concerns them.

The digest is sealed: the librarian assembles it without being able to read which items matter to you, and you open it at home with your own key. That is the compact block, and the opening is trial-decryption on your device.

But the librarian still sees which reader walked in, at what time, and how thick a bundle they carried out. That is the IP address and the timing — visible from the desk, no matter how well sealed the envelope is. Tor is the equivalent of sending an anonymous courier: the librarian still hands over the same bundle, but no longer knows whose house it goes to.

## Deep Dive

### Routing over Tor

Tor breaks the link between your IP address and your wallet traffic, which removes the strongest identifier in the table above.

Support exists in the Rust libraries that many Zcash wallets build on. zcash_client_backend includes a Tor module built on [Arti](https://tpo.pages.torproject.net/core/arti/), the Rust implementation of Tor, so a wallet can route sync, transaction broadcast, and price lookups through Tor without shipping a separate Tor client.

The Zaino developers make the same argument, citing the threat model directly: there is "a need to use anonymous transport protocols (such as Nym or Tor) to obfuscate clients' identities from Zcash's indexing servers".

In **ZODL**, Tor is a setting in Advanced Settings. The wallet's release notes point users to manual connection mode "plus enabling Tor in Advanced Settings" if they "prefer to reduce metadata exposure", and the app offers to turn Tor on before you restore a wallet, which is the moment a fresh IP would otherwise be tied to a whole wallet history.

Two caveats. Tor hides your IP from the server, but it does not change what the server learns from the requests you make. And onion routing adds latency, so syncing takes longer. Running your own server avoids the trust question differently, since then the operator is you.

### Private connection over OHTTP

Since 3.20.0 (November 2026), ZODL for Android connects to its servers through [Oblivious HTTP](/zcash-tech/oblivious-http) by default. The wallet seals each request for ZODL's OHTTP gateway and sends it through a relay run by an independent operator. The relay sees your IP address but not the request; the gateway and the lightwalletd behind it see the request but only the relay's address. This only protects you while the relay and gateway operators don't combine their records, and it covers ZODL's own servers, not a custom server you pick yourself.

### Current light-wallet servers

All of these implement (or aim to implement) the same gRPC service defined in the [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol) repository, or sit in front of one. A wallet that works with one generally works with the others; differences are in performance, features, maturity, privacy extras, and how they obtain chain data.

| Server | Status (Dec 2026) | Backend | Notes |
|:--|:--|:--|:--|
| **lightwalletd** | Production | JSON-RPC → Zebra / Zakura | Original Go implementation. v0.7.0 (December 2026) adds NU8 support (PQ transparent addresses, ZIP 248 v7 parsing). Default port `:9067`. |
| **Zaino** (`zainod`) | Production-capable | JSON-RPC or same-host Zebra state | Rust indexer started by the Zingo team, maintained by Umbriel Systems since November 2026. 0.12.0 (December 2026) adds NU8. TLS enforced by default. Drop-in lightwalletd replacement. |
| **ztreamer** | Production (fastz.cash) | Embedded or remote Zakura | High-performance Rust indexer from Zcash Labs. v0.2+ adds remote mode (sync from snapshot, peer, or remote Zakura) and P2P CompactTxStreamer. Powers the regional [fastz.cash](https://fastz.cash) network. |
| **zingod** | Production | Validators + local indexes | Zingo Labs indexer. High throughput, NU8 since 1.3.0. Public endpoint `zec.global`. Same protocol as lightwalletd. |
| **Zinder** | Early / alpha | Own index + adapter | Zcash Foundation self-hosted indexer. Speaks CompactTxStreamer via a compatibility adapter (and has its own richer WalletQuery API). Reads from Zebra or Zakura. Public TLS endpoints available. |
| **zero-indexer** | Specialized production | Shim in front of an existing light-wallet server | Shielded Labs attested front-end. Batches and shuffles pool-boundary (turnstile) transactions (Orchard and Sapling migrations) so the operator cannot easily link an IP to a revealed amount. Drop-in server address for wallets that support it. |
| **zebrad native** | Experimental | In-process | CompactTxStreamer inside Zebra itself (merged mid-2026). Plaintext only, no TLS. Suitable for loopback / development; not for public exposure. |
| **lightwalletd-rs** | Beta | zebrad JSON-RPC or co-located state | Rust rewrite. TLS by default. Unaudited; limited public hosting. |

**NU8 note (activated 17 December 2026 at block 3,685,000):** Servers and wallets need updates to handle post-quantum transparent addresses and the new transaction format. lightwalletd 0.7.0 is the reference upgrade; other servers are tracking it.

### Zaino, the Rust indexer

[Zaino](/zcash-tech/zaino) is an indexer written in Rust, started by the Zingo team and maintained by Umbriel Systems since November 2026, built to replace lightwalletd as part of the zcashd deprecation work. It serves light clients, full clients, and block explorers, reading chain data held by a Zebra or Zakura full validator.

It is under active development: the latest release is 0.12.0 (16 December 2026), which adds NU8 and lightwallet-protocol v0.7.0; 0.11 stops at the block before NU8. It aims to stay backward compatible with lightwalletd where possible, so wallets can point at it without being rewritten. TLS is enforced by default unless explicitly disabled.

Zaino has its own page with architecture diagrams, so this page only covers its role as a light wallet server.

In November 2026 Zaino's development split. Its lead developer now maintains Zaino at [Umbriel Systems](https://github.com/umbriel-sys/zaino), and Zingo Labs released [Zingod](/zcash-tech/zingod) as its own replacement for Zaino 0.10. Zingod serves the same lightwalletd-compatible gRPC service and can fail over between several Zebra or Zakura validators.

### ztreamer and fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) is a high-performance Zcash indexer and light-wallet server written in Rust by Zcash Labs. It is designed for low latency and high throughput, and it powers the public [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) indexer network (announced 19 November 2026).

fastz.cash runs regional edge servers (currently Frankfurt, London, Virginia, Oregon, São Paulo, Singapore, and Osaka). Each region has its own full node and local ztreamer index. TLS terminates at the node. Measured median time to first response for a GetLatestBlock call was approximately 35 ms worldwide. Block-range sync is reported up to ~3× faster than recent lightwalletd, with a small index footprint (~18 GB) that makes additional edge locations practical.

Status and closest endpoint: [status.fastz.cash](https://status.fastz.cash).

**Privacy note:** fastz.cash also runs Valar Group’s wallet-pir service. Vizor users can use it today for private sync queries that reduce the metadata the server learns about which notes or ranges are being requested. This is an additional privacy layer on top of the usual light-wallet threat model described above; it does not replace Tor or the choice of operator.

ztreamer is open source and can be run independently (embedded Zakura node or remote mode — sync from a snapshot, another ztreamer peer, or a remote Zakura node). Like lightwalletd and Zaino, it serves the light-wallet protocol over gRPC. It is under active development and is positioned both as production infrastructure and as a proving ground for future light-wallet protocol improvements. v0.2+ added remote mode and P2P CompactTxStreamer support.

### zingod

[Zingod](/zcash-tech/zingod) is a production indexer from Zingo Labs. It follows one or more trusted validators (Zebra or Zakura), builds its own indexes, and serves the standard CompactTxStreamer gRPC service. It is high-throughput and supports NU8 since 1.3.0 (16 December 2026). The public endpoint is `zec.global` (status at [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) is a self-hosted Zcash indexer written in Rust and published by the Zcash Foundation. It reads the chain once from a Zebra or Zakura full node, stores a consistent view of it (pinned to an “epoch”), and serves that view to multiple wallets, applications, and explorers at the same time.

Two ways to connect:

- A lightwalletd-compatible adapter that speaks `CompactTxStreamer`, so existing light wallets can point at it without code changes.
- Zinder’s own richer `WalletQuery` gRPC API for clients that want more capabilities.

It is currently in alpha. The native API, storage layout, and deployment topology are still evolving. The Foundation runs public TLS endpoints for both the adapter and the native API. Keys and shielded scanning stay in the wallet.

See the dedicated [Zinder page](/zcash-tech/zinder) for architecture, requirements (archive node, specific Zebra/Zakura versions), and setup.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) is a specialized attested front-end built by [Shielded Labs](https://shieldedlabs.net). It is not a general-purpose light-wallet server replacement. It sits in front of an existing light-wallet server and is designed for the specific privacy problem of pool-boundary (“turnstile”) transactions.

When a shielded note crosses a pool boundary (for example, migrating out of Orchard or Sapling), the amount becomes visible on-chain by design so the turnstile can be verified. The operator of a normal light-wallet server can therefore link the IP address that sent the transaction to that revealed amount. zero-indexer reduces that link:

- A small **shim** (running in an attested enclave) sits in front of a normal light-wallet server.
- The shim hands pool-boundary transactions to a **hub**.
- Every ~60 blocks (~25 minutes) the hub verifies and publishes the batch, shuffled.
- Transaction lookups also go through the hub so the operator cannot easily watch a wallet fetch the transaction it just sent.

A zero-indexer shim implements the same light-wallet protocol (ZIP-307), so for wallets that support it the change is just a different server address. Public examples include `zero.zec.rocks:443` and `shield.fastz.cash:443`. Attestation status is published on [ZecBlock](https://zecblock.com/network/attestations).

It is most relevant if you are migrating funds across pools and want extra protection against the operator linking your IP to the revealed amount. For ordinary shielded sync and send it is optional.

### Running your own

The strongest option is to be your own operator, which removes the trust question entirely. The main open-source servers are:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/umbriel-sys/zaino) (Rust, Umbriel Systems)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [Zingod](/zcash-tech/zingod) (Rust, Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alpha)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, specialized front-end)

They read from a full validator, so you will also want [Zebra](/zcash-tech/zebra-full-node) or Zakura. Typical stacks:

- Zebra or Zakura + lightwalletd
- Zebra or Zakura + Zaino
- Zakura (embedded or remote) + ztreamer
- Zebra or Zakura + zingod
- Zebra or Zakura + Zinder (with its lightwalletd adapter)
- Existing light-wallet server + zero-indexer shim (for turnstile privacy)

The zec.rocks servers are deployed with [Zcash Stack](/guides/zcash-stack), an open-source Helm chart and Docker Compose kit that runs Zebra and lightwalletd (or Zaino) together.

## Practical Implications

### Server list

The [hosh.zec.rocks](https://hosh.zec.rocks/zec) dashboard tracks public servers and their health, and is the place to check what is actually up. [status.zec.rocks](https://status.zec.rocks/) shows service status. For the fastz.cash network see [status.fastz.cash](https://status.fastz.cash). For zingod see [status.zec.global](https://status.zec.global).

Servers listed on public dashboards at the time of writing:

| Server | Notes |
|:--|:--|
| zec.rocks:443 | Regional endpoints are listed alongside it at na.zec.rocks, eu.zec.rocks, ap.zec.rocks and sa.zec.rocks |
| zec-node.cakewallet.com:443 | On Cake Wallet's domain |
| zec.0xrpc.io:443 | Run by 0xRPC, which offers free public endpoints for a number of chains and asks for donations to cover capacity |
| zaino.unsafe.zec.rocks:443 | A Zaino instance. Note the hostname, treat it as experimental |
| testnet.zec.rocks:443 | Testnet, with a Zaino testnet instance listed at zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Public ztreamer network by Zcash Labs. Check status.fastz.cash for regional endpoints and health. |
| zec.global | zingod public endpoint by Zingo Labs. Check status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Sync as usual; Orchard/Sapling turnstile transactions go to a shared hub that publishes them batched and shuffled. Attestation status on [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Zcash Labs’ zero-indexer server, same design as zero.zec.rocks. |

Check the dashboards rather than trusting this list. Operators come and go, and a page like this ages.

### Changing the server in your wallet

Worth doing if you want to pick an operator you trust, spread activity across operators, or point at your own.

The menu paths below were correct when this page was updated, but wallet interfaces move, so treat them as a hint rather than an exact route. Look for Advanced Settings or a server option.

#### ZODL

Formerly Zashi. The cog in the top right corner, then Advanced Settings. Tor lives in the same screen. ZODL also offers a Switch server shortcut when a sync failure is caused by the server being out of date.

On Android since 3.20.0, the server screen has three connection modes: **Private** (ZODL's servers over OHTTP, the default), **Public** (the fastest public server, switched automatically) and **Manual** (a server you choose, including a custom one). A custom server set before the update stays as it was.

#### Zkool

The successor to Ywallet, from the same developer (Ywallet itself is no longer maintained and can't follow the network after Ironwood). The gear icon (Open Settings) at the top of the accounts screen, then the Light Node Server field. The list button next to it picks from known servers, and the Direct / Tor / Nym / Proxy switch under it sets how the wallet connects.

#### Zingo

The hamburger menu in the top left corner, then Settings, then scroll down.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

The hamburger menu in the top left corner, then Settings, then Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Those screenshots were taken in March 2025, and the apps have shipped releases since, so buttons may have moved.

## Common Mistakes

**Thinking the server can read your transactions**. It cannot. Your keys stay on your device, and the amounts and memos inside fully shielded transactions stay encrypted — even against an adversary who has compromised the server.

**Reading "shielded" as "anonymous connection"**. Shielded transactions protect what goes on the blockchain. Your IP address and the timing of your activity are a separate layer, and that layer is exactly what the server sees.

**Assuming Tor removes every trace**. Tor hides your IP from the server, but it does not change what the server learns from the requests you make, and it adds latency to syncing.

**Trusting a server list on a wiki page**. Operators come and go. Check [hosh.zec.rocks](https://hosh.zec.rocks/zec) and [status.fastz.cash](https://status.fastz.cash) for what is actually running before you point your wallet at anything.

## Summary

Light wallets give you the shielded pool without the disk space, which is a good trade. Just be clear about what you are trading. The server cannot take your funds or read your shielded amounts, but it is well placed to see your IP address and when you transact. Route over Tor, choose your operator deliberately, or run your own.

## Related Pages

- [Who Can See Your Zcash Payment](/start-here/who-can-see-your-zcash-payment) — the beginner-level view of the same question.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — how ZODL's private connection hides your IP address from its servers, and how it compares with Tor.
- [What a Block Explorer Can See](/zcash-tech/what-a-block-explorer-can-see) — what is visible on-chain, as opposed to at the server.
- [Zaino](/zcash-tech/zaino) — architecture diagrams and the wider role of the Rust indexer.
- [Zingod](/zcash-tech/zingod) — Zingo Labs' own indexer (its replacement for Zaino 0.10), with several-validator failover and index snapshots.
- [Zinder](/zcash-tech/zinder) — the Zcash Foundation's alpha indexer, which serves light wallets through a lightwalletd-compatible adapter.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — the validator a light wallet server reads from.
- [Zakura Node](/zcash-tech/zakura-node) — alternative full node (forked from Zebra, with pruning and snapshots).
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — how the compact blocks a server sends are processed by your wallet.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — high-performance Rust indexer used by the fastz.cash network.
- [zingod](https://zingolabs.org/zingod/) — Zingo Labs production indexer.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — Shielded Labs attested front-end for private pool-boundary migrations.

**Last updated:** December 2026
