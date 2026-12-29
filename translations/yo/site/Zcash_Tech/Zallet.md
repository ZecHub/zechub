<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet jẹ́ Àpò Owó Zcash Nódù Kíkún tí a kọ ní Rust. Ó rọ́pò Àpò Owó tí a máa ń fi sínú `zcashd`. Lẹ́yìn tí `zcashd` dé ìdádúró ìtìlẹ́yìn rẹ̀ ní ọjọ́ 18 Oṣù Keje 2026 ní gíga Búlọ́ọ̀kù 3417100, a pín iṣẹ́ Ìfohùnṣọ̀kan àti ti Àpò Owó sí ọ̀tọ̀: **Zebra** tàbí **Zakura** ń fìdí chain múlẹ̀, **Zallet** sì ń tọ́jú àwọn kọ́kọ́rọ́, ń ṣàyẹ̀wò àwọn Ẹyọ-owó, ó sì ń ṣí JSON-RPC ti Àpò Owó síta.

Zallet wà ní **beta** lọ́wọ́lọ́wọ́. A kò tíì ṣe àyẹ̀wò rẹ̀ ní kíkún. Àwọn ìyípadà tó lè ba ìbámu jẹ́ lè mú kí o pa Àpò Owó rẹ rẹ́, kí o sì tún dá a sílẹ̀. Má ṣe lò ó gẹ́gẹ́ bí ibi ìtọ́jú owó ìṣelọ́pọ̀ fún iye ZEC ńlá láì ka àwọn ìkìlọ̀ ààbò inú [The Zallet Book](https://zcash.github.io/zallet/).

---

## TL;DR

- Zallet jẹ́ **Àpò Owó RPC Nódù Kíkún**, kì í ṣe Àpò Owó light alágbèéká, bẹ́ẹ̀ ni kì í ṣe nódù Ìfohùnṣọ̀kan.
- Ó rọ́pò apá Àpò Owó ti `zcashd`. Apá nódù ni [Zebra](/zcash-tech/zebra-full-node) tàbí [Zakura](/zcash-tech/zakura-node).
- A kọ ọ ní **Rust**, ó sì ní ìwé-àṣẹ méjì MIT / Apache-2.0; a ń tọ́jú rẹ̀ ní [zcash/zallet](https://github.com/zcash/zallet).
- Ẹ̀dà tuntun tí a tẹ̀ jáde: **v0.1.0-beta.4** (2 November 2026). Ó tẹ̀lé [NU7](NU7.md), ó sì nílò `zebrad` **7.0.0 tàbí tuntun jù bẹ́ẹ̀ lọ**.
- Ó ń ka dátà chain nípasẹ̀ backend kan ṣoṣo, **zebra**: `ReadStateService` lòdì sí àkójọpọ̀ state ti `zebrad` tó wà lórí kọ̀ǹpútà kan náà, pẹ̀lú JSON-RPC ti Zebra. A yọ backend Zaino kúrò ní v0.1.0-beta.4.
- Ó ṣí àkójọpọ̀ **JSON-RPC tó bá zcashd mu** sílẹ̀. Àwọn ọ̀nà kan yí padà; a mọ̀ọ́mọ̀ fi àwọn mìíràn sílẹ̀.
- A máa ń fi **age** ṣe Ìṣàmìpamọ́ àwọn ohun èlò kọ́kọ́rọ́ ní gbogbo ìgbà. Ìtàn Ìṣípò Owó, Àdírẹ́sì, àti viewing key wà ní gbangba nínú `wallet.db`.
- Ó ní àwọn binary méjì nínú àkójọpọ̀ ìfọwọ́sí kan: `zallet` (olùfilọ́lẹ̀) àti `zallet-zebra`. **Linux nìkan** ni a lè lò láti mú Àpò Owó bá dátà chain mu: kò sí backend chain tó ń ṣiṣẹ́ lórí macOS tàbí Windows síbẹ̀.
- `zallet backup` (tuntun ní beta.4) ya àwòrán ìpamọ́ tó dúró ṣinṣin ti Àpò Owó tó ń ṣiṣẹ́ tàbí tó ti dá iṣẹ́ dúró.
- Àwọn ìwé ìtọ́ni òṣìṣẹ́: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Why Zallet exists

`zcashd` kó nódù Ìfohùnṣọ̀kan tí a mú jáde láti Bitcoin Core àti Àpò Owó jọ sínú ìlànà kan. Irú àgbékalẹ̀ yẹn kò sí mọ́.

| Iṣẹ́ | Àkójọpọ̀ àtijọ́ | Àkójọpọ̀ lọ́wọ́lọ́wọ́ |
|------|-----------|---------------|
| Ìfohùnṣọ̀kan / P2P | `zcashd` | Zebra (`zebrad`) tàbí Zakura |
| Àpò Owó / kọ́kọ́rọ́ / ìwọ̀ntúnwọ̀nsì | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Olùtọ́ka light-client | `lightwalletd` | Zaino tàbí `lightwalletd` |

Pípa Àpò Owó sọ́tọ̀ kúrò nínú nódù túmọ̀ sí pé:

- A lè pààrọ̀ sọ́fítíwè nódù (Zebra sí Zakura) láì gbé kọ́kọ́rọ́ lọ sí ibòmíràn.
- Ṣíṣàyẹ̀wò Àpò Owó àti àṣẹ láti ná owó wà nínú ìlànà tí a lè ti mọ́lẹ̀ lọ́tọ̀.
- Ìtumọ̀ RPC lè dàgbà sí àwọn àkọọ́lẹ̀ ZIP 32, Unified Addresses, àti PCZTs dípò kí ó dúró lórí àwọn àṣìṣe kéékèèké `zcashd`.

Zallet ni Àpò Owó tí a ṣe fún àwọn olùṣiṣẹ́ tó ti ń lo `zcashd` tẹ́lẹ̀ gẹ́gẹ́ bí Àpò Owó hot, backend Ilé paṣípààrọ̀, faucet, tàbí Àpò Owó ìsanwó mining.

---

## Status

Zallet wà ní **beta**.

Ohun tí èyí túmọ̀ sí nígbà lílò rẹ̀:

- Àwọn ìyípadà tó lè ba ìbámu jẹ́ lè wá nínú beta èyíkéyìí. Ó lè di dandan fún ọ láti pa àkójọpọ̀ dátà rẹ rẹ́, kí o sì tún bẹ̀rẹ̀.
- Kì í ṣe gbogbo `zcashd` RPC Àpò Owó ni a ti gbé wọlé.
- Ìtumọ̀ àwọn ọ̀nà kan tí a gbé wọlé yàtọ̀ sí ti `zcashd`. Àwọn ìsopọ̀ gbọ́dọ̀ ka [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- A ṣì ń ṣe àgbékalẹ̀ àwọn crates, a kò sì tíì ṣe àyẹ̀wò wọn ní kíkún.
- Zallet **kì í ṣe** ìkàwé Rust. Kò sí ìdánilójú kankan tí o bá gbẹ́kẹ̀ lé e gẹ́gẹ́ bí ìkàwé.

Fi àbá ránṣẹ́ sí [GitHub issues](https://github.com/zcash/zallet/issues/new) tàbí sí ikanni `#wallet-dev` lórí [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A gbero ìpele stable ní ọjọ́ iwájú lẹ́yìn tí ojú-ọ̀nà RPC tí a fẹ́ bá ti wà. Nígbà náà, a ó retí pé àwọn olùpè yóò lọ sí àwọn ọ̀nà Zallet, títí kan àwọn ìyàtọ̀ ìtumọ̀ tí a ṣàkọsílẹ̀.

---

## Architecture

Zallet ti pín sí àwọn ibi iṣẹ́ Cargo kí backend chain kọ̀ọ̀kan lè tẹ̀lé àkójọpọ̀ ìgbẹ́kẹ̀lé tirẹ̀. Láti v0.1.0-beta.4 lọ, backend zebra nìkan ni a pèsè.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Àwọn binary méjèèjì ṣí `wallet.db` kan náà. Títí dé v0.1.0-beta.3, backend `zallet-zaino` tún wà. Bí `zallet.toml` rẹ bá sọ `backend = "zaino"`, yí i padà sí `backend = "zebra"`. Kò nílò láti ṣe ìṣípo dátà fún ibi ìpamọ́ Àpò Owó, a sì lè pa àpò `zaino` àtijọ́ tó wà nínú àkójọpọ̀ dátà rẹ rẹ́.

Backend zebra ń ka ibi ìpamọ́ state ti `zebrad` tààrà, nítorí náà ó nílò `zebrad` tí a kọ pẹ̀lú ẹ̀yà-ara `indexer` àti àkójọpọ̀ state rẹ̀ **lórí kọ̀ǹpútà kan náà**. Kò sí àgbékalẹ̀ tí a ṣe àtìlẹ́yìn fún níbi tí Zallet kan nínú àpótí kan ti ń bá `zebrad` inú àpótí mìíràn sọ̀rọ̀ lórí nẹ́tíwọ́ọ̀kì, títí backend tó ń lo nẹ́tíwọ́ọ̀kì nìkan yóò fi dé ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Àgbékalẹ̀ tí a sábà máa ń lò:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet jẹ́ **Àpò Owó Nódù Kíkún**: ó retí nódù agbègbè tó ń fọwọ́sí. Kì í ṣe light client. Fún àwọn Àpò Owó light àti àwọn sẹ́fà block kéékèèké, wo [Zaino](/zcash-tech/zaino) àti [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Àkójọpọ̀ compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) ń ṣiṣẹ́ Zebra + Zallet papọ̀, ó sì lè fi Zaino olómìnira kún un fún àwọn light client òde. Àwọn àwòrán rẹ̀ tí a ti dì mọ́ ti wà ṣáájú NU7 àti Zallet beta.4: wo [Z3 Stack](Z3_Stack.md) kí o tó lò ó.

---

## Accounts, addresses, and keys

A ṣe Zallet yí ká àwọn àkọọ́lẹ̀ ZIP 32, kì í ṣe àkọọ́lẹ̀ kan ṣoṣo tí `zcashd` lò láì sọ ọ́ ní pàtó.

- Àpò Owó kan lè ní **ọ̀pọ̀ gbólóhùn ìrántí BIP 39**. Gbólóhùn ìrántí kọ̀ọ̀kan jẹ́ gbòǹgbò ìnáwó òmìnira, a sì ń dá a mọ̀ nípasẹ̀ **ìka-ẹ̀yìn irúgbìn** (`zip32seedfp1…`).
- A máa ń gba **Àkọọ́lẹ̀** láti inú irúgbìn pẹ̀lú atọ́ka àkọọ́lẹ̀ ZIP 32 kan. Nínú àpẹẹrẹ Zallet kan náà, wọ́n tún ní **UUID** agbègbè. Ìdánimọ̀ àkọọ́lẹ̀ tó ṣeé gbé lọ ni `(seedfp, account index)`.
- Àwọn Àdírẹ́sì jẹ́ **Unified Addresses ZIP 316**, tí a dá pẹ̀lú `z_getaddressforaccount`. Àkọọ́lẹ̀ kan lè ní ọ̀pọ̀ Àdírẹ́sì onírúurú; kò ṣeé so àwọn olùgbà shielded pọ̀ mọ́ra lórí chain.
- Spending key tí a kó wọlé (`z_importkey`) àti Àdírẹ́sì tí a ń ṣọ́ nìkan (`z_importaddress`) di àwọn àkọọ́lẹ̀ UUID tí kò sí gbólóhùn ìrántí tó bo.
- A lè kó viewing key jáde kí a sì kó wọn wọlé (`z_exportviewingkey`, `z_importviewingkey`), títí kan unified full viewing key àti incoming viewing key.

A kò tíì ṣe `getnewaddress`. Lo `z_getnewaccount` àti `z_getaddressforaccount`.

Bí `keystore.require_backup` bá wà ní títan (ọ̀nà tí a ṣíṣe àtúnṣe fún `zcashd`’s `walletrequirebackup`), Zallet kọ̀ láti gba àṣẹ ìnáwó tuntun láti inú gbólóhùn ìrántí tí a kò tíì jẹ́rìí sí àfikún rẹ̀.

---

## Encryption and backups

A máa ń fi **Ìṣàmìpamọ́** bo àwọn ohun èlò kọ́kọ́rọ́ ní **gbogbo ìgbà**. Kò sí ipò tí kò ní Ìṣàmìpamọ́, kò sì sí RPC `encryptwallet` — ọ̀nà `zcashd` yẹn kò tíì ní àtìlẹ́yìn ní kíkún rí.

- Ìṣètò ṣẹ̀dá ìdánimọ̀ **age**, ọ̀nà àkójọpọ̀ àiyipada ni `{datadir}/encryption-identity.txt`.
- A máa ń tọ́jú àwọn gbólóhùn ìrántí àti spending key tí a kó wọlé gẹ́gẹ́ bí age ciphertext nínú `wallet.db`.
- A kò fi Ìṣàmìpamọ́ bo ìyókù ibi ìpamọ́ dátà. Ẹnikẹ́ni tó bá rí fáìlì náà lè ka ìtàn, Àdírẹ́sì àti viewing key.
- A lè fi ọ̀rọ̀ aṣínà dì ìdánimọ̀ mọ́lẹ̀ (`generate-encryption-identity -p`). Ṣí i pẹ̀lú RPC `walletpassphrase`; ti i pẹ̀lú `walletlock`.
- Bí o bá pàdánù fáìlì ìdánimọ̀ tàbí ọ̀rọ̀ aṣínà rẹ̀, kò ṣeé tún rí spending key gbà. Ṣe àfikún ìdánimọ̀, gbogbo gbólóhùn ìrántí, àti (lọ́tọ̀, pẹ̀lú Ìṣàmìpamọ́) ẹ̀dà `wallet.db` èyíkéyìí tí o bá tọ́jú.

Pípa `wallet.db` mọ́ ní ọwọ́ nígbà tí Zallet ṣì ń ṣiṣẹ́ kì í ṣe àfikún tó léwu: SQLite lè ya. Láti v0.1.0-beta.4, lo àṣẹ [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ó ń kọ àwòrán ìpamọ́ tí ó bá Ìṣípò Owó mu, tí a sì ti ṣàyẹ̀wò ìdúróṣinṣin rẹ̀, bóyá Àpò Owó ń ṣiṣẹ́ tàbí ó ti dá iṣẹ́ dúró. Tí o bá fún un ní àkójọpọ̀ kan, ó máa ń pe fáìlì náà ní `zallet-wallet-backup-<UTC time>.db`, kò sì ní kọ sórí fáìlì tó ti wà tẹ́lẹ̀ láé. Tí kíkọ Àpò Owó lọ́pọ̀ ìgbà (fún àpẹẹrẹ, nígbà ìmúṣiṣẹpọ̀ àkọ́kọ́) bá ń mú kí ẹ̀dà náà tún bẹ̀rẹ̀ léraléra, ó máa jáwọ́ pẹ̀lú ìkìlọ̀ lẹ́yìn ìṣẹ́jú mẹ́wàá: tún gbìyànjú lẹ́yìn náà tàbí dá Àpò Owó dúró kọ́kọ́. Àfikún náà **kò ní** fáìlì ìdánimọ̀ age. Ṣe àfikún rẹ̀ lẹ́ẹ̀kan, kí o sì tọ́jú rẹ̀ lọ́tọ̀ sí àwọn àfikún ibi ìpamọ́ dátà, nítorí ẹnikẹ́ni tó bá ní àwọn méjèèjì lè tú àwọn kọ́kọ́rọ́ náà.

---

## JSON-RPC

Zallet ń ṣe àkójọpọ̀ kan lára àwọn RPC Àpò Owó `zcashd` lórí HTTP pẹ̀lú ìfìdájú Basic. So ó mọ́ loopback. Lílò rẹ̀ láti ọ̀nà jíjìn yẹ kí ó gba ọ̀nà eefin tí a fi Ìṣàmìpamọ́ bò. `rpc.allow_insecure_remote_bind` wà, kò sì léwu.

Àwọn ìyàtọ̀ pàtàkì sí `zcashd`:

- Àwọn pápá ìwọ̀ntúnwọ̀nsì lórí `getwalletinfo` ṣófo. Lo `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Owó Nẹ́tíwọ́ọ̀kì ń tẹ̀lé **ZIP 317**. Kò sí `settxfee`.
- Ìkọ́lé ìnáwó ń lọ sí lílo **PCZTs** (Àwọn Ìṣípò Owó Zcash tí a ṣẹ̀dá lápá kan, ZIP 374). Àwọn RPC PCZT dé nínú àwọn beta.
- **Ìdènà ìmúṣiṣẹpọ̀** gbogbogbòò ń dí àwọn RPC ìwọ̀ntúnwọ̀nsì àti ìnáwó lọ́wọ́ nígbà tí Àpò Owó bá ń kó dátà tuntun wọlé tàbí ń bọ̀ sípò lẹ́yìn ìyípadà reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Àwọn ọ̀nà tí a mọ̀ọ́mọ̀ yọ kúrò pẹ̀lú `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` àti `encryptwallet`. A ti tò àwọn ọ̀nà àfidípò sí inú [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requirements and known issues

Láti ojú-ewé ìwé [Zebra nípa Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Bá àwọn ẹ̀dà mu.** Zallet 0.1.0-beta.4 tẹ̀lé NU7, backend `zebra` rẹ̀ sì nílò zebrad 7.0.0 tàbí tuntun jù bẹ́ẹ̀ lọ ([release notes](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Àwọn beta àtijọ́ (0.1.0-beta.3) ń ka ọ̀nà ìfipamọ́ dátà 28, èyí tí Zebra 6.x ń kọ, wọn kò sì lè ka state ọ̀nà 29 tí Zebra 7.0.0 ń kọ.
- **Lórí kọ̀ǹpútà kan náà.** Zallet ń ka àkójọpọ̀ cache ti zebrad tààrà, nítorí náà ó gbọ́dọ̀ ṣiṣẹ́ lórí kọ̀ǹpútà kan náà pẹ̀lú zebrad. Backend jíjìn jẹ́ àbá lásán ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Ìkọ́lé indexer.** A gbọ́dọ̀ kọ zebrad pẹ̀lú ẹ̀yà-ara `indexer`. Àwọn binary ìtújáde àti àwọn àwòrán Docker tí a tẹ̀ jáde kò ní í. Bí kò bá sí ẹ̀yà-ara yìí, Zallet á bẹ̀rẹ̀, ṣùgbọ́n yóò ka àtọ́ka ìṣípò owó ìnáwó tó ṣófo.
- **Pa indexer mọ́ ní àdáni.** Iṣẹ́ gRPC indexer kò ní ìfìdájú. So ó mọ́ loopback (ìwé náà lo 127.0.0.1:8230, pẹ̀lú JSON-RPC lórí 127.0.0.1:8232).
- **Àwọn backend.** Láti 0.1.0-beta.4 lọ, Zebra ni backend chain kan ṣoṣo ti Zallet. A ti yọ backend Zaino kúrò.

---

## Getting started

Àwọn ọ̀nà ìfìsílẹ̀ òṣìṣẹ́ (àwọn àpò Debian, Docker, àwọn binary ìtújáde) wà nínú [installation guide](https://zcash.github.io/zallet/guide/installation/index.html). Orúkọ àwọn àkójọpọ̀ ìtújáde ni `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, wọ́n sì ní `zallet` àti `zallet-zebra`. A tẹ àwọn àwòrán Docker jáde gẹ́gẹ́ bí `zodlinc/zallet`.

Ọ̀nà kúkúrú láti ṣẹ̀dá Àpò Owó tuntun:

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

Sọ fún `[indexer]` láti lo ibi ìkẹyìn JSON-RPC agbègbè ti `zebrad` pẹ̀lú `validator_address`. Ó ṣe pàtàkì, kò sì ní localhost gẹ́gẹ́ bí àiyipada. Backend zebra tún nílò `[indexer.read_state_service]` àti `zebrad` 7.0.0 tàbí tuntun jù bẹ́ẹ̀ lọ, tí a kọ pẹ̀lú ẹ̀yà-ara `indexer`, tí àkójọpọ̀ state rẹ̀ sì wà lórí kọ̀ǹpútà kan náà, kí Zallet lè ka state chain tààrà. `indexer.db_path` ṣètò backend Zaino tí a ti yọ kúrò nìkan: a ò ka á mọ́ báyìí, ìkìlọ̀ sì máa ń jáde.

A lè kọ àwọn àwòrán tí a lè tún ṣe pẹ̀lú [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, ibi ìpamọ́ àwòrán containerd, GNU Make).

---

## Migrating from zcashd

Pa àkójọpọ̀ dátà `zcashd` àtijọ́ mọ́ títí tí o fi jẹ́rìí sí ìwọ̀ntúnwọ̀nsì, tí o sì ti dán ìmúpadàbọ̀sípò wò.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` wà nínú àwọn ìkọ́lé tó ní ẹ̀yà-ara `zcashd-import` nìkan. Kíkà `wallet.dat` nílò `db_dump` láti inú **Berkeley DB 6.2**, ẹ̀dà tí `zcashd` lò.

Àwọn àkọsílẹ̀ ìgbésẹ̀-fún-ìgbésẹ̀ fún olùṣiṣẹ́: [Migration Guide: zcashd sí Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## How Zallet relates to other software

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ohun tó jẹ́ | Àpò Owó RPC Nódù Kíkún | Sẹ́fà Àpò Owó tó gbé shielded sí iwájú | Àwọn Àpò Owó fún àwọn olùlò | Nódù Ìfohùnṣọ̀kan | Indexer / àfidípò lightwalletd |
| Ohun tó rọ́pò | Àpò Owó `zcashd` | Kì í ṣe ẹ̀dà `zcashd` tí a lè fi dípò rẹ̀ tààrà | Àwọn àpù alágbèéká/kọ̀ǹpútà | Nódù `zcashd` | `lightwalletd` |
| Nódù agbègbè nílò | Béẹ̀ ni | Béẹ̀ ni (Zebra ní àiyipada) | Rárá (light client) | Òun fúnra rẹ̀ ni nódù | Béẹ̀ ni |
| Ìbámu RPC zcashd | A ṣe é gẹ́gẹ́ bí ọ̀nà ìbámu | Àkójọpọ̀ kékeré tí a yàn nìkan | Kò kan | Ìbámu apá kan / ipò ìbámu Zakura | API tó yàtọ̀ |
| Irú ìtọ́jú kọ́kọ́rọ́ | Olùṣiṣẹ́ ló ní kọ́kọ́rọ́ inú `wallet.db` | Sẹ́fà tí a lè gba padà pẹ̀lú irúgbìn | Kọ́kọ́rọ́ ẹ̀rọ olùlò | Kò sí Àpò Owó | Kò sí kọ́kọ́rọ́ |

Zallet àti **zecd** lè wà níwájú Zebra. Yan Zallet bí o bá nílò ojú-ọ̀nà Àpò Owó `z_*` àti ọ̀nà ìṣípadà láti `wallet.dat`. Yan zecd bí o bá fẹ́ sẹ́fà tó gbé shielded sí iwájú, tí kì í ṣe ẹ̀dà `zcashd` ní pàtó.

---

## Related pages

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, àti nódù `zcashd` tí a ti fẹ̀yìn tì
- [Zebra Full Node](/zcash-tech/zebra-full-node) — backend àiyipada tí nódù Zallet ń kà
- [Zakura Node](/zcash-tech/zakura-node) — nódù ìfọwọ́sí mìíràn
- [Zaino](/zcash-tech/zaino) — indexer àti sẹ́fà light-client (kò tún jẹ́ backend Zallet láti beta.4)
- [Z3 Stack](Z3_Stack.md) — àkójọpọ̀ compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — àgbékalẹ̀ sẹ́fà Àpò Owó mìíràn lórí librustzcash
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — bí àwọn Àpò Owó shielded ṣe ń ṣàyẹ̀wò chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Resources

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet lórí GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ìtumọ̀ JSON-RPC tí a yí padà](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ìtọ́sọ́nà ìṣípo](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Ìtọ́sọ́nà Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (àkójọpọ̀ compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
