<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet nye ɣaɣla dzesi ŋɔŋlɔ blibo ƒe Zcash gakotoku si woŋlɔ le Rust me. Eɖo gakotoku si woɖo ɖe `zcashd` me la teƒe. Le esime `zcashd` ɖo eƒe End-of-Support ƒe tsitretsitsi me le 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe dzesi 3417100 la, woɖe gbegbɔgblɔ ɖi kple gakotoku dɔwo ɖa: **Zebra** alo **Zakura** ƒua ɖoɖonu la me dzesi, eye **Zallet** kpɔa safuiwo, wɔa didienuwo ƒe scan, eye wòtsɔa gakotoku JSON-RPC la fia.

Zallet le **beta** me fifia. Womekpɔe kpɔɖeŋu blibo o. Tɔtrɔ siwo doa gbegblẽ la ate ŋu abia be woaɖe gakotoku la ɖa eye woagbugbɔ awɔe. Mègabu eŋu be wòanye asikplɔ-dzralá ƒe nuwɔwɔ si wòate ŋu awɔ ɖe ZEC ga si sɔ ŋutɔ ŋu o, ne mèxlẽ ŋgɔ security warnings si le [The Zallet Book](https://zcash.github.io/zallet/) me o.

---

## TL;DR

- Zallet nye **ɣaɣla dzesi ŋɔŋlɔ blibo RPC ƒe gakotoku**, menye mobile light wallet alo gbegbɔgblɔ ɖi dzesiŋɔŋlɔ o.
- Eɖoa `zcashd` ƒe gakotoku afã la teƒe. Dzesiŋɔŋlɔ afã lae nye [Zebra](/zcash-tech/zebra-full-node) alo [Zakura](/zcash-tech/zakura-node).
- Woŋlɔe le **Rust** me, wòle dual-license MIT / Apache-2.0 te, eye wò ŋudɔwɔƒe le [zcash/zallet](https://github.com/zcash/zallet).
- Release si woɖe bɔbɔe enu: **v0.1.0-beta.4** (2 November 2026). Eɖoa ŋgɔ [NU7](NU7.md) eye wòhiã `zebrad` **7.0.0 alo si wu**.
- Etsɔa ɖoɖonu ƒe nyatakaka le backend ɖeka, **zebra** me: `ReadStateService` ɖe `zebrad` ƒe state directory ŋu le host ɖeka dzi, kple Zebra ƒe JSON-RPC. Woɖe Zaino backend ɖa le v0.1.0-beta.4 me.
- Etsɔa **zcashd-compatible JSON-RPC** ƒe akpa aɖewo fia. Mɔ aɖewo trɔ, eye mɔ aɖewo la woɖe ɖa to dzidzedze me.
- Wò safui nuwo zãa **age** ɣaɣlaŋlɔŋlɔ ɣesiaɣi. Gaɖoɖowo ƒe ŋɔŋlɔ, gaɖoƒewo kple nukpɔsafuiwo le `wallet.db` me le klalo.
- Etsɔa binary eve ɖe archive ɖeka si wo se signed me: `zallet` (launcher) kple `zallet-zebra`. **Linux ko** wòate ŋu atsɔ aɖo gakotoku sync: backend ɖoɖonu la meli le macOS alo Windows haɖe o.
- `zallet backup` (woɖoe ɖe beta.4 me) wɔa snapshot si nɔa ɖeka le gakotoku si le dɔ wɔm alo si ɖe dɔ nu.
- Official docs: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Nu ka ta Zallet li

`zcashd` ɖo consensus dzesiŋɔŋlɔ si wòɖo ɖe Bitcoin Core ŋu kple gakotoku ɖe dɔwɔƒe ɖeka me. Nɔnɔme ma nu va yi.

| Dɔwɔwɔ ƒe tɔtrɔ | Xexlẽ kɔkɔe | Xexlẽ si li fifia |
|------|-----------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) alo Zakura |
| Gakotoku / safuiwo / dzidzedze | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-client indexer | `lightwalletd` | Zaino alo `lightwalletd` |

Ne woɖe gakotoku la ɖa le dzesiŋɔŋlɔ la ŋu la, esia fia be:

- Wòate ŋu atrɔ dzesiŋɔŋlɔ software (Zebra kple Zakura) ne mètsɔ safuiwo ɖo teƒe o.
- Gakotoku scan kple gaɖoɖo ŋu dɔwɔwɔ ƒe ŋusẽ le dɔwɔƒe si woate ŋu akpɔ dzi bɔbɔe.
- RPC ƒe nɔnɔme ate ŋu atrɔ yi ZIP 32 akɔntawo, Unified Addresses, kple PCZTs ŋu, eye menye be wòanye `zcashd` ƒe nyakpɔsusuwo ƒe akpa o.

Zallet nye gakotoku si woɖo na dɔwɔla siwo tsɔ `zcashd` zãna tsã be hot wallet, gatrɔƒe ƒe backend, ga suewo nanaƒe, alo nukuku ƒe gaɖoɖowo ƒe gakotoku.

---

## Nɔnɔme

Zallet le **beta** me.

Nu si wòfia le dɔwɔwɔ me:

- Tɔtrɔ siwo doa gbegblẽ ate ŋu ava le beta ɖesiaɖe me. Àte ŋu ahia be nàɖe data directory la ɖa eye nàgade egɔme.
- Womeɖo `zcashd` gakotoku RPC ɖesiaɖe tsɔ ɖe mɔ sia me o.
- Mɔ siwo woɖo tsɔ ɖe mɔ sia me la ƒe nɔnɔme aɖewo to vovo le `zcashd` ŋu. Dɔwɔwɔwo ƒe ƒomeviwo dze be woaxlẽ [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crates la le woƒe ŋgɔyiyi me eye womekpɔe kpɔɖeŋu blibo o.
- Zallet **menye** Rust ƒe library o. Mɔ aɖeke mele be nàte ŋu aka ɖe eŋu ne èzãe abe library ene o.

De dzesi ɖe [GitHub issues](https://github.com/zcash/zallet/issues/new) alo `#wallet-dev` channel le [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Woɖo stable ƒe nɔnɔme bubu ɖe ŋgɔ le esime RPC ƒe mɔ siwo woɖo ɖi la nɔa. Emegbe dɔwɔla bubuwo abia be woatrɔ ayi Zallet ƒe mɔwo dzi, siwo dome nɔnɔme tɔxɛ siwo to vovo la le.

---

## Dɔwɔwɔ ƒe ɖoɖo

Woɖe Zallet ɖe Cargo workspaces me ale be ɖoɖonu backend ɖesiaɖe ate ŋu awɔ eƒe dependency graph. Le v0.1.0-beta.4 megbe la, zebra backend ko wòle.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Binary eveawo siaa ʋua `wallet.db` ɖeka. Va se ɖe v0.1.0-beta.3 me la, `zallet-zaino` backend bubu hã li. Ne wò `zallet.toml` fia be `backend = "zaino"` la, trɔe wòazu `backend = "zebra"`. Womehiã be woatrɔ gakotoku database la o, eye woate ŋu aɖe `zaino` folder xoxo la ɖa le data directory la me.

Zebra backend la xlẽa `zebrad` ƒe state database la le eŋu, eya ta ehiã be woawɔ `zebrad` kple `indexer` feature eye eƒe state directory nànɔ **host ɖeka dzi**. Zallet si le container ɖeka me eye wòle dɔ wɔm kple `zebrad` le bubu me to network dzi la, mɔ si woɖo ɖi aɖeke mele o, va se ɖe esime network-only backend ava ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Dɔwɔwɔ ɖoɖo si dze:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet nye **ɣaɣla dzesiŋɔŋlɔ blibo ƒe gakotoku**: ehiã be dzesiŋɔŋlɔ si le wògbɔ la afia nyateƒe. Menye light client o. Gakotoku siwo le light kple compact-block server ŋu la, kpɔ [Zaino](/zcash-tech/zaino) kple [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Zcash Foundation ƒe [Z3](https://github.com/ZcashFoundation/z3) compose stack la tsɔa Zebra + Zallet ƒoa ƒu, eye woate ŋu atsɔ Zaino standalone aɖe ɖe edzi na light client siwo le go la. Wò images siwo woɖo ɖi la le v0.1.0-beta.4 kple NU7 kple Zallet ta: kpɔ [Z3 Stack](Z3_Stack.md) hafi nàzãe.

---

## Akɔntawo, gaɖoƒewo, kple safuiwo

Woɖo Zallet ɖe ZIP 32 akɔntawo ŋu, menye `zcashd` ƒe akɔnta ɖeka si wòɖo ɖi ɖe eme o.

- Gakotoku ate ŋu ade **BIP 39 mnemonics geɖe** me. Mnemonic ɖesiaɖe nye spend root si le eɖokui si, eye woɖea eŋu to **seed fingerprint** (`zip32seedfp1…`) me.
- **Akɔntawo** tsoa seed me to ZIP 32 akɔnta xexlẽdzesi me. Zallet instance ɖeka me hã la, wòle eƒe UUID. Akɔnta la ƒe ŋkɔkɔ si nàte ŋu atsɔ ayi teƒe bubu la nye `(seedfp, account index)`.
- Gaɖoƒewo nye **ZIP 316 Unified Addresses**, woawɔe to `z_getaddressforaccount` me. Akɔnta ɖeka ate ŋu ade gaɖoƒe siwo wowɔ diversify geɖe; ɣaɣla receivers la womate ŋu akpɔ wo ɖe ɖoɖonu dzi o.
- Spend safui siwo woɖo ɖe eme (`z_importkey`) kple gaɖoƒe siwo woɖo be woakpɔ wo (`z_importaddress`) zu UUID akɔntawo si mnemonic aɖeke menye wo tɔ o.
- Woate ŋu aɖe nukpɔsafuiwo (`z_exportviewingkey`, `z_importviewingkey`) ɖa eye woatsɔ wo age eme, siwo dome unified nukpɔsafui blibo kple incoming viewing keys le.

`getnewaddress` mede dɔ wɔ ge o. Zã `z_getnewaccount` kple `z_getaddressforaccount`.

Ne `keystore.require_backup` le edzi (wò nye nɔnɔme si woɖo trɔ tso `zcashd` ƒe `walletrequirebackup` me), Zallet megbe be wòava yi spend ŋusẽ yeye tso mnemonic si ƒe backup womedi be wòɖo la me o.

---

## ɣaɣlaŋlɔŋlɔ kple backup

Woɣaɣlaŋlɔŋlɔa safui nuwo **ɣesiaɣi**. Mɔ aɖeke mele be woaɖe ɣaɣlaŋlɔŋlɔ ɖa o, eye `encryptwallet` RPC hã mele o — womekpɔ `zcashd` method la kpɔɖeŋu blibo o.

- Setup wɔa **age** identity, teƒe si wòle le afi `{datadir}/encryption-identity.txt`.
- Woɣaɣlaŋlɔŋlɔa mnemonics kple spend safui siwo woɖo ɖe eme abe age ciphertext ene le `wallet.db`.
- Database la ƒe akpa siwo susɔ la **meɣaɣlaŋlɔŋlɔ o**. Ne ame aɖe ka file la, ate ŋu axlẽ gaɖoɖo ƒe ŋɔŋlɔ, gaɖoƒewo kple nukpɔsafuiwo.
- Woate ŋu aɖo identity la ɖe passphrase ŋu (`generate-encryption-identity -p`). Ɣu e me to `walletpassphrase` RPC dzi; lock kple `walletlock`.
- Ne identity file alo eƒe passphrase bu la, womate ŋu agbugbɔ spend safuiwo o. Wɔ identity, mnemonic ɖesiaɖe, kple (woɣaɣla ɖe eme) `wallet.db` copy si nèle la ƒe backup.

Ne `wallet.db` wòɖe asi le eme le esime Zallet le dɔ wɔm la, menye backup si de dzidzeme o: SQLite ate ŋu atɔ. Le v0.1.0-beta.4 megbe la, zã [`backup` command](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ewɔa snapshot si transaction la le eme ɖeka, eye wòkpɔa integrity ŋu, le gakotoku si le dɔ wɔm alo si ɖe dɔ nu. Ne ètsɔ directory na wò la, etsɔa ŋkɔ `zallet-wallet-backup-<UTC time>.db` na file la, eye megblẽa file si li xoxo la dzi gbeɖe o. Ne gakotoku la ŋlɔa nuwo ɣesiaɣi (abe le sync ƒe gɔmedzedze ene), eye wòɖea copy la gbugbɔ ɖo ŋgɔ la, ede asi le eŋu ɖe asi me le 10 minutes megbe: gagbugbɔ kpɔ alo ɖe gakotoku la ɖe dɔ nu gbã. Backup la **meɖoa age identity file la hã o**. Wɔ eƒe backup ɖeka eye nàɖo eŋu le database backups gbɔ, elabena ame si le wo eve siaa si la ate ŋu aɣaɣla safuiwo.

---

## JSON-RPC

Zallet wɔa `zcashd` gakotoku RPC ƒe akpa aɖewo to HTTP kple Basic auth me. Kɔe ɖe loopback dzi. Ne wòle dzɔdzɔme ŋu zãm la, nàzã encrypted tunnel. `rpc.allow_insecure_remote_bind` li, eye menye dɔwɔwɔ nyui o.

Vovototo siwo dze ŋgɔ le `zcashd` ŋu:

- Dzidzedze ƒe fields le `getwalletinfo` dzi la le klalo. Zã `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Adzɔwo ɖoa **ZIP 317** yome. `settxfee` mele o.
- Spend ƒe ɖoɖo le tsɔtsɔ yi **PCZTs** (Partially Created Zcash Transactions, ZIP 374) me. PCZT RPCwo va le beta series me.
- **Sync lock** si le xexeame katã la ɖoa dzidzedze kple spend RPCwo ɖe te, le gakotoku la le ŋgɔyiyi me alo le reorg gbɔgblɔ megbe (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Method siwo woɖe ɖa tso dɔwɔwɔ me be woatsɔ le eme la dome `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, kple `encryptwallet` le. Mɔ siwo ɖo wo teƒe la le [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) me.

---

## Nu siwo hiã kple nyawo siwo wo nya

Tso [Zebra book ƒe akpa si le Zallet](https://zebra.zfnd.org/user/zallet.html) ŋu me:

- **Ɖo versionwo ɖeka.** Zallet 0.1.0-beta.4 ɖoa NU7 yome, eye eƒe `zebra` backend hiã zebrad 7.0.0 alo si wu ([release notes](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Beta xoxo (0.1.0-beta.3) xlẽa database format 28, si Zebra 6.x ŋlɔna, eye womate ŋu axlẽ format 29 state si Zebra 7.0.0 ŋlɔna o.
- **Machine ɖeka.** Zallet xlẽa zebrad ƒe cache directory la le eŋu, eya ta wòle be wònàwɔ dɔ le machine ɖeka dzi kple zebrad. Remote backend enye proposal ko ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer build.** Wòle be woawɔ zebrad kple `indexer` feature. Release binaries kple Docker images si woɖe la mekpɔe o. Ne meli o la, Zallet dzea egɔme gake xlẽa spending-transaction index si le klalo.
- **Ɖo indexer la ɖe privasi me.** Indexer gRPC service la mekpɔ authentication o. Kɔe ɖe loopback dzi (book la zãa 127.0.0.1:8230, eye JSON-RPC le 127.0.0.1:8232).
- **Backends.** Tso 0.1.0-beta.4 me, Zebra nye Zallet ƒe chain backend ɖeka koe. Woɖe Zaino backend ɖa.

---

## Dze egɔme

Mɔ siwo woɖo ɖi be woatsɔ ayi installation me (Debian packages, Docker, release binaries) le [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) me. Woɖea release archives ɖe go kple ŋkɔ `zallet-v<version>-linux-<amd64|arm64>.tar.gz` eye wòde `zallet` kple `zallet-zebra` me. Woɖea Docker images ɖe go kple ŋkɔ `zodlinc/zallet`.

Gakotoku yeye ƒe mɔ si le klalo la:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Ɖo `[indexer]` ɖe `zebrad` JSON-RPC endpoint si le wògbɔ la ŋu kple `validator_address`. Ehiã, eye wòmeɖoa localhost ɖe eŋu le teƒe o. Zebra backend la hã hiã `[indexer.read_state_service]` kple `zebrad` 7.0.0 alo si wu, si woawɔ kple `indexer` feature eye wò state directory le host ɖeka dzi, ale be Zallet ate ŋu axlẽ ɖoɖonu state la le eŋu. `indexer.db_path` ɖo Zaino backend si woɖe ɖa ko: wòbu fifia eye wòna warning.

Woate ŋu awɔ images si woate ŋu agbugbɔ awɔ vɔvɔ (reproducible) kple [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make).

---

## Trɔtrɔ tso zcashd me

Ɖo `zcashd` datadir xoxo la ɖe te va se ɖe esime èka dzidzedze la ŋu eye èwɔ restore si wòkpɔe kpɔɖeŋu.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` le builds siwo le `zcashd-import` feature me ko. Ne woaxlẽ `wallet.dat` la, ehiã `db_dump` tso **Berkeley DB 6.2** gbɔ, version si `zcashd` zã.

Nɔnɔme si dze ŋgɔ na dɔwɔla: [Migration Guide: zcashd yi Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Ale si Zallet li kple software bubuwo

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nu kae wònye | ɣaɣla dzesiŋɔŋlɔ blibo RPC ƒe gakotoku | Gakotoku server si ɖo ɣaɣla ŋu | Gakotoku si wo zãna | Consensus node | Indexer / lightwalletd ƒe teƒe |
| Nu si wòɖoa teƒe | `zcashd` gakotoku | Menye `zcashd` clone si woɖe ɖe edzi o | Mobile/desktop apps | `zcashd` node | `lightwalletd` |
| Local node hiã | Ee | Ee (Zebra le teƒe) | Ao (light client) | Eyae nye node la | Ee |
| zcashd RPC nɔnɔme | Woɖo eŋu abe compatibility mɔ ene | Ɖeɖe aɖewo ko si woɖo ɖi | N/A | Partial / Zakura compatibility mode | API bubu |
| Asikplɔ-dzralá nɔnɔme | Dɔwɔla la kpɔa safuiwo le `wallet.db` me | Server si seed ate ŋu agbugbɔ awɔe | User device safuiwo | Gakotoku mele o | Safuiwo mele o |

Zallet kple **zecd** ate ŋu siaa anɔ Zebra ŋgɔ. Tia Zallet ne èhiã `z_*` gakotoku RPC mɔwo kple mɔ si wòatrɔ tso `wallet.dat`. Tia zecd ne èdi server si ɖo ɣaɣla ŋu, eye woɖe eŋu dze be menye `zcashd` clone o.

---

## Nyatakakawo siwo kplɔa eŋu

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, kple node xoxo si woɖe ɖa `zcashd`
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node si Zallet ƒe backend si wòzãna le gɔmedzedze la xlẽa
- [Zakura Node](/zcash-tech/zakura-node) — validating node bubu
- [Zaino](/zcash-tech/zaino) — indexer kple light-client server (menye Zallet backend o tso beta.4)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose stack
- [zecd](/zcash-tech/zecd) — gakotoku-server ɖoɖo bubu si dzi woɖo librustzcash
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — ale si gakotoku ɣaɣla scan ɖoɖonu la
- [Viewing Keys](/zcash-tech/viewing-keys)

## Nu siwo wòate ŋu axlẽ

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet le GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
