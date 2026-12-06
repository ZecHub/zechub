<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Heartwood

> Heartwood bẹ̀rẹ̀ iṣẹ́ lórí mainnet Zcash ní Búlọ́ọ̀kù 903,000 (Oṣù July 16, 2020 UTC).

Ohun tí o máa kọ́: bí Heartwood ṣe jẹ́ kí àwọn miner gba èrè Búlọ́ọ̀kù wọn tààrà sínú àwọn Àdírẹ́sì Kírípítò Tí a dáàbò bò, àti bí ó ṣe mú kí àwọn light client lè ṣàyẹ̀wò proof-of-work ti Zcash.

Heartwood jẹ́ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash [network upgrade](../start-here/network-upgrades), ìyípadà hard fork sí àwọn òfin Ìfohùnṣọ̀kan tí a ṣàlàyé ìfìsí rẹ̀ nínú [ZIP 250](https://zips.z.cash/zip-0250). Ó kó àwọn àyípadà ẹ̀yà ara méjì jọ: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase Tí a dáàbò bò) àti [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì pàtàkì kẹrin ti Zcash, àwọn [Electric Coin Company](../zcash-organizations/electric-coin-company) àti [Zcash Foundation](../zcash-organizations/zcash-foundation) sì jọ ṣe àtìlẹ́yìn fún un. Bí gbogbo Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash míì ṣe rí, ó gbé branch id Ìfohùnṣọ̀kan tuntun kalẹ̀, àmì kan tó ń dáàbò bo ìṣípò owó lọ́nà méjèèjì kí a má bàa tún ṣe ìṣípò owó kan tí a ṣe lábẹ́ àwọn òfin tuntun lórí chain àtijọ́, àti bẹ́ẹ̀ náà ní ìdakeji.

Heartwood máa ṣiṣẹ́ ní gíga Búlọ́ọ̀kù pàtó kan (903,000), kì í ṣe ní àkókò aago pàtó kan, nítorí náà ìṣẹ́jú pàtó tí o rí lórí Pẹpẹ Àfihàn lè yàtọ̀ díẹ̀ láti ibì kan sí òmíràn. Búlọ́ọ̀kù náà àti àkókò náà jẹ́ ọ̀kan náà.

Ìdí tí èyí fi ṣe pàtàkì. Àwọn miner ń gba ZEC tí a ṣẹ̀ṣẹ̀ dá ní gbogbo ìgbà tí wọ́n bá ṣe mining Búlọ́ọ̀kù kan. Ṣáájú Heartwood, owó tí wọ́n ń rí gbọ́dọ̀ wọ Àdírẹ́sì Gbangba kan, èyí tó ṣí sí gbogbo ènìyàn. Ẹnikẹ́ni lè wo iye tí miner kan rí àti ibi tí owó náà lọ lẹ́yìn náà. Heartwood jẹ́ kí èrè náà wọ Àdírẹ́sì Kírípítò Tí a dáàbò bò tààrà dípò bẹ́ẹ̀, kí owó tí miner ń rí lè wà ní Àṣírí. Ó tún mú kí ó ṣeé ṣe fún àwọn Àpò Owó fẹ́ẹ́rẹ́ àti àwọn chain míì láti ṣàyẹ̀wò proof-of-work ti Zcash láì gba gbogbo chain sílẹ̀.

## Coinbase Tí a dáàbò bò

Ìṣípò Owó coinbase ni ìṣípò owó pàtàkì tó ń san èrè Búlọ́ọ̀kù. Ṣáájú Heartwood, àwọn ohun tí ó ń jáde gbọ́dọ̀ jẹ́ Gbangba, nítorí náà ZEC tí a ṣẹ̀ṣẹ̀ dá fún miner máa ń bẹ̀rẹ̀ ní Àdírẹ́sì Gbangba. Heartwood yí àwọn òfin Ìfohùnṣọ̀kan padà kí, gẹ́gẹ́ bí ọ̀rọ̀ ZIP 213, àwọn ìṣípò owó coinbase lè ní àwọn ohun tí ó jáde Sapling. Ní ọ̀rọ̀ tó rọrùn, àwọn miner lè gba èrè tààrà sínú àwọn Àdírẹ́sì Sapling Tí a dáàbò bò báyìí. Àwọn ohun tí ó jáde láti inú coinbase Gbangba ṣì jẹ́ àtìlẹ́yìn, nítorí náà èyí jẹ́ àṣàyàn tuntun, kì í ṣe ìyípadà tí a fipá múni ṣe.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Ìdí tí Sapling fi kọ́kọ́ wá

Coinbase Tí a dáàbò bò dojúkọ àwọn ohun tí ó jáde ti Sapling ní pàtó, ìdí sì wà fún èyí. ZIP 213 ṣàlàyé pé Ìmúdójúìwọ̀n Sapling mú àwọn àyípadà ìṣètò àti ìmúdára iṣẹ́ wá, èyí tó mú kí ó ṣeé ṣe láti dáàbò bo owó tààrà nínú ìṣípò owó coinbase. Púùlù Tí a dáàbò bò ti Sprout ìpilẹ̀ nílò ohun èlò kọ̀ǹpútà púpọ̀ jù láti dáàbò bo owó ní tààrà nínú coinbase. Ètò ṣíṣe proof tó ṣiṣẹ́ dáadáa sí i àti ìrísí Ẹyọ-owó ti Sapling mú kí ó ṣeé ṣe. Sapling fúnra rẹ̀ ti fẹ̀ sí òfin àtijọ́ tó fòfin de àwọn ohun tí ó jáde láti coinbase Tí a dáàbò bò, kí òfin náà tún kan àwọn ohun tí ó jáde láti Sapling, Heartwood sì tú òfin náà sílẹ̀ láti gba wọn láàyè. Èyí jẹ́ àpẹẹrẹ tó dára bí àwọn Ìmúdójúìwọ̀n Zcash ṣe ń gbé ara wọn ró: ètò iṣẹ́ ìpìlẹ̀ ìmúdójúìwọ̀n kan di ìpìlẹ̀ fún èyí tó tẹ̀lé e.

## FlyClient

Heartwood tún yí ohun tí akọ́lé Búlọ́ọ̀kù ń ṣe commitment sí padà. A tún lo pápá akọ́lé tí orúkọ rẹ̀ jẹ́ hashFinalSaplingRoot tẹ́lẹ̀, a sì fún un ní orúkọ hashLightClientRoot. Ní báyìí ó ń ṣe commitment sí gbòǹgbò Merkle Mountain Range (MMR), ètò tó ń kó àwọn dátà àti metadata akọ́lé àwọn Búlọ́ọ̀kù àtijọ́ jọ lọ́wọ́lọ́wọ́, bí àkókò, àwọn ibi-afẹ́de ìṣòro, àwọn gbòǹgbò Sapling, iṣẹ́ tí a kó jọ, àti iye àwọn ìṣípò owó. Commitment yẹn jẹ́ kí light client tàbí chain òde lè ṣàyẹ̀wò proof-of-work ti Zcash pẹ̀lú proof kékeré kan tí ìwọ̀n rẹ̀ ń pọ̀ sí i ní ìbámu pẹ̀lú logarithm ti gígùn chain náà. Èyí ń mú kí àwọn Àpò Owó light client dára sí i, ó sì ń mú kí ìsopọ̀ pẹ̀lú àwọn olùdàgbàsókè ẹ̀kẹta àti cross-chain rọrùn sí i, nítorí pé client kò tún nílò láti gba gbogbo Búlọ́ọ̀kù sílẹ̀ kí ó tó lè gbẹ́kẹ̀ lé iṣẹ́ tó wà lẹ́yìn chain náà.

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Ibi tí Heartwood wà

Heartwood jẹ́ ìgbésẹ̀ kan nínú ọ̀wọ́ àwọn Ìmúdójúìwọ̀n Zcash, tí ọ̀kọ̀ọ̀kan ń fi apá kan kún un tí èyí tó tẹ̀lé e nílò. Overwinter àti Sapling dé ní 2018, Blossom sì dé ní 2019, àti Heartwood dé ní 2020 ní Búlọ́ọ̀kù 903,000. Canopy tẹ̀lé e lẹ́yìn náà ní 2020 ní Búlọ́ọ̀kù 1,046,400. Sapling ni ìjápọ̀ pàtàkì nínú chain yìí fún Heartwood: ẹ̀rọ rẹ̀ tó ń bójú tó Ìṣípò Owó Tí a dáàbò bò lọ́nà tó dára ni ohun èlò ìmọ̀ ẹ̀rọ tó ṣáájú, tó mú kí coinbase Tí a dáàbò bò ṣeé ṣe.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Ní ṣókí

- Heartwood bẹ̀rẹ̀ iṣẹ́ ní Búlọ́ọ̀kù mainnet 903,000 (Oṣù July 16, 2020 UTC), ZIP 250 ló sì gbé e kalẹ̀ pẹ̀lú branch id Ìfohùnṣọ̀kan tuntun fún ààbò ìṣípò owó lọ́nà méjèèjì.
- ZIP 213 (Coinbase Tí a dáàbò bò): àwọn ìṣípò owó coinbase lè ní àwọn ohun tí ó jáde Sapling, kí àwọn miner lè gba èrè Búlọ́ọ̀kù tààrà sínú Àdírẹ́sì Kírípítò Tí a dáàbò bò.
- ZIP 221 (FlyClient): hashLightClientRoot inú akọ́lé náà ń ṣe commitment sí Merkle Mountain Range, èyí tó ń jẹ́ kí àwọn light client ṣàyẹ̀wò proof-of-work pẹ̀lú àwọn proof tí ìwọ̀n wọn ń pọ̀ sí i ní ìbámu pẹ̀lú logarithm.
- Àwọn ohun tí ó jáde láti inú coinbase Gbangba ṣì jẹ́ àtìlẹ́yìn pátápátá — coinbase Tí a dáàbò bò jẹ́ àṣàyàn tuntun, kì í ṣe ohun tí a fipá múni ṣe.
- Ìfìsí máa ń ṣẹlẹ̀ ní gíga Búlọ́ọ̀kù, kì í ṣe ní àkókò aago, nítorí náà ìṣẹ́jú pàtó náà yàtọ̀ láàárín àwọn Pẹpẹ Àfihàn àti àwọn agbègbè àkókò.

## Àlàyé Pàtàkì

Ṣáájú Heartwood, ZEC tí a ṣẹ̀ṣẹ̀ dá fún miner gbọ́dọ̀ bẹ̀rẹ̀ ní Àdírẹ́sì Gbangba, nítorí náà ẹnikẹ́ni lè wo owó tí miner ń rí kí ó sì tọpa ibi tí ó lọ. ZIP 213 tú òfin Ìfohùnṣọ̀kan náà sílẹ̀ kí ìṣípò owó coinbase lè san àwọn ohun tí ó jáde Sapling, kí owó tí miner ń rí lè wà ní Àṣírí láti ìṣẹ́jú àkọ́kọ́ gan-an tí ó ti wà. Ó dojúkọ Sapling ní pàtó nítorí pé iṣẹ́ ṣíṣe proof tó dára ti Sapling mú kí ó ṣeé ṣe láti dáàbò bo owó nínú coinbase; proof wúwo ti Sprout kò ṣeé lò níbẹ̀.

ZIP 221 tún lo pápá akọ́lé hashFinalSaplingRoot gẹ́gẹ́ bí hashLightClientRoot. Ní báyìí ó ń ṣe commitment sí Merkle Mountain Range tí a kọ́ lórí dátà akọ́lé àwọn Búlọ́ọ̀kù àtijọ́ — àkókò, àwọn ibi-afẹ́de ìṣòro, àwọn gbòǹgbò Sapling, iṣẹ́ tí a kó jọ, àti iye àwọn ìṣípò owó. Nígbà náà, light client tàbí chain míì lè ṣàyẹ̀wò proof-of-work ti Zcash pẹ̀lú proof kékeré dípò gbígba gbogbo Búlọ́ọ̀kù sílẹ̀.

## Àfiwé Àwòrán

Ṣáájú: Wọ́n máa ń kọ owó ọjọ́-ìsanwó gbogbo miner sórí pátákó ìkéde gbogbo ènìyàn — iye owó àti ipa ọ̀nà rẹ̀ ṣeé kà fún ẹnikẹ́ni. Lẹ́yìn náà: Ọjọ́-ìsanwó lè dé sínú àpò ìwé tí a fi èdìdì dì. Bákan náà, Búlọ́ọ̀kù tuntun kọ̀ọ̀kan ń gbé èdìdì epo kékeré kan tí ó ṣàkójọ gbogbo Búlọ́ọ̀kù tó wà ṣáájú rẹ̀, kí àjèjì lè fìdí gbogbo chain iṣẹ́ múlẹ̀ ní ojú kan dípò kíkà gbogbo ojú-ewé.

## Ìwádìí Jinlẹ̀

Ìyípadà òfin náà ní ìtàn kan: Sapling ti fẹ̀ sí ìdènà ìpilẹ̀ lórí coinbase Tí a dáàbò bò kí ó tún kan àwọn ohun tí ó jáde láti Sapling, Heartwood sì gbé ìdènà náà kúrò kí ó lè gba wọn láàyè — àpẹẹrẹ tó mọ́ kedere bí ètò iṣẹ́ ìpìlẹ̀ ìmúdójúìwọ̀n kan ṣe di ìpìlẹ̀ fún ìmúdójúìwọ̀n tó tẹ̀lé e. Commitment MMR ń mú Àpò Owó fẹ́ẹ́rẹ́ àti ìsopọ̀ cross-chain dára sí i, níbi tí ṣíṣe àyẹ̀wò iṣẹ́ Zcash ti nílò kí a gba gbogbo chain sílẹ̀ tẹ́lẹ̀. Branch id Ìfohùnṣọ̀kan tí a fi kún un nígbà ìfìsí ń dáàbò bo ìṣípò owó lọ́nà méjèèjì: a kò lè tún ṣe ìṣípò owó tí a ṣe lábẹ́ àwọn òfin tuntun lórí chain àtijọ́, bẹ́ẹ̀ náà sì ni ní ìdakeji.

## Àṣìṣe Tí Ó Wọ́pọ̀

- **Ríronú pé coinbase Tí a dáàbò bò di ohun tí a gbọ́dọ̀ lò.** Àwọn ohun tí ó jáde láti inú coinbase Gbangba ṣì wúlò; àwọn miner ló ń yan.
- **Ríronú pé Sprout lè gba coinbase Tí a dáàbò bò.** Àwọn ohun tí ó jáde láti Sapling nìkan ni a gbà láàyè — ṣíṣe proof ti Sprout nílò ohun èlò kọ̀ǹpútà púpọ̀ jù.
- **Gbígbàgbọ́ pé FlyClient mú àìní Nódù Kíkún kúrò.** Ó ń ṣe ìránṣẹ́ fún àwọn light client àti àwọn olùṣàyẹ̀wò cross-chain; àwọn Nódù Kíkún ṣì ń mú kí Nẹ́tíwọ́ọ̀kì dúró ṣinṣin.
- **Wíwá àkókò aago ìfìsí pàtó kan.** A ṣàlàyé ìfìsí ní Búlọ́ọ̀kù 903,000, nítorí náà ìṣẹ́jú gangan lórí aago yàtọ̀.
- **Dídà hashLightClientRoot pọ̀ mọ́ hashFinalSaplingRoot àtijọ́.** A tún lo pápá kan náà, a sì fún un ní orúkọ tuntun.

## Ìtumọ̀ Àwọn Ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ Rọrùn |
|---|---|
| Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (NU) | Ìyípadà tí a ṣètò papọ̀ sí àwọn òfin Ìfohùnṣọ̀kan ti Zcash, tí a ń fi sí iṣẹ́ ní gíga Búlọ́ọ̀kù pàtó kan |
| Ìṣípò Owó Coinbase | Ìṣípò owó pàtàkì inú Búlọ́ọ̀kù kọ̀ọ̀kan tó ń san èrè Búlọ́ọ̀kù |
| Àdírẹ́sì Sapling Tí a dáàbò bò | Irú Àdírẹ́sì Zcash aládani tí Ìmúdójúìwọ̀n Sapling ṣe àgbékalẹ̀ |
| Coinbase Tí a dáàbò bò | Ìyípadà Heartwood tó jẹ́ kí a san àwọn èrè Búlọ́ọ̀kù sínú àwọn Àdírẹ́sì Sapling Tí a dáàbò bò |
| FlyClient | Ọ̀nà kan tó jẹ́ kí àwọn light client ṣàyẹ̀wò proof-of-work pẹ̀lú àwọn proof kéékèèké |
| Merkle Mountain Range (MMR) | Àkójọpọ̀ àkótán tó ń lọ lọ́wọ́lọ́wọ́ ti àwọn Búlọ́ọ̀kù àtijọ́, tí akọ́lé Búlọ́ọ̀kù ń ṣe commitment sí |
| Branch id Ìfohùnṣọ̀kan | Àmì tó ń tọ́ka sí àwọn òfin ìmúdójúìwọ̀n tí ìṣípò owó kan tẹ̀lé, tí a sì ń lò fún ààbò lòdì sí ṣíṣe ìṣípò owó lẹ́ẹ̀mejì |

## Àwọn Ìbéèrè Tí A Ń Béèrè

Ṣé Heartwood yí ZEC mi tàbí Àṣírí mi padà? Rárá. Heartwood kò kan àwọn owó tó ti wà lọ́wọ́ rẹ tẹ́lẹ̀. Ó fi àṣàyàn kún un fún àwọn miner láti gba èrè sínú àwọn Àdírẹ́sì Kírípítò Tí a dáàbò bò, ó sì mú ìtìlẹ́yìn fún àwọn light client dára sí i. Àwọn ìwọ̀ntúnwọ̀nsì rẹ àti àwọn ìṣípò owó Tí a dáàbò bò rẹ kò kan.

Kí ni coinbase Tí a dáàbò bò? Coinbase ni ìṣípò owó tó ń san èrè Búlọ́ọ̀kù. Heartwood jẹ́ kí èrè náà wọ Àdírẹ́sì Sapling Tí a dáàbò bò dípò Àdírẹ́sì Gbangba, kí owó tí miner ń rí lè wà ní Àṣírí.

Ṣé àwọn miner gbọ́dọ̀ gba èrè Tí a dáàbò bò báyìí? Rárá. Coinbase Tí a dáàbò bò jẹ́ àṣàyàn. Àwọn ohun tí ó jáde láti inú coinbase Gbangba ṣì jẹ́ àtìlẹ́yìn, nítorí náà àwọn miner lè yan èyíkéyìí nínú méjèèjì.

Kí nìdí tí coinbase Tí a dáàbò bò fi ń lo Sapling dípò Púùlù Sprout àtijọ́? Nítorí pé àwòrán tó ṣiṣẹ́ dáadáa sí i ti Sapling mú kí ó ṣeé ṣe láti dáàbò bo owó tààrà nínú coinbase. Púùlù Sprout àtijọ́ nílò ohun èlò kọ̀ǹpútà púpọ̀ jù láti ṣe é.

Kí ló yí padà fún àwọn light client? Ní báyìí, akọ́lé Búlọ́ọ̀kù ń ṣe commitment sí Merkle Mountain Range lórí àwọn Búlọ́ọ̀kù àtijọ́ nípasẹ̀ pápá hashLightClientRoot. Èyí jẹ́ kí àwọn light client àti àwọn chain míì ṣàyẹ̀wò proof-of-work ti Zcash pẹ̀lú àwọn proof kéékèèké tí ìwọ̀n wọn ń pọ̀ sí i ní ìbámu pẹ̀lú logarithm dípò gbogbo chain náà.

## Ṣàyẹ̀wò Òye Rẹ

Ṣáájú Heartwood, kí ló dé tí èrè Búlọ́ọ̀kù tí a san fún miner fi máa ń hàn ní gbangba, kí sì ni Heartwood yí padà?

<details>
<summary>Ìdáhùn</summary>

Àwọn ohun tí ó jáde láti Coinbase gbọ́dọ̀ jẹ́ Gbangba, nítorí náà èrè tuntun tí a dá fún miner máa ń wọ Àdírẹ́sì Gbangba tí ẹnikẹ́ni lè yẹ̀ wò. Heartwood yí àwọn òfin Ìfohùnṣọ̀kan padà (ZIP 213) kí àwọn ìṣípò owó coinbase lè ní àwọn ohun tí ó jáde Sapling, kí àwọn miner lè gba èrè wọn tààrà sínú àwọn Àdírẹ́sì Kírípítò Tí a dáàbò bò.
</details>

### Àwọn Ohun Èlò

[ZIP 250: Ìfìsí Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Heartwood](https://zips.z.cash/zip-0250)

[ZIP 213: Coinbase Tí a dáàbò bò](https://zips.z.cash/zip-0213)

[ZIP 221: FlyClient - Àwọn Àyípadà Ìpele Ìfohùnṣọ̀kan](https://zips.z.cash/zip-0221)

[Heartwood Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](https://z.cash/upgrade/heartwood/)

### Wo Èyí Pẹ̀lú

[Zcash Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades)

[Àwọn Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools)

[Àwọn Àpò Owó](../using-zcash/wallets)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Zcash Foundation](../zcash-organizations/zcash-foundation)

---

## Àwọn Ojú-ewé Tó Jọmọ́

- [Sapling](./Sapling.md) — ẹ̀rọ tó ń ṣiṣẹ́ dáadáa tó mú kí coinbase Tí a dáàbò bò ṣeé ṣe
- [Canopy](./Canopy.md) — ìmúdójúìwọ̀n tó tẹ̀lé e nínú ọ̀wọ́ náà
- [Àwọn Nódù Kíkún](./Full_Nodes.md) — ohun tí àyẹ̀wò kíkún ṣì ń pèsè
- [Ohun Tí Olùṣàwárí Búlọ́ọ̀kù Lè Rí](./What_a_Block_Explorer_Can_See.md) — ohun tí coinbase Gbangba àti Tí a dáàbò bò ń ṣí payá


Ọ̀wọ́: Àtọ́ka [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades) · Ti Ṣáájú: [Blossom](../zcash-tech/blossom) · Tó Tẹ̀lé: [Canopy](../zcash-tech/canopy)
