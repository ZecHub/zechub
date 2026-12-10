# Zero to Zero Knowledge: Ìṣípò Owó Gbangba àti Tí a dáàbò bò àti Àdírẹ́sì Ìṣọ̀kan

**Ẹ̀ka àpilẹ̀kọ:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash ní oríṣi Ìṣípò Owó 2, àwọn tí ó jẹ́ Gbangba àti àwọn tí a dáàbò bò, ó sì tún ní ọ̀nà láti so Àdírẹ́sì wọn pọ̀, èyí tí a ń pè ní Àdírẹ́sì Ìṣọ̀kan. Ojú-ewé yìí ṣàlàyé ìyàtọ̀ náà, bí a ṣe ń ṣe Àdírẹ́sì Ìṣọ̀kan, àti ohun tí o yẹ kí o wá nínú Àpò Owó.

## Ìṣípò Owó Gbangba àti Tí a dáàbò bò

| | Gbangba | Tí a dáàbò bò |
|---|---|---|
| Àwọn Àdírẹ́sì | Àwọn Àdírẹ́sì t (Base58Check) | Àwọn Àdírẹ́sì fún Púùlù tí a dáàbò bò (Sapling, Orchard, àti àwọn Púùlù tó tẹ̀lé) |
| Ohun tí ó jẹ́ ti gbogbo ènìyàn | Olùránṣẹ́, olùgbà àti iye owó, gẹ́gẹ́ bí ó ti rí nínú Bitcoin | Kò sí ohun míì àyàfi proof pé Ìṣípò Owó náà bófin mu |
| Bí Àṣírí ṣe ń ṣiṣẹ́ | Kò sí | Àwọn ẹ̀rí zero-knowledge |

“Ìṣípò Owó tí a dáàbò bò” túmọ̀ sí Ìṣípò Owó èyíkéyìí tí àwọn Àdírẹ́sì rẹ̀ jẹ́ ti Púùlù tí a dáàbò bò. Gbigbe iye owó láàárín àwọn Púùlù lè fi iye náà hàn sí ẹni tí ń wò ó láti òde, èyí ló fà á tí a fi ń tọ́pasẹ̀ ìwọ̀ntúnwọ̀nsì àwọn Púùlù (wo [turnstile](/zcash-tech/the-turnstile)).

## Àwọn oríṣi Àdírẹ́sì

| Oríṣi | Ìṣàkóòdù | Àlàyé |
|---|---|---|
| Gbangba | Base58Check | Ó hàn gbangba, bíi ti Bitcoin |
| Sapling | Bech32 | Tí a dáàbò bò |
| Àdírẹ́sì Ìṣọ̀kan (UA) | Bech32m | Ó so ọ̀pọ̀ olùgbà pọ̀ sínú Àdírẹ́sì kan |

Ọ̀kọ̀ọ̀kan àwọn oríṣi wọ̀nyí gùn ju èyí tó ṣáájú lọ, nítorí náà àwọn kóòdù QR náà tún ń tóbi sí i.

## Bí Àdírẹ́sì Ìṣọ̀kan ṣe ń ṣiṣẹ́

UA jẹ́ Àdírẹ́sì kan ṣoṣo tí ó ní olùgbà kan fún Púùlù kọ̀ọ̀kan tí olùní Àdírẹ́sì náà ń ṣe àtìlẹ́yìn fún. Àpò Owó olùránṣẹ́ náà yan olùgbà tó dára jù lọ tí ó lè lò, nítorí náà olùránṣẹ́ kò nílò láti yan Púùlù kan.

Ní abẹ́lé (ZIP 316):

- A máa ń ṣàkóòdù olùgbà kọ̀ọ̀kan gẹ́gẹ́ bí **typecode**, **gígùn** àti **data Àdírẹ́sì**.
- Àwọn typecode ni: `0x00` Gbangba (P2PKH), `0x01` Gbangba (P2SH), `0x02` Sapling, `0x03` Orchard.
- A so àwọn olùgbà pọ̀, lẹ́yìn náà a ṣàkóòdù wọn pẹ̀lú Bech32m.
- UA gbọ́dọ̀ ní ó kéré tán olùgbà kan tí a dáàbò bò, kí Àṣírí lè wà ní gbogbo ìgbà. Àwọn Àdírẹ́sì Sprout kò lè wà nínú UA.

Ìlànà kíkún: [ZIP 316: Àwọn Àdírẹ́sì Ìṣọ̀kan](https://zips.z.cash/zip-0316). Wo pẹ̀lú [Àwọn Àdírẹ́sì Ìṣọ̀kan](/zcash-tech/unified-addresses).

## Ìdí tí Àwọn Àdírẹ́sì Ìṣọ̀kan fi ṣe pàtàkì

- **Ó rọrùn fún àwọn ilé pàṣípààrọ̀ àti àwọn oníṣòwò.** Àdírẹ́sì kan lè gba àwọn owó ìdókòwò tí a dáàbò bò láìléwu láìsí ìlànà ọ̀tọ̀ọ̀tọ̀ fún Púùlù kọ̀ọ̀kan.
- **Ó ṣe tán fún ọjọ́ iwájú.** A lè fi àwọn Púùlù tuntun kún un gẹ́gẹ́ bí olùgbà tuntun láìba àwọn Àpò Owó tó wà tẹ́lẹ̀ jẹ́ tàbí sọ Àdírẹ́sì tí àwọn ènìyàn ti ń lò di aláìwúlò.
- **A dáàbò bò láti ìbẹ̀rẹ̀.** Nítorí gbogbo UA ní olùgbà kan tí a dáàbò bò, lílo rẹ̀ ń gbé iye owó lọ sí àwọn Púùlù tí a dáàbò bò.

## Orchard àti Àwọn Ìṣe

Púùlù Orchard ló mú **Àwọn Ìṣe** wá. Ìṣe kan so ohun tí Sapling ń bójútó tẹ́lẹ̀ gẹ́gẹ́ bí Spend àti Output ọ̀tọ̀ọ̀tọ̀ pọ̀ sí commitment iye kan. Èyí ní àǹfààní 2:

- Gbogbo Àwọn Ìṣe nínú Ìṣípò Owó kan pín **anchor kan ṣoṣo**, èyí tó dín ìtújáde metadata kù.
- Ìṣètò tí a so pọ̀ yìí ń jẹ́ kí ètò proof Halo 2 lè wà ní ọ̀nà tó dára jù.

Daira-Emma Hopwood ṣàlàyé àwọn ipò Anchor nínú [Ṣíṣàlàyé Ààbò Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Láti ìgbà ìmúdójúìwọ̀n NU6.3, a ti sé Púùlù Orchard mọ́ àwọn owó tuntun tí ń wọlé, àwọn Àpò Owó sì lè gbé owó lọ sínú Púùlù Ironwood. Fún ipò Púùlù kọ̀ọ̀kan, wo [Àwọn Púùlù tí a dáàbò bò](/using-zcash/shielded-pools).

## Ìwọ̀ntúnwọ̀nsì iye owó àti Àṣírí

Ní àwọn ọ̀ràn kan, bíi Ìṣípò Owó láàárín àwọn Púùlù, ẹni tó ń wò ó láti òde lè rí iye owó náà. Púùlù kọ̀ọ̀kan ní ìwọ̀ntúnwọ̀nsì iye owó kan, tí a kọ́ láti inú àwọn commitment homomorphic, tó ń fi hàn pé iye owó lápapọ̀ wà nínú Púùlù náà, tí ó sì ń dènà ṣíṣe owó ayédèrú. Wo [ZIP 209: Dídènà Ìwọ̀ntúnwọ̀nsì Iye Owó Púùlù Chain Tó Kọjá Iye Tó Wà Láàárín Ààlà](https://zips.z.cash/zip-0209).

## Yíyan Àpò Owó

Yan Àpò Owó tí a ṣì ń tọ́jú, tó sì ń fi ohun tí Ìṣípò Owó yóò ṣípayá hàn ọ́ kí o tó fi ránṣẹ́. Àfiwé Àpò Owó lórí ojú-ewé [Àwọn Àpò Owó](/wallets) ṣe àkójọ àwọn Àpò Owó tí a ṣì ń tọ́jú àti àwọn tó ń ṣe àtìlẹ́yìn fún àwọn Púùlù tuntun jù lọ. Àwọn Àpò Owó tí a kò tún ń tọ́jú kò lè tẹ̀lé àwọn ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì, kò sì yẹ kí o lò wọ́n fún owó tuntun.

## Kíkà síwájú

- [Àwọn Àdírẹ́sì Ìṣọ̀kan](/zcash-tech/unified-addresses)
- [Àwọn Púùlù tí a dáàbò bò](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo ẹ̀ka àpilẹ̀kọ náà
