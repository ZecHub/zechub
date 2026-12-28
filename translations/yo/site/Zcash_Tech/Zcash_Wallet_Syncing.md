<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Ṣíṣiṣẹ́pọ̀ Àpò Owó

> Ṣíṣiṣẹ́pọ̀ ni ọ̀nà tí Àpò Owó fi ń rí àwọn owó tí a dáàbò bò tirẹ̀. Ó lọ́ra nítorí Zcash kò lè jẹ́ kí olupin ṣe ìwákiri náà, nítorí náà gbogbo Àpò Owó ní láti ṣe díẹ̀ lára iṣẹ́ náà fúnra rẹ̀.

## Ní ṣókí

- Olupin kò lè ṣàyẹ̀wò ìwọ̀ntúnwọ̀nsì tí a dáàbò bò bí ó ṣe lè ṣe fún Bitcoin, nítorí àwọn Ìṣípò Owó tí a dáàbò bò ń fi àwọn àlàyé wọn pamọ́.
- Àwọn Àpò Owó Fúyẹ́ máa ń gba àwọn Búlọ́ọ̀kù kéékèèké, oníṣọ̀kan láti ọ̀dọ̀ olupin bíi lightwalletd, wọ́n sì máa ń tú dátà tó yẹ sílẹ̀ ní agbègbè pẹ̀lú àwọn kọ́kọ́rọ́ wọn.
- Yíyọ ìkọ̀kọ̀ kúrò àti ṣíṣe àwọn Búlọ́ọ̀kù wọ̀nyí ń gba àkókò, nítorí náà àwọn Àpò Owó máa ń lo àwọn ọgbọ́n tó yára sí i láti jẹ́ kí o lè ná owó ṣáájú.
- Ọ̀pọ̀ jù lọ àwọn ọgbọ́n wọ̀nyí máa ń fi ìrántí tàbí agbára ìṣirò kún un láti rí iyára.

## Ìdí tí ṣíṣiṣẹ́pọ̀ fi ṣòro

Zcash ń lo ẹ̀rí zero-knowledge láti fi àwọn àlàyé Ìṣípò Owó pamọ́ fún àwọn ará òde. Ronú nípa chain bí yàrá ìpín lẹ́tà ńlá kan tó kún fún àwọn àpótí títì pa. Pẹ̀lú ẹyọ-owó Gbangba, akọ̀wé lè ka àwọn àmì náà, kó sì sọ fún ọ àwọn àpótí tó jẹ́ tìrẹ. Pẹ̀lú Zcash, àwọn àmì náà fara sin, nítorí náà Àpò Owó rẹ gbọ́dọ̀ mú àwọn kọ́kọ́rọ́ rẹ, kí ó sì dán àwọn àpótí náà wò ní ìkọ̀kọ̀ fúnra rẹ̀.

Àpò Owó Fúyẹ́ kì í tọ́jú gbogbo blockchain. Ó gbára lé olupin, ṣùgbọ́n olupin náà kò lè rí àwọn àlàyé Ìṣípò Owó, nítorí náà kò lè dáhùn pé “kí ni ìwọ̀ntúnwọ̀nsì mi?”. Zcash ń yanjú èyí nípa pínpín iṣẹ́ náà:

1. **Àwọn Búlọ́ọ̀kù oníṣọ̀kan.** Olupin bíi lightwalletd máa ń gba dátà láti ọ̀dọ̀ Nódù Kíkún, ó sì máa ń pa èyí tó yẹ fún Àpò Owó láti dá àwọn Ìṣípò Owó rẹ̀ mọ̀ mọ́. Àwọn Búlọ́ọ̀kù oníṣọ̀kan wọ̀nyí kéré púpọ̀ ju àwọn Búlọ́ọ̀kù kíkún lọ.
2. **Yíyọ ìkọ̀kọ̀ kúrò ní agbègbè.** Àpò Owó máa ń gba àwọn Búlọ́ọ̀kù oníṣọ̀kan, ó sì máa ń gbìyànjú láti tú ìjáde kọ̀ọ̀kan tí a dáàbò bò sílẹ̀ pẹ̀lú àwọn kọ́kọ́rọ́ tirẹ̀. Àwọn tó tú sílẹ̀ ni Ìsanwó rẹ̀. Èyí ni yíyọ ìkọ̀kọ̀ kúrò nípasẹ̀ àdánwò.
3. **Ṣíṣe àkọsílẹ̀ ní agbègbè.** Láti ná Ẹyọ-owó kan, Àpò Owó náà tún máa ń tọ́jú witness, proof pé Ẹyọ-owó náà wà nínú igi commitment. Mímú kí witnesses wà ní àkókò jẹ́ ara iṣẹ́ ṣíṣiṣẹ́pọ̀.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Igi Merkle kan: Ìṣípò Owó mẹ́jọ ni a hash lọ́kọ̀ọ̀kan, lẹ́yìn náà ní méjìméjì, títí dé hash gbòǹgbò kan ṣoṣo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Ó ṣì gba àkókò láti ṣe àwọn Búlọ́ọ̀kù oníṣọ̀kan, pàápàá jù lọ nígbà tí àwọn Búlọ́ọ̀kù bá ní ọ̀pọ̀ Ìṣípò Owó. Ọ̀nà kọ̀ọ̀kan tó wà ní ìsàlẹ̀ yìí jẹ́ ọ̀nà ọ̀tọ̀ọ̀tọ̀ láti dín àkókò ìdúró náà kù. Wo [Nódù Lightwallet](/zcash-tech/lightwallet-nodes) fún ẹ̀gbẹ́ olupin.

## Àwọn ọ̀nà ní ṣókí

| Ọ̀nà | Èrò pàtàkì | Ibi tí ó ti farahàn | Ipò |
|---|---|---|---|
| Ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlànà àti lílo owó kí ìmúṣiṣẹpọ̀ tó parí | Ṣàyẹ̀wò àwọn àárín tó ṣeé ṣe jù lọ kí Ẹyọ-owó tí a lè ná wà nínú wọn kọ́kọ́ | Zcash Android SDK (ẹ̀yà tí kò tíì dúró ṣinṣin), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync ti tẹ̀ jáde; ẹ̀yà SDK ṣì wà lábẹ́ ìdàgbàsókè nínú README rẹ̀ |
| Slipstream | Gbigba àwọn Búlọ́ọ̀kù ní ìfiwéra, igi commitment tí kò ní gbogbo ẹ̀ka, àti pípa dátà mọ́ lẹ́yìn kíkọ rẹ̀ | Znewco, ilé-iṣẹ́ tó wà lẹ́yìn Zodl (AGPL-3.0), ló tẹ̀ jáde | Ti tẹ̀ jáde; àwọn ìdánwò ìwọ̀n iṣẹ́ jẹ́ ìròyìn tí àwọn olùgbékalẹ̀ fúnra wọn ṣe |
| Warp Sync | Ìtúnbẹ̀rẹ̀ ìṣíṣírò ìkọ̀kọ̀ fún ìdánwò, àwọn àtúnṣe witness tó rọrùn sí i, àti àlẹ̀mọ́ spam ní ẹ̀gbẹ́ olupin | Ywallet, àti Zkool (…Warp Sync 2…) | Ywallet kò sí ní ìtọ́jú mọ́; àwọn ìsọ pé òun dára láti ọ̀dọ̀ Zkool fúnra rẹ̀ ni |
| Blaze Sync | Ṣàyẹ̀wò sẹ́yìn láti Búlọ́ọ̀kù tuntun jù lọ, kí o sì ṣiṣẹ́ àwọn ìpele ìmúṣiṣẹpọ̀ ní ìfiwéra | Zecwallet | Ti ìgbàanì: ẹni tó ń bójú tó ó fà sẹ́yìn ní 2022 |
| DAGSync | Tẹ̀lé chain àwọn ìnáwó láti àwọn Ẹyọ-owó tí a mọ̀ sí àwọn Ẹyọ-owó tí a kò tíì ná lọ́wọ́ lọ́wọ́lọ́wọ́ | Àbá láti ọ̀dọ̀ Jack Grigg (str4d), July 2022 | Àbá; kò tíì fìdí múlẹ̀ pé a gbé e jáde |
| Gbigba dátà láìfihàn | Gba dátà tìrẹ nìkan, nígbà tí o ń fi ohun tí o béèrè pamọ́ | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Ìwádìí |

## Náwó ṣáájú ṣíṣiṣẹ́pọ̀ àti ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà

Náwó ṣáájú ṣíṣiṣẹ́pọ̀ jẹ́ kí o ná owó láìpẹ́ lẹ́yìn ṣíṣí Àpò Owó náà, láì dúró de ṣíṣiṣẹ́pọ̀ kíkún. Ó ń ṣiṣẹ́ nípa ṣíṣàyẹ̀wò àwọn Búlọ́ọ̀kù ní ọ̀nà tí kì í tẹ̀lé ìlà. Dípò kí ó ṣe chain láti àtijọ́ sí tuntun, Àpò Owó náà máa ń ṣàyẹ̀wò ọ̀pọ̀ àgbègbè, ó sábà máa ń wá àwọn Ìṣípò Owó tuntun nígbà tí àwọn Búlọ́ọ̀kù àgbà ṣì ń gba wọlé. Tí ó bá rí Ẹyọ-owó tuntun tí a kò tíì ná, Ẹyọ-owó náà á ṣeé ná lẹ́sẹ̀kẹsẹ̀. Ó ná ìrántí àti agbára ìṣirò díẹ̀ sí i.

README Zcash Android SDK ṣe àkọsílẹ̀ algorithm kan tó ń jẹ́ “Spend-before-Sync” lára àwọn ẹ̀yà tí kò dúró ṣinṣin, ó sọ pé olùṣiṣẹ́ àwọn Búlọ́ọ̀kù oníṣọ̀kan rẹ̀ ń ṣe àwọn Búlọ́ọ̀kù láti olupin lightwalletd ní ọ̀nà tí kì í tẹ̀lé ìlà, ó sì sọ pé ẹ̀yà náà ṣì wà lábẹ́ ìdàgbàsókè. README kan náà ní ìkéde pé ìtìlẹ́yìn ti dópin, ó sì sọ pé ẹ̀dà 4.0.0 ni ìtújáde ìkẹyìn SDK náà, nítorí náà ṣàyẹ̀wò SDK tí Àpò Owó rẹ ń lò.

Zingo’s [Pepper Sync](/zcash-tech/pepper-sync) jẹ́ ìmúṣẹ́ èrò náà tí a ti tẹ̀ jáde. Crate rẹ̀ máa ń fún àwọn àgbègbè Búlọ́ọ̀kù ní ipò àkọ́kọ́, ó sì máa ń ṣàyẹ̀wò èyí tó ga jù lọ kọ́kọ́; a sì lè dá a dúró, kí a sì tún bẹ̀rẹ̀.

## Slipstream

Slipstream jẹ́ ẹ́ńjìnnì ṣíṣiṣẹ́pọ̀ orísun-ṣíṣí fún àwọn Àpò Owó fúyẹ́ Zcash, tí a kọ ní Rust, tí Znewco, Inc. (Zcash Open Development Lab) sì ń bójú tó lábẹ́ ètò zodl-inc lórí GitHub. Ó fi ìmọ̀-ẹ̀rọ ìkọ̀kọ̀ àti ọgbọ́n Àpò Owó sílẹ̀ fún àwọn crate librustzcash tí a kò yí padà, ó sì ń bójú tó ìṣètò iṣẹ́ náà: gbigba Búlọ́ọ̀kù lọ́pọ̀lọpọ̀ ní àkókò kan náà, igi commitment tó fọ́n káàkiri, fífi ìkọ̀wé dátà sílẹ̀ lẹ́yìn, títẹ̀lé orí chain àti ìlànà ìrìnnà Tor. README rẹ̀ sọ pé ó ń ṣe àkójọpọ̀ dátà Àpò Owó kan náà bí ọ̀nà ìtọ́kasí.

README náà ní àbájáde ìdánwò iyára láti ọ̀dọ̀ Àpò Owó kan lórí ẹ̀rọ mẹ́rin. Lórí MacBook Pro pẹ̀lú ẹ̀rọ ìṣiṣẹ́ M4, ó sọ pé ṣíṣiṣẹ́pọ̀ gba nǹkan bíi ìṣẹ́jú-àáyá 20, ní ìfiwéra pẹ̀lú ìṣẹ́jú 22 àti ìṣẹ́jú-àáyá 30 fún SDK ìtọ́kasí; lórí iPad 2016, ó gba ìṣẹ́jú-àáyá 43 ní ìfiwéra pẹ̀lú wákàtí 1 àti ìṣẹ́jú 4. Àwọn ìwọ̀n wọ̀nyí jẹ́ ti iṣẹ́ náà fúnra rẹ̀, kì í ṣe ìdánwò òmìnira, wọ́n sì sinmi lórí Àpò Owó àti ẹ̀rọ tí a lò. Ìwé-àṣẹ iṣẹ́ náà ni AGPL-3.0-only, ó sì ní àwọn ìwé-àṣẹ ìṣòwò tó wà.

Ní ọ̀tọ̀, ìwé ìròyìn ZecHub kan láti June 25, 2026 ròyìn pé ṣíṣiṣẹ́pọ̀ Zodl 3.6.0 ń bẹ̀rẹ̀ fún àwọn Àpò Owó tuntun láti ibi tí chain wà lọ́wọ́lọ́wọ́, ó sì fo ìṣàyẹ̀wò tí kò pọndandan kọjá.

## Warp Sync

Warp jẹ́ ẹ́ńjìnnì ṣíṣiṣẹ́pọ̀ láti ọwọ́ Hanh, Olùdàgbàsókè Sọ́fítíwè Ywallet, tí a kéde gẹ́gẹ́ bí ìwọlé àkọ́kọ́ ní Zcash Community Forum ní September 6, 2024, láti rọ́pò ẹ́ńjìnnì inú Ywallet. Gẹ́gẹ́ bí àwọn ìfìwéránṣẹ́ wọ̀nyẹn ti sọ, ó tún ṣe yíyọ ìkọ̀kọ̀ kúrò nípasẹ̀ àdánwò, ó dá fífi àti hash àwọn commitment Ẹyọ-owó spam dúró, èyí tí a máa ń ṣe kìkì láti ṣe àtúnṣe witnesses, ó sì ń lo àlẹ̀ spam ní ẹ̀gbẹ́ olupin tó ń sọ àwọn Ìṣípò Owó tó ní ìjáde tó ju 32 lọ nù. Ó tún pín àwọn àgbègbè Búlọ́ọ̀kù tó wúwo sí àwọn apá kéékèèké.

Nínú ìdánwò onkọ̀wé fúnra rẹ̀, ó ṣíṣiṣẹ́pọ̀ Àpò Owó kan láti ìgbà ìmúṣẹ́ Sapling ní nǹkan bí ìṣẹ́jú 5 lórí Mac Air M1 pẹ̀lú olupin agbègbè, ní ìfiwéra pẹ̀lú wákàtí 1 àti ìṣẹ́jú 26 láìsí àlẹ̀ spam náà. Olùlò kan lórí forum ròyìn nǹkan bí ìṣẹ́jú 8 lórí Intel i7 pẹ̀lú olupin latọna jijin. Àlẹ̀ náà tún sọ Ìṣípò Owó 7 nù lọ́nà àṣìṣe nínú ìdánwò yẹn, èyí tó fi ìpàṣípààrọ̀ tó wà nínú lílo àlẹ̀ hàn. Àwọn nọ́ńbà wọ̀nyí jẹ́ ti Olùdàgbàsókè Sọ́fítíwè àti olùlò kan, kì í ṣe ìdánwò òmìnira. Wo [okùn ìjíròrò forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) àti [Warp Sync](https://ywallet.app/warp/).

> Ywallet kò ní olùtọ́jú mọ́, a kò sì ní ṣe àtúnṣe rẹ̀ fún Ironwood, nítorí náà kì í ṣe Àpò Owó láti fi sori ẹ̀rọ lónìí. Ẹ̀yà tó tẹ̀lé e ni Zkool, tó ṣàpèjúwe ara rẹ̀ gẹ́gẹ́ bí ẹ̀yà tó tẹ̀lé Ywallet, tó sì sọ pé ó ń ṣíṣiṣẹ́pọ̀ pẹ̀lú “Warp Sync 2”. Ẹ̀tọ́ iyára yẹn jẹ́ ti àwọn olùgbékalẹ̀ rẹ̀ fúnra wọn.

## Blaze Sync

Ẹgbẹ́ Zecwallet ló ṣe Blaze Sync, èyí tó ń ṣàyẹ̀wò blockchain sẹ́yìn, bẹ̀rẹ̀ láti Búlọ́ọ̀kù tuntun jù lọ. Èyí jẹ́ kí Àpò Owó náà rí àwọn Ẹyọ-owó tí a ti ná kí ó tó rí àwọn tí a gbà, kí ó sì mú àwọn Ẹyọ-owó tí a kò tíì ná wà lárọ̀ọ́wọ́tó láì dúró de ṣíṣiṣẹ́pọ̀ kíkún. Ó tún ya àwọn ìpele ṣíṣiṣẹ́pọ̀ sọ́tọ̀ (gbígba àwọn Búlọ́ọ̀kù, yíyọ ìkọ̀kọ̀ kúrò nípasẹ̀ àdánwò àti ṣíṣe àtúnṣe witnesses), ó sì ṣiṣẹ́ wọn ní àkókò kan náà; èyí ná ìrántí àti CPU sí i fún iyára. Èyí jẹ́ ti ìtàn àtijọ́: ní May 2022, olùtọ́jú Zecwallet kéde pé òun ń dẹ́kun iṣẹ́ náà, ó sì sọ pé a óò dá Àpò Owó náà dúró láàárín oṣù mẹ́fà tó tẹ̀ lé e bí ẹgbẹ́ tuntun kò bá wà ([okùn ìjíròrò forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Ẹ̀dà àwùjọ kan jáde lábẹ́ ètò zingolabs ní June 2022.

## DAGSync

DAGSync jẹ́ algorithm ṣíṣiṣẹ́pọ̀ Àpò Owó tí Jack Grigg (str4d) dábàá ní July 20, 2022. Àwọn Ìṣípò Owó inú Àpò Owó kan máa ń di directed acyclic graph (DAG): owó ń ṣàn láti àwọn Ìṣípò Owó ìpilẹ̀ṣẹ̀ kọjá àwọn ìnáwó dé àwọn Ẹyọ-owó tí a kò tíì ná. Dípò ṣíṣàyẹ̀wò chain ní ọ̀nà títẹ̀lé ìlà, DAGSync máa ń tẹ̀lé chain àwọn ìnáwó láti àwọn Ẹyọ-owó tí a mọ̀ sí àwọn Ẹyọ-owó tí a kò tíì ná lọ́wọ́lọ́wọ́ Àpò Owó náà, nípa lílo yíyọ ìkọ̀kọ̀ kúrò tí a dojú kọ ohun pàtó. Ète rẹ̀ ni láti fi ìwọ̀n ìsàlẹ̀ ìwọ̀ntúnwọ̀nsì tó ṣeé ná hàn ṣáájú, kí ó sì parí ìwọ̀ntúnwọ̀nsì kíkún lẹ́yìn náà. Nígbà tí a tẹ ọ̀rọ̀ náà jáde, ìfìwéránṣẹ́ náà sọ pé ẹgbẹ́ pàtàkì ECC ń ṣiṣẹ́ lórí mímú un ṣẹ nínú àwọn crate Zcash Rust. Ìfìwéránṣẹ́ náà kò sọ bóyá a ti gbé e jáde, ojúewé yìí kò sì lè fìdí rẹ̀ múlẹ̀. Wo [ìfìwéránṣẹ́ ìpilẹ̀ṣẹ̀](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Directed acyclic graph kan pẹ̀lú nódù márùn-ún, a sí e, níbi tí ọfà ti ń tọ́ síwájú nìkan, tí wọn kò sì padà sí nódù kan" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Ṣé àwọn Búlọ́ọ̀kù àáyá 25 ń mú ṣíṣiṣẹ́pọ̀ lọ́ra?

NU7 dín àkókò àfojúsùn Búlọ́ọ̀kù kù láti 75 sí 25 àáyá, nítorí náà Àpò Owó rí Búlọ́ọ̀kù tó pọ̀ ní ìlọ́po mẹ́ta. Ìdánwò àwùjọ kan tí a tẹ̀ jáde fún àbá àáyá 25 wọ̀n àkókò ìṣàyẹ̀wò nínú Swift SDK Zodl (v0.18.1-beta) lórí ẹ̀rọ àfarawé iPhone 17, ní lílo lightwalletd àfarawé kan pẹ̀lú àwọn Ìṣípò Owó mainnet gidi. Pẹ̀lú iye ìṣe Orchard kan náà, mímú iye Búlọ́ọ̀kù di ìlọ́po mẹ́ta fi nǹkan bí millisecond 18 (nǹkan bí 2%) kún àkókò ìṣàyẹ̀wò, onkọ̀wé náà sì parí pé iye ìṣe ló ń pinnu iye iṣẹ́ ìṣàyẹ̀wò, kì í ṣe iye Búlọ́ọ̀kù. Onkọ̀wé náà kọ àbá náà pọ̀, ó dán an wò lórí ẹ̀rọ àfarawé dípò ẹ̀rọ gidi, kò sì wọ́n àkókò gbígbàsílẹ̀, nítorí náà ka àbájáde yìí sí èyí tó ní ààlà ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Kọjá ṣíṣàyẹ̀wò tó yára sí i

Ṣíṣàyẹ̀wò tó yára sí i ṣì túmọ̀ sí pé Àpò Owó ń fọwọ́ kan ọ̀pọ̀ dátà. Àwọn ìlà iṣẹ́ méjì ń gbìyànjú láti yẹra fún èyí.

- **Gbigba dátà ní ọ̀nà àìfihàn.** Zcash Foundation ti ṣe ìwádìí lórí [Gbigba Ìfiránṣẹ́ ní Ọ̀nà Àìfihàn (OMR)](https://zfnd.org/oblivious-message-retrieval/) láti wò bóyá ó lè yanjú àwọn ìṣòro iṣẹ́ tuntun tó ń kan àwọn olùlò Àpò Owó. [Gbigba dátà ìkọ̀kọ̀](/zcash-tech/private-information-retrieval) jẹ́ kí Àpò Owó gba ohun kan láì jẹ́ kí olupin mọ̀ èyí tí ó jẹ́.
- **Gbigbe àwọn àlàyé Ìsanwó kúrò lórí chain.** [Project Tachyon](/zcash-tech/project-tachyon) jẹ́ àbá láti dá lílo blockchain fún fífi àwọn àṣírí Ìsanwó ránṣẹ́ dúró, kí àwọn Àpò Owó má bàa nílò yíyọ ìkọ̀kọ̀ kúrò nípasẹ̀ àdánwò rárá. Kò tíì bẹ̀rẹ̀ iṣẹ́.

Ìfìwéránṣẹ́ Zcash Security lórí [fífi ìfiránṣẹ́ ìkọ̀kọ̀ ṣeé gbòòrò](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) ṣàlàyé ìṣòro kan náà. Àwọn Àpò Owó kan tún máa ń gba gbogbo dátà Ọ̀rọ̀ Ìfiránṣẹ́ àfi èyí tó jẹ́ ti Àdírẹ́sì kan, èyí tó ń mú Àṣírí sunwọ̀n sí i, ṣùgbọ́n ó ń ná àwọn ohun èlò àfikún.

## Àwọn àṣìṣe tó wọ́pọ̀

- **Ríro pé olupin mọ ìwọ̀ntúnwọ̀nsì rẹ.** Olupin náà kàn ń fi àwọn Búlọ́ọ̀kù oníṣọ̀kan ránṣẹ́. Àpò Owó rẹ ló ń tú wọn sílẹ̀, tó sì ń túmọ̀ wọn ní agbègbè pẹ̀lú àwọn kọ́kọ́rọ́ tìrẹ.
- **Dídá ṣíṣiṣẹ́pọ̀ dúró kíákíá jù.** Àwọn ọ̀nà kan máa ń mú kí àwọn owó tuntun tó ṣeé ná wà lárọ̀ọ́wọ́tó kí ṣíṣiṣẹ́pọ̀ tó parí, ṣùgbọ́n ìtàn àtijọ́ àti àwọn Ẹyọ-owó ṣì lè má tíì pé.
- **Fi ṣíṣiṣẹ́pọ̀ Zcash wé ṣíṣiṣẹ́pọ̀ lórí chain Gbangba.** Ọ̀nà tó lọ́ra lè jẹ́ iye tí a san láti pa Àṣírí mọ́. Àpò Owó náà ń ṣe iṣẹ́ tí olupin ẹyọ-owó gbogbogbòò yóò ṣe nípa kíkà àkáǹtì rẹ ní gbangba.

## Àwọn ìbéèrè tó wọ́pọ̀

<FaqItem q="Why does my wallet take so long to sync?">

Àpò Owó náà ní láti gbìyànjú láti tú àwọn ìjáde tí a dáàbò bò sílẹ̀ fúnra rẹ̀, ìsapá náà sì ń tẹ̀lé ìwọ̀n chain, kì í ṣe iye Ìsanwó tí o gbà. Àpò Owó tí o ti pa mọ́ fún ìgbà díẹ̀ ní púpọ̀ sí i láti bá àkókò mu.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Rárá. Olupin náà ń fi àwọn Búlọ́ọ̀kù oníṣọ̀kan ránṣẹ́, kò sì rí àwọn ìjáde tó tú sílẹ̀ fún ọ. Ohun tí olupin Àpò Owó Fúyẹ́ ṣì lè ṣàkíyèsí wà lójúewé [Nódù Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Nínú àwọn Àpò Owó tó ń ṣàyẹ̀wò ní ọ̀nà tí kì í tẹ̀lé ìlà, bẹ́ẹ̀ ni, fún àwọn Ẹyọ-owó tí Àpò Owó ti rí tẹ́lẹ̀. Ìtàn àtijọ́ lè ṣì ń rù wá.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Ọ̀pọ̀ ẹgbẹ́ ló ń ṣiṣẹ́ lórí rẹ̀, àwọn kan sì ń tẹ àwọn àbájáde ìdánwò iyára jáde, ṣùgbọ́n àwọn nọ́ńbà wọ̀nyẹn jẹ́ ti àwọn iṣẹ́ náà fúnra wọn. Àwọn ọ̀nà tó yẹra fún ṣíṣàyẹ̀wò pátápátá, bí gbigba dátà ní ọ̀nà àìfihàn àti Tachyon, jẹ́ ìwádìí tàbí àbá, wọn kò sì tíì bẹ̀rẹ̀ iṣẹ́.

</FaqItem>

## Àwọn ojúewé tó jọmọ́

- [Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn ohun èlò lightwalletd tí àwọn Àpò Owó fúyẹ́ gbára lé
- [Àwọn Kọ́kọ́rọ́ Ìwò](/zcash-tech/viewing-keys) - àwọn kọ́kọ́rọ́ tí Àpò Owó ń lò láti dá àwọn Ẹyọ-owó tirẹ̀ mọ̀, àti láti tú wọn sílẹ̀
- [Pepper Sync](/zcash-tech/pepper-sync) - ẹ́ńjìnnì ṣíṣiṣẹ́pọ̀ Zingo, pẹ̀lú ṣíṣàyẹ̀wò tí kì í tẹ̀lé ìlà
- [Gbigba Dátà Ìkọ̀kọ̀](/zcash-tech/private-information-retrieval) - gbigba dátà láì fi ohun tí o béèrè hàn
- [Project Tachyon](/zcash-tech/project-tachyon) - àbá láti mú yíyọ ìkọ̀kọ̀ kúrò nípasẹ̀ àdánwò kúrò
- [Gíga Ìbẹ̀rẹ̀ Àpò Owó](/using-zcash/wallet-birthday-height) - Búlọ́ọ̀kù tí Àpò Owó ti ń bẹ̀rẹ̀ ṣíṣàyẹ̀wò láti ìgbà tí o bá tún un ṣe
- [FROST](/zcash-tech/frost) - àṣẹ ìfọwọ́sí tí a pín fún àwọn ZEC tí a dáàbò bò

## Àwọn ohun èlò

- [Slipstream lórí GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Àwọn Àpò Owó Zcash tó mọ graph](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Gbigba Ìfiránṣẹ́ ní Ọ̀nà Àìfihàn](https://zfnd.org/oblivious-message-retrieval/)
- [Owó ìkọ̀kọ̀ tó ṣeé gbòòrò nílò ìfiránṣẹ́ ìkọ̀kọ̀ tó ṣeé gbòòrò](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
