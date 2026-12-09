# Zero to Zero Knowledge: Àwọn Ọ̀rọ̀ Ìmúpadàbọ̀ Mnemonic

**Àkójọpọ̀:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Ọ̀rọ̀ Ìmúpadàbọ̀ mnemonic, tí a tún ń pè ní ọ̀rọ̀ ìmúpadàbọ̀, jẹ́ àkójọ àwọn ọ̀rọ̀ tó ń ṣe kóòdù àṣírí tí Àpò Owó ti ń lò láti dá gbogbo kọ́kọ́rọ́ rẹ̀ jáde. Ẹnikẹ́ni tó bá ní ọ̀rọ̀ náà ló ń ṣàkóso owó náà, ìdí nìyẹn tí ó fi jẹ́ ìpìlẹ̀ ìtọ́jú ara ẹni. Ojú-ewé yìí ṣàlàyé bí a ṣe ń dá ọ̀rọ̀ náà jáde, bí ó ṣe di kọ́kọ́rọ́ àti Àdírẹ́sì Kírípítò, àti bí o ṣe lè bójú tó o láìléwu.

## Kí ni ọ̀rọ̀ ìmúpadàbọ̀

Púpọ̀ jù lọ nínú Àpò Owó ń tẹ̀lé ìlànà **BIP-39**. Ọ̀rọ̀ náà bẹ̀rẹ̀ láti inú dátà àìròtẹ́lẹ̀, tí a ń pè ní entropy. Bí entropy ṣe pọ̀ tó, bẹ́ẹ̀ ni ọ̀rọ̀ náà ṣe lágbára sí i:

| Entropy | Checksum | Ọ̀rọ̀ |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 tún ṣàlàyé àwọn gígùn tó wà láàárín àwọn wọ̀nyí. Ọ̀pọ̀lọpọ̀ Àpò Owó Zcash máa ń lo ọ̀rọ̀ 24; yẹ Àpò Owó rẹ wò láti mọ gígùn tí ó dá jáde.

## Bí a ṣe ń dá ọ̀rọ̀ 12 jáde

1. **Dá entropy jáde.** Àpò Owó ń mú bits 128 jáde láti orísun àìròtẹ́lẹ̀ tó ní ààbò.
2. **Fi checksum kún un.** Ó ń ṣe hash entropy náà pẹ̀lú SHA-256, ó sì ń fi bits 4 àkọ́kọ́ ti hash náà kún un. Checksum náà ń jẹ́ kí Àpò Owó lè rí ọ̀pọ̀lọpọ̀ àṣìṣe títẹ̀ nígbà tí o bá ń mú un padà bọ̀ sípò.
3. **Pín sí àwùjọ bits 11.** Bits 132 náà (128 + 4) pín sí àwùjọ méjìlá ti bits 11.
4. **Sọ wọ́n di ọ̀rọ̀.** Àwùjọ kọ̀ọ̀kan jẹ́ nọ́mbà láti 0 sí 2047, èyí tó ń yan ọ̀rọ̀ kan nínú àkójọ ọ̀rọ̀ BIP-39 tó ní ọ̀rọ̀ 2,048 gan-an. Àkójọ ọ̀rọ̀ wà ní ọ̀pọ̀ èdè.

Èyí máa ń yọrí sí ọ̀rọ̀ tí ènìyàn lè kà, tí a lè kọ sílẹ̀, tí a sì lè tún tẹ̀ wọlé.

## Láti ọ̀rọ̀ sí irúgbìn, lẹ́yìn náà sí àwọn Àdírẹ́sì Kírípítò

1. **Ọ̀rọ̀ sí irúgbìn.** BIP-39 ń na ọ̀rọ̀ náà di irúgbìn byte 64 (bits 512) pẹ̀lú PBKDF2 (HMAC-SHA512, ìyípo 2,048). A lè fi ọ̀rọ̀ àfikún aṣàyàn kún un; ọ̀rọ̀ àfikún mìíràn máa ń mú Àpò Owó tó yàtọ̀ pátápátá jáde.
2. **Irúgbìn sí kọ́kọ́rọ́ ọ̀gá.** Fún Zcash, ZIP 32 ń mú kọ́kọ́rọ́ ọ̀gá àti kóòdù chain jáde láti inú irúgbìn náà nípa lílo BLAKE2b. Kóòdù chain náà ń jẹ́ kí Àpò Owó lè mú àwọn kọ́kọ́rọ́ ọmọ jáde ní ìtòlẹ́sẹẹsẹ ìpele.
3. **Àwọn kọ́kọ́rọ́ sí àwọn Àdírẹ́sì Kírípítò.** Láti inú spending key kọ̀ọ̀kan, Àpò Owó ń mú àwọn viewing key tó bá a mu jáde àti iye Àdírẹ́sì ìsanwó tó bá nílò.

Ìdáṣẹ̀dá kọ́kọ́rọ́ jẹ́ ohun tí a lè sọ tẹ́lẹ̀: ọ̀rọ̀ kan náà máa ń mú àwọn kọ́kọ́rọ́ kan náà jáde ní gbogbo ìgbà, ní ìtòlẹ́sẹẹsẹ kan náà. Èyí ló ń jẹ́ kí ìmúpadàbọ̀ ṣeé ṣe lórí Àpò Owó èyíkéyìí tó bá bá a mu.

## Àwọn àbùdá pàtó ti Zcash

ZIP 32 ń ṣàlàyé bí a ṣe ń mú àwọn kọ́kọ́rọ́ jáde ní ìtòlẹ́sẹẹsẹ ìpele fún àwọn Púùlù Tí a dáàbò bò ti Zcash. Nítorí pé a ń mú àwọn kọ́kọ́rọ́ jáde nínú igi kan, a lè fi àṣẹ **wiwo** àti **lílo owó** lé ẹlòmíràn lọ́wọ́ lọ́tọ̀ọ̀tọ̀ fún apá kan igi náà láìfihàn irúgbìn ọ̀gá náà. Láti inú spending key, Àpò Owó ń mú àwọn wọ̀nyí jáde:

- **full viewing key**, tó ń rí àwọn Ìṣípò Owó tó ń wọlé àti tó ń jáde,
- **incoming viewing key**, tó ń rí àwọn Ìṣípò Owó tó ń wọlé nìkan,
- àkójọ **Àdírẹ́sì ìsanwó** fún àwọn Púùlù Sapling àti Orchard.

Àpò Owó tún ń mú àwọn Àdírẹ́sì *abẹ́nú* jáde fún iṣẹ́ tiwọn, bíi gbígba owó àtúnpadà tàbí dídáàbò bo owó Gbangba láìfọwọ́sí, lọ́tọ̀ sí àwọn Àdírẹ́sì tí o fún àwọn olùránṣẹ́.

## Ọjọ́ ìbí Àpò Owó

Àpò Owó Zcash gbọ́dọ̀ ṣàyẹ̀wò blockchain láti rí àwọn Ẹyọ-owó rẹ. **Gíga ọjọ́ ìbí** ni Búlọ́ọ̀kù tí a dá Àpò Owó náà sílẹ̀. Pa á mọ́ pẹ̀lú ọ̀rọ̀ náà: mímú un padà bọ̀ sípò pẹ̀lú ọjọ́ ìbí tó tọ́ máa ń yẹra fún ṣíṣàyẹ̀wò gbogbo chain náà, ṣùgbọ́n lílo ọjọ́ ìbí tó pẹ́ jù lè mú kí àwọn owó sọnù.

## Bí o ṣe lè bójú tó ọ̀rọ̀ ìmúpadàbọ̀ láìléwu

- **Kọ ọ́ sórí bébà tàbí irin** kí o sì tọ́jú rẹ̀ láìsí ìsopọ̀ Íńtánẹ́ẹ̀tì, ní ibi ààbò ju ọ̀kan lọ.
- **Má ṣe pín in fún ẹnikẹ́ni rárá**, má ṣe tẹ̀ ẹ́ sínú ojú-òpó wẹ́ẹ̀bù, má sì ṣe fi ránṣẹ́ gẹ́gẹ́ bí ìfiránṣẹ́. Kò sí ẹgbẹ́ Àpò Owó tàbí aṣojú àtìlẹ́yìn tó nílò rẹ̀.
- **Má ṣe tọ́jú rẹ̀ rárá** sínú fọ́tò, ètò àkọsílẹ̀ tàbí ibi ìpamọ́ àwọsánmọ̀.
- **Dán ẹ̀dà àtìlẹ́yìn wò** nípa mímú un padà bọ̀ sípò sínú Àpò Owó tuntun pẹ̀lú iye kékeré kí o tó gbẹ́kẹ̀ lé e.
- **Dáàbò bo ọ̀rọ̀ àfikún náà** lọ́tọ̀ bí o bá ń lò ó; pípàdánù rẹ̀ túmọ̀ sí pípàdánù owó náà.

## Àwọn ìwé míì láti kà

- [ZIP 32: Àwọn Àpò Owó Ìpinnu Àdáṣe Tí a dáàbò bò ní Ìtòlẹ́sẹẹsẹ Ìpele](https://zips.z.cash/zip-0032)
- [Zcash Ìlànà Ìṣiṣẹ́](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Kóòdù mnemonic fún ṣíṣẹ̀dá àwọn kọ́kọ́rọ́ ìpinnu àdáṣe](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Mímú owó padà bọ̀ sípò](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo àkójọpọ̀ náà
