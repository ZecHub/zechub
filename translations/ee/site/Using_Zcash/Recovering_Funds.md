# Zcash Wallet Fund Recovery

> **NU7 activated on Mainnet on November 6, 2026 (UTC), at block 3,543,405.** Wòle be wò mawɔ version 4 gaɖoɖowo ([ZIP 2003](https://zips.z.cash/zip-2003)) o, eye Sprout ga siwo le asi me la, version 4 gaɖoɖowo ko me wòate ŋu azã wo, eyata mɔ si wozãna tsã be woatsɔ le legacy Sprout gaƒuƒoƒo me la megawɔa dɔ o.
>
> **Sprout fifia ɖe aɖaba me.** Dɔwɔnu siwo li fifia mate ŋu atsɔ Sprout ga ayi Sapling, gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi, alo teƒe bubu aɖeke o. ZIP 2003 meɖea Sprout gaƒuƒoƒo ƒe ga ɖe anyi o, eye wòle mɔ ʋu na mɔ bubu aɖe si ate ŋu agblɔ nu le etsɔ, gake woɖo mɔ aɖeke ɖi fifia o. Ne Sprout safuiwo le asiwò, dzra wo ɖo nyuie.

Mɔ si wòate ŋu azã atsɔ ga aɖe la lé ŋu ɖe nu siwo le asiwò fifia kple teƒe si ga la le. Gadzraɖoɖi nya, gazazãsafuiwo, nukpɔsafuiwo kple gakotoku faɛlawo menye nu ɖeka o. Gadzraɖoɖi nya ate ŋu adze gakotoku safuiwo siwo wozãna na gakotoku geɖe, gake mate ŋu awɔ legacy safui alo gakotoku faɛlawo katã ƒe teƒe o. Nukpɔsafui ate ŋu afia ɣaɣla dɔwɔwɔ, gake mate ŋu ade asi na gaɖoɖo o.

## Ɣaɣla kple dɔdeasi

Ele vevie be zãlawo se afɔku siwo le safui siwo le ɣaɣla me ŋu, eye woadzra safui siawo ɖo be ame siwo meɖe asi na o magate ŋu akpɔ wo o. Ga siwo le asiwò la ƒe dedie le zãla ƒe dɔdeasi me be wòadzra eƒe safuiwo ɖo nyuie. Mɔgblɔɖe la lé ŋu ɖe be wòle gazazãsafui si nyo la kple mɔ si wòlɔ̃na fifia na gaƒuƒoƒo si ga la le me. Dzra mɔgblɔɖe nuwo ɖo ɣaɣla me, eye mèɖo gadzraɖoɖi nya, gazazãsafui alo gakotoku faɛlawo ɖe ame aɖeke si mèɖo dzi o ƒe asi me o.

## Dze egɔme kple nu siwo le asiwò

> **Hafi nàdze egɔme:** kpɔ **nu ka wòle bɔbɔm kple mɔgblɔɖe nu ka si le asiwò** gbã. Gakotoku gadzraɖoɖi nya yeye alo Sprout gazazãsafui si wozãna fifia ate ŋu adi be wòatrɔ asi le eŋu ko. Nu siwo wozãna tsã — abe Zecwallet Lite gadzraɖoɖi nya, legacy `wallet.dat` alo Sapling alo Sprout gazazãsafui si le eɖokui si ene — ate ŋu adi mɔgblɔɖe mɔ si wode dzesi na.
>
> Ne wòsusu be ga la le **Sprout** me la, kpɔe be gazazãsafui le asiwò hafi nàwɔ ɣeyiɣi ɖe mɔgblɔɖe ŋu. `zc...` gaɖoƒe ƒe dzesi alo nukpɔnuwo koe mesɔ na be wòatsɔ ga la ayi o.
>
> **YWallet mewɔa dɔ kple Zcash o le Ironwood megbe.** Zã **Zkool** na mɔgblɔɖe siwo le Sprout me o, eye wozã gadzraɖoɖi nya kple safui siwo wògbɔna. Zã **Argos** 2.0.0 alo si kɔ ɖe dzi na Zecwallet Lite mɔgblɔɖe, legacy gakotoku faɛlawo kple Sapling gazazãsafui siwo le woɖokui si. Womate ŋu atsɔ Sprout ga ayi o le NU7 megbe (kpɔ nya si le ete); Argos ɖea Sprout ŋu dzesi ɖo le gakotoku faɛl me gake megascan alo gazã wo o.
>
> Zã etafola si le ete la ɖe **nu si le asiwò nyateƒe** ŋu, menye mɔgblɔɖe dɔwɔnu si wòɖo ŋku edzi ŋu o.

| Nu si le asiwò | Dze afii |
| --- | --- |
| Gadzraɖoɖi nya alo **Sprout gazazãsafui** si wozãna fifia alo gakotoku si wowɔ dɔ kpuie ko me, eya ta YWallet Zcash nuwo hã | [Zkool](#fund-recovery-with-zkool) |
| **Nukpɔsafui ko** | Zkool ate ŋu ade nukpɔsafui siwo wozãna la me be wòakpɔ nuwo ko, gake nukpɔsafui mate ŋu ana gazazã mɔ o. Di gadzraɖoɖi nya alo gazazãsafui si ƒle nɔnɔme. |
| Zecwallet Lite gadzraɖoɖi nya si ƒe nya 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite alo zcashd `wallet.dat` alo Sapling gazazãsafui si le eɖokui si | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Zã [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) alo si kɔ ɖe dzi: eyae nye NU7 ƒe ƒoƒo yeyea, eye Argos ƒomea bia zãlawo siwo zãna 1.6.1 kple siwo kɔ ɖe anyi be woatrɔ asi hafi woasweep ga yeye. |
| Sprout nuwo (`zc...` ga dzɔdzɔe le `wallet.dat` me, alo Sprout gazazãsafui) | Dɔwɔnu aɖeke mate ŋu atsɔe ayi o le NU7 megbe; kpɔ nya si le xexe dzi le axa sia ta. Dzra eƒe dedie. Mɔ si wozãna tsã si nye sidecar le [full field guide](/research/zec-pool-migration/view) me megawɔa dɔ le Mainnet o. |
| Gadzraɖoɖi nya alo gazazãsafui si dɔa dɔ o, ke boŋ device si woklɔ, password si woŋlɔ ŋku o, alo disk si megawɔa dɔ o | [Professional recovery](#professional-recovery-when-you-do-not-have-the-seed). Meɖo gadzraɖoɖi nya alo gazazãsafui si dɔa dɔ o ɖe ame si bia wò na eɖokui si o ƒe asi me gbeɖe o. |

## Legacy gaɖoɖo ɣaɣla: Sprout, Sapling kple Orchard

ZEC siwo ɣaɣla tsitsi la ate ŋu abia be woatrɔ wo ɖe teƒe bubu le ŋutiléɖeɖe ƒe akpa me. Mɔ si wòazu la ɖo ɖe gaƒuƒoƒo si ŋu ŋutiléɖeɖe la le fifia dzi.

### Mɔ ka na gaƒuƒoƒo ka

| Ga si le asiwò le | Mɔ si woatrɔ asi le eŋu | Nu si nàwɔ |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (fifia womate ŋu awɔe o) | Esime NU7 dze egɔme (gaɖoɖowo ƒuƒoƒe 3,543,405), womate ŋu atsɔ Sprout ga ayi le Mainnet o; kpɔ nya si le edzi la. Dzra `wallet.dat` alo Sprout gazazãsafui ɖo nyuie. Argos 2.0.0 ɖe Sprout scanning kple gazazã ɖa, eye sidecar mɔ si wozãna tsã la lé ŋu ɖe version 4 gaɖoɖowo siwo NU7 meɖe mɔ na o ŋu. |
| **Sapling** | **Sapling → Ironwood** | Sprout mɔgblɔɖe ƒe nɔnɔme aɖeke mehiã o. Zã gakotoku si wozãna fifia si ate ŋu atrɔ asi le alo azã wò Sapling akɔnt me, eye awɔ Ironwood gaɖoɖowo. Ironwood ƒe kpekpeɖeŋu ko meso ɖe legacy-Sapling mɔgblɔɖe ŋu o. |
| **Orchard** | **Orchard → Ironwood** | Orchard mɔ si wòate ŋu aɖo le eŋu ko. Zã gakotoku si wozãna fifia, si ƒo ƒu kple eŋu, ƒe Orchard-to-Ironwood mɔ si wòdɔ ɖe eŋu. Kpɔ [Recovered funds and the Ironwood pool](#recovered-funds-and-the-ironwood-pool). |

### Biabia atɔ̃ siwo zãa de mɔ

1. **Sprout ea?** Gadzraɖoɖi nya ko ɖea mɔgblɔɖe si wɔ le Sapling/Orchard ƒe ɣeyiɣi me fiana, menye Sprout o. `zc...` gaɖoƒe ƒe dzesi, alo gakotoku si wòtrɔ asi le eŋu, si gblɔ be Sprout ga le me, ɖea Sprout fiana.
2. **Mɔgblɔɖe nu ka le asiwò?** Di `wallet.dat`, kɔmpiuta tsã alo datadir, `z_exportwallet` backup, alo Sprout gazazãsafui si woɖo ɖa. `zc...` gaɖoƒe ƒe dzesi ko mesɔ o.
3. **Argos alo legacy sidecar?** Na Sprout, wo katã mewɔa dɔ o le NU7 megbe: dzra safuiwo ɖo, eye nàtsɔ afii o. Na nuwo ƒe ʋuʋuɖi, Sapling alo Orchard ga si le `wallet.dat` me, Zecwallet Lite gadzraɖoɖi nya alo faɛl, alo Sapling gazazãsafui si le eɖokui si, zã [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 alo si kɔ ɖe dzi.
4. **Ɖe zcashd datadir si wo sync kple edzi, eye womekpɔ akpa aɖeke ɖe eŋu o la le asiwò xoxo?** Esia ku ɖe legacy sidecar mɔ ko ŋu. Ɖe node data si le asiwò xoxo ɖe teƒe bubu ko ne èɖo nuwo ɖo nyuie; ne menye nenema o la, field guide la ɖea snapshot alo mɔ si dzea egɔme le gɔme fiana.
5. **Afika ga la ayi?** **Ironwood.** Sprout tsɔa ga le Sapling me gbã, elabena gaɖoɖo ɖeka si tsɔa ga tso Sprout yi Ironwood me li o. Mèganɔ Sapling ko dzi o.

### ZEC Gaƒuƒoƒo Trɔ Asi Field Guide Blibo

Na trɔ asi ƒe nyatakaka bliboa, si me mɔgblɔɖe mɔ siwo mekpɔ ŋu, gaɖoɖowo, adzɔ, hardware ƒe biabiawo, ɣaɣla ŋu nya, nyatɔ̃ kple nyatakakawo le, xlẽ field guide bliboa.

**Version 1.1 · Updated September 18, 2026**

[Xlẽ ZEC Gaƒuƒoƒo Trɔ Asi Field Guide Bliboa le ZecHub](/research/zec-pool-migration/view)

## Ga Mɔgblɔɖe kple Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) nye Zcash ƒomevi si wòle mɔkpɔkpɔ me, eye wòtsɔ teƒe YWallet, si tso mɔ̃ ƒe ɖoɖoŋlɔla ma ke gbɔ. Ete ŋu atsɔ gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi kple ɣaɣla mɔgblɔɖe, si me legacy Sapling safuiwo hã le, gake **menye Sprout o**.

Nɔnɔme eve la ɖe asi le afi sia:

1. **Gakotoku akɔnt trɔ asi** tso gadzraɖoɖi nya, gaɣaɣlanu safui alo nukpɔsafui
2. **Ga sweep** tso gakotoku si wòle nuwo ƒe ʋuʋuɖi gaɖoƒe dzesiwo ko zã

### 1) Gakotoku akɔnt trɔ asi

1. Ɖe Zkool ɖe [releases page](https://github.com/hhanh00/zkool2/releases) eye nàʋu
2. Le **Account Manager** (axa si dzea egɔme la) dzi la, zɔ **+** button dzi be wòayi **New Account** screen dzi
3. Ɖo **Account Name** be wòakpɔ akɔnt sia dzesi
4. Ɖe **Restore Account?** dzi. Esia ɖea safui kple birth height ƒe afiiwo fiana
5. Ɖo wò safui ɖe **Key (Seed Phrase, Private Key, alo Viewing Key)** me. Zkool xɔa gadzraɖoɖi nya, Sapling ɣaɣla safuiwo, transparent extended safuiwo kple nukpɔsafui siwo wozãna. Nukpɔsafui nye nu si wòate ŋu akpɔ nuwo ko, eye mate ŋu ade asi na gaɖoɖo o.
6. Na **Birth Height** na akɔnt xoxoa. Zkool mekpɔ gaɖoɖowo hafi dzidzime sia o, eyata ne mèka ɖe eŋu o la, tia height si le xoxoa wu afi si gakotoku la dze egɔme wɔ dɔ. Birth height si le ɣeyiɣi si va yi la me ate ŋu awɔ be gaɖoɖo siwo dzɔ nyateƒe mekplɔ wo o.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Dzra akɔnt la, eye nàsync e

### Gadzraɖoɖi nya tso gakotoku bubu me trɔ asi

Ne gadzraɖoɖi nya la tso gakotoku si zãa ZIP 316 gbɔ, si me ZODL (si woyɔna tsã be Zashi), Zingo alo zcashd le la, Ɖe **Advanced Options** dzi eye nàɖo **Use Internal Change** ɖe afi hafi nàdzra e.

ZIP 316 zãa internal/change gaɖoƒe ƒe dzesi bubu. Ne wòtrɔ asi le akɔnt siawo ŋu nenye be **Use Internal Change** meɖe dzi o la, change ga siwo mekpɔ o la ate ŋu aɖe abe ga siwo bu ene, togbɔ be ga la le anyi.

Afii eve bubu le **Advanced Options** te:

- **Extra Passphrase (optional)**, ne gakotoku gbãtɔ la zã nusia ko
- **Account Index**, ne gakotoku gbãtɔ la dze akɔnt geɖe ɖe gadzraɖoɖi nya ɖeka dzi. Ga la ate ŋu anɔ index bubu me

> **Nusia eve siawo ko kpena ɖe afi sia ne gadzraɖoɖi nya si le Key afii me la nyo.** Ne afii la meɖo naneke o, alo ne gaɣaɣlanu safui alo nukpɔsafui le eme la, Zkool ɖea **Use Internal Change** kple **H/W Ledger** ko fiana. Ɖo gadzraɖoɖi nya gbã, eye nàʋu Advanced Options.

### 2) Ga sweep tso gakotoku si zãa gaɖoƒe siwo nuwo ƒe ʋuʋuɖi ko

Ne gakotoku tsã alo akɔnt la dze **nuwo ƒe ʋuʋuɖi ZEC ko** ŋu la, trɔ asi le akɔnt la ŋu gbã, di gaɖoƒe siwo wozã xoxo katã, eye nàtsɔ ga la yi gakotoku ɣaɣla si wòle ŋusẽ ɖe eŋu fifia. Mèbu be gakotoku ŋkɔ xoxoa zãa nuwo ƒe ʋuʋuɖi ko la gbeɖe o; dɔwɔnu aɖewo tsɔ kpekpeɖeŋu na ɣaɣla le eƒe version siwo va emegbe me.

1. Trɔ asi le akɔnt la ŋu to mɔ siwo le etsɔme dzi
2. Ʋu akɔnt la, eye nàyi **Receive Funds** axa dzi
3. Zɔ nyigba ɣaɣlawo ƒe glass le top bar (**Find other transparent addresses**) dzi. Gakotoku siwo trɔa gaɖoƒe dzesiwo, abe Ledger kple Exodus ene, doa gaɖoƒe dzesi siwo nuwo ƒe ʋuʋuɖi geɖe tso gadzraɖoɖi nya ɖeka me, eye nusia dia ga siwo le wo me
4. **Reset akɔnt la eye nàsync e emegbe.** Gaɖoƒe dzesi yeyea la ɖo woƒe ga le scan si gbɔna me ko, eyata ne èɖe nusia ɖa la, wòasusu be sweep la mekpɔ naneke o
5. Yi **Send** axa dzi. Le ga si le asiwò te la, button ƒe dzesi atɔ̃ le. Womle wo ŋkɔ ŋlɔe o, eyata mía ta alo nàlé wo dzi zi didi be nàkpɔ woƒe ŋkɔ:
   - **Shield One** (shield si woŋlɔ eƒe dzesi ɖe akpa) tsɔa ga tso gaɖoƒe ɖeka ko me
   - **Shield All** (shield si wòblẽ) tsɔa ga siwo katã le gaɖoƒe dzesiwo katã me ɖe ɖeka me
   - **Unshield All** (ɖekakpui si wòʋu) tsɔa ga la yi mɔ bubu dzi, ɖe gaɖoƒe si nuwo ƒe ʋuʋuɖi

> **Shield Onee nye mɔ si ɣaɣla wu.** Ne èɣaɣla gaɖoƒe dzesi geɖe le gaɖoɖo ɖeka me la, wòɖea woƒe nɔnɔme be wole ame ɖeka si ƒe wɔna fiana le gbɔ. Zkool ŋutɔ ɖea nya sia ta na wò hafi wòawɔ Shield All.

6. Kpɔ gaɖoɖo la ŋu eye nàɖe asi le eŋu

Unshield All nyo ne wòɖe ga ayi exchange si xɔa gaɖoƒe siwo nuwo ƒe ʋuʋuɖi ko. Button siwo zãna na ɣaɣla la kpena ɖe afi sia ne akɔnt la ƒe gaɖoƒe ɣaɣla le; Unshield All hã ko kpena ɖe afi sia ne eƒe gaɖoƒe si nuwo ƒe ʋuʋuɖi le.

## Zecwallet Lite kple legacy gakotoku mɔgblɔɖe kple Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) mewɔa dɔ o fifia eye woɖe eƒe repository ɖe archive me. Eƒe gadzraɖoɖi nya ŋutinya trɔ le ɖoɖo si gakotoku siwo zãna fifia zãna ŋu, eyata ne ètsɔ nya ma ke ɖe gakotoku yeye me la, wòate ŋu agbe ga si le Zecwallet Lite ƒe gaɖoƒe dzesi siwo wòtsɔ kpe ɖe eŋu bubuwo me. [Argos](https://argos.sovright.com), tso Sovright, nye desktop recovery workspace si woɖo ɖi be wòakpe ɖe nya sia kple legacy mɔgblɔɖe bubuwo ŋu.

Argos xɔa Zecwallet Lite gadzraɖoɖi nya kple gakotoku faɛlawo, zcashd `wallet.dat`, kple Sapling extended gazazãsafui si le eɖokui si, eye wògbɔa nuwo ƒe ʋuʋuɖi, Sapling kple Orchard ga tso wo me. Tso 2.0.0 va yi la, megascan alo megazã Sprout o: ne gakotoku faɛl la le Sprout nyatakaka me la, Argos ɖea woƒe dzesi ɖo, gblɔa NU7 ƒe mɔkpɔɖe nu, eye wògbɔa safui bubuwo. Argos nye mɔgblɔɖe dɔwɔnu, menye gakotoku si zãna gbe sia gbe o: kpɔ nyatakaka gbãtɔ la le wò ŋutɔ ƒe kɔmpiuta dzi, scan, eye nàtsɔ ga ayi gakotoku si wozãna fifia si wòle ŋusẽ ɖe eŋu.

Least Authority [audited](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) dɔwɔnu la. Mɔgblɔɖe la ko mehiã ga aɖeke o. Gaɖeɖe si wòate ŋu ana Sovright ate ŋu adze le sweep wɔwɔ me.

> **Meŋlɔ gadzraɖoɖi nya ɖe website dzi gbeɖe o.** Argos site nye download kple [user guide](https://argos.sovright.com/guide.html) ko. Safuiwo nɔa desktop app si woɖe asi te. Wokpɔ nyateƒe le BIP-39 checksum ŋu le wò kɔmpiuta dzi. Gadzraɖoɖi nya ƒe afii ɖea eŋu le scan dze egɔme teti. Ame sia ame si aŋlɔ nya na wò be nàɖe gadzraɖoɖi nya la ɖe eƒe asi me "be wòakpe ɖe ga mɔgblɔɖe ŋu" la ɖea fu na wò.

### Hafi nàʋu Argos

1. Ɖe desktop app la tso [official Argos site](https://argos.sovright.com) alo [GitHub releases page](https://github.com/sovright/argos/releases). Kpɔ checksums alo signatures ne wotsɔe ɖo afii.
2. Zã **Argos 2.0.0 alo si kɔ ɖe dzi**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) trɔa gbegbɔgblɔ ɖi ƒe ɣeyiɣi ɖoɖo na NU7, si me gaɖoɖo branch si wotsi la, expiry kple gaɖoɖo ɣaɣla ƒe sewo le, eye wòma ɖe sweep siwo sɔ gbɔ la me ɖe batchwo me. Zãlawo siwo zãna 1.6.1 kple siwo kɔ ɖe anyi la, ele be woatrɔ asi hafi woasweep ga yeye. Ne mɔgblɔɖe ɖe asi le version tsã me la, dzra gakotoku faɛl gbãtɔ kple mɔgblɔɖe data xoxo la ɖo: version yeye ƒe wɔwɔ mewɔa gaɖoɖo siwo woŋlɔ asidede agbalẽ te xoxo la nyo o. Kpɔ gaɖoɖo siwo wodzra ɖo ƒe nɔnɔme, emegbe wɔ scan yeye eye nàkpɔ proposal la ŋu hafi nàwɔ sweep bubu.
3. Wɔ dɔ le kɔmpiuta si wòka ɖe dzi ŋu. Zã full-disk ɣaɣlaŋlɔŋlɔ ne wòate ŋu. Mèɖea screen ɖe ame bubu ŋkume ne gadzraɖoɖi nya, passphrase alo gazazãsafui le fifiame o.
4. Dzra Unified Address na wò tso gakotoku si wozãna fifia si wòle ŋusẽ ɖe eŋu me, abe [ZODL](https://zodl.com/) ene. Kpɔ gaɖoƒe la le gakotoku ma me hafi nàɖoe ɖe Argos me.

### Gadzraɖoɖi nya mɔgblɔɖe

1. Ʋu Argos eye nàtia **I have my 24-word seed phrase**. Gadzraɖoɖi nya mɔgblɔɖe mehiã gakotoku faɛl o.
2. Ɖo nya la eye nàzi **Validate seed**. Ne eɖe nya la fia be gadzraɖoɖi nya la nyo la, yi edzi.
3. Ɖo **birthday block height**, alo ɣeyiɣi si wòɖo ŋku edzi le esi wowɔ gakotoku la. Height si kɔ xoxoa la wòwɔ scan la didi, gake wòle dedie wu ne wògblɔ ɣeyiɣi si le megbe.
4. Le server controls te la, zã current-server preset alo ɖo lightwalletd URLs. Wotsɔa URLs si woƒo xlã kple comma la ƒe dɔwɔwɔ ɖe ɖeka ɖo. Public ɖeɖefiawo:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ɖo Unified Address si nàtsɔ ga ayi la.
6. Zi **start scan**. Esia ate ŋu awɔ miniti alo ŋkeke geɖe ɖe birthday height ŋu. Àte ŋu aɖe akpa, eye nàʋu workspace ma ke: scan la agayi edzi.
7. Ne scan la wu la, kpɔ ga, adzɔ ƒe kpɔɖeŋu kple teƒe si nàtsɔ ga ayi ŋu, eye nàzi **sweep**.

Ne wotsɔ sweep de anyi la, womate ŋu atrɔ asi le eŋu o. Dzra gakotoku faɛl gbãtɔ ɖo va se ɖe esime woatrɔ asi le gaƒuƒoƒo si ku ɖe eŋu katã ŋu, eye gakotoku si nàtsɔ ga yi me ɖe ga si nèbu kpɔ ŋu. Ne mɔgblɔɖe wu la, ɖe legacy safui ɖa; mègazã wo na wɔna yeye o.

### Gakotoku faɛlawo kple safui siwo le woɖokui si

Le welcome screen dzi la, **I have a wallet file** ku ɖe Zecwallet Lite faɛl, zcashd `wallet.dat`, alo Sapling extended gazazãsafui si le eɖokui si ŋu. Womate ŋu asweep Sprout gazazãsafui siwo le woɖokui si fifia o (kpɔ [Sprout notes](#sprout-notes)).

Argos xɔa gakotoku faɛlawo, eye meɖea wo ŋu o. Ne gakotoku la ɣaɣla la, ɖo passphrase la esime wobia wò; ezãa le ŋkuɖoɖo me, eye woŋlɔe ɖe disk dzi o. Kpɔ nuwo ƒe ʋuʋuɖi, Sapling, kple Sprout safui xexlẽwo ŋu hafi nàdze scan.

Womexɔa nukpɔsafuiwo na sweep o, elabena womate ŋu ade asi na gazazã o.

### Sprout didienuwo

Argos 1.x ate ŋu ascan be wòadia Sprout didienuwo eye asweep wo ɖe Sapling me. NU7 meɖea version 4 gaɖoɖowo, gaɖoɖo ƒe ɖoɖo ɖeka si ate ŋu azã atsɔ Sprout ga, mɔ o; eyata [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ɖe Sprout scanning kple gazazã ɖa. Gakotoku faɛl adeɖe sia meɖea Sprout nyatakaka ŋu dzesi ɖo, eye wòɖea mɔkpɔɖe nu gɔme esime wògbɔa safui siwo wozãna.

Ne Sprout ga le asiwò la, dzra `wallet.dat`, Sprout gazazãsafui kple spend-capable checkpoint si legacy Argos ɖo ɖe anyi la. ZIP 2003 meɖea Sprout ga ɖe anyi o, eye wòle mɔ ʋu be mɔgblɔɖe mɔ aɖe ate ŋu adze le etsɔ, gake woɖo mɔ aɖeke ɖi o.

## Ga esiwo kaka le Ironwood gaƒuƒoƒo me

Esi ɖoɖoŋlɔŋlɔ la Ironwood (NU6.3) wɔ dɔ le ŋkeke 28 Dzove 2026 la, Orchard gaƒuƒoƒo la nye si woate ŋu azã ko. Nya yeye aɖeke mate ŋu age ɖe eme o, eye ga si le eme xoxo la do le gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la me yi Ironwood.

Ne ga si wògaɖe le wò asi me le Orchard la, tsɔe yi Ironwood to **gakotoku yeye si wòle zãm ƒe migrate-wɔwɔ si wòde eme** nu. Orchard nye nusi wòate ŋu ado le eme ko le NU6.3 megbe.

Zkool 6.37.0 nye si wole zãm le November 12, 2026 eye eʋu nu na Ironwood. Zã 6.35.0 alo si tsoe dzi: ŋgɔgbe ƒe versionwo menya NU7 Mainnet ƒe dɔwɔwɔ ƒe gaɖoɖowo ƒuƒoƒe ƒe ƒeƒe (gaɖoɖowo ƒuƒoƒe 3,543,405) o, eye wotsɔa gaɖoɖowo wɔa le ŋgɔgbe-NU7 ɖoɖoawo nu ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Eƒe migrate-wɔwɔ ɖoɖo la ɖoa ŋku ɣaɣla ŋu, gake menye nusi ɖeka kple ZIP 318 ɖoɖo gbegbɔgblɔ ɖi o. Gakotoku yeye bubuawo ate ŋu azã ZIP 318 ƒe migrate-wɔwɔ si wòdze kɔkɔe nu. De ŋku wò gakotoku si wòɖo ɖe eme ƒe migrate-wɔwɔ screen kple release notes si wole zãm fifia dzi, eye mètsɔ gaɖoɖo alo ɣeyiɣi si wòɖo ŋutɔ kpe ɖe eme o.

Migrate-wɔwɔ si wòdze kɔkɔe nu ate ŋu azã gaɖoɖowo geɖe, eya ta adzɔ blibo la ate ŋu asɔ gbɔ wu ɖeɖe ɖeka.

> **Migrate-wɔwɔ ƒe gaɖoɖo ƒe agbɔsɔsɔe wò le dɔme.** Ne ga la tsɔ le gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la gbɔ, gaɖoɖo la kple gaɖoɖowo ƒuƒoƒe ƒe ƒeƒe wò le chain dzi, evɔ nuɖoɖola kple nuɖeɖola la le ɣaɣla. Zã gakotoku la ƒe ɣaɣla/migrate-wɔwɔ si wòdze kɔkɔe nu ƒe ɖoɖo, ne ɣaɣla le vevie na wò, eye zã internet dzi ɣaɣla abe Tor alo ɣaɣla nu ɖoɖo bubu si wòɖo ŋu le eteƒe si dze la. Internet dzi ɣaɣla ate ŋu aɣla wò IP kple wò ƒe ɖoɖo ƒe kadodo; meɣla ga si tsɔ le eme la si le dɔme o.

## Kɔ ɖe Emegbe ƒe Gakɔkɔe kple ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) nye Zingo Labs ƒe gadzraɖoɖi project si womewu o, si wòle ŋku ɖe Zecwallet Lite gakotoku faɖe kple gakotoku format trɔtrɔ ŋu fifia. Eƒe README la fia gaɖeɖe dɔwɔlawo be woazã **Zingolib** export ƒe mɔ, esi ZeWIF ƒe ɖoɖo blibo la le wuwum.

Bu eŋu abe dɔwɔnu si wotsɔna le nu siwo dze kɔkɔe ŋu alo nu siwo dze o me, eye mèbu eŋu be enye mɔ si wòle be nàzã la o. Le Zecwallet Lite seed, gakotoku faɖe, zcashd `wallet.dat`, kple spending key si wòate ŋu azã le dɔwɔnu si me bubu o ŋu la, dze egɔme kple Argos hafi. Kpɔɖeŋu le nusi wòɖe le ZExCavator me la le gakotoku si wole ŋudɔ wɔm me hafi nàɖo ŋu ɖe eŋu.

## Gakɔkɔe wɔwɔ kple dɔwɔla si wòseedi la mele asiwò o

Ne seed alo safui la bu la, mɔ si wòkɔe ŋutɔ nu ŋu la mate ŋu adze egɔme o. Ame aɖewo siwo le nɔnɔme sia me zãa gakɔkɔe wɔwɔ ƒe dɔwɔƒe si wòɖo ŋu ɖe ŋu ne wogbe password, hardware ƒe dɔwɔwɔ ƒe vɔ̃ alo disk si womeate ŋu axlẽ o.

Mɔ sia menye seed si le asiwò la gɔmeɖeɖe tututu o. Mègana seed si wòate ŋu azã la na ame aɖeke si gblɔ be yeakɔ eŋu na wò o. Dɔwɔwɔ ƒe ƒome sia ƒe afɔ̃ɖe la tɔgbɔna.

[Unciphered](https://unciphered.com) nye dɔwɔƒe ɖeka si wɔa dɔ sia le wo ŋutɔ ƒe dɔwɔƒe, eye Wired kple nudzɔdzɔ ƒe nyatakaka bubuwo ƒo nu tso eŋu. Wònye crypto gakɔkɔe ƒe dɔwɔƒe si wɔa dɔ le dɔwɔƒe geɖe me, menye Zcash ŋutɔ ƒe dɔwɔnu o, eye woxɔa fe le dɔ la ta. ZecHub meɖo dɔwɔƒe aɖeke ŋu o. Ne èyi mɔ sia dzi la, tsɔ wò ŋutɔ kpɔ domain si le nyateƒe me, eye bu ame sia ame si do DM na wò gbã be ele afɔ̃ɖe wɔm.

Ne seed alo spending key si wòate ŋu azã le asiwò la, dze egɔme kple gakɔkɔe si wòwɔ le wò ŋutɔ ƒe dɔwɔnu dzi, abe Zkool alo Argos ene.

## YWallet mele ŋudɔ wɔm azɔ o

YWallet nye dɔwɔnu si wotsɔna kpe ɖe eŋu be woakɔ ga me tso esiɣi xoxo, eye nufiafia gbãtɔ geɖe zãa eŋu zi geɖe.

Eƒe mɔ̃ ƒe ɖoɖoŋlɔla gblɔ fifia be YWallet megakpɔa Zcash dzi azɔ tso Ironwood update ƒe ɣeyiɣi, eye eɖoa ŋu na Zcash amewo be woazã **Zkool**, nusi wole ŋudɔ wɔm si ɖo eƒe teƒe. Dzra YWallet seed/safui ƒe nuwɔnawo xoxo ɖo, gake mèdzea Zcash migrate-wɔwɔ yeye gɔme le YWallet o.

Ne èle Zcash ƒe gakɔkɔe ƒe nuwɔnawo xoxo le asiwò tso YWallet la, trɔe ɖe Zkool me kple seed/safui ƒe mɔ si wode dziƒo la.

## Nyatakakawo siwo kpe ɖe eŋu

- [Gakotoku](/using-zcash/wallets) - gakotoku siwo wole ŋudɔ wɔm kple woƒe Ironwood ƒe ɖoɖo, kpe ɖe Argos hã ŋu
- [Ironwood](/zcash-tech/ironwood) - nu si update la trɔ kple ta si ta ga la le migrate-wɔm
- [Nya kpui](/using-zcash/memos) - ale si wotsɔa nya kpui ɣaɣla wɔa dɔ
- [Nukpɔsafui](/zcash-tech/viewing-keys) - xexlẽ ko, gakaɖeɖe ƒe ŋusẽ mele eme o
- [Lightwallet Ɣaɣla dzesi ŋɔŋlɔ](/zcash-tech/lightwallet-nodes) - lightwalletd ƒe address siwo le dɔme Argos ate ŋu azã
- [Argos ƒe kplɔla ƒe nufiafia](https://argos.sovright.com/guide.html) - official nufiafia si tso Sovright
- [Naomi Brockwell ƒe nya tso gakɔkɔe dɔwɔnua](https://x.com/naomibrockwell/status/2079146521405333526) - Argos nufiafia kple nya kpui tso gakɔkɔe wɔwɔ ƒe dɔwɔƒe
