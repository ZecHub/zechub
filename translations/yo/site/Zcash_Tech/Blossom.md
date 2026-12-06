<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

> Blossom lọ si ìkànnì Zcash mainnet ní block 653,600 (December 11, 2019 UTC).

Ohun tí ẹ óo mú lọ: bí Blossom ṣe jẹ́ kí àwọn ìdìpò Zcash dé ní ìlọ̀po méjì ju ti tẹ́lẹ̀ lọ láì yí iye ZEC tí nẹ́tàwọ̀n ń dá sílẹ̀ padà.

Blossom jẹ Zcash kan. [àtúnṣe síra ẹ̀rọ](../start-here/network-upgrades)A ṣe àtúnṣe rẹ̀. [ZIP 206 Àwọn ojúewé wọ̀nyí jápọ̀:](https://zips.z.cash/zip-0206), ati awọn oniwe-ori ifọkanbalẹ ayipada ti wa ni apejuwe ninu [ZIP 208 ìyẹn àwọn tó ń gbé nílùú](https://zips.z.cash/zip-0208). Blossom was a scalability upgrade: it shortened the target time between blocks from 150 seconds to 75 seconds, so blocks arrive about twice as often. The Electric Coin Company led and announced Blossom.

Ìdí tí èyí fi ṣe pàtàkì. Nígbà tí o bá fi ZEC ránṣẹ́, o máa ń dúró de Nẹ́tíwọ́ọ̀kì láti fìdí rẹ̀ múlẹ̀ nínú Búlọ́ọ̀kù kan. Tí àwọn Búlọ́ọ̀kù bá ń lọ díẹ̀díẹ̀, o máa ń dúró pẹ́ sí i. Ṣáájú Blossom, a retí Búlọ́ọ̀kù tuntun ní nǹkan bí gbogbo 150 ìṣẹ́jú-àáyá. Blossom dín àkókò tí a fẹ́ràn kù sí ìdajì, ó di 75 ìṣẹ́jú-àáyá, nítorí náà àwọn ìmúdájú máa ń yára dé, chain náà sì lè gbé Ìṣípò Owó púpọ̀ sí i láàárín àkókò kan náà. Ó ṣe èyí láìṣẹ̀dá ZEC púpọ̀ sí i tàbí yí àsìkò àwọn halving ọjọ́ iwájú padà. (NU7, tí a mú ṣiṣẹ́ ní Oṣù kọkànlá 2026, tún dín àkókò tí a fẹ́ràn kù sí 25 ìṣẹ́jú-àáyá lẹ́yìn náà lábẹ́ [ZIP 218](https://zips.z.cash/zip-0218), nípa lílo ọ̀nà kan náà.)

## Àkótán ní ṣókí (TL;DR)

- Blossom jẹ́ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì kẹta ti Zcash, ó sì bẹ̀rẹ̀ ṣiṣẹ́ ní búlọ́ọ̀kù mainnet 653,600 (Oṣù Kejìlá 11, 2019 UTC). ZIP 206 ni ó gbé e jáde, pẹ̀lú àyípadà pàtàkì rẹ̀ nínú ZIP 208.
- Ó dín àárín àkókò tí a fẹ́ kí ó wà láàárín búlọ́ọ̀kù kù láti ìṣẹ́jú-àáyá 150 sí ìṣẹ́jú-àáyá 75 — àwọn búlọ́ọ̀kù máa ń dé ní ìlọ́po méjì, nítorí náà àwọn ìmúdájú àkọ́kọ́ máa ń tètè dé, agbára ìṣiṣẹ́pọ̀ sì fẹ́rẹ̀ẹ́ di ìlọ́po méjì.
- Láti jẹ́ kí ìpèsè owó tuntun dúró ṣinṣin, ó gé èrè fún búlọ́ọ̀kù kọ̀ọ̀kan sí ìdajì, ó sì sọ àárín halving di ìlọ́po méjì, láti búlọ́ọ̀kù 840,000 sí búlọ́ọ̀kù 1,680,000.
- Àpapọ̀ ZEC tí a dá jáde fún àkókò kọ̀ọ̀kan àti àkókò gidi tí àwọn halving ọjọ́ iwájú yóò ṣẹlẹ̀ kò yí padà.
- Ìyípadà alágbára méjèèjì ni; gbogbo nódù gbọ́dọ̀ ṣe ìmúdójúìwọ̀n láti má bàa kúrò lórí chain.

## Àfiwéra Àwòrán (Visual analogy)

Blossom jẹ́ nẹ́tíwọ́ọ̀kì bọ́ọ̀sì kan tó ń sọ iye ìgbà tí wọ́n ń lọ di ìlọ́po méjì. Àwọn bọ́ọ̀sì máa ń dé ní gbogbo ìṣẹ́jú-àáyá 75 dípò gbogbo 150, nítorí náà o máa ń dúró fún àkókò tó dín ní ìdajì (ìmúdájú yára sí i), nẹ́tíwọ́ọ̀kì náà sì máa ń gbé àwọn arìnrìn-àjò tó jẹ́ ìlọ́po méjì (agbára gbigbe). Láti jẹ́ kí owó oṣù àwọn awakọ̀ náà wà bákan náà, a dín owó tí awakọ̀ kọ̀ọ̀kan ń gbà fún ìrìn-àjò kọ̀ọ̀kan kù sí ìdajì — àpapọ̀ owó oṣù ṣì jẹ́ bákan náà, ó kàn ń san jáde ní gbogbo ìrìn-àjò tó jẹ́ ìlọ́po méjì.

## Àwọn ìdìpọ̀ tó yára jùlọ

Blossom ká core ayipada jẹ o rọrun. awọn Zcash afojusun block spacing, ni akoko ti awọn nẹtiwọki ifọkansi fun laarin ọkan bulọọgi ati ki o tókàn, silẹ lati 150 aaya to 75 keji ([ZIP 208 ìyẹn àwọn tó ń gbé nílùú](https://zips.z.cash/zip-0208)A máa ń rí àwọn ìdìpò̀ nípa ẹrí iṣẹ́, nítorí náà àlàfo gidi láàrin wọn yí padà. ṣùgbọ́n nẹtiwọọki ní báyìí fẹ́ ṣe ìdìpọ̀ kan ni gbogbo wákàtí márùndínlọ́gọ́ta dípò ti ọ̀kọ̀ọ̀kan ọgọrun-un àti ogún.

Ohun méjì ló tẹ̀ lé e:

1. Àwọn ìdìpọ̀ máa ń dé ní ìgbà méjì ju ti tẹ́lẹ̀ lọ, nítorí náà ẹyọ-ẹsẹ lè gbé nǹkan bí iye àwọn ìṣòwò tó pọ̀ sí i nínú àkókò kan.
2. Ìṣirò rẹ yóò gba ìmúdájú àkọ́kọ́ ní kíákíá, nítorí pé o kò dúró pẹ̀lú fún àlàfo tó tẹ̀lé e.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Fífi àwọn owó tí wọ́n ń tẹ̀ jáde dúró ṣinṣin

Faster blocks raise a question. If Zcash made twice as many blocks and each block still paid the same reward, the network would create ZEC twice as fast. Blossom avoids that. It halved the reward paid per block, and it doubled the block-reward halving interval from 840,000 to 1,680,000 blocks ([ZIP 208 ìyẹn àwọn tó ń gbé nílùú](https://zips.z.cash/zip-0208)) Awọn bulọọki meji, ọkọọkan san idaji iye ti o ṣiṣẹ si iye kanna ti ZEC ṣẹda fun akoko kan. Eto ipese lapapọ ati awọn akoko ti awọn halving iwaju, wiwọn ni akoko gidi, ko yipada.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Àtúnṣe tí ó pọn dandan

Blossom je iyipada ti o ni ifọkanbalẹ meji, eyi tumọ si pe gbogbo node gbọdọ ṣe igbesoke lati tọju atẹle pq ([ZIP 206 Àwọn ojúewé wọ̀nyí jápọ̀:](https://zips.z.cash/zip-0206)). It was not optional for a node operator who wanted to stay in sync. Blossom activated at mainnet block 653,600 and carries its own consensus branch id, a tag that lets nodes and transactions confirm they are on the Blossom rules. The upgrade used Zcash's standard network upgrade mechanism ([ZIP 200 - Àwọn èèyàn tó ń gbé nílùú.](https://zips.z.cash/zip-0200)).

## Ibi Tí Blossom Ti Wà

Blossom je Zcash's third network upgrade. O tẹle Overwinter ati Sapling, o si wa niwaju Heartwood and Canopy. Ko dabi Sapling , eyi ti o tun ṣe atunṣe cryptography ipamọ Zcash, Blossum fojusi lori iwọn ati iyara. Iṣẹ akọkọ rẹ jẹ akoko pipin, kii ṣe awọn ẹya aṣiri tuntun.

## Àṣìṣe Tó Wọ́pọ̀

- **Rírò pé àwọn búlọ́ọ̀kù tó yára túmọ̀ sí ZEC púpọ̀ sí i.** Dídín ẹ̀san fún búlọ́ọ̀kù kọ̀ọ̀kan sí ìdajì nígbà tí a ńlọ́po ìwọ̀n búlọ́ọ̀kù mú kí ìtújáde náà dúró gẹ́gẹ́ bí ó ti rí fún ẹyọ àkókò kọ̀ọ̀kan.
- **Lílérò pé halving máa ṣẹlẹ̀ ṣáájú ní àkókò gidi.** Àárín àkókò halving di ìlọ́po méjì, láti 840,000 sí 1,680,000 búlọ́ọ̀kù, nítorí náà ọjọ́ halving ní àkókò gidi kò yí.
- **Kíkà “75 seconds” bí ìdánilójú.** Àfojúsùn proof-of-work ni; àárín àkókò gidi láàárín àwọn búlọ́ọ̀kù máa ń yàtọ̀ sí i.
- **Ìgbàgbọ́ pé Blossom jẹ́ Ìmúdójúìwọ̀n Àṣírí.** Iṣẹ́ rẹ̀ ni àkókò búlọ́ọ̀kù àti ìmúgbòòrò agbára nẹ́tíwọ́ọ̀kì — kò yí cryptography padà, ní ìyàtọ̀ sí Sapling.
- **Rírò pé àwọn tó ń ṣiṣẹ́ nódù lè foju kọ ọ́.** Blossom jẹ́ ìyípadà Ìfohùnṣọ̀kan alágbèéká méjì; nódù tí a kò ṣe ìmúdójúìwọ̀n sí máa yapa kúrò nínú nẹ́tíwọ́ọ̀kì.

## Àkójọ àwọn ọ̀rọ̀

| Àkókò ìgba | Ìtumọ̀ Gẹ̀ẹ́sì lásán |
|---|---|
| Block target spacing | Akoko ti nẹtiwọọki naa fẹ lati wa laarin bulọọki kan ati ekeji |
| Block reward | ZEC tuntun naa ṣẹda ati sanwo jade bi a ṣe n wa gbogbo bulọọki kọọkan |
| Halving interval | Iye awọn bulọọki melo lo kọja laarin idaji ere bulọọki kọọkan |
| Consensus branch id | Àmì kan tí ó ń fi àmì sí àwọn ìlànà nẹ́tíwọ́ọ̀kì tí ó ń tẹ̀lé nọ́ńbà tàbí ìṣòwò kan |
| Bilateral consensus change | Àyípadà òfin tí gbogbo nódù gbọ́dọ̀ gbà láti dúró lórí nẹ́tíwọ́ọ̀kì |
| Network upgrade (NU) | Àyípadà tí a ṣètò sí àwọn òfin ìfohùnṣọ̀kan Zcash's, tí a mú ṣiṣẹ́ ní gíga bulọ́ọ̀kì tí a ṣètò |

## Àwọn ìbéèrè tí a sábà máa ń béèrè

ṣé ọ̀rọ̀ Blossom yí iye ZEC tí ó wà padà tàbí ìgbà tí ìlàjì wáyé? rárá. owó èrè fún ààrá kan dín kù sí méjì àti àkókò tó fi ń díwọ́n ìlàjọ náà di ìlọ́po meji ní àsìkò yìí, nítorí èyí ni pé iye àwọn ZEC ti a dá sílẹ̀ nínú ẹyọ-akoko kò sì tún ṣe kíkọjúgbà ìlàjá ọjọ́ iwájú mọ́.

Ṣé Blossom yí ZEC mi tàbí ìpamọ́ mi padà? Rárá o. Blossom yí àkókò ìdènà àti ìṣirò ẹ̀bùn padà. Kò kan ìwọ̀n rẹ tàbí àwọn ìṣòwò rẹ tí a dáàbò bò.

kí ni 75 ìṣẹ́júkôjì túmọ̀ sí gan-an? ó jẹ àfojúsùn, kìí ṣe ìdánilójú. àwọn ẹyọ kọ̀ǹpútà tí a rí nípa èrí iṣẹ́, nítorí náà ìyàtọ̀ gidi láàrin awọn ẹyẹkọ̀ọ̀kan yàtọ̀ si ara wọn. nẹtiwọki ńlépa fún ọ̀kan ní nǹkan bí gbogbo ọjọ́á márùndínlọ́gọ́ta dípò 150 lọ́dọọdún.

Did I have to do anything when Blossom activated? If you ran a full node, you needed to upgrade it, because Blossom was mandatory. If you used a wallet, you needed a version that supported the new rules.

kí ló dé tí a fi dín èrè ìdìpò̀ kù ní ààlà? nítorí pé àwọn ìdìpọ̀ báyìí ń bọ̀ lọ́nà méjì ju ti tẹ́lẹ̀. dídín owó-ìdíwọ̀n fún ọ̀kọ̀ọ̀kan ìdìpó kúrò nínú nẹtiwúrù láti dá ZEC padà lẹ́sẹ̀mejì jù bẹ́ẹ̀ lọ.

Ìgbà wo ni Blossom ṣe àgbékalẹ̀? Ní ìsọ̀rí 653,600, ní December 11, 2019 UTC.

## Wádìí òye rẹ wò

Blossom ṣe kí àwọn ìdìpò Zcash dédé wọlé ní ìgbà méjì. Kí ló fà á tí èyí kò fi mú iye ìgbà tí a ń dá ZEC tuntun pọ̀ sí i?

<details>
<summary>Answer</summary>

Nítorí pé Blossom tún dín èrè tí wọ́n ń san fún ọ̀kọ̀ọ̀kan àlàfo kù, ó sì fi ìlọ́po méjì kún iye ìgbà tó yẹ kí wọ́n máa pín wọn sí apá kan láti 840,000 dé 1,680,000. Ìlọ́po méjì àwọn àlàfó náà ni ẹnì kọ̀ọ̀kan yóò gbà ní ìdájì owó yẹn, èyí á wá mú kó jẹ ZEC bíi tiwọn lódindi nígbà gbogbo, nítorí náà ètò bí a ṣe ń ṣètò dídá nǹkan jáde kò yí padà rárá bó bá di àkókò gidi.
</details>

### Àwọn Owó-ìṣúnná owó

[ZIP 208: Ìlàkókó tó kéré jùlọ ní ààrin àwọn ìlépa tí a fi ń ṣe àwárí.](https://zips.z.cash/zip-0208)

[ZIP 206: Ifilọlẹ ti Ilana Nẹtiwọki Blossom](https://zips.z.cash/zip-0206)

[Àtúnṣe sípínlẹ̀ Blossom Network](https://z.cash/upgrade/blossom/)

[Blossom Upgrade Improves Speed, Scalability, Capacity (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

### Ẹ tún wo:

[Àwọn Àtúnṣe sí Ìpínlẹ̀ Zcash](../start-here/network-upgrades)

[Ìṣèlú owó Zcash](../start-here/zcash-monetary-policy)

[Kí ni ZEC àti Zcash?](../start-here/what-is-zec-and-zcash)

[Àwọn Ìkànnì Pípéye](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

---

## Àwọn Ojúewé Tí Ó Jọmọ́

- [Sapling](./Sapling.md) — Ìmúdójúìwọ̀n tó ṣáájú (ìkọ́kọ́ ìkọ̀kọ̀, kì í ṣe àkókò)
- [Heartwood](./Heartwood.md) — Ìmúdójúìwọ̀n tó kàn nínú ìtẹ̀lé náà
- [Nódù Kíkún](./Full_Nodes.md) — ohun tó wà nínú ṣíṣiṣẹ́ nódù nípasẹ̀ àwọn ìmúdójúìwọ̀n tó di dandan
- [Àtòjọ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades) — gbogbo ìtẹ̀lé àkókò àwọn ìmúdójúìwọ̀n

Àtòjọ: [Atọka Awọn igbesoke Nẹtiwọki](../start-here/network-upgrades) · Àwọn tó ṣáájú: [Sapling](../zcash-tech/sapling) · Àtúnṣe: [Heartwood](../zcash-tech/heartwood)
