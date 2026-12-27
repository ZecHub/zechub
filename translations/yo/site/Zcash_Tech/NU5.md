<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 bẹ̀rẹ̀ iṣẹ́ lórí mainnet Zcash ní Búlọ́ọ̀kù 1,687,104 (May 31, 2022 UTC).

> **Àkọsílẹ̀ ìtàn.** Ojú-ewé yìí ṣàlàyé NU5 gẹ́gẹ́ bí ó ti rí nígbà tí ó bẹ̀rẹ̀ iṣẹ́ ní May 31, 2022. Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó tẹ̀lé lè ti yí àwọn òfin wọ̀nyí padà. Fún ipò lọ́wọ́lọ́wọ́, wo [Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades).

NU5 (Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì 5) ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash [kẹfà](../start-here/network-upgrades), èyí tí [ZIP 252](https://zips.z.cash/zip-0252) gbé jáde. Ó jẹ́ ìmúdójúìwọ̀n kíríptógíràfì pàtàkì. Ó ṣe àgbékalẹ̀ ìlànà ìsanwó Tí a dáàbò bò Orchard, tí a kọ́ lórí ètò ìfìdí múlẹ̀ Halo 2, pẹ̀lú Àwọn Àdírẹ́sì Ìṣọ̀kan àti ọ̀nà tuntun fún Ìṣípò Owó ẹ̀yà 5. NU5 jáde nínú ìtújáde v5.0.0 ti Electric Coin Company's zcashd. A ti dáwọ́ lílo zcashd dúró láti ìgbà náà; wo [Àwọn Nódù Kíkún](/zcash-tech/full-nodes).

## Ní ṣókí

| | |
|---|---|
| **Ìgbà tí ó bẹ̀rẹ̀ iṣẹ́** | Búlọ́ọ̀kù mainnet 1,687,104, May 31, 2022 (UTC) |
| **Orúkọ mìíràn** | Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì 5, Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash kẹfà |
| **Ẹni tó gbé e jáde** | [ZIP 252](https://zips.z.cash/zip-0252), tí ó jáde nínú zcashd 5.0.0 |
| **Ẹ̀ka Ìfohùnṣọ̀kan ID** | c2d6d0b4 |
| **Àwọn ìyípadà pàtàkì** | Púùlù Orchard lórí Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), Àwọn Àdírẹ́sì Ìṣọ̀kan ([ZIP 316](https://zips.z.cash/zip-0316)), Ìṣípò Owó ẹ̀yà 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **trusted setup** | Kò sí fún Orchard |
| **Láti ìgbà Ironwood** | Orchard jẹ́ fún ìnáwó nìkan (NU6.3, July 28, 2026) |

## Ìdí tí ó fi ṣe pàtàkì

Púùlù tí a dáàbò bò lè ṣeé gbẹ́kẹ̀lé tó bí a ṣe lè gbẹ́kẹ̀lé ìṣètò tó dá a sílẹ̀. Àwọn Púùlù méjì àkọ́kọ́ tí a dáàbò bò ti Zcash, Sprout àti Sapling, nílò ayẹyẹ trusted setup ẹ̀ẹ̀kan ṣoṣo kọ̀ọ̀kan láti ṣe àwọn pàrámítà àṣírí wọn. Bí a bá ti pa àwọn pàrámítà wọ̀nyẹn mọ́ dípò kí a pa wọ́n run, ẹnì kan ì bá lè ṣe ZEC èké láìsí ẹni tó rí i. Púùlù Orchard ti NU5 fòpin sí àníyàn yìí nípa lílo ètò ìfìdí múlẹ̀ Halo 2, èyí tí kò nílò irú ayẹyẹ bẹ́ẹ̀.

## trusted setup

[Orchard](../zcash-tech/orchard) ni ìlànà tí a dáàbò bò tí NU5 ṣe àgbékalẹ̀, tí a sì ṣàlàyé rẹ̀ nínú [ZIP 224](https://zips.z.cash/zip-0224). A kọ́ ọ lórí ètò ìfìdí múlẹ̀ Halo 2, èyí tó ń lo ọ̀nà kan tí a ń pè ní ìṣírò PLONKish lórí ìyípo kòòtù Pallas àti Vesta. Àbájáde rẹ̀ ní ìṣe rọrùn: Halo 2 kò nílò trusted setup tàbí ọ̀wọ̀n ìtọ́kasí alágbékalẹ̀, nítorí náà kò sí pàrámítà àṣírí kankan tí a lè lò lọ́nà àìtọ́.

Sprout àti Sapling méjèèjì gbẹ́kẹ̀ lé trusted setup. Àwùjọ àwọn ènìyàn ṣe ayẹyẹ kan láti kọ́ àwọn pàrámítà Púùlù kọ̀ọ̀kan, gbogbo ènìyàn sì ní láti gbàgbọ́ pé ó kéré tán ọ̀kan nínú wọn pa apá tirẹ̀ nínú àṣírí náà run. Orchard mú ìròyìn yẹn kúrò. Àwọn Púùlù àtijọ́ ṣì wà lẹ́yìn NU5, nítorí náà ìlérí pé kò sí trusted setup kan àwọn owó tí o ní nínú Púùlù Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## Àwọn ohun tí NU5 yí padà

NU5 kó ọ̀pọ̀ ìyípadà Ìfohùnṣọ̀kan jọ, gbogbo wọn sì bẹ̀rẹ̀ iṣẹ́ papọ̀ ní Búlọ́ọ̀kù 1,687,104.

1. Ó fi Púùlù tí a dáàbò bò ti Orchard kún un (ZIP 224), ìlànà tó dá lórí Halo 2 tí a ṣàlàyé lókè.
2. Ó fi ìṣètò Ìṣípò Owó ẹ̀yà 5 kún un (ZIP 225), ìṣètò tí a tún ṣètò, tó ní àwọn agbègbè ọ̀tọ̀ọ̀tọ̀ fún Gbangba, Sapling, àti dátà Orchard tuntun. A yọ àwọn pápá Sprout kúrò, ìṣètò ẹ̀yà 4 àtijọ́ sì ṣì wúlò lẹ́yìn ìgbà tí ó bẹ̀rẹ̀ iṣẹ́.
3. Ó ṣe àgbékalẹ̀ Àwọn Àdírẹ́sì Ìṣọ̀kan àti àwọn viewing key ìṣọ̀kan (ZIP 316), èyí tí a ṣàlàyé ní abala tó tẹ̀lé.
4. Ó gba ọ̀nà tuntun fún dídènà àyípadà ID Ìṣípò Owó (ZIP 244), èyí tó ń ṣírò ID Ìṣípò Owó lọ́nà tuntun, tó ya ohun tí Ìṣípò Owó kan ń ṣe sọ́tọ̀ kúrò lọ́dọ̀ àwọn proofs àti signatures tó fún un láṣẹ.
5. Ó gba àwọn ìṣàfihàn ojúami Jubjub tó bófin mu (ZIP 216) láti mú àwọn ìṣàfihàn tí kò bójú mu kúrò, àti láti mú àwọn òfin tó pinnu ohun tó jẹ́ Ìṣípò Owó tó bófin mu lágbára sí i.
6. Ó mú kí a lè fi Ìṣípò Owó ẹ̀yà 5 ránṣẹ́ káàkiri Nẹ́tíwọ́ọ̀kì peer-to-peer (ZIP 239).

NU5 tún ṣe àtúnṣe sí ọ̀pọ̀ ZIP tó ti wà tẹ́lẹ̀ (32, 203, 209, 212, 213, 221, àti 401) kí wọ́n lè bá Púùlù Orchard tuntun mu.

## Àwọn Àdírẹ́sì Ìṣọ̀kan

Ṣáájú NU5, Púùlù kọ̀ọ̀kan ní irú àdírẹ́sì tirẹ̀, olùránṣẹ́ sì ní láti mọ irú èyí tí o fẹ́. Àwọn Àdírẹ́sì Ìṣọ̀kan, tí a ṣàlàyé nínú [ZIP 316](https://zips.z.cash/zip-0316), yí èyí padà. Àdírẹ́sì Ìṣọ̀kan kan lè kó àwọn olùgbà fún Púùlù tó ju ọ̀kan lọ jọ, nítorí náà Àpò Owó olùránṣẹ́ kàn yan èyí tó dára jù lọ nínú àwọn tí ó ń ṣe àtìlẹ́yìn fún.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Àwọn viewing key ìṣọ̀kan ń ṣiṣẹ́ bákan náà fún wíwo. Wọ́n fún ọ ní agbára wíwo nìkan káàkiri àwọn Púùlù tí àdírẹ́sì kan bo. Fún àlàyé sí i nípa èyí, wo ojú-ewé [Àwọn Viewing Key](../zcash-tech/viewing-keys).

## Ibi tí NU5 wà

NU5 tẹ̀lé àwọn ìmúdójúìwọ̀n àtijọ́ ti Zcash: Overwinter, Sapling, Blossom, Heartwood, àti Canopy. Ó bẹ̀rẹ̀ iṣẹ́ lórí mainnet ní May 31, 2022. A yan ìyípo kòòtù ti Orchard nítorí pé ó ń ṣe àtìlẹ́yìn fún recursion, èyí tó jẹ́ ìpìlẹ̀ fún iṣẹ́ Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì ọjọ́ iwájú. NU5 ni ìṣáájú tààrà sí ìlà àwọn ìmúdójúìwọ̀n NU6 àti NU6.x, tí wọ́n kọ́ lé Púùlù Orchard lórí, tí wọ́n sì tún ṣe àtúnṣe sí i lẹ́yìn náà.

## Àlàyé Àárín Gbùngbùn

Ìṣòro trusted setup: Sprout (2016) àti Sapling (2018) nílò ayẹyẹ ẹ̀ẹ̀kan ṣoṣo kọ̀ọ̀kan láti ṣe àwọn pàrámítà àṣírí, ààbò sì sinmi lórí pé ó kéré tán alábàáṣiṣẹ́pọ̀ kan pa àjákù tirẹ̀ run. Bí gbogbo àwọn alábàáṣiṣẹ́pọ̀ bá ti fi àṣírí pa ẹ̀dà kan mọ́, ó ṣeé ṣe láti ṣe ZEC èké. Orchard mú ìròyìn yẹn kúrò pátápátá: Halo 2 kò lo trusted setup tàbí ọ̀wọ̀n ìtọ́kasí alágbékalẹ̀, nítorí náà kò sí àṣírí tí ẹnikẹ́ni lè lò lọ́nà àìtọ́.

NU5 kó ọ̀pọ̀ ìyípadà Ìfohùnṣọ̀kan jọ, tí gbogbo wọn bẹ̀rẹ̀ iṣẹ́ papọ̀: Púùlù Orchard (ZIP 224), ìṣètò Ìṣípò Owó ẹ̀yà 5 (ZIP 225), Àwọn Àdírẹ́sì Ìṣọ̀kan (ZIP 316), dídènà àyípadà ID Ìṣípò Owó (ZIP 244), àwọn ìṣàfihàn ojúami Jubjub tó bófin mu (ZIP 216), àti fífi Ìṣípò Owó v5 ránṣẹ́ nípasẹ̀ peer-to-peer (ZIP 239). Ó tún ṣe àtúnṣe sí ZIP 32, 203, 209, 212, 213, 221, àti 401 kí wọ́n lè bá Púùlù tuntun mu.

## Àfiwé Àwòrán

Àwọn Púùlù àtijọ́ dà bí àpótí ìpamọ́ tí a dá kóòdù rẹ̀ sílẹ̀ ní ayẹyẹ àwùjọ ẹ̀ẹ̀kan ṣoṣo — o gbẹ́kẹ̀ lé pé gbogbo alábàáṣiṣẹ́pọ̀ gé ẹ̀dà tirẹ̀ sí wẹ́wẹ́. Orchard dà bí àpótí ìpamọ́ tí títì rẹ̀ tún ń ṣàyẹ̀wò ara rẹ̀ ní gbogbo ìgbà tí a bá lò ó: kò sí ayẹyẹ, kò sí àṣírí àgbà, kò sí ohun tí ẹnikẹ́ni lè ti pa mọ́. Àwọn Àdírẹ́sì Ìṣọ̀kan dà bí káàdì ìṣòwò tó ṣe àkójọ gbogbo ọ̀nà àbáwọlé — Gbangba, Sapling, Orchard — ẹni tó bá dé sì yan ilẹ̀kùn tí ó lè ṣí ní tòótọ́.

## Ìwádìí Jinlẹ̀

Halo 2 ń lo ìṣírò PLONKish lórí ìyípo kòòtù Pallas àti Vesta — ìyẹn ni àwọn kòòtù méjì tó bá ìsopọ̀ pairing mu, tí wọ́n sì ń ṣe àfikún sí ara wọn; èyí ló mú recursion ṣeé ṣe: àwọn proofs tó ń ṣàyẹ̀wò àwọn proofs mìíràn. Recursion yẹn ni ìpìlẹ̀ tí iṣẹ́ Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì ọjọ́ iwájú ti Zcash gbé lé lórí. Ìṣètò Ìṣípò Owó v5 ya àwọn agbègbè Gbangba, Sapling, àti Orchard sọ́tọ̀, ó sì yọ àwọn pápá Sprout kúrò; ìṣètò ẹ̀yà 4 àtijọ́ ṣì wúlò lẹ́yìn ìgbà tí ó bẹ̀rẹ̀ iṣẹ́. ZIP 244 tún ń ṣírò ID Ìṣípò Owó láti inú ohun tí Ìṣípò Owó náà ń ṣe, kì í ṣe láti inú proofs àti signatures tó fún un láṣẹ, èyí sì ń dènà àwọn ọ̀nà tí a lè gbà yí i padà.

## Àṣìṣe Tó Wọpọ̀

- **Ríronú pé NU5 mú trusted setup kúrò fún gbogbo Púùlù.** Orchard nìkan ni kò nílò ayẹyẹ; àwọn pàrámítà ti Sapling ṣì wà, nítorí náà ìlérí pé kò sí trusted setup kan àwọn owó tí a ní nínú Orchard.
- **Ríronú pé àwọn àdírẹ́sì tàbí Àpò Owó àtijọ́ dá iṣẹ́ dúró.** NU5 fi àwọn àṣàyàn kún un; àwọn irú àdírẹ́sì tó dá lórí Púùlù kọ̀ọ̀kan àti ìṣètò Ìṣípò Owó v4 ṣì wúlò.
- **Dàrú Orchard mọ́ Halo 2.** Orchard ni ìlànà/Púùlù tí a dáàbò bò; Halo 2 ni ètò ìfìdí múlẹ̀ tí ó ń lò.
- **Bíbá Àwọn Àdírẹ́sì Ìṣọ̀kan lò bí ẹni pé irú àdírẹ́sì kan ṣoṣo ni wọ́n.** Wọ́n jẹ́ ọ̀nà àfikún tí o lè bẹ̀rẹ̀ sí í lò tí Àpò Owó rẹ bá ṣe àtìlẹ́yìn fún wọn.
- **Gbàgbọ́ pé NU5 yí ìpèsè owó tàbí Àṣírí tó ti wà tẹ́lẹ̀ padà.** Ó fi Púùlù àti àwọn ìṣètò kún un; ZEC tó ti wà tẹ́lẹ̀ àti Àṣírí rẹ̀ kò yí padà.


## Ohun tó ṣẹlẹ̀ sí Orchard lẹ́yìn náà

Orchard ṣiṣẹ́ fún ọdún mẹ́rin kí àṣìṣe kan tó hàn gbangba. Ní òpin May 2026, olùṣèwádìí Taylor Hornby rí àṣìṣe ìdúróṣinṣin kan nínú àyíká Orchard: àṣẹ kan kò sí nínú ẹ̀rọ ìṣirò kan (CVE-2026-54496), tó ti wà láti ìgbà NU5. Kò sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà rí.

1. **June 2, 2026:** soft fork pajawiri dá àwọn Ìṣípò Owó Orchard dúró.
2. **June 3, 2026:** [NU6.2](/zcash-tech/nu6-2) ṣe àtúnṣe sí àyíká náà, ó sì tún mú Orchard ṣiṣẹ́.
3. **July 28, 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) fi Púùlù tuntun tí a dáàbò bò kún un. Orchard di èyí tí a lè ná owó jáde nìkan: iye lè jáde kúrò níbẹ̀, kò sì sí iye tuntun tó lè wọlé.

Àwọn Àdírẹ́sì Ìṣọ̀kan ṣì ń ṣiṣẹ́, nítorí pé Ironwood ń lo ètò olùgbà kan náà bí Orchard. Ojú-ewé [Halo](/zcash-tech/halo) ṣàlàyé àṣìṣe náà sí i.

## Ìtumọ̀ Àwọn Ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ rẹ̀ ní èdè rọrùn |
|---|---|
| Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (NU) | Ìyípadà tí a ṣètò papọ̀ sí àwọn òfin Ìfohùnṣọ̀kan ti Zcash, tí ó bẹ̀rẹ̀ iṣẹ́ ní gíga Búlọ́ọ̀kù pàtó kan |
| Orchard | Púùlù tí a dáàbò bò tí NU5 ṣe àgbékalẹ̀, tí a kọ́ lórí ètò ìfìdí múlẹ̀ Halo 2 |
| Halo 2 | Ètò ìfìdí múlẹ̀ tó wà lẹ́yìn Orchard, tí kò nílò trusted setup |
| trusted setup | Ayẹyẹ ẹ̀ẹ̀kan ṣoṣo tó ń ṣe àwọn pàrámítà àṣírí Púùlù, tí a sì gbọ́dọ̀ gbẹ́kẹ̀ lé pé a ó pa wọ́n run |
| Àdírẹ́sì Ìṣọ̀kan | Àdírẹ́sì kan ṣoṣo tó lè kó àwọn olùgbà fún Púùlù tó ju ọ̀kan lọ jọ (ZIP 316) |
| Ẹ̀ka Ìfohùnṣọ̀kan ID | Àmì ìdánimọ̀ tó ń tọ́ka sí ètò òfin tí Ìṣípò Owó kan jẹ́ ti |

## Àwọn Ìbéèrè Tó Wọpọ̀

<FaqItem q="Ǹjẹ́ NU5 yí ZEC mi tàbí Àṣírí mi padà?">

Rárá. NU5 fi Púùlù tuntun tí a dáàbò bò àti ìṣètò àdírẹ́sì tuntun kún un. Kò sí ohun tó yí ZEC rẹ tó ti wà tẹ́lẹ̀ padà, Àṣírí rẹ̀ náà kò sì dín kù. Nígbà yẹn, fífi owó sínú Orchard fún ọ ní Púùlù kan tí kò nílò trusted setup. Orchard kò ti gba iye tuntun mọ́ láti ìgbà Ironwood (NU6.3), nítorí náà owó tuntun tí a dáàbò bò máa ń lọ sí Púùlù Ironwood.

</FaqItem>

<FaqItem q="Kí ni Orchard?">

Orchard ni ìlànà tí a dáàbò bò ti Zcash tí NU5 ṣe àgbékalẹ̀. Ó ń ṣiṣẹ́ lórí ètò ìfìdí múlẹ̀ Halo 2, nítorí náà kò nílò ayẹyẹ trusted setup.

</FaqItem>

<FaqItem q="Ṣé mo ní láti ṣe ohunkóhun?">

Rárá. Àpò Owó tó ń ṣe àtìlẹ́yìn fún un ló ń bójútó NU5 fún ọ. O lè máa lo àwọn àdírẹ́sì àtijọ́, o sì lè bẹ̀rẹ̀ sí í lo Àwọn Àdírẹ́sì Ìṣọ̀kan nígbà tí Àpò Owó rẹ bá pèsè wọn.

</FaqItem>

<FaqItem q="Kí ni Àdírẹ́sì Ìṣọ̀kan?">

Àdírẹ́sì kan ṣoṣo tó lè ní àwọn olùgbà fún Púùlù tó ju ọ̀kan lọ. Àpò Owó olùránṣẹ́ yan Púùlù tí ó ń ṣe àtìlẹ́yìn fún, nítorí náà o kò nílò láti fún ènìyàn ní àdírẹ́sì ọ̀tọ̀ọ̀tọ̀ fún irú kọ̀ọ̀kan.

</FaqItem>

<FaqItem q="Ǹjẹ́ NU5 mú trusted setup kúrò fún àwọn owó àtijọ́ mi?">

Kì í ṣe fún ohun tó ti ṣẹlẹ̀ tẹ́lẹ̀. Orchard kò nílò trusted setup, ṣùgbọ́n àwọn pàrámítà àtijọ́ ti Púùlù Sapling ṣì wà lẹ́yìn NU5. Ìlérí pé kò sí trusted setup kan àwọn owó tí a ní nínú Púùlù Orchard.

</FaqItem>

<FaqItem q="Ǹjẹ́ ìṣètò Ìṣípò Owó àtijọ́ dá iṣẹ́ dúró?">

Kò rí bẹ́ẹ̀ nígbà yẹn. NU5 fi ìṣètò ẹ̀yà 5 kún un, ìṣètò ẹ̀yà 4 àtijọ́ sì ṣì wúlò lẹ́yìn tí ó bẹ̀rẹ̀ iṣẹ́. NU7 sọ àwọn Ìṣípò Owó ẹ̀yà 4 di èyí tí kò bófin mu nígbà tí ó bẹ̀rẹ̀ iṣẹ́ ní November 6, 2026 ([ZIP 259](https://zips.z.cash/zip-0259), tó ń gbé ZIP 2003 jáde).

</FaqItem>

## Ṣàyẹ̀wò Òye Rẹ

**Sprout àti Sapling nílò ayẹyẹ trusted setup. Kí ni Púùlù Orchard ti NU5 yí padà nípa èyí, kí sì nìdí tó fi ṣe pàtàkì?**

A kọ́ Orchard lórí ètò ìfìdí múlẹ̀ Halo 2, èyí tí kò nílò trusted setup tàbí ọ̀wọ̀n ìtọ́kasí alágbékalẹ̀. Èyí mú ewu pé a lè lo àwọn pàrámítà àṣírí tó ṣẹ́ kù láti ṣe ZEC èké kúrò. Ìlérí yìí kan àwọn owó tí a ní nínú Púùlù Orchard. Àwọn pàrámítà Sapling àtijọ́ ṣì wà lẹ́yìn NU5.

## Àwọn Ohun Èlò Ìtọ́kasí

- [ZIP 252: Ìgbéjáde Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì NU5](https://zips.z.cash/zip-0252)
- [ZIP 224: Ìlànà Tí a dáàbò bò ti Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Ìṣètò Ìṣípò Owó Ẹ̀yà 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Àwọn Àdírẹ́sì Ìṣọ̀kan àti àwọn Viewing Key Ìṣọ̀kan](https://zips.z.cash/zip-0316)
- [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: Ìtújáde zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Wo tún

- [Zcash Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades)
- [Àwọn Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Àwọn Viewing Key](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Àwọn Ojú-ewé Tó Jọra

- [Orchard](./Orchard.md) — bí ìlànà tí a dáàbò bò ti NU5 ṣe àgbékalẹ̀ ṣe ń ṣiṣẹ́
- [Halo](./Halo.md) — ètò ìfìdí múlẹ̀ tí kò nílò trusted setup tó wà lẹ́yìn Orchard
- [Àwọn Àdírẹ́sì Ìṣọ̀kan](./Unified_Addresses.md) — àlàyé jinlẹ̀ lórí lílo àwọn àdírẹ́sì ZIP 316
- [Sapling](./Sapling.md) — Púùlù tí a dáàbò bò tó ṣáájú, tó ṣì so mọ́ ayẹyẹ rẹ̀
- [NU6](./NU6.md) — ìmúdójúìwọ̀n tó tẹ̀lé, tí a kọ́ lórí Púùlù Orchard
- [zk_SNARKS](./zk_SNARKS.md) — ìmọ̀ ẹ̀rọ zero-knowledge tó wà ní ìpìlẹ̀

---

Àkójọpọ̀: [Ìwé Àkójọ Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades) · Èyí tó ṣáájú: [Canopy](../zcash-tech/canopy) · Èyí tó tẹ̀lé: [NU6](../zcash-tech/nu6)
