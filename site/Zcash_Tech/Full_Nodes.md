<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Full Nodes

## TL;DR

- A full node keeps a complete copy of the Zcash blockchain and checks every new block and transaction against the consensus rules.
- Zebra (`zebrad`) is the node to install today. Zakura is a second implementation, forked from Zebra.
- zcashd is retired. Its End-of-Support halt was reached on 18 July 2026 at block height 3417100, and those nodes no longer start.
- The node and the wallet are now separate programs. [Zallet](https://github.com/zcash/zallet) runs against a node and holds the keys.
- Running your own node gives you independent verification and removes the need to trust someone else's server.


## Version and network upgrades

Always install the **newest release** from the project’s GitHub releases page. Zebra and Zakura releases stop running on Mainnet at a built-in end-of-support block height (often only a few weeks after release), so a version number copied from a guide goes out of date.

- [Zebra releases](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura releases](https://github.com/zakura-core/zakura/releases)

> **NU8 upgrade**  
> NU8 activates on Mainnet at block **3,685,000** (around 03:22 UTC on 17 December 2026).  
> - Zebra 8.0.0 and later support it. Mainnet nodes must run a version that supports NU8 to follow the consensus chain after that height.  
> - Zakura 1.10.0 and later support it.  
>  
> NU8 adds V7 transactions and post-quantum transparent payments (Bonsai signatures). Funds already in Sapling can still be moved out, but no new value can enter the Sapling pool.  
>  
> **Database (Zebra):** Zebra 8.0.0 moves the state database from format v29 to v30 on first start (no resync required). The move is one-way — earlier releases cannot read v30. Back up `state/v29` (outside the cache directory) before upgrading. Upgrading directly from Zebra 6.x requires a full resync.  
>  
> Check the releases pages above for the current version and any later end-of-support cutoffs.

## Core Explanation

A full node is software that runs a full copy of a cryptocurrency's blockchain, giving you access to the protocol's features.

It holds a complete record of every transaction that has occurred since genesis and is therefore able to verify the validity of new transactions and blocks that are added to the blockchain.

## Node Implementations

### Zebra

Zebra is an independent, production-ready full node implementation of the Zcash protocol, created by the Zcash Foundation and written in Rust. As zcashd is retired, Zebra (`zebrad`) is the recommended full node for new deployments.

Zebra validates blocks and transactions, participates in the peer-to-peer network, and exposes an RPC interface for applications. The wallet is a separate component: [Zallet](https://github.com/zcash/zallet) runs against a Zebra node and handles keys and balances. This replaces zcashd, which bundled the node and the wallet in a single process.

To serve shielded light wallets, the node runs alongside an indexer, either the established [lightwalletd](https://github.com/zcash/lightwalletd) or the newer [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[The Zebra Book](https://zebra.zfnd.org)  
[Zebra Full Node](/zcash-tech/zebra-full-node) — install steps, configuration, and hardware requirements

### Zakura

Zakura is a second consensus-compatible full node, forked from Zebra and developed by Valar Group together with Project Tachyon. It follows the same protocol rules and adds faster synchronization, block pruning, and a zcashd RPC compatibility layer. See [Zakura Node](/zcash-tech/zakura-node).

### zcashd (retired)

> **Note:** zcashd has been retired. The Electric Coin Company [announced the deprecation](https://z.cash/support/zcashd-deprecation/), and the automatic End-of-Support halt was reached on 18 July 2026 at block height 3417100. Every unmodified zcashd 6.20.0 node shut down at that height and refuses to restart. The software does not support NU6.3. Use Zebra. If you hold a zcashd `wallet.dat`, follow the [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd was the original full node implementation for Zcash, developed and maintained by the Electric Coin Company. It is no longer usable on mainnet.

[The zcashd book](https://zcash.github.io/zcash/) (historical)  
[RPC documentation](https://zcash.github.io/rpc/) (historical)

## Practical Implications

### The Network

By running a full node, you help strengthen the Zcash network by supporting its decentralization. This helps prevent adversarial control and keeps the network resilient to some forms of disruption.

DNS seeders expose a list of other reliable nodes. The Zcash Foundation's seeders run [Zeeder](https://github.com/ZcashFoundation/zeeder), a DNS seeder written in Rust that replaced its CoreDNS-based dnsseeder. Its images are published as `zfnd/zeeder`; the older `zfnd/dnsseeder` name is being retired.

### Network Stats

Example platforms that give access to Zcash network data:

- [ZecHub Dashboard](https://zechub.wiki/dashboard)
- [ZecHub Chain Stats](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics network data](https://docs.coinmetrics.io/network-data/network-data-overview)

You can also contribute by running tests, proposing improvements, or providing metrics.

### Mining

Miners require a full node to access mining-related RPCs such as `getblocktemplate` and `getmininginfo`.

Read [The Mining Guide](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) or join the [Zcash Miners](https://forum.zcashcommunity.com/c/mining/13) forum section.

### Privacy

Running a full node lets you independently verify all transactions and blocks on the Zcash network and avoids some privacy risks associated with third-party services.

You can also connect to the network via [Tor](https://zcash.github.io/zcash/user/tor.html), which allows other users to reach your node at its `.onion` address.

## Common Mistakes

- Building zcashd from old instructions and expecting a working node. Those binaries halt at the deprecation height.
- Running a node and assuming your mobile wallet now uses it. A light wallet keeps talking to whatever server it is configured with until you point it at your own. See [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).
- Running only `zebrad` and expecting light wallets to connect. The node needs an indexer next to it, either lightwalletd or [Zaino](/zcash-tech/zaino).
- Looking for wallet RPCs on the node. Keys and balances moved to Zallet.

## Related Guides

**Setup & variants**
- [Zebra Full Node](/zcash-tech/zebra-full-node) — install, configure, and run the recommended node
- [Run a Full Node on a Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Hardened Zebra Full Node](/guides/hardened-zebrad) — systemd sandboxing
- [Z3 Stack](/zcash-tech/z3-stack) — packaged Zebra + Zallet (+ optional Zaino)
- [Running Zcash Services on NixOS](/guides/zcash-nixos)
- [Zakura Node](/zcash-tech/zakura-node)

**Migration & operations**
- [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Practical Guide: Zcash Node RPC and Blockchain Indexing](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes / Docker Compose deployments

**Related components**
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing)
- [Zcash Mining Guide](/using-zcash/zcash-mining-guide)

## Further Learning

- [Support Documentation](https://zcash.readthedocs.io/en/latest/)
- [Discord Server](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
