# Zcash Ìmúpadàbọ̀ Owó Àpò Owó

> **NU7 bẹ̀rẹ̀ iṣẹ́ lórí Mainnet ní November 6, 2026 (UTC), ní Búlọ́ọ̀kù (block) 3,543,405.** Kò gba àwọn Ìṣípò Owó (transactions) ẹ̀yà 4 mọ́ ([ZIP 2003](https://zips.z.cash/zip-2003)), àwọn owó Sprout sì lè jẹ́ lílò nínú àwọn Ìṣípò Owó ẹ̀yà 4 nìkan, nítorí náà ọ̀nà ìṣípò kúrò nínú Púùlù (pool) Sprout àtijọ́ kò ṣiṣẹ́ mọ́.
>
> **Sprout ti di dídì nínú yìnyín báyìí.** Àwọn irinṣẹ́ tó wà tẹ́lẹ̀ kò lè gbé owó Sprout lọ sí Sapling, àwọn Àdírẹ́sì tó jẹ́ Gbangba, tàbí ibòmíràn mọ́. ZIP 2003 kò jó àwọn owó Sprout, ó sì fi ṣíṣeé ṣe fún ọ̀nà ìmúpadàbọ̀ lọ́jọ́ iwájú sílẹ̀, ṣùgbọ́n kò sí èyí tí a ń gbèrò báyìí. Tí o bá ní àwọn kọ́kọ́rọ́ Sprout, pa wọ́n mọ́ dáadáa.

Ọ̀nà ìmúpadàbọ̀ tó máa ṣiṣẹ́ sinmi lórí ohun tí o ṣì ní àti ibi tí owó náà wà. Àwọn ọ̀rọ̀ ìpìlẹ̀, spending keys, viewing keys àti àwọn fáìlì Àpò Owó kì í ṣe ohun kan náà. Ọ̀rọ̀ Ìmúpadàbọ̀ (seed phrase) lè mú àwọn kọ́kọ́rọ́ Àpò Owó jáde fún ọ̀pọ̀ Àpò Owó, ṣùgbọ́n kò lè rọ́pò gbogbo kọ́kọ́rọ́ àtijọ́ tàbí fáìlì Àpò Owó. Viewing key lè fi ìgbòkègbodò Tí a dáàbò bò hàn, ṣùgbọ́n kò lè fúnni ní àṣẹ láti ná owó.

## Ààbò àti ojúṣe

Ó ṣe pàtàkì kí àwọn olùlò lóye àwọn ewu tó wà nínú lílo àwọn kọ́kọ́rọ́ àṣírí, kí wọ́n sì dáàbò bo àwọn kọ́kọ́rọ́ wọ̀nyí lọ́wọ́ àwọn tí kò ní àṣẹ láti wọ̀ wọ́n. Ààbò owó sinmi lórí ojúṣe olùlò láti dáàbò bo àwọn kọ́kọ́rọ́ àṣírí rẹ̀. Ìmúpadàbọ̀ sinmi lórí níní àṣẹ tó tọ́ láti ná owó àti ọ̀nà ìmúpadàbọ̀ tí a ṣì ń ṣe àtìlẹ́yìn fún Púùlù tí owó náà wà nínú rẹ̀. Pa àwọn ohun èlò ìmúpadàbọ̀ mọ́ ní ìkọ̀kọ̀, má sì ṣe pín àwọn ọ̀rọ̀ ìpìlẹ̀, spending keys, tàbí fáìlì Àpò Owó rẹ pẹ̀lú ẹnikẹ́ni tí o kò gbẹ́kẹ̀ lé.

## Bẹ̀rẹ̀ pẹ̀lú ohun tí o ní

> **Kí o tó bẹ̀rẹ̀:** kọ́kọ́ mọ̀ dájú **ohun tí o fẹ́ mú padà àti àwọn ohun èlò ìmúpadàbọ̀ tí o ṣì ní**. Ọ̀rọ̀ ìpìlẹ̀ Àpò Owó lọ́wọ́lọ́wọ́ tàbí spending key tí a ṣì ń ṣe àtìlẹ́yìn fún tí kì í ṣe ti Sprout lè nílò ìmúpadàbọ̀ déédéé lásán. Àwọn ohun èlò àtijọ́ — bíi ọ̀rọ̀ ìpìlẹ̀ Zecwallet Lite, `wallet.dat` àtijọ́, tàbí spending key Sapling tàbí Sprout tí ó dá dúró — lè nílò ọ̀nà ìmúpadàbọ̀ pàtó.
>
> Tí o bá rò pé owó náà wà nínú **Sprout**, jẹ́rìí pé o ṣì ní àṣẹ láti ná owó kí o tó ya àkókò sí ìmúpadàbọ̀. Àdírẹ́sì `zc...` tàbí ohun èlò viewing nìkan kò tó láti gbé owó náà.
>
> **YWallet kò ṣe àtìlẹ́yìn fún Zcash mọ́ lẹ́yìn Ironwood.** Lo **Zkool** fún ìmúpadàbọ̀ déédéé láti inú àwọn ọ̀rọ̀ ìpìlẹ̀ àti kọ́kọ́rọ́ tí a ṣì ń ṣe àtìlẹ́yìn fún, tí kì í ṣe ti Sprout. Lo **Argos** fún ìmúpadàbọ̀ Zecwallet Lite, àwọn fáìlì Àpò Owó àtijọ́, àti àwọn spending keys Sapling/Sprout tí ó dá dúró. Fún Sprout, Argos ni ọ̀nà àkọ́kọ́ láti gbìyànjú; ìtọ́sọ́nà pápá kíkún ṣàlàyé ọ̀nà àfikún sidecar àtijọ́.
>
> Lo tábìlì tó wà nísàlẹ̀ yìí gẹ́gẹ́ bí **ohun tí o ní gan-an**, kì í ṣe irinṣẹ́ ìmúpadàbọ̀ tí o rántí pé o lò tẹ́lẹ̀.

| Ohun tí o ní | Bẹ̀rẹ̀ níbí |
| --- | --- |
| Ọ̀rọ̀ Ìmúpadàbọ̀ tàbí **spending key tí kì í ṣe ti Sprout** tí a ṣì ń ṣe àtìlẹ́yìn fún, láti inú Àpò Owó lọ́wọ́lọ́wọ́ tàbí èyí tí wọ́n ṣì ń tọ́jú láìpẹ́ yìí, títí kan àwọn ohun èlò àtijọ́ YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key nìkan** | Zkool lè kó àwọn viewing keys tí a ṣì ń ṣe àtìlẹ́yìn fún wọlé fún wíwo nìkan, ṣùgbọ́n viewing key kò lè fúnni ní àṣẹ láti ná owó ìmúpadàbọ̀. Wá ọ̀rọ̀ ìpìlẹ̀ tàbí spending key tó bá a mu. |
| Ọ̀rọ̀ ìpìlẹ̀ **Zecwallet Lite** tó ní ọ̀rọ̀ 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite tàbí zcashd `wallet.dat`, tàbí spending key Sapling / Sprout tí ó dá dúró | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Ní September 18, 2026, v1.3.0 ni ẹ̀yà tuntun tí a sì fẹ́ràn; lo v1.2.0 tàbí èyí tó tuntun fún ìmúpadàbọ̀ `wallet.dat` àti Sprout. |
| Ohun èlò Sprout tí Argos kò lè ṣe àtìlẹ́yìn fún, tàbí ìmúpadàbọ̀ tí o fẹ́ kí àwọn èròjà àtijọ́ wà lábẹ́ àkóso rẹ | Lo ọ̀nà sidecar àtijọ́ tó wà nínú [ìtọ́sọ́nà pápá kíkún](/research/zec-pool-migration/view). |
| Kò sí ọ̀rọ̀ ìpìlẹ̀ tàbí spending key tó ń ṣiṣẹ́, ṣùgbọ́n o ní ẹ̀rọ tó ti tì pa, ọ̀rọ̀ aṣínà tí o gbàgbé, tàbí disiki tó bàjẹ́ | [Ìmúpadàbọ̀ Ọjọ́gbọ́n](#professional-recovery-when-you-do-not-have-the-seed). Má ṣe fi ọ̀rọ̀ ìpìlẹ̀ tàbí spending key tó ń ṣiṣẹ́ ránṣẹ́ sí ẹnikẹ́ni tó bá kàn sí ọ láìjẹ́ pé o béèrè fún un. |

## Owó àtijọ́ Tí a dáàbò bò: Sprout, Sapling àti Orchard

Ó lè di dandan láti ṣíṣípò àwọn ZEC Tí a dáàbò bò àtijọ́ gẹ́gẹ́ bí ara ìmúpadàbọ̀. Ọ̀nà tí a ó gbà sinmi lórí Púùlù Tí a dáàbò bò tí owó náà wà nínú rẹ̀ lọ́wọ́lọ́wọ́.

### Ọ̀nà wo fún Púùlù wo

| Owó rẹ wà nínú | Ọ̀nà ìṣípò | Ohun tí o lè ṣe |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Tí o bá ní `wallet.dat` tàbí spending key Sprout tí ó dá dúró, kọ́kọ́ gbìyànjú ọ̀nà ìmúpadàbọ̀ Argos lọ́wọ́lọ́wọ́. Tí Argos kò bá yẹ, lo ọ̀nà sidecar àtijọ́ tó wà nínú ìtọ́sọ́nà pápá kíkún. Sprout gbọ́dọ̀ kọ́kọ́ dé inú Sapling, lẹ́yìn náà ni kí o gbé e lọ sí Ironwood. Láti ìgbà tí NU7 ti bẹ̀rẹ̀ iṣẹ́ (Búlọ́ọ̀kù 3,543,405), kò ṣeé gbé owó Sprout lórí Mainnet mọ́; wo àkíyèsí tó wà lókè. |
| **Sapling** | **Sapling → Ironwood** | Kò nílò àyíká ìmúpadàbọ̀ Sprout. Lo Àpò Owó lọ́wọ́lọ́wọ́ tó lè mú àkáǹtì Sapling pàtó rẹ padà tàbí ná owó inú rẹ̀, tí ó sì lè ṣẹ̀dá àwọn Ìṣípò Owó Ironwood. Àtìlẹ́yìn fún Ironwood nìkan kò jẹ́ ẹ̀rí pé a ń ṣe àtìlẹ́yìn fún ìmúpadàbọ̀ Sapling àtijọ́. |
| **Orchard** | **Orchard → Ironwood** | Orchard wà fún yíyọ owó jáde nìkan. Lo ìṣàn ìṣípò Orchard sí Ironwood tí a ṣe sínú Àpò Owó tó bá a mu lọ́wọ́lọ́wọ́. Wo [Owó tí a mú padà àti Púùlù Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Ìlànà ìpinnu pẹ̀lú ìbéèrè márùn-ún

1. **Ṣé Sprout ni?** Ọ̀rọ̀ Ìmúpadàbọ̀ nìkan ń tọ́ka sí ọ̀nà ìmúpadàbọ̀ ìgbà Sapling/Orchard tó tẹ̀ lé e, kì í ṣe Sprout. Àdírẹ́sì `zc...`, tàbí Àpò Owó tí o mú padà tí ó sì ń fi ìwọ́ntúnwọ̀nsì Sprout hàn, ń tọ́ka sí Sprout.
2. **Ohun èlò ìmúpadàbọ̀ wo lo ní?** Wá `wallet.dat`, kọ̀ǹpútà àtijọ́ tàbí datadir, àfọ̀mọ́ `z_exportwallet`, tàbí spending key Sprout tí o kó jáde. Àdírẹ́sì `zc...` nìkan kò tó.
3. **Argos tàbí sidecar àtijọ́?** Tí o bá ní `wallet.dat` tàbí spending key Sprout tí ó dá dúró, tí o sì fẹ́ kó owó náà jáde lásán, kọ́kọ́ gbìyànjú [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Lo ọ̀nà sidecar àtijọ́ tó wà nínú ìtọ́sọ́nà pápá kíkún bí Argos kò bá lè ṣiṣẹ́ pẹ̀lú ohun èlò náà tàbí tí o bá fẹ́ kí gbogbo ohun èlò ìmúpadàbọ̀ wà lábẹ́ àkóso rẹ.
4. **Ṣé o ti ní datadir zcashd tí a ti mú bá àkókò mu, tí a kò sì gé àwọn dátà àtijọ́ rẹ kúrò?** Èyí ṣe pàtàkì fún ọ̀nà sidecar àtijọ́ nìkan. Da dátà nódù tó ti wà tẹ́lẹ̀ kọ́ lẹ́yìn tí o ti pa á dáadáa; bí bẹ́ẹ̀ kọ́, ìtọ́sọ́nà pápá ṣàlàyé àwọn àṣàyàn snapshot/tí a bẹ̀rẹ̀ láti òfo.
5. **Níbo ni owó náà máa parí sí?** **Ironwood.** Sprout kọjá nípasẹ̀ Sapling kọ́kọ́ nítorí kò sí Ìṣípò Owó tààrà kan ṣoṣo láti Sprout sí Ironwood. Má ṣe dáwọ́ dúró ní Sapling.

### Ìtọ́sọ́nà Pápá Kíkún fún Ìṣípò Púùlù ZEC

Fún ìtọ́kasí ìṣípò kíkún, títí kan àwọn ọ̀nà ìmúpadàbọ̀ tó ṣe kedere, àwọn àṣẹ, Owó Nẹ́tíwọ́ọ̀kì, àwọn ohun èlò ẹ̀rọ tó yẹ, àwọn àbá nípa Àṣírí, ìrànlọ́wọ́ fún yíyanjú ìṣòro àti àwọn àkọsílẹ̀ orísun, ka ìtọ́sọ́nà kíkún náà.

**Ẹ̀yà 1.1 · A ṣe àtúnṣe ní September 18, 2026**

[Ka Ìtọ́sọ́nà Pápá Kíkún fún Ìṣípò Púùlù ZEC ní ZecHub](/research/zec-pool-migration/view)

## Ìmúpadàbọ̀ Owó pẹ̀lú Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) ni arọ́pò Zcash tí a ń tọ́jú fún YWallet, láti ọ̀dọ̀ Olùdàgbàsókè Sọ́fítíwè kan náà. Ó ṣe àtìlẹ́yìn fún àwọn ọ̀nà ìmúpadàbọ̀ Gbangba àti Tí a dáàbò bò òde òní, títí kan àwọn kọ́kọ́rọ́ Sapling àtijọ́, ṣùgbọ́n **kì í ṣe Sprout**.

A ṣàlàyé ipò méjì níbí:

1. **Mú àkáǹtì padà** láti inú Ọ̀rọ̀ Ìmúpadàbọ̀, kọ́kọ́rọ́ àṣírí tàbí viewing key
2. **Gba owó jáde** láti inú Àpò Owó tó ti ń ṣe àtìlẹ́yìn fún àwọn Àdírẹ́sì Gbangba nìkan

### 1) Mú Àkáǹtì Padà

1. Fi Zkool sí ẹ̀rọ láti ojú-ìwé [ìtújáde](https://github.com/hhanh00/zkool2/releases) kí o sì ṣí i
2. Lórí **Account Manager** (ojú-ìwé àkọ́kọ́), tẹ bọ́tìnì **+** láti lọ sí ojú-ìwé **New Account**
3. Tẹ **Account Name** kan láti fi mọ àkáǹtì yìí
4. Tan **Restore Account?**. Èyí yóò fi àwọn ààyè kọ́kọ́rọ́ àti gíga ìbẹ̀rẹ̀ hàn
5. Lẹ̀ kọ́kọ́rọ́ rẹ sínú **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool gba àwọn Ọ̀rọ̀ Ìmúpadàbọ̀, àwọn kọ́kọ́rọ́ àṣírí Sapling, àwọn kọ́kọ́rọ́ àfikún Gbangba àti àwọn viewing keys tí a ṣì ń ṣe àtìlẹ́yìn fún. Viewing key jẹ́ fún kíkà nìkan, kò sì lè fúnni ní àṣẹ láti ná owó.
6. Tẹ **Birth Height** fún àkáǹtì àtijọ́ kan. Zkool kì í ṣàyẹ̀wò àwọn Búlọ́ọ̀kù ṣáájú gíga yìí, nítorí náà yan gíga tó ṣáájú ìgbòkègbodò àkọ́kọ́ Àpò Owó náà bí o kò bá dá ọ lójú. Bí o bá ṣètò gíga ìbẹ̀rẹ̀ tó pẹ́ jù, ó lè mú kí àwọn Ìṣípò Owó gidi dà bí ẹni pé wọ́n sọnù.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Fi àkáǹtì náà pamọ́, lẹ́yìn náà mú un bá àkókò mu

### Mú ọ̀rọ̀ ìpìlẹ̀ láti inú Àpò Owó mìíràn padà

Tí ọ̀rọ̀ ìpìlẹ̀ náà bá wá láti inú Àpò Owó tó ń tẹ̀lé ZIP 316 — títí kan ZODL (tí a mọ̀ tẹ́lẹ̀ sí Zashi), Zingo, tàbí zcashd — tan **Advanced Options** kí o sì mú **Use Internal Change** ṣiṣẹ́ kí o tó fi pamọ́.

ZIP 316 máa ń lo Àdírẹ́sì internal/change ọ̀tọ̀. Mímú ọ̀kan lára àwọn àkáǹtì wọ̀nyí padà láìtan **Use Internal Change** lè mú kí àwọn owó àtúnṣe dà bí ẹni pé wọ́n sọnù bí ó tilẹ̀ jẹ́ pé wọ́n ṣì wà.

Ààyè méjì míì wà lábẹ́ **Advanced Options**:

- **Extra Passphrase (optional)**, bí Àpò Owó àtilẹ̀wá bá lò ó nìkan
- **Account Index**, bí Àpò Owó àtilẹ̀wá bá ní ọ̀pọ̀ àkáǹtì lórí ọ̀rọ̀ ìpìlẹ̀ kan. Owó náà lè wà lábẹ́ nọ́mbà atọ́ka mìíràn

> **Àwọn méjèèjì yìí máa ń hàn kìkì lẹ́yìn tí ọ̀rọ̀ Ìmúpadàbọ̀ tó bófin mu bá wà nínú ààyè Key.** Tí ààyè náà bá ṣófo, tàbí tí ó ní kọ́kọ́rọ́ àṣírí tàbí viewing key, Zkool máa ń fi **Use Internal Change** àti **H/W Ledger** nìkan hàn. Lẹ̀ ọ̀rọ̀ ìpìlẹ̀ náà kọ́kọ́, lẹ́yìn náà ṣí Advanced Options.

### 2) Gba Owó Jáde Láti Inú Àpò Owó Gbangba-Nìkan

Tí Àpò Owó àtijọ́ tàbí àkáǹtì náà bá ní **ZEC Gbangba nìkan**, kọ́kọ́ mú àkáǹtì náà padà, wá gbogbo Àdírẹ́sì Gbangba tí a ti lò, lẹ́yìn náà gbé owó náà lọ sí ibi tí a ń gbà owó Tí a dáàbò bò lọ́wọ́lọ́wọ́ tí o ń ṣàkóso. Má ṣe rò pé gbogbo ẹ̀yà àtijọ́ kan máa ń jẹ́ ti Gbangba nìkan; àwọn ọjà kan fi àtìlẹ́yìn fún ohun Tí a dáàbò bò kún un ní àwọn ẹ̀yà tó tẹ̀ lé e.

1. Mú àkáǹtì náà padà nípa lílo àwọn ìgbésẹ̀ tó wà lókè
2. Ṣí àkáǹtì náà kí o sì lọ sí ojú-ìwé **Receive Funds**
3. Tẹ àmì gíláàsì ìwádìí tó wà lókè ojú-ìwé (**Find other transparent addresses**). Àwọn Àpò Owó tó máa ń yí Àdírẹ́sì padà, bíi Ledger àti Exodus, máa ń mú ọ̀pọ̀ Àdírẹ́sì Gbangba jáde láti inú ọ̀rọ̀ ìpìlẹ̀ kan, èyí sì máa ń rí àwọn tó ní owó
4. **Tún àkáǹtì náà bẹ̀rẹ̀, kí o sì tún mú un bá àkókò mu lẹ́yìn náà.** Àwọn Àdírẹ́sì tuntun tí a rí yóò fi ìwọ́ntúnwọ̀nsì wọn hàn lẹ́yìn ìwádìí tó tẹ̀ lé e nìkan, nítorí náà bí o bá fo ìgbésẹ̀ yìí, yóò dà bí ẹni pé kò rí nǹkan kan nígbà tí o ń gba owó jáde
5. Lọ sí ojú-ìwé **Send**. Ní ẹ̀gbẹ́ ìwọ́ntúnwọ̀nsì náà, wàá rí àwọn bọ́tìnì àmì mẹ́ta. Kò sí ọ̀rọ̀ tó ṣàlàyé wọn, nítorí náà gbé kọ́sọ̀ sórí wọn tàbí tẹ̀ wọ́n mọ́lẹ̀ fún ìgbà díẹ̀ láti rí orúkọ wọn:
   - **Shield One** (asà tí a ṣe àlàyé ààlà rẹ) máa ń gbé owó láti inú Àdírẹ́sì Gbangba kan lẹ́ẹ̀kọ̀ọ̀kan
   - **Shield All** (asà tí ó kún) máa ń gbé gbogbo owó láti inú gbogbo Àdírẹ́sì Gbangba lẹ́ẹ̀kan náà
   - **Unshield All** (títì tí ó ṣí) máa ń gbé owó sí òdìkejì, sínú Àdírẹ́sì Gbangba kan

> **Shield One ni àṣàyàn tó dára jù fún Àṣírí.** Ṣíṣí àwọn Àdírẹ́sì púpọ̀ sínú Ìṣípò Owó kan máa ń so wọ́n pọ̀ ní gbangba gẹ́gẹ́ bí ohun ìní ẹni kan náà. Zkool fúnra rẹ̀ máa ń kìlọ̀ nípa èyí kí ó tó ṣiṣẹ́ Shield All.

6. Ṣàyẹ̀wò Ìṣípò Owó náà kí o sì fi ránṣẹ́

Unshield All wúlò nígbà tí o bá ń yọ owó sí Ilé paṣípààrọ̀ tó gba Àdírẹ́sì Gbangba nìkan. Àwọn bọ́tìnì ìdáàbòbò máa ń hàn kìkì bí àkáǹtì náà bá ní Àdírẹ́sì Tí a dáàbò bò, Unshield All sì máa ń hàn kìkì bí ó bá ní Àdírẹ́sì Gbangba.

## Zecwallet Lite àti ìmúpadàbọ̀ Àpò Owó àtijọ́ pẹ̀lú Argos

A kò tún ń tọ́jú [Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) mọ́, a sì ti fi ibi ìpamọ́ kóòdù rẹ̀ pamọ́. Ọ̀nà tí ó ń gbà yọ àwọn kọ́kọ́rọ́ jáde yàtọ̀ sí ètò tí àwọn Àpò Owó òde òní ń lò, nítorí náà kíkó ọ̀rọ̀ kan náà wọ inú Àpò Owó òde òní lè mú kí owó tó wà ní àwọn Àdírẹ́sì àfikún tí Zecwallet Lite mú jáde má hàn. [Argos](https://argos.sovright.com), láti ọ̀dọ̀ Sovright, jẹ́ ibi iṣẹ́ ìmúpadàbọ̀ orí kọ̀ǹpútà tí a ṣe fún èyí àti àwọn ipò ìmúpadàbọ̀ àtijọ́ mìíràn.

Argos ń ka àwọn ọ̀rọ̀ ìpìlẹ̀ àti fáìlì Àpò Owó Zecwallet Lite, zcashd `wallet.dat`, àwọn kọ́kọ́rọ́ ìná owó àfikún Sapling tí ó dá dúró, àti ohun èlò ìná owó Sprout. Fún Sprout, ọ̀rọ̀ ìpìlẹ̀ Zecwallet Lite nìkan kò tó nítorí a ṣẹ̀dá àwọn kọ́kọ́rọ́ wọ̀nyí lọ́tọ̀. Argos jẹ́ irinṣẹ́ ìmúpadàbọ̀, kì í ṣe Àpò Owó ojoojúmọ́: ṣàyẹ̀wò ohun èlò àtilẹ̀wá lórí ẹ̀rọ rẹ, ṣàyẹ̀wò, lẹ́yìn náà gbé owó lọ sí Àpò Owó tí a ń tọ́jú tí o ń ṣàkóso.

Least Authority [ṣàyẹ̀wò ààbò](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) irinṣẹ́ náà. Ìmúpadàbọ̀ fúnra rẹ̀ jẹ́ ọ̀fẹ́. Ẹni lè ṣe ẹ̀bùn àṣàyàn sí Sovright nígbà tí wọ́n bá ń gbé owó jáde.

> **Má ṣe tẹ ọ̀rọ̀ ìpìlẹ̀ sínú ojú-òpó wẹ́ẹ̀bù láé.** Ojú-òpó Argos jẹ́ fún gbígbà fáìlì ìtòlẹ́sẹẹsẹ àti [ìtọ́sọ́nà olùlò](https://argos.sovright.com/guide.html) nìkan. Àwọn kọ́kọ́rọ́ wà nínú àpù orí kọ̀ǹpútà tí a fọwọ́sí. A máa ń ṣàyẹ̀wò bóyá ọ̀rọ̀ ìpìlẹ̀ náà bófin mu lórí ẹ̀rọ nípa checksum BIP-39. Ààyè ọ̀rọ̀ ìpìlẹ̀ máa ń ṣófo nígbà tí ìwádìí bá bẹ̀rẹ̀. Ẹnikẹ́ni tó bá fi ìránṣẹ́ ránṣẹ́ sí ọ, tó sì béèrè fún ọ̀rọ̀ ìpìlẹ̀ náà “láti ràn ọ́ lọ́wọ́ láti mú owó rẹ padà”, ń gbìyànjú láti tàn ọ jẹ.

### Kí o tó ṣí Argos

1. Gba àpù orí kọ̀ǹpútà láti ojú-òpó [osìṣẹ́ Argos](https://argos.sovright.com) tàbí ojú-ìwé ìtújáde [GitHub](https://github.com/sovright/argos/releases). Jẹ́rìí checksum tàbí àmì ìfọwọ́sí bí a bá tẹ̀ wọ́n jáde.
2. Lo ìtújáde Argos lọ́wọ́lọ́wọ́. Ní September 18, 2026, **v1.3.0** ni ẹ̀yà tuntun tí a sì fẹ́ràn. Lo **v1.2.0 tàbí èyí tó tuntun fún ìmúpadàbọ̀ `wallet.dat` àti Sprout**. Àwọn ẹ̀yà tó ti pẹ́ ju 1.1.0 lọ ṣì lè ṣàyẹ̀wò, ṣùgbọ́n wọ́n ń ṣẹ̀dá ìṣípò owó Ironwood ṣáájú, èyí tí nẹ́tíwọ́ọ̀kì kọ̀; ṣe àtúnṣe sí ẹ̀yà tuntun kí o sì tún gbìyànjú.
3. Ṣiṣẹ́ lórí ẹ̀rọ tí o gbẹ́kẹ̀ lé. Ó dára kí o lo ìṣàmìpamọ́ gbogbo disiki. Má ṣe pín ojú-ìwé rẹ pẹ̀lú ẹlòmíràn nígbà tí ọ̀rọ̀ ìpìlẹ̀, passphrase tàbí spending key bá hàn.
4. Mú Unified Address ibi tí o fẹ́ fi owó sílẹ̀ láti inú Àpò Owó tí a ń tọ́jú tí o ń ṣàkóso, bíi [ZODL](https://zodl.com/). Jẹ́rìí Àdírẹ́sì náà nínú Àpò Owó yẹn kí o tó lẹ̀ ẹ sínú Argos.

### Ìmúpadàbọ̀ ọ̀rọ̀ ìpìlẹ̀

1. Ṣí Argos kí o sì yan **I have my 24-word seed phrase**. Ìmúpadàbọ̀ ọ̀rọ̀ ìpìlẹ̀ kò nílò fáìlì Àpò Owó.
2. Lẹ̀ ọ̀rọ̀ náà, kí o sì tẹ **Validate seed**. Tí ó bá sọ pé ọ̀rọ̀ ìpìlẹ̀ náà bófin mu, tẹ̀ síwájú.
3. Tẹ **gíga Búlọ́ọ̀kù ọjọ́ ìbẹ̀rẹ̀**, tàbí àfojúsùn tó sún mọ́ àkókò tí a ṣẹ̀dá Àpò Owó náà. Gíga tó ṣáájú máa ń lọ díẹ̀díẹ̀ sí i, ṣùgbọ́n ó dájú ju ṣíṣe àfojúsùn pẹ́ jù lọ.
4. Lábẹ́ àwọn ìṣàkóso server, lo àṣàyàn server lọ́wọ́lọ́wọ́, tàbí tẹ àwọn URL lightwalletd. A máa ń dán àwọn URL tí a yà sọ́tọ̀ pẹ̀lú kómà wò lẹ́sẹẹsẹ. Àwọn àpẹẹrẹ gbangba:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Lẹ̀ Unified Address ibi tí o fẹ́ fi owó sílẹ̀.
6. Tẹ **start scan**. Èyí lè gba ìṣẹ́jú díẹ̀ tàbí ọjọ́ mélòó kan, ó sinmi lórí gíga ọjọ́ ìbẹ̀rẹ̀. O lè jáde, kí o sì tún ṣí ibi iṣẹ́ kan náà; ìwádìí náà yóò tẹ̀ síwájú.
7. Nígbà tí ìwádìí bá parí, ṣàyẹ̀wò ìwọ́ntúnwọ̀nsì, àfojúsùn Owó Nẹ́tíwọ́ọ̀kì àti ibi tí owó yóò lọ, lẹ́yìn náà tẹ **sweep**.

Kíkó ìṣípò owó jáde sí nẹ́tíwọ́ọ̀kì kò ṣeé yí padà. Pa fáìlì Àpò Owó àtilẹ̀wá mọ́ títí gbogbo Púùlù tó yẹ yóò fi gba owó jáde, tí Àpò Owó ibi tí o fi owó sílẹ̀ yóò sì fi owó tí o retí hàn. Tí ìmúpadàbọ̀ bá parí, má ṣe lo àwọn àṣírí àtijọ́ fún ìgbòkègbodò tuntun mọ́.

### Àwọn fáìlì Àpò Owó àti àwọn kọ́kọ́rọ́ tí ó dá dúró

Lórí ojú-ìwé ìkíni, **I have a wallet file** bo fáìlì Zecwallet Lite, zcashd `wallet.dat`, tàbí àwọn kọ́kọ́rọ́ ìná owó àfikún Sapling tí ó dá dúró. Ìmúpadàbọ̀ spending key Sprout tí ó dá dúró wà nínú ọ̀nà ìmúpadàbọ̀/CLI Argos Sprout.

Argos ń ka àwọn fáìlì Àpò Owó láìyí wọn padà. Tí a bá ti fi ìṣàmìpamọ́ bo Àpò Owó náà, tẹ passphrase nígbà tí a bá béèrè fún un; a máa ń lò ó nínú ìrántí ẹ̀rọ, a kì í sì í kọ ọ́ sí disiki. Ṣàyẹ̀wò iye kọ́kọ́rọ́ Gbangba, Sapling àti Sprout kí o tó bẹ̀rẹ̀ ìwádìí.

A kì í gba viewing keys fún gbígbé owó jáde nítorí wọn kò lè fúnni ní àṣẹ láti ná owó.

### Àwọn àkíyèsí Sprout

Ọ̀rọ̀ ìpìlẹ̀ Zecwallet Lite kì í mú àwọn kọ́kọ́rọ́ Sprout jáde. A ṣẹ̀dá àwọn kọ́kọ́rọ́ wọ̀nyí lọ́tọ̀. Mú Sprout padà láti inú zcashd `wallet.dat`, tàbí láti inú spending key tí ó dá dúró nínú CLI.

Tí fáìlì náà bá ti ní dátà Ẹyọ-owó tí a lè ná àti witness tí a ti pamọ́, Argos lè fún ọ ní **Gba owó Sprout jáde** láìṣàyẹ̀wò chain. Bí bẹ́ẹ̀ kọ́, ó lè ṣe ìwádìí gbogbo Búlọ́ọ̀kù tó ṣeé tún bẹ̀rẹ̀ lórí nẹ́tíwọ́ọ̀kì P2P. Ìwádìí yẹn tóbi, ó sì lọ díẹ̀díẹ̀. Àkíyèsí ìbẹ̀rẹ̀ tí ó kọ sílẹ̀ lè fúnni ní agbára láti ná owó, nítorí náà dáàbò bo ó bíi Àpò Owó àtilẹ̀wá.

Owó Sprout lè dé sí Sapling nìkan. Lẹ́yìn tí owó Sapling bá ti jẹ́rìí, tí a sì lè ná á, gbé e lọ sí **Ironwood** pẹ̀lú Àpò Owó lọ́wọ́lọ́wọ́ tó ṣe àtìlẹ́yìn fún àkáǹtì Sapling tí a mú padà. Má ṣe dáwọ́ dúró ní Sapling.

## Owó tí a mú padà àti Púùlù Ironwood

Láti ìgbà tí àtúnṣe Ironwood (NU6.3) ti bẹ̀rẹ̀ iṣẹ́ ní July 28, 2026, Púùlù Orchard jẹ́ fún lílo owó tó ti wà nínú rẹ̀ nìkan. Kò sí iye tuntun tó lè wọ inú rẹ̀, owó tó ti wà nínú rẹ̀ sì máa ń jáde gba turnstile lọ sí Ironwood.

Tí owó tí o mú padà bá wà nínú Orchard, gbé e lọ sí Ironwood nípa lílo **ìṣàn ìṣípò tí a ṣe sínú Àpò Owó lọ́wọ́lọ́wọ́**. Orchard jẹ́ fún yíyọ owó jáde nìkan lẹ́yìn NU6.3.

Zkool 6.37.0 ni ẹ̀yà tuntun ní November 12, 2026, ó sì ṣe àtìlẹ́yìn fún Ironwood. Lo 6.35.0 tàbí èyí tó tuntun: àwọn ẹ̀yà tó ṣáájú kò mọ gíga ìbẹ̀rẹ̀ iṣẹ́ Mainnet NU7 (Búlọ́ọ̀kù 3,543,405), nítorí náà wọ́n ń kọ àwọn Ìṣípò Owó gẹ́gẹ́ bí òfin NU7 ṣáájú ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Ètò ìṣípò owó rẹ̀ dojú kọ Àṣírí, ṣùgbọ́n kì í ṣe ohun kan náà bí fífi ẹ̀rí hàn pé ó tẹ̀lé ZIP 318. Àwọn Àpò Owó òde òní mìíràn lè lo ìṣípò ní ìpele bí ti ZIP 318. Tẹ̀lé ojú-ìwé ìṣípò owó àti àwọn àkọsílẹ̀ ìtújáde tó wà nínú Àpò Owó tí o fi sí ẹ̀rọ dípò kí o dá iye tàbí ètò àkókò àfọwọ́ṣe sílẹ̀.

Ìṣípò owó ní ìpele lè lo ọ̀pọ̀ Ìṣípò Owó, nítorí náà àpapọ̀ Owó Nẹ́tíwọ́ọ̀kì lè ga ju ìṣípò owó lẹ́ẹ̀kan ṣoṣo lọ.

> **Àwọn iye ìṣípò owó jẹ́ gbangba.** Nígbà tí iye kan bá gba turnstile kọjá, iye náà àti gíga Búlọ́ọ̀kù rẹ̀ máa ń hàn lórí chain, bó tilẹ̀ jẹ́ pé ẹni tó fi ránṣẹ́ àti ẹni tó gbà á ṣì wà lábẹ́ ààbò. Lo ìlànà ìṣípò owó aládàáṣe/ní ìpele ti Àpò Owó náà nígbà tí Àṣírí bá ṣe pàtàkì, kí o sì lo Àṣírí ìpele nẹ́tíwọ́ọ̀kì bíi Tor tàbí ìpele Àṣírí mìíràn tí o gbẹ́kẹ̀ lé níbi tó bá yẹ. Àṣírí nẹ́tíwọ́ọ̀kì lè fi ìsopọ̀ IP rẹ pamọ́; kò fi iye tó kọjá hàn ní gbangba pamọ́.

## Ìmúpadàbọ̀ Jíjinlẹ̀ pẹ̀lú ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) jẹ́ iṣẹ́ ìmúpadàbọ̀ Zingo Labs tí ó ṣì ń lọ lọ́wọ́, tí ó dojú kọ àwọn fáìlì Àpò Owó Zecwallet Lite àti ìṣípò àgbékalẹ̀ fáìlì Àpò Owó lọ́wọ́lọ́wọ́. README rẹ̀ ń tọ́ka sí àṣàyàn ìtújáde **Zingolib** fún àwọn tó ń fẹ́ mú owó padà, nígbà tí iṣẹ́ àtìlẹ́yìn ZeWIF tó péye ṣì ń lọ lọ́wọ́.

Bí irinṣẹ́ fún àwọn ọ̀ràn tó ṣòro/àrà ọ̀tọ̀ ni kí o ṣe sí i, kì í ṣe ọ̀nà ìmúpadàbọ̀ àkọ́kọ́. Fún àwọn ọ̀rọ̀ ìpìlẹ̀ Zecwallet Lite déédéé, àwọn fáìlì Àpò Owó, zcashd `wallet.dat` àti àwọn spending keys tí ó dá dúró tí a ṣì ń ṣe àtìlẹ́yìn fún, kọ́kọ́ gbìyànjú Argos. Jẹ́rìí ohunkóhun tí ZExCavator bá mú padà nínú Àpò Owó tí a ń tọ́jú kí o tó gbẹ́kẹ̀ lé e.

## Ìmúpadàbọ̀ Ọjọ́gbọn nígbà tí o kò ní ọ̀rọ̀ ìpìlẹ̀

Tí ọ̀rọ̀ ìpìlẹ̀ tàbí kọ́kọ́rọ́ bá sọnù, kò ṣeé bẹ̀rẹ̀ ìmúpadàbọ̀ tí o ń ṣe fúnra rẹ. Àwọn kan tó wà nínú ipò yìí máa ń lo ilé-iṣẹ́ ìmúpadàbọ̀ ọjọ́gbọn fún ọ̀rọ̀ aṣínà tí wọ́n gbàgbé, ìkùnà ẹ̀rọ tàbí àwọn disiki tí kò ṣeé kà.

Ọ̀nà yẹn yàtọ̀ sí mímú ọ̀rọ̀ ìpìlẹ̀ tí o ṣì ní padà. Má ṣe fi ọ̀rọ̀ ìpìlẹ̀ tó ń ṣiṣẹ́ fún ẹnikẹ́ni tó bá sọ pé òun máa “mú” un padà fún ọ. Ẹ̀tàn irú iṣẹ́ yìí wọ́pọ̀.

[Unciphered](https://unciphered.com) jẹ́ ọ̀kan lára àwọn ilé-iṣẹ́ tó ń ṣe iṣẹ́ yìí fúnra wọn, tí àwọn ibi bíi Wired sì ti kọ̀wé nípa rẹ̀. Iṣẹ́ ìmúpadàbọ̀ kírípítò gbogbogbòò ni wọ́n ń ṣe, kì í ṣe irinṣẹ́ pàtó fún Zcash, wọ́n sì máa ń gba owó fún iṣẹ́ náà. ZecHub kò fọwọ́ sí ilé-iṣẹ́ ìmúpadàbọ̀ èyíkéyìí. Tí o bá yan ọ̀nà yìí, jẹ́rìí orúkọ domain osìṣẹ́ náà fúnra rẹ, kí o sì rò pé ẹnikẹ́ni tó bá kọ́kọ́ fi DM ránṣẹ́ sí ọ jẹ́ ẹlẹ́tàn.

Tí o bá ṣì ní ọ̀rọ̀ ìpìlẹ̀ tàbí spending key tó ń ṣiṣẹ́, kọ́kọ́ lo ọ̀nà ìmúpadàbọ̀ tí o ń ṣe fúnra rẹ bíi Zkool tàbí Argos lórí ẹ̀rọ tirẹ.

## A kò tún ń tọ́jú YWallet mọ́

YWallet ni irinṣẹ́ ìmúpadàbọ̀ tí a gbani nímọ̀ràn lójú-ìwé yìí fún ìgbà pípẹ́, ọ̀pọ̀ ìtọ́sọ́nà àtijọ́ sì ṣì ń tọ́ka sí i.

Olùdàgbàsókè rẹ̀ ti sọ báyìí pé YWallet kò ṣe àtìlẹ́yìn fún Zcash mọ́ láti ìgbà àtúnṣe Ironwood, ó sì ń tọ́ka sí àwọn olùlò Zcash sí **Zkool**, arọ́pò tí a ń tọ́jú. Pa àwọn ohun èlò ọ̀rọ̀ ìpìlẹ̀/kọ́kọ́rọ́ YWallet àtijọ́ mọ́, ṣùgbọ́n má ṣe bẹ̀rẹ̀ ìṣípò Zcash tuntun nínú YWallet.

Tí o bá ti ní ohun èlò ìmúpadàbọ̀ Zcash láti inú YWallet tẹ́lẹ̀, mú un padà sínú Zkool nípa lílo ọ̀nà ọ̀rọ̀ ìpìlẹ̀/kọ́kọ́rọ́ tí a ṣì ń ṣe àtìlẹ́yìn fún lókè.

## Àwọn ojú-ìwé tó jọmọ́

- [Àpò Owó (wallets)](/using-zcash/wallets) - Àwọn Àpò Owó wo ni a ń tọ́jú àti ìmúrasílẹ̀ wọn fún Ironwood, títí kan Argos
- [Ironwood](/zcash-tech/ironwood) - Ohun tí ìgbéga náà yí padà àti ìdí tí àwọn owó fi ń ṣí lọ
- [Ọ̀rọ̀ Ìfiránṣẹ́ (memos)](/using-zcash/memos) - Bí Ọ̀rọ̀ Ìfiránṣẹ́ tí a fi ìṣàmìpamọ́ (encryption) ṣe ṣe ń ṣiṣẹ́
- [Viewing Keys](/zcash-tech/viewing-keys) - Ìwọlé fún kíkà nìkan láìsí agbára láti ná owó
- [Nódù Lightwallet (node)](/zcash-tech/lightwallet-nodes) - Àwọn endpoint gbogbogbòò tí Argos lè lò lightwalletd
- [Argos ìtọ́sọ́nà olùlò](https://argos.sovright.com/guide.html) - Ìtọ́sọ́nà ìgbésẹ̀-ní-ìgbésẹ̀ òṣìṣẹ́ láti ọ̀dọ̀ Sovright
- [Naomi Brockwell nípa àwọn irinṣẹ́ ìmúpadàbọ̀](https://x.com/naomibrockwell/status/2079146521405333526) - Ìtọ́sọ́nà ìgbésẹ̀-ní-ìgbésẹ̀ Argos àti àkọsílẹ̀ kan nípa ìmúpadàbọ̀ pẹ̀lú ìrànlọ́wọ́ akọ́ṣẹ́mọṣẹ́
