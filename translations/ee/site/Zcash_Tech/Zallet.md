<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet nye ɣaɣla dzesi ŋɔŋlɔ blibo ƒe Zcash gakotoku si woŋlɔ le Rust me. Eɖo gakotoku si wotsɔ de `zcashd` me tsã teƒe. Le esime `zcashd` va to eƒe ŋkeke ƒe agbe nuwuwu le 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe ƒexexlẽ 3417100 la, woma gbegbɔgblɔ ɖi kple gakotoku ƒe dɔwɔwɔ ɖe eve: **Zebra** alo **Zakura** doa ɖoɖonu la kple ŋku, eye **Zallet** wɔa safuiwo, dzraa didienuwo, eye wòna gakotoku JSON-RPC.

Zallet le **beta** me fifia. Womekpɔe nyuie haɖe o. Tɔtrɔ siwo aɖe mɔ̃a nu la ate ŋu ana be wòawu gakotoku la eye nàgbugbɔe awɔ. Mègabuae be enye asikplɔ-dzralá si wòate ŋu de ga geɖe ZEC me, hafi nàxle dedienɔnɔ ƒe nyawo le [Zallet Book](https://zcash.github.io/zallet/) me o.

---

## TL;DR

- Zallet nye **ɣaɣla dzesi ŋɔŋlɔ blibo ƒe RPC gakotoku**, menye mɔbila ƒe light wallet alo gbegbɔgblɔ ɖi dzesi ŋɔŋlɔ o.
- Eɖo `zcashd` ƒe gakotoku ƒe akpa teƒe. Dzesi ŋɔŋlɔ lae nye [Zebra](/zcash-tech/zebra-full-node) alo [Zakura](/zcash-tech/zakura-node).
- Wotsɔ **Rust** ŋlɔe, wode dɔwɔwɔ ƒe mɔ eve ŋu MIT / Apache-2.0, eye wole eŋu kpɔm le [zcash/zallet](https://github.com/zcash/zallet).
- Ƒe nuŋlɔɖi yeye si woɖe go: **v0.1.0-beta.4** (2 November 2026). Eɖo [NU7](NU7.md) yome, eye ehiã `zebrad` **7.0.0 alo si wu**.
- Etsɔ backend ɖeka, **zebra**, le ɖoɖonu ƒe nyatakaka vɔ̃: `ReadStateService` le `zebrad` ƒe state directory nu le dɔwɔƒe ma ke dzi, kple Zebra ƒe JSON-RPC. Wotsɔ Zaino backend ɖa le v0.1.0-beta.4 me.
- Ena **zcashd-compatible JSON-RPC** ƒe akpa aɖe. Mɔ aɖewo trɔ, eye wotsɔ bubu aɖewo ɖa le taɖodzinu me.
- Wotsɔ **age** ɣaɣlaŋlɔŋlɔ wɔa safui nuŋɔŋlɔwo. Gaɖoɖo ƒe ŋutinyawo, gaɖoƒe ƒe dzesiwo, kple nukpɔsafuiwo le `wallet.db` me le klẽme.
- Wotsɔ binary eve de archive ɖeka si wode asi: `zallet` (launcher) kple `zallet-zebra`. **Linux ko** wòate ŋu atsɔ asẽ gakotoku: backend aɖeke mele macOS alo Windows dzi tsitsim o haɖe.
- `zallet backup` (wotsɔe kpe beta.4 me) wɔa snapshot si le ŋutifafa me tso gakotoku si wòle dɔ wɔm alo si wòku.
- Nuŋlɔɖi si woɖo ɖe mɔ̃a dzi: [Zallet Book](https://zcash.github.io/zallet/).

---

## Nu ka ta Zallet li

`zcashd` tsɔ Bitcoin Core–derived consensus dzesi ŋɔŋlɔ kple gakotoku ɖe dɔwɔƒe ɖeka me. Mɔ ma nuwuwu.

| Dɔwɔwɔ ƒe teƒe | Xɔxɔ ƒe kplɔ̃ | Fifia ƒe kplɔ̃ |
|------|-----------|---------------|
| Consensus / P2P | `zcashd` | Zebra (`zebrad`) alo Zakura |
| Gakotoku / safuiwo / balance | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-client indexer | `lightwalletd` | Zaino alo `lightwalletd` |

Gakotoku la ɖe dzesi ŋɔŋlɔ la ŋu ɖe eme la fia:

- Wòate ŋu atrɔ dzesi ŋɔŋlɔ ƒe software (Zebra kple Zakura) si wòhiã, eye mèatrɔ safuiwo o.
- Gakotoku ƒe nuŋkuɖoɖo kple agbalẽ ɖaɖe mɔ li le dɔwɔƒe si wòate ŋu ade dedienɔnɔ ŋu.
- RPC ƒe nuwɔwɔwo ate ŋu atrɔ yi ZIP 32 accounts, Unified Addresses, kple PCZTs gbɔ, eye wòmagakpɔ tso `zcashd` ƒe nuvɔ̃wo me o.

Zallet nye gakotoku si woɖo na dɔwɔla siwo tsã wɔ `zcashd` abe hot wallet, gatrɔƒe ƒe backend, ga suewo nanaƒe, alo nukuku ƒe gaɖoƒe gakotoku ene.

---

## Status

Zallet le **beta** me. Wole Zallet v0.1.0-beta.2 (July 28, 2026) ŋlɔm be eɖo Ironwood dɔwɔwɔ nu le [Zcash Community Forum ƒe gakotoku kpɔɖeŋu](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) me. Kpɔɖeŋu ma alo Zallet Book meɖo nya tso NU7 ŋu o.

Nu si wòfia le dɔwɔwɔ me:

- Tɔtrɔ siwo aɖe mɔ̃a nu la ate ŋu ava le beta siaa me. Àte ŋu awu data directory la, eye nàgagbugbɔe adze egɔme.
- Womeɖe `zcashd` gakotoku RPC siaa ɖe software yeye me haɖe o.
- Mɔ aɖewo siwo wotsɔ ɖe software yeye me ƒe nuwɔwɔwo vɔ̃ tso `zcashd` ŋu. Ɖoɖoɖo dɔwɔla lawo ele be woaxle [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Wole crates la wɔ geɖe, eye womekpɔ wo nyuie haɖe o.
- Zallet **menye** Rust library o. Wometsɔ ŋugbedodo aɖeke na ame siwo ƒo eŋu nu abe library ene o.

Nyaŋuɖoɖo la ɖo vaa le [GitHub issues](https://github.com/zcash/zallet/issues/new) alo `#wallet-dev` ƒe channel le [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Wole stable ƒe akpa si kplɔe yome ŋu kpɔm, ne RPC ƒe mɔ si woɖo ta la li. Emegbe woadi be ame siwo yɔna la na woaɖo ŋku ɖe Zallet ƒe mɔwo dzi, eye woatsɔ semantic tɔtrɔ siwo woŋlɔ ɖi la hã asubɔ.

---

## Architecture

Zallet ma ɖe Cargo workspaces me ale be chain backend ɖe sia ɖe ate ŋu akpɔ eya ŋutɔ ƒe dependency graph. Tso v0.1.0-beta.4 dzi la, zebra backend ɖeka koe wodo ɖe eme.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Binary evea siaa ʋua `wallet.db` ma ke. Hafi v0.1.0-beta.3 va yi la, `zallet-zaino` backend hã li. Ne wò `zallet.toml` gblɔ be `backend = "zaino"` la, trɔe wòanye `backend = "zebra"`. Wòhiã be nàtrɔ gakotoku database la o, eye wòate ŋu ɖe `zaino` ƒe folder xoxo la ɖa le data directory la me.

Zebra backend la xɔ `zebrad` ƒe state database la tɔxɛ, eya ta ehiã `zebrad` si wotsɔ `indexer` feature wɔ, kple eƒe state directory **le dɔwɔƒe ma ke dzi**. Zallet si le container ɖeka me, eye wòle nuƒoƒo kple `zebrad` si le bubu me le internet dzi la, mele dɔwɔwɔ si wotsɔ de asi le o, vaseɖe esime network-only backend la ava ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Dɔwɔwɔ ƒe ɖoɖo si wòhea ŋu:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet nye **ɣaɣla dzesi ŋɔŋlɔ blibo ƒe gakotoku**: ebu be dzesi ŋɔŋlɔ si le dɔ wɔm le eƒe afɔ kple eƒe akɔta li. Menye light client o. Gakotoku blibo kple compact-block serverwo ŋuti la, kpɔ [Zaino](/zcash-tech/zaino) kple [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Zcash Foundation ƒe [Z3](https://github.com/ZcashFoundation/z3) compose stack wɔa Zebra + Zallet ɖe ɖeka me, kple Zaino si wòate ŋu asɔ ɖe eme le eŋu, na light client bubuwo. Eƒe images si wotsɔ asi ɖe wo ŋu xoxo le NU7 kple Zallet beta.4 ŋgɔ: kpɔ [Z3 Stack](Z3_Stack.md) hafi nàzãe.

---

## Accounts, gaɖoƒewo kple safuiwo

Wotsɔ Zallet ɖo ZIP 32 accounts ŋu, menye `zcashd` ƒe account ɖeka si meɖe fɔ̃ ɖi o.

- Gakotoku ate ŋu axɔ **BIP 39 mnemonics geɖe**. Mnemonic ɖe sia ɖe nye spend root si wòle ɖe eŋu, eye wotsɔ **seed fingerprint** (`zip32seedfp1…`) kple eƒe ŋkɔ.
- **Accounts** tsoa seed me le ZIP 32 account index nu. Le Zallet ƒe instance ɖeka me la, wòxɔ eŋu **UUID** si wòle eya ŋutɔ. Account la ƒe ŋkɔ si wòate ŋu atsɔ aƒo nɔ̃ lae nye `(seedfp, account index)`.
- Gaɖoƒewo nye **ZIP 316 Unified Addresses** siwo wotsɔ `z_getaddressforaccount` wɔ. Account ɖeka ate ŋu axɔ gaɖoƒe geɖe siwo wòate ŋu atrɔ; ɣaɣla receivers womate ŋu kpe wo ɖe ame si wòle ɖoɖonu dzi o.
- Spending safui si woɖe ɖe eme (`z_importkey`) kple gaɖoƒe siwo wòle ŋku ɖem ko (`z_importaddress`) va zu UUID accounts si mnemonic aɖeke meɖe wo dzi o.
- Wòate ŋu aɖe nukpɔsafuiwo ɖa eye nàxɔ wo (`z_exportviewingkey`, `z_importviewingkey`), si me unified full viewing keys kple incoming viewing keys hã le.

Womewɔ `getnewaddress` haɖe o. Zã `z_getnewaccount` kple `z_getaddressforaccount`.

Ne `keystore.require_backup` dze dɔ (eƒe mɔ yeye si wotrɔ tso `zcashd` ƒe `walletrequirebackup` me) la, Zallet meɖea mɔ be woatsɔ mnemonic si womedo nu le eƒe backup ŋu o la adze spend authority yeye me o.

---

## ɣaɣlaŋlɔŋlɔ kple backup

Wotsɔ safui nuŋɔŋlɔwo **ɣaɣlaŋlɔŋlɔ wɔa** le ɣeyiɣi sia ɣeyiɣi me. Mɔ aɖeke mele be woawɔe si me ɣaɣlaŋlɔŋlɔ mele o, eye `encryptwallet` RPC hã mele o — `zcashd` mɔ la mewɔa dɔ blibo kpɔ o.

- Le setup me wòwɔa **age** identity, eƒe nɔƒe si woɖo ɖi lae nye `{datadir}/encryption-identity.txt`.
- Wotsɔ mnemonics kple spending safui si woɖe ɖe eme de age ciphertexts me le `wallet.db`.
- Database la ƒe akpa bubu la **meɣaɣla o**. Ame si xɔ file la ate ŋu axle gaɖoɖo ƒe ŋutinyawo, gaɖoƒe ƒe dzesiwo, kple nukpɔsafuiwo.
- Wòate ŋu atsɔ passphrase de identity la ŋu (`generate-encryption-identity -p`). Ʋu eŋu kple `walletpassphrase` RPC; de akpa eŋu kple `walletlock`.
- Ne identity file alo eƒe passphrase bu la, womate ŋu agbugbɔ xɔ spending safuiwo o. Wɔ identity la, mnemonic ɖe sia ɖe, kple `wallet.db` copy si wòle asiem (ɣaɣlaŋlɔŋlɔ na wo ɖe woŋu) ƒe backup.

Esɔ̃e `wallet.db` asi me le esime Zallet le dɔ wɔm la menye ŋuɖoɖo si le dedie o: SQLite ate ŋu asẽ. Tso v0.1.0-beta.4, zã ɖoɖo[`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ewɔa snapshot si me gaɖoɖo ɖoɖonu kple eƒe dedienɔnɔ nyuie, le gakotoku si wòle dɔ wɔm alo si wòku me. Ne wòna directory la, etsɔ file la ŋkɔe `zallet-wallet-backup-<UTC time>.db`, eye meɖoa file si li xoxo dzi o. Ne gakotoku la wɔa nu geɖe ɣeyiɣi didi (abe le nuŋkuɖoɖo ƒe gɔmedzedze ene) eye wòna be wògagbugbɔ copy la dɔ wɔ, eɖoa ŋu eye wòwu dɔ la le minute 10 megbe: gbugbɔe ake emegbe alo ɖe gakotoku la ƒe dɔ nu hafi. Backup la **meɣla age identity file la o**. Wɔ eƒe backup ɖeka eye nàde eŋu ɖe database backupwo gbɔ, elabena ame si xɔ wo evea la ate ŋu aɣla safuiwo.

---

## JSON-RPC

Zallet wɔ `zcashd` gakotoku RPCs ƒe akpa aɖe le HTTP dzi, kple Basic auth. De eƒe ŋuɖoɖo ɖe loopback. Ne wòle be wòawɔe tso teƒe bubu dzi la, zã ɣaɣla tunnel. `rpc.allow_insecure_remote_bind` li, eye menyo be woazãe o.

Tɔtrɔ siwo dze ŋku na tso `zcashd` me:

- Balance fields le `getwalletinfo` la meku o. Zã `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Adzɔwo zɔ **ZIP 317** yome. `settxfee` mele o.
- Wole spend ɖoɖo wɔm kple **PCZTs** (Partially Created Zcash Transactions, ZIP 374). PCZT RPCs va le beta la ƒe akpa me.
- **Sync lock** si le dɔwɔƒe blibo la me tsi balance kple spend RPCs nu, ne gakotoku la le ŋgɔyiyi alo wòle dzotɔtrɔ megbe fagba gbugbɔm (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Mɔ siwo wotsɔ ɖa le taɖodzinu me la dome `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, kple `encryptwallet`. Wòate ŋu akpɔ mɔ siwo ɖo wo teƒe la le [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) me.

---

## Nu si hiã kple nɔnɔme siwo wo nya

Tso [Zebra ƒe agbalẽ kpeɖeŋu ŋuti akpa si le Zallet](https://zebra.zfnd.org/user/zallet.html) ŋu:

- **Trɔtrɔ ɖe sia ɖe ƒe versionwo ɖo ɖe ɖeka dzi.** Zallet 0.1.0-beta.3 xlẽa database format 28, si Zebra 6.x ŋlɔna. Zebra 7.0.0 ŋlɔa format 29, eya ta beta.3 ƒe `zebra` backend mate ŋu axle state la o (Zebra upgrading guide gblɔ be `zaino` backend mekpɔ tɔtrɔ sia o). NU7 hiã Zebra 7.0.0 alo si wu, eya ta kpɔ Zallet ƒe release notes be nànya Zebra version si wozã kple dɔ la hafi nàtrɔ wo ɖeka sia ɖeka.
- **Dɔwɔƒe ɖeka.** Zallet xɔa zebrad ƒe cache directory la tɔxɛ, eya ta ele be wòadɔ le dɔwɔƒe ma ke kple zebrad. Backend si le dɔwɔƒe bubu dzi la menye ɖoɖo si woɖo ta o ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer ƒe build.** Ele be wotsɔ zebrad wɔ kple `indexer` feature. Release binaries kple Docker images si woɖe go meɖe feature sia me o. Ne mele eŋu o la, Zallet dzea dɔ, gake exɔa spending-transaction index si meʋu o.
- **De indexer la ɣaɣla.** Indexer gRPC ƒe dɔwɔwɔ meƒle authentication aɖeke o. De eƒe ŋuɖoɖo ɖe loopback (book la zã 127.0.0.1:8230, eye wòde JSON-RPC ɖe 127.0.0.1:8232).
- **Backends.** Book la gblɔ be tso release si kplɔ beta.3 yome la, Zebra nye Zallet ƒe chain backend ɖeka koe. Zaino backend si mewoƒo nu tsoe le afisia ɖo beta.3 kple si tsã.

---

## Dze egɔme

Mɔ siwo woɖo kple dɔ (Debian packages, Docker, release binaries) le [installation guide](https://zcash.github.io/zallet/guide/installation/index.html). Release archives ƒe ŋkɔwoe nye `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, eye wo me `zallet` kple `zallet-zebra` le. Wotsɔ Docker images ɖe go abe `zodlinc/zallet` ene.

Mɔ sue si wòate ŋu atsɔ akpɔ gakotoku yeye:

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

De `[indexer]` ɖe `zebrad` JSON-RPC ƒe ŋuɖoɖo si le afɔ kple eƒe akɔta dzi la nu kple `validator_address`. Ehiã, eye meɖoa localhost ɖe eŋu le eɖokui si o. Zebra backend la hã hiã `[indexer.read_state_service]` kple `zebrad` 7.0.0 alo si wu, si wotsɔ `indexer` feature wɔ, eye eƒe state directory le dɔwɔƒe ma ke dzi, ale be Zallet ate ŋu axɔ chain state tɔxɛ. Tsã `indexer.db_path` ko na Zaino backend si wotsɔ ɖa la ɖoɖo: fifia wogbe nuwɔwɔ sia kple nyagblɔɖi.

Wòate ŋu awɔ images si wòate ŋu agbugbɔ wɔ kple [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make).

---

## Trɔtrɔ tso zcashd gbɔ

Ɖe xoxo `zcashd` datadir la ɖe teƒe, vaseɖe esime wòaka ɖe balancewo ŋu eye nàwɔ restore ƒe kpɔtɔ.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` le builds siwo me `zcashd-import` feature le me ko. Be nàxle `wallet.dat` la, ehiã `db_dump` si tso **Berkeley DB 6.2** me, version si `zcashd` zã.

Dɔwɔla ƒe nyawo siwo zɔ le afɔ si afɔ: [Migration Guide: zcashd yi Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Ale si Zallet kple software bubuwo wɔa dɔ

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nu ka nye | ɣaɣla dzesi ŋɔŋlɔ blibo ƒe RPC gakotoku | Gakotoku server si ɣaɣla la le eƒe ŋgɔ | Dɔwɔla ƒe gakotokuwo | Consensus dzesi ŋɔŋlɔ | Indexer / lightwalletd si ɖo teƒe |
| Eɖo teƒe | `zcashd` gakotoku | Menye `zcashd` clone si wòate ŋu asɔ ɖe teƒe o | Mɔbila/desktop apps | `zcashd` dzesi ŋɔŋlɔ | `lightwalletd` |
| Ehiã dzesi ŋɔŋlɔ si le afɔ kple eƒe akɔta dzi | Ee | Ee (Zebra le eŋu) | Ao (light client) | Eyae nye dzesi ŋɔŋlɔ la | Ee |
| zcashd RPC ƒe sɔsɔ | Wotsɔe wɔ be wòanye mɔ si wòasɔ nu | Akpa sue si wotia ko | N/A | Akpa aɖe / Zakura compat mode | API bubu |
| Asikplɔ-dzralá ƒe mɔ | Dɔwɔla la kpɔa safuiwo le `wallet.db` me | Server si wòate ŋu agbugbɔ wɔ kple seed | Asikplɔ ƒe device safuiwo | Gakotoku mele o | Safuiwo mele o |

Zallet kple **zecd** ate ŋu anɔ Zebra ŋgɔ. Tia Zallet ne wòhiã `z_*` ƒe gakotoku mɔ kple mɔ si wòatsɔ atrɔ tso `wallet.dat` gbɔ. Tia zecd ne wòdi server si ɣaɣla la le eƒe ŋgɔ, si wɔna nya me be menye `zcashd` clone o.

Consumer product bubu li le [zallet.io](https://www.zallet.io/), si zã ŋkɔ ma ke. App ma menye dɔwɔwɔ sia o.

---

## Nyatakaka siwo sɔ

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, kple `zcashd` dzesi ŋɔŋlɔ xoxo
- [Zebra Full Node](/zcash-tech/zebra-full-node) — dzesi ŋɔŋlɔ si Zallet ƒe backend si wòzãna le eŋu le eƒe ŋgɔ
- [Zakura Node](/zcash-tech/zakura-node) — dzesi ŋɔŋlɔ bubu si doa ɖoɖonu
- [Zaino](/zcash-tech/zaino) — indexer kple light-client server (beta.4 megbe la menye Zallet backend o)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose stack
- [zecd](/zcash-tech/zecd) — gakotoku-server ƒe ɖoɖo bubu le librustzcash dzi
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — ale si ɣaɣla gakotokuwo dzraa ɖoɖonu la
- [Viewing Keys](/zcash-tech/viewing-keys)

## Nunyaɖeɖe

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
