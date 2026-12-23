# Zero to Zero Knowledge: Gbangba sí Ìṣípò Owó Tí a dáàbò bò àti Àdírẹ́sì Àjọṣepọ̀

**Àkójọpọ̀:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash ní oríṣi Ìṣípò Owó méjì, Gbangba àti Tí a dáàbò bò, ó sì ní ọ̀nà láti so Àdírẹ́sì wọn pọ̀, èyí ni Àdírẹ́sì Àjọṣepọ̀ (Unified Address). Ojú-ewé yìí ṣàlàyé ìyàtọ̀ wọn, bí a ṣe ń ṣe Àdírẹ́sì Àjọṣepọ̀, àti ohun tí o yẹ kí o kíyèsí nínú Àpò Owó rẹ.

## Ìṣípò Owó Gbangba àti Tí a dáàbò bò

| | Gbangba | Tí a dáàbò bò |
|---|---|---|
| Àwọn Àdírẹ́sì | Àwọn t-addresses (Base58Check) | Àwọn Àdírẹ́sì fún Púùlù Tí a dáàbò bò (Sapling, Orchard, àti àwọn Púùlù tó tẹ̀lé) |
| Ohun tí gbogbo ènìyàn lè rí | Ẹni tó fi ránṣẹ́, ẹni tó gbà á àti iye owó, gẹ́gẹ́ bí Bitcoin | Kò sí ohun mìíràn yàtọ̀ sí proof tó fi hàn pé Ìṣípò Owó náà bófin mu |
| Bí Àṣírí ṣe ń ṣiṣẹ́ | Kò sí | Àwọn ẹ̀rí zero-knowledge |

“Ìṣípò Owó Tí a dáàbò bò” túmọ̀ sí Ìṣípò Owó èyíkéyìí tí Àdírẹ́sì rẹ̀ jẹ́ ti Púùlù Tí a dáàbò bò. Gbigbe iye owó láàárín àwọn Púùlù lè fi iye náà hàn sí olùṣàkíyèsí òde, ìdí nìyẹn tí a fi ń tọ́pasẹ̀ ìwọ̀ntúnwọ̀nsì àwọn Púùlù (wo [turnstile](/zcash-tech/the-turnstile)).

## Àwọn oríṣi Àdírẹ́sì

| Oríṣi | Ìṣàkójọ | Àlàyé |
|---|---|---|
| Gbangba | Base58Check | Gbogbo ènìyàn lè rí i, bí Bitcoin |
| Sapling | Bech32 | Tí a dáàbò bò |
| Àdírẹ́sì Àjọṣepọ̀ (UA) | Bech32m | Ó so ọ̀pọ̀ olùgbà pọ̀ sínú Àdírẹ́sì kan |

Oríṣi kọ̀ọ̀kan gùn ju èyí tó ṣáájú lọ, nítorí náà àwọn kóòdù QR náà ń tóbi sí i.

## Bí Àdírẹ́sì Àjọṣepọ̀ ṣe ń ṣiṣẹ́

UA jẹ́ Àdírẹ́sì kan ṣoṣo tó ní olùgbà kan fún Púùlù kọ̀ọ̀kan tí olùní rẹ̀ ń lò. Àpò Owó ẹni tó ń fi ránṣẹ́ ló yan olùgbà tó dára jù tí ó lè lò, kí ẹni tó ń fi ránṣẹ́ má bàa nílò láti yan Púùlù kan.

Ní ìsàlẹ̀ iṣẹ́ náà (ZIP 316):

- A máa ń ṣàkójọ olùgbà kọ̀ọ̀kan gẹ́gẹ́ bí **typecode**, **gígùn** àti **data Àdírẹ́sì**.
- Àwọn typecode ni: `0x00` Gbangba (P2PKH), `0x01` Gbangba (P2SH), `0x02` Sapling, `0x03` Orchard.
- A máa ń so àwọn olùgbà pọ̀, lẹ́yìn náà a ṣàkójọ wọn pẹ̀lú Bech32m.
- UA gbọ́dọ̀ ní olùgbà Tí a dáàbò bò ó kéré tán, kí Àṣírí lè wà ní gbogbo ìgbà. Àwọn Àdírẹ́sì Sprout kò lè jẹ́ apá UA.

Àlàyé kíkún: [ZIP 316: Àwọn Àdírẹ́sì Àjọṣepọ̀](https://zips.z.cash/zip-0316). Wo [Àwọn Àdírẹ́sì Àjọṣepọ̀](/zcash-tech/unified-addresses) pẹ̀lú.

## Ìdí tí Àwọn Àdírẹ́sì Àjọṣepọ̀ fi ṣe pàtàkì

- **Ó rọrùn fún àwọn ilé pàṣípààrọ̀ àti àwọn oníṣòwò.** Àdírẹ́sì kan lè gba owó ìfipamọ́ Tí a dáàbò bò láìléwu, láìsí pé a nílò ọ̀nà ọ̀tọ̀ọ̀tọ̀ fún Púùlù kọ̀ọ̀kan.
- **Ó ṣe tán fún ọjọ́ iwájú.** A lè fi àwọn Púùlù tuntun kún un gẹ́gẹ́ bí àwọn olùgbà tuntun láìba àwọn Àpò Owó tó wà tẹ́lẹ̀ jẹ́ tàbí sọ Àdírẹ́sì tí àwọn ènìyàn ti ń lò di aláìlò.
- **A máa ń dáàbò bò ó láti ìbẹ̀rẹ̀.** Nítorí gbogbo UA ní olùgbà Tí a dáàbò bò, lílo rẹ̀ máa ń darí iye owó sí àwọn Púùlù Tí a dáàbò bò.

## Orchard àti Àwọn Ìṣe

Púùlù Orchard ló mú **Àwọn Ìṣe** wá. Ìṣe kan so ohun tí Sapling ti ń ṣe gẹ́gẹ́ bí Spend àti Output ọ̀tọ̀ọ̀tọ̀ pọ̀ sínú commitment iye kan. Èyí ní àǹfààní méjì:

- Gbogbo Ìṣe inú Ìṣípò Owó kan máa ń lo **anchor kan ṣoṣo**, èyí tó dín jíjáde dátà ìtọ́pasẹ̀ kù.
- Ìṣètò tí a so pọ̀ náà mú kí ètò ẹ̀rí Halo 2 lè jẹ́ mímúṣe sí i.

Daira-Emma Hopwood ṣàlàyé àwọn ipò Anchor nínú [Ṣíṣàlàyé Ààbò ti Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Láti ìgbà ìmúdójúìwọ̀n NU6.3, a ti ti Púùlù Orchard pa fún àwọn owó tuntun tí ń wọlé, àwọn Àpò Owó sì lè gbé owó lọ sínú Púùlù Ironwood. Fún ipò Púùlù kọ̀ọ̀kan, wo [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools).

## Ìwọ̀ntúnwọ̀nsì iye àti Àṣírí

Ní àwọn ọ̀ràn kan, bíi Ìṣípò Owó láàárín àwọn Púùlù, olùṣàkíyèsí òde lè rí iye owó náà. Púùlù kọ̀ọ̀kan ní ìwọ̀ntúnwọ̀nsì iye kan, tí a fi àwọn commitment oníhomomorphic ṣe, tó ń fi iye àpapọ̀ inú Púùlù náà hàn, tó sì ń dènà ṣíṣe owó èké. Wo [ZIP 209: Dídènà Àwọn Ìwọ̀ntúnwọ̀nsì Iye Púùlù Chain Tó Wà Lẹ́yìn Ibùdó](https://zips.z.cash/zip-0209).

## Yíyan Àpò Owó

Yan Àpò Owó tí a ń ṣàbójútó, tó sì ń fi ohun tí Ìṣípò Owó kan yóò ṣípayá hàn kí o tó fi ránṣẹ́. Àfiwé Àpò Owó lójú-ewé [Àwọn Àpò Owó](/wallets) ṣe àkójọ àwọn Àpò Owó tí a ń ṣàbójútó àti èyí tó ń ṣe àtìlẹ́yìn fún àwọn Púùlù tuntun jù lọ. Àwọn Àpò Owó tí a kò tún ń ṣàbójútó kò lè tẹ̀lé àwọn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì, kò sì yẹ kí o lò wọ́n fún owó tuntun.

## Kíkà síwájú

- [Àwọn Àdírẹ́sì Àjọṣepọ̀](/zcash-tech/unified-addresses)
- [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo àkójọpọ̀ naa
