<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood ṣiṣẹ́ lórí mainnet Zcash ní Búlọ́ọ̀kù (block) 3,428,143 ní July 28, 2026 UTC, ó sì ti ń ṣiṣẹ́ láti ìgbà náà.

> **Ìmúdójúìwọ̀n lọ́wọ́lọ́wọ́.** Àwọn irinṣẹ́ ìṣíkiri ti Àpò Owó (wallet) ṣì ń yí padà, nítorí náà tẹ̀lé ìtọ́sọ́nà ti Àpò Owó rẹ.

Ironwood jẹ́ Zcash [Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (network upgrade)](../start-here/network-upgrades), tí orúkọ ìṣètò rẹ̀ jẹ́ NU6.3, tó sì ń mú Púùlù Tí a dáàbò bò tuntun kan wá, tí ó ní orúkọ kan náà. [Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools) ni àkójọpọ̀ owó tí iye wọn àti àwọn olówó wọn wà ní ìkọ̀kọ̀ nípasẹ̀ [ìmọ̀ ẹ̀rọ ìkọ̀kọ̀ zero-knowledge (cryptography)](../zcash-tech/zk-snarks). Ironwood wà láti ṣàkóso àti ṣe àyẹ̀wò àṣìṣe soundness tí a rí nínú Púùlù Tí a dáàbò bò Orchard tó ti wà tẹ́lẹ̀, àti láti fún àwùjọ ní ọ̀nà tó lágbára sí i láti ṣàyẹ̀wò pé àpapọ̀ iye owó ZEC jẹ́ òtítọ́. Àwọn òfin Ìfohùnṣọ̀kan rẹ̀ wà ní pàtó nínú [ZIP 258](https://zips.z.cash/zip-0258).

## Ní ṣókí

| | |
|---|---|
| **Ó ṣiṣẹ́** | Mainnet Búlọ́ọ̀kù 3,428,143, July 28, 2026 (UTC) |
| **Orúkọ ìṣètò** | NU6.3, tí a ṣàlàyé rẹ̀ ní [ZIP 258](https://zips.z.cash/zip-0258) |
| **Púùlù tuntun** | Ironwood, tí ìṣètò olùgbà rẹ̀ jọ ti Orchard, nítorí náà àwọn Àdírẹ́sì Kírípítò tó ti wà tẹ́lẹ̀ lè darí owó sínú rẹ̀ |
| **Orchard** | Ìnáwó nìkan: iye lè jáde nínú rẹ̀, kò sí iye tuntun tó lè wọ inú rẹ̀ |
| **Àwọn Ẹyọ-owó** | Ironwood Ẹyọ-owó lo ọ̀nà ìṣètò tí quantum lè tún rí ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Ìdí** | Àṣìṣe ìdánilójú kan wà nínú àyíká Orchard, tí a rí ní òpin May 2026 (CVE-2026-54496), tí a sì túnṣe ní NU6.2 |
| **Lílò àṣìṣe náà** | Kò sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà rí, kò sì sí ìyípadà sí àpapọ̀ ìpèsè |
| **Gbigbe iye** | Díẹ̀díẹ̀. Iye tó kọjá láti Orchard sí Ironwood jẹ́ ohun gbogbo ènìyàn lè rí |

## Ìdí tí ó fi ṣe pàtàkì

Pẹ̀lú owó Gbangba (transparent) bíi Bitcoin, ẹnikẹ́ni lè ṣàyẹ̀wò pé a kò dá owó tuntun sílẹ̀ nípa kíka ìwé ìforúkọsílẹ̀ gbogbogbòò. Owó tí a dáàbò bò máa ń fi iye pamọ́, nítorí náà o kò lè wò ó lásán. Dípò bẹ́ẹ̀, ìmọ̀-ẹ̀rọ ìṣirò fúnra rẹ̀ gbọ́dọ̀ ṣe ìdánilójú pé ẹnikẹ́ni kò lè dá owó sílẹ̀ ní ìkọ̀kọ̀. Ironwood ṣe pàtàkì nítorí a rí àṣìṣe kan nínú ìdánilójú yẹn fún Púùlù Orchard. Ìmúdójúìwọ̀n náà ti àlàfo náà, ó sì fún ẹnikẹ́ni ní ọ̀nà láti fìdí rẹ̀ múlẹ̀ pé àpapọ̀ ìpèsè ZEC ṣì jẹ́ òtítọ́.

Ṣé o ṣẹ̀ṣẹ̀ bẹ̀rẹ̀ sí í kẹ́kọ̀ọ́ nípa Zcash? Bẹ̀rẹ̀ pẹ̀lú [Kí ni ZEC àti Zcash](../start-here/what-is-zec-and-zcash) àti [Àwọn Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools), lẹ́yìn náà padà wá síbí.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Ìdí tí Ironwood fi ṣe pàtàkì

Ní òpin May 2026, olùṣèwádìí ààbò olómìnira Taylor Hornby, nígbà àyẹ̀wò ìlànà fún [Shielded Labs](../zcash-organizations/shielded-labs), fi àṣìṣe ìdánilójú kan tó wà nínú Púùlù tí a dáàbò bò Orchard hàn lọ́nà tó bójú mu. Orchard ni Púùlù tuntun jù lọ tí a dáàbò bò fún Zcash nígbà yẹn, àṣìṣe náà sì wà ní apá kan ti ìṣirò elliptical curve inú àyíká zero-knowledge rẹ̀, èyí tó ń lo ètò ìjẹ́rìí [Halo](../zcash-tech/halo) 2.

1. Àṣìṣe ìdánilójú túmọ̀ sí pé ìṣirò tó ń fi hàn pé Ìṣípò Owó kan bófin mu kò ṣe ìdánilójú rẹ̀ ní kíkún.
2. Ní ti èrò, olùkọlù lè ti lo àṣìṣe náà láti dá iye tí kò bófin mu sílẹ̀ nínú Púùlù Orchard, kí ó sì ná owó tí kì í ṣe tirẹ̀ ní tòótọ́, láìsí àmì kankan tí nódù déédéé lè rí.
3. turnstile ti Zcash ṣì ń dín iye tó lè jáde láti inú Orchard kù, nítorí náà àpapọ̀ ìpèsè kò lè pọ̀ sí i; ṣùgbọ́n ìmọ̀-ẹ̀rọ ìṣirò ti Púùlù náà kò ṣe ìdánilójú mọ́ pé gbogbo owó tí a fi pamọ́ sínú rẹ̀ jẹ́ òótọ́.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Àwọn nọ́ńbà tó wà lókè yìí jẹ́ àpẹẹrẹ rọrùn. Àṣìṣe gidi náà wà nínú apá kan pàtó ti ìṣirò àyíká náà, kì í ṣe iye owó gidi tí ó wọlé tàbí jáde. Ohun pàtàkì láti rántí ni pé àṣìṣe ìdánilójú lè jẹ́ kí a dá iye sílẹ̀ nínú Púùlù láìsí àwárí.

Ó ṣe pàtàkì pé kò sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà rí, kò sí ẹ̀rí pé ó kan owó àwọn olùlò, kò sì sí ẹ̀rí pé àpapọ̀ ìpèsè ZEC yí padà. A rí i nípasẹ̀ ìwádìí ààbò, a sì túnṣe rẹ̀ kí ìpalára èyíkéyìí tí a mọ̀ tó ṣẹlẹ̀.

## Ìdáhùn

Àwùjọ Zcash gbé àwọn àtúnṣe jáde ní ọ̀pọ̀ ìpele dípò kí wọ́n ṣe gbogbo rẹ̀ lẹ́ẹ̀kan náà.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Ní June 2, 2026, soft fork pajawiri dá àwọn Ìṣípò Owó Orchard dúró fún ìgbà díẹ̀ nígbà tí wọ́n ń pèsè àtúnṣe pípé.
2. Ní June 3, hard fork NU6.2 tún àyíká Orchard ṣe, ó sì ti àìlera ìdánilójú tó fa ìṣòro náà.
3. Ìmúdójúìwọ̀n NU6.3, Ironwood, ṣe Púùlù tuntun kan tí a dáàbò bò àti ibi ìtọ́kasí gbogbogbòò, kí iye lè jáde láti inú Púùlù Orchard àtijọ́ lábẹ́ àyẹ̀wò kíkún.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Ohun tí Púùlù Ironwood ń ṣe

NU6.2 mú kí àyíká Orchard dáàbò bo gbogbo Ìṣípò Owó tuntun, ṣùgbọ́n iye tí a dá sílẹ̀ lábẹ́ àwọn òfin àtijọ́ ṣì wà nínú Púùlù Orchard. Ironwood fún iye náà ní ibi tuntun tó mọ́ àti ọ̀nà láti ṣàyẹ̀wò rẹ̀ bí ó ṣe ń lọ.

Púùlù Ironwood ni Púùlù iye tí a dáàbò bò tí NU6.3 ṣe ní Búlọ́ọ̀kù 3,428,143. A gbé e kalẹ̀ lórí àyíká tí a ti túnṣe, ó sì lo ọ̀nà ìṣètò Ẹyọ-owó tí quantum lè tún rí (ìgbésẹ̀ ìmúrasílẹ̀ fún ọjọ́ iwájú: bí [àwọn kọ̀ǹpútà quantum](../zcash-tech/post-quantum-security) bá lè já ìmọ̀-ẹ̀rọ elliptic-curve ti òde òní ní ọjọ́ kan, èyí yóò jẹ́ kí Nẹ́tíwọ́ọ̀kì ṣàyẹ̀wò pé Ẹyọ-owó tí a tún rí bá Ẹyọ-owó gidi mu dípò Ẹyọ-owó tí a ṣe èké. Kò mú kí ìnáwó ní ààbò post-quantum, a kò sì tíì ṣe àlàyé bí ìlànà ìmúpadàbọ̀sípò náà yóò ṣe rí), èyí tí a ṣàlàyé ní [ZIP 2005](https://zips.z.cash/zip-2005).

1. Lẹ́yìn tí ó bá ṣiṣẹ́, Púùlù Orchard àtijọ́ yóò di èyí tí a lè ná owó jáde nìkan, nítorí náà kò sí iye tuntun tó lè wọ inú rẹ̀.
2. Iye tuntun tí a dáàbò bò yóò wọ inú Ironwood dípò rẹ̀.
3. Nínú Ironwood, Ìṣípò Owó ZEC tí a dáàbò bò ṣì ń pa Àṣírí (privacy) mọ́, tó fi olùránṣẹ́, olùgbà, àti iye pamọ́. Gbigbe ZEC láti Orchard sínú Ironwood máa ń fi iye tí a gbé hàn.

## turnstile

Èrò pàtàkì inú Ironwood ni turnstile, ibi àyẹ̀wò ìṣirò tí gbogbo owó gbọ́dọ̀ gba kọjá nígbà tí ó bá ń lọ láti Púùlù Orchard àtijọ́ sínú Ironwood.

> turnstile ń ṣe fún owó tí a fi pamọ́ ohun tí ilẹ̀kùn gíláàsì ń ṣe fún àpótí ìpamọ́ owó ilé ìfowópamọ́. O kò ṣì lè rí ohun tó wà nínú rẹ̀, ṣùgbọ́n o lè ka iye tó wọlé àti iye tó jáde gan-an.

1. A máa ń ka owó tó jáde láti inú Orchard ní ibi ìfìdímúlẹ̀ gbogbogbòò kí ó tó wọ inú Ironwood.
2. Èyí ń jẹ́ kí ẹnikẹ́ni ṣàyẹ̀wò iye ZEC tó ń ṣí lọ, ó sì ń mú kí ìgbẹ́kẹ̀lé nínú iye owó tó ń lọ káàkiri pọ̀ sí i.
3. Bí a bá ti dá ZEC èké èyíkéyìí sílẹ̀ nípasẹ̀ àṣìṣe àtijọ́, ìṣirò ìṣíkiri yìí ni yóò ti hàn.

turnstile kì í ṣe ohun tuntun fún Zcash. Nẹ́tíwọ́ọ̀kì ti lo wọn tẹ́lẹ̀, ní ààlà láàárín àwọn Púùlù Sprout, Sapling, àti Orchard, kí iye tó ń lọ láàárín àwọn Púùlù lè ṣì ṣeé ṣàyẹ̀wò àti kí Púùlù kankan má lè tú iye tó pọ̀ ju èyí tó wọ inú rẹ̀ lọ lọ́nà tó bófin mu.

Àwọn òfin Ìfohùnṣọ̀kan tún béèrè pé ìwọ̀ntúnwọ̀nsì iye Orchard kò lè lọ sí ìsàlẹ̀ odo rárá, èyí sì ni ó ń dí iye tuntun lọ́wọ́ láti wọ inú rẹ̀.

## Ohun tí àwọn olùlò nílò láti ṣe

Àwọn Àpò Owó àti sọ́fítíwèsì nódù ló ń bójú tó ọ̀pọ̀ jù lọ nínú èyí fúnra wọn, ṣùgbọ́n ìyípadà tó ṣe pàtàkì rọrùn: bí àkókò ti ń lọ, gbé àwọn ohun ìní tí a dáàbò bò kúrò nínú Púùlù Orchard àtijọ́, gba wọn kọjá nípasẹ̀ turnstile sínú Púùlù Ironwood. Gbigbe kọ̀ọ̀kan máa ń fi iye rẹ̀ hàn lórí blockchain. Àwọn Àpò Owó kan, bíi Cake Wallet, máa ń pín ìwọ̀ntúnwọ̀nsì sí iye yípo, wọ́n sì ń fọ́n àwọn ìṣíkiri náà káàkiri àkókò kí ó lè ṣòro láti so wọ́n pọ̀. Tẹ̀lé ìtọ́sọ́nà olùpèsè Àpò Owó rẹ, kí o sì rí i dájú pé sọ́fítíwèsì rẹ wà lórí ẹ̀dà tí a ṣì ń ṣe àtìlẹ́yìn fún.

## Àlàyé àwọn ọ̀rọ̀ pàtàkì

| Ọ̀rọ̀ | Ìtumọ̀ rẹ̀ ní èdè rọrùn |
|---|---|
| Púùlù tí a dáàbò bò | Àkójọpọ̀ owó tí ìmọ̀-ẹ̀rọ zero-knowledge fi iye àti àwọn oní wọn pamọ́ |
| Àṣìṣe ìdánilójú | Àṣìṣe kan tó jẹ́ kí Ìṣípò Owó tí kò bófin mu kọjá àyẹ̀wò proof bí ẹni pé ó bófin mu |
| turnstile | Ibi ìṣàyẹ̀wò gbogbogbòò tó ń ka iye tó ń lọ láàárín àwọn Púùlù kí ìpèsè náà lè ṣì ṣeé ṣàyẹ̀wò |
| Èyí tí a lè ná owó jáde nìkan | Púùlù tí o lè ná owó jáde láti inú rẹ̀, ṣùgbọ́n tí o kò lè fi iye tuntun kún un |
| Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì (NU) | Ìyípadà tí a ṣètò papọ̀ sí àwọn òfin Ìfohùnṣọ̀kan ti Zcash, tí ó sì ń ṣiṣẹ́ ní gíga Búlọ́ọ̀kù pàtó kan |
| Ẹyọ-owó tí quantum lè tún rí | Ọ̀nà ìṣètò Ẹyọ-owó tó jẹ́ kí Nẹ́tíwọ́ọ̀kì lè ṣàyẹ̀wò àwọn Ẹyọ-owó tí a tún rí lọ́jọ́ iwájú pẹ̀lú àwọn Ẹyọ-owó gidi bí àwọn kọ̀ǹpútà quantum bá já ìmọ̀-ẹ̀rọ òde òní. A kò tíì ṣe àlàyé ìlànà ìmúpadàbọ̀sípò náà |

## Àwọn ìbéèrè tí a sábà máa ń béèrè

<FaqItem q="Ṣé ZEC mi ní ipa?">

Rárá. Kò sí ẹ̀rí pé ẹnikẹ́ni ti lo àṣìṣe náà rí, kò kan owó àwọn olùlò, kò sì yí àpapọ̀ ìpèsè padà.

</FaqItem>

<FaqItem q="Ṣé mo nílò láti ṣe ohunkóhun?">

Rí i dájú pé sọ́fítíwèsì Àpò Owó àti nódù rẹ wà lórí ẹ̀dà tí a ṣì ń ṣe àtìlẹ́yìn fún. Ná owó Orchard láti gbé e sínú Ironwood, iye tó kọjá yóò sì hàn fún gbogbo ènìyàn. Àwọn Àpò Owó kan ní ọ̀nà ìṣíkiri tó máa ń fi iye déédéé ránṣẹ́ díẹ̀díẹ̀, kí ó lè ṣòro láti so ìwọ̀ntúnwọ̀nsì rẹ pọ̀ mọ́ ọ. Tẹ̀lé ìtọ́sọ́nà olùpèsè Àpò Owó rẹ.

</FaqItem>

<FaqItem q="Ṣé mo lè fi ZEC mi sílẹ̀ nínú Orchard?">

Owó tó wà nínú Orchard ṣì jẹ́ tìrẹ, o sì lè jáde kúrò níbẹ̀ nípa lílo rẹ̀, ṣùgbọ́n kò sí iye tuntun tó lè wọ inú rẹ̀. Àwọn orísun tí a ṣàyẹ̀wò fún ojú-ewé yìí kò sọ àkókò àkókò ìṣíkiri kan, nítorí náà ṣàyẹ̀wò ìtọ́sọ́nà Àpò Owó rẹ.

</FaqItem>

<FaqItem q="Ṣé Zcash ṣì ní Àṣírí?">

Bẹ́ẹ̀ ni. Ìsanwó inú Ironwood máa ń fi olùránṣẹ́, olùgbà, àti iye pamọ́, gẹ́gẹ́ bí Ìsanwó Orchard ti ṣe. Iye tó ń lọ láàárín àwọn Púùlù, bíi láti Orchard sí Ironwood, jẹ́ ohun gbogbo ènìyàn lè rí. Ìmúdójúìwọ̀n yìí dá lórí ìdúróṣinṣin ìpèsè.

</FaqItem>

<FaqItem q="Ṣé ẹnikẹ́ni ti lo àṣìṣe náà rí?">

Kò sí ẹ̀rí pé wọ́n ti ṣe bẹ́ẹ̀. A rí i nípasẹ̀ ìwádìí ààbò, a ṣí i payá lọ́nà tó bójú mu, a sì túnṣe rẹ̀ kí ìpalára èyíkéyìí tí a mọ̀ tó ṣẹlẹ̀.

</FaqItem>

<FaqItem q="Kí ló ṣẹlẹ̀ sí Púùlù Orchard àtijọ́?">

Yóò di èyí tí a lè ná owó jáde nìkan. Kò sí iye tuntun tó lè wọ inú rẹ̀, iye tó ti wà nínú rẹ̀ yóò sì lọ sínú Ironwood nípasẹ̀ turnstile, níbi tí gbogbo ènìyàn ti lè ṣàyẹ̀wò ìṣíkiri náà.

</FaqItem>

## Ṣàyẹ̀wò òye rẹ

**Bí a bá fi ZEC inú àwọn Púùlù tí a dáàbò bò pamọ́, báwo ni ẹnikẹ́ni ṣe lè fìdí rẹ̀ múlẹ̀ pé àṣìṣe Orchard kò mú kí àpapọ̀ ìpèsè pọ̀ sí i ní ìkọ̀kọ̀?**

Nípasẹ̀ turnstile. A máa ń ka gbogbo owó tó jáde láti inú Púùlù Orchard àtijọ́ ní ibi ìṣàyẹ̀wò gbogbogbòò bí ó ṣe ń wọ inú Ironwood. Bí iye tó pọ̀ ju èyí tó wọlé lọ́nà tó bófin mu bá gbìyànjú láti jáde, ìṣirò náà kò ní dọ́gba, nítorí náà owó èké èyíkéyìí tí àṣìṣe náà lè ti dá sílẹ̀ yóò hàn ní ẹnu ọ̀nà yẹn.

## Àwọn orísun

- [ZIP 258: Ṣíṣe Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Ṣíṣe Orchard Ìdínà Ìpalára Àìlera fún Ìgbà Díẹ̀ àti Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Ironwood Àtúnrí Quantum](https://zips.z.cash/zip-2005)
- [Ironwood àkọsílẹ̀ ìtọ́sọ́nà](https://zcash.github.io/ironwood/)
- [ZIP 229: Ọ̀nà Ìṣètò Ìṣípò Owó Ẹ̀dà 6](https://zips.z.cash/zip-0229)
- [Ironwood: Púùlù Tuntun Tí a dáàbò bò fún Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Wo pẹ̀lú

- [Zcash Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades)
- [Àwọn Púùlù Tí a dáàbò bò](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Ààbò Lẹ́yìn Quantum](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Kí ni ZEC àti Zcash](../start-here/what-is-zec-and-zcash)

---

Ẹ̀wọ̀n: [Ìtọ́kasí Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì](../start-here/network-upgrades) · Ti ṣáájú: [NU6.2](../zcash-tech/nu6-2) · Tókàn: [NU7](../zcash-tech/nu7)
