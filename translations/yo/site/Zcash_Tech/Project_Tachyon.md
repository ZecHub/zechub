<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Iṣẹ́ Tachyon

<FaqGlance items='[{"label":"Ipò","text":"Àbá tí ń lọ lọ́wọ́. Kò tíì ṣiṣẹ́, kì í sì í ṣe apá kan NU7 (tí ń ṣiṣẹ́ láti Nov 6, 2026)"},{"label":"Òǹkọ̀wé","text":"Sean Bowe, tí a kọ́kọ́ tẹ̀jáde ní April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet ìṣiṣẹ́pọ̀ tí ń tẹ̀lé ìgbòkègbodò rẹ, kì í ṣe ìwọ̀n chain"},{"label":"Àfojúsùn ìgbà pípẹ́","text":"Ó ju ìsanwó àṣírí 50,000 lọ ní àáyá kan"}]' />

## Ní Ṣókí

- Àpò Owó tí a dáàbò bò lónìí ní láti gbìyànjú láti tú ìṣàmìpamọ́ apá púpọ̀ ti blockchain kí ó lè rí àwọn ìsanwó tìẹ́. Èyí ni ìdí pàtàkì tí ìṣiṣẹ́pọ̀ tí a dáàbò bò fi ń lọ lọ́ra.
- Tachyon rọ́pò rẹ̀ pẹ̀lú **ìṣiṣẹ́pọ̀ aláìmọ̀** (oblivious synchronization): Àpò Owó ń gbé ohun tí ó nílò wá láìṣe àyẹ̀wò gbogbo rẹ̀ àti láìsọ fún sáfà kan àwọn apá tí ó fẹ́.
- Ó tún gbé àwọn kúlẹ̀kúlẹ̀ ìsanwó kúrò nínú blockchain, ó sì kó wọn sínú ìbéèrè ìsanwó fúnra rẹ̀, èyí tí ó mú kí ìlànà rọrùn, tí ó sì fún àwọn Àpò Owó ní ojúṣe púpọ̀ sí i.
- Àbá ni, kì í ṣe ẹ̀yà tí ó ti jáde, ó sì nílò ìsapá ẹ̀rọ ní ìwọ̀n ìmúdójúìwọ̀n Sapling.

## Ìṣòro tí Tachyon ń yanjú

Zcash ń fi ẹni tí ìsanwó jẹ́ fún pamọ́. Ìyẹn ni gbogbo èròǹgbà rẹ̀, ó sì dá ìṣòro tí ó dààmú sílẹ̀: bí ẹnikẹ́ni kò bá lè sọ ẹni tí ìsanwó jẹ́, báwo ni Àpò Owó rẹ fúnra rẹ̀ yóò ṣe rí tìẹ́?

Nínú Bitcoin èyí rọrùn. Àwọn Àdírẹ́sì Kírípítò jẹ́ ti gbogbo ènìyàn, nítorí náà Àpò Owó lè béèrè lọ́wọ́ sáfà kan "kí ni a rán sí Àdírẹ́sì Kírípítò yìí?" kí ó sì gba ìdáhùn. Àpò Owó Zcash kò lè béèrè ìbéèrè yẹn, nítorí pé bíbéèrè rẹ̀ yóò fi hàn gan-an ohun tí a ṣe Púùlù tí a dáàbò bò láti fi pamọ́.

Nítorí náà Zcash ṣe ohun tí ó yàtọ̀. Ẹni tí ń rán ni ń fi ìṣàmìpamọ́ bo àwọn kúlẹ̀kúlẹ̀ ìsanwó, ó sì gbé wọn sínú Ìṣípò Owó fúnra rẹ̀. Àpò Owó rẹ yóò wá ṣiṣẹ́ lórí àwọn Ìṣípò Owó tí ó wà lórí chain, kí ó sì gbìyànjú láti tú ìṣàmìpamọ́ ọ̀kọ̀ọ̀kan. Ó fẹ́rẹ̀ẹ́ jẹ́ pé gbogbo ìgbìyànjú kùnà, àwọn díẹ̀ tí ó sì ṣàṣeyọrí ni àwọn ìsanwó rẹ. Èyí ni a ń pè ní **ìtú-ìṣàmìpamọ́ ìdánwò** (trial decryption). Ó jẹ́ àṣírí, ó sì tọ́, ṣùgbọ́n ó lọ lọ́ra.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Àmúgbàyí ni ohun tí iṣẹ́ náà gbára lé. Iye iṣẹ́ tí Àpò Owó rẹ ń ná ni a ṣètò nípasẹ̀ bí chain ti tóbi tó, kì í ṣe nípasẹ̀ iye ìsanwó tí o gbà. Ẹnìkan tí kò tíì gba ìsanwó rí ń ṣe iṣẹ́ tí ó fẹ́rẹ̀ẹ́ jẹ́ bí ẹni tí ń gbà wọ́n lójoojúmọ́. Bí Zcash ti ń dàgbà, èyí ń burú sí i fún gbogbo ènìyàn. Nínú ọ̀rọ̀ àbá náà, ó "kò lè gbòòrò rárá."

## Ohun tí Tachyon ń yí padà

Tachyon kọlu ìṣòro náà ní gbòǹgbò rẹ̀: ó dáwọ́ lílò blockchain dúró gẹ́gẹ́ bí ọ̀nà ìfijíṣẹ́ fún àwọn àṣírí ìsanwó.

Dípò bẹ́ẹ̀, àwọn kúlẹ̀kúlẹ̀ tí o nílò ń rìn pẹ̀lú ìbéèrè ìsanwó fúnra rẹ̀, níta ọ̀nà. Ìbéèrè ìsanwó kan, URI kan tàbí kóòdù QR kan ń gbé ìsọfúnni tí a ti ń fi ìṣàmìpamọ́ bo sínú Ìṣípò Owó tẹ́lẹ̀. Sean Bowe ṣàpèjúwe èyí gẹ́gẹ́ bí gbígba **àwọn ìsanwó tí ó wà níta ọ̀nà** (out-of-band payments) mọ́ fún ìgbà àkọ́kọ́ nínú ìlànà tí a dáàbò bò ti Zcash. Ní kété tí chain kò bá gbé ìsọfúnni yẹn mọ́, Àpò Owó rẹ kò ní ìdí láti wá a, ìṣòro ìtú-ìṣàmìpamọ́ ìdánwò sì pòórá.

Àpò Owó rẹ ṣì nílò láti mọ ipò chain lọ́wọ́lọ́wọ́ kí ó lè ná. Ìyẹn ni apá kejì ti ètò náà, **ìṣiṣẹ́pọ̀ aláìmọ̀** (oblivious synchronization): ọ̀nà fún Àpò Owó láti gbé àwọn ohun pàtó tí ó nílò wá láìfi hàn fún sáfà àwọn ohun tí ó béèrè fún.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Ohun tí yóò túmọ̀ sí fún ẹnìkan tí ń lo Àpò Owó

- **Ìṣiṣẹ́pọ̀ kò ní dàgbà pẹ̀lú chain mọ́.** Àkókò tí Àpò Owó rẹ ń ná láti bá a yóò tọpinpin ìgbòkègbodò rẹ fúnra rẹ dípò bí Zcash ti tóbi.
- **Àwọn ìsanwó ń ṣiṣẹ́ bí ẹni tí ń fi ìwé-owó fún ẹlòmíràn.** Ìbéèrè ìsanwó ń gbé ohun tí ẹni tí ó ń gbà nílò, nítorí náà ìṣe pàṣípààrọ̀ láàárín ẹni tí ń rán àti ẹni tí ó ń gbà ṣe pàtàkì ju bí ó ti rí lónìí.
- **Àwọn Àpò Owó ń gbé ojúṣe púpọ̀ sí i.** Nítorí pé chain kò tún ní ẹ̀dà ìṣàmìpamọ́ ti àwọn kúlẹ̀kúlẹ̀ ìsanwó rẹ mọ́, pípa dátà Àpò Owó rẹ nù ṣe pàtàkì púpọ̀ sí i. Àfọ̀mọ́ àti ìmúpadàbọ̀ yóò kúrò ní jíjẹ́ ẹ̀yà ìlànà, yóò sì di ohun tí sọ̀fùwéà Àpò Owó ní láti ṣe títí dé òpin.
- **Àwọn apá tí a mọ̀ dáadáa ń gbé.** Tachyon gbé ìyàtọ̀ kọ́kọ́rọ́, viewing key àti Àdírẹ́sì Kírípítò ìsanwó kúrò nínú ìlànà ìpìlẹ̀, ó sì fi wọ́n lé ìpele Àpò Owó lọ́wọ́. Èyí jẹ́ ọ̀kan lára àwọn apá tí ó ṣe pàtàkì jù nínú àbá náà, a sì ṣì ń ṣiṣẹ́ lé lórí.

## Ohun tí ó ti ṣẹlẹ̀ láti ìgbà àbá náà

| Ọjọ́ | Ìṣẹ̀lẹ̀ |
|---|---|
| April 2, 2025 | Sean Bowe tẹ̀jáde àbá náà, [Tachyon: Ìmúgbòòrò Zcash pẹ̀lú Ìṣiṣẹ́pọ̀ Aláìmọ̀](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| May 15, 2025 | Àtẹ̀lé kan, [Tachyaction ní Jìnnà](https://seanbowe.com/blog/tachyaction-at-a-distance/), ń ṣàyẹ̀wò àwọn ìtumọ̀ Ìfohùnṣọ̀kan àti ìlànà |
| July 2026 | [Zakura](/zcash-tech/zakura-node), Nódù Kíkún tí ẹgbẹ́ Tachyon àti Valar Group kọ́ ní àjọṣepọ̀, ni a ṣe jáde |
| September 17, 2026 | Ààlà tí a gbà fún NU7 kò ní Tachyon nínú ([ZIP 259](https://zips.z.cash/zip-0259)) |
| September 28, 2026 | Udon, ẹ̀yà tí a kọ́kọ́ ṣe fún Tachyon, ni a ti ṣe jáde sínú Zakura Common, ìkàwé Kíríptógíràfì tí a pín ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| November 6, 2026 | NU7 bẹ̀rẹ̀ iṣẹ́ ní Búlọ́ọ̀kù 3,543,405 pẹ̀lú àwọn Búlọ́ọ̀kù àfojúsùn 25-àáyá, láìsí ọ̀nà Ìṣípò Owó tuntun ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Ìròyìn CoinDesk lórí ìtúsílẹ̀ Udon ṣọ́ra nípa àwọn ààlà rẹ̀: ó sọ pé Udon kò ṣàfihàn ìyára Tachyon, àti pé ìmúdójúìwọ̀n náà ṣì nílò ìdàgbàsókè síwájú àti àyẹ̀wò ààbò kí a tó lè rò ó fún àmúṣiṣẹ́. Ìròyìn kan náà fúnni ní àfojúsùn ìgbà pípẹ́ tí Sean Bowe àti Dev Ojha gbé kalẹ̀ gẹ́gẹ́ bí ó ju ìsanwó àṣírí 50,000 lọ ní àáyá kan.

Gẹ́gẹ́ bí àkópọ̀ kan láti ọ̀dọ̀ BigGo Finance ti àwọn ọ̀rọ̀ Bowe àti Ojha, orísun kejì, ètò náà ní apá mẹ́ta: àwọn proof aláṣẹ̀pọ̀tún kí nódù lè ṣàyẹ̀wò proof kan fún Búlọ́ọ̀kù kan dípò ọ̀kan fún Ìṣípò Owó tí a dáàbò bò, ìfúnpọ̀ àpapọ̀ nullifier, àti ìgbàpadà ìsọfúnni àṣírí kí àwọn Àpò Owó lè rí àwọn ìsanwó wọn láìfi hàn àwọn tí wọ́n jẹ́. Ka èyí gẹ́gẹ́ bí àpèjúwe èròǹgbà, kì í ṣe ìlànà pàtó.

## Wíwo pẹ̀lẹ́ẹ̀kẹ́ fún àwọn òǹkàwé ìmọ̀ ẹ̀rọ

A ṣàpèjúwe Tachyon gẹ́gẹ́ bí ìyípadà tí ó bá ẹ̀yìn mu sí ìlànà Orchard. A lè gbé e kalẹ̀ yálà gẹ́gẹ́ bí ìmúdójúìwọ̀n sí Púùlù Orchard tí ó wà tẹ́lẹ̀ tàbí gẹ́gẹ́ bí Púùlù tí a dáàbò bò ọ̀tọ̀ọ̀tọ̀ tí a gbà nípasẹ̀ [turnstile](/zcash-tech/the-turnstile), ọ̀nà kan náà tí Zcash lò fún Ironwood. Yíyàn náà kan ìgbékalẹ̀, kì í kan ètò náà.

Ó dádúró àwọn ohun mélòó kan láti Orchard: àtúnṣe àràndí kọ́kọ́rọ́ RedPallas, àwọn commitment iye homomorphic àti àwọn Àmì-ìfọwọ́sí Kíríptógíràfì ìdè, àti ìgbékalẹ̀ kọ́kọ́rọ́ tí a pín tí ó ń jẹ́ kí ẹ̀rọ kan fi proof lé ẹlòmíràn lọ́wọ́ láìfi àṣẹ ìná fún ni.

Iṣẹ́ ìmúgbòòrò náà gbára lé **dátà tí ń gbé proof** (proof-carrying data), ọ̀nà kan tí dátà ń rìn pẹ̀lú proof ti ìtọ́nà tirẹ̀, tí pípe wọ́n pẹ̀lú dátà tí ń gbé proof mìíràn yóò mú ohun jáde tí ó jogún, tí ó sì gbé àwọn proof wọ́n jáde. Èyí ni ó ń jẹ́ kí iye iṣẹ́ tí a ti ṣàyẹ̀wò púpọ̀ lè di ohun kékeré tí ó sì yára láti ṣàyẹ̀wò. Halo, tí ẹgbẹ́ tí ó wà lẹ́yìn Zcash ṣàwárí, ni ó jẹ́ kí dátà tí ń gbé proof wúlò tó láti kọ́ lé lórí.

Apá kẹta ni **àpapọ̀ Ìṣípò Owó Tí a dáàbò bò** (shielded transaction aggregates), tí ó yí bí a ṣe ń sọ̀rọ̀ nípa àwọn ìyípadà ipò tí a dáàbò bò padà, tí ó sì ní àwọn ìpa tí ó tẹ̀lé lórí bí ìfọwọ́sí ṣe ń ṣiṣẹ́.

## Ibi tí iṣẹ́ náà dúró

**Àbá** ni Tachyon, **kì í ṣe ẹ̀yà tí ó ti jáde**. A dárúkọ rẹ̀ gẹ́gẹ́ bí olùdíje fún NU7, ṣùgbọ́n NU7 ń ṣiṣẹ́ nísisìyí, ó sì ní ohun mìíràn nínú: àwọn Búlọ́ọ̀kù àfojúsùn 25-àáyá, ìpín tuntun ti Owó Nẹ́tíwọ́ọ̀kì Ìṣípò Owó, àti òpin àwọn Ìṣípò Owó ẹ̀yà 4. A kò tíì ṣètò ọjọ́ ìmúṣiṣẹ́ kankan fún Tachyon, òǹkọ̀wé àbá náà sì ṣàpèjúwe rẹ̀ gẹ́gẹ́ bí ètò tí a lè gbé ṣe tí ó nílò ìsapá ẹ̀rọ tí ó bá Sapling mu, pẹ̀lú àwọn ìbéèrè tí ó ṣòro sí i tí a mọ̀ọ́mọ̀ fi sílẹ̀ fún ìgbà tí ó ń bọ̀.

Iṣẹ́ tí ó ní í ṣe pẹ̀lú rẹ̀ ti wà níhàmọ́ra. [Zakura](/zcash-tech/zakura-node) ń ṣàfihàn díẹ̀ nínú àwọn ìyípadà ní ìpele nẹ́tíwọ́ọ̀kì, àti ìwádìí nípa [ìgbàpadà ìsọfúnni àṣírí](/zcash-tech/private-information-retrieval) ń lépa ìṣòro àyẹ̀wò kan náà láti ọ̀gbẹ́ mìíràn.

## Àwọn èrò tí kò tọ́ tí ó wọ́pọ̀

- **Tachyon kò ṣiṣẹ́.** Kò sí Àpò Owó tí ń lò ó lónìí, kò sì sí ìmúdójúìwọ̀n tí ó ti mú u ṣiṣẹ́.
- **Tachyon kò sí nínú NU7.** NU7 bẹ̀rẹ̀ iṣẹ́ ní November 6, 2026 láìsí i. Ó ní àwọn Búlọ́ọ̀kù kúkúrú, àtúnlò Owó Nẹ́tíwọ́ọ̀kì àti òpin àwọn Ìṣípò Owó ẹ̀yà 4.
- **Tachyon kì í ṣe ohun kan náà pẹ̀lú Ironwood.** Ironwood bẹ̀rẹ̀ iṣẹ́ ní July 2026, ó sì ṣiṣẹ́ lórí Púùlù Orchard àti turnstile. Tachyon jẹ́ àbá ọ̀tọ̀ọ̀tọ̀, tí ó tẹ̀lé, nípa ìmúgbòòrò.
- **Tachyon kì í ṣe àdínkù Àṣírí.** Àfojúsùn ni láti pa àìlè-yàtọ̀ ìwé àkọsílẹ̀ mọ́ nígbà tí a ń mú iye ìmúgbòòrò kúrò, kì í ṣe láti fi Àṣírí pààrọ̀ fún ìyára.
- **Ìṣàyẹ̀wò zk-SNARK kì í ṣe ìdènà rí.** Àbá náà sọ kedere pé apá tí ó lọ lọ́ra ni bí àwọn Àpò Owó ṣe ń ṣàwárí àti ṣètò ipò, kì í ṣe iye owó ṣíṣàyẹ̀wò àwọn proof.
- **Udon kì í ṣe Tachyon.** Ó jẹ́ ẹ̀yà kan tí a kọ́ fún Tachyon tí a sì ṣe jáde ní kùtùkùtù nínú sọ̀fùwéà tí a pín. Kò mú ohunkóhun ṣiṣẹ́ lórí nẹ́tíwọ́ọ̀kì.

## Ìwé Ìtumọ̀ Ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ |
|---|---|
| Ìtú-ìṣàmìpamọ́ ìdánwò | Gbígbiyànjú láti tú ìṣàmìpamọ́ àwọn Ìṣípò Owó lọ́kọ̀ọ̀kan láti rí àwọn tí a kọ sí ọ̀dọ̀ rẹ |
| Ìpín àṣírí in-band | Fífi àṣírí ìsanwó sínú Ìṣípò Owó lórí blockchain, gẹ́gẹ́ bí Zcash ti ń ṣe lónìí |
| Ìsanwó out-of-band | Pípín àwọn kúlẹ̀kúlẹ̀ ìsanwó ní tààràtà láàárín ẹni tí ń rán àti ẹni tí ń gbà dípò nípasẹ̀ chain |
| Ìṣiṣẹ́pọ̀ aláìmọ̀ | Gbígbe dátà chain tí Àpò Owó nílò wá láìfi hàn àwọn dátà tí a béèrè fún |
| Dátà tí ń gbé proof (PCD) | Dátà tí ń rìn pẹ̀lú proof ti ìtọ́nà tirẹ̀, kí a lè pa àwọn proof pọ̀, kí a sì fún wọn pọ̀ |
| Àpapọ̀ Ìṣípò Owó Tí a dáàbò bò | Ọ̀nà Tachyon láti kó àwọn ìyípadà ipò tí a dáàbò bò pọ̀, tí ó yí bí a ṣe ń sọ̀rọ̀ nípa wọn àti bí a ṣe ń fọwọ́ sí wọn |
| Àìlè-yàtọ̀ Ledger | Ànímọ́ pé a kò lè yà àwọn Ìṣípò Owó tí a dáàbò bò sótọ̀ láti ara wọn |

## Àwọn Ìbéèrè Tí Ó Wọ́pọ̀

<FaqItem q="Ṣé èyí yóò mú kí Àpò Owó mi ṣiṣẹ́pọ̀ yára sí i?">
Ìyẹn ni àfojúsùn. Àkókò ìṣiṣẹ́pọ̀ yóò tẹ̀lé ìgbòkègbodò rẹ fúnra rẹ dípò bí chain ti tóbi. Kò sí ohun tí ó ti jáde, nítorí náà kò sí iye tí a lè sọ nísisìyí.
</FaqItem>

<FaqItem q="Ṣé mo nílò láti ṣe ohunkóhun nísisìyí?">
Rárá. Àbá ni Tachyon. Bí a bá gbà á, yóò dé nípasẹ̀ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì pẹ̀lú ìkìlọ̀ tí ó máa ń wà.
</FaqItem>

<FaqItem q="Ṣé mímú àwọn viewing key kúrò túmọ̀ sí pípàdánù agbára láti pín ànfààní kíkà?">
Àbá náà gbé agbára yẹn kúrò nínú ìlànà ìpìlẹ̀, ó sì kó o sínú ìpele Àpò Owó. Bí ó ṣe ń rí ní ìṣe ni ọ̀kan lára àwọn ìbéèrè tí ó ṣí sílẹ̀.
</FaqItem>

<FaqItem q="Ṣé owó mi wà nínú ewu bí Tachyon bá jáde?">
Ìgbékalẹ̀ yóò lo yálà ìmúdójúìwọ̀n Orchard tàbí turnstile, àwọn méjèèjì ni a ṣe kí iye lè lọ lábẹ́ àwọn ìlànà ìṣirò ti gbogbo ènìyàn. Ojú-ìwé [Ironwood](/zcash-tech/ironwood) ṣàlàyé bí a ṣe ń lo turnstile.
</FaqItem>

## Àwọn ojú-ìwé tí ó ní í ṣe

- [Ìgbàpadà Ìsọfúnni Àṣírí](/zcash-tech/private-information-retrieval) - ọ̀nà mìíràn sí ìṣòro àyẹ̀wò Àpò Owó kan náà
- [Zakura Nódù](/zcash-tech/zakura-node) - nódù tí ẹgbẹ́ Tachyon àti Valar Group kọ́ papọ̀
- [Ironwood](/zcash-tech/ironwood) - ìmúdójúìwọ̀n tí ó bẹ̀rẹ̀ iṣẹ́ ní July 2026, tí a sábà da pọ̀ mọ́ Tachyon
- [Turnstile](/zcash-tech/the-turnstile) - ọ̀nà tí Tachyon lè lò bí a bá gbé e kalẹ̀ gẹ́gẹ́ bí Púùlù tirẹ̀
- [Ààbò Post-Quantum](/zcash-tech/post-quantum-security) - iṣẹ́ ìlànà ìgbà pípẹ́ sí i
- [Bí A Ṣe Ṣètò Zcash](/start-here/how-zcash-is-organized) - ẹni tí ń ṣe iṣẹ́ yìí àti bí ètò àyíká ṣe wọ́pọ̀

## Àwọn Orísun

- [Tachyon: Ìmúgbòòrò Zcash pẹ̀lú Ìṣiṣẹ́pọ̀ Aláìmọ̀](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, April 2, 2025, àbá àkọ́kọ́
- [Tachyaction ní Jìnnà](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, May 15, 2025, àwọn ìtumọ̀ Ìfohùnṣọ̀kan àti ìlànà
- [Sean Bowe Búlọ́ọ̀gù](https://seanbowe.com/blog/) - ibi tí a ti ń tẹ̀jáde jara Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - ojú-ìwé iṣẹ́ náà
- [CoinDesk, September 29, 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon tí a ṣe jáde sínú Zakura Common
- [CoinDesk, November 6, 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 bẹ̀rẹ̀ iṣẹ́
