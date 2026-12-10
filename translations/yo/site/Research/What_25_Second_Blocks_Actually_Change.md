# ZIP 218: Àwọn ohun tí ó ń yí padà ní ìṣẹ́jú mẹ́ẹ̀ẹ́dọ́gbọ̀n sí i

Nínú ìwádìí àwọn oníṣòwò owó NU7 tí ó parí ní ọjọ́ kẹrìnlá oṣù kẹsàn-án ọdún 2026, nǹkan bí 2,397,669 ZEC dìbò fún ZIP 218 àti 141.6 ZEC dìbò lòdì sí i, èsì 99.9%. Ọ̀pọ̀lọpọ̀ ìròyìn ló sọ pé "Zcash ń yára sí i." Òótọ́ ni, ṣùgbọ́n ó yọ ọ̀pọ̀lọpọ̀ ohun tí ìdámọ̀ràn náà ń ṣe kúrò àti ọ̀pọ̀lọpọ̀ ohun tí ó mọ̀ọ́mọ̀ ń pa mọ́.

Ojú ìwé yìí ṣàlàyé ZIP 218 láti inú ìwé tirẹ̀: ohun tí ó yípadà, ohun tí kò yípadà, àti ohun tí ó ná.

## Ẹ̀yà kúkúrú náà

| | Ṣáájú NU7 | Lẹ́yìn ZIP 218 (NU7) |
|---|---|---|
| Àkókò àfojúsùn láàárín àwọn Búlọ́ọ̀kù | 75 ìṣẹ́jú-àáyá | 25 ìṣẹ́jú-àáyá |
| Iye àwọn Búlọ́ọ̀kù fún ọjọ́ kan | 1,152 | 3,456 |
| Ìrànlọ́wọ́ Búlọ́ọ̀kù (àkókò halving lọ́wọ́lọ́wọ́) | 1.5625 ZEC | 0.52083333 ZEC |
| ZEC tuntun fún ọjọ́ kan | kò yípadà | kò yípadà |
| Àárín àkókò halving | 1,680,000 Búlọ́ọ̀kù | 5,040,000 Búlọ́ọ̀kù |
| Ààlà lórí àwọn ìgbésẹ̀ Tí a dáàbò bò fún Búlọ́ọ̀kù kọ̀ọ̀kan | kò sí (ààlà ìwọ̀n 2 MB nìkan) | 330 lápapọ̀, pẹ̀lú ààlà fún Púùlù kọ̀ọ̀kan |
| Iye àwọn Orchard tí a lè ṣe (Ìṣípò Owó tó ní ìgbésẹ̀ 2) | ní àfojúsùn 2.9 fún ìṣẹ́jú-àáyá kan | ní àfojúsùn 6.6 fún ìṣẹ́jú-àáyá kan |

![ZIP 218 cuts block target spacing from 75 seconds to 25, tripling daily blocks from 1,152 to 3,456, while dividing the per-block subsidy by the same factor of three from 1.5625 to 0.52083333 ZEC, so daily issuance stays at 1,800 ZEC and the halving interval stretches from 1,680,000 to 5,040,000 blocks to hold halving dates fixed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-block-timing.png)

Ìlọ́po mẹ́ta iye àwọn bulọọki, ọ̀kọ̀ọ̀kan sì san ìdá mẹ́ta iye náà. Ètò ìpèsè náà dúró sí ibi tí ó wà tẹ́lẹ̀.

## Kí nìdí tí o fi ń yí àkókò ìdènà padà

Àfojúsùn pàtàkì ni **àkókò ìdúró díẹ̀**. Ṣáájú NU7, ìsanwó kan máa ń dúró fún 75 ìṣẹ́jú àáyá ní àròpín kí ó tó gba ìjẹ́rìí àkọ́kọ́, láìka bí nẹ́tíwọ́ọ̀kì náà ṣe kún tó. Ní 25 ìṣẹ́jú àáyá, èyí dín sí 25 ìṣẹ́jú àáyá ní àròpín. ZIP náà tọ́ka sí àwọn ìsanwó níbi títà ọjà, àwọn ìdókòwò sí Pẹpẹ Pàṣípààrọ̀ àti àwọn afárá blockchain (ìrìnṣẹ́ tó ń gbé dúkìá kọjá láàrin blockchain méjì) gẹ́gẹ́ bí àwọn lílò tí èyí kàn jù lọ.

Àwọn kókó méjì láti inú ZIP náà yẹ kí a fi sọ́kàn:

- **Kò sọ fún ẹnikẹ́ni láti lo àwọn ìjẹ́rìí díẹ̀.** Fún àwọn olùlò tí wọ́n ní ìfaradà kan náà fún ewu ìpadàsẹ̀yìn bíi ti òní, ZIP náà ń retí àkókò ìjẹ́rìí láti sunwọ̀n síi ní ìlọ́po mẹ́ta díẹ̀.
- **Kìí ṣe àfikún iṣẹ́ ìparí.** ZIP náà ṣàpèjúwe ara rẹ̀ gẹ́gẹ́ bí àfikún sí àwọn ọ̀nà ìparí bíi Crosslink. Àwọn búlọ́ọ̀kù ìpìlẹ̀ tó yára ń ran lọ́wọ́ bóyá a fi ìpele ìparí kún un tàbí bẹ́ẹ̀ kọ́.

ZIP náà tún sọ pé ìlọ́po gíga nìkan ni a lè ṣe pẹ̀lú ìwọ̀n block tó tóbi jù. Ìdúró ni ìdí tí a fi yan àwọn block kúkúrú dípò.

## Àwọn ìyípadà wo ni

### Ifisilẹ: ZEC kanna fun ọjọ kan

Lílo iye awọn bulọọki ni ìlọ́po mẹ́ta yóò jẹ́ ìlọ́po mẹ́ta tí a bá ń fi ránṣẹ́ lójoojúmọ́ bí kò bá sí ohun mìíràn tí ó yípadà. ZIP 218 ń dènà èyí nípa pípín owó ìrànlọ́wọ́ fún bulọọki kọ̀ọ̀kan pẹ̀lú ìlọ́po mẹ́ta sí i nígbà tí NU7 bá ń ṣiṣẹ́.

ZEC** àsìkò ZEC ZEC

Ìrànlọ́wọ́ náà ni àpapọ̀ ZEC tuntun tí a dá fún gbogbo bulọọki kan. A ṣì ń gba ìpín ìdàgbàsókè àti owó ìdókòwò lọ́wọ́ rẹ̀, nítorí náà àwọn awakùsà ń gba owó tí kò tó iye gbogbo rẹ̀, gẹ́gẹ́ bí ó ti rí lónìí.

> **Àkọsílẹ̀ kan lórí nọ́mbà ZEC 0.26041666.** Àkọsílẹ̀ àlàyé ZIP's náà tẹ ìrànlọ́wọ́ post-NU7 jáde gẹ́gẹ́ bí ilẹ̀ (156250000 / 6) = 0.26041666 ZEC, àwọn ìròyìn kan sì ti tún un sọ. Àkọsílẹ̀ yẹn kò tọ́ nípa ìfàmọ́ra méjì: 156,250,000 zatoshi ti jẹ́ ìrànlọ́wọ́ post-Blossom, nítorí náà pípín in sí mẹ́fà kan Blossom factor ti méjì ní ìgbà kejì lórí NU7 factor ti mẹ́ta. Àgbékalẹ̀ ìlànà fún ilẹ̀ (1,250,000,000 / (2 · 3 · 4)) = 52,083,333 zatoshi ní ìdajì àtọ́ka lọ́wọ́lọ́wọ́. Ọ̀ràn ìmúṣẹ Zebra's fún ìyípadà yìí ([#11463](https://github.com/ZcashFoundation/zebra/issues/11463)) ṣàkọsílẹ̀ àkọsílẹ̀ náà gẹ́gẹ́ bí èyí tí ó ń ka iye Blossom factor lẹ́ẹ̀mejì, ó sọ fún àwọn olùṣe láti “ṣe ìgbékalẹ̀ náà, kìí ṣe àkọsílẹ̀ náà,” ó sì sọ pé a ti fi àtúnṣe kan sí ZIP. Iye tí ó tọ́ nígbà ìṣiṣẹ́ ni **0.52083333 ZEC**.

### Àwọn Halving máa ń pa àkókò wọn mọ́

Ìpíndọ́gba ìpíndọ́gba náà pọ̀ sí ìlọ́po mẹ́ta láti 1,680,000 blocks sí 5,040,000 blocks. Nítorí pé àwọn blocks náà máa ń dé ní ìlọ́po mẹ́ta nígbàkúgbà, ààbọ̀ blocks ṣì máa ń balẹ̀ ní àkókò kan náà bí wọ́n ṣe máa ń balẹ̀ láìsí ìyípadà náà. Àpapọ̀ iye ìpèsè kò ní ipa kankan lórí rẹ̀.

Èyí yàtọ̀ sí ìbéèrè ìtújáde mìíràn nínú ìwádìí NU7, níbi tí àwọn oníṣòwò owó ti dìbò láti pa ìdajì mọ́ dípò kí wọ́n fi ìlà tí a ti yọ́ rọ́pò wọn. ZIP 218 ń ṣiṣẹ́ pẹ̀lú àwòṣe ìdajì tó wà tẹ́lẹ̀, kò sì yí i padà.

### Awọn idiwọn tuntun lori awọn iṣe idaabobo fun bulọọki kọọkan

ZIP 218 fi àwọn ìdè kún iye ìṣiṣẹ́ ààbò tí bulọọki kan lè mú:

| Ààlà | Pupọ julọ fun bulọọki kọọkan |
|---|---|
| Gbogbo awọn adagun-odo ti a daabo bo ni a dapọ | 330 (Sprout JoinSplit kọ̀ọ̀kan jẹ́ 2) |
| Àwọn ìṣe Orchard | 330 |
| Àwọn ohun tí Sapling pẹ̀lú àwọn ohun tí a fi ń jáde | 300 |
| Sprout JoinSplits | 25 |

Àwọn apá tí ó hàn gbangba nínú ìṣòwò náà kò ní ipa lórí, ààlà ìwọ̀n bulọ́ọ̀kì 2 MB sì ṣì wà.

Àwọn ààlà náà wà nítorí pé àwọn búlọ́ọ̀kì púpọ̀ yóò túmọ̀ sí iṣẹ́ púpọ̀ fún àwọn àpò àti àwọn nódù. Pẹ̀lú àwọn ìbòrí tí a gbé kalẹ̀, ọ̀ràn búburú jùlọ yóò máa dára ju ti òní lọ, kódà pẹ̀lú iye àwọn búlọ́ọ̀kì ìlọ́po mẹ́ta:

- **Ṣíṣe àfikún owó àpò:** iye data tí ó pọ̀ jùlọ tí àpò kékeré kan lè gbà láti gbà sílẹ̀ ní ọjọ́ kan dín láti nǹkan bí 271 MB sí nǹkan bí 169 MB, èyí tí ó fẹ́rẹ̀ẹ́ jẹ́ ìdínkù 38%. Àwọn ìyípadà ìṣàyẹ̀wò tí ó burú jùlọ ní ọ̀ràn ìwádìí dínkù láti nǹkan bí 4.8 mílíọ̀nù sí nǹkan bí 2.3 mílíọ̀nù fún ọjọ́ kan.
- **Ìfìdíwọ̀n ìdènà:** Àwọn àmì ìṣàfihàn ZIP's fi ìdènà Orchard tó burú jùlọ sí nǹkan bí 432 ms lábẹ́ àwọn ààlà tuntun, ní ìfiwéra pẹ̀lú nǹkan bí 770 ms fún ọ̀ràn tó burú jùlọ lónìí. Fún Sapling ìṣàn náà pọ̀ sí i, láti nǹkan bí 3,175 ms sí nǹkan bí 272 ms.

Àwọn ìbòrí Sapling àti Sprout kò pọ̀ tó. Ní oṣù Karùn-ún ọdún 2026, Orchard ní 87.9% ti ZEC, Sapling 11.6% àti Sprout 0.5%, nítorí náà àwọn adágún kéékèèké ní àyè tó tó fún lílò wọn ní gidi nígbàtí ó ń fún ẹni tí ó kọlu ní àbùkù díẹ̀. Nítorí pé owó ZIP 317 gba owó kan náà fún ìgbésẹ̀ tó bófin mu ní gbogbo adágún, ẹni tí ó kọlu kò ní jèrè kankan nípa fífi spam sí adágún kan dípò òmíràn.

### Ìjádelọ́wọ́

Pẹ̀lú ìgbésẹ̀ Orchard 330 fún gbogbo ìdènà, ìṣòwò Orchard 2-action déédé kan bá ⌊330 / 2⌋ = ìgbà 165 fún gbogbo ìdènà. Ní gbogbo ìṣẹ́jú àáyá 25, èyí tó jẹ́ nǹkan bí **6.6 ìṣòwò fún ìṣẹ́jú àáyá**, láti nǹkan bí 2.9 lónìí — ZIP pè é ní ìbísí 2.3× nínú ìṣelọ́pọ́ Orchard déédé. Sapling ń jáde ní nǹkan bí 3.0 fún ìṣẹ́jú àáyá kan, ó sì tún ga ju ohun tí Orchard ń ṣe lónìí lọ.

### Ṣíṣe àtúnṣe ìṣòro

Àlàyé ìṣòro náà ń wọ́pọ̀ lórí fèrèsé àwọn bulọ́ọ̀kì tuntun. ZIP 218 gbé fèrèsé náà sókè láti bulọ́ọ̀kì 17 sí 102, nítorí náà ó ṣì bo nǹkan bí ìṣẹ́jú 2,550 ti àkókò gidi, àkókò kan náà tí ó bo nígbà tí Zcash bẹ̀rẹ̀ pẹ̀lú àwọn bulọ́ọ̀kì ìṣẹ́jú 150. ZIP náà fúnni ní ìdí méjì: láti yẹra fún jíjẹ́ kí àwọn ìkọlù ìṣàkóṣo ìṣòro rọrùn (ó tọ́ka sí ìṣẹ̀lẹ̀ MWEB ti Litecoin ní oṣù kẹrin ọdún 2026), àti láti dín ìyàtọ̀ ìgbà kúkúrú nínú àwọn àkókò bulọ́ọ̀kì kù.

Lẹ́yìn tí a bá ti mú un ṣiṣẹ́ tán, àkókò ìdènà yóò gba àkókò díẹ̀ kí ó tó lè dé ibi tí a fẹ́ dé. A retí pé ìyẹn yóò sì ṣàpẹẹrẹ ohun tó ṣẹlẹ̀ ní Blossom, nígbà tí Zcash lọ láti ìṣẹ́jú-àáyá 150 sí 75.

### Awọn aiyipada fun awọn nodes ati awọn apamọwọ

Àwọn wọ̀nyí ni àwọn àbá fún ìmúṣẹ dípò àwọn òfin ìfohùnṣọ̀kan:

- **Ìparí ìṣòwò:** Ìparí àìṣeédáádáá máa ń ga láti 40 sí 120 blocks, èyí tó máa ń jẹ́ ìṣẹ́jú 50 kan náà.
- **Ijinle atunṣe to pọ julọ:** Ààlà Zebra's ga soke lati 99 si 600 bulọọki, nipa wakati 4.2 ni iṣẹju-aaya 25, ferese kanna ti o bo nigba ifilọlẹ.
- **Jinlẹ̀ ìdákọ́ró fún àwọn ìṣòwò tí a dáàbò bò:** dúró ní àwọn búlọ́ọ̀kì mẹ́ta, nítorí náà ìdádúró náà dínkù láti ìṣẹ́jú 3.75 sí ìṣẹ́jú 1.25. ZIP náà tẹ̀lé àpẹẹrẹ Blossom níbí.
- **Ọ̀pọ̀ àwọn ohun tí a lè ṣe pẹ̀lú nẹ́tíwọ́ọ̀kì** ni a fi mẹ́ta ṣe ìwọ̀n rẹ̀, nítorí náà wọ́n máa ń bo àkókò kan náà.

## Kí ló dúró bákan náà

- ZEC ti a fun ni ọjọ kan, iṣeto idaji ati opin ipese
- Ààlà ìwọ̀n bulọ́ọ̀kì 2 MB
- Àwọn ìṣòwò tí ó ṣe kedere, èyí tí àwọn ààlà ìgbésẹ̀ tuntun kò kàn
- Ìdàgbàsókè Coinbase ní àwọn bulọ́ọ̀kì 100. Ṣàkíyèsí pé èyí túmọ̀ sí nǹkan bí ìṣẹ́jú 42 dípò nǹkan bí 125, nítorí pé iye náà wà ní àwọn bulọ́ọ̀kì, kì í ṣe àkókò.

## Ìtajà náà: àwọn búlọ́ọ̀kù tó ti pẹ́ jù

Àwọn búlọ́ọ̀kì tó yára kò ní ọ̀fẹ́. Búlọ́ọ̀kì tó ti bàjẹ́ jẹ́ búlọ́ọ̀kì tó wúlò tó máa ń pàdánù ìdíje láti wà nínú ẹ̀wọ̀n náà nítorí pé búlọ́ọ̀kì mìíràn ló kọ́kọ́ dé ọ̀dọ̀ nẹ́tíwọ́ọ̀kì náà. Bí àlàfo tó wà láàárín àwọn búlọ́ọ̀kì náà bá ṣe kúrú tó, bẹ́ẹ̀ náà ni èyí ṣe máa ń ṣẹlẹ̀ nígbà gbogbo, ZIP náà sì máa ń so ìwọ̀n tó ti bàjẹ́ mọ́ ìdàgbàsókè dídínà, àkókò ìfìdí múlẹ̀ àti ewu ìwakùsà.

- **Ṣáájú NU7:** nípa 0.4%, èyí tí àwọn àkọsílẹ̀ ZIP lè dín iye gidi kù nítorí pé agbára hash wà nínú àwọn Púùlù.
- **Ní ìṣẹ́jú-àáyá 25 ní ìmọ̀ ẹ̀rọ:** nípa 3.26%, tí a gbé kalẹ̀ lórí àwọn ìdádúró ìtànkálẹ̀ Zcash tí a wọ̀n.
- **Ìdánwò Devnet:** 99 nódù Zebra tí a pín káàkiri ní agbègbè tí wọ́n ń ṣe àwọn Búlọ́ọ̀kù 2 MB ní gbogbo àyè ìṣẹ́jú-àáyá 25 wọn ìwọ̀n Búlọ́ọ̀kù tó ti pẹ́ 4.86% àti ìwọ̀n fọ́ọ̀kì 0.37%. Ìtúnṣe kan ṣoṣo tí a nílò ni ìṣètò TCP. Nítorí pé devnet yẹn ti di Aláìní Olùṣàkóso Àárín ju mainnet òde òní lọ, ZIP ka àwọn wọ̀nyí sí àwọn nọ́mbà tó sún mọ́ àwọn nọ́mbà tó burú jùlọ.
- **Àmì ìtọ́kasí:** ZIP lo ìwọ̀n Búlọ́ọ̀kù tó ti pẹ́ nínú ẹ̀rí iṣẹ́ ìtàn Ethereum, 5.4%, gẹ́gẹ́ bí ààlà ààbò rẹ̀. Àwọn nọ́mbà devnet méjèèjì wà ní ìsàlẹ̀ rẹ̀.

Awọn iye owo kekere meji lo wa pelu. Awọn apamọwọ ina gba nipa 200 KB diẹ sii fun ọjọ kan ti awọn akọle bulọọki kekere. Ati nitori pe awọn bulọọki pupọ ni ilọpo mẹta, node kikun ti ko ti wa ni offline ni awọn bulọọki diẹ sii lati ṣe ilana nigbati o ba de, botilẹjẹpe bulọọki kọọkan din owo lati jẹrisi. ZIP naa gba mejeeji.

## Ipo ati Ago

- **ZIP ipò:** A gbero. Àwọn oníwun Dev Ojha àti Evan Forbes; a ṣẹ̀dá rẹ̀ ní 13 Oṣù Kẹta 2026.
- **Ìdìbò àwọn olùní owó:** Ó parí ní 14 Oṣù Kẹsàn-án 2026, pẹ̀lú ìtìlẹ́yìn 99.9%. Ìdìbò náà fi ààyò hàn; kò yí àwọn òfin Ìfohùnṣọ̀kan padà fúnra rẹ̀.
- **Àkókò Ìlànà:** Nínú ìkéde Zcash Community Forum ní 17 Oṣù Kẹsàn-án, àwọn àjọ ìdàgbàsókè gbà láti parí kóòdù náà ní 30 Oṣù Kẹsàn-án, NU7 lórí testnet ní 6 Oṣù Kẹwàá, àti láti ṣe ìpinnu ìkẹyìn ní 20 Oṣù Kẹwàá. NU7 ti ṣiṣẹ́ lórí mainnet ní gíga 3,543,405 ([ZIP 259](https://zips.z.cash/zip-0259)) ní 6 Oṣù Kọkànlá 2026 (UTC), nítorí náà ìfojúsùn ìṣẹ́jú-àáyá 25 ti bẹ̀rẹ̀ sí í ṣiṣẹ́.
- **Ìmúṣẹ:** A ń tọ́pasẹ̀ rẹ̀ nínú Zebra ([#11440](https://github.com/ZcashFoundation/zebra/issues/11440)) àti nínú Zakura ([PR #1066](https://github.com/zakura-core/zakura/pull/1066)).

## Kí ni èyí túmọ̀ sí fún ọ

- **Dídá ZEC:** kò sí ohun tí o lè ṣe. Ìwọ̀n owó rẹ àti ìṣètò ìpèsè kò ní ipa lórí rẹ̀.
- **Lílo àpò owó:** ṣe àtúnṣe nígbà tí àpò owó rẹ bá ń fi NU7 ránṣẹ́. Àwọn ìjẹ́rìí àkọ́kọ́ yóò dé ní ìgbà mẹ́ta ṣáájú àkókò náà.
- **Ṣíṣe nódù, pàṣípààrọ̀ tàbí iṣẹ́:** gbèrò láti ṣe àtúnṣe kí ó tó di pé a mú un ṣiṣẹ́, kí a sì tún ṣe àtúnyẹ̀wò àwọn ètò tí a wọ̀n nínú àwọn bulọ́ọ̀kì, nítorí pé iye bulọ́ọ̀kì tí a ti ṣe àtúnṣe ti bo ìdá mẹ́ta ìgbà tí ó ti ṣe tẹ́lẹ̀.

## Àwọn Orísun

- [ZIP 218: Ààyè Àfojúsùn ìṣẹ́jú 25-ìṣẹ́jú-àáyá](https://zips.z.cash/zip-0218)
- [ZIP 208: Ààyè Àfojúsùn Kíkúrú](https://zips.z.cash/zip-0208), àpẹẹrẹ Blossom
- [Àpérò: Ìdámọ̀ràn — Kúrò sí ìsàlẹ̀ àfojúsùn Bọ́ọ̀lù Zcash sí 25s](https://forum.zcashcommunity.com/t/proposal-lower-zcash-block-target-spacing-to-25s/54577)
- [Àpérò: Ìdínkù Àkókò Àkọsílẹ̀ Zcash Farahàn ní Ààbò fún NU7 pẹ̀lú Devnet- Zebra-only](https://forum.zcashcommunity.com/t/zcash-block-time-reduction-appears-safe-for-nu7-w-zebra-only-devnet/55586)
- [Àtẹ̀jáde Zebra #11463](https://github.com/ZcashFoundation/zebra/issues/11463), ìdajì àkókò ìdajì post-NU7 àti ìrànlọ́wọ́
- [Ìtẹ̀jáde Zebra #11440](https://github.com/ZcashFoundation/zebra/issues/11440), Ìtẹ̀lé ìṣiṣẹ́ ZIP 218
- Àwọn èsì ìdìbò NU7 àti àkókò ìwádìí, gẹ́gẹ́ bí Bitcoin.com News, crypto.news àti KuCoin ṣe ròyìn rẹ̀ (16–19 Oṣù Kẹsàn 2026)
