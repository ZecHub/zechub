<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zaino Atọ́ka

## Ní ṣókí

* **Zebra** ń fìdí chain Zcash múlẹ̀.
* **Zaino** ń tọ́ka sí dátà chain Zebra, ó sì ń pèsè àwọn API tí àwọn ohun èlò oníbàárà ń lò.
* **Zallet** ni ẹ̀yà Àpò Owó nínú àkójọpọ̀ Z3. Nínú ètò Z3 àiyípadà, Zallet ń bá Zebra sọ̀rọ̀ tààrà, kò sì nílò iṣẹ́ Zaino tí a fi sílẹ̀ lọ́tọ̀.
* Iṣẹ́ Zaino tí a fi sílẹ̀ lọ́tọ̀ wúlò nígbà tí àwọn olùṣiṣẹ́ bá nílò endpoint gRPC tó bá lightwalletd mu, aṣojú JSON-RPC, tàbí ìpìlẹ̀ fún àwọn Àpò Owó fúyẹ́, àwọn olùwádìí, àwọn faucet, àti àwọn iṣẹ́ tó jọ wọ́n.
* Zaino jẹ́ ìpìlẹ̀ ètò tó ń ṣiṣẹ́, ṣùgbọ́n kí àwọn olùṣiṣẹ́ tó lò ó ní ibi iṣẹ́ gidi, wọ́n yẹ kí wọ́n ṣàyẹ̀wò Zaino òṣìṣẹ́ àti ìwé Z3 fún àwọn àlàyé ìgbékalẹ̀ tó wà lọ́wọ́lọ́wọ́.

## Àlàyé Pàtàkì

Zaino jẹ́ atọ́ka Rust fún blockchain Zcash. Ó ń ka dátà chain láti ọ̀dọ̀ Nódù Kíkún Zebra. Ó ń pèsè dátà tí àwọn Àpò Owó, àwọn olùwádìí, àwọn faucet àti àwọn iṣẹ́ mìíràn nílò, láìfi gbogbo ojúṣe atọ́ka fún àwọn oníbàárà lé Zebra lọ́wọ́.

### Ohun Tí Zaino Ń Ṣe

Zaino wà láàárín Zebra àti sọ́fítíwè oníbàárà. Zebra ni nódù Ìfohùnṣọ̀kan: ó ń gbà, ń ṣàyẹ̀wò, ó sì ń tẹ̀lé blockchain Zcash. Zaino ń lo Zebra gẹ́gẹ́ bí orísun dátà chain, lẹ́yìn náà ó ń pèsè àwọn ìwòye tí a ti tọ́ka sí, èyí tí àwọn ohun èlò oníbàárà lè béèrè lọ́nà tó rọrùn.

Ìpínyà yìí mú kí ipa ẹ̀yà kọ̀ọ̀kan ṣe kedere:

| Ẹ̀yà | Ipa |
|:--|:--|
| Zebra | Nódù Kíkún àti olùfìdí múlẹ̀ |
| Zaino | Atọ́ka àti iṣẹ́ API fún àwọn oníbàárà |
| Zallet | Iṣẹ́ Àpò Owó |
| lightwalletd | Sẹ́fà Àpò Owó fúyẹ́ àtijọ́ tí a ṣe Zaino láti rọ́pò tàbí láti ṣiṣẹ́ papọ̀ pẹ̀lú rẹ̀ |

Zaino ń pèsè iṣẹ́ fún àwọn light client, àwọn oníbàárà kíkún tàbí Àpò Owó, àti àwọn olùwádìí Búlọ́ọ̀kù. Ó ń fúnni ní ààyè sí chain tí a ti fìdí rẹ̀ múlẹ̀, chain tó dára jùlọ tí a kò tíì fìdí rẹ̀ múlẹ̀, àti dátà mempool tí Zebra mú.

### Bí Ó Ṣe Bá Àkójọpọ̀ Zcash Stack Lọ́wọ́lọ́wọ́ Mu

Àkójọpọ̀ Z3 lọ́wọ́lọ́wọ́ dá lórí Zebra, Zallet, àti Zaino tí a lè fi kún un.

Nínú ìgbékalẹ̀ Z3 àiyípadà, Zebra àti Zallet ń ṣiṣẹ́ papọ̀. Zallet ń dé ọ̀dọ̀ Zebra tààrà, nítorí náà olùṣiṣẹ́ tó ń lo àkójọpọ̀ Àpò Owó agbègbè nìkan kò nílò láti bẹ̀rẹ̀ iṣẹ́ Zaino tí a fi sílẹ̀ lọ́tọ̀.

A máa ń fi Zaino kún un nígbà tí olùṣiṣẹ́ bá fẹ́ pèsè iṣẹ́ fún àwọn oníbàárà òde. Nínú Z3, ó ń ṣiṣẹ́ lábẹ́ profaili Compose `indexer`, ó sì ń fi àwọn wọ̀nyí kún un:

* endpoint gRPC tó bá lightwalletd mu fún àwọn oníbàárà Àpò Owó fúyẹ́
* aṣojú JSON-RPC fún àwọn olùwádìí, àwọn faucet, àti àwọn ẹ̀yìn iṣẹ́
* ibi ìpamọ́ dátà atọ́ka tó yàtọ̀ sí ipò chain Zebra

Èyí mú kí Zaino ṣe pàtàkì gan-an fún àwọn ẹ̀yìn Àpò Owó, àwọn olùṣiṣẹ́ ìpìlẹ̀ gbogbogbò, àwọn olùwádìí, àwọn faucet, àti àwọn Olùdàgbàsókè Sọ́fítíwè tó ń dán àwọn iṣẹ́ tó nílò dátà chain Zcash tí a ti tọ́ka sí wò.

### Zaino àti lightwalletd

lightwalletd ni sẹ́fà light wallet àkọ́kọ́. Zaino ni ọ̀nà arọ́pò tó dá lórí Rust fún ipa yìí. Ète rẹ̀ ni láti pèsè àwọn API tó bá ara wọn mu níbi tó bá ṣeé ṣe, kí àwọn Àpò Owó àti àwọn iṣẹ́ lè ṣí lọ sí i láìsí pé a tún kọ wọ́n pátápátá lẹ́ẹ̀kan náà.

Èyí kò túmọ̀ sí pé gbogbo ìgbékalẹ̀ lightwalletd ti ṣí lọ sí Zaino. Kí àwọn olùṣiṣẹ́ kà Zaino sí apá kan ti àkójọpọ̀ tó dá lórí Zebra lọ́wọ́lọ́wọ́, kí wọ́n sì ṣàyẹ̀wò ìwé iṣẹ́ agbára tuntun, àwọn ìtújáde àti àwọn pẹpẹ àfihàn iṣẹ́ kí wọ́n tó pinnu ohun tí wọ́n máa ṣiṣẹ́.

## Àwòrán / Àfiwé

Rò pé blockchain Zcash dà bí ibi ìkópamọ́ ńlá kan tó ní àwọn ojú ewé ìwé àkọsílẹ̀ owó.

Zebra ni olùtọ́jú ibi ìkópamọ́. Ó gba gbogbo ojú ewé tuntun, ó ṣàyẹ̀wò pé ojú ewé náà tẹ̀lé àwọn òfin, ó sì fi í sí ibi tó yẹ.

Zaino ni tábìlì ìtọ́kasí ní iwájú ibi ìkópamọ́ náà. Ó ń ka ohun tí Zebra ti fi sílẹ̀, ó ń ṣe àwọn àkójọ ìtọ́kasí kí a lè yára wá ohun kan, ó sì ń dá àwọn àlejò lóhùn kíákíá. Àwọn Àpò Owó fúyẹ́, àwọn olùwádìí àti àwọn faucet ń wá sí tábìlì yìí pẹ̀lú ìbéèrè bíi “Kí ló wà nínú Búlọ́ọ̀kù yìí?” tàbí “Àwọn Ìṣípò Owó wo ló ń dúró nínú mempool?” Tábìlì ìtọ́kasí kì í pinnu ojú ewé tó jẹ́ ojúlówó. Iṣẹ́ yẹn jẹ́ ti olùtọ́jú ibi ìkópamọ́.

Zallet, nínú ètò Z3 àiyípadà, ń ṣiṣẹ́ nínú ilé kan náà, ó sì ń lọ tààrà sí ọ̀dọ̀ olùtọ́jú ibi ìkópamọ́. Kò nílò tábìlì ìtọ́kasí náà.

### Àwọn àwòrán kan tó fi bí Zaino ṣe ń ṣiṣẹ́ hàn

#### Ìṣètò inú Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Ìṣètò Iṣẹ́ Lọ́wọ́lọ́wọ́ Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Ìṣètò Ètò Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Àlàyé Jinlẹ̀

### Àwọn Àkọsílẹ̀ fún Olùṣiṣẹ́

Ọ̀nà ìgbékalẹ̀ tó rọrùn jù lọ tí ó sì jẹ́ orísun àṣẹ ni ibi ìkópamọ́ Z3. Z3 ní Zaino gẹ́gẹ́ bí iṣẹ́ àṣàyàn:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Kọ́kọ́ ṣe ìṣètò Z3 déédéé, kí o sì dúró de Zebra kí ó parí ìmúṣiṣẹpọ̀ kí o tó bẹ̀rẹ̀ àwọn iṣẹ́ tó gbára lé e lórí mainnet tàbí testnet.

Zaino ń pèsè oríṣi iṣẹ́ nẹ́tíwọ́ọ̀kì méjì. Iṣẹ́ gRPC ni API tí lightwallet ń lò. A ṣe iṣẹ́ JSON-RPC fún loopback tàbí àwọn nẹ́tíwọ́ọ̀kì àdáni tí a gbẹ́kẹ̀ lé, àyàfi tí ìpele òde bá pèsè ààbò. Má ṣe ṣí endpoint JSON-RPC tí kò ní ìfàṣẹsí tàbí ìfipamọ́ ìbánisọ̀rọ̀ sí ayélujára gbogbogbò.

## Àṣìṣe Tó Wọpọ̀

**Lílò Zaino bíi pé ó jẹ́ Nódù Kíkún.** Zaino kì í ṣe olùfìdí múlẹ̀. Zebra ló ń fìdí chain múlẹ̀; Zaino ló ń tọ́ka sí dátà láti ọ̀dọ̀ Zebra.

**Ríro pé gbogbo ìgbékalẹ̀ Z3 nílò Zaino tí a fi sílẹ̀ lọ́tọ̀.** Zallet lè dé ọ̀dọ̀ Zebra tààrà nínú àkójọpọ̀ Z3 àiyípadà. Bẹ̀rẹ̀ Zaino nígbà tí o bá nílò iṣẹ́ atọ́ka tí a fi sílẹ̀ lọ́tọ̀ fún àwọn oníbàárà òde.

**Ṣíṣe àfihàn àwọn ẹ̀yà tí a wéwèé bí ẹni pé a ti gbé wọn sí iṣẹ́.** Zaino ṣì wà lábẹ́ ìdàgbàsókè tó ń lọ lọ́wọ́, nítorí náà ṣàyẹ̀wò àwọn àkọsílẹ̀ ìtújáde àti ìwé tuntun kí o tó sọ pé ẹ̀yà kan ti wà nílẹ̀.

**Ṣíṣí JSON-RPC síta láìṣọ́ra.** Ìbánisọ̀rọ̀ JSON-RPC ti Zaino jẹ́ fún loopback tàbí àwọn nẹ́tíwọ́ọ̀kì àdáni tí a gbẹ́kẹ̀ lé, àyàfi tí ìpele mìíràn bá ń dáàbò bò ó.

## Àwọn Ojúewé Tó Jọmọ́

- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes): àwọn sẹ́fà tí àwọn Àpò Owó fúyẹ́ ń sopọ̀ mọ́, lightwalletd àti Zaino, àti bí a ṣe lè yípadà láàárín wọn.
- [Zinder](/zcash-tech/zinder), atọ́ka Rust mìíràn, láti ọ̀dọ̀ Zcash Foundation (alpha)
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node): nódù tí Zaino ti ń ka dátà chain rẹ̀.
- [Zallet](/zcash-tech/zallet): Àpò Owó nódù kíkún nínú àkójọpọ̀ Z3.
- [Àkójọpọ̀ Z3](/zcash-tech/z3-stack): Zebra, Zallet àti atọ́ka Zaino àṣàyàn tí a ṣàkójọ pọ̀.
- [Àfiwé Ìwọ̀n Atọ́ka: Zaino àti Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): àfiwé tí a lè tún ṣe láàárín àwọn atọ́ka lightwallet méjì.
- [Àwọn Nódù Kíkún](/zcash-tech/full-nodes): àkótán sọ́fítíwè nódù kíkún Zcash.
- [Zcash Ìmúṣiṣẹpọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing): ìdí tí àwọn Àpò Owó tí a dáàbò bò fi nílò ìlànà ìmúṣiṣẹpọ̀ rárá.

### Àwọn Ohun Èlò Ìtọ́kasí

* Ibi ìkópamọ́ [Zaino GitHub](https://github.com/zingolabs/zaino)
* Àwọn ìtújáde [Zaino](https://github.com/zingolabs/zaino/releases)
* Ìwé àlàyé tí a ṣe jáde [Zaino](https://zingolabs.github.io/zaino/)
* Ibi ìkópamọ́ ìgbékalẹ̀ Z3 [](https://github.com/ZcashFoundation/z3)
* Ìwé àlàyé [Zebra](https://zebra.zfnd.org/)
* Ìjíròrò nípa Owó ìtìlẹ́yìn àti iṣẹ́ akanṣe [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Ìgbà tí a ṣe àtúnṣe gbẹ̀yìn:** Oṣù kọkànlá 2026
