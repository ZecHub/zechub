# zero-indexer

`zero-indexer` is an attested front end for Zcash light-wallet indexers, built by Shielded Labs. A small router called the **shim** runs in front of an existing lightwalletd or Zaino server, inside an attested enclave. It takes privacy-sensitive transactions, such as Orchard-to-Ironwood migrations, off the normal path and hands them to a **hub**, which publishes them in batches. The operator's own indexer never receives those transactions on the wallet's connection.

> **Early software.** Version 0.1.0 came out on November 20, 2026, and the current release is [0.3.0](https://github.com/ShieldedLabs/zero-indexer/releases/tag/v0.3.0) (December 15, 2026), with NU8 support. Its README says that today each batch holds **one** transaction, so against the operator, the cloud host and the wallet's ISP the anonymity set is one. Several parts are still to be built (see [Status](#status)). Read what it does *not* protect before you rely on it.

## TL;DR

* A light wallet's server sees the wallet's **IP address** and the **time** of every request. A transaction that moves funds between pools shows its **amount** on chain. Put together, a server operator can tie an IP address to an amount.
* `zero-indexer` puts a shim in front of the indexer. The shim diverts Orchard-touching transactions, Sapling transactions (since 0.2.0) and transparent-only spends to a hub, which publishes them every 60 blocks (about 25 minutes), shuffled.
* Wallets need **no changes**: they keep speaking the normal light-wallet protocol ([ZIP 307](https://zips.z.cash/zip-0307)). Wallet developers should follow [ZIP 318](https://zips.z.cash/zip-0318) for anchors and expiry heights.
* The shim and hub run in **AWS Nitro Enclaves** through Caution, with reproducible builds that anyone can check against the live attestation. The shim-to-hub hop can go over the [Nym](/privacy-tools/nym-zcash-anonymity) mixnet.
* It does not hide normal sync traffic, and at a batch size of one it does not yet give batching anonymity.

## Why it exists

A light wallet reads the chain through an indexer (see [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Trial decryption happens on the wallet, so the indexer can't read the wallet's notes. But the indexer still sees the wallet's IP address, when each request was made, and which transparent addresses the wallet asks about.

Shielded cryptography can't hide a move between pools: the amount that leaves one pool and enters another is public. If the server operator logs "a transaction was sent from this IP at time T" and a transaction moving that amount appears on chain at time T, the two facts link. The chain is permanent, so the link can be made years later.

The [Ironwood](/zcash-tech/ironwood) migration makes this urgent. Since NU6.3 (July 28, 2026) Orchard no longer accepts new funds, so every Orchard holder has to move out, and a large number of amount-revealing transactions land close together. `zero-indexer` starts with these migrations because they can wait for a batch. In its documentation, a *migration* is any transaction with Orchard actions.

## How it works

| Part | Binary | What it does |
|:--|:--|:--|
| Shim | `zero-indexer-shim` | Runs in front of the operator's lightwalletd or Zaino, inside an attested enclave. The wallet's TLS session ends inside the enclave. It decides where each `SendTransaction` goes and forwards everything else to the indexer unchanged. |
| Hub | `zero-indexer-hub` | Runs in its own enclave. Queues diverted transactions from every shim and publishes them in shuffled batches. Answers `GetTransaction` lookups for them. |

**What gets diverted.** The shim looks only at which pools a transaction touches, never at amounts or destinations:

```text
divert(tx) := is_orchard_touching(tx) || is_divertible_sapling(tx) || is_divertible_transparent(tx)
```

Sapling was added in 0.2.0 because a Sapling spend, like an Orchard one, comes from a legacy pool and identifies the sender. A Sapling transaction too large for its hub lane, or a transparent-only spend too large for the hub frame, passes through to the indexer. Since 0.3.0 the shim and hub parse NU8 (version 7) transactions, a post-quantum transparent input (ZIP 273) counts as a transparent input, and from NU8 the hub refuses a transaction that pays into the Sapling pool (ZIP 219).

With a hub configured, migrations, transparent-only spends and `GetTransaction` lookups skip the operator's indexer (since 0.3.0 the shim refuses a `SendTransaction` it can't parse instead of diverting it), as long as someone else runs the hub's indexers. All other requests pass through as before.

**Batching.** The hub flushes every 60 blocks (about 25 minutes at NU7's block time), by block height, and also at shutdown. It deliberately has no "flush when the queue has N transactions" trigger, because an attacker could flood the queue to isolate one target. It only accepts a migration that will still be valid after the next flush, and it caps each lane's share so that each batch fits in one block.

**Transport.** The shim reaches the hub over clearnet or over the public Nym mixnet. Over Nym, transactions from different shims leave the mixnet as one stream, so the hub can't tell which shim sent each one. It can still group one shim's sends for as long as that shim keeps its Nym identity, which by default is the shim's whole uptime.

## What it protects, and what it doesn't

The project's README and [threat model](https://github.com/ShieldedLabs/zero-indexer/blob/main/THREAT-MODEL.md) list both sides. In short:

**Protected (with a hub configured)**
- The peer-to-peer network sees the hub's node as the origin of a diverted transaction, not the indexer the wallet used.
- Diverted transactions and lookups for them skip the operator's indexer.
- The wallet's TLS key stays inside the enclave, so the cloud host only carries ciphertext. Since 0.2.0 the shim and hub speak TLS 1.3 only, with hybrid post-quantum key exchange (X25519MLKEM768) first, so wallets and indexers that only support TLS 1.2 can't connect.

**Still exposed**
- At a batch size of one, the cloud host and the wallet's ISP can link a wallet's IP address to its transaction, and the operator can link the wallet itself to it.
- The shim forwards transparent-address queries, so the operator learns the wallet's transparent addresses, and from them can recover a diverted transaction's txid and value.
- Wallets only check public certificate authorities. The operator controls the DNS name, so it could obtain a second valid certificate and read traffic from a position on the wallet's path. Such a certificate would show up in Certificate Transparency logs.
- On a clearnet hub hop, anyone on that path with a certificate for the hub's name can read diverted transactions.
- Upload size and timing are visible to the cloud host and the ISP, flushes are visible on chain, and anyone can ask a hub whether a txid is in its queue.
- AWS and Caution are trusted with the hardware and platform.

## Status

As of the 0.3.0 release (December 15, 2026):

| Deployed | Still to be built |
|:--|:--|
| Classification and diversion | A shim-side check of the hub's attestation |
| The hub's queue and flush, and `GetTransaction` at the hub | Encryption to the hub's key on the clearnet hop |
| Attested Nitro enclaves with TLS inside (since August 1, 2026; first third-party operator August 10) | The keymaker quorum and consortium governance |
| Nym transport on the public mixnet (since August 14, 2026) | Confirmation tracking, and holding a migration across requests |
| Replication across hubs (partly built) | |

On August 11, 2026 a real Orchard-to-Ironwood migration went through the whole stack on mainnet over the clearnet hop, and the operator's indexer never saw it on the wallet's connection. Batching anonymity and a production migration over Nym have not been observed yet.

The long-term goal is a private indexer for all wallet traffic, over Nym and inside an attested enclave, with [Private Information Retrieval](/zcash-tech/private-information-retrieval) after that.

## For wallet users

Nothing changes in your wallet. Whether you benefit depends on whether the server you use runs a zero-indexer shim with hub diversion on. Until batches hold more than one transaction, the strongest privacy step is still the one you control: route your wallet through Tor or Nym where your wallet supports it.

## For wallet developers

- Pick anchors and expiry heights that line up within a migration epoch, as [ZIP 318](https://zips.z.cash/zip-0318) describes. A transaction using the newest anchor is dated by it, which makes it easy to pick out of a batch.
- Stamp an expiry of **120 blocks or more**, the NU7 default expiry from ZIP 218 that the hub's schedule follows since 0.1.1.
- The hub may hold a diverted transaction for up to about 25 minutes.
- Over Nym, the shim reports success before the hub confirms it has the transaction, so a migration can fail silently. If a migration doesn't confirm, send it again: the hub drops duplicates and answers `rejected` for a transaction that's already mined. Otherwise the notes stay locked until the transaction expires.

## For indexer operators

The shim goes behind your existing public URL, in front of your existing lightwalletd or Zaino, which stays as it is. You need a Caution account (access code required), an empty public git repository for the app source that auditors rebuild, your indexer reachable at a literal `IPv4:port` over TLS, and a DNS name you control. Shielded Labs gives you the hub's address. The full steps are in the [operator runbook](https://github.com/ShieldedLabs/zero-indexer/blob/main/shim/deploy/caution/OPERATORS.md).

The shim only diverts when a hub is set (`--hub` for clearnet or `--hub-nym` for Nym). Without one it forwards every send to your indexer. Upgrade your shim after the Shielded Labs hub runs the same release, and run Zebra 8.0.0 or later on the indexer behind the shim: Zebra 7 stopped at block 3,684,728, shortly before NU8 at block 3,685,000 (0.3.0 upgrade notes). The project advises against bring-your-own-cloud mode, because then the operator also runs the parent host.

## For auditors

Anyone can check a live endpoint while treating its operator as untrusted, using the project's [five audit steps](https://github.com/ShieldedLabs/zero-indexer/blob/main/AUDITING.md): reproduce the binary, verify the enclave attestation (all three PCRs), re-assemble the app and diff it, check each published parameter (diversion on, and the hub's indexers run by a different operator than the shim's), and resolve the domain.

The repository also has a Quint model of the protocol checked in CI, `cargo vet` on each pull request, and a [review status](https://github.com/ShieldedLabs/zero-indexer/blob/main/REVIEW_STATUS.md) page for a security review by Taylor Hornby (42 high and medium findings, 33 fixed or mitigated as of the 0.3.0 README).

## Compared with ZODL's private servers

ZODL's wallet takes a different route to the same problem: it sends **every** request (sync, queries and sends) through an Oblivious HTTP relay run by Fastly to a ZODL gateway ([zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp)). The zero-indexer team's own [comparison](https://github.com/ShieldedLabs/zero-indexer/blob/main/PWS-COMPARISON.md) sums it up:

| | `zero-indexer` shim | ZODL private servers |
|:--|:--|:--|
| Requests covered | Diverted sends and `GetTransaction` | All requests |
| Trust anchor | Attestation and reproducible builds | Fastly and ZODL not colluding |
| Wallet support | Any wallet, no changes | ZODL wallet only |
| Broadcast | Hub batches and publishes | Sent from ZODL's backend, no batching |

## Related pages

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)
- [Zaino Indexer](/zcash-tech/zaino)
- [Ironwood](/zcash-tech/ironwood)
- [Nym Mixnet Anonymity for Zcash](/privacy-tools/nym-zcash-anonymity)
- [Private Information Retrieval](/zcash-tech/private-information-retrieval)
- [Shielded Labs](/zcash-organizations/shielded-labs)

## Sources

- [ShieldedLabs/zero-indexer](https://github.com/ShieldedLabs/zero-indexer): README, CHANGELOG, AUDITING.md, PWS-COMPARISON.md (main branch, December 3, 2026; README and CHANGELOG rechecked at v0.3.0 on December 26, 2026)
- [Release v0.1.0](https://github.com/ShieldedLabs/zero-indexer/releases/tag/v0.1.0) (November 20, 2026) and [release v0.3.0](https://github.com/ShieldedLabs/zero-indexer/releases/tag/v0.3.0) (December 15, 2026)
- [ZIP 307: Light Client Protocol](https://zips.z.cash/zip-0307) and [ZIP 318: Orchard to Ironwood Migration](https://zips.z.cash/zip-0318)
