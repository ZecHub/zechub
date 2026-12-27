<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zcash Mímú Àpò Owó Bá Ìṣọ̀kan

> Mímú Àpò Owó bá ìṣọ̀kan ni ọ̀nà tí Àpò Owó fi ń rí àwọn owó Tí a dáàbò bò tirẹ̀. Ó máa ń lọ lọ́ra nítorí Zcash kò lè jẹ́ kí olupin ṣe àwárí náà, nítorí náà gbogbo Àpò Owó ló ní láti ṣe díẹ̀ lára iṣẹ́ náà fúnra rẹ̀.

## Ní ṣókí

- Olupin kò lè ṣàyẹ̀wò ìwọ̀ntúnwọ̀nsì Tí a dáàbò bò bí ó ṣe lè ṣe fún Bitcoin, nítorí àwọn Ìṣípò Owó Tí a dáàbò bò máa ń fi àwọn àlàyé wọn pamọ́.
- Àwọn Àpò Owó Fúyẹ́ máa ń gba àwọn Búlọ́ọ̀kù kéékèèké àti kúkúrú láti ọ̀dọ̀ olupin bíi lightwalletd, wọ́n á sì tú dátà tó yẹ ní agbègbè pẹ̀lú àwọn kọ́kọ́rọ́ wọn.
- Títú àwọn Búlọ́ọ̀kù wọ̀nyí àti ṣíṣe àgbékalẹ̀ wọn gba àkókò, nítorí náà àwọn Àpò Owó máa ń lo àwọn ọgbọ́n tó yára sí i kí o lè náwó láìpẹ́.
- Ọ̀pọ̀ jù lọ àwọn ọgbọ́n wọ̀nyí máa ń fi ìrántí tàbí agbára ṣíṣe àgbékalẹ̀ kún un kí wọ́n lè yára sí i.

## Ìdí tí mímú ìṣọ̀kan fi ṣòro

Zcash máa ń lo àwọn ẹ̀rí zero-knowledge láti fi àwọn àlàyé Ìṣípò Owó pamọ́ fún àwọn òde. Ronú nípa chain bí yàrá ìpín lẹ́tà ńlá kan tí ó kún fún àwọn àpótí títì pa. Pẹ̀lú owó Gbangba, akọ̀wé lè ka àwọn àmì orúkọ, kó sì sọ àwọn àpótí tó jẹ́ tìrẹ fún ọ. Pẹ̀lú Zcash, àwọn àmì orúkọ náà fara sin, nítorí náà Àpò Owó rẹ gbọ́dọ̀ mú àwọn kọ́kọ́rọ́ rẹ, kó sì dán àwọn àpótí náà wò fúnra rẹ̀ ní ìkọ̀kọ̀.

Àpò Owó Fúyẹ́ kì í tọ́jú gbogbo blockchain. Ó gbára lé olupin, ṣùgbọ́n olupin náà kò lè rí àwọn àlàyé Ìṣípò Owó, nítorí náà kò lè dáhùn pé “kí ni ìwọ̀ntúnwọ̀nsì mi?”. Zcash ń bójú tó èyí nípa pínpín iṣẹ́ náà:

1. **Àwọn Búlọ́ọ̀kù Kúkúrú.** Olupin bíi lightwalletd máa ń gba dátà láti ọ̀dọ̀ Nódù Kíkún, ó sì máa ń pa ohun tí Àpò Owó nílò láti dá àwọn Ìṣípò Owó rẹ̀ mọ̀ mọ́. Àwọn Búlọ́ọ̀kù kúkúrú wọ̀nyí kéré púpọ̀ ju àwọn Búlọ́ọ̀kù kíkún lọ.
2. **Títú ní agbègbè.** Àpò Owó máa ń gba àwọn Búlọ́ọ̀kù kúkúrú, ó sì máa ń gbìyànjú láti tú gbogbo àbájáde Tí a dáàbò bò pẹ̀lú àwọn kọ́kọ́rọ́ tirẹ̀. Àwọn tó tú ni Ìsanwó rẹ̀. Èyí ni títú àdánwò.
3. **Ṣíṣe àkọsílẹ̀ ní agbègbè.** Láti ná Ẹyọ-owó kan, Àpò Owó tún máa ń tọ́jú ẹlẹ́rìí kan, ìyẹn proof kan tó fi hàn pé Ẹyọ-owó náà wà nínú igi commitment. Mímú àwọn ẹlẹ́rìí mọ́ tuntun jẹ́ apá kan iṣẹ́ mímú ìṣọ̀kan.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Igi Merkle: A ṣe hash fún Ìṣípò Owó mẹ́jọ kọ̀ọ̀kan, lẹ́yìn náà a so wọ́n pọ̀ ní méjìméjì, títí di hash gbòngbò kan ṣoṣo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Àní àwọn Búlọ́ọ̀kù kúkúrú pàápàá gba àkókò láti ṣe àgbékalẹ̀, pàápàá jù lọ nígbà tí ọ̀pọ̀ Ìṣípò Owó bá wà nínú àwọn Búlọ́ọ̀kù. Ọ̀nà kọ̀ọ̀kan nísàlẹ̀ yìí jẹ́ ọ̀nà mìíràn láti dín àkókò ìdúró náà kù. Wo [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) fún ẹ̀gbẹ́ olupin.

## Àwọn ọ̀nà ní ṣókí

| Ọ̀nà | Èrò pàtàkì | Ibi tí ó ti farahàn | Ipò |
|---|---|---|---|
| Ṣíṣe àyẹ̀wò aláìlétòlétò àti lílo owó ṣáájú ìmúṣiṣẹpọ̀ | Ṣàyẹ̀wò àwọn ààlà tó ṣeé ṣe jù lọ kí wọ́n ní àwọn Ẹyọ-owó tí a lè ná ní àkọ́kọ́ | Zcash Android SDK (ẹ̀yà tí kò tíì dúró ṣinṣin), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | A ti tẹ Sync Pepper jáde; ẹ̀yà SDK ṣì wà lábẹ́ ìdàgbàsókè nínú README rẹ̀ |
| Slipstream | Gbigba àwọn Búlọ́ọ̀kù lọ́nà ìṣọ̀kan, igi commitment tí kò ní gbogbo ẹ̀ka àti ìpamọ́ tí a ń kọ sílẹ̀ lẹ́yìn náà | Znewco, ilé-iṣẹ́ tó wà lẹ́yìn Zodl, ló tẹ̀ ẹ́ jáde (AGPL-3.0) | A ti tẹ̀ ẹ́ jáde; àwọn àbájáde ìdánwò iṣẹ́ jẹ́ ti àwọn olùdásílẹ̀ fúnra wọn |
| Warp Sync | Ìtúnṣe ìfìdí-ẹ̀rí trial decryption, àwọn ìmúdójúìwọ̀n witness tó rọrùn jù àti àlẹ̀mọ́ spam ní apá server | Ywallet, àti Zkool (“Warp Sync 2”) | Wọn kò tún ń tọ́jú Ywallet; àwọn ìsọ̀rọ̀ Zkool jẹ́ tiwọn |
| Blaze Sync | Ṣàyẹ̀wò sẹ́yìn láti Búlọ́ọ̀kù tuntun jù lọ, kí o sì ṣiṣẹ́ àwọn ìpele ìmúṣiṣẹpọ̀ papọ̀ | Zecwallet | Ti ìgbà àtijọ́: olùtọ́jú rẹ̀ jáde kúrò ní iṣẹ́ náà ní 2022 |
| DAGSync | Tẹ̀lé chain àwọn ìnáwó láti àwọn Ẹyọ-owó tí a mọ̀ sí àwọn Ẹyọ-owó tí kò tíì ná lọ́wọ́lọ́wọ́ | Àbá láti ọ̀dọ̀ Jack Grigg (str4d), Oṣù Keje 2022 | Àbá; a kò tíì fìdí rẹ̀ múlẹ̀ pé wọ́n ti ṣe é jáde |
| Gbigba dátà láìfi ẹni hàn | Gba dátà tìrẹ nìkan, kí o sì fi ohun tí o béèrè pamọ́ | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Ìwádìí |

## Lílo owó kí ìṣọ̀kan tó parí àti ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà

Lílo owó kí ìṣọ̀kan tó parí máa ń jẹ́ kí o ná àwọn owó láìpẹ́ lẹ́yìn ṣíṣí Àpò Owó, láì dúró de ìṣọ̀kan kíkún. Ó ń ṣiṣẹ́ nípa ṣíṣàyẹ̀wò àwọn Búlọ́ọ̀kù ní ìtòlẹ́sẹẹsẹ tí kì í tẹ̀lé ìlà. Dípò ṣíṣe àgbékalẹ̀ chain láti èyí tó dàgbà jù lọ dé èyí tó tuntun jù lọ, Àpò Owó máa ń ṣàyẹ̀wò ọ̀pọ̀ àárín, ó sábà máa ń wá àwọn Ìṣípò Owó tuntun nígbà tí àwọn Búlọ́ọ̀kù àtijọ́ ṣì ń gbà wá. Tí ó bá rí Ẹyọ-owó tuntun tí a kò tíì ná, Ẹyọ-owó náà á di èyí tí a lè ná lẹ́sẹ̀kẹsẹ̀. Owó tí a san fún un ni ìrántí àti agbára ṣíṣe àgbékalẹ̀ díẹ̀ sí i.

Zcash Android SDK README mẹ́nu kan algorithm “Lílo Owó-Kí-Ìṣọ̀kan-Tó-Parí” lábẹ́ àwọn ẹ̀yà rẹ̀ tí kò dúró ṣinṣin, ó sọ pé olùṣàgbékalẹ̀ Búlọ́ọ̀kù kúkúrú rẹ̀ ń bójú tó àwọn Búlọ́ọ̀kù láti ọ̀dọ̀ olupin lightwalletd ní ìtòlẹ́sẹẹsẹ tí kì í tẹ̀lé ìlà, ó sì sọ pé ẹ̀yà náà ṣì wà lábẹ́ ìdàgbàsókè. README kan náà ní ìkéde òpin àtìlẹ́yìn tó sọ pé ẹ̀yà 4.0.0 ni ìtújáde ìkẹyìn SDK náà, nítorí náà ṣàyẹ̀wò SDK tí Àpò Owó rẹ ń lò.

Zingo ti [Pepper Sync](/zcash-tech/pepper-sync) jẹ́ ìmúṣẹ èrò náà tí a ti tẹ̀ jáde. Crate rẹ̀ fún àwọn àgbègbè Búlọ́ọ̀kù ní ìpele àkọ́kọ́, ó sì ń ṣàyẹ̀wò èyí tó ga jù lọ kọ́kọ́; a sì lè dá a dúró kí a sì tún bẹ̀rẹ̀.

## Slipstream

Slipstream jẹ́ ẹ̀rọ ìṣọ̀kan orísun-ṣíṣí fún àwọn Àpò Owó Fúyẹ́ Zcash, tí a kọ ní Rust, tí Znewco, Inc. (Zcash Open Development Lab) sì ń bójú tó lábẹ́ àjọ zodl-inc lórí GitHub. Ó fi iṣẹ́ cryptography àti ọgbọ́n Àpò Owó sílẹ̀ fún àwọn crate librustzcash tí a kò yí padà, ó sì ń bójú tó ìṣètò iṣẹ́ náà: gbigba àwọn Búlọ́ọ̀kù ní ìṣọ̀kan, igi commitment tí ó fọnká, fífi dátà pamọ́ lẹ́yìn kíkọ rẹ̀, títẹ̀lé ibi ìparí chain àti ìlànà ìrìnnà Tor. README rẹ̀ sọ pé ó ń ṣe àkójọpọ̀ dátà Àpò Owó kan náà bí ọ̀nà ìtọ́kasí.

README náà ní àwọn ìdánwò iṣẹ́ láti inú Àpò Owó kan lórí ẹ̀rọ mẹ́rin. Lórí MacBook Pro pẹ̀lú chip M4, ó ròyìn ìṣọ̀kan tó gba nǹkan bí ìṣẹ́jú-àáyá 20 ní ìfiwéra pẹ̀lú ìṣẹ́jú 22 àti ìṣẹ́jú-àáyá 30 fún SDK ìtọ́kasí; lórí iPad 2016, ó gba ìṣẹ́jú-àáyá 43 àti ìṣẹ́jú-àáyá 4 ní ìfiwéra pẹ̀lú wákàtí 1 àti ìṣẹ́jú 4. Ìwọ̀n wọ̀nyí jẹ́ ti iṣẹ́ àkànṣe náà fúnra rẹ̀, kì í ṣe àwọn ìdánwò olómìnira, wọ́n sì sinmi lórí Àpò Owó àti ẹ̀rọ tí a lò. A fún iṣẹ́ àkànṣe náà ní ìwé àṣẹ AGPL-3.0-only, àwọn ìwé àṣẹ ìṣòwò sì wà.

Lọ́tọ̀ sí èyí, ìwé ìròyìn ZecHub kan láti June 25, 2026 ròyìn pé Zodl 3.6.0 máa ń mú àwọn Àpò Owó tuntun bá chain tip lọ́wọ́lọ́wọ́, ó sì máa ń fo ìṣàyẹ̀wò tí kò pọndandan kọjá.

## Warp Sync

Warp jẹ́ ẹ̀rọ ìṣọ̀kan láti ọ̀dọ̀ Hanh, Olùdàgbàsókè Sọ́fítíwọ̀ ti Ywallet, tí a kéde pé ó wà ní ìpele ìwọlé ṣáájú ní Zcash Community Forum ní September 6, 2024 láti rọ́pò ẹ̀rọ inú Ywallet. Gẹ́gẹ́ bí àwọn ìfìwéránṣẹ́ wọ̀nyẹn ti sọ, ó tún ṣe títú àdánwò, ó dá fífi àwọn commitment Ẹyọ-owó àwúrúju ránṣẹ́ àti ṣíṣe hash wọn dúró kó má bàa ṣe ìmúdójúìwọ̀n ẹlẹ́rìí lásán, ó sì ń lo àlẹ̀mọ́ àwúrúju ní ẹ̀gbẹ́ olupin tó ń sọ àwọn Ìṣípò Owó tó ní àbájáde tó ju 32 lọ nù. Ó tún ń pín àwọn àárín Búlọ́ọ̀kù tó wúwo sí àwọn apá kéékèèké.

Nínú ìdánwò ti ẹni tó kọ ọ́ fúnra rẹ̀, ó mú Àpò Owó kan bá ìṣíṣẹ́ Sapling lọ́wọ́ ní nǹkan bí ìṣẹ́jú 5 lórí Mac Air M1 pẹ̀lú olupin agbègbè, ní ìfiwéra pẹ̀lú wákàtí 1 àti ìṣẹ́jú 26 láìsí àlẹ̀mọ́ àwúrúju. Olùlò forum kan ròyìn nǹkan bí ìṣẹ́jú 8 lórí Intel i7 pẹ̀lú olupin ọ̀nà jíjìn. Àlẹ̀mọ́ náà tún sọ Ìṣípò Owó 7 nù ní àṣìṣe nínú ìdánwò yẹn, èyí tó fi ìṣòwò àǹfààní àlẹ̀mọ́ hàn. Àwọn nọ́ńbà wọ̀nyí jẹ́ ti Olùdàgbàsókè Sọ́fítíwọ̀ àti olùlò kan, kì í ṣe ìdánwò olómìnira. Wo [ìjíròrò forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) àti [Warp Sync](https://ywallet.app/warp/).

> Ywallet kò sí ní ìtọ́jú mọ́, a kì yóò sì ṣe àtúnṣe rẹ̀ fún Ironwood, nítorí náà kì í ṣe Àpò Owó tó yẹ kí o fi sí ẹ̀rọ rẹ lónìí. Arọ́pò rẹ̀ ni Zkool, tó sọ pé òun ni arọ́pò Ywallet, tó sì sọ pé ó ń mú ìṣọ̀kan pẹ̀lú “Warp Sync 2”. Ìsọ̀rọ̀ iyára yẹn jẹ́ ti àwọn Olùdàgbàsókè Sọ́fítíwọ̀ fúnra wọn.

## Blaze Sync

Ẹgbẹ́ Zecwallet ló ṣe Blaze Sync, ó sì máa ń ṣàyẹ̀wò blockchain sẹ́yìn, bẹ̀rẹ̀ láti Búlọ́ọ̀kù tuntun jù lọ. Èyí ń jẹ́ kí Àpò Owó rí àwọn Ẹyọ-owó tí a ti ná kí ó tó rí àwọn tí a gbà, kí ó sì mú àwọn Ẹyọ-owó tí a kò tíì ná wà fún lílò láì dúró de ìṣọ̀kan kíkún. Ó tún ya àwọn ìpele ìṣọ̀kan sọ́tọ̀ (gbígba àwọn Búlọ́ọ̀kù, títú àdánwò àti ìmúdójúìwọ̀n àwọn ẹlẹ́rìí), ó sì mú wọn ṣiṣẹ́ ní ìṣọ̀kan, èyí tó ná ìrántí àti CPU púpọ̀ sí i láti gba iyára. Èyí jẹ́ ti ìgbàanì: ní May 2022 ẹni tó ń bójú tó Zecwallet kéde pé òun ń jáwọ́ nínú iṣẹ́ náà, ó sì sọ pé a ó dá Àpò Owó náà dúró láàárín oṣù mẹ́fà tó tẹ̀ lé e tí ẹgbẹ́ tuntun kò bá sí ([ìjíròrò forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Ẹgbẹ́ àwùjọ kan dá ẹ̀dà ọ̀tọ̀ sílẹ̀ lábẹ́ àjọ zingolabs ní June 2022.

## DAGSync

DAGSync jẹ́ algorithm ìṣọ̀kan Àpò Owó tí Jack Grigg (str4d) dábàá ní July 20, 2022. Àwọn Ìṣípò Owó inú Àpò Owó kan máa ń di graph tí kò ní ọ̀nà yípo (DAG): owó máa ń ṣàn láti inú àwọn Ìṣípò Owó orísun, gba inú lílo owó kọjá, dé àwọn Ẹyọ-owó tí a kò tíì ná. Dípò ṣíṣàyẹ̀wò chain ní ìlà kan ṣoṣo, DAGSync máa ń tẹ̀lé chain lílo owó yẹn láti àwọn Ẹyọ-owó tí a ti mọ̀ sí àwọn Ẹyọ-owó tí Àpò Owó kò tíì ná lọ́wọ́lọ́wọ́, nípa lílo títú tó dojú kọ ohun pàtó. Ète rẹ̀ ni láti fúnni ní ààlà ìsàlẹ̀ ìwọ̀ntúnwọ̀nsì tí a lè ná láìpẹ́, kí a sì parí ìwọ̀ntúnwọ̀nsì kíkún lẹ́yìn náà. Nígbà tí a tẹ ìfìwéránṣẹ́ náà jáde, ó sọ pé ẹgbẹ́ pàtàkì ECC ń ṣiṣẹ́ lórí mímú un ṣiṣẹ́ nínú àwọn crate Zcash Rust. Ìfìwéránṣẹ́ náà kò sọ bóyá a ti tú u sílẹ̀, ojú-ewé yìí kò sì lè fìdí rẹ̀ múlẹ̀. Wo [ìfìwéránṣẹ́ àkọ́kọ́](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Graph tí kò ní ọ̀nà yípo, tó ní nódù márùn-ún, láti a sí e, tí àwọn ọfà rẹ̀ ń tọ́ síwájú nìkan, tí wọn kò sì padà sí nódù kankan" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Ṣé àwọn Búlọ́ọ̀kù ìṣẹ́jú-àáyá 25 ń mú ìṣọ̀kan lọ́ra?

NU7 dín àkókò àfojúsùn Búlọ́ọ̀kù kù láti 75 sí ìṣẹ́jú-àáyá 25, nítorí náà àwọn Àpò Owó ń rí Búlọ́ọ̀kù tó pọ̀ ní ìlọ́po mẹ́ta. Ìdánwò àwùjọ kan tí a tẹ̀ jáde fún àbá ìṣẹ́jú-àáyá 25 díwọ̀n àkókò ìṣàyẹ̀wò nínú Swift SDK ti Zodl (v0.18.1-beta) lórí àfarawé iPhone 17, nípa lílo lightwalletd àfarawé pẹ̀lú àwọn Ìṣípò Owó mainnet gidi. Pẹ̀lú iye ìṣe Orchard kan náà, fífi iye Búlọ́ọ̀kù di ìlọ́po mẹ́ta fi nǹkan bí millisecond 18 (nǹkan bí 2%) kún àkókò ìṣàyẹ̀wò, onkọ̀wé náà sì parí èrò sí pé iye ìṣe, kì í ṣe iye Búlọ́ọ̀kù, ló ń pinnu iye iṣẹ́ ìṣàyẹ̀wò. Onkọ̀wé náà jọ kọ àbá náà, ó dán an wò lórí àfarawé, kì í ṣe ẹ̀rọ gidi, kò sì díwọ̀n àkókò gbígbà dátà, nítorí náà kà á sí àbájáde tó ní ààlà ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Ju ṣíṣàyẹ̀wò tó yára lọ

Ṣíṣàyẹ̀wò tó yára ṣì túmọ̀ sí pé Àpò Owó ń fọwọ́ kan dátà púpọ̀. Àwọn ìlànà iṣẹ́ méjì ń gbìyànjú láti yẹra fún èyí.

- **Gbigba dátà ní ìkọ̀kọ̀.** Zcash Foundation ti ṣe ìwádìí lórí [Gbigba Ìfiránṣẹ́ Ní Ìkọ̀kọ̀ (OMR)](https://zfnd.org/oblivious-message-retrieval/) láti mọ̀ bóyá ó lè yanjú àwọn ìṣòro iṣẹ́ tó ṣẹ̀ṣẹ̀ nípa lórí àwọn olùlò Àpò Owó. [Ìgbàpadà Àlàyé Aládàáni](/zcash-tech/private-information-retrieval) máa ń jẹ́ kí Àpò Owó gba ohun kan láì jẹ́ kí olupin mọ èyí tí ó jẹ́.
- **Gbigbe àwọn àlàyé Ìsanwó kúrò lórí chain.** [Project Tachyon](/zcash-tech/project-tachyon) jẹ́ àbá láti dá lílo blockchain láti fi àwọn àṣírí Ìsanwó ránṣẹ́ dúró, kí àwọn Àpò Owó má bàa nílò títú àdánwò rárá. Kò tíì ṣiṣẹ́.

Ìfìwéránṣẹ́ Zcash Security lórí [ìfiránṣẹ́ aládàáni tó lè gbòòrò](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ṣàlàyé ìṣòro kan náà. Àwọn Àpò Owó kan tún máa ń gba gbogbo dátà Ọ̀rọ̀ Ìfiránṣẹ́ àyàfi èyí tó jẹ́ ti Àdírẹ́sì kan, èyí tó ń mú Àṣírí sunwọ̀n sí i láìka owó àwọn ohun àmúṣọrọ̀ sí.

## Àṣìṣe tó wọ́pọ̀

- **Ríronú pé olupin mọ ìwọ̀ntúnwọ̀nsì rẹ.** Ó kàn ń fi àwọn Búlọ́ọ̀kù kúkúrú ránṣẹ́. Àpò Owó rẹ ló ń tú wọn, tó sì ń túmọ̀ wọn ní agbègbè pẹ̀lú àwọn kọ́kọ́rọ́ tìrẹ.
- **Dídá ìṣọ̀kan dúró ní kùtùkùtù.** Àwọn ọ̀nà kan máa ń jẹ́ kí àwọn owó tuntun tó ṣeé ná wà fún lílò kí ìṣọ̀kan tó parí, ṣùgbọ́n àwọn àkọsílẹ̀ àti Ẹyọ-owó àtijọ́ lè ṣì ń ṣiṣẹ́.
- **Fífi ìṣọ̀kan Zcash wé ìṣọ̀kan chain Gbangba.** Ọ̀nà tó lọra lè jẹ́ owó tí a san fún dídá Àṣírí mọ́. Àpò Owó náà ń ṣe iṣẹ́ tí olupin owó Gbangba yóò ṣe nípa kíkà àkọọ́lẹ̀ rẹ ní gbangba.

## Àwọn ìbéèrè tó wọ́pọ̀

<FaqItem q="Why does my wallet take so long to sync?">

Àpò Owó náà gbọ́dọ̀ gbìyànjú láti tú àwọn àbájáde Tí a dáàbò bò fúnra rẹ̀, iṣẹ́ náà sì tẹ̀lé bí chain ṣe tóbi, kì í ṣe iye Ìsanwó tí o gbà. Àpò Owó tí a ti ti pa fún ìgbà díẹ̀ ní púpọ̀ sí i láti mú dé.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Rárá. Olupin náà ń fi àwọn Búlọ́ọ̀kù kúkúrú ránṣẹ́, kò sì rí àwọn àbájáde tí ó tú fún ọ. Ohun tí olupin Àpò Owó Fúyẹ́ ṣì lè ṣàkíyèsí wà lórí ojú-ewé [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Nínú àwọn Àpò Owó tó ń ṣàyẹ̀wò ní ọ̀nà tí kì í tẹ̀lé ìlà, bẹ́ẹ̀ ni, fún àwọn Ẹyọ-owó tí Àpò Owó ti rí tẹ́lẹ̀. Àwọn àkọsílẹ̀ àtijọ́ lè ṣì ń kó wọlé.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Àwọn ẹgbẹ́ mélòó kan ń ṣiṣẹ́ lórí rẹ̀, àwọn kan sì ń tẹ àwọn àbájáde ìdánwò iṣẹ́ jáde, ṣùgbọ́n àwọn nọ́ńbà wọ̀nyẹn jẹ́ ti àwọn iṣẹ́ àkànṣe náà fúnra wọn. Àwọn ọ̀nà tó yẹra fún ṣíṣàyẹ̀wò pátápátá, bíi gbigba dátà ní ìkọ̀kọ̀ àti Tachyon, jẹ́ ìwádìí tàbí àbá, wọn kò sì tíì ṣiṣẹ́.

</FaqItem>

## Àwọn ojú-ewé tó jọmọ́

- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn ohun àmúṣọrọ̀ lightwalletd tí àwọn Àpò Owó Fúyẹ́ gbára lé
- [Àwọn Kọ́kọ́rọ́ Ìwòran](/zcash-tech/viewing-keys) - àwọn kọ́kọ́rọ́ tí àwọn Àpò Owó ń lò láti ṣàwárí àti tú àwọn Ẹyọ-owó tiwọn
- [Pepper Sync](/zcash-tech/pepper-sync) - ẹ̀rọ ìṣọ̀kan Zingo, pẹ̀lú ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà
- [Ìgbàpadà Àlàyé Aládàáni](/zcash-tech/private-information-retrieval) - gbigba dátà láì ṣí ohun tí o béèrè payá
- [Project Tachyon](/zcash-tech/project-tachyon) - àbá láti mú títú àdánwò kúrò
- [FROST](/zcash-tech/frost) - àṣẹ ìfọwọ́sí pínpín fún àwọn ZEC Tí a dáàbò bò

## Àwọn ohun èlò ìtọ́kasí

- [Slipstream lórí GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Àwọn Àpò Owó Zcash tó mọ graph](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Gbigba Ìfiránṣẹ́ Ní Ìkọ̀kọ̀](https://zfnd.org/oblivious-message-retrieval/)
- [Owó aládàáni tó lè gbòòrò nílò ìfiránṣẹ́ aládàáni tó lè gbòòrò](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
