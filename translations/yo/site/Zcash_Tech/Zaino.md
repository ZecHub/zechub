<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zaino Atọ́ka

## Ní ṣókí

* **Zebra** ń fọwọ́ sí chain Zcash.
* **Zaino** ń ṣe atọ́ka dátà chain ti Zebra, ó sì ń pèsè àwọn API tí àwọn ohun èlò oníbàárà lè lò.
* **Zallet** ni èròjà Àpò Owó nínú ìṣètò Z3. Nínú ìṣètò Z3 àiyipada, Zallet bá Zebra sọ̀rọ̀ tààrà, kò sì nílò iṣẹ́ Zaino aládàáni.
* Iṣẹ́ Zaino aládàáni wúlò nígbà tí àwọn olùṣiṣẹ́ bá nílò ibi ìparí gRPC tó bá lightwalletd mu, aṣojú JSON-RPC, tàbí ìpìlẹ̀ fún àwọn Àpò Owó onífẹ́ẹ́rẹ́, àwọn olùṣàwárí, àwọn faucet, àti irú iṣẹ́ bẹ́ẹ̀.
* Zaino fi àtìlẹ́yìn fún Ironwood (NU6.3) kún un nínú ẹ̀dà 0.6.0. A kò mẹ́nu kan NU7 nínú àkọsílẹ̀ ìtújáde rẹ̀, nítorí náà ṣàyẹ̀wò ìtújáde tuntun jù lọ kí o tó ṣiṣẹ́ rẹ̀.

## Àlàyé Pàtàkì

Zaino jẹ́ atọ́ka Rust fún blockchain Zcash. Ó ń ka dátà chain láti ọ̀dọ̀ Nódù Kíkún Zebra kan. Ó ń pèsè dátà tí àwọn Àpò Owó, àwọn olùṣàwárí, àwọn faucet àti àwọn iṣẹ́ míì nílò, láìjẹ́ kí Zebra ṣe ojúṣe gbogbo atọ́ka tí àwọn ohun èlò oníbàárà ń lò.

### Ohun Tí Zaino Ń Ṣe

Zaino wà láàárín Zebra àti sọ́fítíwè oníbàárà. Zebra ni nódù Ìfohùnṣọ̀kan: ó ń gba blockchain Zcash sílẹ̀, ó ń fìdí rẹ̀ múlẹ̀, ó sì ń tẹ̀lé e. Zaino ń lo Zebra gẹ́gẹ́ bí orísun dátà chain, lẹ́yìn náà ó ń mú àwọn ojú ìwòye tí a ṣe atọ́ka sílẹ̀, kí àwọn ohun èlò oníbàárà lè béèrè lọ́wọ́ wọn lọ́nà tó gbéṣẹ́.

Ìyàtọ̀ yìí mú kí ojúṣe kọ̀ọ̀kan ṣe kedere:

| Èròjà | Ojúṣe |
|:--|:--|
| Zebra | Nódù Kíkún àti olùfọwọ́sí |
| Zaino | Atọ́ka àti iṣẹ́ API tí àwọn ohun èlò oníbàárà ń lò |
| Zallet | Iṣẹ́ Àpò Owó |
| lightwalletd | Sẹ́fàá light wallet àtijọ́ tí a ṣe Zaino láti rọ́pò tàbí láti bá a ṣiṣẹ́ pọ̀ |

Zaino ń pèsè iṣẹ́ fún light clients, full clients tàbí Àpò Owó, àti àwọn olùṣàwárí Búlọ́ọ̀kù. Ó ń fúnni ní ààyè sí chain tí a ti parí ìfìdímúlẹ̀ rẹ̀, chain tó dára jù lọ tí a kò tíì parí ìfìdímúlẹ̀ rẹ̀, àti dátà mempool tí Zebra tọ́jú.

### Bí Ó Ṣe Bá Zcash Stack Lọ́wọ́lọ́wọ́ Mu

Ìṣètò Z3 lọ́wọ́lọ́wọ́ dá lórí Zebra, Zallet, àti Zaino tó jẹ́ àṣàyàn.

Nínú ìfìdíṣẹ́ Z3 àiyipada, Zebra àti Zallet ń ṣiṣẹ́ pọ̀. Zallet ní àwọn ibi ìkówèésí atọ́ka ti Zaino nínú, ó sì ń sopọ̀ mọ́ JSON-RPC ti Zebra; nítorí náà, olùṣiṣẹ́ tó ń lo ìṣètò Àpò Owó agbègbè nìkan kò nílò iṣẹ́ Zaino aládàáni. Wo [Ìṣètò Z3](/zcash-tech/z3-stack) àti [Zallet](/zcash-tech/zallet).

A máa ń fi Zaino kún un nígbà tí olùṣiṣẹ́ bá fẹ́ pèsè iṣẹ́ fún àwọn oníbàárà òde. Nínú Z3, ó ń ṣiṣẹ́ lẹ́yìn àkójọpọ̀ Compose `indexer`, ó sì ń fi àwọn nǹkan wọ̀nyí kún un:

* ibi ìparí gRPC tó bá lightwalletd mu fún àwọn oníbàárà light wallet
* aṣojú JSON-RPC fún àwọn olùṣàwárí, àwọn faucet àti àwọn ẹ̀yìn iṣẹ́
* ibi ìpamọ́ dátà atọ́ka tí ó yàtọ̀ sí ipò chain ti Zebra

Èyí mú kí Zaino ṣe pàtàkì ní pàtàkì fún àwọn ẹ̀yìn Àpò Owó, àwọn olùṣiṣẹ́ ìpìlẹ̀ gbogbogbò, àwọn olùṣàwárí, àwọn faucet àti àwọn Olùdàgbàsókè Sọ́fítíwè tó ń dán àwọn iṣẹ́ tó nílò dátà chain Zcash tí a ṣe atọ́ka wò.

### Ipò Ìtújáde

Ẹgbẹ́ Zaino ń tẹ àwọn ìkéde ìtújáde jáde lórí [Zcash Àpéjọ Àwùjọ](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Àwọn tó ní í ṣe pẹ̀lú Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì ni:

| Ẹ̀dà | Ọjọ́ | Ìyípadà tó ṣe pàtàkì |
|---|---|---|
| 0.4.0 | Oṣù kẹfà 18, 2026 | Àtìlẹ́yìn NU6.2, tí a kéde gẹ́gẹ́ bí ìbáramu kíkún pẹ̀lú lightwalletd |
| 0.6.0 | Oṣù keje 13, 2026 | Àtìlẹ́yìn Ironwood kíkún (NU6.3), tí a kọ́ lórí Zebra 6.0.0. Àwọn olùṣiṣẹ́ ní láti ṣe ìmúdójúìwọ̀n kí Búlọ́ọ̀kù 3,428,143 tó dé |
| 0.8.0 | Oṣù kẹjọ 14, 2026 | Ìmúdójúìwọ̀n mempool pẹ̀lú àwọn ìgbésẹ̀ ìdínà àléébù ààbò |

Kò sí ìkéde kankan tó mẹ́nu kan NU7. Ṣàyẹ̀wò ìtújáde tuntun jù lọ lórí GitHub kí o tó ṣiṣẹ́ Zaino ní àkókò Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì.

## Zaino àti lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) ni sẹ́fàá light wallet ìpilẹ̀ṣẹ̀. Zaino ni ọ̀nà arọ́pò tó dá lórí Rust fún ojúṣe yìí. Ète rẹ̀ ni láti pèsè àwọn API tó bá tiẹ̀ ṣeé ṣe mu, kí àwọn Àpò Owó àti àwọn iṣẹ́ lè ṣí lọ sí i láìní láti tún gbogbo nǹkan kọ lẹ́ẹ̀kan náà.

Èyí kò túmọ̀ sí pé gbogbo ìfisílẹ̀ lightwalletd ti lọ sí Zaino. Àwọn tó ń ṣiṣẹ́ yẹ kí wọ́n ka Zaino sí apá kan ti àkójọpọ̀ ètò lọ́wọ́lọ́wọ́ tí ó dá lórí Zebra, kí wọ́n sì ṣàyẹ̀wò àkọsílẹ̀ iṣẹ́ àgbékalẹ̀ tuntun, àwọn ìtújáde, àti àwọn Pẹpẹ Àfihàn iṣẹ́ kí wọ́n tó yan ohun tí wọn yóò ṣiṣẹ́.

## Àwòrán / Àfiwé

Rò pé blockchain Zcash jẹ́ ibi ìpamọ́ ńlá kan tó kún fún àwọn ojú ìwé ìwé-àkọsílẹ̀.

Zebra ni olùtọ́jú ibi ìpamọ́ náà. Ó gba gbogbo ojú ìwé tuntun, ó ṣàyẹ̀wò pé ojú ìwé náà tẹ̀lé àwọn òfin, ó sì fi í sí ibi tó yẹ.

Zaino ni tábìlì ìtọ́kasí tó wà níwájú ibi ìpamọ́ náà. Ó ń ka ohun tí Zebra ti fi pamọ́, ó ń ṣe àwọn àkójọ fún wíwá kíákíá, ó sì ń dá àwọn àlejò lóhùn ní kíákíá. Àwọn light wallet, àwọn olùṣàwárí àti àwọn faucet ń wá sí tábìlì yìí láti béèrè àwọn ìbéèrè bíi “Kí ló wà nínú Búlọ́ọ̀kù yìí?” tàbí “Àwọn Ìṣípò Owó wo ló ń dúró de ìfìdímúlẹ̀ nínú mempool?”. Tábìlì ìtọ́kasí kì í pinnu àwọn ojú ìwé tó jẹ́ ojúlówó. Ojúṣe yẹn jẹ́ ti olùtọ́jú ibi ìpamọ́ náà.

Zallet, nínú ìṣètò Z3 àiyipada, ń ṣiṣẹ́ nínú ilé kan náà, ó sì ń lọ tààrà sí ọ̀dọ̀ olùtọ́jú ibi ìpamọ́ náà. Kò nílò tábìlì ìtọ́kasí náà.

### Àwọn àwòrán kan tó ṣàfihàn bí Zaino ṣe ń ṣiṣẹ́

#### Ìṣètò inú Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Ìṣètò Iṣẹ́ Ńláàyè Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Ìṣètò Ètò Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Àlàyé Jinlẹ̀

### Àwọn Àkọsílẹ̀ fún Olùṣiṣẹ́

Ọ̀nà ìfìdíṣẹ́ tó rọrùn jù lọ tí ó sì jẹ́ ìtọ́kasí aláṣẹ wà nínú ibi ìpamọ́ Z3. Z3 ní Zaino gẹ́gẹ́ bí iṣẹ́ àṣàyàn:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

 kọ́kọ́ ṣiṣẹ́ ìṣètò Z3 déédéé, kí o sì dúró de Zebra láti bá dátà mu kí o tó bẹ̀rẹ̀ àwọn iṣẹ́ tó gbẹ́kẹ̀ lé e lórí mainnet tàbí testnet.

Zaino ń pèsè onírúurú iṣẹ́ nẹ́tíwọ́ọ̀kì méjì. Iṣẹ́ gRPC ni API tí àwọn light wallet ń lò. Iṣẹ́ JSON-RPC jẹ́ fún ìbánisọ̀rọ̀ inú ẹ̀rọ agbègbè tàbí àwọn nẹ́tíwọ́ọ̀kì àdáni tó ṣeé gbẹ́kẹ̀ lé, àyàfi tí ìpele òde bá ń pèsè ààbò. Má ṣe ṣí ibi ìparí JSON-RPC tí kò ní ìjẹ́rìí tàbí ìsekóòdù sí Íńtánẹ́ẹ̀tì gbogbogbò.

## Àwọn Àṣìṣe Tó Ń Ṣẹlẹ̀

**Kíka Zaino sí Nódù Kíkún.** Zaino kì í ṣe olùfọwọ́sí. Zebra ló ń fọwọ́ sí chain; Zaino ló ń ṣe atọ́ka dátà láti inú Zebra.

**Ríronú pé gbogbo ìfìdíṣẹ́ Z3 nílò Zaino aládàáni.** Zallet lè sopọ̀ mọ́ Zebra tààrà nínú ìṣètò Z3 àiyipada. Bẹ̀rẹ̀ Zaino nígbà tí o bá nílò iṣẹ́ atọ́ka aládàáni fún àwọn oníbàárà òde.

**Sísọ pé àwọn ẹ̀yà ara tí a ṣètò láti ṣe ti wà ní ìfìdíṣẹ́ tẹ́lẹ̀.** README Zaino ṣàpèjúwe ààlà iṣẹ́ rẹ̀ gẹ́gẹ́ bí àtìlẹ́yìn gRPC àti JSON-RPC. Ṣàyẹ̀wò àkọsílẹ̀ ìtújáde àti àwọn ìwé ìtọ́sọ́nà lọ́wọ́lọ́wọ́ kí o tó sọ pé ẹ̀yà ara kan wà ní lílò.

**Ṣíṣí JSON-RPC láìṣọ́ra.** Ojú-ọ̀nà JSON-RPC ti Zaino jẹ́ fún ìbánisọ̀rọ̀ inú ẹ̀rọ agbègbè tàbí àwọn nẹ́tíwọ́ọ̀kì àdáni tó ṣeé gbẹ́kẹ̀ lé, àyàfi tí ìpele mìíràn bá ń dáàbò bò ó.

## Àwọn Ojú-ewé Tó Jọmọ́

- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes): àwọn sẹ́fàá tí àwọn light wallet ń sopọ̀ mọ́, lightwalletd àti Zaino, àti bí a ṣe ń yí láàárín wọn.
- [Zinder](/zcash-tech/zinder), atọ́ka Rust míì, láti ọ̀dọ̀ Zcash Foundation (alpha)
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node): nódù tí Zaino ti ń ka dátà chain rẹ̀.
- [Zallet](/zcash-tech/zallet): Àpò Owó nódù kíkún nínú ìṣètò Z3.
- [Ìṣètò Z3](/zcash-tech/z3-stack): Zebra, Zallet àti atọ́ka Zaino àṣàyàn tí a kó papọ̀.
- [Àfiwé Ìwọ̀n Atọ́ka: Zaino sí Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): àfiwé tí a lè tún ṣe láàárín àwọn atọ́ka lightwallet méjì.
- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes): àkótán sọ́fítíwè nódù kíkún Zcash.
- [Zcash Ṣíṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing): ìdí tí àwọn Àpò Owó tí a dáàbò bò fi nílò ìlànà ìmúṣiṣẹ́pọ̀ rárá.

### Àwọn Ohun Èlò

* [Zaino ibi ìpamọ́ GitHub](https://github.com/zingolabs/zaino)
* [Zaino àwọn ìtújáde](https://github.com/zingolabs/zaino/releases)
* [Zaino àkọsílẹ̀ ìtọ́sọ́nà tí a ṣe jáde](https://zingolabs.github.io/zaino/)
* [Ibi ìpamọ́ ìfìdíṣẹ́ Z3](https://github.com/ZcashFoundation/z3)
* [Zebra àkọsílẹ̀ ìtọ́sọ́nà](https://zebra.zfnd.org/)
* [Zaino ìjíròrò nípa Owó ìtìlẹ́yìn àti iṣẹ́ àgbékalẹ̀](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Ìgbà tí a ṣàtúnṣe kẹ́yìn:** Oṣù kọkànlá 2026
