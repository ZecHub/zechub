<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Orchard

> Orchard ni ìlànà ìsanwó tí a dáàbò bò tí NU5 ṣe àgbékalẹ̀ rẹ̀ ní Búlọ́ọ̀kù 1,687,104 (May 31, 2022 UTC). Púùlù Orchard ni púùlù tí a dáàbò bò pàtàkì jù lọ fún Zcash títí di NU6.3 (Ironwood) sọ ọ́ di ti lílo fún ìnáwó nìkan ní July 28, 2026.

Ohun tí wàá kọ́: bí a ṣe ń ṣe Ìṣípò Owó Orchard kan, àwọn ohun tó yí padà ní ìfiwéra pẹ̀lú Sapling, àti ìdí tí “Orchard” fi ń tọ́ka sí ìlànà kan tí a ṣì ń lò àti púùlù kan tí owó lè jáde kúrò nínú rẹ̀ nìkan báyìí.

Orchard ni ìlànà kẹta tí a dáàbò bò fún Zcash, lẹ́yìn [Sprout](../zcash-tech/sprout) àti [Sapling](../zcash-tech/sapling). A ṣe àlàyé rẹ̀ nínú [ZIP 224](https://zips.z.cash/zip-0224), àti ní kíkún nínú Ìlànà Ìṣàlàyé [Zcash](https://zips.z.cash/protocol/protocol.pdf). Ó bẹ̀rẹ̀ iṣẹ́ pẹ̀lú [NU5](../zcash-tech/nu5), pẹ̀lú ọ̀nà ìṣètò Ìṣípò Owó ẹ̀yà 5 ([ZIP 225](https://zips.z.cash/zip-0225)) àti àwọn Àdírẹ́sì Kírípítò Ìṣọ̀kan ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 sọ pé Ying Tong Lai ni olùkọ́kọ́ tó kọ ọ́, àwọn tó ni í ṣe pẹ̀lú rẹ̀ sì ni Daira-Emma Hopwood, Jack Grigg, Sean Bowe àti Kris Nuttycombe. Ìmúṣẹ́ àpẹẹrẹ ni crate [`orchard`](https://github.com/zcash/orchard) Rust, a sì fi [Halo](../zcash-tech/halo) 2 ṣe àwọn proof rẹ̀.

Ìdí tí èyí fi ṣe pàtàkì. ZIP 224 fúnni ní ìdí méjì tí Zcash fi nílò ìlànà tuntun tí a dáàbò bò. Proof Sprout àti Sapling dá lórí àwọn pàrámítà láti inú àwọn ayẹyẹ trusted setup, ẹnikẹ́ni tó bá sì mọ àṣírí tó wà lẹ́yìn àwọn pàrámítà wọ̀nyẹn lè ṣe proof èké àti ZEC èké. Ọ̀nà tó mọ́ nípa bí a ṣe ń kọ proof àtúnsọ tó gbéṣẹ́ kò bá ìlànà méjèèjì mu, èyí tí Zcash fẹ́ lò fún Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì lọ́jọ́ iwájú. Orchard yanjú àwọn méjèèjì: Halo 2 kò nílò trusted setup, a sì yan àwọn ìlà-ìyípo Orchard kí àtúnsọ lè ṣeé ṣe nínú ìmúgbòòrò ọjọ́ iwájú. Ní àfikún sí i, Ìṣípò Owó Orchard kan ń ṣí ìrísí tirẹ̀ payá díẹ̀ sí i ju ti Sapling lọ. Púùlù Orchard kò tún gba owó tuntun wọlé, ṣùgbọ́n ìlànà náà ṣì ń bá a lọ: Púùlù [Ironwood](../zcash-tech/ironwood) ń lò ó pẹ̀lú circuit tí a ti ṣàtúnṣe.

## Ní Kúkúrú

- Orchard bẹ̀rẹ̀ iṣẹ́ pẹ̀lú NU5 ní Búlọ́ọ̀kù 1,687,104 (May 31, 2022 UTC). ZIP 224 ṣe àkójọ àwọn ohun tó yí padà ní ìfiwéra pẹ̀lú Sapling.
- Ìṣípò Owó Orchard kan ní àkójọpọ̀ **àwọn ìṣe**. Ìṣe kọ̀ọ̀kan ń ná Ẹyọ-owó kan, ó sì ń dá Ẹyọ-owó tuntun kan; ọ̀kan nínú àwọn ẹ̀gbẹ́ méjèèjì lè jẹ́ ohun àfarawé tí kò ní iye. Proof Halo 2 kan bo gbogbo àkójọpọ̀ náà.
- Ó rọ́pò àwọn proof Groth16 ti Sapling àti àwọn ìlà-ìyípo BLS12-381/Jubjub pẹ̀lú Halo 2 àti yíyípo ìlà-ìyípo Pallas/Vesta, nítorí náà trusted setup kò sí.
- Kò sí Àdírẹ́sì Kírípítò Orchard tí ó dá dúró. Àwọn olùgbà Orchard wà nínú àwọn Àdírẹ́sì Kírípítò Ìṣọ̀kan (`u1…`).
- Láti ìgbà NU6.3 (July 28, 2026), Púùlù Orchard jẹ́ ti lílo fún ìnáwó nìkan. Ìlànà Orchard ń bá a lọ nínú Púùlù Ironwood, Àpò Owó òde òní tó sì sanwó sí olùgbà Orchard kan yóò fi owó náà ránṣẹ́ sínú Ironwood.

## Àpẹẹrẹ Àwòrán

Ìṣípò Owó Sapling dà bí ọ́fíìsì ìfìwéránṣẹ́ tó ní kọ́ńtà méjì, ọ̀kan fún àwọn ẹrù tó ń jáde, èkejì sì fún àwọn ẹrù tó ń wọlé. Ẹnikẹ́ni kò lè wo inú àwọn ẹrù náà, ṣùgbọ́n ẹnikẹ́ni tó wà nínú ìlà lè ka iye àwọn tó lo kọ́ńtà kọ̀ọ̀kan. Orchard rọ́pò àwọn kọ́ńtà náà pẹ̀lú ìlà àwọn yàrá kéékèèké tó jọra. Nínú yàrá kọ̀ọ̀kan, o fi ẹrù kan tí a sé dí múlẹ̀ sílẹ̀, o sì mú ẹ̀kejì, àwọn ẹrù kan sì ṣófo lójúmọ̀ọ́mọ̀. Láti òde, o lè ka iye yàrá náà, ṣùgbọ́n o kò lè mọ iye àwọn ẹrù tó jẹ́ gidi.

## Ìlànà àti Púùlù

Láti ìgbà NU6.3, àwọn ZIP ti lo orúkọ náà fún ohun méjì tó yàtọ̀ ([ZIP 229](https://zips.z.cash/zip-0229)):

| Ọ̀rọ̀ | Ìtumọ̀ rẹ̀ |
|---|---|
| Orchard protocol | Apẹrẹ kírípítógíràfì náà: àwọn ìlà-ìyípo Pallas àti Vesta, hash Sinsemilla, circuit Action, àti bí Ẹyọ-owó, commitments Ẹyọ-owó, nullifiers, kọ́kọ́rọ́ àti Ìṣàmìpamọ́ Ẹyọ-owó ṣe ń ṣiṣẹ́ |
| Orchard pool | Púùlù iye tí NU5 dá sílẹ̀, pẹ̀lú igi commitment Ẹyọ-owó tirẹ̀, àwọn anchors àti ìwọ̀n iye púùlù on-chain. Ó ti jẹ́ ti lílo fún ìnáwó nìkan láti ìgbà NU6.3 |
| Ironwood pool | Púùlù kejì ti ìlànà Orchard, tí NU6.3 dá sílẹ̀, pẹ̀lú igi àti ìwọ̀n tirẹ̀ |

Ojúewé yìí dá lórí ìlànà náà. Fún ipò púùlù àti ìyípadà sí Ironwood, wo [Ironwood](../zcash-tech/ironwood) àti [Àwọn Púùlù Tí A Dáàbò Bò](../using-zcash/shielded-pools).

## Bí Orchard Ṣe Ń Ṣiṣẹ́

A ń kọ àwọn Ìṣípò Owó Orchard láti inú **àwọn àpèjúwe ìṣe**. Ìṣe kọ̀ọ̀kan ni ìnáwó kan tí a so pọ̀ mọ́ ohun tí a jáde: ó ń lo Ẹyọ-owó kan, ó sì ń dá tuntun kan. Ẹ̀yà méjèèjì lè jẹ́ ohun àfarawé, ìyẹn Ẹyọ-owó tí kò ní iye tí a fi kún un láti kún àyè náà. Gbogbo àwọn ìṣe inú Ìṣípò Owó kan jọ di àkójọpọ̀ Orchard rẹ̀.

Sapling ń ṣiṣẹ́ lọ́nà mìíràn. Ó ní àwọn àpèjúwe Spend àti Output ọ̀tọ̀ọ̀tọ̀, nítorí náà ẹnikẹ́ni lè ka iye àwọn spend àti output inú Ìṣípò Owó kan. Àwọn àkọsílẹ̀ àpẹrẹ [Orchard](https://zcash.github.io/orchard/design/actions.html) ṣàlàyé àyànfẹ́ tó wà níbẹ̀. Àwọn JoinSplits ti Sprout fi ìrísí kan Ìṣípò Owó pamọ́, ṣùgbọ́n wọ́n tóbi. Ìpín tí Sapling ṣe mú kí ṣíṣẹ̀dá outputs rọrùn púpọ̀, ṣùgbọ́n ó ṣí ìrísí wọn payá, nítorí náà olùkọ́ Ìṣípò Owó rẹ̀ ń fi àfikún kún un dé ó kéré tán spend kan àti outputs méjì. Àwọn ìṣe tún mú kí ìrísí náà lè fara sin, tí wọ́n sì tún ń dọ́gba iye pẹ̀lú àwọn value commitments irú ti Sapling. Àpò Owó kan kún àwọn ẹ̀yà tí kò lò pẹ̀lú àwọn ohun àfarawé, ó sì lè fi gbogbo àwọn ìṣe àfarawé kún un, nítorí náà iye àwọn ìṣe kò fi iye spend àti outputs gidi inú Ìṣípò Owó hàn.

Àkójọpọ̀ Orchard ní **proof Halo 2 kan ṣoṣo tó bo gbogbo ìṣe inú àkójọpọ̀ náà**, àwọn nódù sì ń ṣàyẹ̀wò rẹ̀ pẹ̀lú kọ́kọ́rọ́ ìjẹ́rìí Orchard. Láàárín àwọn ohun mìíràn, proof náà fi hàn pé Ẹyọ-owó gidi kọ̀ọ̀kan tí a ná wà nínú igi commitment Ẹyọ-owó náà. Ọ̀nà Merkle tó fi ẹ̀rí èyí múlẹ̀ jẹ́ àbáwọlé àdáni sí proof náà, a kì í sì í tẹ̀ ẹ́ jáde láé. Gbogbo ìṣe inú àkójọpọ̀ kan ń lo **anchor** kan náà, ìyẹn gbòngbò igi commitment Ẹyọ-owó Orchard láti inú Búlọ́ọ̀kù àtijọ́ kan.

Ìṣe kọ̀ọ̀kan máa ń fi àwọn pápá wọ̀nyí sórí chain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Pápá | Ìwọ̀n | Ohun tó ń ṣe |
|---|---|---|
| Value commitment (`cv`) | 32 bytes | Ó ń fi iye Ẹyọ-owó tí a ná dín iye Ẹyọ-owó tuntun kù mọ́lẹ̀, kí àkójọpọ̀ náà lè dọ́gba láìfi iye owó hàn |
| Nullifier (`nf`) | 32 bytes | Ó ń fi àmì hàn pé a ti lo Ẹyọ-owó náà, láìfi Ẹyọ-owó tó jẹ́ hàn |
| Randomized verification key (`rk`) | 32 bytes | Kọ́kọ́rọ́ tí a fi ń ṣàyẹ̀wò Àmì-ìfọwọ́sí Kíríptógíràfì àṣẹ ìnáwó ìṣe náà |
| Note commitment (`cmx`) | 32 bytes | Commitment sí Ẹyọ-owó tuntun, tí a fi kún igi commitment Ẹyọ-owó |
| Ephemeral key | 32 bytes | Kọ́kọ́rọ́ gbogbogbò Pallas tí a lò lẹ́ẹ̀kan ṣoṣo láti ṣàmìpamọ́ Ẹyọ-owó tuntun |
| Note ciphertext (`encCiphertext`) | 580 bytes | Ẹyọ-owó tuntun àti pápá Ọ̀rọ̀ Ìfiránṣẹ́ rẹ̀, tí a ṣàmìpamọ́ fún olùgbà |
| Outgoing ciphertext (`outCiphertext`) | 80 bytes | Ó jẹ́ kí olùránṣẹ́ tú ohun tó ránṣẹ́ náà ní ìgbà tó bá yá, pẹ̀lú [kọ́kọ́rọ́ viewing key tó jáde](../zcash-tech/outgoing-view-keys) |

Ní ìta àwọn ìṣe náà, àkójọpọ̀ náà ní báìtì flags kan tó ń tan tàbí pa spend àti outputs fún gbogbo àkójọpọ̀ náà, iye àpapọ̀ tó ń wọ inú tàbí jáde kúrò nínú púùlù (`valueBalanceOrchard`), anchor, proof, Àmì-ìfọwọ́sí Kíríptógíràfì àṣẹ ìnáwó tó gba 64 bytes kan fún ìṣe kọ̀ọ̀kan, àti Àmì-ìfọwọ́sí Kíríptógíràfì ìdìpọ̀ kan tó so àwọn value commitments mọ́ `valueBalanceOrchard`. Ìṣe kọ̀ọ̀kan gba 820 bytes, proof náà sì gba 2,720 bytes pẹ̀lú 2,272 bytes fún ìṣe kọ̀ọ̀kan. ZIP 225 àti apá Action Descriptions nínú ìlànà ìṣàlàyé náà ní ìṣètò pàtó.

## Àwọn Ohun Tó Yí Padà Láti Sapling

ZIP 224 ṣàlàyé pé Orchard tẹ̀lé àpẹrẹ Sapling gan-an, ṣùgbọ́n ó ní àwọn ìyàtọ̀ wọ̀nyí:

| | Sapling | Orchard |
|---|---|---|
| Ètò ṣíṣe proof | Groth16, pẹ̀lú àwọn pàrámítà láti inú ayẹyẹ oní-méjìlá | Halo 2 pẹ̀lú arithmetization PLONKish, láìsí trusted setup |
| Àwọn ìlà-ìyípo | BLS12-381, pẹ̀lú Jubjub tí a fi sínú rẹ̀ | Pallas àti Vesta, tí wọ́n jọ di yíyípo |
| Àwọn apá Ìṣípò Owó | Àwọn àpèjúwe Spend àti Output ọ̀tọ̀ọ̀tọ̀ | Àwọn ìṣe, kọ̀ọ̀kan ní spend kan àti output kan |
| Proof | Ọ̀kan fún spend kọ̀ọ̀kan àti ọ̀kan fún output kọ̀ọ̀kan | Ọ̀kan fún àkójọpọ̀ kọ̀ọ̀kan |
| Hash fún commitments Ẹyọ-owó àti igi náà | Hash Bowe–Hopwood Pedersen | Sinsemilla |
| Iṣẹ́ Nullifier | BLAKE2s | Poseidon, pẹ̀lú ojúami ìlà-ìyípo kan |
| Àwọn àmì ìfọwọ́sí | RedJubjub | RedPallas |
| Àwọn diversifier | Àwọn diversifier kan ṣoṣo ló ń fúnni ní Àdírẹ́sì Kírípítò tó bófin mu | Gbogbo diversifier ló ń fúnni ní Àdírẹ́sì Kírípítò tó bófin mu |
| Ọ̀nà Àdírẹ́sì Kírípítò | Àwọn Àdírẹ́sì Kírípítò `zs…` Sapling | Kò sí ọ̀rọ̀ Àdírẹ́sì Kírípítò kan ṣoṣo; àwọn olùgbà Orchard wà nínú Àdírẹ́sì Kírípítò Ìṣọ̀kan (`u1…`) |
| ZIP 32 ìyọrísí kọ́kọ́rọ́ | Pẹ̀lú ìdènà àti láìsí ìdènà | Pẹ̀lú ìdènà nìkan |

Àwọn díẹ̀ nínú ìyàtọ̀ wọ̀nyí nílò àlàyé díẹ̀:

- **Pallas àti Vesta.** Iye ojúami lórí ìlà-ìyípo kọ̀ọ̀kan dọ́gba pẹ̀lú ìwọ̀n pápá ìpìlẹ̀ ìlà-ìyípo kejì, èyí ló sì mú kí méjèèjì di yíyípo. Pallas ni “ìlà-ìyípo ohun èlò” tí àwọn kọ́kọ́rọ́, Ẹyọ-owó àti àmì ìfọwọ́sí Orchard ń lò. Vesta ni “ìlà-ìyípo circuit” tí a fi ń ṣe àkíyèsí proof Halo 2. ZIP 224 ń lo ìdajì yíyípo náà nìkan. A fi yíyípo kíkún náà sílẹ̀ fún àwọn ìmúgbòòrò ọjọ́ iwájú, bí ìtìlẹ́yìn Halo 2 fún proof àtúnsọ; proof Orchard kì í ṣe àtúnsọ.
- **Sinsemilla.** Hash tí a ṣe kí lílo rẹ̀ nínú àwọn circuit Halo 2 má bàa náni púpọ̀. Orchard lò ó fún commitments Ẹyọ-owó, fún viewing key tó ń wọlé, àti fún igi commitment Ẹyọ-owó.
- **Hash ẹgbẹ́ tí kò lè kùnà.** Sapling lo hash tó lè kùnà láti mú àwọn ojúami Àdírẹ́sì Kírípítò jáde, èyí ló sì mú kí díẹ̀ lára àwọn diversifier nìkan ṣiṣẹ́. Orchard ń lo ọ̀nà “simplified SWU” láti hash sí orí ìlà-ìyípo náà, èyí tó máa ń ṣàṣeyọrí nígbà gbogbo, nítorí náà gbogbo diversifier ló ń fúnni ní Àdírẹ́sì Kírípítò tó bófin mu.

## Àwọn Kọ́kọ́rọ́ àti Àwọn Àdírẹ́sì Kírípítò

Igi kọ́kọ́rọ́ Orchard jọ ti Sapling gan-an, pẹ̀lú àwọn ìrọ̀rùn tí a ṣe àtòjọ rẹ̀ nínú ZIP 224 àti àwọn àkọsílẹ̀ àpẹrẹ [Orchard lórí àwọn kọ́kọ́rọ́](https://zcash.github.io/orchard/design/keys.html):

- Kọ́kọ́rọ́ ìnáwó kan ń fúnni ní **kọ́kọ́rọ́ àṣẹ ìnáwó** (fún fífi àmì sí i), **kọ́kọ́rọ́ ìyọrísí nullifier** kan (`nk`) àti olùyípadà aléétàn tí a pè ní `rivk`. **Full viewing key** ní kọ́kọ́rọ́ ìfọwọ́sí ìnáwó `ak`, `nk` àti `rivk`.
- **Viewing key tó ń wọlé** jẹ́ commitment Sinsemilla sí `ak` àti `nk`, a sì ń mú **viewing key tó ń jáde** jáde láti inú full viewing key dípò kí ó wà lẹ́gbẹ̀ẹ́ rẹ̀.
- Àṣírí nullifier àfikún `nsk` ti Sapling ti lọ. Ó jẹ́ ààbò àfikún bí ètò àmì ìfọwọ́sí bá ti bàjẹ́ rí, ṣùgbọ́n àwọn apẹ̀rò sọ pé proof Sapling gbọ́dọ̀ ṣẹ̀dá lórí ẹ̀rọ kan náà tí ó ṣẹ̀dá Ìṣípò Owó náà, kì í ṣe lórí ohun kékeré bíi hardware wallet; nítorí náà, ní ti gidi, a máa ń dáàbò bo `nsk` bí full viewing key.
- Gbogbo diversifier ló ń fúnni ní Àdírẹ́sì Kírípítò tó bófin mu, nítorí náà àkáǹtì kan lè pín iye Àdírẹ́sì Kírípítò tí a sọ di onírúurú [](../zcash-tech/detecting-shielded-payments) tí kò ní àjọṣe tó hàn bí ó bá ṣe fẹ́.

ZIP 224 kò ṣe àgbékalẹ̀ ìṣèkóòdù Bech32 fún Àdírẹ́sì Kírípítò Orchard kan ṣoṣo, viewing key tó ń wọlé tàbí full viewing key. Wọ́n máa ń hàn nínú àwọn ìṣèkóòdù ìṣọ̀kan ZIP 316 nìkan, níbi tí olùgbà Orchard ti ní typecode `0x03`. Kọ́kọ́rọ́ ìnáwó Orchard ni àfikún sí èyí, ó sì ní ìṣèkóòdù Bech32m tirẹ̀. Láti mọ bí àwọn apá Àdírẹ́sì Kírípítò Ìṣọ̀kan ṣe sopọ̀ mọ́ra, wo [Àwòrán Àwọn Àdírẹ́sì Kírípítò Ìṣọ̀kan Zcash](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) máa ń mú àwọn kọ́kọ́rọ́ Orchard jáde láti inú irúgbìn kan nípasẹ̀ àwọn ìgbésẹ̀ líle nìkan, ní ọ̀nà `m_Orchard / 32' / coin_type' / account'`. Irú owó náà ni èyí tí a forúkọ sílẹ̀ nínú SLIP 44, èyí tí í ṣe 133 fún Zcash; gbogbo nẹ́tíwọ́ọ̀kì ìdánwò ló ń lo 1. ZIP 32 tún ń ṣàlàyé kọ́kọ́rọ́ inú fún àkọọ́lẹ̀ kọ̀ọ̀kan, kí owó ìyípadà lè lọ sí Àdírẹ́sì Kírípítò tí Àpò Owó kò fún ẹnikẹ́ni rí.

## Àwọn Ẹyọ-owó, Nullifiers àti Igi Commitment

Ẹyọ-owó Orchard kan ń ṣàkọsílẹ̀ Àdírẹ́sì Kírípítò olùgbà, iye náà, iye kan tí a ń pè ní rho, díẹ̀ lára aléétàn, àti aléétàn fún commitment rẹ̀. Gẹ́gẹ́ bí àwọn Ẹyọ-owó Sapling lẹ́yìn [ZIP 212](https://zips.z.cash/zip-0212), a ń mú aléétàn náà jáde láti inú irúgbìn aléétàn kan.

A ń ṣètò Rho sí nullifier Ẹyọ-owó tí a ná nínú ìṣe kan náà. Nullifiers kì í tún ara wọn ṣe, nítorí náà gbogbo Ẹyọ-owó tuntun ló máa ń ní rho àrà ọ̀tọ̀. Èyí ń ṣiṣẹ́ nítorí pé gbogbo output pín ìṣe rẹ̀ pẹ̀lú spend kan, kódà bí spend náà bá jẹ́ ohun àfarawé. Àwọn àkọsílẹ̀ àpẹrẹ [Orchard lórí nullifiers](https://zcash.github.io/orchard/design/nullifiers.html) ṣe àtòjọ ìdènà sí àwọn ìkọlù tó ń mú kí wọ́n gba àwọn Ẹyọ-owó tí a kò lè ná gẹ́gẹ́ bí ọ̀kan lára àwọn ohun tí àpẹrẹ náà fẹ́ ṣe.

A ń ṣírò nullifier láti inú `nk`, rho, aléétàn Ẹyọ-owó àti commitment rẹ̀, nípa lílo hash Poseidon àti ojúami ìlà-ìyípo tí a ti ṣètò. Láìní `nk`, ẹnikẹ́ni kò lè so nullifier kan mọ́ Ẹyọ-owó tí ó ná. Níwọ̀n bí `nk` ti jẹ́ apá full viewing key ṣùgbọ́n tí kò sí nínú viewing key tó ń wọlé, viewing key tó ń wọlé lè rí àwọn ìsanwó tó ń dé, ṣùgbọ́n kò lè mọ ìgbà tí a ná wọn.

Orchard pa ìrísí igi Sapling mọ́: igi commitment Ẹyọ-owó àgbáyé kan ṣoṣo tí ìjìn rẹ̀ jẹ́ 32, tí a sì ń fi commitments kún un ní ìtòlẹ́sẹẹsẹ Búlọ́ọ̀kù. Anchor tó bófin mu ni gbòngbò igi náà ní ààlà Búlọ́ọ̀kù kan. Ìyàtọ̀ náà ni pé a fi Sinsemilla ṣe hash igi náà (àwọn àkọsílẹ̀ àpẹrẹ [Orchard lórí igi commitment](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Púùlù turnstile ní etí

Owó máa ń wọ inú tàbí jáde kúrò ní Púùlù Orchard nípasẹ̀ pápá `valueBalanceOrchard` nìkan. Pẹ̀lú òfin Ìfohùnṣọ̀kan pé ìwọ̀ntúnwọ̀nsì Púùlù kankan kò gbọdọ̀ lọ sí ìsàlẹ̀ òdo ([ZIP 209](https://zips.z.cash/zip-0209)), èyí dá turnstile kan sílẹ̀. ZIP 224 ṣàlàyé ipa rẹ̀: àṣìṣe ṣíṣe owó èké nínú Orchard máa ń wà ní inú Púùlù Orchard, àṣìṣe ṣíṣe owó èké nínú Púùlù àtijọ́ kò sì lè mú Orchard pọ̀ sí i. Ohun tí a fi san ni pé fífi owó ránṣẹ́ láti Orchard sí ohunkóhun tí kì í ṣe Orchard máa ń fi iye owó náà hàn lórí chain, àti pé ZIP 224 béèrè lọ́wọ́ Àpò Owó láti mú èyí ṣe kedere sí àwọn olùlò wọn. Wo [Turnstile](../zcash-tech/the-turnstile) láti mọ bí a ṣe ń ṣàyẹ̀wò ìwọ̀ntúnwọ̀nsì Púùlù.

## Orchard lóde òní

A ṣe àtúnṣe sí circuit Orchard nípasẹ̀ [NU6.2](../zcash-tech/nu6-2) ní oṣù kẹfà ọdún 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Ní NU6.3, ní Búlọ́ọ̀kù 3,428,143 ní ọjọ́ 28 oṣù keje, 2026, Púùlù Orchard di èyí tí a lè ná owó jáde nínú rẹ̀ nìkan ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Kò sí Ìṣípò Owó kankan tó lè mú ìwọ̀ntúnwọ̀nsì Púùlù Orchard pọ̀ sí i.
- Ìgbésẹ̀ kọ̀ọ̀kan nínú Púùlù Orchard gbọdọ̀ fi àbájáde rẹ̀ ránṣẹ́ sí olùgbà kan náà pẹ̀lú Ẹyọ-owó tí ó ná. O lè gbé owó tirẹ̀ lọ tàbí tún ìwọ̀ntúnwọ̀nsì rẹ̀ ṣe, ṣùgbọ́n o kò lè sanwó fún ẹlòmíràn nínú Púùlù náà.
- Ìṣípò Owó Coinbase kò lè ní àwọn ìgbésẹ̀ Púùlù Orchard nínú.

Púùlù [Ironwood](../zcash-tech/ironwood) ń lo ìlànà Orchard pẹ̀lú circuit tí a ṣe àtúnṣe sí, àwọn Ìṣípò Owó ẹ̀yà 6 àti àwọn Ẹyọ-owó tí a lè tún rí gbà lẹ́yìn ìṣòro quantum ([ZIP 2005](https://zips.z.cash/zip-2005)). Àwọn Àdírẹ́sì Àpapọ̀ ṣì ń ṣiṣẹ́: olùgbà jẹ́ ti ìlànà Orchard, kì í ṣe ti Púùlù kan, viewing key ìwọlé kan náà sì ń rí àwọn Ẹyọ-owó nínú Púùlù méjèèjì. Àpò Owó tó ń ṣe àtìlẹ́yìn fún NU6.3 máa ń fi gbogbo Ìsanwó fún olùgbà Orchard ránṣẹ́ sínú Púùlù Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Kò sí ẹ̀rí gbogbogbòò pé a lo àṣìṣe circuit náà láti dá ZEC sílẹ̀, ṣùgbọ́n kò ṣeé fìdí rẹ̀ múlẹ̀ láti inú Púùlù Orchard. Ìdí nìyẹn tí owó Orchard fi ń jáde nípasẹ̀ [turnstile](../zcash-tech/the-turnstile) báyìí, níbi tí a ti ń ka àpapọ̀ rẹ̀.

## Ohun tí Orchard kò ṣe

- **Recursion.** Halo 2 àti ìyípo Pallas/Vesta ń ṣe àtìlẹ́yìn fún proofs àtúnsọ, ṣùgbọ́n Orchard kò lò wọ́n. ZIP 224 mọ̀ọ́mọ̀ fi recursion sílẹ̀ fún ìgbà tó ń bọ̀, dípò kí ó gbé gbogbo ètò Ìmúgbòòrò Agbára Nẹ́tíwọ́ọ̀kì kalẹ̀ nínú ìgbéga ẹ̀yà kan ṣoṣo.
- **Àwọn dúkìá mìíràn.** [Zcash Shielded Assets](../zcash-tech/zcash-shielded-assets) jẹ́ àlàyé gẹ́gẹ́ bí OrchardZSA, ìfikún sí ìlànà Orchard ([ZIP 226](https://zips.z.cash/zip-0226) àti ZIP 227), èyí tí àwọn Ẹyọ-owó rẹ̀ tún ń tọ́jú ìpìlẹ̀ dúkìá kan. ZIP méjèèjì ṣì jẹ́ àkọsílẹ̀ àkọ́kọ́, àwọn Ẹyọ-owó Orchard lásán sì ní ZEC nìkan.
- **Ìfipamọ́ ìkọjá láàárín àwọn Púùlù.** Gbígbé owó láti Orchard sínú Ironwood, Sapling tàbí Àdírẹ́sì Gbangba máa ń fi iye rẹ̀ hàn, gẹ́gẹ́ bí a ti ṣàlàyé lókè.

## Àwọn Àṣìṣe Tí Ó Wọ́pọ̀

- **“Orchard ti parí.”** Púùlù Orchard jẹ́ èyí tí a lè ná owó jáde nínú rẹ̀ nìkan, ṣùgbọ́n ìlànà Orchard ṣì ń ṣiṣẹ́ nínú Púùlù Ironwood.
- **“Ìgbésẹ̀ kọ̀ọ̀kan ní proof tirẹ̀.”** Proof Halo 2 kan bo gbogbo ìdìpọ̀ náà.
- **“Ìgbésẹ̀ mẹ́rin túmọ̀ sí Ìsanwó mẹ́rin.”** A máa ń fi àwọn ìná owó àti àbájáde àròsọ kún àwọn ìdìpọ̀, nítorí náà iye wọn kò sọ iye àwọn gidi.
- **“Orchard ní ọ̀nà ìṣètò Àdírẹ́sì tirẹ̀.”** Kò rí bẹ́ẹ̀. Àwọn olùgbà Orchard máa ń farahàn nínú Àdírẹ́sì Àpapọ̀ nìkan.
- **“Kò sí trusted setup, kò sì sí àṣìṣe.”** Halo 2 mú ayẹyẹ ìṣètò kúrò, ṣùgbọ́n bí circuit tó wà lẹ́yìn proof ṣe lágbára ni proof ṣe lágbára tó. Àìlera 2026 wà nínú ìmúṣẹ circuit Orchard.
- **“Sísanwó sí Àdírẹ́sì Àpapọ̀ àtijọ́ mi máa fi owó sínú Púùlù tí a ti ti pa.”** Àpò Owó òde òní máa ń fi Ìsanwó fún olùgbà Orchard ránṣẹ́ sínú Púùlù Ironwood.

## Àlàyé Àwọn Ọ̀rọ̀

| Ọ̀rọ̀ | Ìtumọ̀ Rọrùn |
|---|---|
| Action | Ìná kan àti àbájáde kan tí a ṣàkóso gẹ́gẹ́ bí ẹyọ kan; ẹ̀gbẹ́ èyíkéyìí lè jẹ́ àròsọ |
| Bundle | Gbogbo àwọn ìgbésẹ̀ Orchard inú Ìṣípò Owó kan, pẹ̀lú proof kan àti Àmì-ìfọwọ́sí Kíríptógíràfì ìdè kan |
| Dummy note | Ẹyọ-owó tí iye rẹ̀ jẹ́ òdo, tí ó ń kún ìdajì ìgbésẹ̀ kan kí ìrísí gidi Ìṣípò Owó náà lè wà ní ìkọ̀kọ̀ |
| Nullifier | Àmì àrà ọ̀tọ̀ tí a tẹ̀ jáde nígbà tí a bá ná Ẹyọ-owó kan, kí a má bàa ná Ẹyọ-owó kan náà lẹ́ẹ̀mejì |
| Anchor | Gbòngbò igi commitment Ẹyọ-owó tí proof ìdìpọ̀ kan ń tọ́ka sí |
| Pallas and Vesta | Àwọn ìyípo méjì tí ó wà lẹ́yìn Orchard: Pallas fún àwọn kọ́kọ́rọ́ àti Ẹyọ-owó, Vesta fún proofs |
| Sinsemilla | Ìṣẹ́ hash tí kò náni láti ṣírò nínú àwọn circuit 2 Halo |
| Spend-only | Púùlù tí owó lè jáde kúrò nínú rẹ̀, ṣùgbọ́n tí kò lè wọ inú rẹ̀ |

## Àwọn Ìbéèrè Tí A Máa Ń Béèrè

Ṣé àwọn ènìyàn ṣì lè sanwó sí Àdírẹ́sì Àpapọ̀ mi? Béẹ̀ ni. Àwọn olùgbà jẹ́ ti ìlànà Orchard, nítorí náà Àpò Owó tó ń ṣe àtìlẹ́yìn fún NU6.3 máa ń fi Ìsanwó fún olùgbà Orchard rẹ ránṣẹ́ sínú Púùlù Ironwood, Àpò Owó rẹ sì máa ń rí i pẹ̀lú viewing key ìwọlé kan náà. Máa ṣe àtúnṣe sí Àpò Owó rẹ.

Ṣé Àṣírí máa ń ní ipa nígbà tí owó bá jáde kúrò ní Orchard? Gbogbo ìgbà tí owó bá jáde kúrò ní Orchard, iye rẹ̀ máa ń hàn lórí chain, ibikíbi tí owó náà bá lọ. Iye gbogbogbòò yẹn ni turnstile ń kà. Àwọn Àpò Owó tó ń tẹ̀lé [ZIP 318](https://zips.z.cash/zip-0318) máa ń pín ìṣípadà owó sí àwọn Ẹyọ-owó iye tí a ti pinnu, wọ́n sì máa ń fi wọ́n ránṣẹ́ kọjá lọ́tọ̀ọ̀tọ̀ nínú àwọn Ìṣípò Owó ní àkókò ọ̀tọ̀ọ̀tọ̀, èyí tó mú kí ó ṣòro sí i láti rí ìwọ̀ntúnwọ̀nsì gbogbo rẹ̀. Olùránṣẹ́ àti olùgbà ṣì wà ní ìkọ̀kọ̀. Wo [Turnstile](../zcash-tech/the-turnstile) àti [Viewing Keys](../zcash-tech/viewing-keys).

Kí ló dé tí Orchard kò fi nílò trusted setup? Groth16, tí Sapling ń lò, nílò ọ̀wọ̀n ìtọ́kasí tí a ṣètò: àkójọpọ̀ àwọn pàrámítà tó ní àṣírí tí a fi pamọ́ sínú rẹ̀, tí ayẹyẹ kan sì gbọ́dọ̀ pa run. Halo 2 kò lò ó, nítorí náà kò sí irú àṣírí bẹ́ẹ̀.

Ṣé Orchard àti Halo 2 jẹ́ ohun kan náà? Rárá. Orchard ni ìlànà tí a dáàbò bò: àwọn Ẹyọ-owó, kọ́kọ́rọ́, Àdírẹ́sì àti àwọn òfin fún lílo wọn. Halo 2 ni ètò ṣíṣe proof tí Orchard ń lò láti fi hàn pé Ìṣípò Owó kan tẹ̀lé àwọn òfin wọ̀nyẹn.

Ṣé Orchard rọ́pò Sapling? Kò rọ́pò rẹ̀ pátápátá. Sapling jẹ́ Púùlù ọ̀tọ̀ tí ó ṣì ń ṣiṣẹ́, tí ó sì ṣì ń gba owó. ZIP 224 béèrè lọ́wọ́ àwọn Àpò Owó láti gbé owó àwọn olùlò wọn sínú Orchard; láti ìgbà NU6.3, ipa yẹn ti jẹ́ ti Ironwood.

## Ṣàyẹ̀wò Òye Rẹ

Olùṣàwárí Búlọ́ọ̀kù kan fi Ìṣípò Owó kan hàn tí ìdìpọ̀ Orchard rẹ̀ ní ìgbésẹ̀ mẹ́rin. Ṣé olùránṣẹ́ náà sanwó fún ènìyàn mẹ́rin?

<details>
<summary>Ìdáhùn</summary>

Kò dájú. Ìgbésẹ̀ kọ̀ọ̀kan so ìná owó tó lè jẹ́ àròsọ kan pọ̀ mọ́ àbájáde tó lè jẹ́ àròsọ kan, Àpò Owó sì máa ń fi àwọn Ẹyọ-owó àròsọ kún ìdìpọ̀. Ìgbésẹ̀ mẹ́rin lè jẹ́ Ìsanwó kan pẹ̀lú owó àyípadà, àwọn yòókù sì jẹ́ àfikún lásán. Proof Halo 2 kan bo gbogbo ìgbésẹ̀ mẹ́rin náà, àwọn iye owó àti àwọn olùgbà sì wà ní ìṣàmìpamọ́.
</details>

### Àwọn Ohun Èlò

- [ZIP 224: Orchard Ìlànà Tí A Dáàbò Bò](https://zips.z.cash/zip-0224)
- [ZIP 225: Ọ̀nà Ìṣètò Ìṣípò Owó Ẹ̀yà 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Àwọn Àdírẹ́sì Àpapọ̀ àti Àwọn Viewing Key Àpapọ̀](https://zips.z.cash/zip-0316)
- [ZIP 32: Àwọn Àpò Owó Ìpinnu Ìpele Gíga Tí A Dáàbò Bò](https://zips.z.cash/zip-0032)
- [ZIP 229: Ọ̀nà Ìṣètò Ìṣípò Owó Ẹ̀yà 6](https://zips.z.cash/zip-0229), tó ṣàlàyé …“ìlànà Orchard”… , …“Púùlù Orchard”… àti …“Púùlù Ironwood”…
- [ZIP 2006: Dídínà Àwọn Ìgbéwọlé Sínú Púùlù Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: NU6.3 Àwọn Àbájáde Fún Àwọn Àpò Owó](https://zips.z.cash/zip-0326)
- [Zcash Àlàyé Ìlànà](https://zips.z.cash/protocol/protocol.pdf)
- [Ìwé Orchard (àwọn àkọsílẹ̀ ìpìlẹ̀)](https://zcash.github.io/orchard/)
- [Ìwé Halo 2](https://zcash.github.io/halo2/)

### Wo pẹ̀lú

- [Àwọn Púùlù Tí A Dáàbò Bò](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Turnstile](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Ṣíṣe àwòrán àwọn Àdírẹ́sì Zcash](../guides/visualizing-zcash-addresses)

---

## Àwọn Ojú-ewé Tó Jọmọ́

- [Sapling](./Sapling.md) — èyí ni àpẹẹrẹ tí a fi ṣe ìlànà tí a dáàbò bò Orchard
- [NU5](./NU5.md) — ìgbéga tó mú Orchard ṣiṣẹ́
- [Halo](./Halo.md) — ètò ṣíṣe proof tó wà lẹ́yìn proofs Orchard
- [Ironwood](./Ironwood.md) — Púùlù tí ó ń lo ìlànà Orchard báyìí
- [Ṣíṣàwárí Àwọn Ìsanwó Tí A Dáàbò Bò](./Detecting_Shielded_Payments.md) — ìṣíṣí ìkọ̀kọ̀ ìdánwò àti àwọn Àdírẹ́sì onírúurú ní lílò.
