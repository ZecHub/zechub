<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zallet

Zallet jẹ́ Àpò Owó nódù kíkún Zcash tí a kọ sínú Rust. Ó rọ́pò Àpò Owó tí a máa ń fi sínú `zcashd` tẹ́lẹ̀. Lẹ́yìn tí `zcashd` dé ìdádúró End-of-Support ní ọjọ́ 18 July 2026 ní gíga Búlọ́ọ̀kù 3417100, a pín àwọn iṣẹ́ Ìfohùnṣọ̀kan àti Àpò Owó sí ọ̀tọ̀: **Zebra** tàbí **Zakura** ló ń fọwọ́sí chain náà, àti **Zallet** ló ń tọ́jú àwọn kọ́kọ́rọ́, ṣàyẹ̀wò àwọn Ẹyọ-owó, ó sì ń ṣí JSON-RPC Àpò Owó síta.

Zallet ṣì wà ní **beta** lọ́wọ́lọ́wọ́. A kò tíì ṣe àyẹ̀wò rẹ̀ ní kíkún. Àwọn àyípadà tó lè ba ohun jẹ́ lè mú kí o pa Àpò Owó náà rẹ́, kí o sì tún dá a sílẹ̀. Má ṣe lò ó gẹ́gẹ́ bí Olùtọ́jú owó ìṣelọpọ fún iye ZEC ńlá láì kọ́kọ́ ka àwọn ìkìlọ̀ ààbò inú [Ìwé Ìtọ́kasíZallet](https://zcash.github.io/zallet/).

---

## Ní ṣókí

- Zallet jẹ́ **Àpò Owó full-node RPC**, kì í ṣe Àpò Owó light alágbèéká, bẹ́ẹ̀ ni kì í ṣe nódù Ìfohùnṣọ̀kan.
- Ó rọ́pò apá Àpò Owó ti `zcashd`. Apá nódù ni [Zebra](/zcash-tech/zebra-full-node) tàbí [Zakura](/zcash-tech/zakura-node).
- A kọ ọ́ ní **Rust**, ó ní ìwé-àṣẹ méjì MIT / Apache-2.0, a sì ń tọ́jú rẹ̀ ní [zcash/zallet](https://github.com/zcash/zallet).
- Ẹ̀dà tuntun tí a tẹ̀ jáde: **v0.1.0-beta.4** (2 November 2026). Ó ń ṣiṣẹ́ pẹ̀lú [NU7](NU7.md), ó sì nílò `zebrad` **7.0.0 tàbí tuntun sí i**.
- Ó ń ka dátà chain nípasẹ̀ ẹ̀rọ ẹ̀yìn kan ṣoṣo, **zebra**: `ReadStateService` lòdì sí àkójọ ipò ti `zebrad` kan lórí kọ̀ǹpútà agbàlejò kan náà, pẹ̀lú JSON-RPC ti Zebra. A yọ ẹ̀rọ ẹ̀yìn Zaino kúrò ní v0.1.0-beta.4.
- Ó ń ṣí apá kan ti **JSON-RPC tó bá zcashd mu** síta. Àwọn ọ̀nà kan ti yí padà; a fi àwọn míì sílẹ̀ mọ̀ọ́mọ̀.
- A máa ń fi **age** ṣe Ìṣàmìpamọ́ ohun èlò kọ́kọ́rọ́ ní gbogbo ìgbà. Ìtàn Ìṣípò Owó, Àdírẹ́sì, àti àwọn viewing key wà ní gbangba nínú `wallet.db`.
- Ó ní àwọn fáìlì ìṣiṣẹ́ méjì nínú àkójọpọ̀ fáìlì kan tí a fọwọ́ sí: `zallet` (olùfilọ́lẹ̀) àti `zallet-zebra`. **Linux nìkan** ló lè mú Àpò Owó ṣiṣẹ́pọ̀: kò sí ẹ̀rọ ẹ̀yìn chain tó ń ṣiṣẹ́ lórí macOS tàbí Windows síbẹ̀.
- `zallet backup` (tí a fi kún un nínú beta.4) gba àwòrán ipò tó dúró ṣinṣin ti Àpò Owó tó ń ṣiṣẹ́ tàbí tí a ti dá dúró.
- Àkọsílẹ̀ ìtọ́sọ́nà òṣìṣẹ́: [Ìwé Ìtọ́kasíZallet](https://zcash.github.io/zallet/).

---

## Ìdí tí Zallet fi wà

`zcashd` kó nódù Ìfohùnṣọ̀kan tí a yọ láti Bitcoin Core àti Àpò Owó kan jọ sínú ìlànà kan. Àpẹẹrẹ yẹn ti parí.

| Iṣẹ́ | Àkójọpọ̀ àtijọ́ | Àkójọpọ̀ lọ́wọ́lọ́wọ́ |
|------|-----------|---------------|
| Ìfohùnṣọ̀kan / P2P | `zcashd` | Zebra (`zebrad`) tàbí Zakura |
| Àpò Owó / kọ́kọ́rọ́ / ìwọ̀ntúnwọ̀nsì | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Atọ́ka light-client | `lightwalletd` | Zaino tàbí `lightwalletd` |

Pípin Àpò Owó kúrò lọ́dọ̀ nódù túmọ̀ sí pé:

- A lè pààrọ̀ sọ́fítíwètì nódù (Zebra sí Zakura) láì gbé àwọn kọ́kọ́rọ́.
- Ṣíṣe àyẹ̀wò Àpò Owó àti àṣẹ ìnáwó wà nínú ìlànà kan tí a lè ti mọ́lẹ̀ lọ́tọ̀.
- Àwọn ìtumọ̀ RPC lè yí padà sí àwọn àkáǹtì ZIP 32, Àdírẹ́sì Àpapọ̀, àti PCZT dípò kí wọ́n máa di mọ́ àwọn àkùdíẹ̀ `zcashd`.

Zallet ni Àpò Owó tí a ṣe fún àwọn oníṣẹ́ tó ti máa ń lo `zcashd` tẹ́lẹ̀ gẹ́gẹ́ bí Àpò Owó hot, ẹ̀rọ ẹ̀yìn Ilé paṣípààrọ̀, faucet, tàbí Àpò Owó ìsanwó mining.

---

## Ipò

Zallet wà ní **beta**. A ṣe àkọsílẹ̀ Zallet v0.1.0-beta.2 (July 28, 2026) gẹ́gẹ́ bí ohun tó lè ṣiṣẹ́ pẹ̀lú Ironwood nínú olùtọ́pasẹ̀ Àpò Owó ti [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Olùtọ́pasẹ̀ yẹn àti Ìwé Ìtọ́kasí Zallet kò mẹ́nu kan NU7.

Ohun tí èyí túmọ̀ sí ní ìṣe:

- Àwọn àyípadà tó lè ba ohun jẹ́ lè ṣẹlẹ̀ nínú beta èyíkéyìí. O lè ní láti pa àkójọ dátà rẹ́, kí o sì tún bẹ̀rẹ̀.
- Kì í ṣe gbogbo RPC Àpò Owó `zcashd` ni a ti gbé wọlé.
- Ìtumọ̀ àwọn ọ̀nà kan tí a gbé wọlé yàtọ̀ sí ti `zcashd`. Àwọn ìsopọ̀ gbọ́dọ̀ ka [ojú-ewé altered-semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Àwọn crates ṣì wà lábẹ́ ìdàgbàsókè, a kò sì tíì ṣe àyẹ̀wò wọn ní kíkún.
- Zallet **kì í ṣe** ilé-ìkàwé Rust. Kò sí ìdánilójú kankan bí o bá gbẹ́kẹ̀ lé e gẹ́gẹ́ bí ọ̀kan.

Fi èsì ránṣẹ́ sí [GitHub issues](https://github.com/zcash/zallet/issues/new) tàbí sí ikanni `#wallet-dev` lórí [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

A gbero ìpele stable ní ọjọ́ iwájú nígbà tí gbogbo ojú-ọ̀nà RPC tí a fẹ́ bá ti wà. Nígbà náà, a ó retí pé àwọn olùpè yóò yí padà sí àwọn ọ̀nà Zallet, títí kan àwọn ìyàtọ̀ ìtumọ̀ tí a ti ṣàkọsílẹ̀.

---

## Àgbékalẹ̀

A pín Zallet sí àwọn ibi iṣẹ́ Cargo kí ẹ̀rọ ẹ̀yìn chain kọ̀ọ̀kan lè tọ́pa àwòrán ìgbẹ́kẹ̀lé tirẹ̀. Láti v0.1.0-beta.4, ẹ̀rọ ẹ̀yìn zebra nìkan ló wà nínú ẹ̀dà tí a pín.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Àwọn fáìlì ìṣiṣẹ́ méjèèjì ṣí `wallet.db` kan náà. Títí dé v0.1.0-beta.3, ẹ̀rọ ẹ̀yìn `zallet-zaino` tún wà. Bí `zallet.toml` rẹ bá sọ pé `backend = "zaino"`, yí i padà sí `backend = "zebra"`. Kò nílò láti ṣe ìyípadà sí ibi ìpamọ́ dátà Àpò Owó, o sì lè pa àpò `zaino` àtijọ́ rẹ́ kúrò nínú àkójọ dátà.

Ẹ̀rọ ẹ̀yìn zebra ń ka ibi ìpamọ́ ipò `zebrad` tààrà, nítorí náà ó nílò `zebrad` tí a kọ́ pẹ̀lú ẹ̀yà `indexer` àti àkójọ ipò rẹ̀ **lórí kọ̀ǹpútà agbàlejò kan náà**. Ṣíṣètò Zallet kan sínú àpótí kan tó ń bá `zebrad` kan sọ̀rọ̀ lórí nẹ́tíwọ́ọ̀kì láti inú àpótí mìíràn kò ní ìṣètò tí a ṣe àtìlẹ́yìn fún, títí tí ẹ̀rọ ẹ̀yìn tó ń ṣiṣẹ́ lórí nẹ́tíwọ́ọ̀kì nìkan yóò fi dé ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Ìṣètò ìgbékalẹ̀ tí ó wọ́pọ̀:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet jẹ́ **Àpò Owó nódù kíkún**: ó retí nódù ìfọwọ́sí agbègbè. Kì í ṣe light client. Fún àwọn Àpò Owó light àti àwọn olupèsè compact-block, wo [Zaino](/zcash-tech/zaino) àti [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes).

Àkójọpọ̀ compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) ń ṣiṣẹ́ Zebra + Zallet papọ̀, ó sì tún lè ṣiṣẹ́ Zaino lọ́tọ̀ fún àwọn light client òde. Àwọn àwòrán tí a ti dì mọ́ ọn ti ṣáájú NU7 àti Zallet beta.4: wo [Àkójọpọ̀ Z3](Z3_Stack.md) kí o tó lò ó.

---

## Àkáǹtì, Àdírẹ́sì, àti àwọn kọ́kọ́rọ́

A ṣe Zallet yí àwọn àkáǹtì ZIP 32 ká, kì í ṣe àkáǹtì kan ṣoṣo tí `zcashd` gbé kalẹ̀ láìsí àṣẹ.

- Àpò Owó kan lè ní **àwọn ọ̀rọ̀ ìrántí BIP 39 púpọ̀**. Ọ̀rọ̀ ìrántí kọ̀ọ̀kan jẹ́ gbòǹgbò ìnáwó olómìnira, tí **ìka ọwọ́ irúgbìn** (`zip32seedfp1…`) fi mọ̀ ọ́n.
- A máa ń yọ **Àkáǹtì** jáde láti inú irúgbìn nípasẹ̀ nọ́mbà atọ́ka àkáǹtì ZIP 32. Nínú àpẹẹrẹ Zallet kan, wọ́n tún ní **UUID** agbègbè. Ìdánimọ̀ àkáǹtì tí a lè gbé lọ sí ibòmíràn ni `(seedfp, account index)`.
- Àwọn Àdírẹ́sì jẹ́ **Àdírẹ́sì Àpapọ̀ ZIP 316**, tí a ṣe pẹ̀lú `z_getaddressforaccount`. Àkáǹtì kan lè ní ọ̀pọ̀ Àdírẹ́sì onírúurú; a kò lè so àwọn olùgbà Tí a dáàbò bò pọ̀ mọ́ ara wọn lórí on-chain.
- Àwọn spending key tí a kó wọlé (`z_importkey`) àti Àdírẹ́sì tí a ń ṣọ́ nìkan (`z_importaddress`) di àkáǹtì UUID tí kò sí ọ̀rọ̀ ìrántí tó ń bójú tó.
- A lè kó àwọn viewing key jáde, a sì lè kó wọn wọlé (`z_exportviewingkey`, `z_importviewingkey`), títí kan àwọn viewing key kíkún àpapọ̀ àti àwọn viewing key tó ń wọlé.

A kò tíì ṣe `getnewaddress`. Lo `z_getnewaccount` àti `z_getaddressforaccount`.

Bí `keystore.require_backup` bá wà ní ṣíṣí (àtúnṣe fọ́ọ̀mù tí a ṣíwájú láti `zcashd` ti `walletrequirebackup`), Zallet kọ̀ láti yọ àṣẹ ìnáwó tuntun jáde láti inú ọ̀rọ̀ ìrántí tí a kò tíì fìdí ìmúdájú àfikún rẹ̀ múlẹ̀.

---

## Ìṣàmìpamọ́ àti àwọn àfikún ààbò

A máa ń fi Ìṣàmìpamọ́ bo ohun èlò kọ́kọ́rọ́ **ní gbogbo ìgbà**. Kò sí ọ̀nà tí kò ní Ìṣàmìpamọ́, kò sì sí RPC `encryptwallet` — a kò tíì ṣe àtìlẹ́yìn fún ọ̀nà `zcashd` yẹn ní kíkún rí.

- Ìṣètò máa ń dá ìdánimọ̀ **age** sílẹ̀, ọ̀nà àìyípadà rẹ̀ ni `{datadir}/encryption-identity.txt`.
- A máa ń tọ́jú àwọn ọ̀rọ̀ ìrántí àti spending key tí a kó wọlé gẹ́gẹ́ bí ciphertext age nínú `wallet.db`.
- A kò fi Ìṣàmìpamọ́ bo ìyókù ibi ìpamọ́ dátà náà. Ẹnikẹ́ni tó bá rí fáìlì náà lè ka ìtàn, Àdírẹ́sì, àti àwọn viewing key.
- A lè fi ọ̀rọ̀ aṣínà bo ìdánimọ̀ náà (`generate-encryption-identity -p`). Ṣí i pẹ̀lú RPC `walletpassphrase`; ti i pẹ̀lú `walletlock`.
- Bí o bá pàdánù fáìlì ìdánimọ̀ tàbí ọ̀rọ̀ aṣínà rẹ̀, a kò lè gba àwọn spending key padà. Ṣe àfikún ààbò fún ìdánimọ̀ náà, gbogbo ọ̀rọ̀ ìrántí, àti (lọ́tọ̀, tí a sì fi Ìṣàmìpamọ́ bo) ẹ̀dà `wallet.db` èyíkéyìí tí o bá pa mọ́.

Dídàkọ `wallet.db` pẹ̀lú ọwọ́ nígbà tí Zallet ṣì ń ṣiṣẹ́ kì í ṣe àfikún ààbò tó ní ààbò: SQLite lè bàjẹ́. Láti v0.1.0-beta.4, lo àṣẹ [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ó kọ àwòrán ipò àfikún ààbò kan tí ó bá Ìṣípò Owó mu, tí a sì ti ṣàyẹ̀wò ìdúróṣinṣin rẹ̀, láti inú Àpò Owó tó ń ṣiṣẹ́ tàbí tí a ti dá dúró. Bí o bá fún un ní àkójọ, yóò pe fáìlì náà ní `zallet-wallet-backup-<UTC time>.db`, kò sì ní kọ sí orí fáìlì tó ti wà tẹ́lẹ̀ rí. Yóò dáwọ́ dúró pẹ̀lú ìkìlọ̀ lẹ́yìn ìṣẹ́jú 10 bí àwọn ìkọ̀sílẹ̀ Àpò Owó tó ń bá a lọ (fún àpẹẹrẹ nígbà ìṣọ̀kan àkọ́kọ́) bá ń mú kí ìdàkọ náà tún bẹ̀rẹ̀: tún gbìyànjú lẹ́yìn náà tàbí kọ́kọ́ dá Àpò Owó dúró. Àfikún ààbò náà **kò ní** fáìlì ìdánimọ̀ age. Ṣe àfikún ààbò fún un lẹ́ẹ̀kan, kí o sì tọ́jú rẹ̀ lọ́tọ̀ sí àwọn àfikún ààbò ibi ìpamọ́ dátà, nítorí ẹnikẹ́ni tó bá ní àwọn méjèèjì lè ṣí kọ́kọ́rọ́ náà.

---

## JSON-RPC

Zallet ń ṣe àtìlẹ́yìn fún apá kan ti àwọn RPC Àpò Owó `zcashd` lórí HTTP pẹ̀lú Basic auth. So ó mọ́ loopback. Bí o bá fẹ́ lò ó láti òkèèrè, lo ọ̀nà ìsopọ̀ tí a ti fi Ìṣàmìpamọ́ bo. `rpc.allow_insecure_remote_bind` wà, kò sì ní ààbò.

Àwọn ìyàtọ̀ pàtàkì sí `zcashd`:

- Àwọn pápá ìwọ̀ntúnwọ̀nsì lórí `getwalletinfo` ṣófo. Lo `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Owó Nẹ́tíwọ́ọ̀kì tẹ̀lé **ZIP 317**. Kò sí `settxfee`.
- Ṣíṣe Ìṣípò Owó ń lọ sí lílo **PCZT** (Àwọn Ìṣípò Owó Zcash Tí A Ti Ṣẹ̀dá Ní Apá Kan, ZIP 374). Àwọn RPC PCZT dé nínú ọ̀wọ́ beta.
- **Ìdènà ìṣọ̀kan** àgbáyé máa ń dí àwọn RPC ìwọ̀ntúnwọ̀nsì àti ìnáwó lọ́wọ́ nígbà tí Àpò Owó bá ń mú dátà tuntun tàbí ń bọ̀ sípò lẹ́yìn ìyípadà ẹ̀wọ̀n (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Àwọn ọ̀nà tí a fi sílẹ̀ mọ̀ọ́mọ̀ pẹ̀lú `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, àti `encryptwallet`. A ṣe àkójọ àwọn ọ̀nà àfidípò wọn nínú Ìwé Ìtọ́kasí [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Àwọn ohun tí a nílò àti àwọn ìṣòro tí a mọ̀

Láti ojú-ewé ìwé [Zebra nípa Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Bá àwọn ẹ̀dà mu.** Zallet 0.1.0-beta.3 ń ka àwòrán ibi ìpamọ́ dátà 28, èyí tí Zebra 6.x ń kọ. Zebra 7.0.0 ń kọ àwòrán 29, nítorí náà ẹ̀rọ ẹ̀yìn `zebra` ti beta.3 kò lè ka ipò rẹ̀ (ìtọ́sọ́nà ìmúdójúìwọ̀n Zebra sọ pé ẹ̀rọ ẹ̀yìn `zaino` kò ní ìṣòro yìí). NU7 nílò Zebra 7.0.0 tàbí tuntun sí i, nítorí náà ṣàyẹ̀wò àkọsílẹ̀ ìtújáde Zallet fún ẹ̀dà Zebra tí a ṣe àtìlẹ́yìn fún kí o tó ṣe ìmúdójúìwọ̀n èyíkéyìí nínú àwọn méjèèjì.
- **Lórí ẹ̀rọ kan náà.** Zallet ń ka àkójọ cache zebrad tààrà, nítorí náà ó gbọ́dọ̀ ṣiṣẹ́ lórí ẹ̀rọ kan náà pẹ̀lú zebrad. Ẹ̀rọ ẹ̀yìn òkèèrè jẹ́ àbá lásán ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Ìkọ́ atọ́ka.** A gbọ́dọ̀ kọ́ zebrad pẹ̀lú ẹ̀yà `indexer`. Àwọn fáìlì ìṣiṣẹ́ ìtújáde àti àwọn àwòrán Docker tí a tẹ̀ jáde kò ní ẹ̀yà yìí. Láìsí i, Zallet máa ń bẹ̀rẹ̀, ṣùgbọ́n ó ń ka atọ́ka Ìṣípò Owó ìnáwó tó ṣófo.
- **Pa atọ́ka mọ́ ní ìkọ̀kọ̀.** Kò sí ìfìdímúlẹ̀ ìdánimọ̀ fún iṣẹ́ gRPC atọ́ka náà. So ó mọ́ loopback (ìwé náà lo 127.0.0.1:8230, pẹ̀lú JSON-RPC lórí 127.0.0.1:8232).
- **Àwọn ẹ̀rọ ẹ̀yìn.** Ìwé náà sọ pé láti ìtújáde tó tẹ̀ lé beta.3 lọ, Zebra ni ẹ̀rọ ẹ̀yìn chain kan ṣoṣo ti Zallet. Ẹ̀rọ ẹ̀yìn Zaino tí a ṣàlàyé ní ìsàlẹ̀ kan beta.3 àti àwọn ẹ̀dà tó ṣáájú rẹ̀.

---

## Bíbẹ̀rẹ̀

Àwọn ọ̀nà ìfìdí sori òṣìṣẹ́ (àwọn package Debian, Docker, àwọn fáìlì ìṣiṣẹ́ ìtújáde) wà nínú [ìtọ́sọ́nà ìfìdí sori](https://zcash.github.io/zallet/guide/installation/index.html). Orúkọ àwọn àkójọpọ̀ ìtújáde ni `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, wọ́n sì ní `zallet` àti `zallet-zebra`. A tẹ̀ àwọn àwòrán Docker jáde gẹ́gẹ́ bí `zodlinc/zallet`.

Ọ̀nà kúkúrú láti dá Àpò Owó tuntun sílẹ̀:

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

So `[indexer]` mọ́ ojú-ọ̀nà JSON-RPC agbègbè ti `zebrad` pẹ̀lú `validator_address`. Ó jẹ́ dandan, kò sì ní localhost gẹ́gẹ́ bí àìyípadà. Ẹ̀rọ ẹ̀yìn zebra tún nílò `[indexer.read_state_service]` àti `zebrad` 7.0.0 tàbí tuntun sí i, tí a kọ́ pẹ̀lú ẹ̀yà `indexer`, tí àkójọ ipò rẹ̀ sì wà lórí kọ̀ǹpútà agbàlejò kan náà, kí Zallet lè ka ipò chain tààrà. `indexer.db_path` ṣètò ẹ̀rọ ẹ̀yìn Zaino tí a ti yọ kúrò nìkan: a kọbi ara sí i báyìí, pẹ̀lú ìkìlọ̀.

A lè kọ àwọn àwòrán tí a lè tún ṣe pẹ̀lú [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, ibi ìpamọ́ àwòrán containerd, GNU Make).

---

## Yíyí padà láti zcashd

Pa àkójọ dátà `zcashd` àtijọ́ mọ́ títí tí o fi fìdí ìwọ̀ntúnwọ̀nsì rẹ múlẹ̀, tí o sì ti dán ìmúpadàbọ̀sípò wò.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` wà nínú àwọn ìkọ́ tí ó ní ẹ̀yà `zcashd-import` nìkan. Kí a lè ka `wallet.dat`, a nílò `db_dump` láti Berkeley DB 6.2, ẹ̀dà tí `zcashd` lò.

Àkọsílẹ̀ ìgbésẹ̀-fún-ìgbésẹ̀ fún oníṣẹ́: [Ìtọ́sọ́nà Ìṣípo: zcashd sí Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Bí Zallet ṣe ní í ṣe pẹ̀lú àwọn sọ́fítíwètì mìíràn

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ohun tí ó jẹ́ | Àpò Owó full-node RPC | Sọ́fítíwètì olupèsè tí ó kọ́kọ́ dáàbò bo | Àwọn Àpò Owó fún àwọn olùlò | Nódù Ìfohùnṣọ̀kan | Atọ́ka / àfidípò lightwalletd |
| Ohun tí ó rọ́pò | Àpò Owó `zcashd` | Kì í ṣe àfarawé `zcashd` tí a lè fi rọ́pò tààrà | Àwọn app alágbèéká/kọ̀ǹpútà | Nódù `zcashd` | `lightwalletd` |
| Ṣé ó nílò nódù agbègbè | Bẹ́ẹ̀ ni | Bẹ́ẹ̀ ni (Zebra gẹ́gẹ́ bí àìyípadà) | Rárá (light client) | Òun fúnra rẹ̀ ni nódù | Bẹ́ẹ̀ ni |
| Ìbámu RPC zcashd | A ṣe é gẹ́gẹ́ bí ọ̀nà ìbámu | Àpá kékeré tí a yàn nìkan | Kò kan | Apá kan / ọ̀nà ìbámu Zakura | API ọ̀tọ̀ |
| Àpẹẹrẹ Olùtọ́jú | Oníṣẹ́ ló ń tọ́jú àwọn kọ́kọ́rọ́ nínú `wallet.db` | Olupèsè tí a lè gba irúgbìn padà | Àwọn kọ́kọ́rọ́ ẹ̀rọ olùlò | Kò sí Àpò Owó | Kò sí kọ́kọ́rọ́ |

Zallet àti **zecd** lè ṣiṣẹ́ níwájú Zebra. Yan Zallet nígbà tí o bá nílò ojú-ọ̀nà Àpò Owó `z_*` àti ọ̀nà ìṣípo láti `wallet.dat`. Yan zecd nígbà tí o bá fẹ́ olupèsè tí ó kọ́kọ́ dáàbò bo, tí kò sì jẹ́ àfarawé `zcashd`.

Ọjà olùlò mìíràn wà ní [zallet.io](https://www.zallet.io/) tí ó tún ń lo orúkọ náà. App yẹn kì í ṣe iṣẹ́ yìí.

---

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes) — Zebra, Zakura, àti nódù `zcashd` tí a ti fẹ̀yìntì
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) — nódù tí ẹ̀rọ ẹ̀yìn àìyípadà ti Zallet ń kà
- [Zakura Nódù](/zcash-tech/zakura-node) — nódù ìfọwọ́sí mìíràn
- [Zaino](/zcash-tech/zaino) — atọ́ka àti olupèsè light-client (kì í ṣe ẹ̀rọ ẹ̀yìn Zallet mọ́ láti beta.4)
- [Àkójọpọ̀ Z3](Z3_Stack.md) — àkójọpọ̀ compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — àpẹẹrẹ olupèsè Àpò Owó mìíràn lórí librustzcash
- [ZcashṢíṣe Àpò Owó Pẹ̀lú](/zcash-tech/zcash-wallet-syncing) — bí àwọn Àpò Owó Tí a dáàbò bò ṣe ń ṣàyẹ̀wò chain
- [Àwọn Viewing Key](/zcash-tech/viewing-keys)

## Àwọn ohun èlò

- [Ìwé Ìtọ́kasí Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet lórí GitHub](https://github.com/zcash/zallet)
- [Àwọn ìtújáde](https://github.com/zcash/zallet/releases) · [Àkọsílẹ̀ àyípadà v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Ìtumọ̀ JSON-RPC tí a yí padà](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ìtọ́sọ́nà ìṣípo](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Ìtọ́sọ́nà Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + àkójọpọ̀ compose Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
