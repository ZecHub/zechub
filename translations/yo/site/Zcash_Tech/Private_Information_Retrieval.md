# Ìwádìí Ìsọfúnni Àṣírí (Private information retrieval)

## Ní Ṣókí (TL;DR)

- Ìwádìí Ìsọfúnni Àṣírí (Private information retrieval), tàbí PIR, ń jẹ́ kí ẹ̀rọ kan gbé ohun kan wá láti inú ìpamọ́ dátà (database) sẹ́fà kan láìjẹ́ kí sẹ́fà náà mọ ohun tí a béèrè fún
- Zcash nílò èyí nítorí pé Àpò Owó àṣírí kan kò lè béèrè lọ́wọ́ sẹ́fà kan àwọn Ìṣípò Owó (transaction) wo ni tirẹ̀ láìjẹ́ kí ara rẹ̀ hàn
- Lónìí àwọn Àpò Owó ń gba àti ń ṣàyẹ̀wò dátà tí ó pọ̀ gan-an ju èyí tí wọ́n nílò lọ, èyí sì jẹ́ ìdí pàtàkì kan tí ìṣiṣẹ́pọ̀ (syncing) fi ń lọ lọ́ra
- PIR yóò jẹ́ kí Àpò Owó kan gba dátà tirẹ̀ nìkan ní àṣírí, yóò sì mú ìdíwọ́ yẹn kúrò nígbà tí ó ń pa àṣírí mọ́
- Ó jẹ́ pápá ìwádìí tí ń lọ lọ́wọ́ fún Zcash, ó lágbára ní ìmọ̀-ìrònú, a sì ń ṣiṣẹ́ láti mú kí ó wúlò fún àwọn Àpò Owó gidi
- Àfihàn alààyè ti wà tẹ́lẹ̀: [ZecBlock Private](https://private.zecblock.com) ni olùṣàwárí Búlọ́ọ̀kù (block explorer) àkọ́kọ́ tí ó kún fún Zcash tí ó dá lórí PIR (àwọn Ìṣípò Owó, àwọn Búlọ́ọ̀kù, àti àwọn Àdírẹ́sì Kírípítò)

## Ìṣòro tí PIR ń yanjú fún Zcash

Zcash ń fi ẹni tí Ìṣípò Owó kan jẹ́ fún pamọ́. Àṣírí yẹn ń dá ìbéèrè tí kò rọrùn sílẹ̀: bí Nẹ́tíwọ́ọ̀kì kò bá lè rí àwọn Ìṣípò Owó tí ó jẹ́ tìrẹ, báwo ni Àpò Owó rẹ fúnra rẹ̀ yóò ṣe rí wọn?

Lónìí, ìdáhùn náà jẹ́ èyí tí ó tààrà. Àpò Owó kan kò lè béèrè lọ́wọ́ sẹ́fà kan pé àwọn Ìṣípò Owó wo ni tèmi, nítorí pé ìbéèrè yẹn yóò fi hàn ní pàtó ohun tí Zcash ń gbìyànjú láti fi pamọ́. Nítorí náà, dípò èyí, Àpò Owó náà ń gba ọ̀pọ̀lọpọ̀ dátà wá, ó sì ń dán ohun kọ̀ọ̀kan wò ní ẹ̀rọ náà fúnra rẹ̀ láti rí èyí tí ó jẹ́ tirẹ̀. Ó ń ṣiṣẹ́, ó sì ń pa àṣírí mọ́, ṣùgbọ́n ó lọ lọ́ra, ó sì wúwo. Ìṣàyẹ̀wò yìí jẹ́ ọ̀kan nínú àwọn ìdí pàtàkì tí ìṣiṣẹ́pọ̀ Àpò Owó fi lè dàbí ẹni tí ó lọ lọ́ra.

Ohun tí ó dára jùlọ yóò jẹ́ ọ̀nà kan tí Àpò Owó yóò fi béèrè lọ́wọ́ sẹ́fà kan fún dátà tirẹ̀ gan-an, kí ó sì gbà á, láìjẹ́ kí sẹ́fà náà mọ ohun tí a béèrè rárá. Ìyẹn gan-an ni Ìwádìí Ìsọfúnni Àṣírí ń pèsè.

## Kí ni PIR

Ìwádìí Ìsọfúnni Àṣírí jẹ́ ọ̀nà ìmọ̀-ìṣàmìpamọ́ (cryptographic) kan tí ó ń jẹ́ kí oníbàárà kan kà ẹ̀ka kan láti inú ìpamọ́ dátà sẹ́fà kan láìfi hàn fún sẹ́fà náà ẹ̀ka tí ó kà.

Fojú inú wò ó: ilé-ìkàwé kan níbi tí ìwọ lè gba ìwé gan-an tí ìwọ fẹ́, ṣùgbọ́n olùtọ́jú ilé-ìkàwé kò mọ ìwé tí wọ́n fún ọ rárá. Ìwọ gba ohun tí ìwọ fẹ́, ìfẹ́ rẹ sì wà ní àṣírí. PIR ni ẹ̀dà ìṣirò ti èrònǹgbà yẹn, tí a ń lò fún ìpamọ́ dátà èyíkéyìí.

A ti ń kọ́ nípa èrònǹgbà yìí nínú ìmọ̀-ìṣàmìpamọ́ fún ọ̀pọ̀lọpọ̀ ọdún. Chor, Goldreich, Kushilevitz, àti Sudan ni wọ́n kọ́kọ́ gbé e kalẹ̀ ní 1995, wọ́n sì ṣàpèjúwe ọ̀nà sẹ́fà púpọ̀, ẹ̀dà sẹ́fà kan ṣoṣo àkọ́kọ́ sì tẹ̀le ní 1997 láti ọwọ́ Kushilevitz àti Ostrovsky. Kì í ṣe nǹkan tí Zcash hùmọ̀, pápá tí ó ti fìdí múlẹ̀ ni, tí Zcash sì ń lò nísinsìnyí fún ìṣòro gidi kan tí ó ṣoro láti yanjú.

## Báwo ni PIR ṣe ń ṣiṣẹ́, ní ìpele àkọ́kọ́

Ọ̀nà gbòòrò méjì ni ó wà láti kọ́ PIR, ìyàtọ̀ náà sì ṣe pàtàkì.

Èkínní ń lo àwọn sẹ́fà púpọ̀. Oníbàárà náà ń fi ẹ̀ka kan ti ìbéèrè ránṣẹ́ sí ọ̀kọ̀ọ̀kan àwọn sẹ́fà mélòó kan, ó sì ń so àwọn ìdáhùn wọn pọ̀ ní ẹ̀rọ rẹ̀ fúnra rẹ̀. Kò sí sẹ́fà kan ṣoṣo tí ó rí i tó láti mọ ohun tí a béèrè. Èyí gbéṣẹ́, ṣùgbọ́n ó gbára lé pé àwọn sẹ́fà kò gbìmọ̀ pọ̀ láti ṣe àdìlú, èyí tí ó ṣòro láti ṣèdíjú rẹ̀ nínú ayé gidi.

Èkejì ń lo sẹ́fà kan ṣoṣo àti ìmọ̀-ìṣàmìpamọ́ tí ó gbọ́n dípò àwọn ẹgbẹ́ púpọ̀. Níbí, oníbàárà náà gbára lé irinṣẹ́ pàtàkì kan tí a ń pè ní Ìṣàmìpamọ́ Homomorphic (homomorphic encryption), èyí sì ni ọ̀nà tí ó wúlò jùlọ fún ìgbékalẹ̀ gidi, nítorí pé kò nílò àwọn sẹ́fà púpọ̀ tí kò gbìmọ̀ pọ̀.

## Ìlànà náà: Ìṣàmìpamọ́ Homomorphic

Ìṣàmìpamọ́ Homomorphic jẹ́ irú ìṣàmìpamọ́ kan tí ó ń jẹ́ kí sẹ́fà kan ṣe ìṣirò lórí dátà nígbà tí ó ṣì wà ní ìṣàmìpamọ́. Sẹ́fà náà ń pèsè ìdáhùn tí a ṣàmìpamọ́ tí ó tọ́ láìrí àwọn iye tí ó wà nísàlẹ̀ rárá.

Èyí ni èrònǹgbà tí ó wà lẹ́yìn PIR sẹ́fà kan tí a kọ́ lọ́nà yìí. Oníbàárà náà fẹ́ nǹkan kẹta nínú àkọsílẹ̀ kan. Ó kọ́ ìbéèrè kan tí ó jẹ́, ní ti gidi, “bẹ́ẹ̀ ni” tí a ṣàmìpamọ́ fún ipò kẹta àti “rárá” tí a ṣàmìpamọ́ fún gbogbo ipò yòókù. Fún sẹ́fà náà, ìbéèrè yìí kàn jẹ́ ariwo tí kò ní ìtumọ̀, kò lè dámọ̀ ipò tí ó ní “bẹ́ẹ̀ ni”.

Sẹ́fà náà wá ń so ìpamọ́ dátà rẹ̀ pọ̀ mọ́ ìbéèrè tí a ṣàmìpamọ́ yìí nípa lílo àwọn ànímọ́ pàtàkì ti Ìṣàmìpamọ́ Homomorphic, ó ń fi ohun kọ̀ọ̀kan tí a tọ́jú pọ̀ mọ́ “bẹ́ẹ̀ ni” tàbí “rárá” tí ó bá a mu, ó sì ń so àwọn àbájáde pọ̀. Ohun tí ó jáde ni àkópọ̀ kan ṣoṣo tí a ṣàmìpamọ́ tí ó ní nǹkan gan-an tí oníbàárà náà fẹ́, kò sì sí nǹkan tí ń fi hàn èwo ni. Oníbàárà náà ń tú àkópọ̀ yẹn kúrò nínú ìṣàmìpamọ́, ó sì ń kà á nǹkan tirẹ̀. Sẹ́fà náà ti dá ìbéèrè náà lóhùn láìmọ ìbéèrè náà rárá.

Ẹ̀dà tí ó lágbára jù, tí a ń pè ní symmetric PIR, ń fi ìdánilójú kejì kún un: oníbàárà náà mọ̀ nípa nǹkan tí ó béèrè nìkan, kò sì mọ nǹkan kan nípa ẹ̀ka mìíràn nínú ìpamọ́ dátà. Èyí ń dáàbò bo ìpamọ́ dátà àti oníbàárà náà.

## Wíwo tímọ́tímọ́ fún àwọn òǹkàwé ìmọ̀-ẹ̀rọ

Àwọn ètò sẹ́fà kan òde òní dá lórí ìmọ̀-ìṣàmìpamọ́ lattice (lattice cryptography), ní pàtàkì èròǹgbà learning with errors. Ìbéèrè oníbàárà náà jẹ́ vector àwọn ciphertext, ìṣàmìpamọ́ ẹyọ kan ní ipò àfojúsùn àti òdo ní ibòmíì, ìṣàmìpamọ́ náà sì jẹ́ additively homomorphic, nítorí náà sẹ́fà náà lè so àwọn ciphertext pọ̀, kí ó sì fi àwọn ẹ̀ka ìpamọ́ dátà tí kò ní ìṣàmìpamọ́ pọ̀ wọ́n láìtú wọn kúrò nínú ìṣàmìpamọ́.

Sẹ́fà náà ń ka ìpamọ́ dátà sí matrix, ó ń lo vector ìyàn tí a ṣàmìpamọ́, ó sì ń dá ciphertext kan ṣoṣo padà tí ó tú sí ìlà tí a fẹ́. Nítorí pé a kò lè ṣe ìyàtọ̀ ìbéèrè náà sí ariwo àrànbá, sẹ́fà náà kò rí ìsọfúnni kankan nípa àtọ́ka náà.

Ìdíwọ́ tí ó ti wà láti ìgbà pípẹ́ ni ìnáwó. Lọ́nà tí kò gbọ́n, sẹ́fà náà gbọ́dọ̀ fọwọ́ kan gbogbo ẹ̀ka nínú ìpamọ́ dátà fún ìbéèrè kọ̀ọ̀kan, èyí tí ó gbówó lórí ìṣirò, àwọn ciphertext sì tóbi, èyí tí ó gbówó lórí bandwidth. Ìwádìí tuntun ń koju èyí pẹ̀lú ìmúrasílẹ̀ ṣáájú (preprocessing), àwọn ètò bíi SimplePIR àti FrodoPIR ń jẹ́ kí sẹ́fà náà múra ìpamọ́ dátà sílẹ̀ ṣáájú àkókò, kí ó sì fún oníbàárà kọ̀ọ̀kan ní ìtọ́kasí kékeré, kí ó sì gbé ọ̀pọ̀ iṣẹ́ náà sí ìpele àìlórí-ikanni (offline), kí àwọn ìbéèrè alààyè lè yá kíákíá. Ànfààní ẹ̀gbẹ́ tí ó wúlò ni pé a tún ka àwọn ìkọ́lé tí ó dá lórí lattice sí èyí tí ó lè koju àwọn ìkọlù quantum, èyí tí ó bá ìgbésẹ̀ gbòòrò Zcash lọ síbi àṣírí lẹ́yìn-quantum (post-quantum).

## PIR nínú Zcash

PIR jẹ́ apá kan ìsápá láti mú kí Zcash jẹ́ aláṣírí àti yára ní ìwọ̀n ńlá.

Àfojúsùn ni ìdíwọ́ ìṣàyẹ̀wò Àpò Owó tí a ṣàpèjúwe ṣáájú. Iṣẹ́ ní Valar Group ń ṣe àgbékalẹ̀ àwọn ìlànà ìwádìí ìsọfúnni àṣírí kí Àpò Owó lè gba dátà tirẹ̀ láti ọ̀dọ̀ sẹ́fà kan láìjẹ́ kí sẹ́fà náà mọ àwọn ẹ̀ka tí a béèrè. Ìlò kan tí ó ṣe pàtó ni ṣíṣàyẹ̀wò àwọn nullifier ní àṣírí. nullifier jẹ́ àmì tí ó yàtọ̀ síra tí a ń tẹ̀jáde nígbà tí a bá lo Ẹyọ-owó (note) kan, èyí tí ó ń dènà kí a má lo owó kan náà lẹ́ẹ̀mejì. Àpò Owó sábà nílò láti ṣàyẹ̀wò bóyá nullifier kan tí a fún ti farahàn tẹ́lẹ̀, ní ọ̀rọ̀ mìíràn bóyá Ẹyọ-owó kan ṣì wà tí a kò lò, ṣíṣe èyí nípasẹ̀ sẹ́fà kan lónìí lè fi hàn ẹyọ-owó tí a ń béèrè nípa rẹ̀. Ìwádìí Ìsọfúnni Àṣírí ń jẹ́ kí Àpò Owó béèrè ìbéèrè yẹn láìfi hàn nullifier tí ó jẹ́ àníyàn rẹ̀. Apá àkọ́kọ́ tí ó ṣe gbangba ni [pir-client](https://docs.rs/crate/pir-client/0.1.0) Rust crate (ẹ̀dà 0.1.0). Ó ń gba àwọn proof àìjẹ́-ọmọ-ẹgbẹ́ nullifier nípasẹ̀ ìbéèrè YPIR onípele méjì, nítorí náà àwọn Àpò Owó tí ó ń kópa nínú ìdìbò tí a dáàbò bò kò ní láti gba gbogbo àkójọ nullifier wá. README rẹ̀ ń tọ́ka sí iṣẹ́ vote-nullifier-pir ti Valar Group. Èyí wà lẹ́gbẹ̀ẹ́ àwọn iṣẹ́ Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì mìíràn, pẹ̀lú Project Tachyon àti sọ́fítíwè nódù tuntun, tí a gbèrò láti mú àwọn ààlà iṣẹ́ tí ń dènà àwọn Àpò Owó àṣírí lónìí kúrò.

Ó ṣe pàtàkì láti sọ òtítọ́ nípa ìpele tí a wà. Èyí jẹ́ ìwádìí àti iṣẹ́ ẹ̀rọ tí ń lọ lọ́wọ́, kì í ṣe ànímọ́ tí ó ti parí tí a ti fi ránṣẹ́. Èrònǹgbà náà ti fìdí múlẹ̀ dáadáa, a sì ti pinnu ọ̀nà, ṣùgbọ́n ṣíṣe PIR ní ètò tí ó gbéṣẹ́ tó fún àwọn Àpò Owó ojoojúmọ́ lórí àwọn ẹ̀rọ ojú-ọ̀nà ni gan-an apá tí ó ṣòro tí a ń ṣiṣẹ́ lé lórí nísinsìnyí.

## Àpẹẹrẹ alààyè: ZecBlock Private

Ní Oṣù Kọkànlá 2026 ZecBlock ṣe ìfilọ́lẹ̀ **ZecBlock Private** (private.zecblock.com), ẹ̀dà kan ti olùṣàwárí rẹ̀ tí ó ń lo ìwádìí ìsọfúnni àṣírí fún wíwa àwọn Ìṣípò Owó, àwọn Búlọ́ọ̀kù, àti àwọn Àdírẹ́sì Kírípítò.

Èyí ni olùṣàwárí Búlọ́ọ̀kù Zcash àkọ́kọ́ tí ó kún (tí ó ń bo àwọn Ìṣípò Owó, àwọn Búlọ́ọ̀kù, àti àwọn Àdírẹ́sì Kírípítò) tí a kọ́ lórí PIR. Àwọn àfihàn olùṣàwárí PIR ṣáájú kàn sí àwọn ìbéèrè tí ó dín jù bíi àwọn ìyọ̀kù owó àdírẹ́sì.

### Báwo ni wíwa àṣírí ṣe ń ṣiṣẹ́

- A ṣàmìpamọ́ ìbéèrè náà (ID Ìṣípò Owó, gíga/hash Búlọ́ọ̀kù, tàbí àdírẹ́sì) pátápátá nínú aṣàwákiri (browser) náà kí a tó rán an.
- Sẹ́fà náà ń ṣiṣẹ́ lórí gbogbo àkójọ dátà tí a tẹ̀jáde láìmọ àkọsílẹ̀ tí a béèrè.
- Sẹ́fà náà ń dá ìdáhùn kan ṣoṣo tí a ṣàmìpamọ́ padà tí aṣàwákiri nìkan lè tú kúrò nínú ìṣàmìpamọ́.
- A kò lè ṣe ìyàtọ̀ wíwa nǹkan tí ó wà sí wíwa nǹkan tí kò sí (ìwọ̀n àti ìrísí ìbéèrè kan náà).

Lẹ́yìn wíwa kọ̀ọ̀kan, ojú-òpó náà ń fi àkópọ̀ kúkúrú hàn ní pàtó ohun tí a rán, èyí tí ó ń jẹ́ kí ó rọrùn láti ṣàyẹ̀wò ànímọ́ àṣírí náà.

### Àwọn ìgbésẹ̀ ìṣèdíjú

A ń fi Àmì-ìfọwọ́sí Kíríptógíràfì (signature) sí gbogbo ìtẹ̀jáde dátà. Aṣàwákiri náà ń ṣèdíjú Àmì-ìfọwọ́sí Kíríptógíràfì lórí gbogbo àbájáde kí ó tó fi wọ́n hàn, nítorí náà sẹ́fà tí ó ní ìwà ipá tàbí tí ó ní àṣìṣe kò lè fi dátà mìíràn rọ́pò rẹ̀.

### Ìtuntun Dátà

A ń tẹ̀jáde àwọn Búlọ́ọ̀kù tuntun ní gbogbo ìṣẹ́jú àáyá mélòó kan. Dátà lórí olùṣàwárí àṣírí sábà wà ní nǹkan bí 20 ìṣẹ́jú àáyá ní ìbámu pẹ̀lú olùṣàwárí ZecBlock déédé.

### Ìnáwó Bandwidth

PIR gbówó ju wíwa déédé lọ nítorí pé sẹ́fà náà gbọ́dọ̀ fọwọ́ kan gbogbo àkójọ dátà:

- Wíwa Ìṣípò Owó: nǹkan bí 1.2 MB tí a gbé sókè
- Wíwa Àdírẹ́sì Kírípítò: nǹkan bí 0.4 MB tí a gbé sókè

Èyí ni ìnáwó gidi tí sẹ́fà náà ń san nítorí pé kò mọ nǹkan kan nípa ìbéèrè náà.

### Ìmúṣe Oníbàárà

Oníbàárà aṣàwákiri náà jẹ́ wrapper Rust → WebAssembly (ní báyìí ó wà nínú ibi ìpamọ́ ZecBlock lábẹ́ `prototype/pir-browser`). A kọ́ ọ lórí àwọn library PIR orísun-ṣíṣí láti Valar Group. A kò tíì tẹ̀jáde wrapper náà gẹ́gẹ́ bí npm package tí ó dúró fúnra rẹ̀, ṣùgbọ́n a gbèrò rẹ̀.

### Ìyàtọ̀ sí PIR Àpò Owó

ZecBlock Private ń fi PIR hàn fún dátà chain **gbangba** (wíwa Ìṣípò Owó, Búlọ́ọ̀kù, tàbí àdírẹ́sì tí a mọ̀ láìfi hàn èwo ni). **Kò** yanjú ìṣòro Àpò Owó tí ó ṣòro jù ti wíwa àwọn Ẹyọ-owó tí ó jẹ́ ti viewing key ní àṣírí tàbí ṣíṣàyẹ̀wò àwọn nullifier ní àṣírí fún àwọn ẹyọ-owó tí a kò lò. Àwọn yẹn ṣì jẹ́ pápá ìwádìí tí ń lọ lọ́wọ́.

## Àwọn èrò tí kò tọ́ tí ó wọ́pọ̀

- PIR ń fi ohun tí ìwọ béèrè pamọ́, kò pọn dandan pé ó fi pamọ́ pé ìwọ kàn sí sẹ́fà náà rárá, metadata ní ìpele Nẹ́tíwọ́ọ̀kì jẹ́ ọ̀ràn mìíràn
- PIR kì í ṣe ti Zcash nìkan, ó jẹ́ irinṣẹ́ ìmọ̀-ìṣàmìpamọ́ gbogbogbò tí Zcash ń lò fún àṣírí Àpò Owó
- Ìṣiṣẹ́pọ̀ tí ó yára látara PIR jẹ́ àfojúsùn tí ń lọ lọ́wọ́, kì í ṣe ànímọ́ tí ó ti wà nínú àwọn Àpò Owó
- Gbígba ohun gbogbo wá àti ṣíṣàyẹ̀wò ní ẹ̀rọ fúnra rẹ̀, ọ̀nà tí a ń lò báyìí, jẹ́ aláṣírí ṣùgbọ́n ó lọ lọ́ra, PIR ń gbèrò láti pa àṣírí mọ́ nígbà tí ó ń mú ìlọra kúrò

## Àwọn ojú-ìwé tí ó ní í ṣe pẹ̀lú

- [Zcash Ìṣiṣẹ́pọ̀ Àpò Owó](/zcash-tech/zcash-wallet-syncing) - ìdí tí ìṣiṣẹ́pọ̀ fi ń ṣiṣẹ́ bí ó ṣe ń ṣiṣẹ́ lónìí
- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - ẹ̀dà light client tí PIR yóò mú dára sí
- [zk-SNARKs](/zcash-tech/zk-snarks) - irinṣẹ́ ìmọ̀-ìṣàmìpamọ́ pàtàkì kejì lẹ́yìn àṣírí Zcash
- [Ààbò Lẹ́yìn-Quantum](/zcash-tech/post-quantum-security) - ìdí tí àwọn ọ̀nà tí ó dá lórí lattice fi ṣe pàtàkì fún ọjọ́ iwájú
- [Zingo 2.0 - Pepper Ìṣiṣẹ́pọ̀](/zcash-tech/pepper-sync) - ẹ̀rọ ìṣiṣẹ́pọ̀ kan tí ó ń ṣàyẹ̀wò ní ìtòlẹ́sẹẹsẹ pàtàkì
- [ZecBlock](https://zecblock.com) - olùṣàwárí gbangba pàtàkì
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - àwọn Olùdàgbàsókè Sọ́fítíwè ti àwọn library PIR tí àkọ́kọ́rúkọ́ olùṣàwárí àti ìwádìí Àpò Owó ń lò
