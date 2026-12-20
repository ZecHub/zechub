<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zallet

Zallet jẹ́ Àpò Owó nódù kíkún Zcash tí a kọ sínú Rust. Ó rọ́pò Àpò Owó tí a máa ń fi sínú `zcashd` tẹ́lẹ̀. Lẹ́yìn tí `zcashd` dé ìdádúró End-of-Support rẹ̀ ní 18 July 2026 ní gíga Búlọ́ọ̀kù 3417100, a pín iṣẹ́ Ìfohùnṣọ̀kan àti ti Àpò Owó sí ọ̀tọ̀: **Zebra** tàbí **Zakura** ló ń fọwọ́sí chain náà, **Zallet** sì ń tọ́jú kọ́kọ́rọ́, ṣàyẹ̀wò Ẹyọ-owó, ó sì ń ṣí JSON-RPC Àpò Owó síta.

Zallet ṣì wà ní **beta** lọ́wọ́lọ́wọ́. A kò tíì ṣe àyẹ̀wò rẹ̀ ní kíkún. Àwọn ìyípadà tó lè ba ohun jẹ́ lè mú kí o pa Àpò Owó rẹ rẹ́ kí o sì tún dá a sílẹ̀. Má ṣe lò ó gẹ́gẹ́ bí ibi ìtọ́jú ZEC púpọ̀ fún iṣẹ́ gidi láì kọ́kọ́ ka àwọn ìkìlọ̀ ààbò inú [Ìwé Zallet](https://zcash.github.io/zallet/).

---

## Ní ṣókí

- Zallet jẹ́ **Àpò Owó full-node RPC**, kì í ṣe Àpò Owó alágbèéká light wallet, bẹ́ẹ̀ ni kì í ṣe nódù Ìfohùnṣọ̀kan.
- Ó rọ́pò apá Àpò Owó ti `zcashd`. Apá nódù náà ni [Zebra](/zcash-tech/zebra-full-node) tàbí [Zakura](/zcash-tech/zakura-node).
- A kọ ọ́ ní **Rust**, a sì fún un ní ìwé-àṣẹ méjì MIT / Apache-2.0; a ń bójú tó o ní [zcash/zallet](https://github.com/zcash/zallet).
- Ẹ̀dà tuntun tó jáde: **v0.1.0-beta.4** (2 November 2026). Ó tẹ̀lé [NU7](NU7.md), ó sì nílò `zebrad` **7.0.0 tàbí tuntun sí i**.
- Ó ń ka dátà chain nípasẹ̀ ẹ̀rọ ẹ̀yìn kan ṣoṣo, **zebra**: `ReadStateService` lórí àkójọpọ̀ ipò ti `zebrad` kan tó wà lórí kọ̀ǹpútà agbàlejò kan náà, pẹ̀lú JSON-RPC ti Zebra. A yọ ẹ̀rọ ẹ̀yìn Zaino kúrò ní v0.1.0-beta.4.
- Ó ń ṣí àkójọpọ̀ àwọn ọ̀nà **JSON-RPC tó bá zcashd mu** síta. Àwọn ọ̀nà kan yí padà; a mọ̀ọ́mọ̀ fi àwọn kan sílẹ̀.
- A máa ń fi **age** ṣe ìṣàmìpamọ́ gbogbo ohun èlò kọ́kọ́rọ́. Àkọsílẹ̀ ìtàn Ìṣípò Owó, àwọn Àdírẹ́sì àti viewing keys wà ní gbangba nínú `wallet.db`.
- Ó ní fáìlì ètò méjì nínú àpò ìpamọ́ kan tí a fọwọ́ sí: `zallet` (olùfilọ́lẹ̀) àti `zallet-zebra`. **Linux nìkan** ló lè ṣiṣẹ́ láti mú Àpò Owó bá chain mu: kò sí ẹ̀rọ ẹ̀yìn chain tó ń ṣiṣẹ́ lórí macOS tàbí Windows síbẹ̀.
- `zallet backup` (tuntun ní beta.4) ń ya àwòrán ìpamọ́ tó péye ti Àpò Owó tó ń ṣiṣẹ́ tàbí tí a ti dá dúró.
- Àwọn ìwé ìtọ́sọ́nà òṣìṣẹ́: [Ìwé Zallet](https://zcash.github.io/zallet/).

---

## Ìdí tí Zallet fi wà

`zcashd` kó nódù Ìfohùnṣọ̀kan tó wá láti Bitcoin Core àti Àpò Owó jọ sínú ìlànà kan. Irú ìṣètò yẹn ti parí.

| Iṣẹ́ | Ìṣètò àtijọ́ | Ìṣètò lọ́wọ́lọ́wọ́ |
|------|-----------|---------------|
| Ìfohùnṣọ̀kan / P2P | `zcashd` | Zebra (`zebrad`) tàbí Zakura |
| Àpò Owó / kọ́kọ́rọ́ / ìwọ̀ntúnwọ̀nsì | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Olùtọ́kasí light-client | `lightwalletd` | Zaino tàbí `lightwalletd` |

Pípa Àpò Owó sọ́tọ̀ kúrò lọ́dọ̀ nódù túmọ̀ sí pé:

- A lè pààrọ̀ sọ́fítíwè nódù (Zebra sí Zakura) láì gbé àwọn kọ́kọ́rọ́ lọ.
- Ṣíṣàyẹ̀wò Àpò Owó àti àṣẹ láti ná owó wà nínú ìlànà kan tí a lè ti pa mọ́ lọ́tọ̀.
- Àwọn ìlànà RPC lè tẹ̀síwájú sí ZIP 32 accounts, Unified Addresses àti PCZTs dípò kí wọ́n dúró lórí àwọn àjèjì `zcashd`.

Zallet ni Àpò Owó tí a ṣe fún àwọn olùṣiṣẹ́ tí wọ́n ti máa ń lo `zcashd` tẹ́lẹ̀ gẹ́gẹ́ bí Àpò Owó hot wallet, ẹ̀rọ ẹ̀yìn Ilé paṣípààrọ̀, faucet tàbí Àpò Owó ìsanwó mining.

---

## Ipò

Zallet wà ní **beta**. A ṣe àkọsílẹ̀ Zallet v0.1.0-beta.2 (July 28, 2026) gẹ́gẹ́ bí èyí tó lè ṣiṣẹ́ pẹ̀lú Ironwood nínú àtòjọ ìtọ́pa Àpò Owó ti [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Bẹ́ẹ̀ ni àtòjọ ìtọ́pa náà tàbí Ìwé Zallet kò mẹ́nuba NU7.

Ohun tí èyí túmọ̀ sí ní ti gidi:

- Àwọn ìyípadà tó lè ba ohun jẹ́ lè wáyé nínú beta èyíkéyìí. Ó lè di dandan kí o pa àkójọpọ̀ dátà rẹ́ kí o sì tún bẹ̀rẹ̀.
- Kì í ṣe gbogbo RPC Àpò Owó `zcashd` ni a ti gbé wá.
- Ìtumọ̀ àwọn ọ̀nà kan tí a gbé wá yàtọ̀ sí ti `zcashd`. Àwọn ètò tó bá a ṣiṣẹ́ gbọ́dọ̀ ka [ojú-ewé ìyàtọ̀ ìtumọ̀](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Àwọn crates ṣì wà lábẹ́ ìdàgbàsókè, a kò sì tíì ṣe àyẹ̀wò wọn ní kíkún.
- Zallet **kì í ṣe** ìkàwé Rust. Kò sí ìlérí kankan tí o bá gbára lé e gẹ́gẹ́ bí ìkàwé.

Fi èrò rẹ ránṣẹ́ sí àwọn ìṣòro [GitHub](https://github.com/zcash/zallet/issues/new) tàbí sí ikanni `#wallet-dev` lórí [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A ti ṣètò láti dé ìpele stable lẹ́yìn náà nígbà tí gbogbo ojú-ọ̀nà RPC tí a fẹ́ bá ti wà. Nígbà náà, a ó retí pé àwọn olùpè yí padà sí àwọn ọ̀nà Zallet, títí kan àwọn ìyàtọ̀ ìtumọ̀ tí a ṣàkọsílẹ̀.

---

## Ìṣètò ìmọ̀-ẹ̀rọ

Zallet pín sí àwọn ibi iṣẹ́ Cargo kí ẹ̀rọ ẹ̀yìn chain kọ̀ọ̀kan lè tẹ̀lé àwòrán ìgbẹ́kẹ̀lé tirẹ̀. Láti v0.1.0-beta.4 lọ, ẹ̀rọ ẹ̀yìn zebra nìkan ni a ń pèsè.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Àwọn fáìlì ètò méjèèjì ṣí `wallet.db` kan náà. Títí dé v0.1.0-beta.3, ẹ̀rọ ẹ̀yìn `zallet-zaino` náà wà. Bí `zallet.toml` rẹ bá sọ `backend = "zaino"`, yí i padà sí `backend = "zebra"`. Kò sí ìṣípò tí a nílò fún ibi ìpamọ́ dátà Àpò Owó; a sì lè pa fódà `zaino` àtijọ́ rẹ́ nínú àkójọpọ̀ dátà.

Ẹ̀rọ ẹ̀yìn zebra ń ka ibi ìpamọ́ ipò ti `zebrad` tààrà, nítorí náà ó nílò `zebrad` tí a kọ pẹ̀lú ẹ̀yà-ara `indexer` àti àkójọpọ̀ ipò rẹ̀ **lórí kọ̀ǹpútà agbàlejò kan náà**. Kò sí ìṣètò tí a ṣe àtìlẹ́yìn fún níbi tí Zallet kan bá ń bá `zebrad` kan sọ̀rọ̀ lórí nẹ́tíwọ́ọ̀kì láti inú àpótí mìíràn títí tí ẹ̀rọ ẹ̀yìn tó ń lo nẹ́tíwọ́ọ̀kì nìkan yóò fi dé ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Ìgbékalẹ̀ tí a sábà máa ń lò:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet jẹ́ **Àpò Owó full-node**: ó retí pé nódù ìmúdájú kan wà ní agbègbè. Kì í ṣe light client. Fún àwọn Àpò Owó light wallets àti àwọn sẹ́ẹ̀lì ìpèsè compact-block, wo [Zaino](/zcash-tech/zaino) àti [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes).

Àkójọpọ̀ Zcash Foundation ti [Z3](https://github.com/ZcashFoundation/z3) ń ṣiṣẹ́ Zebra + Zallet papọ̀, pẹ̀lú Zaino olómìnira tí a lè lò fún àwọn light clients òde. Àwọn àwòrán rẹ̀ tí a ti dì mọ́ ẹ̀dà kan ti ṣáájú NU7 àti Zallet beta.4: wo [Ìṣètò Z3](Z3_Stack.md) kí o tó lò ó.

---

## Àwọn accounts, Àdírẹ́sì àti kọ́kọ́rọ́

A ṣe Zallet lórí àwọn accounts ZIP 32, kì í ṣe account kan ṣoṣo tí a fi pamọ́ sínú `zcashd`.

- Àpò Owó kan lè ní **ọ̀pọ̀ àwọn ọ̀rọ̀ ìrántí BIP 39**. Ọ̀rọ̀ ìrántí kọ̀ọ̀kan jẹ́ gbòǹgbò ìnáwó olómìnira, tí a fi **ìdámọ̀ràn ìka irúgbìn** (seed fingerprint) dá mọ̀ (`zip32seedfp1…`).
- A ń yọ **Accounts** jáde láti inú irúgbìn nípa lílo nọ́ńbà atọ́ka account ZIP 32. Nínú àpẹẹrẹ Zallet kan, wọ́n tún ní **UUID** agbègbè. Ìdámọ̀ràn account tó ṣeé gbé lọ ni `(seedfp, account index)`.
- Àwọn Àdírẹ́sì jẹ́ **Àdírẹ́sì Iṣọ̀kan ZIP 316**, tí a ṣẹ̀dá pẹ̀lú `z_getaddressforaccount`. Account kan lè ní ọ̀pọ̀ Àdírẹ́sì tó yàtọ̀; a kò lè so àwọn olùgbà shielded pọ̀ mọ́ ara wọn lórí chain.
- Àwọn spending keys tí a kó wọlé (`z_importkey`) àti àwọn Àdírẹ́sì tí a ń ṣọ́ nìkan (`z_importaddress`) di àwọn accounts UUID tí kò sí ọ̀rọ̀ ìrántí tó bo.
- A lè kó viewing keys jáde tàbí kó wọn wọlé (`z_exportviewingkey`, `z_importviewingkey`), títí kan unified full viewing keys àti incoming viewing keys.

A kò tíì ṣe `getnewaddress`. Lo `z_getnewaccount` àti `z_getaddressforaccount`.

Bí `keystore.require_backup` bá wà ní títan (fọ́ọ̀mù tí a ṣíṣípò ti `zcashd` `walletrequirebackup`), Zallet kọ̀ láti yọ àṣẹ ìnáwó tuntun jáde láti inú ọ̀rọ̀ ìrántí tí a kò tíì fìdí àfikún rẹ̀ múlẹ̀.

---

## Ìṣàmìpamọ́ àti àwọn àfikún ìpamọ́

A máa ń ṣe ìṣàmìpamọ́ ohun èlò kọ́kọ́rọ́ **nígbà gbogbo**. Kò sí ọ̀nà tí kò ní ìṣàmìpamọ́, kò sì sí RPC `encryptwallet` — a kò tíì ṣe àtìlẹ́yìn fún ọ̀nà `zcashd` náà ní kíkún rí.

- Ìṣètò ń ṣẹ̀dá ìdánimọ̀ age kan, ọ̀nà àìyípadà rẹ̀ sì ni `{datadir}/encryption-identity.txt`.
- A ń tọ́jú àwọn ọ̀rọ̀ ìrántí àti spending keys tí a kó wọlé gẹ́gẹ́ bí àwọn ciphertext age nínú `wallet.db`.
- A kò ṣe ìṣàmìpamọ́ ìyókù ibi ìpamọ́ dátà. Ẹnikẹ́ni tó bá rí fáìlì náà lè ka ìtàn, Àdírẹ́sì àti viewing keys.
- A lè fi ọ̀rọ̀ aṣínà di ìdánimọ̀ náà (`generate-encryption-identity -p`). Ṣí i pẹ̀lú RPC `walletpassphrase`; ti i pẹ̀lú `walletlock`.
- Bí o bá pàdánù fáìlì ìdánimọ̀ tàbí ọ̀rọ̀ aṣínà rẹ̀, kò ní ṣeé ṣe láti rí spending keys gbà padà. Ṣe àfikún ìdánimọ̀ náà, gbogbo ọ̀rọ̀ ìrántí, àti (lọ́tọ̀, pẹ̀lú ìṣàmìpamọ́) gbogbo ẹ̀dà `wallet.db` tí o bá tọ́jú.

Dídàkọ́ `wallet.db` lọ́wọ́ nígbà tí Zallet ṣì ń ṣiṣẹ́ kì í ṣe àfikún ìpamọ́ tó dájú: SQLite lè bàjẹ́. Láti v0.1.0-beta.4, lo àṣẹ [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ó ń kọ àwòrán ìpamọ́ tó bá Ìṣípò Owó mu, tí a sì ti ṣàyẹ̀wò ìṣòtítọ́ rẹ̀, fún Àpò Owó tó ń ṣiṣẹ́ tàbí tí a ti dá dúró. Tí o bá fún un ní fódà kan, yóò sọ fáìlì náà ní orúkọ `zallet-wallet-backup-<UTC time>.db`, kò sì ní kọ sórí fáìlì tó ti wà tẹ́lẹ̀. Tí kíkọ Àpò Owó déédéé (fún àpẹẹrẹ, nígbà ìṣíṣẹ́ àkọ́kọ́) bá ń mú kí ó tún bẹ̀rẹ̀ dídàkọ́ náà, yóò jáwọ́ pẹ̀lú ìkìlọ̀ lẹ́yìn ìṣẹ́jú mẹ́wàá: tún gbìyànjú lẹ́yìn náà tàbí kọ́kọ́ dá Àpò Owó dúró. Àfikún ìpamọ́ náà **kò** ní fáìlì ìdánimọ̀ age. Ṣe àfikún ìpamọ́ fáìlì yẹn lẹ́ẹ̀kan, kí o sì tọ́jú rẹ̀ lọ́tọ̀ sí àfikún ìpamọ́ ibi ìpamọ́ dátà, nítorí ẹnikẹ́ni tó bá ní àwọn méjèèjì lè tú ìṣàmìpamọ́ kọ́kọ́rọ́ náà.

---

## JSON-RPC

Zallet ń ṣe àkójọpọ̀ kan lára àwọn RPC Àpò Owó `zcashd` lórí HTTP pẹ̀lú ìfìdí-ẹ̀rí Basic. So ó mọ́ loopback. Ìlò láti òkèèrè gbọ́dọ̀ gba inú túnẹ́lì tí a fi ìṣàmìpamọ́ ṣe. `rpc.allow_insecure_remote_bind` wà, kò sì léwu láti lò ó.

Àwọn ìyàtọ̀ pàtàkì sí `zcashd`:

- Àwọn pápá ìwọ̀ntúnwọ̀nsì lórí `getwalletinfo` ṣófo. Lo `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Owó Nẹ́tíwọ́ọ̀kì tẹ̀lé **ZIP 317**. Kò sí `settxfee`.
- Ṣíṣe ìnáwó ń lọ sí lílo **PCZTs** (Partially Created Zcash Transactions, ZIP 374). Àwọn RPC PCZT dé nínú àwọn beta.
- **Ìdènà ìmúṣiṣẹpọ̀** àgbáyé ń dí àwọn RPC ìwọ̀ntúnwọ̀nsì àti ìnáwó lọ́wọ́ nígbà tí Àpò Owó ń mú ara rẹ̀ bá chain mu tàbí ń bọ̀ sípò lẹ́yìn reorg (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Àwọn ọ̀nà tí a mọ̀ọ́mọ̀ fi sílẹ̀ pẹ̀lú `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` àti `encryptwallet`. A tò àwọn ọ̀nà àfidípò wọn sí inú Ìwé [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Àwọn ohun tí a nílò àti àwọn ìṣòro tí a mọ̀

Láti ojú-ewé ìwé [Zebra nípa Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Lo àwọn ẹ̀dà tó bá ara wọn mu.** Zallet 0.1.0-beta.3 ń ka fọ́ọ̀mù ibi ìpamọ́ dátà 28, èyí tí Zebra 6.x ń kọ. Zebra 7.0.0 ń kọ fọ́ọ̀mù 29, nítorí náà ẹ̀rọ ẹ̀yìn `zebra` ti beta.3 kò lè ka ipò rẹ̀ (ìtọ́sọ́nà ìgbéwọ̀lé ẹ̀dà tuntun ti Zebra sọ pé kò kan ẹ̀rọ ẹ̀yìn `zaino`). NU7 nílò Zebra 7.0.0 tàbí tuntun sí i, nítorí náà ṣàyẹ̀wò àkọsílẹ̀ ìtújáde ti Zallet láti mọ ẹ̀dà Zebra tí a ṣe àtìlẹ́yìn fún kí o tó gbé èyíkéyìí nínú wọn sí ẹ̀dà tuntun.
- **Lórí kọ̀ǹpútà kan náà.** Zallet ń ka àkójọpọ̀ cache ti zebrad tààrà, nítorí náà ó gbọ́dọ̀ ṣiṣẹ́ lórí kọ̀ǹpútà kan náà pẹ̀lú zebrad. Ẹ̀rọ ẹ̀yìn láti ọ̀nà jíjìn jẹ́ àbá lásán ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Ṣíṣe indexer.** A gbọ́dọ̀ kọ zebrad pẹ̀lú ẹ̀yà-ara `indexer`. Kò sí ẹ̀yà-ara yìí nínú àwọn fáìlì ètò ìtújáde àti àwọn àwòrán Docker tí a tẹ̀ jáde. Láìsí i, Zallet yóò bẹ̀rẹ̀, ṣùgbọ́n yóò ka àkójọ ìṣípò owó ìnáwó tó ṣófo.
- **Pa indexer mọ́ fúnra rẹ.** GírPC iṣẹ́ indexer kò ní ìfìdí-ẹ̀rí. So ó mọ́ loopback (ìwé náà lo 127.0.0.1:8230, pẹ̀lú JSON-RPC lórí 127.0.0.1:8232).
- **Àwọn ẹ̀rọ ẹ̀yìn.** Ìwé náà sọ pé láti ìtújáde tó tẹ̀lé beta.3 lọ, Zebra ni ẹ̀rọ ẹ̀yìn chain kan ṣoṣo fún Zallet. Ẹ̀rọ ẹ̀yìn Zaino tí a ṣàlàyé ní ìsàlẹ̀ kan beta.3 àti àwọn ẹ̀dà tó ṣáájú rẹ̀.

---

## Bíbẹ̀rẹ̀

Àwọn ọ̀nà fífi sori ẹrọ òṣìṣẹ́ (àwọn àpò Debian, Docker, àwọn fáìlì ètò ìtújáde) wà nínú [ìtọ́sọ́nà fífi sori ẹrọ](https://zcash.github.io/zallet/guide/installation/index.html). Àwọn àpò ìtújáde ní orúkọ `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, wọ́n sì ní `zallet` àti `zallet-zebra` nínú. A ń tẹ àwọn àwòrán Docker jáde gẹ́gẹ́ bí `zodlinc/zallet`.

Ìlànà kúkúrú fún ṣíṣètò Àpò Owó tuntun:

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

Darí `[indexer]` sí ojú-ọ̀nà JSON-RPC ti `zebrad` agbègbè pẹ̀lú `validator_address`. Ó pọndandan, kò sì máa ń lọ sí localhost fúnra rẹ̀. Ẹ̀rọ ẹ̀yìn zebra tún nílò `[indexer.read_state_service]` àti `zebrad` 7.0.0 tàbí tuntun sí i, tí a kọ pẹ̀lú ẹ̀yà-ara `indexer`, tí àkójọpọ̀ ipò rẹ̀ wà lórí kọ̀ǹpútà agbàlejò kan náà, kí Zallet lè ka ipò chain tààrà. `indexer.db_path` ṣètò ẹ̀rọ ẹ̀yìn Zaino tí a ti yọ kúrò nìkan: a kò ka á sí mọ́, ìkìlọ̀ sì máa jáde.

A lè kọ àwọn àwòrán tí a lè tún ṣe pẹ̀lú [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, ibi ìpamọ́ àwòrán containerd, GNU Make).

---

## Ṣíṣípò láti zcashd

Pa datadir `zcashd` àtijọ́ mọ́ títí tí o fi fìdí ìwọ̀ntúnwọ̀nsì múlẹ̀, tí o sì ti dán ìmúpadàbọ̀sípò wò.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` wà nínú àwọn ẹ̀yà tí a kọ pẹ̀lú ẹ̀yà-ara `zcashd-import` nìkan. Kíkà `wallet.dat` nílò `db_dump` láti inú **Berkeley DB 6.2**, ẹ̀dà tí `zcashd` lò.

Àwọn àkọsílẹ̀ ìgbésẹ̀-fún-ìgbésẹ̀ fún olùṣiṣẹ́: [Ìtọ́sọ́nà Ìṣípò: zcashd sí Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Bí Zallet ṣe ní í ṣe pẹ̀lú àwọn sọ́fítíwè míì

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ohun tí ó jẹ́ | Àpò Owó full-node RPC | Sẹ́ẹ̀lì Àpò Owó tí shielded jẹ́ pàtàkì | Àwọn Àpò Owó fún àwọn olùlò | Nódù Ìfohùnṣọ̀kan | Indexer / àfidípò lightwalletd |
| Ohun tí ó rọ́pò | Àpò Owó `zcashd` | Kì í ṣe àdàkọ `zcashd` tí a lè fi rọ́pò rẹ̀ tààrà | Àwọn app alágbèéká/kọ̀ǹpútà | Nódù `zcashd` | `lightwalletd` |
| Ó nílò nódù agbègbè | Béẹ̀ni | Béẹ̀ni (Zebra gẹ́gẹ́ bí àìyípadà) | Rárá (light client) | Òun fúnra rẹ̀ ni nódù | Béẹ̀ni |
| Ìbámu RPC zcashd | A ṣe é gẹ́gẹ́ bí ọ̀nà ìbámu | Àkójọpọ̀ kékeré tí a yàn nìkan | Kò kan | Apá kan / ipò ìbámu Zakura | API tó yàtọ̀ |
| Ọ̀nà ìtọ́jú kọ́kọ́rọ́ | Olùṣiṣẹ́ ló di kọ́kọ́rọ́ mú nínú `wallet.db` | Sẹ́ẹ̀lì tí a lè gbà padà pẹ̀lú irúgbìn | Kọ́kọ́rọ́ ẹ̀rọ olùlò | Kò ní Àpò Owó | Kò ní kọ́kọ́rọ́ |

Zallet àti **zecd** lè wà ní iwájú Zebra. Yan Zallet bí o bá nílò ojú-ọ̀nà Àpò Owó `z_*` àti ọ̀nà ìṣípò láti `wallet.dat`. Yan zecd bí o bá fẹ́ sẹ́ẹ̀lì tí shielded jẹ́ pàtàkì, tí a ṣe ní kedere pé kì í ṣe àdàkọ `zcashd`.

Ọjà oníbàárà mìíràn wà ní [zallet.io](https://www.zallet.io/) tó tún ń lo orúkọ náà. App yẹn kì í ṣe iṣẹ́ àkànṣe yìí.

---

## Àwọn ojú-ewé tó jọmọ́

- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes) — Zebra, Zakura àti nódù `zcashd` tí a ti fẹ̀yìn tì
- [Zebra Full Node](/zcash-tech/zebra-full-node) — nódù tí ẹ̀rọ ẹ̀yìn àìyípadà ti Zallet ń kà
- [Zakura Node](/zcash-tech/zakura-node) — nódù ìmúdájú mìíràn
- [Zaino](/zcash-tech/zaino) — indexer àti sẹ́ẹ̀lì olupèsè light-client (kì í ṣe ẹ̀rọ ẹ̀yìn Zallet mọ́ láti beta.4)
- [Ìṣètò Z3](Z3_Stack.md) — àkójọpọ̀ Zebra + Zallet
- [zecd](/zcash-tech/zecd) — àwòrán ìṣètò sẹ́ẹ̀lì olupèsè Àpò Owó mìíràn lórí librustzcash
- [ZcashṢíṣàyẹ̀wò Àpò Owó](/zcash-tech/zcash-wallet-syncing) — bí àwọn Àpò Owó shielded ṣe ń ṣàyẹ̀wò chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Àwọn ohun èlò

- [Ìwé Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet lórí GitHub](https://github.com/zcash/zallet)
- [Àwọn ìtújáde](https://github.com/zcash/zallet/releases) · [Àkọsílẹ̀ ìyípadà v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ìtumọ̀ àtúnṣe JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ìtọ́sọ́nà ìṣípò](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Ìtọ́sọ́nà Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (àkójọpọ̀ Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
