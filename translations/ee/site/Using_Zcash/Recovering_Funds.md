# Zcash Ƒe gakotoku gaƒuƒoƒo ƒe ŋuɖoɖo

> **NU7 wɔ dɔ le Mainnet dzi le November 6, 2026 (UTC), le gaɖoɖowo ƒuƒoƒe 3,543,405 dzi.** Esi wɔ dɔ la meɖe mɔ na version 4 gaɖoɖowo ([ZIP 2003](https://zips.z.cash/zip-2003) o), eye woate ŋu azã Sprout ƒe ga ko le version 4 gaɖoɖowo me, ta la, mɔ si le legacy Sprout gaƒuƒoƒo me la megawɔa dɔ azɔ o.
>
> **Sprout ƒe ga la le ɣeyiɣi sia me mewɔa dɔ o.** Dɔwɔnu siwo li la mate ŋu aɖe Sprout ƒe ga yi Sapling, gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me alo teƒe bubu aɖeke o. ZIP 2003 meɖea Sprout ƒe ga gɔ̃ hã o, eye ewɔ mɔ na mɔnu yeye aɖe si woate ŋu azã le etsɔ me be woaxɔe. Ke azɔ la, womeɖo mɔnu aɖeke ɖi o. Ne wòle Sprout ƒe safuiwo si, dzrae ɖo ɖe dedie.

Mɔnu si wòate ŋu azã atsɔ axɔ ga la le nu siwo wòle si kple teƒe si ga la le me. Gadzraɖoɖi nya, gazazãsafuiwo, nukpɔsafuiwo kple gakotoku ƒe faɛlwo mewɔa dɔ ɖe wo nɔewo te o. Gadzraɖoɖi nya ate ŋu adze gakotoku ƒe safuiwo si na gakotoku geɖe, gake mewɔa legacy safui alo gakotoku ƒe faɛl ɖe sia ɖe teƒe o. Nukpɔsafui ate ŋu afia ɣaɣla dɔwɔwɔwo, gake mate ŋu aɖe mɔ be woazã ga o.

## Dedienu kple dutoɖo

Ehia vevie be wɔnɔlaewo se ŋusẽ siwo le safui veviwo ŋu dɔ wɔwɔ me, eye woadzra safui siawo ɖo ɖe dedie le ame siwo meɖe mɔ na o ƒe asi me. Ga siwo le gakotoku me ƒe dedienu le wɔnɔla la ƒe dutoɖo si wòɖo be yeadzra eƒe safui veviwo ɖo. Ɖe ga la be woaxɔ la, ele be wòanɔ gazazã mɔɖeɖe si dze la si, eye mɔnu si woate ŋu azã fifia na gaƒuƒoƒo si me ga la le la nàkpɔ. Dzra ŋuɖoɖo ƒe nyawo ɣa ɖe dedie, eye meɖo gadzraɖoɖi nya, gazazãsafui alo gakotoku ƒe faɛlwo ɖe ame aɖeke si mewɔa dzi ɖe eme o ƒe asi me gbeɖegbeɖe o.

## Dze egɔme kple nu siwo le wò asi

> **Hafi nàdze egɔme:** ɖe **nu kae nèdi be yewoaxɔ kple ŋuɖoɖo ƒe nu kae le wò asi** la dzi kpɔ gbã. Gakotoku yeye aɖe ƒe gadzraɖoɖi nya alo gazazãsafui si meɖe Sprout o la, eŋuɖoɖo tsɔtsɔ kple gɔmeɖeɖe si wɔna ɖe eŋu ko hiã. Nu xoxo — abe Zecwallet Lite gadzraɖoɖi nya, legacy `wallet.dat` alo Sapling alo Sprout gazazãsafui si le eɖokui si ene — ate ŋu ahiã ŋuɖoɖo mɔnu si wotsɔ ɖo.
>
> Ne èbu be ga la le **Sprout** me la, kpɔe ɖa be gazazã mɔɖeɖe le wò si hafi nàtsɔ ɣeyiɣi aɖe na ŋuɖoɖo. `zc...` gaɖoƒe ƒe dzesi alo nukpɔnuwo ko mesɔ be woatsɔ ga la awɔ dɔ o.
>
> **YWallet meɖea mɔ na Zcash o azɔ tso Ironwood megbe.** Zã **Zkool** na gɔmeɖeɖe siwo meɖo Sprout o, siwo tsɔ gadzraɖoɖi nya kple safui siwo wotsɔ ɖo dɔ. Zã **Argos** na Zecwallet Lite ƒe ŋuɖoɖo, legacy gakotoku ƒe faɛlwo kple Sapling/Sprout gazazãsafui siwo le woɖokui si. Ne ele Sprout ŋu la, Argos nye mɔnu gbãtɔ si nàte ŋu akpɔ; nyatakakadzraɖoƒe si blibo la fia mɔnu si wozãna ɖe legacy sidecar me hã.
>
> Zã ɖoɖo si le afisia me ɖe **nu si le wò asi vavã** ŋu, ke menye ŋuɖoɖo dɔwɔnu si nèɖo ŋku dzi la o.

| Nu si le wò asi | Dze afisia |
| --- | --- |
| Gadzraɖoɖi nya alo gazazãsafui si meɖe **Sprout o** si tso gakotoku yeye alo si wodea asi le eme fifia, siwo dome xoxo YWallet Zcash nuwo hã le | [Zkool](#fund-recovery-with-zkool) |
| **Nukpɔsafui ko** | Zkool ate ŋu atsɔ nukpɔsafui siwo wotsɔ ɖo dɔ la akɔ ɖe eme na nuwo kpɔkpɔ ko, gake nukpɔsafui mate ŋu aɖe mɔ be woazã ga na ŋuɖoɖo o. Di gadzraɖoɖi nya alo gazazãsafui si wɔ ɖeka kple nukpɔsafui la. |
| Gadzraɖoɖi nya si le **Zecwallet Lite** ƒe nyawo 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite alo zcashd `wallet.dat`, alo Sapling / Sprout gazazãsafui si le eɖokui si | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Le September 18, 2026 dzi la, v1.3.0 nye si wòkpɔna fifia, eye wòanye si wòazã. Zã v1.2.0 alo siwo tsoe yina na `wallet.dat` kple Sprout ƒe ŋuɖoɖo. |
| Sprout ƒe nuwo siwo Argos mate ŋu awɔ dɔ ɖe wo ŋu o, alo ŋuɖoɖo si me nèdi be legacy akpaawo nanɔ wò ɖokui ƒe dzikpɔkpɔ te | Zã legacy sidecar mɔnu si le [nyatakakadzraɖoƒe si blibo](/research/zec-pool-migration/view) me. |
| Gadzraɖoɖi nya alo gazazãsafui si wɔa dɔ aɖeke mele asii o, ke eƒe dɔwɔnu si wotu, password si woŋlɔ be yebu, alo disk si ƒe dɔwɔwɔ gbegbe | [ŋuɖoɖo si ame siwo wotsɔ dzidzime nɔnɔa dɔe](#professional-recovery-when-you-do-not-have-the-seed). Meɖo gadzraɖoɖi nya alo gazazãsafui si wɔa dɔ aɖeke ɖe ame si he ɖe wò ŋu o ƒe asi me gbeɖegbeɖe. |

## Legacy ɣaɣla ga: Sprout, Sapling kple Orchard

ZEC ɣaɣla siwo xoxo la ate ŋu ahiã be woatrɔ wo le ŋuɖoɖo ƒe akpa me. Mɔnu la le ɣaɣla gaƒuƒoƒo si si ga la le fifia ŋu.

### Mɔnu kae na gaƒuƒoƒo kae

| Wò ga la le | Trɔtrɔ mɔnu | Nu si nàwɔ |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Ne `wallet.dat` alo Sprout gazazãsafui si le eɖokui si le asiwò la, te kpɔ Argos ƒe ŋuɖoɖo mɔnu si wòkpɔna fifia la gbã. Ne Argos mesɔ o la, zã legacy sidecar mɔnu si le nyatakakadzraɖoƒe si blibo la me. Ele be Sprout nayi Sapling me gbã, eye emegbe nàtsɔe ayi Ironwood. Tso esime NU7 wɔ dɔ (gaɖoɖowo ƒuƒoƒe 3,543,405) la, womate ŋu aɖe Sprout ga le Mainnet o; kpɔ nya si le etsɔ la. |
| **Sapling** | **Sapling → Ironwood** | Sprout ƒe ŋuɖoɖo teƒe aɖeke mehiã o. Zã gakotoku si wòkpɔna fifia si ate ŋu axɔ alo azã wò Sapling akɔnt le eŋu eye atu Ironwood gaɖoɖowo. Ironwood dɔwɔwɔ ko mefia be legacy-Sapling ŋuɖoɖo le eme o. |
| **Orchard** | **Orchard → Ironwood** | Orchard mɔ si woate ŋu adze le eme ko. Zã gakotoku yeye si wɔ ɖeka ƒe Orchard-tso-Ironwood trɔtrɔ mɔnu si wotsɔ ɖo eme. Kpɔ [Ga si woxɔ kple gaƒuƒoƒo Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Biabia atɔ̃ ƒe ɖoɖo

1. **Sproute?** Gadzraɖoɖi nya ko fia be nàzã Sapling/Orchard ƒe ɣeyiɣi me ŋuɖoɖo mɔnu, ke menye Sprout o. `zc...` gaɖoƒe ƒe dzesi, alo gakotoku si wogɔmeɖe megbe si ɖe Sprout ga ƒe dzidzimefia la, fia Sprout.
2. **Nu ka ŋuɖoɖo ƒe nuwo nèle asiwò?** Di `wallet.dat`, kɔmpiuta xoxo la alo datadir, `z_exportwallet` ƒe backup, alo Sprout gazazãsafui si woda ɖe go. `zc...` gaɖoƒe ƒe dzesi ko mesɔ o.
3. **Argos alo legacy sidecar?** Ne `wallet.dat` alo Sprout gazazãsafui si le eɖokui si le asiwò, eye nèdi vevie be yewoatsɔ ga la adze go ko la, te kpɔ [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) gbã. Zã legacy sidecar mɔnu si le nyatakakadzraɖoƒe si blibo la me ne Argos mate ŋu awɔ dɔ ɖe nuwo ŋu o, alo ne nèdi be ŋuɖoɖo dɔwɔnuwo katã nanɔ wò ɖokui ƒe dzikpɔkpɔ te.
4. **zcashd datadir si mesĩna, eye womeɖe gaɖoɖowo ƒuƒoƒe aɖeke le eme o la le wò si xoxo?** Esia vevie na legacy sidecar mɔnu ko. Tsɔ ɣaɣla dzesi ŋɔŋlɔ la ƒe nyatakakawo kopi ne èwu dɔ la nyuie ko; nenema mele eme o la, nyatakakadzraɖoƒe la fia mɔnu si woatsɔ asi akɔ ɖe snapshot alo ade egɔme tso gɔmedzedze.
5. **Afika ga la yi ɖo?** **Ironwood.** Sprout zɔa ɖe Sapling me gbã, elabena gaɖoɖo ɖeka si wòazɔ tso Sprout yi Ironwood me le o. Meɖe asi le Sapling me o.

### ZEC Gaƒuƒoƒo Trɔtrɔ ƒe Nyatakakadzraɖoƒe Blibo

Na trɔtrɔ ƒe nyatakakadzraɖoƒe si blibo, si me ŋuɖoɖo mɔnuwo, dɔwɔwɔ ƒe sededziwo, adzɔwo, hardware ƒe seselelãme, ɣaɣla ƒe nunya, nu gbegbe ƒe ŋuɖoɖo kple mɔxexe ƒe nyaŋuŋlɔwo le la, xle nyatakakadzraɖoƒe blibo la.

**Version 1.1 · Wotrɔe le September 18, 2026**

[Xle ZEC Gaƒuƒoƒo Trɔtrɔ ƒe Nyatakakadzraɖoƒe Blibo le ZecHub](/research/zec-pool-migration/view)

## Ga ƒe ŋuɖoɖo kple Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) nye Zcash si woɖoa asi le eme fifia, si wògbɔna le YWallet me, eye mɔ̃ ƒe ɖoɖoŋlɔla ma kee wòwɔ. Eʋu gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me kple ɣaɣla ƒe ŋuɖoɖo mɔnu yeye, siwo dome legacy Sapling safuiwo hã le, gake **Sprout meka ɖe eme o**.

Nɔnɔme eve le afisia me:

1. **Atsɔ akɔnt aɖo** tso gadzraɖoɖi nya, gakpɔsafui, alo nukpɔsafui me
2. **Atsɔ ga dze go** tso gakotoku si zã gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me ko me

### 1) Atsɔ akɔnt aɖo

1. Ɗe Zkool tso [lɔ̃lɔ̃ yeyewo ƒe axa](https://github.com/hhanh00/zkool2/releases) eye ʋu ɖe.
2. Le **Account Manager** dzi (axa gbãtɔ la), nàka **+** button la dzi be nàyi **New Account** axa la dzi.
3. Ŋlɔ **Account Name** be woanya akɔnt sia.
4. Ɖo **Restore Account?** dɔ. Esia fia safui kple birth height ƒe akpaawo.
5. Ta wò safui ɖe **Key (Seed Phrase, Private Key, alo Viewing Key)** me. Zkool xɔa gadzraɖoɖi nya, Sapling ɣaɣla safuiwo, transparent extended safuiwo, kple nukpɔsafui siwo wotsɔ ɖo dɔ. Nukpɔsafui nye nu si wòakpɔna ko, eye mate ŋu aɖe mɔ be woazã ga o.
6. Ŋlɔ **Birth Height** na akɔnt xoxo. Zkool mescanna gaɖoɖowo ƒuƒoƒe siwo le gaƒuƒoƒe ƒe dzidze sia gbã o, eya ta ne ènyanya o la, tia height si wòle xoxo wu gakotoku la ƒe dɔwɔwɔ gbãtɔ. Ne birth height la de eme kple ɣeyiɣi si va yi, ate ŋu ana gaɖoɖowo vavã nanɔ abe womeli ene.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Dzra akɔnt la, eye emegbe nàtsɔe asĩ.

### Atsɔ gadzraɖoɖi nya tso gakotoku bubu me aɖo

Ne gadzraɖoɖi nya la tso gakotoku si dzea ZIP 316 ƒe ɖoɖo yome, siwo dome ZODL (woyɔe xoxo be Zashi), Zingo, alo zcashd hã le la, ɖo **Advanced Options** dɔ, eye nàɖe **Use Internal Change** dɔ hafi nàɖo save.

ZIP 316 zãa internal/change gaɖoƒe ƒe dzesi bubu. Ne ètsɔ akɔnt siawo aɖo gbɔgbɔ, eye **Use Internal Change** mele dɔwɔwɔ o la, ate ŋu ana change outputs nanɔ abe womeli ene, gake ga la galeli.

Akpa eve bubu le **Advanced Options** te:

- **Extra Passphrase (optional)**, ne gakotoku xoxoa zã one ko
- **Account Index**, ne gakotoku xoxoa akɔnt geɖe le gadzraɖoɖi nya ɖeka dzi. Ga la ate ŋu anɔ index bubu aɖe me

> **Wòakpɔ esiawo eve ko ne gadzraɖoɖi nya si le Key akpa la me nyuie.** Ne akpa la mewo le eme o, alo gakpɔsafui alo nukpɔsafui le eme, Zkool fia **Use Internal Change** kple **H/W Ledger** ko. Ta gadzraɖoɖi nya la gbã, eye emegbe ʋu Advanced Options.

### 2) Atsɔ ga tso gakotoku si zã gaɖoƒe ƒe dzesiwo ko me dze go

Ne gakotoku alo akɔnt xoxoa zã **transparent ZEC ko**, gɔmeɖe akɔnt la gbã, di gaɖoƒe ƒe dzesi transparent siwo wozã la katã, eye emegbe tsɔ ga la yi ɣaɣla teƒe yeye si le wò dzikpɔkpɔ te. Mebu be gakotoku ƒe ŋkɔ xoxo aɖe zã gaɖoƒe ƒe dzesi transparent ko le ɣeyiɣi katã me o; nuwɔwɔ aɖewo tsɔ ɣaɣla dɔwɔwɔ hã kpe ɖe eme le version siwo va emegbe me.

1. Gɔmeɖe akɔnt la kple mɔnu siwo le etsɔ la
2. ʋu akɔnt la eye nàyi **Receive Funds** axa la dzi
3. Ka ahlãgɔsɔkpɔnu si le axa dzi la dzi (**Find other transparent addresses**). Gakotoku siwo trɔa gaɖoƒe ƒe dzesiwo, abe Ledger kple Exodus ene, wɔa gaɖoƒe ƒe dzesi transparent geɖe tso gadzraɖoɖi nya ɖeka me, eye dɔwɔnu sia kpɔa esiwo si ga le.
4. **Trɔ akɔnt la eye nàtsɔe asĩ emegbe.** Gaɖoƒe ƒe dzesi siwo xɔ womeɖo ŋku wo ŋu la, wòakpɔ wo ƒe ga ko le scan si gbɔna me; nenye be nàtsɔe asĩ o la, afia abe sweep la mekpɔ nu aɖeke o ene.
5. Yi **Send** axa la dzi. Le ga ƒe dzidzimefia la gbɔ la, icon button atɔ̃ le. Womŋlɔ ŋkɔ aɖeke ɖe wo ŋu o, eya ta nàtsɔ asi ɖe wo ŋu alo nàde asi ɖe wo dzi be nàkpɔ wo ƒe ŋkɔ:
   - **Shield One** (ɣaɣla dzesi si wotsɔ gɔmeɖeɖe ɖo) trɔa ga tso gaɖoƒe ƒe dzesi transparent ɖeka si ɖeka
   - **Shield All** (ɣaɣla dzesi si yɔ) trɔa nuwo katã tso gaɖoƒe ƒe dzesi transparent ɖe sia ɖe me ɣekaɣi
   - **Unshield All** (gaɖe padlock) zɔa mɔ bubu dzi, yi gaɖoƒe transparent me

> **Shield One nye mɔnu si ɣaɣla wu.** Ne èɣa gaɖoƒe ƒe dzesi geɖe le gaɖoɖo ɖeka me la, wògblɔ le dutoɖo me be ame ɖeka siwo le wòawo. Zkool ŋutɔ hã ɖo kɔkɔe ɖe esia ŋu hafi wòawɔ Shield All.

6. Kpɔ gaɖoɖo la, eye nàɖoe ɖe mɔ

Unshield All wɔa dɔ ne èɖea ga yi gatrɔƒe si xɔa gaɖoƒe ƒe dzesi transparent ko. Wòakpɔ shielding buttonwo ko ne akɔnt la si gaɖoƒe ƒe dzesi ɣaɣla le, eye wòakpɔ Unshield All ko ne gaɖoƒe ƒe dzesi transparent le.

## Zecwallet Lite kple legacy gakotoku ƒe ŋuɖoɖo kple Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) mele dɔwɔwɔ te azɔ o, eye wowɔ eƒe repository ƒe archive. Eƒe gadzraɖoɖi nya si wòtsɔna dze safuiwo gɔme la to vovo tso ɖoɖo si gakotoku yeye zãna la ŋu; eya ta gadzraɖoɖi nya ma ɖe gakotoku yeye me la, ate ŋu amekpɔ ga si le Zecwallet Lite ƒe gaɖoƒe ƒe dzesi siwo dze eme bubu me. [Argos](https://argos.sovright.com), si tso Sovright, nye desktop ƒe ŋuɖoɖo teƒe si wowɔ na esia kple legacy ŋuɖoɖo nɔnɔme bubuwo.

Argos xɔa Zecwallet Lite gadzraɖoɖi nya kple gakotoku ƒe faɛlwo, zcashd `wallet.dat`, Sapling extended gazazãsafui si le eɖokui si, kple Sprout ƒe gazazã nuwo. Na Sprout, Zecwallet Lite gadzraɖoɖi nya ko mesɔ o, elabena wotsɔ safui mawo wɔ ɖeka. Argos nye ŋuɖoɖo dɔwɔnu, menye gakotoku si nàzã gbe sia gbe o: kpɔ nu xoxowo le wò ŋutɔ ƒe kɔmpiuta dzi, scan, eye emegbe tsɔ ga yi gakotoku si woɖoa asi le eme fifia, si le wò dzikpɔkpɔ te.

Least Authority [audit](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) dɔwɔnu la. Ŋuɖoɖo la ŋutɔ nye dɔwɔwɔ si womeɖea ga le eme o. Ga si nèdi be nàna Sovright la ate ŋu ade eme le sweep la wɔwɔ me.

> **Meŋlɔ gadzraɖoɖi nya ɖe website dzi gbeɖegbeɖe o.** Argos ƒe site nye nu si wotsɔna ɖe agbalẽ la kple [dɔwɔnu zã ƒe kplɔla](https://argos.sovright.com/guide.html) ko. Safuiwo le desktop app si woɖo asi te. Wodze ɖase le BIP-39 checksum la ŋu le wò ŋutɔ ƒe kɔmpiuta dzi. Gadzraɖoɖi nya ƒe akpa la meɖea eye scan la dze egɔme. Ame sia ame si ɖo wò nyawo ɖe ɖoɖo me eye yɔ wò be nàna ye gadzraɖoɖi nya la "be yewoakpe ɖe wò ŋu axɔ wò ga" la, le futu me.

### Hafi nàʋu Argos

1. Ɗe desktop app la tso [official Argos site](https://argos.sovright.com) alo [GitHub releases page](https://github.com/sovright/argos/releases). Ne woda checksum alo asidede agbalẽ te si wòkpɔna la, kpɔe ɖa.
2. Zã Argos release si wòkpɔna fifia. Le September 18, 2026 dzi la, **v1.3.0** nye si wòkpɔna fifia, eye wòanye si wòazã. Zã **v1.2.0 alo siwo tsoe yina na `wallet.dat` kple Sprout ŋuɖoɖo**. Build siwo xoxo wu 1.1.0 ate ŋu ascan gake wòatu sweep siwo do ŋgɔ na Ironwood, si gaƒuƒoƒo la dze le eme; trɔ release la eye nàte ake.
3. Zã kɔmpiuta si nèɖo ŋu. Ne ehiã la, zã disk ƒe ɣaɣlaŋlɔŋlɔ ƒe ɖoɖo blibo. Meɖe video ɖe ame bubu ŋu ne gadzraɖoɖi nya, passphrase alo gazazãsafui le afi si wòkpɔna.
4. Dzra Unified Address si nèdi be nàzã la ɖo tso gakotoku si woɖoa asi le eme fifia, si le wò dzikpɔkpɔ te, abe [ZODL](https://zodl.com/) ene. Kpɔ gaɖoƒe ƒe dzesi la le gakotoku ma me hafi nàta ɖe Argos me.

### Gadzraɖoɖi nya ƒe ŋuɖoɖo

1. ʋu Argos eye tia **I have my 24-word seed phrase**. Gadzraɖoɖi nya ŋuɖoɖo mehiã gakotoku ƒe faɛl o.
2. Ta nya la eye nàka **Validate seed** dzi. Ne wògblɔ be gadzraɖoɖi nya la nyuie la, yi edzi.
3. Ŋlɔ **birthday block height**, alo wòɖo ŋku ŋu kpɔŋu le ɣeyiɣi si wotu gakotoku la. Height si wòle xoxo wu la wònɔa dzome ke wòkpɔa dedie wu height si nèbu ko.
4. Le server ƒe dzikpɔnuwo te la, zã current-server preset, alo ŋlɔ lightwalletd URLs. URLs si wotsɔ koma ƒo nu ɖe wo dome la, wòatsɔ wo adaɖoɖo ɖe wo ŋu. Dɔwɔwɔ siwo le dutoɖo me la:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ta Unified Address si nàzã la.
6. Ka **start scan** dzi. Esia ate ŋu aɖo miniti alo ŋkeke geɖe, le birthday height la ŋu. Àte ŋu awu eye nàʋu workspace ma ke; scan la akɔ ɖe edzi.
7. Ne scan la wu la, kpɔ ga ƒe dzidzimefiawo, adzɔ ƒe ɖoɖo kple teƒe si ga la yina, eye emegbe nàka **sweep** dzi.

Gaɖoɖo sweep ƒe gɔmeɖeɖe ɖe dutoɖo la mewɔna nu si womeate ŋu atrɔ o. Dzra gakotoku xoxoa ƒe faɛl la ɖo vaseɖe gaƒuƒoƒo siwo wòhiã la katã tsɔ sweep va, eye gakotoku si nèɖo la ɖe ga si nèbui la fia. Ne ŋuɖoɖo la wu la, ɖe legacy safuiwo ɖe teƒe, eye meɖe wo ŋu akɔnt yeye o.

### Gakotoku ƒe faɛlwo kple safui siwo le woɖokui si

Le welcome screen la, **I have a wallet file** ɖo nu ŋu be Zecwallet Lite ƒe faɛl, zcashd `wallet.dat`, alo Sapling extended gazazãsafui si le eɖokui si. Sprout gazazãsafui ƒe ŋuɖoɖo si wotsɔ safuiwo wɔ ɖeka la, Argos ƒe Sprout ŋuɖoɖo mɔnu/CLI wɔa dɔ ɖe eŋu.

Argos xɔa gakotoku ƒe faɛlwo meɖea wo gɔme o. Ne wotsɔ gakotoku la ɣa la, ŋlɔ passphrase la ne woɖe kuku; wozãa le ŋkuɖoɖo me, eye womeŋlɔe ɖe disk dzi o. Kpɔ transparent, Sapling kple Sprout ƒe safuiwo ƒe agbɔsɔsɔ hafi nàdze scan gɔme.

Nukpɔsafuiwo mewɔa dɔ na sweep o, elabena womate ŋu aɖe mɔ be woazã ga.

### Sprout ƒe didienuwo

Zecwallet Lite gadzraɖoɖi nya mewɔa Sprout safuiwo gɔme o. Wotsɔ safui mawo wɔ ɖeka. Xɔ Sprout tso zcashd `wallet.dat` me, alo tso gazazãsafui si le eɖokui si le CLI me.

Ne faɛl la si didienu si woate ŋu azã kple cached witness xoxo le eme la, Argos ate ŋu aɖe **Sweep Sprout ƒe ga** afia, si mehia gaɖoɖonu ƒe scan o. Ne mele eme o la, ate ŋu awɔ gaɖoɖowo ƒuƒoƒe ƒe scan si woate ŋu akɔ ɖe edzi le P2P gaƒuƒoƒo dzi. Scan sia bɔbɔ o, eye wòwɔa dɔ bliboa zi geɖe. Checkpoint si wòŋlɔna ƒe asɔgbe le eŋu be woazã ga, eya ta dzrae ɖo abe gakotoku xoxoa ene.

Sprout ƒe ŋusẽ ate ŋu adze Sapling me ko. Ne Sapling ƒe ga la ɖe eme eye wòate ŋu azã la, tsɔe ayi **Ironwood** emegbe kple gakotoku si wòkpɔna fifia si dze Sapling akɔnt si woxɔ la ŋu. Meɖe asi le Sapling me o.

## Ga si woxɔ kple gaƒuƒoƒo Ironwood

Tso esime Ironwood (NU6.3) update wɔ dɔ le July 28, 2026 dzi la, Orchard gaƒuƒoƒo zãna na gazazã ko. Ga yeye aɖeke mate ŋu ade eme o, eye ga si le eme xoxo la, wòatsɔ gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe ɖe Ironwood me adze go.

Ne ga si nèxɔ la le Orchard me la, tsɔe yi Ironwood kple **gakotoku yeye ƒe trɔtrɔ mɔnu si wotsɔ ɖo eme**. Orchard nyateƒeɖoƒe mɔ si woate ŋu adze le eme ko tso NU6.3 megbe.

Zkool 6.37.0 nye si wòkpɔna fifia le November 12, 2026, eye wòdoa ŋusẽ Ironwood. Zã 6.35.0 alo siwo tsoe yina; build siwo xoxo wu mele NU7 ƒe Mainnet wɔwɔ ƒe gaɖoɖowo ƒuƒoƒe height (3,543,405) ŋu nyanya o, eya ta wòatu gaɖoɖowo kple sededzi siwo dze ŋgɔ na NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Eƒe trɔtrɔ ƒe ɖoɖo dzra ɣaɣla ŋu, gake menye abe wòɖe asi be ZIP 318 wɔwɔ dze eme ene o. Gakotoku yeye bubuwo ate ŋu azã ZIP 318-ɖoɖo ƒe trɔtrɔ siwo wòwɔna ɖe akpa geɖe me. Zã gakotoku si wode ɖe wò asi ƒe trɔtrɔ axa kple release notes si wòkpɔna fifia la, eye mewɔ ga alo ɣeyiɣi ƒe ɖoɖo si nèɖo ŋu o.

Trɔtrɔ si wɔa dɔ le akpa geɖe me ate ŋu azã gaɖoɖowo geɖe, eya ta adzɔ blibo la ate ŋu asɔ wu gaɖoɖo si wowɔ zi ɖeka.

> **Wòakpɔ trɔtrɔ ƒe ga le dutoɖo me.** Ne ga la to gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe me la, wòakpɔ ga ƒe agbɔsɔsɔ kple gaɖoɖowo ƒuƒoƒe ƒe height le gaɖoɖonu dzi, gake amesi ɖo ga la kple amesi si woxɔ la gale ɣaɣla me. Zã gakotoku la ƒe trɔtrɔ mɔnu si dzra ga ɣaɣla alo wɔ trɔtrɔ le akpa geɖe me ne ɣaɣla vevie; ne wòsɔ la, zã gaɖoɖonu ƒe ɣaɣla mɔnu abe Tor alo ɣaɣla ŋuɖoɖo bubu si nèɖo ŋu ene. Gaɖoɖonu ƒe ɣaɣla ate ŋu aɣa IP link wò, gake meɣa ga si to dutoɖo me la o.

## Ŋuɖoɖo ƒe Ŋuŋlɔ̃ kple ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) nye Zingo Labs ƒe Zecwallet Lite gakotoku ƒe faɛlwo kple gakotoku ƒe ɖoɖo trɔtrɔ ŋuɖoɖo dɔwɔwɔ si wòle dɔwɔwɔ me fifia. Eƒe README fifia kplɔa ame siwo di be yewoaŋuɖo ga la ɖo **Zingolib** ƒe goɖeɖe ƒe mɔnu dzi, esi le ɣeyiɣi ma ke me ZeWIF ƒe ŋuɖoɖo si blibo la wole dɔ wɔm.

Zãe abe dɔwɔnu si wɔ dɔ geɖe alo si woazã le nɔnɔme mɔxexe me ene, ke menye ŋuɖoɖo mɔnu si wòana ame geɖe o. Na Zecwallet Lite gadzraɖoɖi nya, gakotoku ƒe faɛlwo, zcashd `wallet.dat`, kple gazazãsafui siwo le eɖokui si si wotsɔ ɖo dɔ la, te kpɔ Argos gbã. Ɖo nu siwo nèxɔ tso ZExCavator me ɖe gakotoku si woɖoa asi le eme fifia me hafi nàtsɔ wo adze agbagba.

## Ŋuɖoɖo si ame siwo wotsɔ dzidzime nɔnɔa dɔe, ne gadzraɖoɖi nya mele asiwò o

Ne gadzraɖoɖi nya alo safui la bu la, ŋuɖoɖo si wòwɔna ɖe wò ŋutɔ ƒe dɔwɔnu dzi mate ŋu adze egɔme o. Ame aɖewo siwo le nɔnɔme sia me zãa dɔwɔwɔ teƒe si ame siwo wotsɔ dzidzime nɔnɔa dɔe wɔna, na password si woŋlɔ be yebu, hardware ƒe nyɔxɔxɔ, alo disk si woate ŋu axle o.

Mɔnu sia menye abe gadzraɖoɖi nya si le wò asi la gɔmeɖeɖe ene o. Meɖo gadzraɖoɖi nya si wɔa dɔ ɖe ame sia ame si ɖoe na be ye "axɔ wò ga na wò" o. Mɔnu si wòtsɔna fia be wòawɔ futu le dɔ sia me nyo ŋutɔ.

[Unciphered](https://unciphered.com) nye dɔwɔƒe ɖeka si wɔa dɔ sia le eƒe dɔwɔƒe ŋutɔ, eye nuŋlɔɖi siwo le Wired me ene dze nya ɖe eŋu. Wò nye crypto ƒe ŋuɖoɖo dɔwɔƒe si wɔ dɔ nyinaa, menye Zcash ŋutɔ ƒe dɔwɔnu o, eye wòxɔa ga na dɔwɔwɔ la. ZecHub medoa ŋusẽ dɔwɔƒe aɖeke o. Ne ètia mɔ sia la, kpɔ official domain la le wò ŋutɔ ƒe mɔnu dzi, eye bu ame sia ame si dɔa wò nya ɖe DM gbã la be wònye fujɔla.

Ne gadzraɖoɖi nya alo gazazãsafui si wɔa dɔ ɖe wò asi la, dze egɔme kple mɔnu si wòwɔna ɖe wò ŋutɔ ƒe dɔwɔnu dzi, abe Zkool alo Argos ene.

## Womeɖoa asi le YWallet me azɔ o

YWallet nye ŋuɖoɖo dɔwɔnu si woɖo ɖe dzi le axa sia me le ɣeyiɣi didi aɖe, eye kplɔla xoxo geɖe gale ame siwo ɖoa wo ɖe eŋu.

Eƒe mɔ̃ ƒe ɖoɖoŋlɔla la gblɔ fifia be YWallet meɖea Zcash mɔ na o tso Ironwood update la megbe, eye ekplɔa Zcash wɔnɔlaewo ɖo **Zkool**, si nye mɔnu yeye si woɖoa asi le eme fifia. Dzra xoxo YWallet gadzraɖoɖi nya/safui ƒe nuwo ɖo, gake medze YWallet ƒe Zcash trɔtrɔ yeye gɔme o.

Ne YWallet ƒe Zcash ŋuɖoɖo ƒe nuwo gale wò si xoxo la, gɔmeɖe wo le Zkool me kple gadzraɖoɖi nya/safui mɔnu si wotsɔ ɖo dɔ si le etsɔ la.

## Nyatakakadzraɖoƒe siwo wɔ ɖeka

- [Gakotokuwo](/using-zcash/wallets) - gakotoku siwo woɖoa asi le eme kple woƒe Ironwood dedienu, siwo dome Argos hã le
- [Ironwood](/zcash-tech/ironwood) - nu siwo update la trɔ kple nu si ta wotrɔa ga la
- [Nya kpuiwo](/using-zcash/memos) - ale si nya kpui si wotsɔ ɣa la wɔa dɔ
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys) - nuwo kpɔkpɔ ko si me gazazã ŋusẽ mele o
- [Gaɖoɖonu ƒe Nu kpɔkɔwo](/zcash-tech/lightwallet-nodes) - dutoɖo ƒe lightwalletd endpoint siwo Argos ate ŋu azã
- [Argos dɔwɔnu zã ƒe kplɔla](https://argos.sovright.com/guide.html) - mɔfiafi si tso Sovright gbɔ
- [Naomi Brockwell ƒe nyawo tso ŋuɖoɖo dɔwɔnuwo ŋu](https://x.com/naomibrockwell/status/2079146521405333526) - Argos mɔfiafi kple nya aɖe tso ame siwo wotsɔ dzidzime nɔnɔa dɔe ŋu
