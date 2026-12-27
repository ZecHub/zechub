# Zcash Gakotoku ƒe gaŋuŋu ƒe ŋuɖoɖo

> **NU7 dze Mainnet le 2026 ƒe November 6 (UTC), le gaɖoɖowo ƒuƒoƒe 3,543,405.** Emeɖe version 4 gaɖoɖowo ƒe gaɖoɖo ŋu o ([ZIP 2003](https://zips.z.cash/zip-2003)), eye Sprout ƒe gaŋɔŋlɔwo ate ŋu azã le version 4 gaɖoɖowo ƒe gaɖoɖo me ko, eya ta legacy Sprout gaƒuƒoƒo la me mɔ si dzi wòato be wòatrɔ asi le edzi la mewɔa dɔ azɔ o.
>
> **Sprout le yame ƒe akɔ me fifia.** Dɔwɔnu siwo li fifia mate ŋu aɖe Sprout ƒe gaŋɔŋlɔwo aɖe wo ayi Sapling, gaɖoƒe ƒe dzesi siwo ŋu nuwo ƒe ʋuʋuɖi le, alo teƒe bubu aɖe o. ZIP 2003 meɖea Sprout ƒe gaŋɔŋlɔwo ƒu ge o, eye eɖea mɔ u be woate ŋu agblɔ mɔ yeye si dzi woakpɔ wo le etsɔ, gake womeɖo mɔ aɖeke ŋu fifia o. Ne wòle Sprout ƒe gazazãsafuiwo si, dzra wo ɖo nyuie.

Mɔ si wòate ŋu azã atsɔ axɔ ga ake la dze ɖe nu siwo wòle si kple teƒe si ga la le ŋu. Gadzraɖoɖi nya, gazazãsafuiwo, nukpɔsafuiwo kple gakotoku ƒe faɛlwo mele wo dome ɖeɖe o. Gadzoɖoɖi nya ate ŋu aɖe gakotoku ƒe safuiwo na gakotoku geɖe, gake mèɖe legacy safui ɖe sia ɖe alo gakotoku ƒe faɛl ɖe sia ɖe teƒe o. Nukpɔsafui ate ŋu aɖe ɣaɣla dɔwɔwɔ fia, gake mate ŋu aɖe dɔwɔwɔ si atsɔ aɖe ga la o.

## Ŋusẽ kple dɔdeasi

Ele vevie be zãlawo nase afɔku siwo le safui veviwo ŋu dɔwɔwɔ me, eye woatsɔ wo ade dzɔdzɔe be womekpɔ wo tso ame siwo mewɔ ɖe ŋu o. Ga ƒe dedienɔnɔ le zãla ƒe dɔdeasi ŋu be wòadzra safui veviwo ɖo. Ɖoɖo la dze ɖe gazazãsafui si nyo kple mɔ si xɔa ga la ƒe gaƒuƒoƒo ŋu. Dzra ƒeɖoɖo ƒe nuwo ɣaɣla, eye mègaɖo gadzraɖoɖi nya, gazazãsafuiwo alo gakotoku ƒe faɛlwo na ame si ŋu mèɖo dzi o.

## Dze egɔme kple nu si wòle si

> **Le egɔme nàwɔ dɔ la:** tsɔ teƒe **nu kae nèle ɖeɖe kple nu kae nèle si le ŋu**. Gakotoku yeye ƒe gadzraɖoɖi nya alo gazazãsafui si womeɖe tso Sprout me o ate ŋu aɖi be wòatrɔ akplɔ wo ko. Nu siwo tso tsã me — abe Zecwallet Lite gadzraɖoɖi nya, legacy `wallet.dat`, alo Sapling alo Sprout gazazãsafui si wòle ɖeka ene — ate ŋu adze mɔ vevi aɖe ŋu.
>
> Ne wòbu be ga la le **Sprout me**, ka ɖe edzi be gazazã ƒe ŋusẽ le asiwò hafi nàtsɔ ɣeyiɣi aɖoɖo me. `zc...` gaɖoƒe ƒe dzesi alo nukpɔnu koe menye nu si ate ŋu atsɔ aɖe ga la o.
>
> **YWallet meɖe Zcash ƒe kpekpeɖeŋu le Ironwood megbe o.** Zã **Zkool** atsɔ awɔ restore siwo menye Sprout o le gadzraɖoɖi nya kple safui siwo wotsɔ dzɔ ɖe ŋu. Zã **Argos** 2.0.0 alo esime nàwɔ Zecwallet Lite ƒe ŋuɖoɖo, legacy gakotoku ƒe faɛlwo, kple Sapling gazazãsafui siwo wòle ɖeka ene. Sprout ga mate ŋu aɖe tso NU7 va yi o (kpɔ nya si le etsɔ); Argos gake ɖoa Sprout ŋɔŋlɔwo le gakotoku ƒe faɛl me, gake meɖoa woƒe scan alo gazazã o.
>
> Zã tabl la si le ete kple **nu siwo wòle asiwò ŋutɔ**, menye mɔɖeɖe si wòɖo ŋu tso ŋku me o.

| Nu si wòle si | Dze afii |
| --- | --- |
| Gadzoɖoɖi nya alo gazazãsafui si wotsɔ dzɔ ɖe ŋu **si menye Sprout o** tso gakotoku yeye alo si wotsɔ dzɔ ɖe ŋu le ɣeyiɣi kpui me, kple YWallet Zcash nu tso tsã me | [Zkool](#fund-recovery-with-zkool) |
| **Nukpɔsafui ko** | Zkool ate ŋu atsɔ nukpɔsafui siwo wotsɔ dzɔ ɖe ŋu aɖe ge be woakpɔ nu ko, gake nukpɔsafui mate ŋu aɖe gazazã ŋusẽ o. Di gadzraɖoɖi nya alo gazazãsafui si ƒo xlãe. |
| 24- nya **Zecwallet Lite** gadzraɖoɖi nya | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite alo zcashd `wallet.dat`, alo Sapling gazazãsafui si wòle ɖeka ene | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Zã [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) alo esi wòɖo ŋgɔ: enye NU7 ƒe ɖoɖo yeyee, eye Argos ƒe dɔwɔlawo biabia be 1.6.1 kple esiwo do ŋgɔ la zãlawo natrɔ wo ŋgɔ hafi woawɔ sweep yeye aɖe. |
| Sprout nu (`zc...` gaʋuʋu le `wallet.dat` me, alo Sprout gazazãsafui) | Dɔwɔnu aɖeke mate ŋu aɖe ga la tso NU7 va yi o; kpɔ nya si le ta la. Dzra ga la ɖo dedie. Mɔ si wozãna kple sidecar le legacy me le [full field guide](/research/zec-pool-migration/view) me mewɔ dɔ le Mainnet fifia o. |
| Gadzoɖoɖi nya alo gazazãsafui si wòawɔ dɔ o, gake dɔwɔnu si wokplɔ ɖe ɖoɖo me, password si wòŋlɔ be wòbu, alo disk si wɔ dɔ o | [Ŋuɖoɖo si wotsɔ dzɔ ɖe ŋu](#professional-recovery-when-you-do-not-have-the-seed). Mègana gadzraɖoɖi nya alo gazazãsafui si wòawɔ dɔ na ame si dze ŋuwò nu o. |

## Legacy ɣaɣla ga: Sprout, Sapling kple Orchard

Wòate ŋu adze be woatrɔ ga ɣaɣla siwo tso tsã me ZEC abe ŋuɖoɖo ƒe akpa ene. Mɔ la dze ɖe gaƒuƒoƒo ɣaɣla si ga la le fifia ŋu.

### Mɔ kae na gaƒuƒoƒo kae

| Wò ga la le | Mɔ si woatrɔe | Nu si nàwɔ |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (mewɔa dɔ fifia o) | Tso esime NU7 ɖo dɔ egɔme (gaɖoɖowo ƒuƒoƒe 3,543,405) la, woate ŋu aɖe Sprout ga tso Mainnet o; kpɔ nya si le etsɔ. Dzra wò `wallet.dat` alo Sprout gazazãsafui ɖo dedie. Argos 2.0.0 ɖe Sprout scan kple gazazã ƒe dɔwɔwɔ ɖa, eye mɔ si wozãna kple sidecar le legacy me dze ɖe version 4 gaɖoɖowo si NU7 etsia ŋu. |
| **Sapling** | **Sapling → Ironwood** | Sprout ƒe ŋuɖoɖo ɖoɖo aɖeke hiã o. Zã gakotoku yeye si ate ŋu awɔ wò Sapling akɔnt si wòle aɖeɖe alo gazazã, eye wòate ŋu aɖe Ironwood gaɖoɖowo. Ironwood ƒe kpekpeɖeŋu ko meɖe fiana be legacy-Sapling ŋuɖoɖo le eme o. |
| **Orchard** | **Orchard → Ironwood** | Orchard nyo be woado go ko. Zã gakotoku si wotsɔ dzɔ ɖe ŋu ƒe Orchard-ɖo-Ironwood ƒe mɔ si wòɖo eme. Kpɔ [Ga si woxɔ kple Ironwood gaƒuƒoƒo](#recovered-funds-and-the-ironwood-pool). |

### Biabia atɔ̃ siwo atsɔ aɖe mɔ tia

1. **Enye Sprouta?** Gadzoɖoɖi nya ko fia mɔ si dze le Sapling/Orchard ɣeyiɣi me, menye Sprout o. `zc...` gaɖoƒe ƒe dzesi, alo gakotoku si wotrɔ kplɔ ƒe dɔka ɖe Sprout gaʋuʋu, fia Sprout.
2. **Ŋuɖoɖo ƒe nu kae nèle asiwò?** Di `wallet.dat`, kɔmpiuta si tsã ŋu alo datadir, `z_exportwallet` ƒe backup, alo Sprout gazazãsafui si woɖe ɖa. `zc...` gaɖoƒe ƒe dzesi ko mesɔ o.
3. **Argos alo sidecar si tso legacy me?** Ne enye Sprout, woamewɔ dɔ le wo siawo dometɔ aɖeke si tso NU7 va yi o: dzra safuiwo ɖo, eye nàte afii. Na nuwo ƒe ʋuʋuɖi, Sapling alo Orchard ga si le `wallet.dat` me, Zecwallet Lite gadzraɖoɖi nya alo faɛl, alo Sapling gazazãsafui si wòle ɖeka ene, zã [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 alo esi wòɖo ŋgɔ.
4. **Gakpɔɖeŋu ƒe zcashd datadir si dzi woɖo sync, eye womeɖe nuwo ƒe xexlẽme ƒuƒoƒe ɖa o, le asiwòa?** Esia hiã le mɔ si wozãna kple sidecar si tso legacy me ko. Nèate ŋu atsɔ node ƒe nyatakaka si le wò si la ɖe teƒe bubu, ne wòde dɔwɔwɔ nu blibo; ne menye nenema o la, field guide la ɖe snapshot alo dɔwɔwɔ tso gɔmedzedzea ƒe mɔwo fia.
5. **Ga la ayi afi ka?** **Ironwood.** Sprout zua tso Sapling me tsã, elabena transaction ɖeka si tso Sprout yi Ironwood la mele o. Mègana dɔ la nàte le Sapling.

### ZEC Gaƒuƒoƒo ƒe Mɔtrɔ ƒe Field Guide Blibo

Na mɔtrɔ ƒe nyatakaka blibo, kple mɔ siwo woate ŋu azã atsɔ aɖe ga, commandwo, adzɔwo, hardware ƒe nuhiahiãwo, ɣaɣla ƒe nyatakakawo, nu siwo wòate ŋu awɔ ne dɔwɔwɔ meɖe dɔ o, kple nusiwo woɖo ŋu, xlẽ guide blibo la.

**Version 1.1 · Woyeye le September 18, 2026**

[Xlẽ ZEC Gaƒuƒoƒo ƒe Mɔtrɔ ƒe Field Guide Blibo le ZecHub](/research/zec-pool-migration/view)

## Ga Ŋuɖoɖo kple Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) nye Zcash si dze agbagba le ŋu, eye wòbia YWallet le mɔ̃ ƒe ɖoɖoŋlɔla ma si. Ete ŋu awɔ gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi kple mɔ ɣaɣla yeyewo, kple legacy Sapling safuiwo, gake **menye Sprout o**.

Nɔnɔme eve siwo gbɔna la le afii:

1. **Trɔ akɔnt** tso gadzraɖoɖi nya, safui si meɣaɣla o, alo nukpɔsafui
2. **Ɖe ga ɖa** tso gakotoku si tsã la zãna gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi ko

### 1) Trɔ Akɔnt

1. Ɖo Zkool tso [releases page](https://github.com/hhanh00/zkool2/releases) eye ʋu eme
2. Le **Account Manager** (axɔta main) dzi la, zi **+** dzesi dzi be yeade **New Account** ekran me
3. ŋlɔ **Account Name** si fia axɔta sia
4. Ɖo **Restore Account?** dzi. Esia ɖe safui kple ƒe si gaɖoɖo ƒe dzesi le edzi ƒe kpɔɖeŋuwo fia
5. Ɖo wò safui ɖe **Key (Seed Phrase, Private Key, alo Viewing Key)** me. Zkool xɔ gadzraɖoɖi nya, Sapling secret keys, nuwo ƒe ʋuʋuɖi extended keys, kple nukpɔsafui siwo wòate ŋu azã. Nukpɔsafui nye nu si wòakpɔ nuteƒe ko, eye mate ŋu da asi le gaɖoɖo ɖeɖe dzi o.
6. Na **Birth Height** na axɔta xoxoxo. Zkool mele gaɖoɖowo ƒuƒoƒe siwo do ŋgɔ na etsɔ ƒe la kpɔm o, eya ta tia ƒe si do ŋgɔ na gakotoku ƒe dɔwɔwɔ gbãtɔ, ne wònyɛ nyateƒe ɖe edzi o. Birth Height si le anyi wu ɖeɖe ate ŋu na gaɖoɖowo nyateƒe be wòakpɔe abe womele o ene.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Dzra akɔnt la, eye nàɖo sync kpli e

### Trɔ gadzraɖoɖi nya tso gakotoku bubu me

Ne gadzraɖoɖi nya la tso gakotoku si dze ZIP 316 yome — kple ZODL (tsã ŋkɔe nye Zashi), Zingo, alo zcashd — ƒo **Advanced Options** dɔ dzi, eye na **Use Internal Change** dɔ wɔ hafi nàɖo.

ZIP 316 zãa gaɖoƒe ƒe dzesi bubu si le eme/change. Ne wòtrɔ akɔnt siawo be **Use Internal Change** mele dɔ me o la, ate ŋu ana change outputs adzi abe yewo bu ene, togbɔ be ga la le afima.

Field eve bubu le **Advanced Options** te:

- **Extra Passphrase (optional)**, ne gakotoku si wòtsɔ zãna gadzraɖoɖi nya bubu
- **Account Index**, ne gakotoku si tsã me akɔnt geɖe le gadzraɖoɖi nya ɖeka ŋu. Ga la ate ŋu aɖi le index bubu me

> **Field eve siawo ɖe fia ne gadzraɖoɖi nya si nyo le Key field me ko.** Ne field la meɖe nu aɖeke o, alo ne safui si meɣaɣla o alo nukpɔsafui le eme, Zkool ɖea **Use Internal Change** kple **H/W Ledger** ko fia. Lɛ gadzraɖoɖi nya la gbã, ekema nàɖe Advanced Options.

### 2) Ɖe Ga tso Gakotoku si zãa Nuwo ƒe ʋuʋuɖi ko me ɖa

Ne gakotoku tsã alo akɔnt la zã **ZEC nuwo ƒe ʋuʋuɖi ko**, trɔ akɔnt la gbã, di gaɖoƒe ƒe dzesi siwo wozã xoxo, ekema nàɖe ga la ayi gaɖoƒe ɣaɣla si wòkpɔ. Mègabu be gakotoku ƒe ŋkɔ si tso tsã me zãa nuwo ƒe ʋuʋuɖi ko ɣe sia ɣi o; dɔwɔnu aɖewo ɖe kpekpeɖeŋu ɣaɣla le woƒe version yeye me.

1. Trɔ akɔnt la kple mɔ siwo le etsɔ
2. Ɗe akɔnt la, eye nàyi **Receive Funds** page la
3. Zi ʋuʋuʋu ɣaɣla si le top bar me (**Find other transparent addresses**). Gakotoku siwo trɔa gaɖoƒe ƒe dzesi, abe Ledger kple Exodus ene, ɖea gaɖoƒe ƒe dzesi geɖe siwo nuwo ƒe ʋuʋuɖi tso gadzraɖoɖi nya ɖeka me, eye esia dia gaɖoƒe siwo ga le wo me
4. **Trɔ akɔnt la eye ɖo sync kplii emegbe.** Gaɖoƒe yeyewo si woɖe ɖa la xɔa woƒe gaʋuʋuwo le scan si gbɔna me ko, eya ta ne mèwɔe o la, wòakpɔe abe sweep la meɖe nu aɖeke o ene
5. Yi **Send** page la. Le gaʋuʋu la gbɔ la, icon dzesi ƒe dɔwɔnu etɔ̃ le. Womeŋlɔ ŋkɔwo ɖe wo ŋu o, eya ta ɖo asikɔkɔ alo zi ɖe wo ŋu ɖo wòanya woƒe ŋkɔ:
   - **Shield One** (shield si woɖo ɖe ŋu) trɔa ga tso gaɖoƒe ɖeka me ɖeɖe
   - **Shield All** (shield si yɔ blibo) trɔa ga blibo tso gaɖoƒe siwo katã me le ɖeka
   - **Unshield All** (lock si ʋu) trɔa eƒe mɔ la, eyi gaɖoƒe si nuwo ƒe ʋuʋuɖi le

> **Shield One nye tiatia si ɣaɣla wu.** Ne wòtrɔ ga tso gaɖoƒe geɖe me le gaɖoɖo ɖeka me la, ame sia ame ate ŋu akpɔ be ame ɖeka koe wòle wo katã si. Zkool ŋlɔ nu sia ŋuti nya ɖe edzi hã hafi wòawɔ Shield All.

6. Kpɔ gaɖoɖo la, eye nàɖo

Unshield All dze dɔ ne wòɖe ga ayi gatrɔƒe si xɔa gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi le ko. Button siwo tsɔna aɖe ga ɣaɣla ɖe fia ne akɔnt la le gaɖoƒe si ɣaɣla, eye Unshield All ɖe fia ne gaɖoƒe si nuwo ƒe ʋuʋuɖi le.

## Zecwallet Lite kple legacy gakotoku ƒe ŋuɖoɖo kple Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) meɖe dɔwɔwɔ me fifia o, eye woɖo repository la ɖe archive me. Eƒe gadzraɖoɖi nya ƒe dɔwɔwɔ totrɔ tso mɔ si gakotoku yeyewo zãna me, eya ta gadzraɖoɖi nya ma wòtsɔ ɖo gakotoku yeye me la ate ŋu amegblẽ ga si le Zecwallet Lite ƒe gaɖoƒe bubuwo me. [Argos](https://argos.sovright.com), tso Sovright, nye desktop ƒe recovery workspace si wotsɔ wɔ na esia kple legacy ŋuɖoɖo bubuwo.

Argos xɔa Zecwallet Lite gadzraɖoɖi nya kple gakotoku ƒe faɛlwo, zcashd `wallet.dat`, kple Sapling extended gazazãsafuiwo si wòle ɖeka ene, eye wòɖea gaɖoƒe ƒe dzesi si nuwo ƒe ʋuʋuɖi le, Sapling kple Orchard ga tso wo me. Tso 2.0.0 va yi la, meɖea scan alo gazazã Sprout o: ne gakotoku ƒe faɛl la le Sprout ŋɔŋlɔwo si la, Argos ɖea woaɖe dzesi, ɖea NU7 ƒe se ɖe go, eye wòɖea safui bubu siwo wotsɔ dzɔ ɖe ŋu. Argos nye ŋuɖoɖo ƒe dɔwɔnu, menye gakotoku si nàzãna gbe sia gbe o: kpɔ nu si tso gɔmedzedze me le teƒe si dze, wɔ scan, ekema nàɖe ga ayi gakotoku si wòkpɔ, si wòɖo dɔwɔwɔ me.

Least Authority [audited](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) dɔwɔnu la. Ŋuɖoɖo la ko mehia ga o. Nàna gaɖoɖo si wòdi la na Sovright ate ŋu aɖe fia le sweep la me.

> **Mègana gadzraɖoɖi nya ɖo website aɖe me gbeɖe o.** Argos ƒe site nye download kple [user guide](https://argos.sovright.com/guide.html) ko. Safuiwo le desktop app si woɖo eƒe asidede agbalẽ te me. Wole BIP-39 checksum kpɔɖeŋu wɔwɔ le wò kɔmpiuta dzi. Gadzoɖoɖi nya ƒe field la kɔna ne scan dze egɔme. Ame sia ame si ɖo nya na wò be nàɖo gadzoɖoɖi nya la "atsɔ akpe ɖe ŋuwò be nàɖe wò ga" la nye amedzro.

### Hafi nàʋu Argos

1. Ɖe desktop app la tso [official Argos site](https://argos.sovright.com) alo [GitHub releases page](https://github.com/sovright/argos/releases). Kpɔ checksum alo asidede agbalẽ te ne wowɔ ɖe fia.
2. Zã **Argos 2.0.0 alo esi wòɖo ŋgɔ**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) trɔa gbegbɔgblɔ ɖi ƒe ɖoɖo na NU7, kple gaɖoɖo ƒe branch si woatia, expiry kple ɣaɣla dɔwɔwɔ ƒe se, eye wòtɔa sweep gãwo me ɖe akpa geɖe me. Zãlawo siwo zã 1.6.1 alo si do ŋgɔ la, woakɔ version yeyee hafi woawɔ sweep yeye aɖe. Ne recovery ɖeɖe dzudzɔ le build tsã me la, dzra gakotoku ƒe faɛl gbãtɔ kple recovery ƒe nyatakaka tsã la ɖo: version yeyee mewɔa transaction siwo woɖo asidede agbalẽ te do ŋgɔ la na woava nyo o. Kpɔ transaction si wodzra ɖo la ƒe nɔnɔme, ekema wɔ scan yeye, kpɔ mɔ ɖeɖe la hafi nàɖe ga ake.
3. Wɔ dɔ le kɔmpiuta si ŋu wòɖo dzi dzi. Zã full-disk encryption ne wòate ŋu. Mègatsɔ screen share wɔ ne gadzraɖoɖi nya, passphrase alo gazazãsafui le fia.
4. Dzra Unified Address si dze le gakotoku yeye si wòkpɔ la me, abe [ZODL](https://zodl.com/) ene. Ka ɖe gaɖoƒe la ŋu le gakotoku la me hafi nàlɛe ɖo Argos me.

### Gadzoɖoɖi nya ƒe ŋuɖoɖo

1. Ɖe Argos eye tia **I have my 24-word seed phrase**. Gadzoɖoɖi nya ƒe ŋuɖoɖo mehia gakotoku ƒe faɛl o.
2. Lɛ gadzoɖoɖi nya la, eye zi **Validate seed**. Ne wòɖe fia be gadzoɖoɖi nya la nyo la, yi edzi.
3. Ŋlɔ [**birthday block height**](../using-zcash/wallet-birthday-height), alo ɣeyiɣi si wòbu be wokpɔ gakotoku la le esi. Height si do ŋgɔ la le ɣeyiɣi bubu me gake dzɔ wu nàdo ŋgɔ akpa.
4. Le server ƒe controlwo te la, zã server si le fifia ƒe preset, alo ŋlɔ lightwalletd URLwo. Wotsɔ comma ɖe wo dome la, woatsɔ esiawo adɔ ɖe woƒe ƒoƒo me. Kɔpi siwo wòate ŋu azã:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Lɛ destination Unified Address la.
6. Zi **start scan**. Esia ate ŋu aɖu minutes alo ŋkekewo, le birthday height la ŋu. Àte ŋu atsɔ dɔ la ade eme, eye nàʋu workspace ma ake; scan la adze egɔme le teƒe si wòte.
7. Ne scan la wu la, kpɔ gaʋuʋuwo, adzɔ ƒe ƒoƒo, kple destination, ekema zi **sweep**.

Ne wòɖo sweep la ɖe internet dzi la, meɖea mɔ nàtrɔe o. Dzra gakotoku ƒe faɛl gbãtɔ ɖo vaseɖe gaƒuƒoƒo siwo wɔ wɔ la katã sweep, eye gakotoku si nàɖo ga ɖo fia ga si wòbu be wòanye. Ne ŋuɖoɖo la wu la, dzudzɔ safui tsãwo zãzã le dɔwɔwɔ yeye me.

### Gakotoku ƒe faɛlwo kple safui siwo wòle ɖeka ene

Le welcome screen la, **I have a wallet file** kɔa Zecwallet Lite faɛl, zcashd `wallet.dat`, alo Sapling extended gazazãsafui si wòle ɖeka ene. Womate ŋu aɖe ga tso Sprout gazazãsafuiwo me sweep fifia o (kpɔ [Sprout nya](#sprout-notes)).

Argos xɔa gakotoku ƒe faɛlwo ne meɖe wo ŋu nu aɖeke o. Ne wode gakotoku la ɣaɣla la, lɛ passphrase la ne woabia; wozãa le memory me, eye womŋlɔa ɖe disk dzi o. Kpɔ gaɖoƒe ƒe dzesi si nuwo ƒe ʋuʋuɖi le, Sapling, kple Sprout ƒe safui xexlẽme hafi nàwɔ scan.

Woxɔa nukpɔsafuiwo na sweep o elabena woate ŋu aɖe gazazã ŋusẽ o.

### Sprout didienu

Argos 1.x ate ŋu awɔ scan atsɔ adi Sprout didienuwo, eye woaɖe wo ayi Sapling me. NU7 etsia version 4 gaɖoɖowo, format ɖeka koe si ate ŋu aɖe Sprout ga, eya ta [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ɖe Sprout scan kple gazazã ɖa. Gakotoku ƒe import gake ɖea Sprout ŋɔŋlɔwo ɖe dzesi, eye wòɖea se la ɖe go le esi wòɖea safui siwo wotsɔ dzɔ ɖe ŋu.

Ne wòle Sprout ga si, dzra `wallet.dat`, Sprout gazazãsafui, kple checkpoint si ate ŋu aɖe gazazã si Argos tsã ŋlɔ ɖo la katã ɖo. ZIP 2003 meɖea Sprout ga ƒuƒu o, eye wòna mɔ le recovery ƒe mɔ aɖe si le ŋgɔ, togbɔ be womeɖo woɖoɖo aɖeke ŋu o.

## Ga si vɔ̃ eye esiwo woɖe ɖa kple Ironwood gaƒuƒoƒo

Tso esime Ironwood (NU6.3) dzudzɔ la dze dɔ wɔ ge 28 July 2026 la, Orchard gaƒuƒoƒo la nye gaxɔɖeɖe ko. Ga yeye aɖeke mate ŋu ge ɖe eme o, eye ga si le eme xoxo la doa go to gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe me va ɖo Ironwood.

Ne ga si wòɖe ɖa la le Orchard me la, tsɔe yi Ironwood to **gakotoku si wòle zãm fifia ƒe dɔwɔnu si woɖo ɖe eme la** dzi. Orchard nye goɖoɖe ko le NU6.3 megbe.

Zkool 6.37.0 nye esi le November 12, 2026, eye wòate ŋu azã Ironwood. Zã 6.35.0 alo esi keke wu: version siwo do ŋgɔ menya NU7 ƒe Mainnet ƒe dɔwɔwɔ ƒe dzesi (gaɖoɖowo ƒuƒoƒe 3,543,405) o, eya ta wòawɔ gaɖoɖowo le ŋgɔgbe-NU7 sewo nu ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Eƒe migration ɖoɖo wɔna ɣaɣla ŋu, gake menye be wòagblɔ be ZIP 318 ƒe kpeɖeŋu wòɖo dzi o. Gakotoku bubu siwo le dɔ wɔm fifia ate ŋu azã ZIP 318 ƒe dzesi ɖeɖe ƒe migration. Dzɔ ɖe migration screen si le gakotoku si wòɖo la me kple release notes siwo le egbe la ŋu, eye mètsɔ gaƒe nɔnɔme alo ɣeyiɣi si wòwɔ ɖe wò ŋutɔ dzi o.

Sɔsɔ kple mɔ̃ɖoɖo si wotsɔe ɖoɖo ɣeɣiɣi ate ŋu azã gaɖoɖowo geɖe, eya ta adzɔ blibo la ate ŋu axɔ wu gaɖoɖo ɖeka.

> **Woɖea gaɖoɖo ƒe nudzraɖoɖo to gaɖoɖowo kple dɔwɔnu si wòle zãm fifia la me.** Ne ga yi gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe, ga si woɖo kple gaɖoɖowo ƒe ƒuƒoƒe ƒe xexlẽdzikpɔɖeƒe la kpɔa ɖe asi ɖe ɖoɖonu dzi, gake amesi dzea gaɖoɖo la kple amesi xɔa ga la nɔa ɣaɣla me. Zã gakotoku ƒe ga-tsɔtsɔ-mɔ si wodo ɖe eme la si wòle ɣaɣla me, alo wotsɔe ɖoɖo ɣeɣiɣi, ne ɣaɣla nyo na wò, eye zã Tor alo ɣaɣla ƒe mɔ bubu si wòka ɖe dzi la le nu si wòle be wòawɔ me. Ɖoɖonu ƒe ɣaɣla ate ŋu aɣla wò IP kple wò ƒe kadodo; meɣla ga si wòtsɔ to gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la me o.

## Ga Si Woɖe ɖa Ɖe Eme Kple ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) nye Zingo Labs sɔsɔ kple mɔ̃ɖoɖo dɔwɔƒe si wowɔna azɔ, eye wòle ŋku ɖe Zecwallet Lite gakotoku ƒe faɛlwo kple gakotoku ƒe fɔmatriatrɔ ŋu. Eƒe README la ɖoɖoa azɔ ga-si-woɖe-ɖa-dzroɖoƒe la yi **Zingolib** export mɔ, esime ZeWIF ƒe dɔwɔwɔ blibo la le edzi wɔm.

Bu eŋu be eya nye dɔwɔnu si dzroɖoɖo le dzi, eye wòzãe le nyatakaka vɔ̃ɖi alo tɔxɛwo me, eye menye dɔwɔnu si wozãna zi geɖe o. Le Zecwallet Lite gadzraɖoɖi nyawo, gakotoku ƒe faɛlwo, zcashd `wallet.dat`, kple gazazãsafui siwo wozãna abe dɔwɔnu ɖeka si le wò ŋutɔ si me la, te ŋu de Argos ŋgɔ. Kpɔ nyatakaka si woɖe ɖa to ZExCavator dzi la le gakotoku si wode dzesi le edzi la me hafi nàka ɖe edzi.

## Sɔsɔ kple mɔ̃ɖoɖo Ƒe Dɔwɔwɔ Ne Gadzraɖoɖi Nya La Meli Na Wò O

Ne gadzraɖoɖi nya alo safui la bu la, wò ŋutɔ mekpɔa ŋgɔgbe ƒe nudzraɖoɖo mɔ aɖeke o. Ame aɖewo siwo le nɔnɔme sia me zãa gakpekpe siwo dɔwɔna le amewo ƒe gakotoku ƒe gbegblẽ, dɔwɔnu ɖiɖi, alo disk siwo womeate ŋu xle o ta.

Mɔ sia medze kple gadzraɖoɖi nya si le asiwò la ɖoɖoɖe o. Mègana gadzraɖoɖi nya si le dɔwɔwɔ me na ame aɖeke si gblɔ be ye "aɖe"e na wò o. Fɔlẽnɔnɔ ƒe mɔ sia nyoɖe geɖe.

[Unciphered](https://unciphered.com) nye dɔwɔƒe ɖeka si wɔa dɔ sia le wo ŋutɔ ƒe dɔwɔƒe, eye woŋlɔ nu tso wo ŋu le ŋdiŋdiƒewo abe Wired ene. Woyɛ dɔwɔƒe si wɔa gaɣaɣla ƒe dɔwɔwɔ kple ɖɔɖɔ wɔ geɖe, menye dɔwɔnu si dze Zcash ko ŋu o, eye woxɔa ga ɖe dɔa ta. ZecHub meɖoa dɔwɔƒe aɖeke si dɔa gaɣaɣla ƒe dɔwɔwɔ ŋu dzi o. Ne èyi mɔ sia dzi la, ɖo dzesi domain si wòɖo to wo ŋutɔ dzi, eye bu amesi dɔa wò message zi gbãtɔ la abe fɔlẽnɔla ene.

Ne gadzraɖoɖi nya alo gazazãsafui si le dɔwɔwɔ me la le asiwò, dze ŋgɔ kple wò ŋutɔ ƒe dɔwɔƒe me sɔsɔ kple mɔ̃ɖoɖo abe Zkool alo Argos ene le wò ŋutɔ ƒe mɔ̃ dzi.

## YWallet mewɔa dɔ o fifia

YWallet nye sɔsɔ kple mɔ̃ɖoɖo dɔwɔnu si wowɔna ɖoɖo na akpa sia zi geɖe, eye kplɔ̃ŋlɔ siwo xoxo la hã fɔa ɖe edzi.

Eƒe mɔ̃ ƒe ɖoɖoŋlɔla la gblɔ fifia be YWallet megana alɔ Zcash tso Ironwood dzɔla megbe o, eye wòkplɔa Zcash zãlawo yi **Zkool**, si nye dɔwɔwɔ kplɔla yeye si woɖo ɖe mɔ dzi. Dzra YWallet gadzraɖoɖi nya/safui ƒe nyatakaka xoxo, gake mèdze Zcash ƒe sɔsɔ kple mɔ̃ɖoɖo yeye me le YWallet o.

Ne Zcash sɔsɔ kple mɔ̃ɖoɖo ƒe nyatakaka si tso YWallet le asiwò la, ɖo eƒe nudzraɖoɖo ɖe Zkool me to gadzraɖoɖi nya/safui ƒe mɔ si wotsɔe zãna si le etsɔme la dzi.

## Akpa siwo kplɔ̃e

- [Gakotoku](/using-zcash/wallets) - gakotoku siwo wòle dɔ wɔm kple wo ƒe Ironwood sɔsɔ kple mɔ̃ ƒe le mɔ dzi nɔnɔ, kple Argos hã
- [Ironwood](/zcash-tech/ironwood) - nu si dzudzɔ la trɔ kple nu si ta ga la dzrɔna
- [Nya Kpui](/using-zcash/memos) - ale si nya kpuiwo ɣaɣlaŋlɔŋlɔ wɔna
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys) - nu si nàte ŋu akpɔ ko, eye mate ŋu asɔ ga o
- [Lightwallet Ɣaɣla Dzesi Ŋɔŋlɔwo](/zcash-tech/lightwallet-nodes) - public lightwalletd endpoint siwo Argos ate ŋu azã
- [Argos kɔkɔe ƒe zãla kplɔɖeɖe](https://argos.sovright.com/guide.html) - mɔɖeɖe si kplɔa zãla le mɔ dzi tso Sovright
- [Naomi Brockwell tso sɔsɔ kple mɔ̃dɔwɔnuwo ŋu](https://x.com/naomibrockwell/status/2079146521405333526) - Argos mɔɖeɖe kple nya kpui tso dɔwɔƒe siwo wɔa sɔsɔ kple mɔ̃dɔwɔwo ŋu
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - kpɔ ZEC gaɖoɖo le THORChain ɖɔli ɖɔli alo NEAR Omni ga ƒe lẽ dzi (free, keyless, read-only)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - NEAR Omni ga ƒe lẽ ƒe gaŋuɖoɖo mɔwo na ZEC gaɖoɖe si womeɖo ga ɖe eme kpɔ o (free, keyless, read-only)
