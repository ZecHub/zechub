<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ìwé"/>
</a>

# Zcash Ṣíṣiṣẹ́pọ̀ Àpò Owó

> Ṣíṣiṣẹ́pọ̀ ni ọ̀nà tí Àpò Owó fi ń rí àwọn owó Tí a dáàbò bò tirẹ̀. Ó lọ́ra nítorí pé Zcash kò lè jẹ́ kí olupin ṣe ìwádìí náà, nítorí náà gbogbo Àpò Owó ló ní láti ṣe díẹ̀ lára iṣẹ́ náà fúnra rẹ̀.

## Ní ṣókí

- Olupin kò lè wá ìwọ̀ntúnwọ̀nsì Tí a dáàbò bò bí ó ṣe lè ṣe fún Bitcoin, nítorí pé àwọn Ìṣípò Owó Tí a dáàbò bò máa ń fi kúlẹ̀kúlẹ̀ wọn pamọ́.
- Àwọn Àpò Owó Fúyẹ́ máa ń gba àwọn búlọ́ọ̀kù kéékèèké oníṣọ̀kan láti ọ̀dọ̀ olupin bíi lightwalletd, wọ́n sì máa ń tú dátà tó yẹ ní agbègbè pẹ̀lú àwọn kọ́kọ́rọ́ wọn.
- Ó máa ń gba àkókò láti tú àwọn búlọ́ọ̀kù wọ̀nyí àti láti ṣiṣẹ́ lórí wọn, nítorí náà àwọn Àpò Owó máa ń lo àwọn ọgbọ́n tó yára sí i kí o lè ná owó rẹ̀ kíákíá.
- Ọ̀pọ̀ jù lọ àwọn ọgbọ́n wọ̀nyí máa ń pààrọ̀ àfikún ìrántí tàbí agbára ìṣiṣẹ́ fún iyára.

## Ìdí tí ṣíṣiṣẹ́pọ̀ fi ṣòro

Zcash máa ń lo ẹ̀rí zero-knowledge láti fi àwọn kúlẹ̀kúlẹ̀ Ìṣípò Owó pamọ́ fún àwọn òde. Ronú nípa chain náà bí yàrá ìpín lẹ́tà ńlá kan tí ó kún fún àwọn àpótí títì pa. Pẹ̀lú owó Gbangba, akọ̀wé lè ka àwọn àmì náà, kó sì sọ àwọn àpótí tí í ṣe tìrẹ fún ọ. Pẹ̀lú Zcash, àwọn àmì náà farapamọ́, nítorí náà Àpò Owó rẹ gbọ́dọ̀ mú àwọn kọ́kọ́rọ́ rẹ̀, kó sì dán àwọn àpótí náà wò ní ìkọ̀kọ̀ fúnra rẹ̀.

Àpò Owó Fúyẹ́ kì í tọ́jú gbogbo blockchain náà. Ó gbẹ́kẹ̀ lé olupin, ṣùgbọ́n olupin náà kò lè rí àwọn kúlẹ̀kúlẹ̀ Ìṣípò Owó, nítorí náà kò lè dáhùn pé “Kí ni ìwọ̀ntúnwọ̀nsì mi?”. Zcash yanjú èyí nípa pípín iṣẹ́ náà:

1. **Àwọn búlọ́ọ̀kù oníṣọ̀kan.** Olupin bíi lightwalletd máa ń gba dátà láti ọ̀dọ̀ Nódù Kíkún, ó sì máa ń pa ohun tí Àpò Owó nílò láti mọ Ìṣípò Owó rẹ̀ mọ́. Àwọn búlọ́ọ̀kù oníṣọ̀kan wọ̀nyí kéré púpọ̀ ju àwọn búlọ́ọ̀kù kíkún lọ.
2. **Ṣíṣí dátà ní agbègbè.** Àpò Owó máa ń gba àwọn búlọ́ọ̀kù oníṣọ̀kan náà, ó sì máa ń gbìyànjú láti tú àbájáde Tí a dáàbò bò kọ̀ọ̀kan pẹ̀lú àwọn kọ́kọ́rọ́ tirẹ̀. Àwọn tó tú ni Ìsanwó rẹ̀. Èyí ni ìtú dátà nípasẹ̀ ìdánwò.
3. **Ṣíṣètò àkọsílẹ̀ ní agbègbè.** Láti ná Ẹyọ-owó kan, Àpò Owó tún máa ń pa ẹlẹ́rìí kan mọ́, proof kan tó fi hàn pé Ẹyọ-owó náà wà nínú igi commitment. Mímú àwọn ẹlẹ́rìí wọ̀nyí wà ní ìsinsìnyí jẹ́ apá kan iṣẹ́ ṣíṣiṣẹ́pọ̀.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Igi Merkle kan: a máa ń hash àwọn Ìṣípò Owó 8 lọ́kọ̀ọ̀kan, lẹ́yìn náà ní méjìméjì, títí dé hash gbòǹgbò kan ṣoṣo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ó ṣì máa ń gba àkókò láti ṣiṣẹ́ lórí àwọn búlọ́ọ̀kù oníṣọ̀kan, pàápàá jù lọ nígbà tí àwọn búlọ́ọ̀kù bá ní ọ̀pọ̀ Ìṣípò Owó. Ọ̀nà kọ̀ọ̀kan nínú àwọn tó wà ní ìsàlẹ̀ yàtọ̀ síra ní ọ̀nà tí ó fi ń dín àkókò ìdúró náà kù. Wo [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) fún ẹ̀gbẹ́ olupin.

## Àwọn ọ̀nà ní ṣókí

| Ọ̀nà | Èrò pàtàkì | Ibi tí ó ti wà | Ipò |
|---|---|---|---|
| Ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà àti ṣíṣe ináwó kí ṣíṣiṣẹ́pọ̀ tó parí | Ṣàyẹ̀wò àwọn àgbègbè tí ó ṣeé ṣe kí wọ́n ní àwọn Ẹyọ-owó tí a lè ná jù lọ kọ́kọ́ | Zcash Android SDK (ẹ̀yà tí kò dúró ṣinṣin), Zingo’s [Pepper Sync](/zcash-tech/pepper-sync) | A ti ṣe atẹ̀jáde Pepper Sync; ẹ̀yà SDK ṣì wà lábẹ́ ìdàgbàsókè gẹ́gẹ́ bí README rẹ̀ ti sọ |
| Slipstream | Gbigba àwọn búlọ́ọ̀kù ní ìgbà kan náà, igi commitment tí kò ní gbogbo ẹ̀ka àti fífi ìpamọ́ sílẹ̀ lẹ́yìn náà | Znewco, ilé-iṣẹ́ tó wà lẹ́yìn Zodl (AGPL-3.0), ló ṣe atẹ̀jáde rẹ̀ | A ti ṣe atẹ̀jáde rẹ̀; àwọn àbájáde ìdánwò iyára jẹ́ tiwọn |
| Warp Sync | Ṣíṣe ìtú dátà nípasẹ̀ ìdánwò padà, mímú ìmúdójúìwọ̀n ẹlẹ́rìí dín kù àti àlẹ̀mọ́ spam ní ẹ̀gbẹ́ olupin | Ywallet, àti Zkool (“Warp Sync 2”) | A kò tún ń bójú tó Ywallet; àwọn ẹ̀sùn Zkool jẹ́ tiwọn |
| Blaze Sync | Ṣàyẹ̀wò padà láti inú búlọ́ọ̀kù tuntun jù lọ, kí o sì ṣiṣẹ́ àwọn ìpele ṣíṣiṣẹ́pọ̀ ní ìgbà kan náà | Zecwallet | Ìtàn àtijọ́: olùtọ́jú rẹ̀ jáwọ́ díẹ̀díẹ̀ ní 2022 |
| DAGSync | Tẹ̀lé chain àwọn ìnáwó láti inú àwọn Ẹyọ-owó tí a mọ̀ sí àwọn Ẹyọ-owó tí kò tíì ná lọ́wọ́lọ́wọ́ | Àbá láti ọ̀dọ̀ Jack Grigg (str4d), Oṣù Keje 2022 | Àbá; a kò tíì fìdí rẹ̀ múlẹ̀ pé a ti ṣe ìfilọ́lẹ̀ rẹ̀ |
| Gbigba dátà láìsọ ohun tí o béèrè | Gba dátà tìrẹ nìkan, kí o sì fi ohun tí o béèrè pamọ́ | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Ìwádìí |

## Ṣíṣe ináwó kí ṣíṣiṣẹ́pọ̀ tó parí àti ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà

Ṣíṣe ináwó kí ṣíṣiṣẹ́pọ̀ tó parí jẹ́ kí o lè ná owó rẹ̀ láìpẹ́ lẹ́yìn tí o ṣí Àpò Owó náà, láì dúró de ṣíṣiṣẹ́pọ̀ kíkún. Ó ń ṣiṣẹ́ nípa ṣíṣàyẹ̀wò àwọn búlọ́ọ̀kù ní ìtòlẹ́sẹẹsẹ tí kì í tẹ̀lé ìlà. Dípò ṣíṣiṣẹ́ lórí chain láti èyí tó dàgbà jù lọ dé tuntun jù lọ, Àpò Owó máa ń ṣàyẹ̀wò ọ̀pọ̀ àgbègbè, ó sábà máa ń wá àwọn Ìṣípò Owó tuntun nígbà tí àwọn búlọ́ọ̀kù àtijọ́ ṣì ń gba wọlé. Bí ó bá rí Ẹyọ-owó tuntun kan tí a kò tíì ná, Ẹyọ-owó náà á ṣeé ná lẹ́sẹ̀kẹsẹ̀. Ohun tó ná ni díẹ̀ sí i lára ìrántí àti agbára ìṣiṣẹ́.

README Zcash Android SDK dárúkọ algoridimu “Spend-before-Sync” lábẹ́ àwọn ẹ̀yà rẹ̀ tí kò dúró ṣinṣin, ó sọ pé ẹ̀rọ ìṣiṣẹ́ búlọ́ọ̀kù oníṣọ̀kan rẹ̀ máa ń ṣiṣẹ́ lórí àwọn búlọ́ọ̀kù láti ọ̀dọ̀ olupin lightwalletd ní ìtòlẹ́sẹẹsẹ tí kì í tẹ̀lé ìlà, ó sì tún sọ pé ẹ̀yà náà ṣì wà lábẹ́ ìdàgbàsókè. README kan náà ní ìkìlọ̀ pé ìtìlẹ́yìn yóò dópin, ó sì sọ pé ẹ̀yà 4.0.0 ni ìtújáde ìkẹyìn SDK náà, nítorí náà ṣàyẹ̀wò SDK tí Àpò Owó rẹ ń lò.

Zingo’s [Pepper Sync](/zcash-tech/pepper-sync) jẹ́ ìmúṣẹ èrò náà tí a ti ṣe atẹ̀jáde. Crate rẹ̀ máa ń fún àwọn àgbègbè búlọ́ọ̀kù ní ipò àkọ́kọ́, ó sì máa ń ṣàyẹ̀wò èyí tó ga jù lọ kọ́kọ́; a sì lè dá a dúró, kí a sì tún bẹ̀rẹ̀ sí í lò ó.

## Slipstream

Slipstream jẹ́ ẹ̀rọ ṣíṣiṣẹ́pọ̀ orísun-ṣíṣí fún àwọn Àpò Owó Fúyẹ́ Zcash, tí a kọ ní Rust, tí Znewco, Inc. (Zcash Open Development Lab) sì ń bójú tó lábẹ́ àjọ zodl-inc lórí GitHub. Ó fi iṣẹ́ ìkọ̀kọ̀ ìṣirò àti ìlànà Àpò Owó sílẹ̀ fún àwọn crate librustzcash tí a kò yí padà, ó sì ń bójú tó ìṣọ̀kan iṣẹ́: gbigba àwọn búlọ́ọ̀kù ní ìgbà kan náà, igi commitment tí kò ní gbogbo ẹ̀ka, fífi ìpamọ́ sílẹ̀ lẹ́yìn náà, títẹ̀lé tip àti ìlànà ìrìnnà Tor. README rẹ̀ sọ pé ó ń ṣe ibi dátà Àpò Owó kan náà bí ọ̀nà ìtọ́kasí.

README náà ní àwọn ìdánwò iyára láti inú Àpò Owó kan lórí ẹ̀rọ 4. Lórí MacBook Pro tó ní ẹ̀rọ M4, ó sọ pé ṣíṣiṣẹ́pọ̀ gba bíi ìṣẹ́jú-àáyá 20, ní ìfiwéra pẹ̀lú ìṣẹ́jú 22 àti ìṣẹ́jú-àáyá 30 fún SDK ìtọ́kasí; lórí iPad ti 2016, ó gba ìṣẹ́jú 4 àti ìṣẹ́jú-àáyá 43, ní ìfiwéra pẹ̀lú wákàtí 1 àti ìṣẹ́jú 4. Àwọn ìwọ̀n wọ̀nyí jẹ́ ti iṣẹ́ náà fúnra rẹ̀, kì í ṣe àyẹ̀wò òmìnira, wọ́n sì sinmi lórí Àpò Owó àti ẹ̀rọ. A fún iṣẹ́ náà ní ìwé-àṣẹ AGPL-3.0-only, àwọn ìwé-àṣẹ ìṣòwò sì wà.

Lọ́tọ̀ sí èyí, Ìwé ìròyìn ZecHub kan láti ọjọ́ Oṣù Kẹfà 25, 2026 ròyìn pé Zodl 3.6.0 máa ń mú àwọn Àpò Owó tuntun ṣiṣẹ́pọ̀ láti tip chain tó wà lọ́wọ́lọ́wọ́, ó sì máa ń fo ìṣàyẹ̀wò tí kò pọn dandan kọjá.

## Warp Sync

Warp jẹ́ ẹ̀rọ ṣíṣiṣẹ́pọ̀ láti ọ̀dọ̀ Olùdàgbàsókè Sọ́fítíwè Ywallet, Hanh, tí a kéde pé ó wà ní ìpele ìwọ̀lé ṣáájú ní Zcash Community Forum ní Oṣù Kẹsàn-án 6, 2024, láti rọ́pò ẹ̀rọ inú Ywallet. Gẹ́gẹ́ bí àwọn ìfìwéránṣẹ́ náà ti sọ, ó tún ṣe ìtú dátà nípasẹ̀ ìdánwò, ó dá fífi àwọn commitment Ẹyọ-owó spam ránṣẹ́ àti fífi hash ṣe dúró láti ṣe ìmúdójúìwọ̀n ẹlẹ́rìí lásán, ó sì ń lo àlẹ̀mọ́ spam ní ẹ̀gbẹ́ olupin tó máa ń sọ àwọn Ìṣípò Owó tó ní àbájáde tó ju 32 lọ nù. Ó tún ń pín àwọn àgbègbè búlọ́ọ̀kù tó wúwo sí àwọn apá kéékèèké.

Nínú ìdánwò onkọ̀wé fúnra rẹ̀, ṣíṣiṣẹ́pọ̀ Àpò Owó kan láti ìgbà ìmúṣiṣẹ́ Sapling gba bíi ìṣẹ́jú 5 lórí Mac Air M1 pẹ̀lú olupin agbègbè, ní ìfiwéra pẹ̀lú wákàtí 1 àti ìṣẹ́jú 26 láìsí àlẹ̀mọ́ spam. Olùlò forum kan ròyìn pé ó gba bíi ìṣẹ́jú 8 lórí Intel i7 pẹ̀lú olupin jíjìnnà. Àlẹ̀mọ́ náà tún sọ Ìṣípò Owó 7 nù ní àṣìṣe nínú ìdánwò yẹn, èyí tó fi àdéhùn ìṣòwò tó wà nínú àlẹ̀mọ́ hàn. Àwọn nọ́ńbà wọ̀nyí jẹ́ ti Olùdàgbàsókè Sọ́fítíwè àti olùlò kan, kì í ṣe ìdánwò iyára òmìnira. Wo [ọ̀rọ̀ ìjíròrò forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) àti [Warp Sync](https://ywallet.app/warp/).

> A kò tún ń bójú tó Ywallet, a kò sì ní ṣe ìmúdójúìwọ̀n rẹ̀ fún Ironwood, nítorí náà kì í ṣe Àpò Owó láti fi sórí ẹrọ lónìí. Ẹni tó rọ́pò rẹ̀ ni Zkool, èyí tó ṣàpèjúwe ara rẹ̀ gẹ́gẹ́ bí ẹni tó rọ́pò Ywallet, tó sì sọ pé ó ń ṣe ìṣiṣẹ́pọ̀ pẹ̀lú “Warp Sync 2”. Ìsọ iyára yẹn jẹ́ ti àwọn Olùdàgbàsókè Sọ́fítíwè fúnra wọn.

## Blaze Sync

Ẹgbẹ́ Zecwallet ló ṣe Blaze Sync, ó sì máa ń ṣàyẹ̀wò blockchain náà sẹ́yìn, bẹ̀rẹ̀ láti inú búlọ́ọ̀kù tuntun jù lọ. Èyí máa ń jẹ́ kí Àpò Owó rí àwọn Ẹyọ-owó tí a ná kí ó tó rí àwọn tí a gbà, ó sì máa ń mú kí àwọn Ẹyọ-owó tí a kò tíì ná wà fún lílò láì dúró de ṣíṣiṣẹ́pọ̀ kíkún. Ó tún ya àwọn ìpele ṣíṣiṣẹ́pọ̀ sọ́tọ̀ (gbígba àwọn búlọ́ọ̀kù, ìtú dátà nípasẹ̀ ìdánwò àti mímúdójúìwọ̀n àwọn ẹlẹ́rìí) ó sì ṣiṣẹ́ wọn ní ìgbà kan náà; èyí gba ìrántí àti CPU púpọ̀ sí i, ṣùgbọ́n ó mú kí iṣẹ́ náà yára. Èyí jẹ́ ìtàn àtijọ́: ní Oṣù Karùn-ún 2022, olùtọ́jú Zecwallet kéde pé òun ń jáwọ́ díẹ̀díẹ̀, ó sì sọ pé a ó fòpin sí Àpò Owó náà láàárín oṣù 6 tó tẹ̀lé bí ẹgbẹ́ tuntun kò bá sí ([ọ̀rọ̀ ìjíròrò forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Ẹgbẹ́ àwùjọ kan ṣe fork rẹ̀ lábẹ́ àjọ zingolabs ní Oṣù Kẹfà 2022.

## DAGSync

DAGSync jẹ́ algoridimu ṣíṣiṣẹ́pọ̀ Àpò Owó tí Jack Grigg (str4d) dábàá ní Oṣù Keje 20, 2022. Àwọn Ìṣípò Owó inú Àpò Owó kan ń di graph tí kò ní ìyípo tí àwọn ọfà tọ́ka sí (DAG): àwọn owó máa ń ṣàn láti inú àwọn Ìṣípò Owó orísun, gba inú àwọn ìnáwó kọjá, dé àwọn Ẹyọ-owó tí a kò tíì ná. Dípò ṣíṣàyẹ̀wò chain ní ìlà tààrà, DAGSync máa ń tẹ̀lé chain àwọn ìnáwó yẹn láti inú àwọn Ẹyọ-owó tí a mọ̀ sí àwọn Ẹyọ-owó tí Àpò Owó kò tíì ná lọ́wọ́lọ́wọ́, nípa lílo ìtú dátà tó dojú kọ ohun pàtó. Ète rẹ̀ ni láti fúnni ní ìwọ̀n ìsàlẹ̀ ìwọ̀ntúnwọ̀nsì tí a lè ná ní kíákíá, kí a sì parí ìwọ̀ntúnwọ̀nsì kíkún lẹ́yìn náà. Nígbà tí a tẹ̀ ẹ́ jáde, ìfìwéránṣẹ́ náà sọ pé ẹgbẹ́ pàtàkì ECC ń ṣiṣẹ́ lórí mímú un ṣiṣẹ́ nínú àwọn crate Zcash Rust. Ìfìwéránṣẹ́ náà kò sọ bóyá a ti ṣe ìfilọ́lẹ̀ rẹ̀, ojú-ìwé yìí kò sì lè fìdí rẹ̀ múlẹ̀. Wo [ìfìwéránṣẹ́ àkọ́kọ́](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Graph tí kò ní ìyípo tí àwọn ọfà tọ́ka sí, tó ní nódù 5 láti a sí e, tí àwọn ọfà sì tọ́ síwájú nìkan, wọn kì í padà sí nódù kan" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Ṣé àwọn búlọ́ọ̀kù ìṣẹ́jú-àáyá 25 máa ń fa ṣíṣiṣẹ́pọ̀ lọ́ra?

NU7 dín àkókò tí a fẹ́ràn fún búlọ́ọ̀kù kù láti 75 sí ìṣẹ́jú-àáyá 25, nítorí náà àwọn Àpò Owó máa ń rí búlọ́ọ̀kù tó pọ̀ ní ìlọ́po 3. Ìdánwò àwùjọ kan tí a tẹ̀ jáde fún àbá ìṣẹ́jú-àáyá 25 wọn àkókò ṣíṣàyẹ̀wò ní Zodl Swift SDK (v0.18.1-beta), lórí àfarawé iPhone 17, ní lílo lightwalletd àfarawé kan tó ní àwọn Ìṣípò Owó mainnet gidi. Pẹ̀lú iye àwọn ìgbésẹ̀ Orchard kan náà, mímú iye búlọ́ọ̀kù di ìlọ́po 3 fi bíi ìṣẹ́jú-àáyá 18 (bíi 2%) kún àkókò ṣíṣàyẹ̀wò, onkọ̀wé náà sì parí èrò sí pé iye ìgbésẹ̀ ló ń pinnu iye owó ṣíṣàyẹ̀wò, kì í ṣe iye búlọ́ọ̀kù. Onkọ̀wé náà kópa nínú kíkọ àbá náà, ó ṣe ìdánwò lórí àfarawé, kì í ṣe ẹ̀rọ gidi, kò sì wọn àkókò gbígba dátà, nítorí náà ka èyí sí àbájáde tó ní ààlà ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Yàtọ̀ sí ṣíṣàyẹ̀wò kíákíá

Ṣíṣàyẹ̀wò kíákíá ṣì túmọ̀ sí pé Àpò Owó ń fọwọ́ kan dátà púpọ̀. Àwọn ìlà iṣẹ́ méjì ń gbìyànjú láti yẹra fún èyí.

- **Gbigba dátà láìsọ ohun tí o béèrè.** Zcash Foundation ti ṣe ìwádìí lórí [Gbigba Ìfiránṣẹ́ Láìsọ Ohun Tí O Béèrè (OMR)](https://zfnd.org/oblivious-message-retrieval/) láti mọ bóyá ó lè yanjú àwọn ìṣòro iṣẹ́ aipẹ́ tó ń kan àwọn olùlò Àpò Owó. [Gbigba dátà aládàáni láìsọ ìbéèrè](/zcash-tech/private-information-retrieval) jẹ́ kí Àpò Owó lè gba ohun kan láì jẹ́ kí olupin mọ èwo ni.
- **Gbigbe kúlẹ̀kúlẹ̀ Ìsanwó kúrò lórí chain.** [Àbá Tachyon](/zcash-tech/project-tachyon) ni láti dá lílo blockchain dúró fún fífi àwọn àṣírí Ìsanwó ránṣẹ́, kí àwọn Àpò Owó má bàa nílò ìtú dátà nípasẹ̀ ìdánwò rárá. Kò tíì ṣiṣẹ́.

Ìfìwéránṣẹ́ Zcash Security lórí [ìfiránṣẹ́ aládàáni tó lè tóbi sí i](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ṣàlàyé ìṣòro kan náà. Àwọn Àpò Owó kan tún máa ń gba gbogbo dátà Ọ̀rọ̀ Ìfiránṣẹ́, àyàfi èyí tó jẹ́ ti Àdírẹ́sì kan, èyí tó mú Àṣírí sunwọ̀n sí i ṣùgbọ́n tó ń ná àwọn ohun àmúṣọrọ̀ àfikún.

## Àṣìṣe tí a sábà máa ń ṣe

- **Ríronú pé olupin mọ ìwọ̀ntúnwọ̀nsì rẹ.** Ó kàn ń fi àwọn búlọ́ọ̀kù oníṣọ̀kan ránṣẹ́. Àpò Owó rẹ ló ń tú wọn, tó sì ń túmọ̀ wọn ní agbègbè pẹ̀lú àwọn kọ́kọ́rọ́ tìrẹ.
- **Dídá ṣíṣiṣẹ́pọ̀ dúró láìpẹ́.** Àwọn ọ̀nà kan máa ń mú kí àwọn owó tuntun tí a lè ná wà kí ṣíṣiṣẹ́pọ̀ tó parí, ṣùgbọ́n ìtàn àtijọ́ àti àwọn Ẹyọ-owó ṣì lè wà ní ìlànà ṣíṣe.
- **Fífi ṣíṣiṣẹ́pọ̀ Zcash wé ṣíṣiṣẹ́pọ̀ chain Gbangba.** Ọ̀nà tó lọra lè jẹ́ iye tí a ń san fún pípa Àṣírí mọ́. Àpò Owó náà ń ṣe iṣẹ́ tí olupin owó gbogbo ènìyàn yóò ṣe nípa kíkà àkáǹtì rẹ ní gbangba.

## Àwọn ìbéèrè tó wọ́pọ̀

<FaqItem q="Why does my wallet take so long to sync?">

Àpò Owó náà gbọ́dọ̀ gbìyànjú láti tú àwọn àbájáde Tí a dáàbò bò fúnra rẹ̀, iye iṣẹ́ náà sì dá lórí bí chain náà ṣe tóbi, kì í ṣe iye Ìsanwó tí o gbà. Àpò Owó tí a ti pa fún ìgbà díẹ̀ ní púpọ̀ sí i láti mú dé bá ìsinsìnyí.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Rárá. Olupin náà máa ń fi àwọn búlọ́ọ̀kù oníṣọ̀kan ránṣẹ́, kò sì rí àwọn àbájáde tó tú fún ọ. Ohun tí olupin Àpò Owó Fúyẹ́ ṣì lè ṣàkíyèsí wà lórí ojú-ìwé [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Nínú àwọn Àpò Owó tó ń ṣàyẹ̀wò ní ọ̀nà tí kì í tẹ̀lé ìlà, bẹ́ẹ̀ ni, fún àwọn Ẹyọ-owó tí Àpò Owó ti rí tẹ́lẹ̀. Ìtàn àtijọ́ lè ṣì ń gba wọlé.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Ọ̀pọ̀ ẹgbẹ́ ló ń ṣiṣẹ́ lórí rẹ̀, àwọn kan sì máa ń tẹ àwọn ìdánwò iyára jáde, ṣùgbọ́n àwọn nọ́ńbà wọ̀nyí jẹ́ ti àwọn iṣẹ́ náà fúnra wọn. Àwọn ọ̀nà tó yẹra fún ṣíṣàyẹ̀wò pátápátá, bíi gbigba dátà láìsọ ohun tí o béèrè àti Tachyon, jẹ́ ìwádìí tàbí àbá, wọn kò sì tíì ṣiṣẹ́.

</FaqItem>

## Àwọn ojú-ìwé tó jọmọ

- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn ohun àmúọrọ̀ lightwalletd tí àwọn Àpò Owó Fúyẹ́ gbẹ́kẹ̀ lé
- [Àwọn Kọ́kọ́rọ́ Viewing](/zcash-tech/viewing-keys) - àwọn kọ́kọ́rọ́ tí Àpò Owó ń lò láti ṣàwárí àti tú àwọn Ẹyọ-owó tirẹ̀
- [Pepper Sync](/zcash-tech/pepper-sync) - ẹ̀rọ ṣíṣiṣẹ́pọ̀ Zingo, pẹ̀lú ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà
- [Gbigba Dátà Aládàáni Láìsọ Ìbéèrè](/zcash-tech/private-information-retrieval) - gbígba dátà láìsọ ohun tí o béèrè
- [Àbá Tachyon](/zcash-tech/project-tachyon) - àbá láti mú ìtú dátà nípasẹ̀ ìdánwò kúrò
- [FROST](/zcash-tech/frost) - àṣẹ ìfọwọ́sí tí a pín fún ZEC Tí a dáàbò bò

## Àwọn orísun

- [Slipstream lórí GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Àpò Owó Zcash tó mọ graph](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Gbigba Ìfiránṣẹ́ Láìsọ Ohun Tí O Béèrè](https://zfnd.org/oblivious-message-retrieval/)
- [Owó aládàáni tó lè tóbi sí i nílò ìfiránṣẹ́ aládàáni tó lè tóbi sí i](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
