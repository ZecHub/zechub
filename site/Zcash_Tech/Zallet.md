<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet is a full-node Zcash wallet written in Rust. It is the replacement for the wallet that used to be embedded in `zcashd`. After `zcashd` reached its End-of-Support halt on 18 July 2026 at block height 3417100, consensus and wallet duties were split: **Zebra** or **Zakura** validate the chain, and **Zallet** holds keys, scans notes, and exposes the wallet JSON-RPC.

Zallet is currently in **beta**. It has not been fully reviewed. Breaking changes may require deleting and recreating the wallet. Do not treat it as production custody for large amounts of ZEC without reading the security warnings in [The Zallet Book](https://zcash.github.io/zallet/).

---

## TL;DR

- Zallet is a **full-node RPC wallet**, not a mobile light wallet and not a consensus node.
- It replaces the wallet half of `zcashd`. The node half is [Zebra](Zebra_Full_Node.md) or [Zakura](Zakura_Node.md); Zallet itself works only with Zebra.
- Written in **Rust**, dual-licensed MIT / Apache-2.0, maintained in [zcash/zallet](https://github.com/zcash/zallet).
- Latest published release: **v0.1.0-beta.6** (30 December 2026). It follows [NU7](NU7.md) and [NU8](NU8.md), and needs `zebrad` **8.0.0 or later**.
- Reads chain data through one backend, **zebra**: `ReadStateService` against the state directory of a `zebrad` on the same host, plus Zebra's JSON-RPC. The Zaino backend was removed in v0.1.0-beta.4.
- Exposes a **zcashd-compatible JSON-RPC** subset. Some methods changed; some were omitted on purpose.
- Key material is always encrypted with **age**. Transaction history, addresses, and viewing keys sit in the clear in `wallet.db`.
- Ships two binaries in one signed archive: `zallet` (launcher) and `zallet-zebra`. **Linux only** for syncing a wallet: no chain backend runs on macOS or Windows yet.
- `zallet backup` (new in beta.4) takes a consistent snapshot of a running or stopped wallet.
- Official docs: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Why Zallet exists

`zcashd` bundled a Bitcoin Core–derived consensus node and a wallet in one process. That design is gone.

| Role | Old stack | Current stack |
|------|-----------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) or Zakura |
| Wallet / keys / balances | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-client indexer | `lightwalletd` | Zaino or `lightwalletd` |

Splitting the wallet out of the node means:

- The node can be upgraded or replaced without moving keys. Zallet v0.1.0-beta.6 itself works only with `zebrad`: it can't read the state database of current Zakura releases.
- Wallet scanning and spend authority live in a process that can be locked down separately.
- RPC semantics can evolve toward ZIP 32 accounts, Unified Addresses, and PCZTs instead of staying frozen on `zcashd` quirks.

Zallet is the wallet intended for operators who previously ran `zcashd` as a hot wallet, an exchange backend, a faucet, or a mining payout wallet.

---

## Status

Zallet is in **beta**.

What that means in practice:

- Breaking changes can land in any beta. You may have to delete the data directory and start again.
- Not every `zcashd` wallet RPC has been ported.
- Semantics of some ported methods differ from `zcashd`. Integrations must read the [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- The crates are under development and have not been fully reviewed.
- Zallet is **not** a Rust library. There are no guarantees if you depend on it as one.

Feedback goes to [GitHub issues](https://github.com/zcash/zallet/issues/new) or the `#wallet-dev` channel on the [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A later stable phase is planned once the intended RPC surface exists. Callers will then be expected to migrate onto Zallet’s methods, including the documented semantic differences.

---

## Architecture

Zallet is split across Cargo workspaces so each chain backend can track its own dependency graph. Since v0.1.0-beta.4 only the zebra backend ships.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

The launcher only reads `zallet.toml`; `zallet-zebra` opens `wallet.db`. Up to v0.1.0-beta.3 there was also a `zallet-zaino` backend. If your `zallet.toml` says `backend = "zaino"`, change it to `backend = "zebra"`. The wallet database needs no migration, and the old `zaino` folder in the data directory can be deleted.

The zebra backend reads `zebrad`'s state database directly, so `zebrad`'s state directory must be **on the same host**. Build `zebrad` with the `indexer` feature, which the release binaries leave out. Without it Zallet still starts and shows no error, but it can't look up which transaction spent a transparent output ([build command and known issues](https://zebra.zfnd.org/user/zallet.html)). In a Regtest test without it, a restored wallet still showed the right balance after a full scan; this was not tested on Mainnet. A Zallet in one container talking to a `zebrad` in another over the network has no supported setup until a network-only backend lands ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Typical deployment:

```
zebrad  (8.0.0 or later)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet is a **full-node wallet**: it expects a local validating node. It is not a light client. For light wallets and compact-block servers, see [Zaino](Zaino.md) and [Lightwallet Nodes](Lightwallet_Nodes.md).

The Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) compose stack runs Zebra + Zallet together, with optional standalone Zaino for external light clients. Its pinned images predate NU7 and Zallet beta.4: see [Z3 Stack](Z3_Stack.md) before using it.

---

## Accounts, addresses, and keys

Zallet is built around ZIP 32 accounts, not `zcashd`’s single implicit account.

- A wallet can hold **multiple BIP 39 mnemonics**. Each mnemonic is an independent spend root, identified by a **seed fingerprint** (`zip32seedfp1…`).
- **Accounts** are derived from a seed with a ZIP 32 account index. Inside one Zallet instance they also have a local **UUID**. The portable identity of an account is `(seedfp, account index)`.
- Addresses are **ZIP 316 Unified Addresses**, produced with `z_getaddressforaccount`. One account can have many diversified addresses; shielded receivers are not linkable on-chain.
- An imported Sapling spending key (`z_importkey`) becomes its own UUID account. `z_importaddress` adds a transparent public key or redeem script, watch-only, to an existing account you name. No mnemonic covers either.
- `z_exportviewingkey` returns a unified full viewing key for a unified address. For a Sapling address of an account derived from a mnemonic, it returns a Sapling extended full viewing key (`zxviews…`); for an imported Sapling key, or an old `z_getnewaddress` address migrated from `zcashd`, that export fails. Set its second parameter to `true` to get the account's unified incoming viewing key instead, which works for both and covers every pool of the account.
- `z_importviewingkey` takes less: in v0.1.0-beta.6 it accepts only Sapling extended full viewing keys (`zxviews…` on Mainnet). A unified key, including one Zallet exported itself, fails with an error that starts "Invalid viewing key:". Support for unified full viewing keys is proposed in [zallet#1012](https://github.com/zcash/zallet/pull/1012), which is not merged yet.

`getnewaddress` is not implemented. Use `z_getnewaccount` and `z_getaddressforaccount`.

`keystore.require_backup` (the migrated form of `zcashd`’s `walletrequirebackup`) is on by default on Mainnet and Testnet. Until you confirm the backup of a mnemonic that Zallet generated or migrated from `zcashd`, Zallet won't derive new accounts or addresses from it. A mnemonic you add with `import-mnemonic` needs no confirmation.

---

## Encryption and backups

Key material is **always** encrypted. There is no unencrypted mode and no `encryptwallet` RPC — that `zcashd` method was never fully supported.

- Setup creates an **age** identity, default path `{datadir}/encryption-identity.txt`.
- Mnemonics and imported spending keys are stored as age ciphertexts in `wallet.db`.
- The rest of the database is **not** encrypted. History, addresses, and viewing keys are readable if someone gets the file.
- The identity can be passphrase-wrapped (`generate-encryption-identity -p`). Unlock with the `walletpassphrase` RPC; lock with `walletlock`.
- Without the identity file or its passphrase, the mnemonics and spending keys in any copy of `wallet.db` can't be decrypted. You can then restore only accounts whose mnemonic you wrote down, and imported keys you also kept elsewhere. Back up the identity, every mnemonic, and (separately, encrypted) any `wallet.db` copy you keep.

Copying `wallet.db` by hand while Zallet is running is not a safe backup: SQLite can tear. Since v0.1.0-beta.4, use the [`backup` command](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

It writes a transaction-consistent, integrity-checked snapshot of a running or stopped wallet. Given a directory it names the file `zallet-wallet-backup-<UTC time>.db`, and it never overwrites an existing file. It gives up loudly after ten minutes if constant wallet writes (for example during initial sync) keep restarting the copy: retry later or stop the wallet first. The backup does **not** include the age identity file. Back that up once and store it apart from database backups, because anyone holding both can decrypt the keys.

---

## JSON-RPC

Zallet implements a subset of the `zcashd` wallet RPCs over HTTP with Basic auth. Bind to loopback. Remote use should go through an encrypted tunnel. `rpc.allow_insecure_remote_bind` exists and is unsafe.

Notable differences from `zcashd`:

- Balance fields on `getwalletinfo` are placeholders that always read zero, whatever the wallet holds. Use `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Fees follow **ZIP 317**. There is no `settxfee`.
- Spend construction is moving onto **PCZTs** (Partially Created Zcash Transactions, ZIP 374). PCZT RPCs landed in the beta series.
- A global **sync lock** blocks the balance RPCs and most spend RPCs while the wallet is catching up or recovering from a reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Intentionally omitted methods include `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, and `encryptwallet`. Replacements are listed in the [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Getting started

Official install paths (Debian packages, Docker, release binaries) are in the [installation guide](https://zcash.github.io/zallet/guide/installation/index.html). Release archives are named `zallet-v<version>-linux-<amd64|arm64>.tar.gz` and contain `zallet` and `zallet-zebra`. Docker images are published as `zodlinc/zallet`.

Minimal new-wallet flow:

```bash
# data directory; default is $HOME/.zallet
mkdir -p /path/to/zallet/datadir
zallet -d /path/to/zallet/datadir example-config \
  -o /path/to/zallet/datadir/zallet.toml \
  --this-is-beta-code-and-you-will-need-to-recreate-the-example-later
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
# export the phrase, decrypt it with the separate `age` tool, and write the words down
zallet -d /path/to/zallet/datadir export-mnemonic --armor > mnemonic.age
age -d -i /path/to/zallet/datadir/encryption-identity.txt mnemonic.age
# asks for three of the words you wrote down
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Point `[indexer]` at the local `zebrad` JSON-RPC endpoint with `validator_address`. It is required and does not default to localhost. The zebra backend also needs `[indexer.read_state_service]` and a `zebrad` 8.0.0 or later, built with the `indexer` feature, whose state directory is on the same host, so Zallet can read chain state directly. In the `[rpc]` section of `zebrad.toml`, set `listen_addr` (the address `validator_address` points to) and `indexer_listen_addr`; both are off by default. In `[indexer.read_state_service]`, set `grpc_address` to the same address as `indexer_listen_addr`, and `zebra_state_path` to `zebrad`'s cache directory. Cookie login is on by default in `zebrad`, so set `validator_cookie_path` to its cookie file. `indexer.db_path` only configured the removed Zaino backend: it is now ignored with a warning.

Reproducible images can be built with [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make).

---

## Migrating from zcashd

Keep `wallet.dat` for good, even after your balances look right.

> **Sapling funds can be missing from your balance.** In v0.1.0-beta.5, funds on Sapling addresses made with `z_getnewaddress`, or imported with `z_importkey` or `z_importviewingkey`, show in no balance after the migration, and the migration doesn't report it ([zallet#838](https://github.com/zcash/zallet/issues/838)). Beta.5 can't spend those funds either. Both are fixed in v0.1.0-beta.6. A wallet migrated with v0.1.0-beta.6 shows the balances, and `z_sendmany` can send the funds of addresses from `z_getnewaddress` and `z_importkey` ([zallet#1071](https://github.com/zcash/zallet/pull/1071)). Upgrading Zallet doesn't repair a wallet that beta.5 or earlier migrated. Install v0.1.0-beta.6 or later, then migrate again from the original `wallet.dat` into a new data directory, and keep the old one: accounts you made in Zallet since then are not in `wallet.dat`, so the new wallet doesn't show their funds. To move them, stop the new wallet, start the old one and send them to an address of the new wallet ([zallet#1080](https://github.com/zcash/zallet/issues/1080)). Addresses from `z_importviewingkey` stay view-only. As of 30 December 2026, a pause of all Sapling transactions from 12 January 2027 is [proposed](https://forum.zcashcommunity.com/t/60414), not decided. Don't leave your Sapling funds until then: send them with `z_sendmany` to an Ironwood address of your own, one old address at a time ([steps](https://zcash.github.io/zallet/zcashd/index.html#moving-the-funds-of-old-sapling-addresses)). There is also a way without Zallet: [Argos](/using-zcash/recovering-funds) 2.1.0 can sweep the Sapling spending keys in a `wallet.dat`, or a single one, to a Unified Address. In a test on 30 December 2026, on a private network with NU8 active, its command-line version moved the funds of `z_getnewaddress` and `z_importkey` addresses. It does not move transparent ZEC from a file that also has Sapling keys: [Recovering Funds](/using-zcash/recovering-funds) says how to move that. The desktop app and Mainnet were not tested. Argos leaves out addresses from `z_importviewingkey` without naming them, so compare its list with your own addresses, and keep your `wallet.dat`. See [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling).

Let `zebrad` sync to the chain tip first and keep it running. While Zallet is in beta, both migration commands refuse to run without the long flag.

```bash
mkdir -p /path/to/zallet/datadir
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml \
  --this-is-beta-code-and-you-will-need-to-redo-the-migration-later
```

The new `zallet.toml` leaves `[indexer]` empty. Before you go on, set `validator_address`, `validator_cookie_path` and `[indexer.read_state_service]` in it. Without them, the import or the later `zallet start` fails.

```bash
zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir migrate-zcashd-wallet \
  --zcashd-datadir /path/to/zcashd/datadir \
  --this-is-beta-code-and-you-will-need-to-redo-the-migration-later
```

The official release binary includes `migrate-zcashd-wallet`; a source build needs the `zcashd-import` feature. Reading `wallet.dat` needs `db_dump` from **Berkeley DB 6.2**, the version `zcashd` used, on your `PATH`. The beta.6 Linux archive does not include it. Building Zallet from source with that feature builds a copy; keep the build directory, because Zallet runs it from there.

Step-by-step operator notes: [Migration Guide: zcashd to Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## How Zallet relates to other software

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| What it is | Full-node RPC wallet | Shielded-first wallet server | End-user wallets | Consensus node | Indexer / lightwalletd replacement |
| Replaces | `zcashd` wallet | Not a drop-in `zcashd` clone | Mobile/desktop apps | `zcashd` node | `lightwalletd` |
| Needs a local node | Yes | Yes (Zebra by default) | No (light client) | It *is* the node | Yes |
| zcashd RPC compat | Designed as the compat path | Small chosen subset only | N/A | Partial / Zakura compat mode | Different API |
| Custody model | Operator holds keys in `wallet.db` | Seed-recoverable server | User device keys | No wallet | No keys |

Zallet and **zecd** can both sit in front of Zebra. Pick Zallet when you need the `z_*` wallet surface and a migration path from `wallet.dat`. Pick zecd when you want a shielded-first server that is explicitly *not* a `zcashd` clone.

---

## Related pages

- [Full Nodes](Full_Nodes.md) — Zebra, Zakura, and the retired `zcashd` node
- [Zebra Full Node](Zebra_Full_Node.md) — the node Zallet’s default backend reads
- [Zakura Node](Zakura_Node.md) — alternative validating node
- [Zaino](Zaino.md) — indexer and light-client server (no longer a Zallet backend since beta.4)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose stack
- [zecd](ZECD.md) — another wallet-server design on librustzcash
- [Zcash Wallet Syncing](Zcash_Wallet_Syncing.md) — how shielded wallets scan the chain
- [Viewing Keys](Viewing_Keys.md)

## Resources

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.6 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.6/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
