<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling bẹ̀rẹ̀ ṣíṣe lórí mainnet Zcash ní Búlọ́ọ̀kù (block) 419,200 (Oṣù Ọ̀wàrà 29, 2018, 02:15 UTC).

> **Àkọsílẹ̀ ìtàn.** Ojú-ìwé yìí ṣàpèjúwe Sapling gẹ́gẹ́ bí ó ti wà nígbà tí ó bẹ̀rẹ̀ ṣíṣe ní Oṣù Ọ̀wàrà 29, 2018. Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (network upgrade) tó tẹ̀lé lè ti yí àwọn òfin wọ̀nyí padà. Fún ipò lọ́wọ́lọ́wọ́, wo [Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades).

Sapling ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash pàtàkì kejì, tí ó bẹ̀rẹ̀ ṣíṣe ní ọdún kejì ayẹyẹ ìrántí Zcash. Ó jẹ́ hard fork Ìfohùnṣọ̀kan (consensus) tí ó tún bí a ṣe ń kọ́ àwọn Ìṣípò Owó (transaction) tí a dáàbò bò (shielded) (àṣírí) pọ̀. A ṣàlàyé ìgbékalẹ̀ náà nípasẹ̀ ZIP 205, àwọn òfin Àmì-ìfọwọ́sí Kíríptógíràfì (signature) tuntun fún Ìṣípò Owó nípasẹ̀ ZIP 243, tí àwọn méjèèjì sì gbé orí ZIP 200, ìlànà Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì. Àwọn kúlẹ̀kúlẹ̀ rẹ̀ wà nínú Zcash Protocol Specification. Electric Coin Company kọ́ ìmúdójúìwọ̀n náà, ó sì gbé ẹ̀yà àkọ́kọ́ tí ó ṣe àtìlẹ́yìn fún un jáde, zcashd 2.0.0, ní Oṣù Ògún 2018. Lórí chain, nẹ́tíwọ́ọ̀kì náà ń dá àwọn òfin Sapling mọ̀ nípasẹ̀ ìd ẹ̀ka Ìfohùnṣọ̀kan rẹ̀.

## Ìwòye kíákíá

| | |
|---|---|
| **Ìbẹ̀rẹ̀ ṣíṣe** | Búlọ́ọ̀kù mainnet 419,200, Oṣù Ọ̀wàrà 29, 2018, 02:15 UTC |
| **Orúkọ mìíràn** | Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì 2, Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì kejì Zcash |
| **Ẹni tí ó gbékalẹ̀** | [ZIP 205](https://zips.z.cash/zip-0205), pẹ̀lú [ZIP 243](https://zips.z.cash/zip-0243) fún àwọn Àmì-ìfọwọ́sí Kíríptógíràfì Ìṣípò Owó; tí a gbé jáde nínú zcashd 2.0.0 (Oṣù Ògún 2018) |
| **Ìd ẹ̀ka Ìfohùnṣọ̀kan** | 76b809bb |
| **Àwọn àyípadà pàtàkì** | Àwọn circuit Spend àti Output, àwọn àdírẹ́sì (address) oríṣiríṣi, viewing key, ìkọ́ proof tí a ya sọ́tọ̀ kúrò nínú ìfọwọ́sí |
| **Ìnáwó fún Ìṣípò Owó tí a dáàbò bò kọ̀ọ̀kan** | Ìsẹ́jú àáyá díẹ̀ àti nǹkan bí 40 MB ti ìrántí, ní ìbámu pẹ̀lú Electric Coin Company |
| **Trusted setup** | Ayẹyẹ onípele méjì tí ọ̀pọ̀ ènìyàn kópa (Powers of Tau, lẹ́yìn náà Sapling MPC) |

## Ìdí tí ó fi ṣe pàtàkì

Kí Sapling tó wá, ṣíṣe ìsanwó (payment) àṣírí tòótọ́ túmọ̀ sí pé kí o dúró fún ìsẹ́jú mélòó kan nígbà tí kọ̀ǹpútà rẹ ń lo àwọn gígábáìtì ìrántí láti kọ́ proof náà. Ìyẹn lọ́ra jù, ó sì wúwo jù fún ọ̀pọ̀ ènìyàn, nítorí náà ọ̀pọ̀lọpọ̀ àwọn olùmúlò, àwọn ilé paṣípààrọ̀ (exchange), àti àwọn ṣọ́ọ̀bù fò àwọn Ìṣípò Owó tí a dáàbò bò kọjá, wọ́n sì ń fi ZEC ránṣẹ́ ní gbangba. Sapling gé iṣẹ́ náà kù sí ìsẹ́jú àáyá díẹ̀ àti nǹkan bí 40 megabáìtì ìrántí. Àyípadà kan náà yẹn ni ó mú kí àwọn Ìṣípò Owó ZEC tí a dáàbò bò wúlò fún lílò ojoojúmọ́, lórí àwọn fọ́nù lasan àti lórí àwọn hardware wallet.

## Àfiwé àwòrán

Sprout jẹ́ òjíṣẹ́ àṣírí tí ó fi ọwọ́ rìn gbogbo lẹ́tà kọjá orílẹ̀-èdè — àṣírí pípé, ṣùgbọ́n ó lọ́ra, ó sì ń sú ni. Sapling sọ òjíṣẹ́ kan náà di ẹlẹ́kẹ̀kẹ́ tí ó ní àpò ẹ̀yìn fẹ́lẹ́: ó ṣì jẹ́ àṣírí, ṣùgbọ́n ó yára tó fún àwọn ìfiṣẹ́ ojoojúmọ́. Àwọn viewing key tuntun sì dàbí fífún olùṣàyẹ̀wò ní ojú fèrèsé tí ó ṣe kedere sí inú ìwé àkọsílẹ̀ òjíṣẹ́ náà láìfi kọ́kọ́rọ́ ẹrù náà fún un rárá.


## Ohun tí ó yí padà

Ilé-ẹ̀kúnrẹ́rẹ́ Sapling ni ọ̀nà tí ó yára jù láti kọ́ zero-knowledge proof tí ó ń mú kí Ìṣípò Owó tí a dáàbò bò wà ní àṣírí. Àpẹẹrẹ Sprout ìpilẹ̀ṣẹ̀ lo circuit ìkọ́ proof kan ṣoṣo (circuit JoinSplit) tí ó lọ́ra tí ó sì ń gba ìrántí lọ́pọ̀lọpọ̀. Sapling rọ́pò rẹ̀ pẹ̀lú àwọn circuit méjì tí a kọ́ fún èròǹgbà pàtó, circuit Spend kan àti circuit Output kan, tí a ṣàpèjúwe nínú Zcash Protocol Specification. Àbájáde náà ni ìdínkù ńlá nínú ìnáwó iṣẹ́. Ní ìbámu pẹ̀lú Electric Coin Company, a lè kọ́ Ìṣípò Owó tí a dáàbò bò ní ìsẹ́jú àáyá díẹ̀ péré pẹ̀lú nǹkan bí 40 megabáìtì ìrántí. Ìpìlẹ̀ Sprout ṣáájú Sapling wúwo jù púpọ̀, ní ìwọ̀n ìsẹ́jú mélòó kan àti ọ̀pọ̀lọpọ̀ gígábáìtì ìrántí (àwọn nọ́mbà ẹ̀gbẹ́ Sprout jẹ́ àfojúsùn, ojú-ìwé yìí kò sì fi orísun pàtó kankan fún wọn).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Àwọn kọ́kọ́rọ́ tuntun

Sapling tún ṣe àgbékalẹ̀ àwọn àdírẹ́sì àti kọ́kọ́rọ́ tí a dáàbò bò tuntun kan. Kọ́kọ́rọ́ kan lè yọ ọ̀pọ̀lọpọ̀ àdírẹ́sì oríṣiríṣi jáde, tí wọ́n jẹ́ àwọn àdírẹ́sì ìsanwó ọ̀tọ̀ọ̀tọ̀ tí olùṣàyẹ̀wò ìta kò lè so mọ́ ara wọn. Sapling tún fi viewing key kún un: viewing key kíkún tàbí tí ó ń wọlé ń jẹ́ kí o pín agbára láti rí àwọn kúlẹ̀kúlẹ̀ Ìṣípò Owó inú Àpò Owó (wallet) kan láìfi agbára láti ná owó rẹ̀ fúnni. Ìyẹn wúlò fún ìṣàyẹ̀wò, ìṣirò owó, tàbí láti fi hàn pé a ti ṣe ìsanwó kan.

Àyípadà tí ó ní í ṣe pẹ̀lú rẹ̀ ni pé Sapling ya iṣẹ́ kíkọ́ proof sọ́tọ̀ kúrò nínú iṣẹ́ fífọwọ́sí Ìṣípò Owó. Ẹ̀rọ tí ń kọ́ zero-knowledge proof kò ní láti jẹ́ ẹ̀rọ tí ó ní agbára ìnáwó mọ́. Ìpínyàsọ́tọ̀ yìí ni ó ń jẹ́ kí hardware wallet pa spending key rẹ mọ́ sọ́tọ̀ nígbà tí ẹ̀rọ mìíràn ń ṣe iṣẹ́ ìkọ́ proof tí ó wúwo jù.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Trusted setup

Àwọn circuit Sapling gbára lé àwọn pàrámítà gbangba tí a ní láti ṣẹ̀dá pẹ̀lú ìṣọ́ra. Bí ẹnìkan ṣoṣo bá ti ṣẹ̀dá wọn, tí ó sì pa dátà àṣírí tí ó kù mọ́ (ní “toxic waste”), ẹni yẹn ì bá ti lè ṣe àwọn proof èké. Láti yẹ̀wò èyí, àwọn pàrámítà náà wá láti inú ayẹyẹ onípele méjì tí ọ̀pọ̀ ènìyàn kópa. Ìpele 1, tí a ń pè ní Powers of Tau, kò ní í ṣe pẹ̀lú circuit kan pàtó, ìyẹn ni pé kò so mọ́ àwọn circuit pàtó ti Sapling. Ìpele 2, Sapling MPC, jẹ́ ti circuit pàtó. Ìpele kọ̀ọ̀kan wà ní ààbò níwọ̀n ìgbà tí ó bá kéré péré tí olùkópa kan bá jẹ́ olóòótọ́ tí ó sì pa toxic waste wọn run, nítorí náà ayẹyẹ náà kì í ṣàkóbá àyàfi tí gbogbo olùkópa bá gbìmọ̀ pọ̀.

## Bí ó ti bẹ̀rẹ̀ ṣíṣe

Sapling tẹ̀lé Overwinter, ìmúdójúìwọ̀n Oṣù Òkúdu 2018 tí ó pèsè ìlànà ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì náà. Electric Coin Company ṣètò gíga ìbẹ̀rẹ̀ ṣíṣe mainnet nínú zcashd 2.0.0, tí a tú jáde ní Oṣù Ògún 2018, nẹ́tíwọ́ọ̀kì sì yí padà sí àwọn òfin Sapling nígbà tí a ṣe mining Búlọ́ọ̀kù 419,200. Lórí chain, a fi ìd ẹ̀ka Ìfohùnṣọ̀kan Sapling sàmì sí àkókò yẹn.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Àwọn àṣìṣe tí ó wọ́pọ̀

- **Rò pé àwọn ìsanwó tí a dáàbò bò ti wà ní lílò nígbà gbogbo.** Kí Sapling tó wá, kíkọ́ proof gba ìsẹ́jú mélòó kan àti àwọn gígábáìtì ìrántí, nítorí náà ọ̀pọ̀ jùlọ àwọn olùmúlò, àwọn ilé paṣípààrọ̀, àti àwọn ṣọ́ọ̀bù fò àwọn Ìṣípò Owó tí a dáàbò bò kọjá pátápátá.
- **Pípè àwọn àdírẹ́sì Sapling ní ọ̀kan náà pẹ̀lú ti Sprout.** Sapling ṣe àgbékalẹ̀ àwọn irú àdírẹ́sì àti kọ́kọ́rọ́ tirẹ̀ (pẹ̀lú àwọn àdírẹ́sì oríṣiríṣi àti viewing key); àwọn kọ́kọ́rọ́ Sprout kò ní í ṣiṣẹ́ pọ̀ pẹ̀lú àwọn àdírẹ́sì Sapling.
- **Gbígbà pé trusted setup jẹ́ “àṣírí ilé-iṣẹ́ kan”.** Ayẹyẹ ọ̀pọ̀ ènìyàn ni: àwọn proof lè jẹ́ èké nìkan bí gbogbo olùkópa bá gbìmọ̀ pọ̀.
- **Rò pé Sapling yí ìgbéjáde tàbí àwọn ìwọ̀n owó padà.** Ó yí bí a ṣe ń kọ́ àwọn Ìṣípò Owó tí a dáàbò bò padà — kò ní ipa lórí iye ZEC kankan.
- **Rò pé ìkọ́ proof àti ìfọwọ́sí ní láti ṣẹlẹ̀ lórí ẹ̀rọ kan náà.** Ìpínyàsọ́tọ̀ Sapling ni pátápátá ó ń jẹ́ kí àwọn hardware wallet pa àwọn spending key mọ́ sọ́tọ̀ nígbà tí ẹ̀rọ mìíràn ń kọ́ àwọn proof.


## Ohun tí ó tẹ̀lé

Àwọn ìmúdójúìwọ̀n méjì tó tẹ̀lé yí àwọn Púùlù (pool) tí a dáàbò bò padà ní ayika Sapling:

- **Canopy (Oṣù Bélú 18, 2020)** dá iye tuntun dúró láti wọ inú Púùlù Sprout tí ó ti dàgbà. Wo [Canopy](/zcash-tech/canopy).
- **NU5 (Oṣù Ẹ̀bibi 31, 2022)** fi Púùlù Orchard kún un, tí kò nílò trusted setup, àti àwọn Àdírẹ́sì Ìṣọ̀kan tí ó lè gba àwọn olùgbà Sapling àti Orchard papọ̀. Wo [NU5](/zcash-tech/nu5).

Ojú-ìwé [Halo](/zcash-tech/halo) ṣàlàyé ẹ̀rọ proof tí ó wà lẹ́yìn Orchard.

## Àkójọ ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ tí ó rọrùn |
|---|---|
| Ìṣípò Owó tí a dáàbò bò | Ìṣípò Owó Zcash àṣírí tí ó fi ẹni tí ó ránṣẹ́, ẹni tí ó gbà á, àti iye owó pamọ́. |
| Sprout | Ìlànà tí a dáàbò bò ìpilẹ̀ṣẹ̀ tí Zcash fi bẹ̀rẹ̀, tí ó lọ́ra tí ó sì wúwo jù Sapling. |
| Àwọn circuit Spend àti Output | Àwọn circuit ìkọ́ proof tuntun méjì ti Sapling tí ó rọ́pò circuit JoinSplit kan ṣoṣo ti Sprout. |
| Àdírẹ́sì oríṣiríṣi | Ọ̀kan nínú ọ̀pọ̀lọpọ̀ àdírẹ́sì ìsanwó Àìṣeé-so-pọ̀ tí o lè yọ jáde láti orí kọ́kọ́rọ́ kan. |
| Viewing Key | Kọ́kọ́rọ́ tí ó ń jẹ́ kí ẹnìkan rí àwọn Ìṣípò Owó Àpò Owó láìlè ná owó rẹ̀. |
| Ìd ẹ̀ka Ìfohùnṣọ̀kan | Kóòdù kúkúrú tí ó sọ fún nẹ́tíwọ́ọ̀kì èwo ni àwọn òfin ìmúdójúìwọ̀n tí Ìṣípò Owó kan ń tẹ̀lé. |

## Àwọn ìbéèrè tí ó wọ́pọ̀

<FaqItem q="Ṣé Sapling yí iye ZEC tí mo ní padà?">

Rárá. Sapling yí bí a ṣe ń kọ́ àwọn Ìṣípò Owó tí a dáàbò bò padà, kì í ṣe iye ZEC tí ẹnikẹ́ni ní tàbí àpapọ̀ iye tí ó wà. Iye owó rẹ kò ní ipa.

</FaqItem>

<FaqItem q="Ṣé ZEC mi ṣì wà ní àṣírí lẹ́yìn Sapling?">

Bẹ́ẹ̀ ni, ó sì túbọ̀ wúlò. Sapling pa àṣírí tí ó lágbára ti àwọn Ìṣípò Owó tí a dáàbò bò mọ́, ó sì mú kí wọ́n yára tí wọ́n sì din owó tó láti lò wọ́n ní tòótọ́. Àwọn owó tí a dáàbò bò ṣì pamọ́ lọ́nà kan náà.

</FaqItem>

<FaqItem q="Ṣé mo ní láti ṣe ohunkóhun?">

Kò sí ìgbésẹ̀ tí a nílò lọ́wọ́ rẹ gẹ́gẹ́ bí ẹni tí ó ní owó. Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì ni Sapling tí àwọn sọ́fùwéà Àpò Owó àti nódù (node) gbà. Àwọn Àpò Owó òde òní ti ń ṣe àtìlẹ́yìn fún àwọn àdírẹ́sì Sapling tẹ́lẹ̀.

</FaqItem>

<FaqItem q="Kí ni ìyàtọ̀ láàrin Sprout àti Sapling?">

Sprout ni ìlànà tí a dáàbò bò àkọ́kọ́, ó sì lo circuit ìkọ́ proof kan tí ó lọ́ra, tí ó ń gba ìrántí púpọ̀. Sapling rọ́pò rẹ̀ pẹ̀lú àwọn circuit Spend àti Output tí ó yára jù, ó fi àwọn viewing key àti àwọn àdírẹ́sì oríṣiríṣi kún un, ó sì mú kí àwọn Ìṣípò Owó tí a dáàbò bò fúyẹ́ tó fún àwọn fọ́nù àti àwọn hardware wallet.

</FaqItem>

<FaqItem q="Kí ló fà á tí àwọn orísun kan fi sọ Oṣù Ọ̀wàrà 28 tí àwọn mìíràn sì sọ Oṣù Ọ̀wàrà 29?">

A ti ṣètò gíga ìbẹ̀rẹ̀ ṣíṣe náà ṣáájú láti fojúsùn Oṣù Ọ̀wàrà 28, 2018. Búlọ́ọ̀kù tí ó fa àyípadà náà ní tòótọ́, Búlọ́ọ̀kù 419,200, ni a ṣe mining rẹ̀ ní àwọn wákàtí ìbẹ̀rẹ̀ Oṣù Ọ̀wàrà 29 UTC. Nínú ọ̀pọ̀lọpọ̀ àgbègbè àkókò àdúgbò, Oṣù Ọ̀wàrà 28 ni ó ṣì jẹ́. Búlọ́ọ̀kù kan náà àti àkókò kan náà ni ó jẹ́ ní ọ̀nà méjèèjì.

</FaqItem>

<FaqItem q="Kí ni viewing key?">

Viewing key ń jẹ́ kí o pín àǹfààní kíkà sí Àpò Owó tí a dáàbò bò. Ẹnìkan tí ó ní viewing key kíkún tàbí tí ó ń wọlé lè rí àwọn kúlẹ̀kúlẹ̀ Ìṣípò Owó inú Àpò Owó ṣùgbọ́n kò lè ná owó rẹ̀. Wo [Àwọn Viewing Key](/zcash-tech/viewing-keys) fún àlàyé sí i.

</FaqItem>

## Dán òye rẹ wò

**Ní àkókò Sprout, kí ló fà á tí ọ̀pọ̀ ènìyàn fi yẹra fún àwọn Ìṣípò Owó tí a dáàbò bò, kí sì ni bí Sapling ṣe tún un ṣe?**

Ní àkókò Sprout, kíkọ́ Ìṣípò Owó tí a dáàbò bò gba ìsẹ́jú mélòó kan, ó sì ń lo àwọn gígábáìtì ìrántí, nítorí náà ó lọ́ra jù, ó sì wúwo jù fún ọ̀pọ̀ jùlọ àwọn olùmúlò, àwọn ilé paṣípààrọ̀, àti àwọn ṣọ́ọ̀bù. Sapling ṣe àgbékalẹ̀ àwọn circuit Spend àti Output tí ó yára jù tí ó gé iṣẹ́ náà kù sí ìsẹ́jú àáyá díẹ̀ àti nǹkan bí 40 megabáìtì, tí ó mú kí àwọn Ìṣípò Owó tí a dáàbò bò wúlò lórí àwọn fọ́nù ojoojúmọ́ àti àwọn hardware wallet.

## Àwọn orísun

- - [ZIP 205: Ìgbékalẹ̀ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243: Ìfàyẹ̀wò Àmì-ìfọwọ́sí Kíríptógíràfì Ìṣípò Owó fún Sapling](https://zips.z.cash/zip-0243)
- - [Zcash ojú-ìwé ìmúdójúìwọ̀n Sapling](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: ìkéde Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Ìkéde Sapling MPC](https://electriccoin.co/blog/sapling-mpc/)

## Wo pẹ̀lú

- - [Àwọn Púùlù Tí a Dáàbò Bò](/using-zcash/shielded-pools)
- - [Àwọn Viewing Key](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades)
- - [Àwọn Àpò Owó](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Àwọn ojú-ìwé tí ó ní í ṣe pẹ̀lú

- [Àwọn Viewing Key](./Viewing_Keys.md) — ẹ̀rọ ìpín àyẹ̀wò tí Sapling ṣe àgbékalẹ̀
- [Sprout](./Sprout.md) — ìlànà tí a dáàbò bò ìpilẹ̀ṣẹ̀ tí Sapling rọ́pò
- [Blossom](./Blossom.md) — ìmúdójúìwọ̀n tí ó kàn nínú ọ̀wọ́ náà (àkókò Búlọ́ọ̀kù, kì í ṣe cryptography)
- [zk_SNARKS](./zk_SNARKS.md) — ẹ̀rọ zero-knowledge tí ó wà lẹ́yìn àwọn circuit

---

Ìsọ̀rí: [Àkójọ Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](/start-here/network-upgrades) · Ti ṣáájú: [Overwinter](/zcash-tech/overwinter) · Ti ń bọ̀: [Blossom](/zcash-tech/blossom)
