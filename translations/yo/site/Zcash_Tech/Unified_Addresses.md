[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Ìjẹ́risi Àdírẹ́sì Ìṣọ̀kan (Unified Address) (ZIP 316)

## Ní ṣókí

- Àdírẹ́sì Ìṣọ̀kan (UA) jẹ́ ọ̀gbọ̀n ọ̀rọ̀ kan tó ní olùgbà kan tàbí jù bẹ́ẹ̀ lọ: Gbangba, Sapling, tàbí Orchard.
- Ṣíṣe ìtúpalẹ̀ nílò ìgbésẹ̀ mẹ́rin: Bech32m, ìyípadà F4Jumble sí ipò àkọ́kọ́, àyẹ̀wò fífọ́ ààyè, àti ìtúpalẹ̀ àwọn olùgbà.
- Ọ̀gbọ̀n ọ̀rọ̀ kan lè ṣeé túpalẹ̀ síbẹ̀, síbẹ̀ ó lè jẹ́ aláìlábàwọ́n. ZIP 316 ṣàkọsílẹ̀ àwọn òfin tí gbogbo sọ́fítíwè tó ń lò ó gbọ́dọ̀ mú ṣẹ.
- Àwọn àdírẹ́sì tó bẹ̀rẹ̀ pẹ̀lú `u1` tẹ̀lé Revision 0 ti ZIP 316, èyí tó wà ní ipò Ìṣiṣẹ́. Revision 2 fi àwọn ìpele `zu` àti `tu` kún un, ó sì ṣì jẹ́ Àkọ́kọ́ Àbá (Draft) ní oṣù December 2026.
- Kò sí irú olùgbà Ironwood. Láti ìgbà NU6.3, àwọn Àpò Owó ń fi Ìsanwó fún olùgbà Orchard ránṣẹ́ sí Púùlù Ironwood.

## Àlàyé Pàtàkì

Èyí jẹ́ ìtọ́sọ́nà ìkẹ́kọ̀ọ́. Kò ní ètò ìtúpalẹ̀ àdírẹ́sì tàbí ilé-ìkàwé ìsanwó nínú. Fún ohunkóhun tó bá ń bójú tó owó gidi, tẹ̀lé [ZIP 316](https://zips.z.cash/zip-0316) kí o sì lo àwọn ètò tí a ń tọ́jú, tí a so mọ́ ìsàlẹ̀ yìí.

### Ìdí tí ṣíṣe ìtúpalẹ̀ Bech32m kò fi tó

A kọ Àdírẹ́sì Ìṣọ̀kan ní Bech32m, ṣùgbọ́n a ti da àwọn báìtì inú rẹ̀ rú. Kí a tó ṣe ìyípadà ìkọ̀wé, ZIP 316 máa ń lo àyípadà tí a lè yí padà, tí à ń pè ní **F4Jumble**, sí gbogbo ẹrù dátà náà. Ìyípadà èyíkéyìí sí ẹrù dátà náà máa ń ní ipa lórí gbogbo rẹ̀.

Èyí ń dáàbò bo kúrò lọ́wọ́ ìkọlù méjì. Nínú ọ̀kan, ẹni tó kọlu máa ń dá àdírẹ́sì kan tí ó bá tìrẹ mu ní àwọn lẹ́tà àkọ́kọ́ àti ìkẹyìn. Nínú èkejì, ẹni tó kọlu máa ń yí àdírẹ́sì rẹ padà kí ó ṣì lè ṣeé túpalẹ̀, ṣùgbọ́n kí olùgbà rẹ̀ tí a dáàbò bò sọnù. F4Jumble mú kí àwọn ìkọlù méjèèjì wọ̀nyí ná owó púpọ̀ sí i.

Ààbò náà máa ń ṣiṣẹ́ kìkì bí sọ́fítíwè rẹ bá ṣe gbogbo ìgbésẹ̀ àti àyẹ̀wò ìtúpalẹ̀.

### Ìgbésẹ̀ 1: Tú Bech32m sílẹ̀ kí o sì ṣàyẹ̀wò Nẹ́tíwọ́ọ̀kì

- Ka apá tí ènìyàn lè kà (HRP), ọ̀rọ̀ tó wà ṣáájú `1` tó gbẹ̀yìn. Fún Revision 0, ó jẹ́ `u` lórí Mainnet àti `utest` lórí Testnet. Àwọn àdírẹ́sì Mainnet máa ń bẹ̀rẹ̀ pẹ̀lú `u1`.
- Ṣàyẹ̀wò àpapọ̀ ìjẹ́risi Bech32m. Kọ àwọn ọ̀gbọ̀n ọ̀rọ̀ tí àpapọ̀ ìjẹ́risi wọn jẹ́ ti Bech32 nìkan sílẹ̀.
- Kọ àwọn ọ̀gbọ̀n ọ̀rọ̀ tí wọ́n da lẹ́tà ńlá àti kékeré pọ̀ sílẹ̀.
- Pa ààlà lẹ́tà 90 ti ìlànà Bech32 àtilẹ̀wá rẹ́, nítorí pé àwọn Àdírẹ́sì Ìṣọ̀kan sábà máa ń gùn ju bẹ́ẹ̀ lọ.
- Yí àwọn iye 5-bit padà sí àwọn báìtì 8-bit. Gbogbo àwọn báìtì tó ṣẹ́ kù gbọ́dọ̀ jẹ́ òdo, kò sì gbọdọ̀ ju mẹ́rin lọ.

### Ìgbésẹ̀ 2: Yí F4Jumble padà sí ipò àkọ́kọ́

F4Jumble jẹ́ ìkọ́lé Feistel tó ní ìyípo mẹ́rin, tí a gbé ka iṣẹ́ ìṣírò hash BLAKE2b.

- **Gígùn ẹrù dátà:** ZIP 316 gba báìtì 38 sí 4,194,368. Revision 0 kọ́kọ́ ṣètò pé gígùn tó kéré jù jẹ́ báìtì 48; a gba èyíkéyìí nínú àwọn gígùn tó kéré jù wọ̀nyí fún àdírẹ́sì Revision 0.
- **Pínpín:** apá òsì jẹ́ báìtì `min(64, floor(length / 2))`; ìyókù ni apá ọ̀tún.
- **Àwọn iṣẹ́ hash:** G àti H máa ń lo àwọn ìpele ìsọdi `UA_F4Jumble_G` àti `UA_F4Jumble_H`, tí nọ́ńbà ìyípo àti, fún G, nọ́ńbà àkọsílẹ̀ báìtì kan máa ń tẹ̀ lé.
- **Tẹ̀lé ọ̀nà:** Ìyípadà ìkọ̀wé máa ń ṣiṣẹ́ G(0), H(0), G(1), H(1). Ìtúpalẹ̀ máa ń ṣiṣẹ́ H(1), G(1), H(0), G(0).

### Ìgbésẹ̀ 3: Ṣàyẹ̀wò kí o sì yọ fífọ́ ààyè kúrò

Kí a tó da àwọn báìtì rú, ètò ìyípadà ìkọ̀wé máa ń fi báìtì 16 kún ìparí rẹ̀: HRP ní ASCII lẹ́tà kékeré, tí a fi báìtì òdo kún.

- Fi àwọn báìtì 16 tó gbẹ̀yìn wé fífọ́ ààyè tí o retí fún HRP láti ìgbésẹ̀ 1.
- Bí wọn kò bá dọ́gba, kọ àdírẹ́sì náà sílẹ̀; bí wọ́n bá dọ́gba, yọ wọ́n kúrò.

### Ìgbésẹ̀ 4: Tú àwọn ohun èlò náà palẹ̀

Àwọn báìtì tó ṣẹ́ kù jẹ́ àkójọ àwọn ohun èlò `(typecode, length, content)`. Àwọn odidi compactSize fún kóòdù irú àti gígùn máa ń gba báìtì kan fún àwọn iye kékeré. Àwọn méjèèjì gbọ́dọ̀ jẹ́ `0x2000000` tàbí kí wọ́n kéré sí i. Kọ àwọn iye tó tóbi jù bẹ́ẹ̀ lọ sílẹ̀.

| Kóòdù irú | Olùgbà | Gígùn àkóónú |
|---|---|---|
| `0x00` | Gbangba (P2PKH) | báìtì 20 |
| `0x01` | Gbangba (P2SH) | báìtì 20 |
| `0x02` | Sapling | báìtì 43 |
| `0x03` | Orchard | báìtì 43 |

Ṣàyẹ̀wò pé gígùn olùgbà kọ̀ọ̀kan tí a mọ̀ bá tábìlì mu. Kọ àwọn ohun èlò tí a gé kúrú àti àwọn báìtì àfikún ní ìparí sílẹ̀.

### Olùgbà wo ni a ó sanwó sí

Olùránṣẹ́ gbọ́dọ̀ lo irú olùgbà tí ó fẹ́ràn jù lọ nínú àwọn tí ó lè lò: Orchard, lẹ́yìn náà Sapling, lẹ́yìn náà Gbangba. ZIP 316 kò gba àwọn olùlò láàyè láti yí ìtòlẹ́sẹẹsẹ yìí padà àyàfi nínú àwọn ìdánwò tí wọ́n ti yàn láti kópa nínú rẹ̀.

Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì méjì ló ń nípa lórí ohun tó máa ṣẹlẹ̀ lẹ́yìn náà:

- **NU6.3 (July 28, 2026).** Ìsanwó sí olùgbà Orchard òde gbọ́dọ̀ lọ sí Púùlù Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Ọ̀nà ìkọ́lé àdírẹ́sì náà kò yí padà.
- **NU8 (December 17, 2026).** Kò sí iye tuntun tó lè wọ Púùlù Sapling, nítorí náà àwọn Àpò Owó lè pèsè owó fún àbájáde Sapling kìkì láti inú àwọn Ẹyọ-owó Sapling. Ó yẹ kí àwọn Àpò Owó tún jáwọ́ fífi àwọn olùgbà Sapling sínú Àdírẹ́sì Ìṣọ̀kan tuntun ([ZIP 219](https://zips.z.cash/zip-0219)).

### Àwọn òfin ìkọ̀sílẹ̀ fún àwọn àdírẹ́sì `u1`

Kọ gbogbo àdírẹ́sì náà sílẹ̀ bí èyíkéyìí nínú àwọn ohun wọ̀nyí bá jẹ́ òótọ́:

- **Kò sí olùgbà tí a dáàbò bò.** Àdírẹ́sì Revision 0 nílò ó kéré tán olùgbà Sapling tàbí Orchard kan. Ohun èlò tí a kò mọ̀ kò kà sí.
- **Àwọn kóòdù irú tó tún ara wọn ṣe.** Kóòdù irú kọ̀ọ̀kan lè fara hàn lẹ́ẹ̀kan ṣoṣo.
- **Ìtòlẹ́sẹẹsẹ tí kò tọ́.** Àwọn ohun èlò gbọ́dọ̀ tẹ̀lé ìtòlẹ́sẹẹsẹ kóòdù irú láti kékeré sí ńlá.
- **Olùgbà Gbangba méjì.** Àdírẹ́sì lè ní P2PKH tàbí P2SH, ṣùgbọ́n kò lè ní àwọn méjèèjì.
- **Àkóónú tí kò bófin mu.** Olùgbà kọ̀ọ̀kan tí a mọ̀ gbọ́dọ̀ bá àwọn òfin ìkọ́lé tirẹ̀ mu.
- **Ìṣètò tí kò tọ́.** Èyí kan fífọ́ ààyè tí kò tọ́, gígùn tí kò tọ́, àwọn ohun èlò tí a gé kúrú, àti àwọn báìtì tó ṣẹ́ kù ní ìparí.
- **Kóòdù irú tí a GBỌ́DỌ̀ lóye.** A kò gbọ́dọ̀ lo àwọn ohun èlò láti `0xE0` sí `0xFC` nínú àdírẹ́sì Revision 0, kódà bí sọ́fítíwè rẹ bá mọ ìtumọ̀ wọn.

Má ṣe kọ àwọn ohun èlò mìíràn tí o kò mọ̀ sílẹ̀. Òfin yìí jẹ́ kí àwọn Àpò Owó àtijọ́ lè ka àwọn àdírẹ́sì tó ní àwọn irú olùgbà tuntun nínú.

### Àwọn ohun èlò metadata

A fi àwọn kóòdù irú láti `0xC0` sí `0xFC` sọ́tọ̀ fún metadata, èyí tó jẹ́ ìwífún tí kì í ṣe olùgbà. Olùránṣẹ́ kò gbọ́dọ̀ yan ohun èlò metadata gẹ́gẹ́ bí ibi tí yóò ti sanwó.

| Kóòdù irú | Ìtumọ̀ | Ohun tí a ó ṣe nínú àdírẹ́sì |
|---|---|---|
| `0xC0` | Gíga ọjọ́ ìbí, fún àwọn kọ́kọ́rọ́ wíwo nìkan | Foju kọ ọ́ |
| `0xC1`, `0xC2` | Dátà ìyọrí kọ́kọ́rọ́, fún àwọn kọ́kọ́rọ́ wíwo kíkún nìkan | Foju kọ wọ́n |
| `0xC3` sí `0xDF` | Kò tíì yan | Foju kọ wọ́n |
| `0xE0` | Gíga ìparí àkókò àdírẹ́sì | Fún Revision 2 nìkan: lò ó, tàbí kọ àdírẹ́sì náà sílẹ̀ |
| `0xE1` | Àkókò ìparí àdírẹ́sì | Fún Revision 2 nìkan: lò ó, tàbí kọ àdírẹ́sì náà sílẹ̀ |
| `0xE2` | Ìṣètò ìbámu atọ́ka post-quantum, fún àwọn kọ́kọ́rọ́ wíwo nìkan | A kò gbọ́dọ̀ lò ó nínú àdírẹ́sì |
| `0xE3` sí `0xFC` | Kò tíì yan | Kọ àdírẹ́sì náà sílẹ̀ |

### Ohun tí Revision 2 yí padà

Revision 2 ti ZIP 316 jẹ́ Àkọ́kọ́ Àbá (Draft), nítorí náà àwọn kúlẹ̀kúlẹ̀ lè yí padà. A ti fagilé Revision 1.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Ìpele Mainnet | `u1` | `zu1` | `tu1` |
| Àwọn olùgbà Gbangba | Àṣàyàn | A kò gbà á | A gbà á |
| Olùgbà tí a dáàbò bò jẹ́ dandan | Béẹ̀ ni | Ní ìṣe, béẹ̀ ni | Rárá |
| Metadata ìparí àkókò | A kò gbà á | A gbà á | A gbà á |

Àwọn ìpele tuntun náà jẹ́ kí ènìyàn lè mọ̀ láti inú àwọn lẹ́tà àkọ́kọ́ bóyá àdírẹ́sì kan lè gba owó Gbangba.

NU8 tún gbé àwọn àbájáde Gbangba tí àwọn ìfọwọ́sí post-quantum (PQ) dáàbò bò kalẹ̀. [ZIP 273](https://zips.z.cash/zip-0273), tó tún jẹ́ Àkọ́kọ́ Àbá (Draft), fún wọn ní kóòdù irú olùgbà ìgbà díẹ̀ `0x04` pẹ̀lú báìtì àkóónú 33. Àwọn olùṣẹ̀dá lè fi í sínú àdírẹ́sì `tu` nìkan, yálà fúnra rẹ̀ tàbí papọ̀ mọ́ olùgbà Orchard. Fún àwọn àdírẹ́sì ààlà (ìfọwọ́sí ọ̀pọ̀lọpọ̀) ZIP 48, olùgbà PQ gbọ́dọ̀ jẹ́ olùgbà kan ṣoṣo.

### Ìmọ̀ràn fún àwọn Olùdàgbàsókè Sọ́fítíwè

- **Lo àwọn ilé-ìkàwé tí a ń tọ́jú fún owó gidi.** Fún ohun èlò wẹ́ẹ̀bù, ronú nípa ṣíṣe crate Rust `zcash_address` sí WebAssembly dípò kí o kọ ètò ìtúpalẹ̀ sínú JavaScript.
- **Fi àwọn olùgbà tí a túpalẹ̀ wé ara wọn.** Ọ̀gbọ̀n ọ̀rọ̀ Àdírẹ́sì Ìṣọ̀kan méjì tó yàtọ̀ lè ní olùgbà kan náà, nítorí náà fífi àwọn ọ̀gbọ̀n ọ̀rọ̀ wéra nìkan lè mú kí ìbámu kan má ṣe hàn.
- **Fi apá tó tó ti àdírẹ́sì hàn.** Bí o bá gé Àdírẹ́sì Ìṣọ̀kan kúrú lórí ìbòjú, ZIP 316 béèrè pé kí ó kéré tán ní àwọn àmì 20 àkọ́kọ́.
- **Dán án wò pẹ̀lú àwọn àpẹẹrẹ ìdánwò òṣìṣẹ́.** Ka ètò ìtúpalẹ̀ tí o kọ fúnra rẹ sí iṣẹ́ ìkẹ́kọ̀ọ́ títí yóò fi kọjá àwọn àpẹẹrẹ ìdánwò wọ̀nyí.

### Ìwé-ìtumọ̀

| Ọ̀rọ̀ | Ìtumọ̀ |
|---|---|
| Unified address (UA) | Ọ̀gbọ̀n ọ̀rọ̀ àdírẹ́sì kan tó ní olùgbà kan tàbí jù bẹ́ẹ̀ lọ |
| Receiver | Dátà tí a nílò láti sanwó fún ẹnìkan nípasẹ̀ ìlànà pàtó kan |
| Item | Àkọsílẹ̀ kan nínú Àdírẹ́sì Ìṣọ̀kan: olùgbà tàbí apá kan ti metadata |
| Typecode | Nọ́ńbà tó ń dá irú ohun èlò kan mọ̀ |
| Consumer | Sọ́fítíwè tó ń ka àdírẹ́sì kan, bíi Àpò Owó tó ń fi owó ránṣẹ́ |
| Producer | Sọ́fítíwè tó ń ṣẹ̀dá àdírẹ́sì kan |
| HRP | Apá tí ènìyàn lè kà, ìpele tó ń sọ irú àdírẹ́sì àti nẹ́tíwọ́ọ̀kì |
| Bech32m | Ìkọ̀wé ọ̀rọ̀ tí a lò fún àwọn ọ̀gbọ̀n ọ̀rọ̀ Àdírẹ́sì Ìṣọ̀kan |
| F4Jumble | Ìgbésẹ̀ dídà tí a lè yí padà, tó ń dáàbò bo Àdírẹ́sì Ìṣọ̀kan kúrò lọ́wọ́ ìyípadà àìfẹ́ |
| Malleability | Agbára láti yí àdírẹ́sì kan padà sí àdírẹ́sì mìíràn tó ṣì bófin mu láìsí àwọn kọ́kọ́rọ́ onílé rẹ̀ |

## Àwòrán Ọkàn / Àfiwé

Rò pé Àdírẹ́sì Ìṣọ̀kan dà bí àpò ìwé tí a fi èdìdì dì, tí ó ní ọ̀pọ̀ káàdì oní àmì nínú. Káàdì kọ̀ọ̀kan jẹ́ ọ̀nà mìíràn láti sanwó fún ẹni kan náà.

Kí o tó lò ó, ṣí àpò ìwé náà (Bech32m), tún àwọn ohun tó wà nínú rẹ̀ tí a da rú ṣètò (F4Jumble), ṣàyẹ̀wò èdìdì náà (fífọ́ ààyè), kí o sì ka àwọn káàdì náà (àwọn olùgbà). Bí èdìdì náà bá já tàbí káàdì kan bá fara hàn lẹ́ẹ̀mejì, kọ gbogbo àpò ìwé náà sílẹ̀.

## Àwọn Àṣìṣe Tó Wọ́pọ̀

- **Dídúró lẹ́yìn Bech32m.** Àpapọ̀ ìjẹ́risi tó bófin mu kò sọ ohunkóhun nípa àwọn olùgbà tó wà nínú rẹ̀.
- **Sísọ pé ìtòlẹ́sẹẹsẹ kóòdù irú ni ìtòlẹ́sẹẹsẹ ìsanwó.** A máa ń tò àwọn ohun èlò láti kóòdù irú tó kéré jù sí èyí tó tóbi jù. Àwọn ààyò ìsanwó jẹ́ àkójọ ọ̀tọ̀ tí ó bẹ̀rẹ̀ pẹ̀lú Orchard.
- **Wíwá olùgbà Ironwood kan.** Olùgbà Orchard (`0x03`) bo àwọn Púùlù méjèèjì nítorí pé olùgbà jẹ́ apá ìlànà náà.
- **Lílo àwọn òfin Revision 2 fún àdírẹ́sì `u1`.** Metadata ìparí àkókò bófin mu kìkì pẹ̀lú àwọn ìpele `zu` àti `tu`.

## Àwọn Ohun Èlò

- [ZIP 316: Àwọn Àdírẹ́sì Ìṣọ̀kan àti Àwọn Kọ́kọ́rọ́ Wíwo Ìṣọ̀kan](https://zips.z.cash/zip-0316)
- [`zcash_address` crate](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) àti [àwọn àpẹẹrẹ ìdánwò àdírẹ́sì ìṣọ̀kan](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs) rẹ̀
- [`f4jumble` crate](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) àti [àwọn àpẹẹrẹ ìdánwò](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs) rẹ̀
- [ZIP 326: Àwọn Àbájáde NU6.3 fún Àwọn Àpò Owó](https://zips.z.cash/zip-0326) (Àkọ́kọ́ Àbá)
- [ZIP 219: Dídènà Fífi Iye Tuntun Kún Púùlù Iye Chain Sapling](https://zips.z.cash/zip-0219) (ipò Àkọ́kọ́ Àbá, ó ti ṣiṣẹ́ lórí Mainnet láti NU8)
- [ZIP 273: Ìlànà Gbangba Post-Quantum](https://zips.z.cash/zip-0273) (ipò Àkọ́kọ́ Àbá, ó ti ṣiṣẹ́ lórí Mainnet láti NU8)

## Àwọn Ojú-ewé Tó Jọmọ́

- [Àwọn Àdírẹ́sì Ìṣọ̀kan](/using-zcash/unified-addresses): ìtọ́sọ́nà fún olùlò, láìsí àwọn kúlẹ̀kúlẹ̀ ìkọ̀wé.
- [Zcash Àwọn Àdírẹ́sì](/zero-to-zero-knowledge/zcash-addresses): ìfáárà ìbẹ̀rẹ̀ fún àwọn irú àdírẹ́sì.
- [Ṣíṣe Àwòrán Zcash Àwọn Àdírẹ́sì](/guides/visualizing-zcash-addresses): àwọn àpẹẹrẹ Àdírẹ́sì Ìṣọ̀kan tó ní àwọn olùgbà ọ̀tọ̀ọ̀tọ̀.
- [Àwọn Kọ́kọ́rọ́ Wíwo](/zcash-tech/viewing-keys): àwọn kọ́kọ́rọ́ tó pín ìkọ̀wé ZIP 316.
- [Orchard](/zcash-tech/orchard): ìlànà tó wà lẹ́yìn olùgbà `0x03`.
- [Ironwood](/zcash-tech/ironwood): Púùlù tó ń gba àwọn ìsanwó wọ̀nyẹn báyìí.
- [NU8](/zcash-tech/nu8): Ìmúdójúìwọ̀n tó dá Sapling dúró kí iye tuntun má bàa wọlé.
