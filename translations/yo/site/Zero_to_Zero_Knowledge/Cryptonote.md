# Zero to Zero Knowledge: Ìlànà CryptoNote

**Ẹ̀ka:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote jẹ́ ìlànà fún owó oní-nọ́ńbà aládàáni. Ó ń fi ẹni tó fi Ìsanwó ránṣẹ́, ẹni tó gbà á àti, nínú àwọn ẹ̀dà tó wá lẹ́yìn, iye tí a fi ránṣẹ́ pamọ́. Ó jẹ́ ìpìlẹ̀ ìṣẹ̀dá Monero àti ọ̀pọ̀ owó oní-nọ́ńbà Àṣírí mìíràn, ó sì lo ọ̀nà tó yàtọ̀ sí ti Zcash láti dá Àṣírí bò. Ojú-ewé yìí ṣe àlàyé àwọn èrò pàtàkì rẹ̀ àti bí wọ́n ṣe yàtọ̀ síra.

## Ìpilẹ̀ṣẹ̀

A tẹ ìwé àlàyé CryptoNote jáde ní 2013 lábẹ́ orúkọ àpèjúwe “Nicolas van Saberhagen”. Bytecoin ni owó oní-nọ́ńbà àkọ́kọ́ tí a dá sílẹ̀ lórí ìlànà yìí. Monero (XMR) ni iṣẹ́ àgbékalẹ̀ tó lókìkí jù lọ tí a kọ́ lé e lórí; Aeon àti àwọn mìíràn náà ti lò ó.

## Ohun tí CryptoNote ń pèsè

| Ẹ̀yà ara | Ohun tí ó ń ṣe |
|---|---|
| Àwọn Ìṣípò Owó tí kò ṣeé tọpasẹ̀, tí kò ṣeé so pọ̀ | Àwọn àmì-ìfọwọ́sí orùka ń fi ẹni tó fi ránṣẹ́ pamọ́; àwọn Àdírẹ́sì Kírípítò ìkọ̀kọ̀ ìgbà-kan ṣoṣo ń fi ẹni tó gbà á pamọ́ |
| proof of work tó dọ́gba fún gbogbo ènìyàn | Algorithm mining tó nílò ìrántí púpọ̀, tí a ṣe láti mú kí àwọn CPU àti GPU lè bá ASIC díje |
| Ìtújáde tó ń yí padà | Ẹ̀san Búlọ́ọ̀kù ń dín kù díẹ̀díẹ̀ dípò kí ó máa halving lójijì ní àwọn ìpele |

## Fífi ẹni tó fi ránṣẹ́ pamọ́: Àwọn àmì-ìfọwọ́sí orùka

Àmì-ìfọwọ́sí orùka kan fi hàn pé ọ̀kan lára àwọn kọ́kọ́rọ́ inú àwùjọ kan ni ó fọwọ́ sí Ìṣípò Owó, láìsọ èwo. Nígbà tí o bá ná owó, a da àbájáde gidi rẹ pọ̀ mọ́ ọ̀pọ̀ àbájáde èké tí a mú láti inú blockchain. Ẹni tó ń ṣàkíyèsí rí gbogbo orùka náà, ṣùgbọ́n kò lè mọ èwo ni ọmọ ẹgbẹ́ gidi.

Àlàyé méjì ṣe pàtàkì:

- **Àwòrán kọ́kọ́rọ́.** Àbájáde kọ̀ọ̀kan tí a ná jáde ń mú àwòrán kọ́kọ́rọ́ aláìlẹ́gbẹ́ wá. Nẹ́tíwọ́ọ̀kì kọ àwòrán kọ́kọ́rọ́ tí a tún lò, èyí tí ó ń dènà lílo owó lẹ́ẹ̀mejì láìdámọ̀ ẹni tó ná a.
- **Ìwọ̀n orùka.** Iye àwọn àbájáde èké jẹ́ ohun tí ìlànà ń pinnu. Orùka tó tóbi sí i ń mú kí iye àwọn ẹni tó ṣeé ṣe kí wọ́n fi ránṣẹ́ pọ̀ sí i, ṣùgbọ́n ó ń mú kí Ìṣípò Owó kọ̀ọ̀kan tóbi sí i. Monero ń lo orùka aláìyípadà tó ní ọmọ ẹgbẹ́ 16: àbájáde gidi àti àwọn àbájáde èké 15.

## Fífi iye pamọ́: Ring CT

Ìlànà ìpilẹ̀ náà fi ẹni tó fi ránṣẹ́ pamọ́, ṣùgbọ́n ó fi àwọn iye hàn, nítorí náà àwọn àbájáde èké gbọ́dọ̀ ní iye kan náà. Ring Confidential Transactions (Ring CT) yanjú àlàfo yìí:

- A rọ́pò àwọn iye pẹ̀lú **Pedersen commitments**. Commitment kan ń fi iye náà pamọ́, ṣùgbọ́n a lè kó wọn jọ, kí a sì fi wé ara wọn; èyí mú kí Nẹ́tíwọ́ọ̀kì lè ṣàyẹ̀wò pé àwọn ohun tí a ná dọ́gba pẹ̀lú àwọn ohun tí a gbà.
- **proof ààlà** kan fi hàn pé iye kọ̀ọ̀kan tí commitment dì mọ́ wà láàárín ààlà tó bófin mu, kí ẹnikẹ́ni má bàa lè dá iye tuntun sílẹ̀ nípa commitment iye òdì. Monero ń lo àwọn proof ààlà Bulletproofs+ fún èyí.
- **Àwọn Àdírẹ́sì Kírípítò ìkọ̀kọ̀** ń fún ẹni tó gbà ní Àdírẹ́sì Kírípítò ìgbà-kan ṣoṣo tuntun fún Ìsanwó kọ̀ọ̀kan, kí a má bàa lè so àwọn àbájáde mọ́ Àdírẹ́sì Kírípítò gbogbogbòò kan.

## proof of work tó dọ́gba fún gbogbo ènìyàn

Algorithm mining ìpilẹ̀ CryptoNote, CryptoNight, nílò ìrántí púpọ̀: ó kún ààyè ìpamọ́ kékeré tó tóbi pẹ̀lú dátà oní-àìròtẹ́lẹ̀, ó ń ṣe ọ̀pọ̀ iṣẹ́ kíkà àti kíkọ sórí rẹ̀, ó sì ń ṣe hash àbájáde náà. Ète rẹ̀ ni láti dín àǹfààní ẹ̀rọ ASIC àkànṣe kù. Ní ti gidi, àwọn ASIC fún CryptoNight farahàn, láti ìgbà náà ni Monero ti yí sí algorithm mìíràn, RandomX (2019).

## Ìtújáde tó ń yí padà

Bitcoin ń dín ẹ̀san Búlọ́ọ̀kù rẹ̀ sí ìdajì ní àwọn àkókò àdúróṣinṣin. Dípò bẹ́ẹ̀, CryptoNote ń dín ẹ̀san kù díẹ̀díẹ̀, èyí tó ń mú kí ìtújáde owó máa lọ lọ́wọ́lọ́wọ́ dípò ní ìpele. Monero fi **ìtújáde ìparí (tail emission)** kún un lẹ́yìn náà, ẹ̀san kékeré tí kò yí padà fún Búlọ́ọ̀kù kọ̀ọ̀kan, tó ń bá a lọ láìlópin kí àwọn miner lè máa gba owó nígbà gbogbo. Zcash ń tẹ̀lé ètò mìíràn: ààlà ìpèsè aláìyípadà ti ZEC 21 million pẹ̀lú halving.

## Ọ̀nà tí Monero ń gbà: FCMP++

Àwọn àmì-ìfọwọ́sí orùka ní ààlà tí a mọ̀ dáadáa: àwọn ohun tí wọ́n lè fi pamọ́ kò ju orùka náà lọ, ó sì sinmi lórí bí a ṣe yan àwọn àbájáde èké. Ètò ìlọsíwájú Monero tọ́ka sí **FCMP++** (Full-Chain Membership Proofs) gẹ́gẹ́ bí iṣẹ́ tó ṣì ń lọ lọ́wọ́. Yóò rọ́pò àwọn àmì-ìfọwọ́sí orùka pẹ̀lú proof zero-knowledge tó fi hàn pé àbájáde tí a ná jẹ́ ọ̀kan lára gbogbo àwọn àbájáde inú chain, èyí tó ń mú kí ìṣẹ̀dá Monero sún mọ́ àwòṣe Púùlù Tí a dáàbò bò tí Zcash ti ń lò tẹ́lẹ̀. Tẹ̀lé ètò ìlọsíwájú [Monero](https://www.getmonero.org/resources/roadmap/) láti mọ ipò rẹ̀; àwọn Nẹ́tíwọ́ọ̀kì ìdánwò wà, ṣùgbọ́n kò sí lára ìlànà tí a ṣàlàyé lókè títí yóò fi ṣiṣẹ́ lórí mainnet.

## Bí ó ṣe yàtọ̀ sí Zcash

| | CryptoNote (Monero) | Àwọn Púùlù Tí a dáàbò bò ti Zcash |
|---|---|---|
| Àṣírí ẹni tó fi ránṣẹ́ | Àmì-ìfọwọ́sí orùka lórí àkójọ àwọn àbájáde èké | proof zero-knowledge; kò sí àbájáde èké |
| Ìwọ̀n àkójọ àwọn ohun tí a fi pamọ́ | Orùka ìwọ̀n aláìyípadà (16) tí a yàn fún Ìṣípò Owó kọ̀ọ̀kan | Gbogbo Ẹyọ-owó inú Púùlù Tí a dáàbò bò |
| Àwọn iye | A fi àwọn commitment Pedersen àti proof ààlà pamọ́ | A fi wọ́n pamọ́ sínú Ẹyọ-owó tí a dáàbò bò |
| Ìpìlẹ̀ Kírípítógíràfì | Àwọn àmì-ìfọwọ́sí orùka, commitments | zk-SNARKs (Orchard ń lo Halo 2, láìsí trusted setup) |
| Àṣírí jẹ́ | Àfojúsùn fún gbogbo Ìṣípò Owó | Àṣàyàn: àwọn Ìṣípò Owó Gbangba àti Tí a dáàbò bò wà méjèèjì |

Ìyàtọ̀ pàtàkì ni àkójọ àwọn ohun tí a fi pamọ́. Nínú ìṣẹ̀dá tó dá lórí orùka, Àṣírí sinmi lórí bí a ṣe yan àwọn àbájáde èké àti bí orùka náà ṣe tóbi tó. Nínú ìṣẹ̀dá zero-knowledge, kò ṣeé ṣe láti mọ ìyàtọ̀ láàárín ìnáwó Tí a dáàbò bò àti gbogbo àwọn Ẹyọ-owó inú Púùlù náà. Àwọn àdéhùn ní ìhà kejì ni pé zk-SNARKs jẹ́ ètò Kírípítógíràfì tuntun sí i, tó sì díjú sí i, àti pé àwọn olùlò Zcash gbọ́dọ̀ pinnu láti lo àwọn Àdírẹ́sì Kírípítò Tí a dáàbò bò.

## Kíkà síwájú

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo ẹ̀ka náà
- [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools): bí àwọn Púùlù Zcash ṣe ń ṣiṣẹ́
- [Monero àwọn ìlànà ẹ̀rọ](https://docs.getmonero.org/technical-specs/): apá Monero ti ìfiwéra yìí

*Ó dá lórí ìjíròrò Zero to Zero Knowledge láti ọwọ́ ZecHub lórí X: https://x.com/ZecHub/status/1636473585781948416*
