<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Sapling

> Sapling bẹ̀rẹ̀ iṣẹ́ lórí mainnet Zcash ní Búlọ́ọ̀kù 419,200 (Oṣù October 29, 2018, 02:15 UTC).

Ohun tí wàá kọ́: Sapling mú kí Zcash payments aládàáni yára, ó sì fẹ́ẹ́rẹ́ tó bẹ́ẹ̀ tí wọ́n fi lè ṣiṣẹ́ lórí fóònù tàbí hardware wallet.

Sapling ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash pàtàkì kejì, ó sì bẹ̀rẹ̀ iṣẹ́ ní ọjọ́ ìrántí ọdún kejì Zcash. Ó jẹ́ ìyípadà líle ti Ìfohùnṣọ̀kan tó tún ṣe bí a ṣe ń ṣètò Ìṣípò Owó Tí a dáàbò bò (aládàáni). ZIP 205 ló ṣàlàyé ìmúṣẹ rẹ̀, ZIP 243 ló ṣàlàyé àwọn òfin tuntun fún Àmì-ìfọwọ́sí Kíríptógíràfì Ìṣípò Owó, àwọn méjèèjì sì dá lórí ZIP 200, ọ̀nà ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì. Àwọn kúlẹ̀kúlẹ̀ rẹ̀ wà ní Ìlànà Ìṣètò Zcash. Electric Coin Company ló ṣe ìmúdójúìwọ̀n náà, ó sì ṣe ìfilọ́lẹ̀ ẹ̀dà àkọ́kọ́ tó ṣe àtìlẹ́yìn fún un, zcashd 2.0.0, ní Oṣù August 2018. Lórí chain, nẹ́tíwọ́ọ̀kì ń dá àwọn òfin Sapling mọ̀ nípasẹ̀ ẹ̀ka Ìfohùnṣọ̀kan rẹ̀.

Ìdí tí èyí fi ṣe pàtàkì. Ṣáájú Sapling, ṣíṣe Ìsanwó aládàáni ní tòótọ́ túmọ̀ sí dídúró fún ìṣẹ́jú díẹ̀ nígbà tí kọ̀ǹpútà rẹ ń ṣiṣẹ́ lórí ọ̀pọ̀lọpọ̀ gigabytes ti ìrántí láti ṣẹ̀dá proof náà. Èyí lọ́ra jù, ó sì gba agbára púpọ̀ fún ọ̀pọ̀ ènìyàn, nítorí náà ọ̀pọ̀ olùlò, Ilé paṣípààrọ̀ àti ṣọ́ọ̀bù kò lo Ìṣípò Owó Tí a dáàbò bò, wọ́n sì fi ZEC ránṣẹ́ ní gbangba dípò bẹ́ẹ̀. Sapling dín iṣẹ́ náà kù sí ìṣẹ́jú-àáyá díẹ̀ àti nǹkan bí 40 megabytes ìrántí. Ìyípadà kan ṣoṣo yìí ló mú kí ZEC Tí a dáàbò bò wúlò fún lílò ojoojúmọ́, lórí fóònù déédéé àti hardware wallet.

## Ní ṣókí

- Sapling ni Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Zcash pàtàkì kejì, ó sì bẹ̀rẹ̀ ní Búlọ́ọ̀kù 419,200 (Oṣù October 29, 2018, 02:15 UTC) — ọjọ́ ìrántí ọdún kejì Zcash.
- Ó tún ṣe àwọn Ìṣípò Owó Tí a dáàbò bò nípa lílo àwọn iyíká méjì tí a ṣe pàtó fún iṣẹ́ wọn (Spend àti Output), ó sì rọ́pò iyíká JoinSplit kan ṣoṣo tó lọ́ra ti Sprout (ZIP 205, ZIP 243).
- Àbájáde rẹ̀: Àkókò ṣíṣe proof dín kù láti ìṣẹ́jú díẹ̀ àti ìrántí tó jẹ́ gigabytes sí ìṣẹ́jú-àáyá díẹ̀ àti nǹkan bí 40 MB — ó fẹ́ẹ́rẹ́ tó fún fóònù àti hardware wallet.
- Àwọn ẹ̀yà tuntun: onírúurú Àdírẹ́sì (ọ̀pọ̀ Àdírẹ́sì Ìsanwó tí a kò lè so pọ̀, tí a lè rí gbà láti inú kọ́kọ́rọ́ kan), viewing key fún àyè àyẹ̀wò nìkan, àti yíya iṣẹ́ ṣíṣe proof sọ́tọ̀ kúrò ní ti fífi àmì sí Ìṣípò Owó.
- Àwọn ìlànà rẹ̀ wá láti inú ayẹyẹ ọ̀pọ̀ ènìyàn tó ní ìpele méjì (Powers of Tau + MPC Sapling); ààbò wà bí ó tilẹ̀ jẹ́ pé alábàápín kan ṣoṣo ló jẹ́ olóòótọ́.

## Àpèjúwe àwòrán inú ọkàn

Sprout dà bí olùránṣẹ́ ìkọ̀kọ̀ tó ń fi lẹ́tà kọ̀ọ̀kan rìn káàkiri orílẹ̀-èdè pẹ̀lú ẹsẹ̀ — ó ní àṣírí pátápátá, ṣùgbọ́n ó lọ́ra, ó sì ń rẹni. Sapling sọ olùránṣẹ́ kan náà di ẹni tó ń gun kẹ̀kẹ́ pẹ̀lú àpò kékeré lórí ẹ̀yìn: ó ṣì ní àṣírí, ṣùgbọ́n ó yára tó fún ìfijiṣẹ́ ojoojúmọ́. Viewing key tuntun náà sì dà bí fífún olùṣàyẹ̀wò ní fèrèsé tó mọ́ láti wo ìwé àkọsílẹ̀ olùránṣẹ́, láìfìgbà kankan fún un ní kọ́kọ́rọ́ ẹrù náà.


## Ohun tó yí padà

Ohun pàtàkì jù lọ nínú Sapling ni ọ̀nà yíyára síi láti ṣẹ̀dá proof zero-knowledge tó ń pa Ìṣípò Owó Tí a dáàbò bò mọ́ ní àṣírí. Ìṣètò àtilẹ̀wá Sprout lo iyíká ṣíṣe proof kan ṣoṣo (iyíká JoinSplit), tó lọ́ra, tó sì ń jẹ ìrántí púpọ̀. Sapling rọ́pò rẹ̀ pẹ̀lú àwọn iyíká méjì tí a ṣe pàtó fún iṣẹ́ wọn, iyíká Spend àti iyíká Output, gẹ́gẹ́ bí a ti ṣàlàyé nínú Ìlànà Ìṣètò Zcash. Àbájáde rẹ̀ ni ìdínkù ńlá nínú iye owó iṣẹ́ náà. Gẹ́gẹ́ bí Electric Coin Company ṣe sọ, a lè ṣẹ̀dá Ìṣípò Owó Tí a dáàbò bò ní ìṣẹ́jú-àáyá díẹ̀ péré, ní lílo nǹkan bí 40 megabytes ìrántí. Ìwọ̀n àfiwé Sprout ṣáájú Sapling wúwo púpọ̀ sí i, tó jẹ́ ìṣẹ́jú díẹ̀ àti ọ̀pọ̀ gigabytes ìrántí (àwọn nọ́ńbà wọ̀nyí ní ẹ̀gbẹ́ Sprout ni ìwọ̀n àfiwé tí a sábà máa ń tọ́ka sí, bó tilẹ̀ jẹ́ pé wọ́n jẹ́ ìsúnmọ́).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Àwọn kọ́kọ́rọ́ tuntun

Sapling tún ṣe àgbékalẹ̀ àwọn Àdírẹ́sì àti kọ́kọ́rọ́ Tí a dáàbò bò tuntun. Kọ́kọ́rọ́ kan lè mú ọ̀pọ̀ Àdírẹ́sì onírúurú jáde, èyí tí ó jẹ́ Àdírẹ́sì Ìsanwó ọ̀tọ̀ọ̀tọ̀ tí olùwòran òde kò lè so mọ́ ara wọn. Sapling tún fi viewing key kún un: viewing key kíkún tàbí ti àwọn ìwọlé ń jẹ́ kí o pín agbára láti rí kúlẹ̀kúlẹ̀ Ìṣípò Owó inú Àpò Owó kan láìfìgbà kankan fún ẹlòmíràn ní agbára láti ná owó inú rẹ̀. Èyí wúlò fún àyẹ̀wò, ìṣirò owó, tàbí fífi hàn lásán pé a ti san owó.

Ìyípadà tó ní í ṣe pẹ̀lú èyí ni pé Sapling ya iṣẹ́ ṣíṣe proof sọ́tọ̀ kúrò ní iṣẹ́ fífi àmì sí Ìṣípò Owó. Ẹ̀rọ tó ń ṣe proof zero-knowledge kò tún ní láti jẹ́ ẹ̀rọ tó ní àṣẹ láti ná owó. Ìyàsọ́tọ̀ yìí ló ń jẹ́ kí hardware wallet pa spending key rẹ mọ́ lọ́tọ̀, nígbà tí ẹ̀rọ mìíràn ń ṣe iṣẹ́ proof tó wúwo jù.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## trusted setup

Àwọn iyíká Sapling nílò àwọn ìlànà gbogbogbòò tí a ní láti ṣe àgbékalẹ̀ wọn pẹ̀lú ìṣọ́ra. Bí ẹnì kan ṣoṣo bá ṣe àgbékalẹ̀ wọn, tó sì pa àṣírí ìsọfúnni tó ṣẹ́kù mọ́ (ìyẹn “ìdọ̀tí olóró”), ẹni náà lè ṣe proof èké. Láti dènà èyí, a rí àwọn ìlànà náà gbà láti inú ayẹyẹ ọ̀pọ̀ ènìyàn tó ní ìpele méjì. Ìpele 1, tí à ń pè ní Powers of Tau, kò dá lórí iyíká pàtó kan, ìyẹn pé kò so mọ́ àwọn iyíká pàtó ti Sapling. Ìpele 2, MPC Sapling, dá lórí iyíká pàtó. Ìpele kọ̀ọ̀kan máa ń wà ní ààbò bí ó tilẹ̀ jẹ́ pé ó kéré tán alábàápín kan jẹ́ olóòótọ́ tó sì pa ìdọ̀tí olóró rẹ̀ run; nítorí náà, ayẹyẹ náà kùnà kìkì bí gbogbo àwọn alábàápín bá dìtẹ̀ pọ̀.

## Bí ó ṣe bẹ̀rẹ̀ iṣẹ́

Sapling tẹ̀lé Overwinter, Ìmúdójúìwọ̀n Oṣù June 2018 tó múra ọ̀nà ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì sílẹ̀. Electric Coin Company ṣètò gíga ìmúṣiṣẹ́ mainnet nínú zcashd 2.0.0, èyí tí a tú síta ní Oṣù August 2018, nẹ́tíwọ́ọ̀kì náà sì yí sí àwọn òfin Sapling nígbà tí a ṣe mining Búlọ́ọ̀kù 419,200. Lórí chain, àmì ìṣẹ̀lẹ̀ yẹn ni ẹ̀ka Ìfohùnṣọ̀kan Sapling.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Àṣìṣe tí ó wọ́pọ̀

- **Ríronú pé a lè lo Ìsanwó Tí a dáàbò bò nígbà gbogbo.** Ṣáájú Sapling, ṣíṣe proof gba ìṣẹ́jú díẹ̀ àti gigabytes ìrántí, nítorí náà ọ̀pọ̀ olùlò, Ilé paṣípààrọ̀ àti ṣọ́ọ̀bù kò lo Ìṣípò Owó Tí a dáàbò bò rárá.
- **Pípe àwọn Àdírẹ́sì Sapling ní orúkọ kan náà bíi ti Sprout.** Sapling ṣe àgbékalẹ̀ irú Àdírẹ́sì àti kọ́kọ́rọ́ tirẹ̀ (pẹ̀lú àwọn Àdírẹ́sì onírúurú àti viewing key); àwọn kọ́kọ́rọ́ Sprout kò lè ṣiṣẹ́ pọ̀ pẹ̀lú àwọn Àdírẹ́sì Sapling.
- **Gbígbàgbọ́ pé trusted setup jẹ́ “àṣírí ilé-iṣẹ́ kan.”** Ayẹyẹ ọ̀pọ̀ ènìyàn ni; proof lè jẹ́ èké kìkì bí gbogbo àwọn alábàápín bá dìtẹ̀ pọ̀.
- **Ríronú pé Sapling yí bí a ṣe ń pèsè owó tàbí ìwọ̀ntúnwọ̀nsì owó padà.** Ó yí bí a ṣe ń ṣe àwọn Ìṣípò Owó Tí a dáàbò bò padà — kò sí iye owó ZEC tó kan.
- **Ríronú pé ṣíṣe proof àti fífi àmì sí i gbọ́dọ̀ wáyé lórí ẹ̀rọ kan náà.** Ìyàsọ́tọ̀ Sapling gan-an ló ń jẹ́ kí hardware wallet pa spending key mọ́ lọ́tọ̀ nígbà tí ẹ̀rọ mìíràn ń ṣe proof.


## Ìtumọ̀ àwọn ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ ní èdè lásán |
|---|---|
| Shielded transaction | Ìṣípò Owó Zcash aládàáni tó fi olùránṣẹ́, olùgbà àti iye owó pamọ́. |
| Sprout | Ìlànà ìbẹ̀rẹ̀ ti Zcash Tí a dáàbò bò tí wọ́n ṣe ìfilọ́lẹ̀ pẹ̀lú rẹ̀; ó lọ́ra, ó sì wúwo ju Sapling lọ. |
| Spend and Output circuits | Àwọn iyíká ṣíṣe proof Sapling tuntun méjì tó rọ́pò iyíká JoinSplit kan ṣoṣo ti Sprout. |
| Diversified address | Ọ̀kan lára ọ̀pọ̀ Àdírẹ́sì Ìsanwó tí a kò lè so pọ̀, tí o lè mú jáde láti inú kọ́kọ́rọ́ kan. |
| Viewing Key | Kọ́kọ́rọ́ tó jẹ́ kí ẹnì kan rí àwọn Ìṣípò Owó inú Àpò Owó láìní agbára láti ná owó inú rẹ̀. |
| Consensus branch id | Kóòdù kúkúrú tó ń sọ fún nẹ́tíwọ́ọ̀kì òfin Ìmúdójúìwọ̀n wo ni Ìṣípò Owó ń tẹ̀lé. |

## Àwọn ìbéèrè tí a sábà máa ń béèrè

Ǹjẹ́ Sapling yí iye ZEC tí mo ní padà? Rárá. Sapling yí bí a ṣe ń ṣe àwọn Ìṣípò Owó Tí a dáàbò bò padà, kì í ṣe iye ZEC tí ẹnikẹ́ni ní tàbí àpapọ̀ iye tó wà ní ìpèsè. Ìwọ̀ntúnwọ̀nsì owó rẹ kò kan.

Ǹjẹ́ ZEC mi ṣì ní àṣírí lẹ́yìn Sapling? Béẹ̀ ni, ó sì rọrùn láti lò sí i. Sapling pa Àṣírí lílágbára ti àwọn Ìṣípò Owó Tí a dáàbò bò mọ́, ó sì mú kí wọ́n yára, kí iye owó lílò wọn sì kéré tó bẹ́ẹ̀ tí a fi lè lò wọ́n ní tòótọ́. Owó Tí a dáàbò bò ṣì fara sin bákan náà.

Ṣé mo gbọ́dọ̀ ṣe nǹkan kan? O kò nílò láti ṣe ohunkóhun bí o bá ní owó. Sapling jẹ́ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tí àwọn ètò Àpò Owó àti nódù gba. Àwọn Àpò Owó òde òní ti ń ṣe àtìlẹ́yìn fún àwọn Àdírẹ́sì Sapling.

Kí ni ìyàtọ̀ láàárín Sprout àti Sapling? Sprout ni ìlànà àkọ́kọ́ fún Tí a dáàbò bò, ó sì lo iyíká ṣíṣe proof kan ṣoṣo tó lọ́ra, tó sì ń gba ìrántí púpọ̀. Sapling rọ́pò rẹ̀ pẹ̀lú àwọn iyíká Spend àti Output tó yára sí i, ó fi viewing key àti Àdírẹ́sì onírúurú kún un, ó sì mú kí àwọn Ìṣípò Owó Tí a dáàbò bò fẹ́ẹ́rẹ́ tó fún fóònù àti hardware wallet.

Kí nìdí tí àwọn orísun kan fi sọ Oṣù October 28 tí àwọn mìíràn sì sọ Oṣù October 29? A ṣètò gíga ìmúṣiṣẹ́ ṣáájú láti jẹ́ kí ó ṣẹlẹ̀ ní Oṣù October 28, 2018. Búlọ́ọ̀kù tó mú ìyípadà náà ṣẹ ní tòótọ́, Búlọ́ọ̀kù 419,200, ni a ṣe mining ní kùtùkùtù ọjọ́ Oṣù October 29 UTC. Ní ọ̀pọ̀ agbègbè àkókò àdúgbò, ọjọ́ náà ṣì jẹ́ Oṣù October 28. Búlọ́ọ̀kù kan náà ni, àkókò kan náà sì ni bó ti wù kí o wo ó.

Kí ni viewing key? Viewing key ń jẹ́ kí o pín àyè kíkà sí Àpò Owó Tí a dáàbò bò. Ẹni tó ní viewing key kíkún tàbí ti àwọn ìwọlé lè rí kúlẹ̀kúlẹ̀ Ìṣípò Owó inú Àpò Owó náà, ṣùgbọ́n kò lè ná owó inú rẹ̀. Wo [Àwọn Viewing Key](../zcash-tech/viewing-keys) fún àlàyé sí i.

## Dán òye rẹ wò

Ní abẹ́ Sprout, kí ló dé tí ọ̀pọ̀ ènìyàn fi yẹra fún Ìṣípò Owó Tí a dáàbò bò, báwo sì ni Sapling ṣe tún èyí ṣe?

<details>
<summary>Ìdáhùn</summary>
Ní abẹ́ Sprout, ṣíṣe Ìṣípò Owó Tí a dáàbò bò gba ìṣẹ́jú díẹ̀, ó sì lo gigabytes ìrántí, nítorí náà ó lọ́ra jù, ó sì wúwo fún ọ̀pọ̀ olùlò, Ilé paṣípààrọ̀ àti ṣọ́ọ̀bù. Sapling ṣe àgbékalẹ̀ àwọn iyíká Spend àti Output tó yára sí i, èyí tó dín iṣẹ́ náà kù sí ìṣẹ́jú-àáyá díẹ̀ àti nǹkan bí 40 megabytes, tó mú kí Ìṣípò Owó Tí a dáàbò bò wúlò lórí fóònù ojoojúmọ́ àti hardware wallet.
</details>

### Àwọn orísun

- [ZIP 205: Ìmúṣẹ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì Sapling](https://zips.z.cash/zip-0205)
- [ZIP 243: Ìjẹ́rìí Ìmúdájú Àmì-ìfọwọ́sí Ìṣípò Owó fún Sapling](https://zips.z.cash/zip-0243)
- [Zcash ojúewé Ìmúdójúìwọ̀n Sapling](https://z.cash/upgrade/sapling/)
- [Electric Coin Company: Ìkéde Sapling](https://electriccoin.co/blog/sapling/)
- [Electric Coin Company: Ìkéde MPC Sapling](https://electriccoin.co/blog/sapling-mpc/)

### Wo èyí náà

- [Àwọn Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools)
- [Àwọn Viewing Key](../zcash-tech/viewing-keys)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Zcash Àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades)
- [Àwọn Àpò Owó](../using-zcash/wallets)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)

---

## Àwọn Ojúewé Tó Jọra

- [Àwọn Viewing Key](./Viewing_Keys.md) — ẹ̀yà pínpín àyè fún àyẹ̀wò tí Sapling ṣe àgbékalẹ̀
- [Sprout](./Sprout.md) — ìlànà àtilẹ̀wá Tí a dáàbò bò tí Sapling rọ́pò
- [Blossom](./Blossom.md) — Ìmúdójúìwọ̀n tó tẹ̀ lé e nínú ọ̀wọ́ yìí (àkókò Búlọ́ọ̀kù, kì í ṣe ìmọ̀ ẹ̀rọ ìpamọ́)
- [zk_SNARKS](./zk_SNARKS.md) — ìmọ̀ ẹ̀rọ zero-knowledge tó wà lẹ́yìn àwọn iyíká náà


Ọ̀wọ́: [Ìtọ́ka Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades) · Èyí tó ṣáájú: [Overwinter](../zcash-tech/overwinter) · Èyí tó tẹ̀ lé: [Blossom](../zcash-tech/blossom)
