<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet jẹ apamọwọ Zcash ti o ni kikun-node ti a kọ sinu Rust. O jẹ rirọpo fun apoti owo ti a lo lati fi sii ninu `zcashd`Lẹ́yìn náà . `zcashd` ó dé ìparí-ìtìlẹ́yìn rẹ̀ ní 18 July 2026 ni block height 3417100, àdéhùn àti iṣẹ́ àpò owó ti pín: **Zebra** tàbí **Zakura** ṣètẹríba fún ẹrù náà, ati **Zallet** mú kókó, ṣe ayẹwo àwọn àkọsílẹ̀, tí o sì fi àpamọ́ JSON-RPC hàn.

Zallet wà ní báyìí nínú **beta**. A kò tíì ṣe àtúnyẹ̀wò rẹ́ pátápátá. Àwọn ìyípadà tó bá wáyé lè béèrè kí o pa káàdì náà nù kóo sì tún un dá sílẹ̀. Má se kà á sí pé ó jẹ́ ìṣọ́ fún àwọn iye ZEC títóbi láì ka àwọn ìkìlọ̀ ètò ìdánilójú inú rẹ̀. [Ìwé Zallet](https://zcash.github.io/zallet/).

---

## TL;DR

- Zallet jẹ́ Àpò Owó RPC Nódù Kíkún, kì í ṣe Àpò Owó light client alágbèéká tàbí nódù Ìfohùnṣọ̀kan.
- Ó rọ́pò apá Àpò Owó ti `zcashd`. Apá nódù náà ni [Zebra](Zebra_Full_Node.md) tàbí [Zakura](Zakura_Node.md).
- A kọ ọ ní **Rust**, ó sì ní ìwé-aṣẹ méjì, MIT / Apache-2.0; a sì ń tọ́jú rẹ̀ nínú [zcash/zallet](https://github.com/zcash/zallet).
- Ẹ̀dà tuntun tí a tẹ̀ jáde: **v0.1.0-beta.4** (2 Oṣù Kọkànlá 2026). Ó tẹ̀ lé [NU7](NU7.md), ó sì nílò `zebrad` **7.0.0 tàbí tuntun jù**.
- Ó ka dátà chain nípasẹ̀ ẹ̀yìn kan ṣoṣo, **zebra**: `ReadStateService` lòdì sí àkójọ-ipò ti `zebrad` kan tó wà lórí kọ̀mpútà agbègbè kan náà, pẹ̀lú JSON-RPC ti Zebra. A yọ ẹ̀yìn Zaino kúrò ní v0.1.0-beta.4.
- Ó ṣí àkójọpọ̀ JSON-RPC tó bá **zcashd** mu. Àwọn ọ̀nà kan yí padà; a sì mọ̀ọ́mọ̀ fi àwọn mìíràn sílẹ̀.
- A máa ń fi **age** ṣe ìṣàmìpamọ́ ohun èlò kọ́kọ́rọ́ ní gbogbo ìgbà. Ìtàn Ìṣípò Owó, Àdírẹ́sì, àti viewing key wà ní gbangba nínú `wallet.db`.
- Ó pèsè àwọn fáìlì alakomeji méjì nínú àkójọpọ̀ kan tí a fọwọ́ sí: `zallet` (olùfilọ́lẹ̀) àti `zallet-zebra`. **Linux nìkan** ni a lè lò láti mú Àpò Owó bá ọjọ́ mu: kò sí ẹ̀yìn chain tó ń ṣiṣẹ́ lórí macOS tàbí Windows lọ́wọ́lọ́wọ́.
- `zallet backup` (tuntun nínú beta.4) ya àwòrán-ipò tó dúró ṣinṣin ti Àpò Owó tó ń ṣiṣẹ́ tàbí tí a ti dá dúró.
- Àwọn ìwé àṣẹ: [Ìwé Zallet Book](https://zcash.github.io/zallet/).

---

## Ìdí tí Zallet fi wà

`zcashd` a ṣe àpòpọ̀ Bitcoin Core tí ó jẹ́ ìfẹnukò àti apamọwọ ní ìgbésẹ̀ kan. Àwòrán náà ti lọ tán.

| Ipa | Àkójọ àtijọ́ | Àkójọpọ̀ lọ́wọ́lọ́wọ́ |
|------|-----------|---------------|
| Ìfohùnṣọ̀kan / P2P | `zcashd` | Zebra (`zebrad`) tabi Zakura |
| Àpò owó / àwọn kọ́kọ́rọ́ / ìwọ̀n | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Atọka onibara ina | `lightwalletd` | Zaino tàbí `lightwalletd` |

Pín apamọwọ náà kúrò nínú ìsopọ̀ túmọ̀ sí:

- A le ṣe paṣipaarọ sọfitiwia akopọ (Zebra vs Zakura) laisi gbigbe awọn bọtini.
- Ṣiṣayẹwo apamọwọ ati lilo aṣẹ gbe ni ilana ti o le wa titi pa lọtọ.
- RPC semantics le se agbekale si ZIP 32 iroyin, Unified Addresses, ati PCZTs dipo ti ngbe frozen lori awọn oniwe-ti o ba wa ni a npe ni "aaye" . `zcashd` àwọn nǹkan tó máa ń ṣe é ní kàyéfì.

Zallet ni apamọwọ ti a pinnu fun awọn oniṣẹ ti o ṣaju tẹlẹ `zcashd` bi apamọwọ ti o gbona, apo-iṣowo kan, faucet kan, tabi apamọ owo iwakusa.

---

## Àmì ara ẹni

Zallet wà ní ìpele beta.

Ohun tí èyí túmọ̀ sí nínú òótọ́:

- Àwọn àtúnṣe tó bá ṣe pàtàkì lè dé inú ìdìpọ̀ beta. O le ní láti pa ìwé-ìmọ̀ data náà nù kí o sì tún bẹ̀rẹ̀ látorí àkọ́kọ́.
- Kì í ṣe gbogbo wọn ni. `zcashd` àpò RPC ti di ohun èlò.
- Awọn semantics ti diẹ ninu awọn ọna gbigbe yatọ si lati `zcashd`. Integrations gbọdọ ka awọn ti o bajẹ. [ojúewé tí ó ní ìtumọ̀ yí padà](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Àwọn àpótí náà ṣì wà ní ìmúṣẹ, wọn ò sì tíì ṣe àtúnṣe sí gbogbo rẹ̀.
- Zallet kìí ṣe ilé ìkàwé Rust. Kò sí ìdánilójú kankan bí o bá gbára lé e gẹ́gẹ́ bíi kan náà.

Àwọn àbá tí wọ́n bá fún wa ni: [Àwọn ọ̀ràn GitHub](https://github.com/zcash/zallet/issues/new) tàbí àwọn tó wà nínú `#wallet-dev` ìsọ̀rí lórí òpópónà náà. [Zcash R&D Discord ì í ë ¤ì 'ë¦¬í ¬ê° êμ¬ì§ .](https://discord.gg/xpzPR53xtU).

A later stable phase is planned once the intended RPC surface exists. Callers will then be expected to migrate onto Zallet’s methods, including the documented semantic differences.

---

## Ìṣẹ̀dá ilé-ìkọ́lé

Zallet ti pin sí àwọn workspace Cargo kí backend chain kọ̀ọ̀kan lè tọpinpin àwòrán ìgbẹ́kẹ̀lé tirẹ̀. Láti v0.1.0-beta.4 lọ, backend zebra nìkan ni a máa ń pèsè.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Àwọn ìdìpọ̀ méjèèjì ló ń ṣí ojú ọ̀nà kan náà. `wallet.db`. Títí dé v0.1.0-beta.3, ẹyìn-ìpele `zallet-zaino` tún wà. Tí `zallet.toml` rẹ bá sọ pé `backend = "zaino"`, yí i padà sí `backend = "zebra"`. Ìpamọ́ dátà Àpò Owó kò nílò ìṣíkiri, a sì lè pa àpò ìgbàanì `zaino` rẹ́ nínú àkójọ dátà rẹ.

Backend zebra ka ibi ipamọ data ipo `zebrad` taara, nítorí náà ó nílò `zebrad` tí a kọ́ pẹ̀lú ẹ̀yà `indexer` àti àkójọ-ìtọ́sọ́nà ipò rẹ̀ lórí kọ̀ǹpútà agbalejo kan náà. Zallet kan nínú àpótí kan tí ó ń bá `zebrad` kan sọ̀rọ̀ nínú àpótí mìíràn lórí nẹ́tíwọ́ọ̀kì kò ní ìṣètò tí a ṣe àtìlẹ́yìn fún títí backend tí nẹ́tíwọ́ọ̀kì nìkan yóò fi dé ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Ìmúṣẹ tí ó wọ́pọ̀:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet jẹ́ àpò owó **full-node wallet**: ó ń retí kí a ṣe ìmúṣẹ ojúlé. Kì í se oníṣe tí kò ní òǹkà (light client). fún àwọn àpò wálẹ̀tì àti àwọn sàràpátà alápapọ, wo [Zaino](Zaino.md) àti pé, [Àwọn Ìkànnì Lightwallet Nodes](Lightwallet_Nodes.md).

Zcash Foundation’s stack àkópọ̀ [Z3](https://github.com/ZcashFoundation/z3) ń ṣiṣẹ́ Zebra + Zallet papọ̀, pẹ̀lú Zaino àdádó tí a lè lò fún àwọn light client òde. Àwòrán rẹ̀ tí a dì mọ́lẹ̀ ti wà ṣáájú NU7 àti beta Zallet.4: wo [Z3 Stack](Z3_Stack.md) kí o tó lò ó.

---

## Àwọn Àkáǹtì, Adirẹsi àti Kọ́kọ́rọ́

Zallet ti wa ni itumọ yika ZIP 32 iroyin, ko `zcashd`Àkọsílẹ̀ tí kò hàn gbangba kan ṣoṣo tó wà.

- Iwe apamọwọ kan le gbe awọn mnemonics pupọ ti BIP 39. Mnemonic kọọkan jẹ gbongbo inawo ominira, eyiti a ṣe idanimọ nipasẹ ami ika ọwọ ** (`zip32seedfp1…`).
- **Awọn iroyin** ni a gba lati inu irugbin pẹlu atọka akọọlẹ ZIP 32. Ninu ọkan ninu awọn iṣẹlẹ Zallet wọn tun ni agbegbe kan. Aami idanimọ ti o ṣee gbe fun iwe-aṣẹ jẹ: `(seedfp, account index)`.
- Adirẹsi jẹ **ZIP 316 Unified Addresses**, ti a ṣe pẹlu: `z_getaddressforaccount`Àkọsílẹ̀ kan lè ní ọ̀pọ̀lọpọ̀ àdírẹ́sì; àwọn olùgba tí a fi ààbò bo kò ṣeé so pọ̀ nínú ẹkùn.
- Àwọn kókó ìnáwó tí wọ́n ń mú wá (`z_importkey`) àti àwọn àdírẹ́sì tí wọ́n ń lò fún wíwo lásán (`z_importaddress`) di awọn iroyin UUID ti ko ni ideri mnemonic.
- Àwọn kókó ìwòran lè jẹ́ èyí tí a ń tà jáde àti ti àwọ̀n (`z_exportviewingkey`, `z_importviewingkey`), pẹlu iṣọkan kikun wiwo bọtini ati ti nwọle wiwo awọn bọtini.

`getnewaddress` kò sí ìmúṣẹ. lo `z_getnewaccount` àti pé, `z_getaddressforaccount`.

If `keystore.require_backup` ó wà lórí (àwòrán tí wọ́n ṣí lọ síbi mìíràn) `zcashd`’s `walletrequirebackup`), Zallet kọ lati gba aṣẹ inawo tuntun lati inu mnemonic kan ti a ko jẹrisi afẹyinti rẹ.

---

## Àkọsílẹ̀ àti ààbò

Key ohun elo ti wa ni ** nigbagbogbo** encrypted. nibẹ ni ko si unencrypting mode ati ki o kò sí ìyípadà ninu awọn ọna šiše fun gbogbo data lati aarin-oorun to gun, tabi lori eyikeyi miiran ojula. `encryptwallet` RPC  pé `zcashd` wọn ò fìgbà kan rí fọwọ́ sí ọ̀nà yìí.

- Ìtòlẹ́sẹẹsẹ ń dá ẹ̀dá **age**, ipa ọ̀nà àbínibí sílẹ̀. `{datadir}/encryption-identity.txt`.
- Mnemonics ati awọn bọtini inawo ti a gbe wọle ni o wa fipamọ bi ọjọ ori ciphertexts ninu `wallet.db`.
- Ìyókù ìpamọ́ náà kò ní àdàkọ. Àtúnyẹ̀wò, àdírésì àti kókó wíwo ni a lè kà bí ẹnikẹni bá gba fáìlì náà.
- Àwòrán náà lè wà ní ìpamọ́ pẹ̀lú ọ̀rọ̀ àfi-ìmọ̀ (`generate-encryption-identity -p`) Ṣíṣí ọ̀nà pẹlú àwọn ohun èlò tó wà nínú rẹ. `walletpassphrase` RPC; dídì pẹ̀lú `walletlock`.
- Isonu faili idanimọ tabi ọrọigbaniwọle rẹ jẹ ki awọn bọtini inawo ko le gba pada. Ṣe afẹyinti idaniloju, gbogbo mnemonic, ati (ni lọtọ, ti paroko) eyikeyi `wallet.db` ẹ gba èyí.

Ṣíṣe ẹ̀dà `wallet.db` pẹ̀lú ọwọ́ nígbà tí Zallet ń ṣiṣẹ́ kì í ṣe ẹ̀dà ààbò (backup) tó ní ààbò: SQLite lè bàjẹ́. Láti v0.1.0-beta.4 lọ, lo pipaṣẹ (command) [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ó kọ àwòrán àfikún tí ó bá Ìṣípò Owó mu, tí a sì ti ṣàyẹ̀wò ìdúróṣinṣin rẹ̀, láti inú Àpò Owó tí ń ṣiṣẹ́ tàbí tí a ti dá dúró. Tí o bá fún un ní àkójọ fáìlì kan, yóò pe fáìlì náà ní `zallet-wallet-backup-<UTC time>.db`, kò sì ní kọ fáìlì tó ti wà tẹ́lẹ̀ kọ. Yóò jáwọ́ pẹ̀lú ìkìlọ̀ lẹ́yìn ìṣẹ́jú mẹ́wàá tí àwọn ìkọ̀wé Àpò Owó tó ń lọ lọ́wọ́ (fún àpẹẹrẹ, nígbà ìṣọ̀kan àkọ́kọ́) bá ń mú kí ẹ̀dà náà bẹ̀rẹ̀ láti ìbẹ̀rẹ̀ léraléra: tún gbìyànjú lẹ́yìn náà tàbí dá Àpò Owó dúró kọ́kọ́. Àfikún náà kò ní fáìlì ìdánimọ̀ age nínú. Ṣe àfikún fáìlì yẹn lẹ́ẹ̀kan, kí o sì tọ́jú rẹ̀ lọ́tọ̀ sí àwọn àfikún dátà ìpamọ́, nítorí ẹnikẹ́ni tó bá ní àwọn méjèèjì lè tú àwọn kọ́kọ́rọ́ náà.

---

## JSON-RPC ì í ë ¤ì 'í ̧ë¦¬ê3

Zallet ṣe àgbékalẹ̀ ìsopọ́-ìpín ti àwọn ìlànà tí a fi ń kọ ìwé. `zcashd` wallet RPCs lórí HTTP pẹ̀lú Basic auth. Bind to loopback. Lálàájùlọ́nà yóò gba inú ọ̀gbà tí a fi àdàkọ kọ. `rpc.allow_insecure_remote_bind` ó wà, kò sì ní ààbò kankan.

Àwọn ìyàtọ̀ pàtàkì tó wà nínú àwọn ìwádìí yìí: `zcashd`:

- Àwọn pápá ìdìbò lórí: `getwalletinfo` kò ní nǹkan kan nínú wọn. `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Àwọn owó náà ni **ZIP 317**. Kò sí ìnáwó kankan fún àwọn oníbàárà tí wọ́n bá fẹ́ lọ sókè òkun. `settxfee`.
- Ìkópa ìnáwó ń lọ sí àwọn PCZT (Partially Created Zcash Transactions, ZIP 374). Àwọn RPC ti PCZt wọ inú ẹ̀ka beta.
- Àgbáyé ** sync lock** ń dí ìsòwò àti lo RPC nígbà tí àpò-ìpamọ́ bá n mú tàbí tó ń bọ̀ sípò láti inú ètò ìṣètò (reorg) kan.`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Awọn ọna ti a fi silẹ ni imọran pẹlu: `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, àti `encryptwallet`Àwọn àtúnṣe náà wà nínú àkọsílẹ̀. [Ìwé Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Bí a ṣe bẹ̀rẹ̀ sí í ṣiṣẹ́.

Àwọn ọ̀nà ìfìmọ́lẹ̀ ìjọba (àwọn package Debian, Docker, àwọn fáìlì ìtújáde alakomeji) wà nínú [ìtọ́sọ́nà ìfìmọ́lẹ̀](https://zcash.github.io/zallet/guide/installation/index.html). Orúkọ àwọn àkójọ ìtújáde ni `zallet-v<version>-linux-<amd64|arm64>.tar.gz`, wọ́n sì ní `zallet` àti `zallet-zebra` nínú. Àwọn àwòrán Docker ni a ń tẹ̀ jáde gẹ́gẹ́ bí `zodlinc/zallet`.

Ìṣàn owó tuntun tí ó kéré jùlọ:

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

Darí `[indexer]` sí ibi ìpẹ̀kun JSON-RPC ti agbègbè fún `zebrad` pẹ̀lú `validator_address`. Ó pọndandan, kò sì ní localhost gẹ́gẹ́ bí ààyò. Backend zebra tún nílò `[indexer.read_state_service]` àti `zebrad` 7.0.0 tàbí èyí tó tuntun jù, tí a ṣe pẹ̀lú ẹ̀yà `indexer`, tí àkójọ ipò rẹ̀ wà lórí host kan náà, kí Zallet lè ka ipò chain tààrà. `indexer.db_path` ṣe àtòjọ backend Zaino tí a ti yọ kúrò nìkan: a kọbi ara sí i báyìí, a sì fi ìkìlọ̀ hàn.

A lè kọ àwọn àwòrán tí a lè tún ṣe pẹ̀lú [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, ibi ìpamọ́ àwòrán containerd, GNU Make).

---

## Migrate from zcashd (ì í ì ë§ ê°)

Fi ohun tó ti wà tipẹ́ náà sílẹ̀. `zcashd` dataadir titi ti o fi jẹrisi awọn iwontunwonsi ati atunṣe idanwo kan.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` jẹ nikan ni kọ pẹlu awọn `zcashd-import` Àwọn Àkànṣe Ìsọfúnni: Ka. `wallet.dat` àwọn ohun tó nílò `db_dump` lati ** Berkeley DB 6.2**, awọn ẹya ti o wa ni pipade. `zcashd` tí a lò.

Àwọn àlàyé oníṣe nípa ìgbésẹ̀-gbesẹ̀: [Itọsọna Iṣilọ: zcashd to Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Bawo ni Zallet ṣe jẹ ibatan si sọfitiwia miiran

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Ohun tó jẹ́ | Àpò Owó RPC ti Nódù Kíkún | Sẹ́fà olupin tí a dáàbò bò láti ìbẹ̀rẹ̀ | Àpò Owó àwọn olùlò ìkẹyìn | Nódù Ìfohùnṣọ̀kan | Atọ́ka / àropò lightwalletd |
| Ohun tó rọ́pò | Àpò Owó `zcashd` | Kì í ṣe àdàkọ `zcashd` tí a lè fi sípò lójúkan | Àwọn app alágbèéká/kọ̀ǹpútà | Nódù `zcashd` | `lightwalletd` |
| Ṣé ó nílò nódù agbègbè | Béẹ̀ni | Béẹ̀ni (Zebra ní ìbẹ̀rẹ̀) | Rárá (light client) | Ó jẹ́ nódù náà | Béẹ̀ni |
| Ìbáramu RPC zcashd | A ṣe é gẹ́gẹ́ bí ọ̀nà ìbáramu | Apá kékeré tí a yàn nìkan | Kò kan | Apá kan / ipò ìbáramu Zakura | API tó yàtọ̀ |
| Àwòṣe ìtọ́jú | Olùṣiṣẹ́ di àwọn kọ́kọ́rọ́ mú nínú `wallet.db` | Olupin tí a lè gba padà pẹ̀lú irúgbìn | Àwọn kọ́kọ́rọ́ ẹ̀rọ aṣàmúlò | Kò sí Àpò Owó | Kò sí kọ́kọ́rọ́ |

Zallet and **zecd** can both sit in front of Zebra. Pick Zallet when you need the `z_*` àpòòwé ojú àti ìyípadà ipa ọ̀nà láti inú `wallet.dat`. Yan zecd nigbati o ba fẹ olupin ti a fi bo-akọkọ ti o jẹ * ko* ni gbangba kan `zcashd` àdàkọ.

O wa ọja onibara ti o ya sọtọ ni awọn ile itaja. [zallet.io ì í ë ¤ì 'ë©'](https://www.zallet.io/) ohun elo yẹn kìí ṣe iṣẹ́ yìí.

---

## Àwọn ojúewé tó ní í ṣe pẹ̀lú rẹ̀

- [Àwọn Nódù Kíkún](Full_Nodes.md) — Zebra, Zakura, àti nódù `zcashd` tí a ti fẹ̀yìntì
- [Zebra Nódù Kíkún](Zebra_Full_Node.md) — àwọn ìwé ìkà tí ẹ̀rọ nódù Zallet máa ń kà láìyípadà
- [Zakura Nódù](Zakura_Node.md) — nódù ìfọwọ́sí àfidípò
- [Zaino](Zaino.md) — ẹ̀rọ atọ́ka àti olupin light-client (kò tún jẹ́ ẹ̀rọ ẹ̀yìn Zallet láti ìgbà beta.4)
- [Z3 Stack](Z3_Stack.md) — àkójọpọ̀ Zebra + Zallet
- [zecd](ZECD.md) — àwòrán apèsè Àpò Owó míì lórí librustzcash
- [Zcash Ṣíṣe Àpò Owó Báṣepọ̀](Zcash_Wallet_Syncing.md) — bí àwọn Àpò Owó Tí a dáàbò bò ṣe ń ṣàyẹ̀wò chain
- [Viewing Keys](Viewing_Keys.md)

## Àwọn Owó-ìṣúnná owó

- [ÌwéZallet ](https://zcash.github.io/zallet/)
- [zcash/zallet lórí GitHub](https://github.com/zcash/zallet)
- [Àwọn Ìtújáde](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 àkọsílẹ̀ àwọn àyípadà](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Àwọn ìtumọ̀ JSON-RPC tí a yí padà](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub ìtọ́sọ́nà ìṣípadà](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry ìtọ́sọ́nà Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet àkójọpọ̀ compose)](https://github.com/ZcashFoundation/z3)
- [Zcash Ìwádìí àti Ìdàgbàsókè Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
