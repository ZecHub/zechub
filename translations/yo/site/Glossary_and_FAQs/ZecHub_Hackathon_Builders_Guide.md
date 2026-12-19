# ZecHub Ìtọ́sọ́nà fún àwọn tó ń kọ́ ní Hákátọ́nì (hackathon)

Ìwé ìtọ́sọ́nà kúkúrú fún kíkọ́ ohun kan tí àwọn ènìyàn yóò lò. A kọ ọ́ fún àwọn tó ń kọ́ ohun àkọ́kọ́ wọn tí wọ́n ń kópa nínú Hákátọ́nì ZecHub tàbí Zcash, àwọn Olùdàgbàsókè Sọ́fítíwè láti inú àwọn àyíká mìíràn tí wọ́n ṣẹ̀ṣẹ̀ ń kọ́ nípa Zcash, àti ẹnikẹ́ni tó fẹ́ sọ iṣẹ́ akanṣe Hákátọ́nì di ohun tó máa wà pẹ́.

## Kí o tó bẹ̀rẹ̀ sí í kọ́

### Bẹ̀rẹ̀ pẹ̀lú ìdí

Kí o tó ṣí ẹ̀rọ àtúnṣe kóòdù rẹ, mọ ìṣòro tí o ń yanjú àti ìdí tí ẹnikẹ́ni fi yẹ kó bìkítà nípa rẹ̀. Ọ̀nà ìdánwò tó dára rọrùn: tí ohun tí o ń kọ́ kò bá sí, ṣé ẹnikẹ́ni yóò ṣàárò rẹ̀? Kọ ohun tí ìwọ fúnra rẹ yóò lò. Àṣírí (privacy) ni ìdí tí Zcash fi wà, nítorí náà, lóye ìdí tí Àṣírí fi ṣe pàtàkì sí àwọn ènìyàn tí o ń kọ́ fún, kí èyí sì darí gbogbo iṣẹ́ akanṣe náà.

### Kọ́ nípa stack náà kọ́kọ́

Ìyàlẹ́nu tí ó wọ́pọ̀ jù lọ fún àwọn tó ń kọ́ láti inú àwọn chain mìíràn ni pé ó gba àkókò láti kọ́ nípa àwọn amáyédẹrùn Zcash, kì í ṣe nípa kóòdù. Fún ara rẹ ní àkókò láti lóye bí àwọn apá náà ṣe so pọ̀ kí o tó ṣe àwòrán ètò rẹ. Bẹ̀rẹ̀ pẹ̀lú stack àkọ́kọ́, èyí tí wọ́n sábà máa ń pè ní Z sí agbára kẹta: zebrad, sáfà kékeré kan, àti Àpò Owó (wallet). Lẹ́yìn náà, mọ àwọn Àwọn Irinṣẹ́ Olùdàgbàsókè Sọ́fítíwè dáadáa:

1. Ka ojú-ìwé àwọn Olùdàgbàsókè Sọ́fítíwè lórí wiki ní [zechub.wiki/developers](https://zechub.wiki/developers), ó ni a ṣe é gẹ́gẹ́ bí ibi àkọ́kọ́ tí a dámọ̀ràn
2. Ṣàyẹ̀wò zingolib àti zingo-cli, àwọn ìpè inú rẹ̀ sì bo ọ̀pọ̀lọpọ̀ ohun tí iṣẹ́ akanṣe nílò káàkiri àwọn ẹ̀ka
3. Wo librustzcash àti Àpò Owó ìtọ́kasí ZODL fún àwọn ohun ìkọ́lé ìpele kékeré
4. Fún iṣẹ́ akanṣe FROST, lo Zcash Foundation's frostd àti frost-core láti crates.io, kí o sì lo AI láti ràn ọ́ lọ́wọ́ pẹ̀lú àwọn ìtumọ̀, bí ó tilẹ̀ jẹ́ pé lílo FROST lọ́nà ààbò ṣì nílò ìsapá àti àkókò gidi

### Lóye ohun tí mainnet túmọ̀ sí

Àwọn ẹ̀ka díẹ̀ nílò kí ètò rẹ bá mainnet Zcash lò pọ̀. Ní ti gidi, èyí túmọ̀ sí pé iṣẹ́ akanṣe rẹ, tàbí ẹnì kan tó ń lò ó, títí kan aṣojú AI, ń fi owó gidi ránṣẹ́ sí mainnet tàbí ń gba a níbẹ̀, tàbí pé ó ń kọ́ àti mú àwọn irinṣẹ́ tó mú kí èyí ṣeé ṣe sunwọ̀n sí i. Tí ètò rẹ bá ń ṣe Ìṣípò Owó (transaction), o gbọ́dọ̀ fi wọ́n hàn lórí mainnet nínú ìfìdíwọ̀lé iṣẹ́ rẹ.

Kọ́ lórí testnet nígbà tí o bá ń ṣe àgbékalẹ̀ rẹ. Iṣẹ́ lórí mainnet ná ZEC gidi, iye owó náà yóò sì máa ga sí i bí àkókò ti ń lọ, nítorí náà testnet ni ibi tí a dámọ̀ràn fún ṣíṣe àtúnṣe léraléra. Yí padà sí mainnet fún proof ìkẹyìn. Fi ohun kan sọ́kàn nígbà tí o bá ń ṣe àwòrán bí ètò rẹ yóò ṣe ṣiṣẹ́: nígbà tí owó bá dé sí Àdírẹ́sì Kírípítò tí a dáàbò bò (shielded address), Àpò Owó rẹ gbọ́dọ̀ ṣàyẹ̀wò kí ó sì rí i kí a tó lè ná a, ìṣàyẹ̀wò náà sì máa gba àkókò díẹ̀. Fi ìdúró kúkúrú yẹn sínú ètò rẹ dípò kí o rò pé owó tó dé ti ṣetán fún lílò lẹ́sẹ̀kẹsẹ̀.

## Nígbà tí o bá ń kọ́

### Jẹ́ kí ó rọrùn

Èrò rírọrùn tí a ṣe dáadáa ti borí èrò dídíjú lọ́pọ̀ ìgbà. Àwọn adájọ́ ti rí ìmọ̀ràn ìpìlẹ̀ kan borí iṣẹ́ akanṣe kan tó ní ìfẹ́-ọkàn ìmọ̀-ẹ̀rọ tó pọ̀ jù nínú ìṣẹ̀lẹ̀ kan náà, nítorí ó yanjú ìṣòro gidi, ó sì rọrùn láti lóye. Gba iṣẹ́ díẹ̀ ju bí o ṣe rò pé o lè parí lọ. Àwọn àṣìṣe tó ń ná àwọn tó ń kọ́ ẹ̀bùn ni àìfiyèsí sí kúlẹ̀kúlẹ̀, fífi iṣẹ́ tó pọ̀ jù sínú ètò, àti fífi ìwádìí sílẹ̀. Jẹ́ kí iṣẹ́ akanṣe rẹ rọrùn láti lóye àti láti ṣiṣẹ́, láti inú èrò pàtàkì títí dé àṣẹ àkọ́kọ́.

### Yan ẹ̀ka tí kò kún fún olùdíje

Tí o bá fẹ́ díje tí kò kún fún olùdíje, àwọn ẹ̀ka tó le jù sábà ní àwọn tó ń kópa díẹ̀ nítorí pé kò pọ̀ ní àwọn tó ń gbìyànjú wọn. Ẹ̀ka Accounting jẹ́ àṣàyàn tó dára fún àwọn olùbẹ̀rẹ̀ tí wọ́n fẹ́ yẹra fún iṣẹ́ Ìṣípò Owó on-chain. FROST lágbára, a kò sì lò ó tó, ó sì lè jẹ́ ìpìlẹ̀ tó dára fún iṣẹ́ akanṣe kan. Àwùjọ kò sọ ohun tí o gbọ́dọ̀ kọ́, nítorí náà, lílo irinṣẹ́ tó lágbára tí àyíká ti ní tẹ́lẹ̀ dípò kí o bẹ̀rẹ̀ láti òfo jẹ́ ìgbésẹ̀ ọlọ́gbọ́n.

### Ṣẹ́gun àkókò àkọ́kọ́ ti ìṣẹ́jú-àáyá 30

Àwọn olùṣàyẹ̀wò máa ń ní èrò tó lágbára ní kíákíá, nítorí náà, ìfihàn, kókó ọ̀rọ̀ àti àwòrán ní ipa pàtàkì, pẹ̀lú bí ojútùú rẹ ṣe jẹ́ tuntun. Àkọsílẹ̀ àti ìfihàn tó ṣe kedere kì í ṣe ohun tí a ń fi sílẹ̀ fún ìkẹyìn. Sísọ èrò rẹ nígbà míì ṣe pàtàkì ju èrò náà fúnra rẹ lọ, nítorí tí kò bá sí ẹni tó lóye ohun tí o kọ́, kò lè ṣe àṣeyọrí. Ìdájọ́ sábà máa ń wọn ìjìnlẹ̀ ìmọ̀-ẹ̀rọ, ìrírí olùlò, ìpilẹ̀ṣẹ̀ àti ìwúlò rẹ̀ ní ti gidi dọ́gba, àkọsílẹ̀ tó dára sì ń mú gbogbo wọn lágbára sí i.

## Lẹ́yìn Hákátọ́nì

Gígun ìpele kì í ṣe òpin ọ̀nà. Ó ń mú àkójọpọ̀ iṣẹ́ àti orúkọ rere rẹ pọ̀ sí i, ó ń ṣí àwọn àǹfààní sílẹ̀ nínú àwùjọ, ó sì lè yọrí sí owó ìnáwó nípasẹ̀ àwọn àbá iṣẹ́.

1. Tẹ̀síwájú pẹ̀lú iṣẹ́ akanṣe tó lágbára gẹ́gẹ́ bí àbá iṣẹ́ sí ZecHub DAO tàbí Zcash Community Grants, pẹ̀lú ètò ọ̀nà, àwọn ibi-àfojúsùn àti àlàyé ìdí tí ìnáwó fi yẹ
2. Máa ṣiṣẹ́ takuntakun nínú àwùjọ lórí forum, Discord àti X
3. Darapọ̀ mọ́ àwọn ìpàdé Arborist R and D, fi àwọn èrò ránṣẹ́, kí o sì béèrè fún ìdáhùn
4. Máa kọ́ síwájú bó tilẹ̀ jẹ́ pé o kò ṣẹ́gun, kí o sì máa ṣọ́ra fún Hákátọ́nì tó kàn

## Àwọn ojú-ìwé tó jọmọ́

- [Àwọn Ohun Èlò fún Àwọn Olùdàgbàsókè Sọ́fítíwè](/developers) - ibi àkọ́kọ́ fún àwọn tó ń kọ́ Zcash
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node) - nódù tó wà ní ìpìlẹ̀ stack náà
- [FROST](/zcash-tech/frost) - àwọn àmì-ìfọwọ́sí ààlà fún àwọn iṣẹ́ akanṣe tó ní ìpele gíga


<small>A ṣe ìtọ́sọ́nà yìí láti inú àwọn ìmọ̀ tí àwọn olùkópa pàtàkì ZecHub squirrel, Dismad àti Tron pín.</small>

<small>A ṣe ìtọ́sọ́nà yìí láti inú àwọn ìmọ̀ tí àwọn olùkópa pàtàkì ZecHub squirrel, Dismad àti Tron pín.</small>
