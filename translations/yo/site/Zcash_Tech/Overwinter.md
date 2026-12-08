<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Overwinter

> Overwinter bẹ̀rẹ̀ sí í ṣiṣẹ́ lórí mainnet Zcash ní Búlọ́ọ̀kù 347,500 (Oṣù Kẹfà 26, 2018 UTC).

## Àkótán Pàtàkì

* Overwinter ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash àkọ́kọ́, tí a mú ṣiṣẹ́ ní Búlọ́ọ̀kù 347,500 ní Oṣù Kẹfà 26, 2018 (UTC).
* Kò fi àwọn àbùdá Tí a dáàbò bò tuntun kún un. Iṣẹ́ rẹ̀ ni láti mú kí ó ṣeé ṣe láti gbé gbogbo ìmúdójúìwọ̀n tó tẹ̀ lé e jáde láìléwu.
* Ètò Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (ZIP 200) fún ìmúdójúìwọ̀n kọ̀ọ̀kan ní ID ẹ̀ka Ìfohùnṣọ̀kan àti gíga ìmúṣiṣẹ́.
* Ààbò ìṣerépadà ọ̀nà méjèèjì (ZIP 143) so Àmì-ìfọwọ́sí kọ̀ọ̀kan mọ́ ẹ̀ka kan, kí a má baà tún lo Ìṣípò Owó kan lórí ẹ̀ka mìíràn.
* Ìparí àkókò Ìṣípò Owó (ZIP 203) máa ń yọ Ìṣípò Owó kan kúrò nínú mempool bí a kò bá ti ṣe mining rẹ̀ nígbà tí ó bá dé gíga tí a yàn.

## Àlàyé Pàtàkì

Ohun tí wàá kọ́: bí Zcash ṣe kọ́ láti yí àwọn òfin tirẹ̀ padà láìléwu, àti ìdí tí ìpìlẹ̀ yẹn fi mú kí gbogbo ìmúdójúìwọ̀n tó tẹ̀ lé e, láti inú Sapling, ṣeé ṣe.

Overwinter jẹ́ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash [](../start-here/network-upgrades), àkọ́kọ́ lẹ́yìn ìgbà tí nẹ́tíwọ́ọ̀kì náà bẹ̀rẹ̀. A ṣàlàyé rẹ̀ káàkiri ọ̀pọ̀lọpọ̀ Àbá Ìmúdára Zcash: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203), àti [ZIP 143](https://zips.z.cash/zip-0143). Overwinter kò fi àwọn àbùdá Tí a dáàbò bò tuntun kún un. Dípò bẹ́ẹ̀, ó mú ìlànà náà lágbára kí àwọn ìmúdójúìwọ̀n ọjọ́ iwájú lè jáde láìléwu. [Electric Coin Company](../zcash-organizations/electric-coin-company) ló ṣàkọsílẹ̀ ìmúdójúìwọ̀n náà lórí ojúewé ìmúdójúìwọ̀n Zcash òṣìṣẹ́.

Ìdí tí èyí fi ṣe pàtàkì. Yíyí àwọn òfin blockchain tí ń ṣiṣẹ́ padà léwu. Tí o bá ṣe àṣìṣe, ẹ̀yà méjì nínú nẹ́tíwọ́ọ̀kì lè má fara mọ́ ara wọn, tàbí kí a lè ṣe ẹ̀dà Ìṣípò Owó kan tí a pinnu fún chain kan, kí a sì fi ránṣẹ́ sí òmíràn. Ṣáájú Overwinter, Zcash kò ní ọ̀nà ìṣọ̀kan tó wọ́pọ̀, tó sì ní ààbò lọ́wọ́ ìṣerépadà láti yí òfin padà. Overwinter ló ṣàtúnṣe èyí. Ó fún Zcash ní ìlànà òṣìṣẹ́ fún ìmúdójúìwọ̀n, àti pé ó ṣe pàtàkì gan-an, ó pèsè ààbò ìṣerépadà ọ̀nà méjèèjì, kí a má lè tún ṣe ìṣerépadà Ìṣípò Owó tó bófin mu lábẹ́ àwọn òfin kan ní ìbámu pẹ̀lú àwọn òfin mìíràn. Ìpìlẹ̀ yẹn ló mú kí ó ṣeé ṣe láti mú Sapling àti gbogbo ìmúdójúìwọ̀n tó tẹ̀ lé e ṣiṣẹ́ láìsí ìṣòro.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Ètò ìmúdójúìwọ̀n

Overwinter ló ṣe Ìlànà Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì, èyí tí a ṣàlàyé nínú [ZIP 200](https://zips.z.cash/zip-0200). Láti ìgbà yẹn, ìmúdójúìwọ̀n kọ̀ọ̀kan máa ń sọ ohun méjì: ID ẹ̀ka Ìfohùnṣọ̀kan tó ń dámọ̀ àwọn òfin tó wà lọ́wọ́lọ́wọ́, àti gíga ìmúṣiṣẹ́, ìyẹn Búlọ́ọ̀kù tí àwọn òfin tuntun ti máa bẹ̀rẹ̀ sí í ṣiṣẹ́. Èyí fún gbogbo ẹni tó ń ṣiṣẹ́ sọ́fitiwia Zcash ní àkókò tó ṣe kedere láti ṣe ìmúdójúìwọ̀n kí ìyípadà náà tó dé.

Overwinter fúnra rẹ̀ bẹ̀rẹ̀ sí í ṣiṣẹ́ lórí mainnet ní Búlọ́ọ̀kù 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) ló ń ṣàkóso bí nódù ṣe ń bá ara wọn lò ní àyíká ìmúdójúìwọ̀n. Kí ìmúṣiṣẹ́ tó dé, àwọn nódù máa ń fẹ́ láti so pọ̀ mọ́ àwọn ẹlẹgbẹ́ tó ń lo ẹ̀yà kan náà. Nígbà ìmúṣiṣẹ́, nódù á gé ìsopọ̀ kúrò lọ́dọ̀ àwọn ẹlẹgbẹ́ tó wà lórí ẹ̀ka Ìfohùnṣọ̀kan mìíràn, kí nẹ́tíwọ́ọ̀kì lè pínyà ní kedere gẹ́gẹ́ bí àwọn òfin tuntun dípò kí ó dàrú.

### Ààbò ìṣerépadà

Ìṣerépadà ni nígbà tí ẹnì kan bá mú Ìṣípò Owó tó bófin mu lórí chain kan, tó sì tún fi ránṣẹ́ lórí chain mìíràn. Overwinter ti ilẹ̀kùn yẹn pa pẹ̀lú ètò Àmì-ìfọwọ́sí tuntun, èyí tí a ṣàlàyé nínú [ZIP 143](https://zips.z.cash/zip-0143). Nígbà tí Àpò Owó bá fọwọ́ sí Ìṣípò Owó kan, Àmì-ìfọwọ́sí náà máa ń so mọ́ ID ẹ̀ka Ìfohùnṣọ̀kan chain tó wà lọ́wọ́lọ́wọ́. Ìṣípò Owó tí a fọwọ́ sí fún ẹ̀ka kan kò bófin mu lórí ẹ̀ka mìíràn, sí ọ̀nà méjèèjì. Ìyẹn ni ààbò ìṣerépadà ọ̀nà méjèèjì túmọ̀ sí.

Èyí ń ṣiṣẹ́ pọ̀ mọ́ ìṣètò Ìṣípò Owó ẹ̀yà tuntun 3 láti inú [ZIP 202](https://zips.z.cash/zip-0202), èyí tí wọ́n máa ń pè ní ìṣètò Overwintered nígbà míì. Ó fi àsíá fOverwintered àti ID ẹgbẹ́ ẹ̀yà kún un, èyí tó mú kó ṣe kedere àwọn òfin Ìfohùnṣọ̀kan tí Ìṣípò Owó kan jẹ́ ti. Gẹ́gẹ́ bí àǹfààní àfikún, ètò Àmì-ìfọwọ́sí tuntun náà tún mú kí ìmúdájú àwọn Ìṣípò Owó Gbangba yára sí i.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Ìparí àkókò Ìṣípò Owó

[ZIP 203](https://zips.z.cash/zip-0203) fi ìparí àkókò Ìṣípò Owó kún un. Ní báyìí, Ìṣípò Owó lè ṣètò gíga Búlọ́ọ̀kù ìparí rẹ̀. Tí a kò bá ṣe mining rẹ̀ nígbà tí ó bá dé gíga yẹn, àwọn nódù máa yọ ọ́ kúrò nínú mempool, yàrá ìdúró fún àwọn Ìṣípò Owó tí a ti gbé jáde tí a kò tíì fìdí múlẹ̀. Ṣáájú èyí, Ìṣípò Owó kan lè dúró láìfìdí múlẹ̀ fún ìgbà pípẹ́. Ìparí àkókò túmọ̀ sí pé Ìṣípò Owó tó dí mọ́lẹ̀ yóò parẹ́ fúnra rẹ̀ nígbẹ̀yìn, èyí tó dín àìdánilójú kù fún ọ, tó sì ń dènà kí mempool kún fún àwọn Ìṣípò Owó àtijọ́ tí a kò ṣe mining wọn.

### Ibi tí ó wà

Overwinter ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash àkọ́kọ́ lẹ́yìn ìgbà tí mainnet bẹ̀rẹ̀ ní Oṣù Kẹ̀wá 2016, wọ́n sì gbé e jáde ní ìmọ̀ọ́mọ̀ ṣáájú Sapling. Iṣẹ́ rẹ̀ ni láti pèsè àwọn ètò ìpìlẹ̀, kì í ṣe àwọn àbùdá tuntun. Nípa fífi ètò ìmúdójúìwọ̀n àti àwọn ohun èlò ààbò ìṣerépadà sílẹ̀ ṣáájú, ó fún gbogbo ìmúdójúìwọ̀n tó tẹ̀ lé e (Sapling, Blossom, Heartwood, Canopy, NU5, àti àwọn tó tẹ̀ lé wọn) ní ọ̀nà ààbò láti mú wọn ṣiṣẹ́.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Àwòrán / Àfiwé

Overwinter dà bí ojú irin tó ń yí padà sí ìtòlẹ́sẹẹsẹ àkókò tuntun. Gbogbo ènìyàn mọ ọjọ́ tí ìyípadà náà máa wá ṣáájú (gíga ìmúṣiṣẹ́) àti orúkọ ìtòlẹ́sẹẹsẹ tuntun náà (ID ẹ̀ka Ìfohùnṣọ̀kan).

A máa ń tẹ ìtòlẹ́sẹẹsẹ àkókò tí wọ́n rà á fún sórí gbogbo tikẹ́ẹ̀tì. Tikẹ́ẹ̀tì fún ìtòlẹ́sẹẹsẹ àtijọ́ kò wúlò lórí tuntun, bẹ́ẹ̀ ni tikẹ́ẹ̀tì fún tuntun kò wúlò lórí àtijọ́ (ààbò ìṣerépadà ọ̀nà méjèèjì). Tikẹ́ẹ̀tì kọ̀ọ̀kan tún ní ọjọ́ ìkẹyìn tí ó wúlò, kí tikẹ́ẹ̀tì tí a kò lò má bàa dúró títí láé (ìparí àkókò Ìṣípò Owó).

## Àṣìṣe Tó Wọ́pọ̀

- **Ríronú pé Overwinter fi Sapling tàbí Àdírẹ́sì Kírípítò Tí a dáàbò bò kún un.** Kò fi àwọn àbùdá Tí a dáàbò bò kún un. Sapling dé ní oṣù mẹ́rin lẹ́yìn náà lórí rẹ̀.
- **Ríronú pé ààbò ìṣerépadà ń ṣiṣẹ́ sí ọ̀nà kan ṣoṣo.** Àmì-ìfọwọ́sí máa ń so mọ́ ID ẹ̀ka Ìfohùnṣọ̀kan tó wà lọ́wọ́lọ́wọ́, nítorí náà kò bófin mu lórí ẹ̀ka mìíràn ní ọ̀nà méjèèjì.
- **Bíbá Oṣù Kẹfà 25 àti Oṣù Kẹfà 26 lò bí ìṣẹ̀lẹ̀ méjì ọ̀tọ̀ọ̀tọ̀.** Ìmúṣiṣẹ́ ṣẹlẹ̀ ní 01:37 UTC ní Oṣù Kẹfà 26, 2018, èyí tó jẹ́ Oṣù Kẹfà 25 nípasẹ̀ àkókò àdúgbò ní ọ̀pọ̀ agbègbè àkókò Ìwọ̀-Oòrùn.
- **Ríronú pé Ìṣípò Owó tó dí mọ́lẹ̀ yóò dúró nínú mempool títí láé.** Lẹ́yìn gíga ìparí àkókò rẹ̀, àwọn nódù máa yọ ọ́ kúrò.
- **Ríronú pé o ní láti ṣe nǹkan kan nípa Overwinter lónìí.** Gbogbo Àpò Owó àti nódù Zcash òde òní ti ń tẹ̀lé àwọn òfin rẹ̀ tẹ́lẹ̀.

## Ìwé Ìtumọ̀ Ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ Lásán |
|---|---|
| Network upgrade (NU) | Ìyípadà tí a ṣètò sí Ìfohùnṣọ̀kan Zcash, tí a mú ṣiṣẹ́ ní gíga Búlọ́ọ̀kù tí a yàn |
| Consensus branch id | Àmì ìdámọ̀ kúkúrú tó ń dámọ̀ àwọn òfin Ìfohùnṣọ̀kan tó wà lọ́wọ́lọ́wọ́ |
| Activation height | Búlọ́ọ̀kù tí àwọn òfin tuntun ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì ti bẹ̀rẹ̀ sí í ṣiṣẹ́ |
| Replay protection | Òfin tó dí Ìṣípò Owó tó bófin mu lórí chain kan lọ́wọ́ lílò lórí chain mìíràn |
| Mempool | Púùlù àwọn Ìṣípò Owó tí a ti gbé jáde ṣùgbọ́n tí a kò tíì ṣe mining wọn sínú Búlọ́ọ̀kù |
| Transaction expiry | Gíga Búlọ́ọ̀kù ìparí àkókò tí a ó fi yọ Ìṣípò Owó tí a kò ṣe mining rẹ̀ kúrò |

## Àwọn Ìbéèrè Tó Wọ́pọ̀

Ṣé Overwinter yí Àpò Owó ZEC mi tàbí Àṣírí mi padà? Rárá. Overwinter kò fi àbùdá tuntun kún un, kò sì kan àwọn Ìṣípò Owó Tí a dáàbò bò. Ó pèsè ètò ìpìlẹ̀ fún àwọn ìmúdójúìwọ̀n ọjọ́ iwájú tó ní ààbò. Kò kan owó rẹ tàbí Àṣírí rẹ.

Ṣé Overwinter fi Sapling tàbí Àdírẹ́sì Kírípítò Tí a dáàbò bò kún un? Rárá. Overwinter kò fi àwọn àbùdá Tí a dáàbò bò kún un. Ó pèsè ìpìlẹ̀ kí Sapling lè bẹ̀rẹ̀ sí í ṣiṣẹ́ láìléwu lẹ́yìn náà.

Kí ni ID ẹ̀ka Ìfohùnṣọ̀kan? Ó jẹ́ àmì kúkúrú tó ń dámọ̀ àwọn òfin tó wà lọ́wọ́lọ́wọ́. Àwọn Ìṣípò Owó máa ń so mọ́ ọn nígbà tí a bá ń fọwọ́ sí wọn, èyí ló fún Zcash ní ààbò ìṣerépadà rẹ̀.

Kí nìdí tí àwọn orísun kan fi sọ Oṣù Kẹfà 25, tí àwọn mìíràn sì sọ Oṣù Kẹfà 26? Overwinter bẹ̀rẹ̀ sí í ṣiṣẹ́ ní 01:37 UTC ní Oṣù Kẹfà 26, 2018. Ìyẹn ṣẹlẹ̀ díẹ̀ lẹ́yìn ọ̀gànjọ́ òru UTC, nítorí náà ní ọ̀pọ̀ agbègbè àkókò Ìwọ̀-Oòrùn, aago àdúgbò ṣì ń fi Oṣù Kẹfà 25 hàn. Búlọ́ọ̀kù kan náà àti àkókò kan náà ni.

Kí ni àǹfààní ìparí àkókò Ìṣípò Owó? Ó túmọ̀ sí pé Ìṣípò Owó tí a kò ṣe mining rẹ̀ kò ní dúró títí láé. Lẹ́yìn gíga ìparí àkókò rẹ̀, àwọn nódù máa yọ ọ́ kúrò, kí o má bàa máa méfò nípa ìsanwó tó dí mọ́lẹ̀.

Ṣé mo ní láti ṣe nǹkan kan? Rárá. Overwinter bẹ̀rẹ̀ sí í ṣiṣẹ́ ní 2018. Gbogbo Àpò Owó tàbí nódù Zcash òde òní ti ń tẹ̀lé àwọn òfin wọ̀nyí tẹ́lẹ̀.

## Dán Ìmọ̀ Rẹ Wò

Overwinter kò fi àwọn àbùdá Tí a dáàbò bò tuntun kún un. Nítorí náà, kí nìdí tí wọ́n fi ka á sí ọ̀kan lára àwọn ìmúdójúìwọ̀n tó ṣe pàtàkì jù lọ nínú ìtàn Zcash?

<details>
<summary>Ìdáhùn</summary>

Nítorí ó kọ àwọn ohun èlò ìpìlẹ̀ tí gbogbo ìmúdójúìwọ̀n tó tẹ̀ lé e gbára lé. Overwinter ló ṣe Ìlànà Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì àti ààbò ìṣerépadà ọ̀nà méjèèjì, ó sì fún Zcash ní ọ̀nà tó wọ́pọ̀, tó ní ààbò láti yí àwọn òfin Ìfohùnṣọ̀kan rẹ̀ padà. Láìsí ìpìlẹ̀ yẹn, Sapling àti àwọn ìmúdójúìwọ̀n tó tẹ̀ lé e kò bá lè bẹ̀rẹ̀ sí í ṣiṣẹ́ láìsí ìṣòro.
</details>

### Àwọn Ohun Èlò

[ZIP 200: Ìlànà Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](https://zips.z.cash/zip-0200)

[ZIP 201: Ìṣàkóso Ẹlẹgbẹ́ Nẹ́tíwọ́ọ̀kì fún Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Ìṣètò Ìṣípò Owó Ẹ̀yà 3 fún Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Ìparí Àkókò Ìṣípò Owó](https://zips.z.cash/zip-0203)

[ZIP 143: Ìmúdájú Àmì-ìfọwọ́sí Ìṣípò Owó fún Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](https://z.cash/upgrade/overwinter/)

### Wo Èyí Pẹ̀lú

[Zcash Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades)

[Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools)

[Nódù Kíkún](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Kí ni ZEC àti Zcash](../start-here/what-is-zec-and-zcash)

## Àwọn Ojúewé Tó Jọmọ́

- [Sprout](/zcash-tech/sprout): ìbẹ̀rẹ̀ àtilẹ̀wá tí Overwinter gbé ìpìlẹ̀ lé.
- [Sapling](/zcash-tech/sapling): ìmúdójúìwọ̀n àkọ́kọ́ tó lo ọ̀nà tí Overwinter ṣí sílẹ̀.
- [Zcash Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades): àkójọ kíkún àwọn ìmúdójúìwọ̀n ní ìtẹ̀síwájú.
- [Ìṣípò Owó](/using-zcash/transactions): bí àwọn Ìṣípò Owó Zcash ṣe ń ṣiṣẹ́ fún àwọn olùlò.
- [Nódù Kíkún](/zcash-tech/full-nodes): sọ́fitiwia tó ń mú àwọn òfin ìmúdójúìwọ̀n ṣẹ.

---

Àkójọpọ̀: [Ìwé àkójọ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades) · Tó ṣáájú: [Sprout](../zcash-tech/sprout) · Tó tẹ̀ lé: [Sapling](../zcash-tech/sapling)
