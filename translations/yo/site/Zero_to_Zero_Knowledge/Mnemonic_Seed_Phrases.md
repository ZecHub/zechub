# Zero to Zero Knowledge: Ọ̀rọ̀ Ìmúpadàbọ̀ Mnemonic

**Ẹ̀ka:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Ọ̀rọ̀ Ìmúpadàbọ̀ mnemonic, tí a tún ń pè ní ọ̀rọ̀ ìmúpadàbọ̀, jẹ́ àkójọ àwọn ọ̀rọ̀ tó ń fi àṣírí tí Àpò Owó ti ń lo láti dá gbogbo kọ́kọ́rọ́ rẹ̀ sílẹ̀ hàn. Ẹnikẹ́ni tó bá ní ọ̀rọ̀ náà ló ń ṣàkóso owó náà, ìdí nìyẹn tí ó fi jẹ́ ìpìlẹ̀ fún ìtọ́jú ara ẹni. Ojú-ewé yìí ṣàlàyé bí a ṣe ń ṣẹ̀dá ọ̀rọ̀ náà, bí ó ṣe ń di kọ́kọ́rọ́ àti àwọn Àdírẹ́sì Kírípítò, àti bí a ṣe lè tọ́jú rẹ̀ láìléwu.

## Kí ni ọ̀rọ̀ Ìmúpadàbọ̀ jẹ́

Púpọ̀ Àpò Owó ń tẹ̀lé ìlànà **BIP-39**. Ọ̀rọ̀ náà bẹ̀rẹ̀ láti inú dátà àìròtẹ́lẹ̀, tí a ń pè ní entropy. Bí entropy ṣe pọ̀ tó, bẹ́ẹ̀ ni ọ̀rọ̀ náà ṣe lágbára sí i:

| Entropy | Àpapọ̀ ìṣàyẹ̀wò | Ọ̀rọ̀ |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 tún ṣàlàyé àwọn gígùn tó wà láàárín wọn. Ọ̀pọ̀ Àpò Owó Zcash máa ń lo ọ̀rọ̀ 24; ṣàyẹ̀wò Àpò Owó rẹ láti mọ gígùn tí ó ṣẹ̀dá.

## Bí a ṣe ń ṣẹ̀dá ọ̀rọ̀ ọ̀kànlá

1. **Ṣẹ̀dá entropy.** Àpò Owó ń mú bits 128 jáde láti orísun àìròtẹ́lẹ̀ tó ní ààbò.
2. **Fi àpapọ̀ ìṣàyẹ̀wò kún un.** Ó ń ṣe hash entropy náà pẹ̀lú SHA-256, ó sì ń fi bits 4 àkọ́kọ́ ti hash náà kún un. Àpapọ̀ ìṣàyẹ̀wò náà ń jẹ́ kí Àpò Owó lè mọ̀ ọ̀pọ̀ àṣìṣe títẹ̀ tí o bá ń mú un padà bọ̀ sípò.
3. **Pín sí ẹgbẹ́ bits 11.** Bits 132 náà (128 + 4) pín sí ẹgbẹ́ méjìlá, tí ọ̀kọ̀ọ̀kan ní bits 11.
4. **So mọ́ àwọn ọ̀rọ̀.** Ẹgbẹ́ kọ̀ọ̀kan jẹ́ nọ́ńbà láti 0 sí 2047, èyí tó yan ọ̀rọ̀ kan láti inú àkójọ ọ̀rọ̀ BIP-39 tí ó ní ọ̀rọ̀ 2,048 gan-an. Àwọn àkójọ ọ̀rọ̀ wà ní oríṣiríṣi èdè.

Èyí máa ń yọrí sí ọ̀rọ̀ tí ènìyàn lè kà, tí a lè kọ sílẹ̀, tí a sì lè tún tẹ̀ wọlé.

## Láti ọ̀rọ̀ sí irúgbìn sí àwọn Àdírẹ́sì Kírípítò

1. **Ọ̀rọ̀ sí irúgbìn.** BIP-39 ń mú ọ̀rọ̀ náà gùn sí irúgbìn bytes 64 (bits 512) pẹ̀lú PBKDF2 (HMAC-SHA512, ìyípo 2,048). A lè fi ọ̀rọ̀ àfikún àṣàyàn pọ̀ mọ́ ọn; ọ̀rọ̀ àfikún mìíràn máa ń ṣẹ̀dá Àpò Owó tó yàtọ̀ pátápátá.
2. **Irúgbìn sí kọ́kọ́rọ́ àkọ́kọ́.** Fún Zcash, ZIP 32 ń yọ kọ́kọ́rọ́ àkọ́kọ́ àti kóòdù chain jáde láti inú irúgbìn náà nípa lílo BLAKE2b. Kóòdù chain náà ń jẹ́ kí Àpò Owó lè yọ àwọn kọ́kọ́rọ́ ọmọ jáde ní ìtòlẹ́sẹẹsẹ onípele.
3. **Àwọn kọ́kọ́rọ́ sí àwọn Àdírẹ́sì Kírípítò.** Láti inú spending key kọ̀ọ̀kan, Àpò Owó máa ń yọ viewing key tó bá a mu àti iye Àdírẹ́sì Kírípítò ìsanwó tó bá nílò jáde.

Ṣíṣẹ̀dá kọ́kọ́rọ́ jẹ́ ohun tí a lè sọ tẹ́lẹ̀: ọ̀rọ̀ kan náà máa ń mú àwọn kọ́kọ́rọ́ kan náà jáde ní ìtòlẹ́sẹẹsẹ kan náà ní gbogbo ìgbà. Èyí ló mú kí ìmúpadàbọ̀ ṣeé ṣe lórí Àpò Owó èyíkéyìí tó bá bá a mu.

## Àwọn àbùdá pàtó sí Zcash

ZIP 32 ń ṣàlàyé bí a ṣe ń yọ kọ́kọ́rọ́ onípele jáde fún àwọn Púùlù tí a dáàbò bò ti Zcash. Nítorí pé a ń yọ àwọn kọ́kọ́rọ́ jáde nínú igi ìtòlẹ́sẹẹsẹ, a lè fi àṣẹ **wiwo** àti **lílo owó** lé àwọn ẹlòmíràn lọ́wọ́ lọ́tọ̀ fún apá kan nínú igi náà láìfi irúgbìn àkọ́kọ́ hàn. Láti inú spending key, Àpò Owó máa ń yọ àwọn wọ̀nyí jáde:

- **full viewing key**, tó ń rí àwọn Ìṣípò Owó tó ń wọlé àti tó ń jáde,
- **incoming viewing key**, tó ń rí àwọn Ìṣípò Owó tó ń wọlé nìkan,
- àkójọ **Àdírẹ́sì Kírípítò ìsanwó** fún àwọn Púùlù Sapling àti Orchard.

Àwọn Àpò Owó tún máa ń yọ àwọn Àdírẹ́sì Kírípítò *abẹ́nú* jáde fún iṣẹ́ tiwọn, bíi gbígba owó ìyípadà tàbí dídáàbò bo àwọn owó Gbangba láìfọwọ́sí, lọ́tọ̀ sí àwọn Àdírẹ́sì Kírípítò tí o ń fún àwọn olùránṣẹ́.

## Ọjọ́ ìbí Àpò Owó

Àpò Owó Zcash gbọ́dọ̀ ṣàyẹ̀wò blockchain láti wá àwọn Ẹyọ-owó rẹ. **Gíga ọjọ́ ìbí** ni Búlọ́ọ̀kù tí a dá Àpò Owó sílẹ̀ ní. Pa á mọ́ pẹ̀lú ọ̀rọ̀ Ìmúpadàbọ̀ náà: mímú un padà bọ̀ sípò pẹ̀lú ọjọ́ ìbí tó tọ́ yà ọ́ sílẹ̀ kúrò ní ṣíṣàyẹ̀wò chain náà láti ìbẹ̀rẹ̀, ṣùgbọ́n bí ọjọ́ ìbí náà bá pẹ́ jù, o lè pàdánù àwọn owó kan.

## Bí a ṣe lè tọ́jú ọ̀rọ̀ Ìmúpadàbọ̀ láìléwu

- **Kọ ọ́ sórí bébà tàbí irin** kí o sì tọ́jú rẹ̀ ní ibi àìsí ìsopọ̀ ayélujára, ní ibi ààbò tó ju ọ̀kan lọ.
- **Má ṣe pín in pẹ̀lú ẹnikẹ́ni láé**, má ṣe tẹ̀ ẹ́ sínú ojú-òpó wẹ́ẹ̀bù, má sì ṣe fi ránṣẹ́ nínú ìfiránṣẹ́. Kò sí ẹgbẹ́ Àpò Owó tàbí aṣojú ìrànlọ́wọ́ tó nílò rẹ̀.
- **Má ṣe tọ́jú rẹ̀ láé** nínú fọ́tò, àpù àkọsílẹ̀ tàbí ibi ìpamọ́ àwọsánmà.
- **Dán àdàkọ ààbò náà wò** nípa mímú un padà bọ̀ sípò sínú Àpò Owó tuntun pẹ̀lú iye kékeré kí o tó gbẹ́kẹ̀ lé e.
- **Dáàbò bo ọ̀rọ̀ àfikún náà** lọ́tọ̀ bí o bá ń lò ó; pípàdánù rẹ̀ túmọ̀ sí pípàdánù owó náà.

## Kíkà síwájú

- [ZIP 32: Àwọn Àpò Owó Tí a dáàbò bò, Onípele àti Oníṣàkóso Ara-ẹni](https://zips.z.cash/zip-0032)
- [Zcash Sipesifikesonu Ìlànà](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Kóòdù mnemonic fún ṣíṣẹ̀dá àwọn kọ́kọ́rọ́ oníṣàkóso ara-ẹni](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Mímú àwọn owó padà bọ̀ sípò](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo ẹ̀ka náà
