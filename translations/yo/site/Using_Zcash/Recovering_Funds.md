# Zcash Ìmúpadàbọ̀ Owó Àpò Owó

> **NU7 ṣiṣẹ́ lórí Mainnet ní November 6, 2026 (UTC), ní Búlọ́ọ̀kù 3,543,405.** Ó fòòfin de àwọn Ìṣípò Owó ẹ̀yà 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), àwọn owó Sprout sì lè ná ní àwọn Ìṣípò Owó ẹ̀yà 4 nìkan, nítorí náà ọ̀nà ìṣípadà kúrò nínú Púùlù Sprout àtijọ́ kò ṣiṣẹ́ mọ́.
>
> **Sprout ti di dídì sínú yìnyín báyìí.** Àwọn irinṣẹ́ tó wà kò lè gbé àwọn owó Sprout lọ sínú Sapling, Àwọn Àdírẹ́sì Gbangba, tàbí ibòmíràn mọ́. ZIP 2003 kò jó àwọn owó Sprout, ó sì ṣì fi ààyè sílẹ̀ fún ọ̀nà ìmúpadàbọ̀ kan lọ́jọ́ iwájú, ṣùgbọ́n kò sí èyí tí a ṣètò lọ́wọ́lọ́wọ́. Bí o bá ní àwọn kọ́kọ́rọ́ Sprout, pa wọ́n mọ́ ní ààbò.

Ọ̀nà ìmúpadàbọ̀ tó lè ṣiṣẹ́ sinmi lórí ohun tó ṣì ní àti ibi tí owó náà wà. Àwọn ọ̀rọ̀ ìmúpadàbọ̀, àwọn spending key, viewing key, àti àwọn fáìlì àpò owó kì í ṣe ohun kan náà. Ọ̀rọ̀ Ìmúpadàbọ̀ lè yọ àwọn kọ́kọ́rọ́ àpò owó jáde fún ọ̀pọ̀ Àpò Owó, ṣùgbọ́n kò rọ́pò gbogbo kọ́kọ́rọ́ àtijọ́ tàbí fáìlì àpò owó. Viewing key lè fi ìṣe Tí a dáàbò bò hàn, ṣùgbọ́n kò lè fúnni ní àṣẹ láti ná owó.

## Ààbò àti ojúṣe

Ó ṣe pàtàkì kí àwọn olùlò lóye ewu tó wà nínú lílo àwọn kọ́kọ́rọ́ àṣírí, kí wọ́n sì dáàbò bo àwọn kọ́kọ́rọ́ wọ̀nyí kúrò lọ́wọ́ àṣẹ àìtọ́. Ààbò owó sinmi lórí ojúṣe olùlò láti dáàbò bo àwọn kọ́kọ́rọ́ àṣírí wọn. Ìmúpadàbọ̀ sinmi lórí níní àṣẹ lílo owó tó tọ́ àti ọ̀nà tó ṣì ní àtìlẹ́yìn fún Púùlù tó ní owó náà. Pa àwọn ohun èlò ìmúpadàbọ̀ mọ́ ní àṣírí, má sì ṣe pín àwọn ọ̀rọ̀ ìmúpadàbọ̀, àwọn spending key, tàbí àwọn fáìlì àpò owó fún ẹnikẹ́ni tí o kò gbẹ́kẹ̀ lé.

## Bẹ̀rẹ̀ pẹ̀lú ohun tó ní

> **Kí o tó bẹ̀rẹ̀:** kọ́kọ́ mọ̀ dájú **ohun tí o fẹ́ mú padà àti àwọn ohun èlò ìmúpadàbọ̀ tí o ṣì ní**. Ọ̀rọ̀ ìmúpadàbọ̀ Àpò Owó òde òní tàbí spending key tí a ṣì ń ṣe àtìlẹ́yìn fún tí kì í ṣe Sprout lè nílò ìmúpadàbọ̀ déédéé nìkan. Àwọn ohun èlò àtijọ́ — bíi ọ̀rọ̀ ìmúpadàbọ̀ Zecwallet Lite, `wallet.dat` àtijọ́, tàbí spending key Sapling tàbí Sprout tí ó wà lọ́tọ̀ — lè nílò ọ̀nà ìmúpadàbọ̀ pàtó kan.
>
> Bí o bá rò pé àwọn owó wà nínú **Sprout**, jẹ́rìí pé o ṣì ní àṣẹ láti ná wọn kí o tó fi àkókò sí ìmúpadàbọ̀. Àdírẹ́sì `zc...` tàbí ohun èlò wíwo nìkan kò tó láti gbé àwọn owó náà.
>
> **YWallet kò ṣe àtìlẹ́yìn fún Zcash mọ́ lẹ́yìn Ironwood.** Lo **Zkool** fún ìmúpadàbọ̀ déédéé tí kì í ṣe Sprout pẹ̀lú àwọn ọ̀rọ̀ ìmúpadàbọ̀ àti kọ́kọ́rọ́ tí a ṣì ń ṣe àtìlẹ́yìn fún. Lo **Argos** 2.0.0 tàbí tuntun jù fún ìmúpadàbọ̀ Zecwallet Lite, àwọn fáìlì àpò owó àtijọ́, àti àwọn spending key Sapling tí ó wà lọ́tọ̀. A kò lè gbé àwọn owó Sprout mọ́ láti ìgbà NU7 (wo àkọsílẹ̀ tó wà lókè); Argos ṣì ń dá àwọn àkọsílẹ̀ Sprout mọ̀ nínú fáìlì àpò owó, ṣùgbọ́n kò ṣàyẹ̀wò tàbí ná wọn mọ́.
>
> Lo tábìlì tó wà ní ìsàlẹ̀ gẹ́gẹ́ bí **ohun tí o ní gan-an**, kì í ṣe irinṣẹ́ ìmúpadàbọ̀ tí o rántí pé o ti lò tẹ́lẹ̀.

| Ohun tí o ní | Bẹ̀rẹ̀ níbí |
| --- | --- |
| Ọ̀rọ̀ Ìmúpadàbọ̀ tàbí spending key **tí kì í ṣe Sprout tí a ṣì ń ṣe àtìlẹ́yìn fún** láti inú Àpò Owó òde òní tàbí èyí tí a ṣì ń tọ́jú láìpẹ́ yìí, títí kan àwọn ohun èlò YWallet Zcash àtijọ́ | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key nìkan** | Zkool lè kó àwọn viewing key tí a ṣì ń ṣe àtìlẹ́yìn fún wọlé fún wíwọlé kíkà-nìkan, ṣùgbọ́n viewing key kò lè fúnni ní àṣẹ láti ná owó tí a mú padà. Wá ọ̀rọ̀ ìmúpadàbọ̀ tàbí spending key tó bá a mu. |
| Ọ̀rọ̀ ìmúpadàbọ̀ **Zecwallet Lite** oní-ọ̀rọ̀ 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite tàbí zcashd `wallet.dat`, tàbí spending key Sapling tí ó wà lọ́tọ̀ | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Lo [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) tàbí tuntun jù: èyí ni ìtújáde NU7, ẹgbẹ́ Argos sì ń rọ àwọn olùlò ẹ̀yà 1.6.1 àti àtijọ́ láti ṣe àtúnṣe sí tuntun kí wọ́n tó ṣe sweep tuntun kankan. |
| Àwọn ohun èlò Sprout (ìwọ̀ntúnwọ̀nsì `zc...` nínú `wallet.dat`, tàbí spending key Sprout) | Kò sí irinṣẹ́ tó lè gbé e láti ìgbà NU7; wo àkọsílẹ̀ tó wà ní ìbẹ̀rẹ̀ ojú-ewé yìí. Pa á mọ́ ní ààbò. Ọ̀nà sidecar àtijọ́ nínú [full field guide](/research/zec-pool-migration/view) kò ṣiṣẹ́ lórí Mainnet mọ́. |
| Kò sí ọ̀rọ̀ ìmúpadàbọ̀ tàbí spending key tó ń ṣiṣẹ́, ṣùgbọ́n ẹ̀rọ rẹ̀ ti tì pa, o ti gbàgbé ọ̀rọ̀ aṣínà, tàbí disiki ti bàjẹ́ | [Ìmúpadàbọ̀ Ọ̀jọ̀gbọ́n](#professional-recovery-when-you-do-not-have-the-seed). Má ṣe fi ọ̀rọ̀ ìmúpadàbọ̀ tàbí spending key tó ń ṣiṣẹ́ ránṣẹ́ sí ẹnikẹ́ni tó bá kàn sí ọ láìbéèrè. |

## Àwọn owó Tí a dáàbò bò àtijọ́: Sprout, Sapling àti Orchard

Ó lè pọn dandan láti ṣí àwọn ZEC Tí a dáàbò bò àtijọ́ kúrò níbẹ̀ gẹ́gẹ́ bí ara ìmúpadàbọ̀. Ọ̀nà náà sinmi lórí Púùlù Tí a dáàbò bò tó ní àwọn owó náà lọ́wọ́lọ́wọ́.

### Ọ̀nà wo fún Púùlù wo

| Àwọn owó rẹ wà nínú | Ọ̀nà ìṣípadà | Ohun tí o yẹ kí o ṣe |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (kò ṣeé ṣe mọ́) | Láti ìgbà tí NU7 ṣiṣẹ́ (Búlọ́ọ̀kù 3,543,405), a kò lè gbé àwọn owó Sprout lórí Mainnet; wo àkọsílẹ̀ tó wà lókè. Pa spending key `wallet.dat` tàbí Sprout rẹ mọ́ ní ààbò. Argos 2.0.0 yọ àyẹ̀wò àti lílo owó Sprout kúrò, ọ̀nà sidecar àtijọ́ náà sì sinmi lórí àwọn Ìṣípò Owó ẹ̀yà 4 tí NU7 fòfin de. |
| **Sapling** | **Sapling → Ironwood** | A kò nílò àyíká ìmúpadàbọ̀ Sprout. Lo Àpò Owó òde òní tó lè mú padà tàbí ná owó láti àkáǹtì Sapling pàtó rẹ, tó sì lè kọ àwọn Ìṣípò Owó Ironwood. Àtìlẹ́yìn Ironwood nìkan kò fi hàn pé a ṣe àtìlẹ́yìn fún ìmúpadàbọ̀ Sapling àtijọ́. |
| **Orchard** | **Orchard → Ironwood** | Orchard jẹ́ fún jíjáde nìkan. Lo ìṣàn iṣẹ́ ìṣípadà Orchard-sí-Ironwood tí a ṣe sínú Àpò Owó òde òní tó bá a mu. Wo [Àwọn owó tí a mú padà àti Púùlù Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Ìṣàn ìpinnu ìbéèrè márùn-ún

1. **Ṣé ó jẹ́ Sprout?** Ọ̀rọ̀ Ìmúpadàbọ̀ nìkan ń tọ́ka sí ọ̀nà ìmúpadàbọ̀ ti ìgbà Sapling/Orchard tó ṣẹ̀ṣẹ̀ dé, kì í ṣe Sprout. Àdírẹ́sì `zc...`, tàbí Àpò Owó tí a mú padà tó ń fi ìwọ̀ntúnwọ̀nsì Sprout hàn, ń tọ́ka sí Sprout.
2. **Àwọn ohun èlò ìmúpadàbọ̀ wo ni o ní?** Wá `wallet.dat`, kọ̀ǹpútà àtijọ́ tàbí datadir, àfikún ààbò `z_exportwallet`, tàbí spending key Sprout tí o kó jáde. Àdírẹ́sì `zc...` nìkan kò tó.
3. **Argos tàbí sidecar àtijọ́?** Fún Sprout, kò sí èyíkéyìí tó ń ṣiṣẹ́ láti ìgbà NU7: pa àwọn kọ́kọ́rọ́ mọ́, kí o sì dúró níbí. Fún àwọn owó Gbangba, Sapling tàbí Orchard nínú `wallet.dat`, ọ̀rọ̀ ìmúpadàbọ̀ tàbí fáìlì Zecwallet Lite, tàbí spending key Sapling tí ó wà lọ́tọ̀, lo [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 tàbí tuntun jù.
4. **Ṣé o ti ní datadir zcashd tí a ti mú bá ìsìnàpọ̀, tí a kò sì gé díẹ̀ lára rẹ kúrò?** Èyí ṣe pàtàkì fún ọ̀nà sidecar àtijọ́ nìkan. Da dátà nódù tó ti wà tẹ́lẹ̀ kọ̀ sí ẹ̀dà míì lẹ́yìn tí o ti pa á dáadáa; bí bẹ́ẹ̀ kọ́, field guide náà ṣàlàyé àwọn àṣàyàn snapshot/títún bẹ̀rẹ̀ láti òfo.
5. **Níbo ni àwọn owó náà yóò parí sí?** **Ironwood.** Sprout kọjá nípasẹ̀ Sapling kọ́kọ́ nítorí kò sí Ìṣípò Owó Sprout-sí-Ironwood tààrà kan ṣoṣo. Má ṣe dúró ní Sapling.

### Ìtọ́sọ́nà Pípé fún Ìṣípadà Púùlù ZEC

Fún ìtọ́kasí ìṣípadà pípé, pẹ̀lú àwọn ọ̀nà ìmúpadàbọ̀ tó ṣe kedere, àwọn àṣẹ, Owó Nẹ́tíwọ́ọ̀kì, àwọn ohun èlò ẹ̀rọ tó yẹ, àwọn ìrònú nípa Àṣírí, ìtúnṣe ìṣòro àti àwọn àkọsílẹ̀ orísun, ka ìtọ́sọ́nà pípé náà.

**Ẹ̀yà 1.1 · A ṣe àtúnṣe rẹ̀ ní September 18, 2026**

[Ka Ìtọ́sọ́nà Pípé fún Ìṣípadà Púùlù ZEC ní ZecHub](/research/zec-pool-migration/view)

## Ìmúpadàbọ̀ Owó pẹ̀lú Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ni arọ́pò Zcash tí a ń tọ́jú fún YWallet, láti ọ̀dọ̀ olùdàgbàsókè kan náà. Ó ṣe àtìlẹ́yìn fún àwọn ọ̀nà ìmúpadàbọ̀ Gbangba àti Tí a dáàbò bò òde òní, títí kan àwọn kọ́kọ́rọ́ Sapling àtijọ́, ṣùgbọ́n **kì í ṣe Sprout**.

Àwọn ipò méjì ni a ṣàlàyé níbí:

1. **Mímú àkáǹtì padà** láti inú Ọ̀rọ̀ Ìmúpadàbọ̀, kọ́kọ́rọ́ àṣírí, tàbí viewing key
2. **Gbigba àwọn owó jáde** kúrò nínú Àpò Owó tí ó ti ṣe àtìlẹ́yìn fún Àwọn Àdírẹ́sì Gbangba nìkan ní gbogbo ìgbà

### 1) Mímú Àkáǹtì Padà

1. Fi Zkool sori láti ojú-ewé [ìtújáde](https://github.com/hhanh00/zkool2/releases), kí o sì ṣí i
2. Lórí **Account Manager** (ojú-ewé pàtàkì), tẹ bọ́tìnì **+** láti lọ sí ojú-ìbojú **New Account**
3. Tẹ **Account Name** kan láti fi dá àkáǹtì yìí mọ̀
4. Tan **Restore Account?**. Èyí á fi àwọn pápá kọ́kọ́rọ́ àti birth height hàn
5. Lẹ̀ kọ́kọ́rọ́ rẹ sínú **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool gba àwọn ọ̀rọ̀ ìmúpadàbọ̀, àwọn kọ́kọ́rọ́ àṣírí Sapling, àwọn kọ́kọ́rọ́ Gbangba tí a fẹ̀ síi, àti àwọn viewing key tí a ṣì ń ṣe àtìlẹ́yìn fún. Viewing key fúnni ní wíwọlé kíkà-nìkan, kò sì lè fúnni ní àṣẹ láti ná owó.
6. Tẹ **Birth Height** fún àkáǹtì àtijọ́. Zkool kì í ṣàyẹ̀wò àwọn Búlọ́ọ̀kù ṣáájú gíga yìí, nítorí náà yan gíga tó ṣáájú ìṣe àkọ́kọ́ Àpò Owó bí o kò bá dá ọ lójú. Birth height tó ga jù lè mú kí ó dà bí ẹni pé àwọn Ìṣípò Owó gidi kò sí.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Fi àkáǹtì náà pamọ́, lẹ́yìn náà mú un bá ìsìnàpọ̀

### Mímú ọ̀rọ̀ ìmúpadàbọ̀ láti inú Àpò Owó mìíràn padà

Bí ọ̀rọ̀ ìmúpadàbọ̀ náà bá ti inú Àpò Owó tó tẹ̀lé ZIP 316 wá — títí kan ZODL (tí orúkọ rẹ̀ àtijọ́ jẹ́ Zashi), Zingo, tàbí zcashd — tan **Advanced Options**, kí o sì mú **Use Internal Change** ṣiṣẹ́ kí o tó fi pamọ́.

ZIP 316 ń lo àdírẹ́sì inú/ìyípadà tó yàtọ̀. Mímú ọ̀kan lára àwọn àkáǹtì wọ̀nyí padà láìtan **Use Internal Change** lè mú kí àwọn owó ìyípadà dà bí ẹni pé kò sí, bí ó tilẹ̀ jẹ́ pé àwọn owó náà ṣì wà.

Àwọn pápá méjì míì wà lábẹ́ **Advanced Options**:

- **Extra Passphrase (àṣàyàn)**, kìkì bí Àpò Owó ìpilẹ̀ṣẹ̀ bá lò ó
- **Account Index**, bí Àpò Owó ìpilẹ̀ṣẹ̀ bá ní ọ̀pọ̀ àkáǹtì lórí ọ̀rọ̀ ìmúpadàbọ̀ kan. Àwọn owó náà lè wà lábẹ́ nọ́ńbà atọ́ka mìíràn

> **Àwọn méjèèjì yìí hàn lẹ́yìn tí ọ̀rọ̀ ìmúpadàbọ̀ tó bófin mu bá wà nínú pápá Key nìkan.** Tí pápá náà bá ṣófo, tàbí tí ó bá ní kọ́kọ́rọ́ àṣírí tàbí viewing key, Zkool máa ń fi **Use Internal Change** àti **H/W Ledger** nìkan hàn. Lẹ̀ ọ̀rọ̀ ìmúpadàbọ̀ náà kọ́kọ́, lẹ́yìn náà ṣí Advanced Options.

### 2) Gbigba Àwọn Owó Jáde Láti Inú Àpò Owó Gbangba-Nìkan

Bí Àpò Owó àtijọ́ tàbí àkáǹtì bá ní **ZEC Gbangba nìkan**, kọ́kọ́ mú àkáǹtì náà padà, wá gbogbo àdírẹ́sì Gbangba tí a lò, lẹ́yìn náà gbé àwọn owó náà lọ sí ibi tí a ń darí Tí a dáàbò bò òde òní. Má ṣe rò pé gbogbo ìgbà ni àmì-ọjà Àpò Owó àtijọ́ jẹ́ Gbangba-nìkan; àwọn ọjà kan fi àtìlẹ́yìn Tí a dáàbò bò kún un ní àwọn ẹ̀yà tó jáde lẹ́yìn náà.

1. Mú àkáǹtì náà padà nípa lílo àwọn ìgbésẹ̀ tó wà lókè
2. Ṣí àkáǹtì náà, kí o sì lọ sí ojú-ewé **Receive Funds**
3. Tẹ àmì gíláàsì ìwádìí tó wà lókè (**Find other transparent addresses**). Àwọn Àpò Owó tó ń yí àwọn àdírẹ́sì padà, bíi Ledger àti Exodus, ń ṣẹ̀dá ọ̀pọ̀ Àdírẹ́sì Gbangba láti inú Ọ̀rọ̀ Ìmúpadàbọ̀ kan, èyí sì ń wá àwọn tó ní owó
4. **Ṣètò àkáǹtì náà padà, kí o sì mú un bá ìsìnàpọ̀ lẹ́yìn náà.** Àwọn àdírẹ́sì tuntun tí a rí náà kì í gba ìwọ̀ntúnwọ̀nsì wọn títí di àyẹ̀wò tó tẹ̀ lé, nítorí náà tí o bá fo ìgbésẹ̀ yìí, ó máa dà bí ẹni pé sweep kò rí nǹkan kan
5. Lọ sí ojú-ewé **Send**. Ní ẹ̀gbẹ́ ìwọ̀ntúnwọ̀nsì náà, wàá rí bọ́tìnì àmì mẹ́ta. Wọn kò ní àkọlé, nítorí náà gbé kọsọ sórí wọn tàbí tẹ wọ́n mọ́lẹ̀ díẹ̀ láti rí orúkọ wọn:
   - **Shield One** (ààbò tí a ya ààlà rẹ̀) ń gbé owó láti àdírẹ́sì Gbangba kan lẹ́ẹ̀kan
   - **Shield All** (ààbò tó kún) ń gbé ohun gbogbo láti gbogbo Àdírẹ́sì Gbangba lẹ́ẹ̀kan náà
   - **Unshield All** (títì tí ó ṣí) ń gbé owó lọ sí ọ̀nà kejì, sínú àdírẹ́sì Gbangba kan

> **Shield One ni àṣàyàn tó dá Àṣírí síi.** Dídáàbò bo ọ̀pọ̀ àdírẹ́sì nínú Ìṣípò Owó kan so wọ́n pọ̀ ní gbangba gẹ́gẹ́ bí ohun ìní ẹni kan náà. Zkool fúnra rẹ̀ kìlọ̀ nípa èyí kí ó tó ṣiṣẹ́ Shield All.

6. Ṣàyẹ̀wò Ìṣípò Owó náà, kí o sì fi ránṣẹ́

Unshield All wúlò nígbà tí o bá ń yọ owó sí Ilé paṣípààrọ̀ tó gba Àwọn Àdírẹ́sì Gbangba nìkan. Àwọn bọ́tìnì ìdáàbòbo máa ń hàn bí àkáǹtì náà bá ní àdírẹ́sì Tí a dáàbò bò, Unshield All yóò sì hàn bí ó bá ní àdírẹ́sì Gbangba.

## Zecwallet Lite àti ìmúpadàbọ̀ Àpò Owó àtijọ́ pẹ̀lú Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) kò sí ní ìtọ́jú mọ́, a sì ti fi ibi ìpamọ́ kóòdù rẹ̀ pamọ́. Ọ̀nà tí ó ń gbà yọ àwọn kọ́kọ́rọ́ ọ̀rọ̀ ìmúpadàbọ̀ jáde yàtọ̀ sí ètò tí Àpò Owó òde òní ń lò, nítorí náà kíkó ọ̀rọ̀ kan náà wọlé sínú Àpò Owó òde òní lè má rí àwọn owó tó wà ní àwọn àdírẹ́sì afikún tí Zecwallet Lite yọ jáde. [Argos](https://argos.sovright.com), láti ọ̀dọ̀ Sovright, jẹ́ ààyè iṣẹ́ ìmúpadàbọ̀ lórí kọ̀ǹpútà tí a ṣe fún èyí àti àwọn ọ̀ràn ìmúpadàbọ̀ àtijọ́ mìíràn.

Argos ń ka àwọn ọ̀rọ̀ ìmúpadàbọ̀ àti àwọn fáìlì àpò owó Zecwallet Lite, zcashd `wallet.dat`, àti àwọn kọ́kọ́rọ́ spending key Sapling tí a fẹ̀ síi lọ́tọ̀, ó sì ń mú àwọn owó Gbangba, Sapling àti Orchard padà láti inú wọn. Láti ẹ̀yà 2.0.0 lọ, kò ṣàyẹ̀wò tàbí ná Sprout mọ́: nígbà tí fáìlì àpò owó bá ní àwọn àkọsílẹ̀ Sprout, Argos dá wọn mọ̀, ó ṣàlàyé ìdíwọ́ NU7, ó sì mú àwọn kọ́kọ́rọ́ yòókù padà. Argos jẹ́ irinṣẹ́ ìmúpadàbọ̀, kì í ṣe Àpò Owó ojoojúmọ́: ṣàyẹ̀wò àwọn ohun èlò ìpilẹ̀ṣẹ̀ ní agbègbè rẹ, ṣàyẹ̀wò wọn, lẹ́yìn náà gbé owó náà lọ sí Àpò Owó tí a ń tọ́jú tí o ń darí.

Least Authority [ṣe àyẹ̀wò ààbò](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) irinṣẹ́ náà. Ìmúpadàbọ̀ fúnra rẹ̀ lọ́fẹ̀ẹ́ ni. Ẹ̀bùn àṣàyàn sí Sovright lè hàn nígbà sweep.

> **Má ṣe tẹ ọ̀rọ̀ ìmúpadàbọ̀ sínú ojú-òpó wẹ́ẹ̀bù.** Ojú-òpó Argos jẹ́ fún gbígbà fáìlì àti [ìtọ́sọ́nà olùlò](https://argos.sovright.com/guide.html) nìkan. Àwọn kọ́kọ́rọ́ wà nínú ìṣàfilọ́lẹ̀ kọ̀ǹpútà tí a fọwọ́sí. A ń ṣàyẹ̀wò bóyá ó bófin mu ní agbègbè rẹ nípa lílo àyẹ̀wò BIP-39. Pápá ọ̀rọ̀ ìmúpadàbọ̀ máa ń ṣófo nígbà tí àyẹ̀wò bá bẹ̀rẹ̀. Ẹnikẹ́ni tó bá fi ìfiránṣẹ́ ránṣẹ́ sí ọ pé kí o fún un ní ọ̀rọ̀ ìmúpadàbọ̀ yẹn “kí ó lè ràn ọ́ lọ́wọ́ láti gba owó rẹ padà” ń tan ọ jẹ.

### Kí o tó ṣí Argos

1. Gba ìṣàfilọ́lẹ̀ kọ̀ǹpútà láti ojú-òpó [osìṣẹ́ ti Argos](https://argos.sovright.com) tàbí ojú-ewé ìtújáde [GitHub](https://github.com/sovright/argos/releases). Ṣàyẹ̀wò checksums tàbí signatures nígbà tí a bá tẹ̀ wọ́n jáde.
2. Lo **Argos 2.0.0 tàbí tuntun jù**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) ṣe àtúnṣe ìṣètò Ìfohùnṣọ̀kan fún NU7, títí kan yíyan ẹ̀ka Ìṣípò Owó, àkókò ìparí àti ààlà ìṣe Tí a dáàbò bò, ó sì pín àwọn sweep ńlá sí ọ̀pọ̀ ìpele. Àwọn olùlò ẹ̀yà 1.6.1 àti àtijọ́ yẹ kí wọ́n ṣe àtúnṣe sí tuntun kí wọ́n tó ṣe sweep tuntun kankan. Bí ìmúpadàbọ̀ kan bá dá dúró nígbà lílo ẹ̀yà àtijọ́, pa Àpò Owó ìpilẹ̀ṣẹ̀ àti dátà ìmúpadàbọ̀ àtijọ́ mọ́: ṣíṣe àtúnṣe sí tuntun kò sọ àwọn Ìṣípò Owó àtijọ́ tí a ti fọwọ́sí di èyí tí ó bófin mu. Ṣàyẹ̀wò ipò Ìṣípò Owó tí a fi pamọ́, lẹ́yìn náà ṣe àyẹ̀wò tuntun, kí o sì ṣàyẹ̀wò àbá náà kí o tó ṣe sweep lẹ́ẹ̀kan sí i.
3. Ṣiṣẹ́ lórí ẹ̀rọ tí o gbẹ́kẹ̀ lé. Ó dára kí ìpamọ́ díìsì kíkún wà. Má ṣe pín ìbòjú nígbà tí ọ̀rọ̀ ìmúpadàbọ̀, passphrase, tàbí spending key bá hàn.
4. Mú Àdírẹ́sì Àpapọ̀ kan tí a ó fi owó ránṣẹ́ sílẹ̀ láti inú Àpò Owó tí a ń tọ́jú tí o ń darí, bíi [ZODL](https://zodl.com/). Jẹ́rìí àdírẹ́sì náà nínú Àpò Owó yẹn kí o tó lẹ̀ ọ́ sínú Argos.

### Ìmúpadàbọ̀ ọ̀rọ̀ ìmúpadàbọ̀

1. Ṣí Argos, kí o sì yan **Mo ní ọ̀rọ̀ ìmúpadàbọ̀ oní-ọ̀rọ̀ 24**. Ìmúpadàbọ̀ ọ̀rọ̀ ìmúpadàbọ̀ kò nílò fáìlì àpò owó.
2. Lẹ̀ ọ̀rọ̀ náà, kí o sì tẹ **Validate seed**. Bí ó bá sọ pé ọ̀rọ̀ ìmúpadàbọ̀ náà bófin mu, tẹ̀ síwájú.
3. Tẹ **gíga Búlọ́ọ̀kù ọjọ́ ìbí**, tàbí àfojúsùn tó sún mọ́ ìgbà tí a dá Àpò Owó náà sílẹ̀. Gíga tó ṣáájú máa lọ́ra síi, ṣùgbọ́n ó dájú ju ṣíṣe àfojúsùn pẹ́ jù lọ.
4. Lábẹ́ àwọn ìṣàkóso server, lo ètò server òde òní, tàbí tẹ àwọn URL lightwalletd sí i. A máa dán àwọn URL tí a yà sọ́tọ̀ pẹ̀lú àmì koma wò léraléra gẹ́gẹ́ bí ìtòlẹ́sẹẹsẹ wọn. Àwọn àpẹẹrẹ gbogbogbò:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Lẹ̀ Àdírẹ́sì Àpapọ̀ tí o fẹ́ fi owó ránṣẹ́ sí.
6. Tẹ **start scan**. Èyí lè gba ìṣẹ́jú díẹ̀ tàbí ọjọ́ díẹ̀, gẹ́gẹ́ bí gíga ọjọ́ ìbí. O lè jáde, kí o sì tún ṣí ààyè iṣẹ́ kan náà; àyẹ̀wò náà á tẹ̀ síwájú.
7. Nígbà tí àyẹ̀wò bá parí, ṣàyẹ̀wò àwọn ìwọ̀ntúnwọ̀nsì, ìṣírò Owó Nẹ́tíwọ́ọ̀kì àti àdírẹ́sì tí a ó fi ránṣẹ́ sí, lẹ́yìn náà tẹ **sweep**.

Fífi sweep ránṣẹ́ sí Nẹ́tíwọ́ọ̀kì kò ṣeé yí padà. Pa fáìlì Àpò Owó ìpilẹ̀ṣẹ̀ mọ́ títí gbogbo Púùlù tó kan yóò fi gba sweep àti títí Àpò Owó tí a ń fi owó ránṣẹ́ sí yóò fi fi owó tí a retí hàn. Nígbà tí ìmúpadàbọ̀ bá parí, dá lílo àwọn àṣírí àtijọ́ dúró dípò lílo wọn fún ìṣe tuntun.

### Àwọn fáìlì àpò owó àti àwọn kọ́kọ́rọ́ tí ó wà lọ́tọ̀

Lórí ojú-ìbẹ̀rẹ̀, **Mo ní fáìlì àpò owó** ní í ṣe pẹ̀lú fáìlì Zecwallet Lite, zcashd `wallet.dat`, tàbí àwọn kọ́kọ́rọ́ spending key Sapling tí a fẹ̀ síi lọ́tọ̀. A kò lè ṣe sweep àwọn spending key Sprout tí ó wà lọ́tọ̀ mọ́ (wo àwọn àkọsílẹ̀ [Sprout](#sprout-notes)).

Argos ń ka àwọn fáìlì àpò owó láìṣe àtúnṣe sí wọn. Bí àpò owó náà bá jẹ́ ìpamọ́, tẹ passphrase náà nígbà tí a bá béèrè; a ń lò ó nínú ìrántí ẹ̀rọ, a kò sì kọ ọ́ sí díìsì. Ṣàyẹ̀wò iye àwọn kọ́kọ́rọ́ Gbangba, Sapling àti Sprout kí o tó bẹ̀rẹ̀ àyẹ̀wò.

A kò gba àwọn viewing key fún sweep nítorí wọn kò lè fúnni ní àṣẹ láti ná owó.

### Àwọn àkọsílẹ̀ Sprout

Argos 1.x lè ṣàyẹ̀wò àwọn àkọsílẹ̀ Sprout, kí ó sì gbé wọn sínú Sapling nípasẹ̀ sweep. NU7 fòfin de àwọn Ìṣípò Owó ẹ̀yà 4, ọ̀nà kan ṣoṣo tó lè ná àwọn owó Sprout, nítorí náà [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) yọ àyẹ̀wò àti lílo owó Sprout kúrò. Kíkó àpò owó wọlé ṣì ń dá àwọn àkọsílẹ̀ Sprout mọ̀, ó sì ń ṣàlàyé ìdíwọ́ náà nígbà tó ń mú àwọn kọ́kọ́rọ́ tí a ṣì ń ṣe àtìlẹ́yìn fún padà.

Bí o bá ní àwọn owó Sprout, pa `wallet.dat`, spending key Sprout àti gbogbo checkpoint tó lè ná owó tí Argos àtijọ́ kọ mọ́. ZIP 2003 kò jó àwọn owó Sprout, ó sì ṣì fi ààyè sílẹ̀ fún ọ̀nà ìmúpadàbọ̀ kan lọ́jọ́ iwájú, bó tilẹ̀ jẹ́ pé kò sí èyí tí a ṣètò.

## Owó tí a gbà padà àti Púùlù Ironwood

Láti ìgbà tí àtúnṣe Ironwood (NU6.3) ti ṣiṣẹ́ ní 28 July 2026, Púùlù Orchard ti di èyí tí a lè ná owó inú rẹ̀ nìkan. Kò sí iye tuntun tó lè wọ inú rẹ̀, iye tó sì wà nínú rẹ̀ ń jáde gba turnstile lọ sí Ironwood.

Tí owó tí o gbà padà bá wà nínú Orchard, gbé e lọ sí Ironwood nípa lílo **ọ̀nà ìṣípadà tí a ṣe sínú Àpò Owó òde òní**. Orchard jẹ́ ọ̀nà ìjáde nìkan lẹ́yìn NU6.3.

Zkool 6.37.0 ni ẹ̀dà òde òní ní November 12, 2026, ó sì ń ṣe àtìlẹ́yìn fún Ironwood. Lo 6.35.0 tàbí tuntun ju bẹ́ẹ̀ lọ: àwọn ẹ̀dà tó ṣáájú kò mọ gíga ìmúṣiṣẹ́ NU7 lórí Mainnet (Búlọ́ọ̀kù 3,543,405), nítorí náà wọ́n ń ṣe àwọn Ìṣípò Owó ní ìbámu pẹ̀lú àwọn òfin ṣáájú NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Apẹrẹ ìṣípadà rẹ̀ dojúkọ Àṣírí, ṣùgbọ́n kò túmọ̀ sí pé ó tẹ̀lé ìlànà ZIP 318. Àwọn Àpò Owó òde òní mìíràn lè lo ìṣípadà onítẹ̀lé tí ó bá irú ZIP 318 mu. Tẹ̀lé ojú ìṣípadà àti àkọsílẹ̀ ìtújáde tó wà nínú Àpò Owó tí o fi sí ẹ̀rọ rẹ, dípò kí o dá iye tàbí ìtòlẹ́sẹẹsẹ àfọwọ́ṣe sílẹ̀.

Ìṣípadà onítẹ̀lé lè lo ọ̀pọ̀ Ìṣípò Owó, nítorí náà gbogbo Owó Nẹ́tíwọ́ọ̀kì lè ga ju gbigbe owó lẹ́ẹ̀kan ṣoṣo lọ.

> **A máa rí iye owó ìṣípadà gbangba.** Nígbà tí iye owó bá kọjá turnstile, iye náà àti gíga Búlọ́ọ̀kù máa hàn lórí chain, bí ó tilẹ̀ jẹ́ pé a ṣì ń dáàbò bo ẹni tó fi ránṣẹ́ àti ẹni tó gbà á. Lo ìlànà ìṣípadà aládàáni/onítẹ̀lé inú Àpò Owó nígbà tí Àṣírí bá ṣe pàtàkì, kí o sì lo Àṣírí lórí Nẹ́tíwọ́ọ̀kì bíi Tor tàbí ìpele Àṣírí mìíràn tí o fọkàn tán níbi tó bá yẹ. Àṣírí lórí Nẹ́tíwọ́ọ̀kì lè fi ìsopọ̀ IP rẹ pamọ́; kò fi iye owó tó kọjá pamọ́, nítorí iye náà máa hàn gbangba.

## Ìgbàpadà Jíjinlẹ̀ pẹ̀lú ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) jẹ́ iṣẹ́ ìgbàpadà Zingo Labs **tí iṣẹ́ rẹ̀ ṣì ń lọ lọ́wọ́**, tó dojúkọ àwọn fáìlì Àpò Owó Zecwallet Lite àti ìṣípadà sí àwọn ọ̀nà ìṣètò Àpò Owó míì lọ́wọ́lọ́wọ́. README rẹ̀ ń darí àwọn tó fẹ́ gba owó padà sí àṣàyàn ìṣàgbéjáde **Zingolib**, nígbà tí iṣẹ́ àtìlẹ́yìn ZeWIF tó péye ṣì ń lọ lọ́wọ́.

Ka a sí irinṣẹ́ fún àwọn ọ̀ràn àrà ọ̀tọ̀ tàbí tó ṣòro, dípò kí o lò ó gẹ́gẹ́ bí ọ̀nà ìgbàpadà àkọ́kọ́. Fún àwọn Ọ̀rọ̀ Ìmúpadàbọ̀ Zecwallet Lite déédéé, àwọn fáìlì Àpò Owó, zcashd `wallet.dat`, àti àwọn spending key aládàáni tí a ń ṣe àtìlẹ́yìn fún, kọ́kọ́ gbìyànjú Argos. Ṣàyẹ̀wò ohunkóhun tí o bá gba padà nípasẹ̀ ZExCavator nínú Àpò Owó tí a ṣì ń bójú tó, kí o tó gbẹ́kẹ̀ lé e.

## Ìgbàpadà Ọ̀jọ̀gbọ́n nígbà tí o kò bá ní Ọ̀rọ̀ Ìmúpadàbọ̀

Tí Ọ̀rọ̀ Ìmúpadàbọ̀ tàbí kọ́kọ́rọ́ bá sọnù, ìmúpadàbọ̀ tí o ṣe fúnra rẹ kò lè bẹ̀rẹ̀. Àwọn kan tí èyí bá ṣẹlẹ̀ sí máa ń lo ilé-iṣẹ́ ìgbàpadà ọ̀jọ̀gbọ́n fún ọ̀rọ̀ìpamọ́ tí wọ́n gbàgbé, ìbàjẹ́ ẹ̀rọ, tàbí àwọn disiki tí a kò lè kà.

Ọ̀nà yẹn yàtọ̀ sí mímúpadàbọ̀ Ọ̀rọ̀ Ìmúpadàbọ̀ tí o ṣì ní lọ́wọ́. Má ṣe fi Ọ̀rọ̀ Ìmúpadàbọ̀ tó ń ṣiṣẹ́ fún ẹnikẹ́ni tó bá ní òun máa “gbà á padà” fún ọ. Ẹ̀tàn irú iṣẹ́ yìí wọ́pọ̀.

[Unciphered](https://unciphered.com) jẹ́ ọ̀kan lára àwọn ilé-iṣẹ́ tó ń ṣe iṣẹ́ yìí fúnra wọn, tí àwọn ibi bíi Wired sì ti kọ̀wé nípa rẹ̀. Iṣẹ́ ìgbàpadà owó crypto gbogbogbò ni wọ́n ń ṣe, kì í ṣe irinṣẹ́ pàtó fún Zcash, wọ́n sì gba owó fún iṣẹ́ náà. ZecHub kò fọwọ́ sí ilé-iṣẹ́ ìgbàpadà kankan. Tí o bá yan ọ̀nà yìí, ṣàyẹ̀wò ojú-ọ̀nà ìkànnì òṣìṣẹ́ fúnra rẹ, kí o sì ka ẹnikẹ́ni tó bá kọ́kọ́ fi DM ránṣẹ́ sí ọ sí jìbìtì.

Tí o bá ṣì ní Ọ̀rọ̀ Ìmúpadàbọ̀ tàbí spending key tó ń ṣiṣẹ́, bẹ̀rẹ̀ pẹ̀lú ọ̀nà ìgbàpadà tí o lè ṣe fúnra rẹ, bíi Zkool tàbí Argos, lórí ẹ̀rọ tìrẹ dípò bẹ́ẹ̀.

## YWallet kò sí ní ìtọ́jú mọ́

YWallet ni irinṣẹ́ ìgbàpadà tí a dábàá lójú-ìwé yìí fún ìgbà pípẹ́, ọ̀pọ̀ ìtọ́sọ́nà àtijọ́ sì ṣì ń tọ́ka sí i.

Olùdàgbàsókè rẹ̀ sọ báyìí pé YWallet kò ṣe àtìlẹ́yìn fún Zcash mọ́ láti ìgbà àtúnṣe Ironwood, ó sì ń darí àwọn olùlò Zcash sí **Zkool**, tó jẹ́ arọ́pò tí a ṣì ń bójú tó. Pa ohun èlò Ọ̀rọ̀ Ìmúpadàbọ̀/kọ́kọ́rọ́ YWallet àtijọ́ mọ́, ṣùgbọ́n má ṣe bẹ̀rẹ̀ ìṣípadà Zcash tuntun nínú YWallet.

Tí o bá ti ní àwọn ohun èlò ìgbàpadà Zcash láti YWallet, mú wọn padà sínú Zkool nípa lílo ọ̀nà Ọ̀rọ̀ Ìmúpadàbọ̀/kọ́kọ́rọ́ tí a ń ṣe àtìlẹ́yìn fún lókè.

## Àwọn ojú-ìwé tó jọmọ́

- [Àwọn Àpò Owó](/using-zcash/wallets) - àwọn Àpò Owó wo ni a ṣì ń bójú tó àti bí wọ́n ṣe múra fún Ironwood, títí kan Argos
- [Ironwood](/zcash-tech/ironwood) - ohun tí àtúnṣe náà yí padà àti ìdí tí owó fi ń ṣípo
- [Àwọn Ọ̀rọ̀ Ìfiránṣẹ́](/using-zcash/memos) - bí àwọn ọ̀rọ̀ ìfiránṣẹ́ tí a fi Ìṣàmìpamọ́ pamọ́ ṣe ń ṣiṣẹ́
- [Àwọn Kọ́kọ́rọ́ Wiwo](/zcash-tech/viewing-keys) - àǹfààní láti kà láìní agbára láti ná owó
- [Àwọn Nódù Lightwallet](/zcash-tech/lightwallet-nodes) - àwọn ojú-ọ̀nà lightwalletd gbangba tí Argos lè lò
- [Argos ìtọ́sọ́nà olùlò](https://argos.sovright.com/guide.html) - ìrìnàjò ìtọ́sọ́nà òṣìṣẹ́ láti ọ̀dọ̀ Sovright
- [Naomi Brockwell lórí àwọn irinṣẹ́ ìgbàpadà](https://x.com/naomibrockwell/status/2079146521405333526) - ìtọ́sọ́nà Argos àti àkíyèsí nípa ìgbàpadà ọ̀jọ̀gbọ́n
