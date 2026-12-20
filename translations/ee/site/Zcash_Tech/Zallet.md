<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet nye ɣaɣla dzesi ŋɔŋlɔ blibo ƒe Zcash gakotoku si woŋlɔ le Rust me. Eyae ɖo gakotoku si nɔ tsɔtsɔ kple eme le `zcashd` me teƒe. Ne `zcashd` va se ɖe eƒe dɔwɔwɔwɔ ƒe nuwuwu ɖoɖo le 18 July 2026 le gaɖoɖowo ƒuƒoƒe ƒe xexlẽme 3417100, wo ma gbegbɔgblɔ ɖi kple gakotoku ƒe dɔwɔwɔwo ɖe eme: **Zebra** alo **Zakura** le ɖoɖonu la ŋu, eye **Zallet** kpɔa safuiwo, dzraa didienuwo me, eye wòna gakotoku ƒe JSON-RPC.

Zallet le **beta** me fifia. Womekpɔ eŋu nyuie akpaɖe o. Tɔtrɔ siwo wɔa nudzɔdzɔ la ate ŋu adze be wòatu gakotoku la eye wòagbugbɔe awɔ. Mègabui be eɖe ga bɔbɔe si wòle asikplɔ me le dɔwɔwɔ siwo dzea ŋgɔ kple ga suewo ZEC nu, ne menye be wòxlẽ ɣaɣla kuxiwo ƒe nyawo le [The Zallet Book](https://zcash.github.io/zallet/) me o.

---

## TL;DR

- Zallet nye **ɣaɣla dzesi ŋɔŋlɔ blibo ƒe RPC gakotoku**, menye telefon ƒe gakotoku vevi si le nyatakaka suewo zãm o, eye menye gbegbɔgblɔ ɖi ƒe dzesi ŋɔŋlɔ hã o.
- Eyae ɖo `zcashd` ƒe gakotoku ƒe akpa teƒe. Dzesi ŋɔŋlɔ ƒe akpae nye [Zebra](/zcash-tech/zebra-full-node) alo [Zakura](/zcash-tech/zakura-node).
- Woŋlɔe le **Rust** me, woɖe mɔ na licensee eve MIT / Apache-2.0, eye wole eŋu kpɔm le [zcash/zallet](https://github.com/zcash/zallet).
- Ƒeɖoɖo yeye si woɖe ɖe go: **v0.1.0-beta.4** (2 November 2026). Eyae ɖo ŋgɔ [NU7](NU7.md), eye ehiã `zebrad` **7.0.0 alo esia ŋgɔ**.
- Etsɔ ɖoɖonu ƒe nyatakaka le mɔ ɖeka dzi, **zebra**: `ReadStateService` le `zebrad` ƒe state directory nu le dɔwɔƒe ɖeka dzi, kple Zebra ƒe JSON-RPC. Wotso Zaino backend ɖa le v0.1.0-beta.4 me.
- Eɖea **JSON-RPC si le zcashd kple ɖoɖo ɖeka** ƒe akpa aɖe ɖe go. Mɔnu aɖewo trɔ, eye woɖe aɖewo ɖa le nuŋlɔɖi me.
- Woɣla safui ƒe nuwo katã kple **age**. Woɖo ɖoɖonu ƒe gaɖoɖoŋu, gaɖoƒe ƒe dzesiwo, kple nukpɔsafuiwo ɖe `wallet.db` me le ɣaɣlaŋlɔŋlɔ me.
- Woɖe executable eve ɖe archive ɖeka si woɖo nuŋlɔɖi si ɖe asi: `zallet` (launcher) kple `zallet-zebra`. **Linux ko** nàzã atsɔ akplɔ gakotoku ƒe ɖoɖo ŋu: chain backend aɖeke mele macOS alo Windows dzi fifia o.
- `zallet backup` (woɖoe beta.4 me) wɔa gakotoku si le dɔwɔm alo si wotu, ƒe snapshot si le ɖoɖo ɖeka me.
- Nyatakakawo ƒe mɔ xɔxɔ: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Nu ta Zallet li

`zcashd` ƒo Bitcoin Core ƒe gbegbɔgblɔ ɖi ƒe dzesi ŋɔŋlɔ kple gakotoku ɖe dɔwɔwɔ ɖeka me. Woɖe mɔnu ma ɖa.

| Dɔwɔwɔ | Ƒeŋkeke me ƒe ɖoɖo | Fifia ƒe ɖoɖo |
|------|-----------|---------------|
| Gbegbɔgblɔ ɖi / P2P | `zcashd` | Zebra (`zebrad`) alo Zakura |
| Gakotoku / safuiwo / gaɖoɖoŋu | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Light-client dzraɖoɖonu | `lightwalletd` | Zaino alo `lightwalletd` |

Ne woɖe gakotoku la ɖa le dzesi ŋɔŋlɔa ŋu la, eŋuɖoɖo nye be:

- Woate ŋu atrɔ dzesi ŋɔŋlɔ ƒe software (Zebra kple Zakura) si me womeɖoa safuiwo o.
- Gakotoku ƒe dzraɖoɖonu kple gaɖoɖo wɔwɔ ƒe mɔli le dɔwɔwɔ si woate ŋu aɖo ɣaɣla le nu bubuwo ƒe dɔwɔwɔ me.
- RPC ƒe mɔnu ate ŋu atsrɔ̃ yi ZIP 32 accounts, Unified Addresses kple PCZTs me, eye wòmagbɔa te ɖe `zcashd` ƒe nuŋɔŋlɔ ƒe kuxiwo ŋu o.

Zallet nye gakotoku si woɖo na dɔwɔla siwo nɔ zãm `zcashd` abe gaɖoɖo me gakotoku, gatrɔƒe ƒe backend, ga suewo nanaƒe, alo nukuku ƒe gaɖoƒe ƒe dzesiwo ƒe gakotoku ene.

---

## Ɖoɖo

Zallet le **beta** me. Wode Zallet v0.1.0-beta.2 (July 28, 2026) ɖe Ironwood-capable ƒe dzesi me le [Zcash Community Forum ƒe gakotoku ƒe dzesiɖeɖe me](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Dzesiɖeɖe ma alo Zallet Book meɖo ŋku ɖe NU7 ŋu o.

Nu si wòle egblɔm le dɔwɔwɔ me nye:

- Tɔtrɔ siwo wɔa nudzɔdzɔ la ate ŋu adze le beta ɖesiaɖe me. Àte ŋu axɔ data directory la ɖa eye nàgbugbɔe adze egɔme.
- Womekɔ `zcashd` gakotoku RPC ɖesiaɖe ɖe mɔ o.
- Mɔnu siwo le RPC aɖewo si woɖo ɖe mɔ la sɔ kple `zcashd` o. Dɔwɔƒe siwo zãa wo la ele be woaxlẽ [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Woɖoa crates la ŋu dɔ, eye womekpɔ wo katã ŋu nyuie o.
- Zallet **menye** Rust library o. Mewɔa ŋugbedodo aɖeke o ne èɖo eŋu abe library ene.

De dzesiwo ɖe [GitHub issues](https://github.com/zcash/zallet/issues/new) alo `#wallet-dev` channel le [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Woɖo ɖoɖo be stable ƒe akpa si kplɔe ɖo ava ɖo esime RPC ƒe mɔnu si wodi la va li. Esi va eme la, woabia amesiwo zãe be woatrɔ yì zã Zallet ƒe mɔnuwo, siwo dome mɔnu tɔtrɔ si woŋlɔ ɖe nuŋlɔɖi me hã le.

---

## Ƒomevi ƒe ɖoɖo

Woɖe Zallet ɖe Cargo workspaces me be chain backend ɖesiaɖe nate ŋu akpɔ eya ŋutɔ ƒe dependency graph ŋu. Esi wòva v0.1.0-beta.4 me la, zebra backend koe wòle eme.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Executable eve la ʋua `wallet.db` ma ke. Se v0.1.0-beta.3 me la, `zallet-zaino` backend hã nɔ eme. Ne wò `zallet.toml` gblɔ be `backend = "zaino"` la, trɔe wòazu `backend = "zebra"`. Womehiã be woatrɔ gakotoku ƒe database o, eye woate ŋu atutu `zaino` ƒe folder si le data directory la me.

Zebra backend la xlẽ `zebrad` ƒe state database la tso eɖokui me, eya ta ehiã be `zebrad` si woɖo kple `indexer` feature kple eƒe state directory nanɔ **dɔwɔƒe ɖeka dzi**. Zallet si le container ɖeka me eye wòdo go ɖe `zebrad` si le container bubu me to network dzi la menye ɖoɖo si woɖo mɔ na o, vaseɖe esime network-only backend va ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Dɔwɔwɔ ƒe ɖoɖo si xɔa zi geɖe:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet nye **ɣaɣla dzesi ŋɔŋlɔ blibo ƒe gakotoku**: ebu be dzesi ŋɔŋlɔ si le afima la kpɔa ɖoɖo ŋu. Menye light client o. Gakotoku siwo zãa nyatakaka suewo kple compact-block serverwo la, kpɔ [Zaino](/zcash-tech/zaino) kple [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Zcash Foundation ƒe [Z3](https://github.com/ZcashFoundation/z3) compose stack la zãa Zebra + Zallet ɖekakpui, eye wòate ŋu atsɔ Zaino si le ɖeɖeŋu me hã ana light clients siwo tso didi me. Eƒe images si woɖo ɖe ɖoɖo la do ŋgɔ na NU7 kple Zallet beta.4: kpɔ [Z3 Stack](Z3_Stack.md) hafi nàzãe.

---

## Accounts, gaɖoƒe ƒe dzesiwo kple safuiwo

Woɖo Zallet ɖe ZIP 32 accounts ŋu, menye `zcashd` ƒe account ɖeka si le eme le eɖokui me o.

- Gakotoku (wallet) ate ŋu akpɔ **BIP 39 ŋkɔɖoɖowo geɖe**. Ŋkɔɖoɖo ɖesiaɖe nye spend root si le eɖokui, eye **seed fingerprint** (`zip32seedfp1…`) ɖea eŋu.
- **Akɔntawo** tsoa seed me, kple ZIP 32 akɔnta index. Le Zallet instance ɖeka me la, woawo hã le **UUID** si wòawo ŋutɔ tɔ. Akɔnta ƒe identity si ate ŋu akplɔa yi afi bubu nye `(seedfp, account index)`.
- Gaɖoƒe ƒe dzesiwo nye **ZIP 316 Unified Addresses**, siwo wɔna kple `z_getaddressforaccount`. Akɔnta ɖeka ate ŋu asi gaɖoƒe ƒe dzesi geɖe siwo le diversification nu; ɣaɣla receiverwo mate ŋu akpɔ ɖoɖonu dzi be wòawɔ kadodo.
- Gazazãsafui siwo wòtsɔ kpe ɖe eme (`z_importkey`) kple gaɖoƒe ƒe dzesi siwo wòle ŋku ɖe wo ŋu ko (`z_importaddress`) zu UUID akɔntawo, siwo mnemonic aɖeke mekpɔ wo.
- Wòate ŋu aɖo nukpɔsafuiwo ɖa eye nàxɔ wo (`z_exportviewingkey`, `z_importviewingkey`), siwo dome Unified full viewing keys kple incoming viewing keys hã le.

Womeɖo `getnewaddress` ɖe mɔ o. Zã `z_getnewaccount` kple `z_getaddressforaccount`.

Ne `keystore.require_backup` le dɔ me (eƒe nɔnɔme si trɔ tso `zcashd` ƒe `walletrequirebackup` me), Zallet meɖea mɔ be woatsɔ mnemonic si ƒe backup meɖo kpɔkpɔ o ƒoa spend authority yeye o.

---

## ɣaɣlaŋlɔŋlɔ kple backupwo

Woɣla safui ƒe nuwo **aa**. Mɔ aɖeke mele si me womeɣla nuwo o, eye `encryptwallet` RPC aɖeke mele o — womeɖo `zcashd` method la ŋu dɔ kpɔ kpɔ o.

- Setup wɔa **age** identity, eƒe mɔ si wòtsɔna le edzi nye `{datadir}/encryption-identity.txt`.
- Woɖoa mnemonics kple spending keys si woŋlɔ kpe ɖe eme abe age ciphertexts ene le `wallet.db`.
- Database ƒe akpa bubu la **meɣla o**. Ne ame aɖe xɔ file la, ate ŋu axlẽ gaɖoɖoŋu, gaɖoƒe ƒe dzesiwo kple nukpɔsafuiwo.
- Wate ŋu aɖo identity la ɖe passphrase nu (`generate-encryption-identity -p`). Ɖe gakotoku la ɖe mɔ to `walletpassphrase` RPC dzi; ɖoe ɣaɣla to `walletlock`.
- Ne èbu identity file alo eƒe passphrase la, womagate ŋu axɔ spending keys la ake o. Wɔ identity la, mnemonic ɖesiaɖe, kple (ɣaɣla le eɖokui me) `wallet.db` ƒe copy si wòle la ƒe backup.

Ne Zallet le dɔwɔm la, tsɔ `wallet.db` ɖo asi me menye backup si le dedie o: SQLite ate ŋu atɔ. Esi v0.1.0-beta.4 va eme la, zã [`backup` ɖoɖo](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ewɔa snapshot si nye transaction ɖeka ƒe nu, wòkpɔa nu le eŋu, eye wòkpɔa gakotoku si le dɔwɔm alo si wotu ŋu. Ne èna directory la, etsɔa file la ƒe ŋkɔ `zallet-wallet-backup-<UTC time>.db`, eye megatsɔa nu ɖe file si li xoxo ŋu o. Ne gakotoku ƒe nuŋɔŋlɔ goglo (abe dzraɖoɖonu ƒe ɖoɖo ƒe dɔwɔwɔ ene) wògblẽa nu ɖe eme, eɖea asi le eme to ŋkeke ɖeɖe ɖe nɔƒe ɖe eme le dɔwɔwɔ ƒe ɣeyiɣi wu. Te ŋu agbugbɔe awɔ emegbe alo atɔ gakotoku la gbã. Backup la **mekpɔ age identity file la o**. Wɔ eƒe backup ɖe ɖeka me eye nàɖoe teƒe si me database backupwo le o, elabena ame si si wo eve la le la ate ŋu aɖe safuiwo ɣlaɣla ɖa.

---

## JSON-RPC

Zallet wɔa `zcashd` gakotoku RPCs ƒe akpa aɖe le HTTP dzi kple Basic auth. Dze ɖe loopback ŋu. Ne wòle zãm tso teƒe didi me la, zã encrypted tunnel. `rpc.allow_insecure_remote_bind` li, eye menye dedie o.

Tɔtrɔ vevi siwo le `zcashd` ŋu:

- Gaɖoɖoŋu ƒe nyatakaka le `getwalletinfo` la me kɔ o. Zã `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Adzɔwo zãa **ZIP 317**. `settxfee` aɖeke mele o.
- Wole spend si wowɔa ƒe dɔ la tsɔm ɖe **PCZTs** (Partially Created Zcash Transactions, ZIP 374) dzi. PCZT RPCs dze beta ƒe akpa me.
- **Sync lock** si nye dziɖuɖu si le wo katã ŋu ɖoɖoa balance kple spend RPCs ŋu, esime gakotoku la le ɖoɖo me alo wòtso reorg me (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Mɔnu siwo woɖe ɖa le nuŋɔŋlɔ me la dome le `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, kple `encryptwallet`. Woɖo mɔnu siwo ɖo wo teƒe la ɖe [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) me.

---

## Nu siwo wòhiã kple kuxi siwo nyawo

Tso [Zebra book ƒe axa si le Zallet](https://zebra.zfnd.org/user/zallet.html) ŋu:

- **Kpɔe be versionwo sɔ.** Zallet 0.1.0-beta.3 xlẽa database ƒe format 28, si Zebra 6.x ŋlɔna. Zebra 7.0.0 ŋlɔa format 29, eya ta beta.3 ƒe `zebra` backend mate ŋu axlẽ eƒe state o (Zebra ƒe upgrading guide gblɔ be `zaino` backend meɖe asi le eŋu o). NU7 hiã be Zebra nanye 7.0.0 alo esia ŋgɔ, eya ta kpɔ Zallet ƒe release notes be nànya Zebra version si woɖe mɔ na hafi nàɖe wo dometɔ ɖeka si ŋgɔ.
- **Dɔwɔƒe ma ke.** Zallet xlẽa zebrad ƒe cache directory la tso eɖokui me, eya ta ele be wòadɔ le dɔwɔƒe ma ke kple zebrad. Backend si tso teƒe didi me nye ɖoɖo si wodo ŋugbe ko ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Indexer ƒe nuwɔwɔ.** Ele be woaɖo zebrad kple `indexer` feature. Release binaries kple Docker images si woɖe ɖe go la mekpɔ feature ma o. Ne mele eme o la, Zallet dzea egɔme, gake exla spending-transaction index si me nu aɖeke mele o.
- **Dzra indexer la ɣaɣla.** Indexer gRPC service la meɖo dzesi aɖeke ɖe eŋu o. Dze ɖe loopback ŋu (book la zãa 127.0.0.1:8230, kple JSON-RPC le 127.0.0.1:8232).
- **Backends.** Book la gblɔ be, tso beta.3 megbe ƒe release la dzi la, Zebrae nye Zallet ƒe chain backend ɖeka. Zaino backend si ŋu woŋlɔ le afi sia la ku ɖe beta.3 kple esiwo do ŋgɔ ŋu.

---

## Dze egɔme

Mɔnu siwo wotsɔna yi install (Debian packages, Docker, release binaries) la le [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) me. Release archives ƒe ŋkɔwo nye `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, eye wotsɔa `zallet` kple `zallet-zebra` ɖe eme. Wode Docker images ɖe go abe `zodlinc/zallet` ene.

Gakotoku yeye ƒe mɔnu sue:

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

Dze `[indexer]` ɖe `zebrad` JSON-RPC ƒe endpoint si le afima dzi kple `validator_address`. Ehiã, eye wòmeɖoa localhost ɖe eme le eɖokui me o. Zebra backend hã hiã `[indexer.read_state_service]` kple `zebrad` 7.0.0 alo esia ŋgɔ, si woɖo kple `indexer` feature, eye eƒe state directory le dɔwɔƒe ma ke dzi, ale be Zallet ate ŋu axlẽ chain ƒe state la tso eɖokui me. `indexer.db_path` ɖo Zaino backend si wotso ɖa la ko; woɖoa fifia ɖa kple ŋugbedodo.

Wate ŋu awɔ images si wòate ŋu agbugbɔ awɔ ɖe ɖoɖo ma ke me kple [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make).

---

## Trɔtrɔ tso zcashd

Dzra `zcashd` datadir la ɖo, vaseɖe esime èkpɔ gaɖoɖoŋuwo ta eye nèkpɔ restore ƒe dɔwɔwɔ ŋu kpɔ.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` le build siwo zãa `zcashd-import` feature ko me. Ne woaxlẽ `wallet.dat` la, ehiã `db_dump` tso **Berkeley DB 6.2** me, eye eyae nye version si `zcashd` zã.

Dɔwɔla ƒe nyawo siwo dze mɔ nu: [Migration Guide: zcashd to Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Ale si Zallet le software bubuwo gbɔ

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nu kae nye | ɣaɣla dzesi ŋɔŋlɔ blibo ƒe RPC gakotoku | Gakotoku server si ɣaɣla va ŋgɔ | Gakotoku si woɖo na amewo | Gbegbɔgblɔ ɖi ƒe dzesi ŋɔŋlɔ | Indexer / lightwalletd teƒe zɔla |
| Nu kae wòɖo teƒe | `zcashd` ƒe gakotoku | Menye `zcashd` clone si wòɖoa eƒe teƒe le edzi o | Telefon/dɔwɔƒe ƒe apps | `zcashd` dzesi ŋɔŋlɔ | `lightwalletd` |
| Local dzesi ŋɔŋlɔ hiãa? | Ee | Ee (Zebra si wòle ɖoɖo me) | Ao (light client) | Eyae nye dzesi ŋɔŋlɔ la | Ee |
| zcashd RPC sɔsɔ | Wòwɔe abe mɔ si le sɔsɔ ŋu ene | Akpa sue si wotia ɖeɖe ko | N/A | Akpa / Zakura sɔsɔ ƒe ɖoɖo | API bubu |
| Safui asikplɔɖoɖo | Dɔwɔla kpɔa safuiwo le `wallet.db` me | Server si seed ate ŋu agbugbɔe awɔ | Zãla ƒe device safuiwo | Gakotoku mele o | Safui aɖeke mele o |

Zallet kple **zecd** ate ŋu anɔ Zebra ŋgɔ. Tia Zallet ne ehiã be nàxɔ `z_*` ƒe gakotoku mɔnuwo kple mɔ si wòatsɔ atrɔ tso `wallet.dat`. Tia zecd ne èdi server si ɣaɣla va ŋgɔ, eye woɖe eme be menye `zcashd` clone o.

Consumer ƒe product bubu li le [zallet.io](https://www.zallet.io/), si zã ŋkɔ ma ke. App ma menye project sia o.

---

## Axa siwo sɔ kple esia

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, kple `zcashd` dzesi ŋɔŋlɔ si woɖe dɔwɔwɔ ŋu
- [Zebra Full Node](/zcash-tech/zebra-full-node) — dzesi ŋɔŋlɔ si Zallet ƒe backend si wòle ɖoɖo me ɖoa ŋku ɖe eŋu
- [Zakura Node](/zcash-tech/zakura-node) — dzesi ŋɔŋlɔ bubu si kpɔa ɖoɖo ŋu
- [Zaino](/zcash-tech/zaino) — indexer kple light-client server (beta.4 megbe menye Zallet backend o)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose stack
- [zecd](/zcash-tech/zecd) — gakotoku-server ƒe ɖoɖo bubu si le librustzcash dzi
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — ale si gakotoku siwo ɣaɣla dzraa ɖoɖonu la me
- [Viewing Keys](/zcash-tech/viewing-keys)

## Nyatakakawo

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet le GitHub](https://github.com/zcash/zallet) dzi
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC ƒe mɔnu tɔtrɔ](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ƒe mɔtrɔtrɔ ƒe mɔɖeɖe](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi ƒe mɔɖeɖe (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
