# Zcash Ìmúpadàbọ̀ Owó Àpò Owó

> **NU7 ṣiṣẹ́ lórí Mainnet ní November 6, 2026 (UTC), ní Búlọ́ọ̀kù 3,543,405.** Ó dí àwọn Ìṣípò Owó ẹ̀yà 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), àti pé a lè ná owó Sprout nìkan nínú àwọn Ìṣípò Owó ẹ̀yà 4, nítorí náà ọ̀nà ìṣíkiri jáde kúrò nínú Púùlù Sprout àtijọ́ kò ṣiṣẹ́ mọ́.
>
> **Sprout ti di dídì sínú yìnyín báyìí.** Àwọn irinṣẹ́ tó wà tẹ́lẹ̀ kò lè gbé owó Sprout lọ sí Sapling, Àdírẹ́sì Gbangba, tàbí ibi míì mọ́. ZIP 2003 kò jó owó Sprout, ó sì ṣì jẹ́ kí ọ̀nà ìmúpadàbọ̀ ọjọ́ iwájú ṣeé ṣe, ṣùgbọ́n kò sí ètò kankan fún un lọ́wọ́lọ́wọ́. Tí o bá ní àwọn kọ́kọ́rọ́ Sprout, pa wọ́n mọ́ ní ààbò.

Ọ̀nà ìmúpadàbọ̀ tó lè ṣiṣẹ́ sinmi lórí ohun tó ṣì ní àti ibi tí owó náà wà. Àwọn ọ̀rọ̀ ìmúpadàbọ̀, àwọn spending key, viewing key, àti àwọn fáìlì Àpò Owó kì í ṣe ohun kan náà. Ọ̀rọ̀ Ìmúpadàbọ̀ kan lè mú àwọn kọ́kọ́rọ́ Àpò Owó jáde fún ọ̀pọ̀ Àpò Owó, ṣùgbọ́n kò lè rọ́pò gbogbo kọ́kọ́rọ́ àtijọ́ tàbí fáìlì Àpò Owó. Viewing key lè fi ìgbòkègbodò Tí a dáàbò bò hàn, ṣùgbọ́n kò lè fúnni ní àṣẹ láti ná owó.

## Ààbò àti ojúṣe

Ó ṣe pàtàkì kí àwọn olùlò lóye àwọn ewu tó wà nínú lílo àwọn kọ́kọ́rọ́ àṣírí, kí wọ́n sì pa àwọn kọ́kọ́rọ́ wọ̀nyí mọ́ lọ́wọ́ àwọn tí kò ní àṣẹ láti lò wọ́n. Ààbò owó sinmi lórí ojúṣe olùlò láti dáàbò bo àwọn kọ́kọ́rọ́ àṣírí rẹ̀. Ìmúpadàbọ̀ sinmi lórí níní àṣẹ ìnáwó tó tọ́ àti ọ̀nà tó ṣì ń ṣiṣẹ́ fún Púùlù tó ní owó náà. Pa àwọn ohun ìmúpadàbọ̀ mọ́ ní àṣírí, má sì ṣe pín àwọn ọ̀rọ̀ ìmúpadàbọ̀, spending key, tàbí fáìlì Àpò Owó fún ẹnikẹ́ni tí o kò fọkàn tán.

## Bẹ̀rẹ̀ pẹ̀lú ohun tó ní

> **Kí o tó bẹ̀rẹ̀:** kọ́kọ́ mọ̀ dájú **ohun tí o ń gbìyànjú láti mú padà àti àwọn ohun ìmúpadàbọ̀ tí o ṣì ní**. Ọ̀rọ̀ ìmúpadàbọ̀ Àpò Owó tuntun tàbí spending key tí kì í ṣe ti Sprout tí a ṣì ń ṣe àtìlẹ́yìn fún lè nílò ìmúpadàbọ̀ déédéé nìkan. Àwọn ohun àtijọ́ — bíi ọ̀rọ̀ ìmúpadàbọ̀ Zecwallet Lite, `wallet.dat` àtijọ́, tàbí spending key Sapling tàbí Sprout tó dúró lọ́tọ̀ — lè nílò ọ̀nà ìmúpadàbọ̀ pàtàkì.
>
> Tí o bá rò pé owó náà wà nínú **Sprout**, jẹ́rìí pé o ṣì ní àṣẹ láti ná a kí o tó ya àkókò sí ìmúpadàbọ̀. Àdírẹ́sì `zc...` tàbí ohun ìwòye nìkan kò tó láti gbé owó náà.
>
> **YWallet kò ṣe àtìlẹ́yìn fún Zcash mọ́ lẹ́yìn Ironwood.** Lo **Zkool** fún ìmúpadàbọ̀ déédéé ti àwọn ohun tí kì í ṣe ti Sprout láti inú àwọn ọ̀rọ̀ ìmúpadàbọ̀ àti kọ́kọ́rọ́ tí a ṣe àtìlẹ́yìn fún. Lo **Argos** 2.0.0 tàbí tuntun ju fún ìmúpadàbọ̀ Zecwallet Lite, àwọn fáìlì Àpò Owó àtijọ́, àti àwọn spending key Sapling tó dúró lọ́tọ̀. A kò lè gbé owó Sprout mọ́ láti ìgbà NU7 (wo àkíyèsí tó wà lókè); Argos ṣì ń dá àwọn àkọsílẹ̀ Sprout mọ̀ nínú fáìlì Àpò Owó, ṣùgbọ́n kò ṣàyẹ̀wò tàbí ná wọn mọ́.
>
> Lo tábìlì tó wà ní ìsàlẹ̀ gẹ́gẹ́ bí **ohun tí o ní gan-an**, kì í ṣe irinṣẹ́ ìmúpadàbọ̀ tí o rántí pé o lò.

| Ohun tó ní | Bẹ̀rẹ̀ níbí |
| --- | --- |
| Ọ̀rọ̀ Ìmúpadàbọ̀ tàbí **spending key tí kì í ṣe ti Sprout** tí a ṣe àtìlẹ́yìn fún láti inú Àpò Owó tuntun tàbí èyí tí wọ́n ṣì ń tọ́jú láìpẹ́, títí kan àwọn ohun àtijọ́ ti YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key nìkan** | Zkool lè kó viewing key tí a ṣe àtìlẹ́yìn fún wọlé fún ìṣíwọlé kíkà nìkan, ṣùgbọ́n viewing key kò lè fúnni ní àṣẹ láti ná owó ìmúpadàbọ̀. Wá ọ̀rọ̀ ìmúpadàbọ̀ tàbí spending key tó bá a mu. |
| Ọ̀rọ̀ ìmúpadàbọ̀ **Zecwallet Lite** ọ̀rọ̀ 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite tàbí zcashd `wallet.dat`, tàbí spending key Sapling tó dúró lọ́tọ̀ | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Lo [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) tàbí tuntun ju: èyí ni ìtújáde NU7, ẹgbẹ́ Argos sì ń rọ àwọn olùlò ẹ̀yà 1.6.1 àti àwọn tó ti ṣáájú rẹ̀ láti ṣe àtúnṣe sí ẹ̀yà tuntun kí wọ́n tó ṣe ìgbálẹ̀ tuntun kankan. |
| Ohun Sprout (ìwọ̀ntúnwọ̀nsì `zc...` nínú `wallet.dat`, tàbí spending key Sprout) | Kò sí irinṣẹ́ kankan tó lè gbé e láti ìgbà NU7; wo àkíyèsí tó wà ní òkè ojú-ewé yìí. Pa á mọ́ ní ààbò. Ọ̀nà sidecar àtijọ́ nínú [ìtọ́sọ́nà pápá kíkún](/research/zec-pool-migration/view) kò ṣiṣẹ́ lórí Mainnet mọ́. |
| Kò sí ọ̀rọ̀ ìmúpadàbọ̀ tàbí spending key tó ń ṣiṣẹ́, ṣùgbọ́n ẹ̀rọ tó tì pa, ọ̀rọ̀ aṣínà tí o gbàgbé, tàbí disiki tó bàjẹ́ | [Ìmúpadàbọ̀ Ọ̀jọ̀gbọ́n](#professional-recovery-when-you-do-not-have-the-seed). Má ṣe fi ọ̀rọ̀ ìmúpadàbọ̀ tàbí spending key tó ń ṣiṣẹ́ ránṣẹ́ sí ẹni tó kàn sí ọ láìjẹ́ pé o béèrè. |

## Owó Tí a dáàbò bò àtijọ́: Sprout, Sapling àti Orchard

Ó lè jẹ́ dandan láti ṣí àwọn Ẹyọ-owó ZEC Tí a dáàbò bò àtijọ́ lọ sí ibòmíì gẹ́gẹ́ bí apá kan ìmúpadàbọ̀. Ọ̀nà náà sinmi lórí Púùlù Tí a dáàbò bò tí owó náà wà nínú rẹ̀ lọ́wọ́lọ́wọ́.

### Ọ̀nà wo fún Púùlù wo

| Owó rẹ wà nínú | Ọ̀nà ìṣíkiri | Ohun tí o yẹ kí o ṣe |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (kò ṣeé ṣe mọ́) | Láti ìgbà tí NU7 ṣiṣẹ́ (Búlọ́ọ̀kù 3,543,405), a kò lè gbé owó Sprout lórí Mainnet; wo àkíyèsí tó wà lókè. Pa `wallet.dat` tàbí spending key Sprout rẹ mọ́ ní ààbò. Argos 2.0.0 ti yọ àyẹ̀wò àti ìnáwó Sprout kúrò, ọ̀nà sidecar àtijọ́ sì sinmi lórí àwọn Ìṣípò Owó ẹ̀yà 4 tí NU7 dí. |
| **Sapling** | **Sapling → Ironwood** | Kò nílò àyíká ìmúpadàbọ̀ Sprout. Lo Àpò Owó tuntun tó lè mú àkọọ́lẹ̀ Sapling pàtó rẹ padà tàbí ná owó inú rẹ, tó sì lè kọ àwọn Ìṣípò Owó Ironwood. Àtìlẹ́yìn fún Ironwood nìkan kò fi hàn pé wọ́n ṣe àtìlẹ́yìn fún ìmúpadàbọ̀ Sapling àtijọ́. |
| **Orchard** | **Orchard → Ironwood** | Orchard jẹ́ fún jíjáde nìkan. Lo ìṣàn ìṣíkiri Orchard-sí-Ironwood tí a ṣe sínú Àpò Owó tuntun tó bá a mu. Wo [Owó tí a mú padà àti Púùlù Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Ìṣàn ìpinnu ìbéèrè márùn-ún

1. **Ṣé Sprout ni?** Ọ̀rọ̀ Ìmúpadàbọ̀ nìkan tọ́ka sí ọ̀nà ìmúpadàbọ̀ ìgbà Sapling/Orchard tó wá lẹ́yìn náà, kì í ṣe Sprout. Àdírẹ́sì `zc...`, tàbí Àpò Owó tí a mú padà tó ń fi ìwọ̀ntúnwọ̀nsì Sprout hàn, tọ́ka sí Sprout.
2. **Ohun ìmúpadàbọ̀ wo lo ní?** Wá `wallet.dat`, kọ̀ǹpútà àtijọ́ tàbí datadir rẹ, àdàkọ ààbò `z_exportwallet`, tàbí spending key Sprout tí o kó jáde. Àdírẹ́sì `zc...` nìkan kò tó.
3. **Argos tàbí sidecar àtijọ́?** Fún Sprout, àwọn méjèèjì kò ṣiṣẹ́ láti ìgbà NU7: pa àwọn kọ́kọ́rọ́ mọ́, kí o sì dá síbí. Fún àwọn owó Gbangba, Sapling tàbí Orchard nínú `wallet.dat`, ọ̀rọ̀ ìmúpadàbọ̀ tàbí fáìlì Zecwallet Lite, tàbí spending key Sapling tó dúró lọ́tọ̀, lo [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 tàbí tuntun ju.
4. **Ṣé o ti ní datadir zcashd tó ti ṣiṣẹ́pọ̀, tí a kò gé àwọn dátà àtijọ́ rẹ kúrò?** Èyí ṣe pàtàkì fún ọ̀nà sidecar àtijọ́ nìkan. Da dátà nódù tó ti wà tẹ́lẹ̀ kọ̀ sílẹ̀ lẹ́yìn tí o ti pa á dáadáa; bí bẹ́ẹ̀ kọ́, ìtọ́sọ́nà pápá ṣàlàyé àwọn àṣàyàn láti inú snapshot tàbí láti bẹ̀rẹ̀ láti òfo.
5. **Ibo ni owó náà yóò lọ sí?** **Ironwood.** Sprout gba ọ̀nà kọjá Sapling kọ́kọ́ nítorí kò sí Ìṣípò Owó tààrà kan ṣoṣo láti Sprout sí Ironwood. Má ṣe dúró sí Sapling.

### Ìtọ́sọ́nà Pápá Ìṣíkiri Púùlù ZEC Kíkún

Fún ìtọ́kasí ìṣíkiri pípé, pẹ̀lú àwọn ọ̀nà ìmúpadàbọ̀ kíkún, àwọn àṣẹ, Owó Nẹ́tíwọ́ọ̀kì, ohun èlò ẹ̀rọ tó nílò, àwọn ọ̀ràn Àṣírí, ìtúnṣe ìṣòro àti àkíyèsí orísun, ka ìtọ́sọ́nà kíkún náà.

**Ẹ̀yà 1.1 · Túnṣe September 18, 2026**

[Ka Ìtọ́sọ́nà Pápá Ìṣíkiri Púùlù ZEC kíkún ní ZecHub](/research/zec-pool-migration/view)

## Ìmúpadàbọ̀ Owó pẹ̀lú Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ni arọ́pò Zcash tí a ṣì ń tọ́jú fún YWallet láti ọ̀dọ̀ olùdàgbàsókè kan náà. Ó ṣe àtìlẹ́yìn fún àwọn ọ̀nà ìmúpadàbọ̀ Gbangba àti ti ìgbàlódé Tí a dáàbò bò, títí kan àwọn kọ́kọ́rọ́ Sapling àtijọ́, ṣùgbọ́n **kì í ṣe Sprout**.

Àwọn ipò méjì ni a ṣàlàyé níbí:

1. **Mímú àkọọ́lẹ̀ padà** láti inú Ọ̀rọ̀ Ìmúpadàbọ̀, kọ́kọ́rọ́ àṣírí, tàbí viewing key
2. **Ìgbálẹ̀ owó** kúrò nínú Àpò Owó tí ó ti ṣe àtìlẹ́yìn fún Àdírẹ́sì Gbangba nìkan

### 1) Mímú Àkọọ́lẹ̀ Padà

1. Fi Zkool sí ẹ̀rọ láti ojú-ewé [ìtújáde](https://github.com/hhanh00/zkool2/releases) kí o sì ṣí i
2. Lórí **Account Manager** (ojú-ewé àkọ́kọ́), tẹ bọ́tìnì **+** láti lọ sí ojú-ewé **New Account**
3. Tẹ **Account Name** láti fi mọ àkọọ́lẹ̀ yìí
4. Tan **Restore Account?**. Èyí yóò fi àwọn pápá kọ́kọ́rọ́ àti gíga ìbẹ̀rẹ̀ hàn
5. Lẹ̀ kọ́kọ́rọ́ rẹ sínú **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool gba Ọ̀rọ̀ Ìmúpadàbọ̀, àwọn kọ́kọ́rọ́ àṣírí Sapling, àwọn kọ́kọ́rọ́ títẹ̀síwájú Gbangba àti viewing key tí a ṣe àtìlẹ́yìn fún. Viewing key jẹ́ fún kíkà nìkan, kò sì lè fúnni ní àṣẹ láti ná owó.
6. Tẹ **Birth Height** fún àkọọ́lẹ̀ àtijọ́. Zkool kì í ṣàyẹ̀wò àwọn Búlọ́ọ̀kù ṣáájú gíga yìí, nítorí náà yan gíga kan tó ṣáájú ìgbòkègbodò àkọ́kọ́ ti Àpò Owó náà tí o kò bá dá ọ lójú. Gíga ìbẹ̀rẹ̀ tó pẹ́ jù lè mú kí ó dà bíi pé àwọn Ìṣípò Owó gidi kò sí.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Fi àkọọ́lẹ̀ náà pamọ́, lẹ́yìn náà mú kí ó ṣiṣẹ́pọ̀

### Mímú ọ̀rọ̀ ìmúpadàbọ̀ láti inú Àpò Owó mìíràn padà

Tí ọ̀rọ̀ ìmúpadàbọ̀ náà bá wá láti inú Àpò Owó tó ń tẹ̀lé ZIP 316 — títí kan ZODL (tí a ń pè tẹ́lẹ̀ ní Zashi), Zingo, tàbí zcashd — tan **Advanced Options** kí o sì ṣiṣẹ́ **Use Internal Change** kí o tó fi pamọ́.

ZIP 316 ń lo àdírẹ́sì àtúnṣe/inú ọ̀tọ̀. Mímú ọ̀kan nínú àwọn àkọọ́lẹ̀ wọ̀nyí padà láìlo **Use Internal Change** lè mú kí àwọn owó àtúnṣe dà bí ẹni pé wọ́n sọnù bí ó tilẹ̀ jẹ́ pé wọ́n ṣì wà.

Àwọn pápá méjì míì wà lábẹ́ **Advanced Options**:

- **Extra Passphrase (optional)**, bí Àpò Owó àkọ́kọ́ bá lò ó nìkan
- **Account Index**, bí Àpò Owó àkọ́kọ́ bá ní ọ̀pọ̀ àkọọ́lẹ̀ lórí ọ̀rọ̀ ìmúpadàbọ̀ kan. Owó náà lè wà lábẹ́ nọ́mbà atọ́ka mìíràn

> **Àwọn méjèèjì yìí máa ń hàn lẹ́yìn tí Ọ̀rọ̀ Ìmúpadàbọ̀ tó bófin mu bá wà nínú pápá Key.** Tí pápá náà bá ṣófo, tàbí tí kọ́kọ́rọ́ àṣírí tàbí viewing key bá wà nínú rẹ̀, Zkool máa ń fi **Use Internal Change** àti **H/W Ledger** nìkan hàn. Lẹ̀ ọ̀rọ̀ ìmúpadàbọ̀ náà kọ́kọ́, lẹ́yìn náà ṣí Advanced Options.

### 2) Ìgbálẹ̀ Owó Láti Inú Àpò Owó Gbangba Nìkan

Tí Àpò Owó tàbí àkọọ́lẹ̀ àtijọ́ bá ní **ZEC Gbangba nìkan**, mú àkọọ́lẹ̀ náà padà kọ́kọ́, wá gbogbo Àdírẹ́sì Gbangba tí a ti lò, lẹ́yìn náà gbé owó náà lọ sí ibi tí a ń gba owó Tí a dáàbò bò tuntun tí o ń ṣàkóso. Má ṣe rò pé orúkọ Àpò Owó àtijọ́ kan sábà máa ń jẹ́ ti Gbangba nìkan; àwọn ọjà kan fi àtìlẹ́yìn fún ohun Tí a dáàbò bò kún un nínú àwọn ẹ̀yà tó tẹ̀lé.

1. Mú àkọọ́lẹ̀ náà padà nípa lílo àwọn ìgbésẹ̀ tó wà lókè
2. Ṣí àkọọ́lẹ̀ náà kí o sì lọ sí ojú-ewé **Receive Funds**
3. Tẹ àmì gíláàsì tó wà lókè (**Find other transparent addresses**). Àwọn Àpò Owó tó máa ń yí Àdírẹ́sì padà, bíi Ledger àti Exodus, máa ń dá ọ̀pọ̀ Àdírẹ́sì Gbangba jáde láti inú ọ̀rọ̀ ìmúpadàbọ̀ kan, èyí sì máa ń rí àwọn tó ní owó
4. **Tún àkọọ́lẹ̀ ṣe kí o sì mú un ṣiṣẹ́pọ̀ lẹ́yìn náà.** Àwọn Àdírẹ́sì tuntun tí a rí yóò gba ìwọ̀ntúnwọ̀nsì wọn nígbà àyẹ̀wò tó tẹ̀lé nìkan, nítorí náà fífi ìgbésẹ̀ yìí sílẹ̀ máa ń mú kí ó dà bíi pé ìgbálẹ̀ náà kò rí ohunkóhun
5. Lọ sí ojú-ewé **Send**. Lẹ́gbẹ̀ẹ́ ìwọ̀ntúnwọ̀nsì náà, wàá rí àwọn bọ́tìnì àmì mẹ́ta. Wọn kò ní àkọlé, nítorí náà gbé kọsọ lé wọn tàbí tẹ̀ wọ́n mú láti rí orúkọ wọn:
   - **Shield One** (àpáta ààbò tí a yàlà) máa ń gbé owó láti Àdírẹ́sì Gbangba kan lẹ́ẹ̀kọ̀ọ̀kan
   - **Shield All** (àpáta ààbò líle) máa ń gbé gbogbo owó kúrò ní gbogbo Àdírẹ́sì Gbangba lẹ́ẹ̀kan náà
   - **Unshield All** (títì tí ó ṣí) máa ń lọ sí ọ̀nà kejì, sínú Àdírẹ́sì Gbangba kan

> **Shield One ni àṣàyàn tó dá Àṣírí síi.** Dídáàbò bo ọ̀pọ̀ Àdírẹ́sì nínú Ìṣípò Owó kan máa ń so wọ́n pọ̀ ní gbangba gẹ́gẹ́ bí ohun ìní ẹni kan náà. Zkool fúnra rẹ̀ ń kìlọ̀ nípa èyí kí o tó ṣiṣẹ́ Shield All.

6. Ṣàyẹ̀wò Ìṣípò Owó náà kí o sì fi ránṣẹ́

Unshield All wúlò nígbà tí o bá ń yọ owó sí Ilé paṣípààrọ̀ tó ń gba Àdírẹ́sì Gbangba nìkan. Àwọn bọ́tìnì ìdáàbòbò máa ń hàn bí àkọọ́lẹ̀ náà bá ní Àdírẹ́sì Tí a dáàbò bò, Unshield All yóò sì hàn bí ó bá ní Àdírẹ́sì Gbangba.

## Zecwallet Lite àti ìmúpadàbọ̀ Àpò Owó àtijọ́ pẹ̀lú Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) kò sí lábẹ́ ìtọ́jú mọ́, a sì ti fi ibi ìpamọ́ kóòdù rẹ̀ pamọ́. Bí ó ṣe ń mú àwọn kọ́kọ́rọ́ jáde yàtọ̀ sí ìṣètò tí àwọn Àpò Owó tuntun ń lò, nítorí náà kíkó gbólóhùn kan náà wọlé sínú Àpò Owó òde òní lè mú kí owó tó wà ní àwọn Àdírẹ́sì àfikún tí Zecwallet Lite mú jáde pàdánù. [Argos](https://argos.sovright.com), láti ọ̀dọ̀ Sovright, jẹ́ ibi iṣẹ́ ìmúpadàbọ̀ kọ̀ǹpútà tí a ṣe fún èyí àti àwọn ipò ìmúpadàbọ̀ àtijọ́ mìíràn.

Argos ń ka àwọn ọ̀rọ̀ ìmúpadàbọ̀ Zecwallet Lite àti àwọn fáìlì Àpò Owó, zcashd `wallet.dat`, àti àwọn spending key títẹ̀síwájú Sapling tó dúró lọ́tọ̀, ó sì ń mú owó Gbangba, Sapling àti Orchard padà láti inú wọn. Láti ẹ̀yà 2.0.0, kò ṣàyẹ̀wò tàbí ná Sprout mọ́: tí fáìlì Àpò Owó bá ní àwọn àkọsílẹ̀ Sprout, Argos á dá wọn mọ̀, á ṣàlàyé ìdíwọ́ NU7, á sì mú àwọn kọ́kọ́rọ́ yòókù padà. Argos jẹ́ irinṣẹ́ ìmúpadàbọ̀, kì í ṣe Àpò Owó fún lílò ojoojúmọ́: yẹ ohun ìpilẹ̀ wò lórí ẹ̀rọ rẹ, ṣe àyẹ̀wò, lẹ́yìn náà gbé owó lọ sí Àpò Owó tí a ṣì ń tọ́jú tí o ń ṣàkóso.

Least Authority [ṣàyẹ̀wò ààbò](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) irinṣẹ́ náà. Ìmúpadàbọ̀ fúnra rẹ̀ jẹ́ ọ̀fẹ́. Ẹ̀bùn àṣàyàn sí Sovright lè hàn nígbà ìgbálẹ̀.

> **Má ṣe tẹ ọ̀rọ̀ ìmúpadàbọ̀ sínú ojú-òpó wẹ́ẹ̀bù.** Ojú-òpó Argos jẹ́ fún gbígbà fáìlì àti [ìtọ́sọ́nà olùlò](https://argos.sovright.com/guide.html) nìkan. Àwọn kọ́kọ́rọ́ dúró sínú àìrídìmú kọ̀ǹpútà tí a fọwọ́ sí. Ìmúdájú náà wáyé ní agbègbè lórí àyẹ̀wò àpapọ̀ BIP-39. Pápá ọ̀rọ̀ ìmúpadàbọ̀ máa ń ṣófo nígbà tí àyẹ̀wò bá bẹ̀rẹ̀. Ẹnikẹ́ni tó bá fi ìránṣẹ́ ránṣẹ́ sí ọ, tó sì béèrè fún ọ̀rọ̀ ìmúpadàbọ̀ yẹn láti “ràn ọ́ lọ́wọ́ láti gba owó rẹ padà” ń gbìyànjú láti tàn ọ jẹ.

### Kí o tó ṣí Argos

1. Gba àìrídìmú kọ̀ǹpútà láti ojú-òpó [osìṣẹ́ ti Argos](https://argos.sovright.com) tàbí ojú-ewé ìtújáde [GitHub](https://github.com/sovright/argos/releases). Jẹ́rìí àwọn checksum tàbí àmì ìfọwọ́sí tí wọ́n bá tẹ̀ jáde.
2. Lo **Argos 2.0.0 tàbí tuntun ju**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) ṣe àtúnṣe ìtòlẹ́sẹẹsẹ Ìfohùnṣọ̀kan fún NU7, pẹ̀lú yíyan ẹ̀ka Ìṣípò Owó, àkókò ìparí àti ààlà ìṣe Tí a dáàbò bò, ó sì pín àwọn ìgbálẹ̀ ńlá sí àwọn ìpele. Àwọn olùlò ẹ̀yà 1.6.1 àti àwọn tó ti ṣáájú rẹ̀ yẹ kí wọ́n ṣe àtúnṣe sí ẹ̀yà tuntun kí wọ́n tó ṣe ìgbálẹ̀ tuntun kankan. Tí ìmúpadàbọ̀ bá dáwọ́ dúró nígbà tí o ń lo ẹ̀yà àtijọ́, pa Àpò Owó àkọ́kọ́ àti dátà ìmúpadàbọ̀ àtijọ́ mọ́: ṣíṣe àtúnṣe kò sọ àwọn Ìṣípò Owó tí a fọwọ́ sí tẹ́lẹ̀ di èyí tó bófin mu. Ṣàyẹ̀wò ipò Ìṣípò Owó tí a fi pamọ́, lẹ́yìn náà ṣe àyẹ̀wò tuntun kí o sì ṣàyẹ̀wò àbá náà kí o tó tún ṣe ìgbálẹ̀.
3. Ṣiṣẹ́ lórí ẹ̀rọ tí o fọkàn tán. Ó dára kí o lo ìṣàmìpamọ́ gbogbo disiki. Má ṣe pín ojú ìbòjú nígbà tí ọ̀rọ̀ ìmúpadàbọ̀, ọ̀rọ̀ aṣínà àfikún, tàbí spending key bá hàn.
4. Mú Àdírẹ́sì Àpapọ̀ kan sílẹ̀ gẹ́gẹ́ bí ibi tí owó yóò lọ, láti inú Àpò Owó tí a ṣì ń tọ́jú tí o ń ṣàkóso, bíi [ZODL](https://zodl.com/). Jẹ́rìí Àdírẹ́sì náà nínú Àpò Owó yẹn kí o tó lẹ̀ ẹ́ sínú Argos.

### Ìmúpadàbọ̀ ọ̀rọ̀ ìmúpadàbọ̀

1. Ṣí Argos kí o sì yan **I have my 24-word seed phrase**. Ìmúpadàbọ̀ ọ̀rọ̀ ìmúpadàbọ̀ kò nílò fáìlì Àpò Owó.
2. Lẹ̀ gbólóhùn náà kí o sì tẹ **Validate seed**. Tí ó bá sọ pé ọ̀rọ̀ ìmúpadàbọ̀ náà bófin mu, tẹ̀síwájú.
3. Tẹ [**gíga Búlọ́ọ̀kù ọjọ́ ìbí**](../using-zcash/wallet-birthday-height), tàbí ìṣírò tó sún mọ́ àkókò tí a dá Àpò Owó náà. Gíga tó ṣáájú máa ń lọ lọ́ra, ṣùgbọ́n ó dáàbò bo ọ́ ju ṣíṣe àfojúsùn àkókò tó pẹ́ jù lọ.
4. Lábẹ́ àwọn ìṣàkóso server, lo àṣàyàn server lọ́wọ́lọ́wọ́, tàbí tẹ àwọn URL lightwalletd. A máa ń dán àwọn URL tó yà sọ́tọ̀ pẹ̀lú kọ́mà wò ní ìtòlẹ́sẹẹsẹ wọn. Àwọn àpẹẹrẹ gbogbogbòò:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Lẹ̀ Àdírẹ́sì Àpapọ̀ ibi tí owó yóò lọ.
6. Tẹ **start scan**. Èyí lè gba ìṣẹ́jú díẹ̀ tàbí ọjọ́ púpọ̀, ó sinmi lórí gíga ọjọ́ ìbí. O lè jáde kí o sì tún ṣí ibi iṣẹ́ kan náà; àyẹ̀wò náà yóò tẹ̀síwájú.
7. Nígbà tí àyẹ̀wò bá parí, ṣàyẹ̀wò ìwọ̀ntúnwọ̀nsì, ìṣírò Owó Nẹ́tíwọ́ọ̀kì àti ibi tí owó yóò lọ, lẹ́yìn náà tẹ **sweep**.

Fífi ìgbálẹ̀ ránṣẹ́ kò ṣeé yí padà. Pa fáìlì Àpò Owó àkọ́kọ́ mọ́ títí gbogbo Púùlù tó yẹ yóò fi gbálẹ̀, tí Àpò Owó ibi tí owó ń lọ yóò sì fi hàn pé owó tó yẹ dé. Nígbà tí ìmúpadàbọ̀ bá parí, dá lílo àwọn àṣírí àtijọ́ dúró dípò lílo wọn fún ìgbòkègbodò tuntun.

### Àwọn fáìlì Àpò Owó àti àwọn kọ́kọ́rọ́ tó dúró lọ́tọ̀

Lórí ojú-ìbẹ̀rẹ̀, **I have a wallet file** kan fáìlì Zecwallet Lite, zcashd `wallet.dat`, tàbí àwọn spending key títẹ̀síwájú Sapling tó dúró lọ́tọ̀. A kò lè gbálẹ̀ àwọn spending key Sprout tó dúró lọ́tọ̀ mọ́ (wo àwọn àkíyèsí [Sprout](#sprout-notes)).

Argos ń ka àwọn fáìlì Àpò Owó láìyí wọn padà. Tí Àpò Owó náà bá ní ìṣàmìpamọ́, tẹ ọ̀rọ̀ aṣínà náà nígbà tí a bá béèrè; a lò ó sínú ìrántí ẹ̀rọ, a kò sì kọ ọ́ sí disiki. Ṣàyẹ̀wò iye àwọn kọ́kọ́rọ́ Gbangba, Sapling, àti Sprout kí o tó bẹ̀rẹ̀ àyẹ̀wò.

A kò gba viewing key fún ìgbálẹ̀ nítorí wọn kò lè fúnni ní àṣẹ láti ná owó.

### Àwọn àkíyèsí Sprout

Argos 1.x lè ṣàyẹ̀wò àwọn Ẹyọ-owó Sprout kí ó sì gbálẹ̀ wọn sínú Sapling. NU7 dí àwọn Ìṣípò Owó ẹ̀yà 4, fọ́ọ̀mù kan ṣoṣo tó lè ná owó Sprout, nítorí náà [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ti yọ àyẹ̀wò àti ìnáwó Sprout kúrò. Kíkó Àpò Owó wọlé ṣì máa ń dá àwọn àkọsílẹ̀ Sprout mọ̀, ó sì máa ń ṣàlàyé ìdíwọ́ náà nígbà tí ó ń mú àwọn kọ́kọ́rọ́ tí a ṣe àtìlẹ́yìn fún padà.

Tí o bá ní owó Sprout, pa `wallet.dat`, spending key Sprout àti ibi ìpamọ́ àyẹ̀wò èyíkéyìí tí Argos àtijọ́ kọ sílẹ̀ mọ́. ZIP 2003 kò jó owó Sprout, ó sì jẹ́ kí ọ̀nà ìmúpadàbọ̀ ọjọ́ iwájú ṣeé ṣe, bó tilẹ̀ jẹ́ pé kò sí ètò fún un.

## Àwọn owó tí a gba padà àti Púùlù Ironwood

Láti ìgbà tí àtúnṣe Ironwood (NU6.3) ti bẹ̀rẹ̀ iṣẹ́ ní ọjọ́ 28 Oṣù Keje 2026, Púùlù Orchard ti di ohun tí a lè ná láti inú rẹ̀ nìkan. Kò sí iye tuntun tó lè wọ inú rẹ̀, iye tó ti wà nínú rẹ̀ sì máa ń jáde nípasẹ̀ turnstile sí Ironwood.

Tí àwọn owó tí o gba padà bá wà nínú Orchard, gbé wọn lọ sí Ironwood nípa lílo **ọ̀nà ìṣípadà owó inú Àpò Owó òde òní**. Orchard jẹ́ fún jíjáde nìkan lẹ́yìn NU6.3.

Zkool 6.37.0 ni ẹ̀dà òde òní ní ọjọ́ 12 Oṣù Kọkànlá 2026, ó sì ń ṣe àtìlẹ́yìn fún Ironwood. Lo ẹ̀dà 6.35.0 tàbí tuntun ju bẹ́ẹ̀ lọ: àwọn ẹ̀dà àtijọ́ kò mọ ibi gíga ìmúṣiṣẹ́ Mainnet ti NU7 (búlọ́ọ̀kù 3,543,405), nítorí náà wọ́n ń kọ àwọn Ìṣípò Owó fún àwọn òfin ṣáájú NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Apẹrẹ ìṣípadà owó rẹ̀ dojú kọ Àṣírí, ṣùgbọ́n kò túmọ̀ sí pé ó bá ìbámu ZIP 318 mu. Àwọn Àpò Owó òde òní mìíràn lè lo ìṣípadà owó onípele tí ó tẹ̀lé ZIP 318. Tẹ̀lé ojú ìṣípadà owó àti àkọsílẹ̀ ẹ̀dà ti Àpò Owó tí a fi sí ẹ̀rọ rẹ lọ́wọ́lọ́wọ́ dípò ṣíṣe iye tàbí ìtòlẹ́sẹẹsẹ àfọwọ́ṣe tuntun.

Ìṣípadà owó onípele lè lo ọ̀pọ̀ Ìṣípò Owó, nítorí náà gbogbo Owó Nẹ́tíwọ́ọ̀kì lè ga ju ti ìfìránṣẹ́ lẹ́ẹ̀kan lọ.

> **Àwọn iye ìṣípadà owó hàn gbangba.** Nígbà tí iye bá kọjá turnstile, iye àti gíga búlọ́ọ̀kù hàn lórí chain bí ó tilẹ̀ jẹ́ pé olùránṣẹ́ àti olùgbà ṣì jẹ́ Tí a dáàbò bò. Lo ìlànà ìṣípadà owó àṣírí/onípele tí ó wà nínú Àpò Owó nígbà tí Àṣírí bá ṣe pàtàkì, kí o sì lo Àṣírí ní ipele nẹ́tíwọ́ọ̀kì bíi Tor tàbí ìpele Àṣírí míì tí a gbẹ́kẹ̀ lé níbi tó bá yẹ. Àṣírí nẹ́tíwọ́ọ̀kì lè fi ìsopọ̀ IP rẹ pamọ́; kò fi iye tí ó kọjá hàn gbangba pamọ́.

## Ìgbàpadà Jíjinlẹ̀ pẹ̀lú ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) jẹ́ iṣẹ́ ìgbàpadà Zingo Labs tó ṣì ń lọ lọ́wọ́, tí ó dojú kọ àwọn fáìlì Àpò Owó Zecwallet Lite àti ìṣípadà sí ọ̀nà ìkọ̀wé Àpò Owó mìíràn lọ́wọ́lọ́wọ́. README rẹ̀ ń tọ́ àwọn tó fẹ́ gba owó padà sí àṣàyàn ìjáde **Zingolib** lọ́wọ́lọ́wọ́, nígbà tí ìtìlẹ́yìn ZeWIF tó péye ṣì ń lọ lọ́wọ́.

Ka a sí irinṣẹ́ fún àwọn ọ̀ràn àrà ọ̀tọ̀ tó díjú dípò ọ̀nà ìgbàpadà àkọ́kọ́. Fún àwọn irúgbìn Zecwallet Lite déédéé, àwọn fáìlì Àpò Owó, zcashd `wallet.dat`, àti àwọn spending key aládàáṣe tí a ń ṣe àtìlẹ́yìn fún, kọ́kọ́ gbìyànjú Argos. Ṣàyẹ̀wò ohunkóhun tí a bá gbà padà nípasẹ̀ ZExCavator nínú Àpò Owó tí a ń tọ́jú kí o tó gbẹ́kẹ̀ lé e.

## Ìgbàpadà Ọ̀jọ̀gbọ́n nígbà tí o kò bá ní irúgbìn náà

Tí irúgbìn tàbí kọ́kọ́rọ́ bá sọnù, ìmúpadàbọ̀ tí o gbàlejò fúnra rẹ kò lè bẹ̀rẹ̀. Àwọn kan ní ipò yìí máa ń lo ilé-iṣẹ́ ìgbàpadà ọ̀jọ̀gbọ́n fún àwọn ọ̀rọ̀ aṣínà tí wọ́n gbàgbé, ìbàjẹ́ ẹ̀rọ, tàbí àwọn disiki tí kò ṣeé kà.

Ọ̀nà yẹn yàtọ̀ sí mímú irúgbìn tí o ṣì ní padà. Má ṣe fi irúgbìn tó ṣì ń ṣiṣẹ́ fún ẹnikẹ́ni tó bá sọ pé òun máa “gba” á padà fún ọ. Ẹ̀tàn irú iṣẹ́ yìí wọ́pọ̀.

[Unciphered](https://unciphered.com) jẹ́ ọ̀kan lára àwọn ilé-iṣẹ́ tó ń ṣe iṣẹ́ yìí fúnra wọn, tí àwọn ibi bíi Wired sì ti ṣe àkọsílẹ̀ nípa rẹ̀. Ilé-iṣẹ́ náà ń ṣe iṣẹ́ ìgbàpadà krípítò gbogbogbòò, kì í ṣe irinṣẹ́ pàtó fún Zcash, wọ́n sì ń gba owó fún iṣẹ́ náà. ZecHub kò fọwọ́ sí ilé-iṣẹ́ ìgbàpadà kankan. Tí o bá yan ọ̀nà yìí, jẹ́rìí sí domain òṣìṣẹ́ náà fúnra rẹ, kí o sì gbà pé ẹnikẹ́ni tó kọ́kọ́ fi DM ránṣẹ́ sí ọ jẹ́ afòmọ́ra.

Tí o bá ṣì ní irúgbìn tàbí spending key tó ń ṣiṣẹ́, bẹ̀rẹ̀ pẹ̀lú ọ̀nà ìgbàpadà tí o gbàlejò fúnra rẹ bíi Zkool tàbí Argos lórí ẹ̀rọ tìrẹ dípò bẹ́ẹ̀.

## YWallet kò sí ní ìtọ́jú mọ́

YWallet ni irinṣẹ́ ìgbàpadà tí a dábàá lórí ojú-ewé yìí fún ìgbà pípẹ́, ọ̀pọ̀ ìtọ́sọ́nà àtijọ́ sì ṣì ń tọ́ka sí i.

Olùdàgbàsókè rẹ̀ sọ ní báyìí pé YWallet kò ṣe àtìlẹ́yìn fún Zcash mọ́ láti ìgbà àtúnṣe Ironwood, ó sì ń tọ́ àwọn olùlò Zcash sí **Zkool**, tó jẹ́ arọ́pò tí wọ́n ń tọ́jú. Pa ohun èlò irúgbìn/kọ́kọ́rọ́ YWallet àtijọ́ mọ́, ṣùgbọ́n má ṣe bẹ̀rẹ̀ ìṣípadà Zcash tuntun nínú YWallet.

Tí o bá ti ní ohun èlò ìgbàpadà Zcash láti ọ̀dọ̀ YWallet tẹ́lẹ̀, mú un padà sínú Zkool nípa lílo ọ̀nà irúgbìn/kọ́kọ́rọ́ tí a ṣe àtìlẹ́yìn fún lókè.

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Àwọn Àpò Owó](/using-zcash/wallets) - àwọn Àpò Owó wo ni a ṣì ń tọ́jú àti ìmúrasílẹ̀ wọn fún Ironwood, títí kan Argos
- [Ironwood](/zcash-tech/ironwood) - ohun tí àtúnṣe náà yí padà àti ìdí tí àwọn owó fi ń ṣí lọ
- [Ọ̀rọ̀ Ìfiránṣẹ́](/using-zcash/memos) - bí àwọn ọ̀rọ̀ ìfiránṣẹ́ tí a ṣe ìṣàmìpamọ́ ṣe ń ṣiṣẹ́
- [Àwọn Kọ́kọ́rọ́ Wiwo](/zcash-tech/viewing-keys) - àyè kíkà nìkan láìsí agbára láti ná owó
- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn ojú-ọ̀nà lightwalletd gbogbogbòò tí Argos lè lò
- [Argos ìtọ́sọ́nà olùlò](https://argos.sovright.com/guide.html) - ìtọ́sọ́nà ìgbésẹ̀-ní-ìgbésẹ̀ òṣìṣẹ́ láti ọ̀dọ̀ Sovright
- [Naomi Brockwell lórí àwọn irinṣẹ́ ìgbàpadà](https://x.com/naomibrockwell/status/2079146521405333526) - ìtọ́sọ́nà ìgbésẹ̀-ní-ìgbésẹ̀ Argos àti àlàyé nípa ìgbàpadà ọ̀jọ̀gbọ́n
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - tọpinpin Ìṣípò Owó ZEC kan nípasẹ̀ swap THORChain tàbí afárá blockchain Omni NEAR (ọ̀fẹ́, kò nílò kọ́kọ́rọ́, kíkà nìkan)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - àwọn ìgbésẹ̀ agbapadà ti afárá blockchain Omni NEAR fún ìfowópamọ́ ZEC tí wọn kò fi kún àkọọ́lẹ̀ (ọ̀fẹ́, kò nílò kọ́kọ́rọ́, kíkà nìkan)
