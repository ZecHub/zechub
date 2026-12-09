# Zcash Gakotoku ƒe ga siwo bu la ƒe ŋuɖoɖo

> **NU7 Wo ɖo eŋu le Mainnet dzi le November 6, 2026 (UTC), le gaɖoɖowo ƒuƒoƒe [block] 3,543,405 dzi.** Eɖe version 4 gaɖoɖowo [transactions] ɖa ([ZIP 2003](https://zips.z.cash/zip-2003)), eye Sprout ƒe ga siwo ɖe ɣaɣla nu [shielded funds] me la, version 4 gaɖoɖowo ko wòate ŋu atsɔ awɔ, eya ta mɔ si wozãna tsã be woaɖe wo le Sprout gaƒuƒoƒo [pool] la me la, mele dɔ wɔ ge o.
>
> **Sprout Fie la, woɖo eƒe ga la ɖe yame.** Dɔwɔnu siwo li fifia mate ŋu atsɔ Sprout ƒe ga siwo ɖe ɣaɣla nu la ade Sapling me, nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo, alo teƒe bubu aɖeke o. ZIP 2003 meɖe Sprout ƒe ga siwo ɖe ɣaɣla nu la ɖa o, eye wòle mɔ aɖe na ŋutega be woate ŋu aɖe wo le esi le ŋkekea me; gake, womede ɖoɖo aɖeke ŋu fifia o. Ne wòle Sprout ƒe gazazãsafuiwo [spending keys] asii la, dzra wo ɖo nyuie.

Mɔ si wòate ŋu azã atsɔ aɖe ga la la, wò ɖeɖe si wòle asii kple teƒe si ga la le lae ɖo eŋu. Seed, gazazãsafuiwo, nukpɔsafuiwo kple gakotoku ƒe faɛlwo menye nu ɖeka o. Gadzraɖoɖi nya [seed phrase] ate ŋu atsɔ akpɔ gakotoku ƒe safuiwo na gakotoku geɖewo, gake eɖe safui alo gakotoku ƒe faɛl tsãwo katã teƒe me o. Nukpɔsafui ate ŋu akpɔ gaɖoɖo siwo ɖe ɣaɣla nu la, gake mate ŋu aɖe mɔ na wò be wòazã ga la o.

## Dedienuwo kple dɔdeasi

Ehia vevie be dɔwɔlawo nase nya siwo ate ŋu adzɔ ne wozã safui siwo le ɣaɣla me, eye woadzra safui siawo ɖo ɖe asi siwo me womeɖe mɔ na o. Ga la ƒe dedienu ɖo dɔwɔla la ƒe dɔdeasi dzi, be wòadzra eƒe safui siwo le ɣaɣla me la ɖo. Gaɖoɖo ŋuɖoɖo dzɔna ne wòle gazazãsafui si dze la kple mɔ si wozãna fifia na gaƒuƒoƒo si ga la le la. Dzra gaɖeɖe ƒe nuwo ɖo ɣaɣla me, eye mèna seed, gazazãsafuiwo alo gakotoku ƒe faɛlwo na ame aɖeke si me wòka ɖe eŋu o.

## Dze egɔme kple nu si wòle asii

> **Hafi nàdze egɔme:** Fia **nu ka wòle ɖeɖem kple gaɖeɖe ƒe nu ka wòle asii** la ɖe go gbãtɔ. Gakotoku seed si zãna fifia alo gazazãsafui si wozãna fifia, si menye Sprout o, ate ŋu adze na restore ɖeɖe ko. Nu tsãwo — abe Zecwallet Lite seed, `wallet.dat` si zãna tsã, alo Sapling alo Sprout gazazãsafui si le ɖeka ɖeka ene — ate ŋu adi mɔ si woɖo na wo.
>
> Ne wòbu be ga la le **Sprout** me la, kpɔe be gazazã mɔli la le asii hafi nàdze gaɖeɖe ŋu. `zc...` gaɖoƒe ƒe dzesi alo nukpɔnu ɖeɖe ko mesɔ be wòatsɔ agblẽ ga la o.
>
> **YWallet megakpɔa Zcash zãzã o le Ironwood megbe.** Zã **Zkool** na nuwo ƒe ʋuʋuɖi si menye Sprout o ƒe restore siwo zã seed kple safui siwo wozãna fifia. Zã **Argos** na Zecwallet Lite gaɖeɖe, gakotoku ƒe faɛl tsãwo, kple Sapling/Sprout gazazãsafui siwo le ɖeka ɖeka ene. Ne wòle Sprout ŋu la, Argos enye mɔ gbãtɔ si nàte ŋu akpɔ; mɔfiagblɔɖi blibo la ɖe mɔ si wozãna le legacy sidecar me la fia.
>
> Zã tablia si le ete la ɖe **nu si wòle asii nyateƒe la** dzi, menye gaɖeɖe dɔwɔnu si nèɖo ŋku edzi la dzi o.

| Wòle esia asii | Dze egɔme le afisia |
| --- | --- |
| Gadzraɖoɖi nya alo gazazãsafui si wozãna fifia, si menye **Sprout o**, tso gakotoku si zãna fifia alo si woɖo eŋu le ɣeyiɣi kpui aɖe me, e.g. YWallet Zcash ƒe nu tsãwo | [Zkool](#fund-recovery-with-zkool) |
| **Nukpɔsafui ko** | Zkool ate ŋu atsɔ nukpɔsafui siwo wozãna fifia adze eme, eye nàkpɔ nyaŋuɖoɖo ko; gake nukpɔsafui mate ŋu aɖe mɔ na gaɖeɖe o. Di seed alo gazazãsafui si wòwɔ ɖeka kple eŋu. |
| Zecwallet Lite ƒe nyawo 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite alo zcashd `wallet.dat`, alo Sapling / Sprout gazazãsafui si le ɖeka ɖeka ene | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Le September 18, 2026, v1.3.0 nye si zãna fifia, eye wodo ŋu be wozã eya; zã v1.2.0 alo si sɔ gbɔ na `wallet.dat` kple Sprout gaɖeɖe. |
| Sprout ƒe nu siwo Argos mate ŋu awɔ dɔ kple wo o, alo gaɖeɖe si me nèle be legacy ƒe akpaawo nànye wò ŋutɔ tɔ | Zã legacy sidecar mɔ si le [mɔfiagblɔɖi blibo](/research/zec-pool-migration/view) me. |
| Seed alo gazazãsafui si zãna aɖeke mele asii o, gake device si me wode klɔ alo password si ŋu wòŋlɔ gbe alo disk si gblẽ | [Gaɖeɖe le dɔwɔla siwo le dɔ me](#professional-recovery-when-you-do-not-have-the-seed). Mègana seed alo gazazãsafui si zãna na ame si dze wò dzi bɔbɔe be yeakpe ɖe ŋuwò o. |

## Ga tsã si ɖe ɣaɣla nu: Sprout, Sapling kple Orchard

ZEC siwo ɖe ɣaɣla nu tsãwo ate ŋu adi be woatrɔ wo le gaɖeɖe ƒe akpa me. Mɔ si woazã la ɖo gaƒuƒoƒo si ga la le fifia dzi.

### Mɔ ka na gaƒuƒoƒo ka

| Wò ga la le | Mɔ si wòatrɔ le | Nu si nàwɔ |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Ne `wallet.dat` alo Sprout gazazãsafui si le ɖeka ɖeka ene le asiiwò la, te ŋu kpɔ Argos gaɖeɖe mɔ si zãna fifia la gbã. Ne Argos mesɔ o la, zã legacy sidecar mɔ si le mɔfiagblɔɖi blibo la me. Sprout ele be wòava ɖe Sapling me gbã, eye emegbe wòatrɔ yi Ironwood. Tso esime woɖo NU7 eŋu (gaɖoɖowo ƒuƒoƒe 3,543,405) la, womate ŋu atrɔ Sprout ƒe ga la le Mainnet dzi o; kpɔ nyatakakadzesi si le etsɔ la. |
| **Sapling** | **Sapling → Ironwood** | Sprout gaɖeɖe ƒe teƒe aɖeke mehia o. Zã gakotoku si zãna fifia, si ate ŋu aɖe wò Sapling account si nɔ ɖe sia ɖe alo atsɔ azãe, eye wòate ŋu awɔ Ironwood gaɖoɖowo. Ironwood ƒe dɔwɔwɔ ɖeɖe mefia be eɖe legacy-Sapling gaɖeɖe dɔwɔwɔ dzi o. |
| **Orchard** | **Orchard → Ironwood** | Orchard le dɔ me be woaɖe ga ko. Zã gakotoku si zãna fifia, si ɖo eŋu, ƒe Orchard-ɖe-Ironwood ga trɔtrɔ mɔ. Kpɔ [Ga si woɖe la kple Ironwood gaƒuƒoƒo](#recovered-funds-and-the-ironwood-pool). |

### Biabia 5 ƒe mɔɖeɖe

1. **Enye Sprouta?** Gadzraɖoɖi nya ɖeɖe ko fia gaɖeɖe mɔ si zãna le Sapling/Orchard ɣeyiɣi me, menye Sprout o. `zc...` gaɖoƒe ƒe dzesi, alo gakotoku si wotrɔ va eme si gblɔ be eɖe Sprout, fia Sprout.
2. **Gaɖeɖe ƒe nu ka wòle asii?** Di `wallet.dat`, kɔmpiuta tsã la alo datadir, `z_exportwallet` ƒe backup, alo Sprout gazazãsafui si wotsɔ ɖe go. `zc...` gaɖoƒe ƒe dzesi ɖeɖe mesɔ o.
3. **Argos alo legacy sidecar?** Ne `wallet.dat` alo Sprout gazazãsafui si le ɖeka ɖeka ene le asiiwò, eye wòdi be yeaɖe ga la ko la, te ŋu kpɔ [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) gbã. Zã legacy sidecar mɔ si le mɔfiagblɔɖi blibo la me ne Argos mate ŋu awɔ dɔ kple nuawo o, alo ne wòdi be gaɖeɖe ƒe akpa blibo la nanɔ wò ŋutɔ ƒe asi me.
4. **Datadir si le zcashd si wotsɔ ɖe go, eye womeɖe gaɖoɖowo ɖa le eme o la, wòle asii nu?** Esia hiã vevie le legacy sidecar mɔ ko me. Tɔ node ƒe data si li la ɖe teƒe bubu ko ne wòtsɔ eŋu mɔ nyuie; ne menye nenema o la, mɔfiagblɔɖi la ɖe snapshot/mɔ si wòtsɔa egɔme le teƒe me la fia.
5. **Teƒe kae ga la ayi va?** **Ironwood.** Sprout zɔ le Sapling me gbã, elabena gaɖoɖo siatrɔ le Sprout yi Ironwood me le mɔ ɖeka pɛ dzi la meli o. Mèganɔ Sapling ko o.

### ZEC Gaƒuƒoƒo Ƒe Trɔtrɔ Mɔfiagblɔɖi Blibo

Ne wòdi trɔtrɔ ƒe nyatakakadzesi blibo la, si me gaɖeɖe mɔ siwo me nyatakaka le, sedede, adzɔ, hardware ƒe hiãhiã, ɣaɣla ƒe nyawo, dɔwɔwɔ ƒe nyakpɔkpɔ, kple nuƒoɖoƒe ƒe nyatakaka le la, xlẽ mɔfiagblɔɖi blibo la.

**Version 1.1 · Wotrɔe le September 18, 2026**

[Xlẽ ZEC Gaƒuƒoƒo Ƒe Trɔtrɔ Mɔfiagblɔɖi Blibo le ZecHub](/research/zec-pool-migration/view)

## Gaɖeɖe kple Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) nye Zcash si woɖo eŋu le ŋkeke siawo me, eye wòva ɖe YWallet teƒe tso mɔ̃ ƒe ɖoɖoŋlɔla ma ke gbɔ. Ete ŋu awɔ gaɖeɖe mɔ na nuwo ƒe ʋuʋuɖi kple ɣaɣla siwo zãna fifia, siwo kpe ɖe legacy Sapling safuiwo ŋu, gake **menye Sprout o**.

Nɔnɔme eve siawoe le afi sia:

1. **Account trɔtrɔ** tso gadzraɖoɖi nya, safui si le ɣaɣla me, alo nukpɔsafui me
2. **Ga siwo le gakotoku me la ƒuƒu ɖe go** tso gakotoku si zãa nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo ko la me

### 1) Account trɔtrɔ

1. Ɖo Zkool tso [ŋuɖoɖo ƒe axa](https://github.com/hhanh00/zkool2/releases) la eye u.
2. Le **Account Manager** (axa vevi la) dzi la, ɖo **+** button la dzi be yeakpɔ **New Account** screen la.
3. Ŋlɔ **Account Name** be wòana nàde account sia dzesi.
4. Ɖo **Restore Account?** eŋu. Esia ɖe safui kple birth height ƒe teƒewo fia.
5. Ɗo wò safui la ɖe **Key (Seed Phrase, Private Key, alo Viewing Key)** me. Zkool ɖo gadzraɖoɖi nya, Sapling safui siwo le ɣaɣla me, nuwo ƒe ʋuʋuɖi ƒe safui siwo wotrɔ ɖo, kple nukpɔsafui siwo wozãna fifia. Nukpɔsafui nye xexlẽ ko, eye mate ŋu aɖe mɔ na gaɖeɖe o.
6. Na **Birth Height** na account tsã. Zkool mekpɔa gaɖoɖowo siwo le height sia te o, eya ta ne mèka ɖe eŋu o la, tia height si le gakotoku la ƒe dɔwɔwɔ gbãtɔ te. Ne ètsɔ height si va yi xoxo wu la, ate ŋu ana be woabu gaɖoɖo nyateƒewo be yewomele o.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Dzra account la, eye emegbe sync ene.

### Seed trɔtrɔ tso gakotoku bubu me

Ne seed la tso gakotoku si zãa ZIP 316 me la — si kpe ɖe ZODL (ŋkɔ tsã la Zashi), Zingo, alo zcashd ŋu — ɖo **Advanced Options** eŋu, eye ɖo **Use Internal Change** eŋu hafi nàdzrae ɖo.

ZIP 316 zã internal/change gaɖoƒe ƒe dzesi si le vovo. Ne ètrɔ account siawo va eme, eye mèɖo **Use Internal Change** eŋu o la, ate ŋu ana be change outputs nàbu be yewomele o, gake ga la le ɖe edzi.

Teƒe eve bubu le **Advanced Options** te:

- **Extra Passphrase (optional)**, ne gakotoku gbãtɔ la zãe ko
- **Account Index**, ne account geɖewo le seed ɖeka dzi le gakotoku gbãtɔ la me. Ga la ate ŋu anɔ index bubu me.

> **Woɖea nu eve siawo fia ne gadzraɖoɖi nya si dze la le Key ƒe teƒe me ko.** Ne teƒe la meɖo o, alo ne safui si le ɣaɣla me alo nukpɔsafui le eme la, Zkool ɖea **Use Internal Change** kple **H/W Ledger** ko fia. Ɗo seed la gbã, eye emegbe ʋu Advanced Options.

### 2) Ga siwo le gakotoku si zã nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo ko me la ƒuƒu ɖe go

Ne gakotoku tsã alo account la xɔ **nuwo ƒe ʋuʋuɖi ZEC ko**, trɔ account la va eme gbã, kpɔ nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi siwo wozã la katã, eye emegbe tsɔ ga la ɖo gakotoku si zã ɣaɣla fifia, si le wò ŋutɔ ƒe asi me la me. Mèbu be gakotoku ƒe ŋkɔ tsã aɖe zãa nuwo ƒe ʋuʋuɖi ko la o; dɔwɔnu aɖewo ɖo ɣaɣla zãzã ɖe wo me le version siwo va emegbe me.

1. Trɔ account la va eme kple mɔ siwo le etsɔ la.
2. Ʋu account la, eye yi **Receive Funds** axa la dzi.
3. Ɖo atsyɔkɔ le top bar la dzi (**Find other transparent addresses**). Gakotoku siwo trɔa gaɖoƒe ƒe dzesiwo, abe Ledger kple Exodus ene, tsoa nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi geɖe le seed ɖeka me, eye esia kplɔa gaɖoƒe ƒe dzesi siwo ga le wo me la kpɔ.
4. **Trɔ account la va eye sync ene emegbe.** Gaɖoƒe ƒe dzesi siwo wodi fifia la ɖe woƒe ga la ɖe go le scan si kplɔe la me ko, eya ta ne èdzudzɔ esia la, aɖe abe sweep la mekpɔ nu aɖeke o ene.
5. Yi **Send** axa la dzi. Wòakpɔ dzesimɔnu ɖeka eve kple etɔ̃ le balance la gbɔ. Womeŋlɔ nya ɖe wo ŋu o, eya ta ɖo wò asi dzi alo ɖo asi ɖe wo dzi suƒe be nàkpɔ woƒe ŋkɔwo:
   - **Shield One** (shield si ŋɔŋlɔ le edzi) trɔa nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi ɖeka ɖeka.
   - **Shield All** (shield si yɔ) trɔa ga si le nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo katã me ɖe ɖeka.
   - **Unshield All** (atikelɔ si ʋu) trɔa ga la ɖe mɔ bubu dzi, yi nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi me.

> **Shield One enye mɔ si ɖo ɣaɣla le edzi wu.** Ne ètrɔ gaɖoƒe ƒe dzesi geɖe le gaɖoɖo ɖeka me la, wòɖe wo ƒe dzidzime ɖe go na ame sia ame, be wo katã nye ame ɖeka tɔ. Zkool ŋutɔ ɖe nya sia dze go hafi wòazã Shield All.

6. Ɖo gaɖoɖo la ƒe nyawo me kpɔ, eye ɖoe ɖa.

Unshield All nyo ne èle ga ɖem ɖe gatrɔƒe si xɔa nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo ko la. Woɖea gaɖoɖo la ƒe buttons siwo ɖe ga la ɣaɣla nu la fia ne account la le ɣaɣla ƒe gaɖoƒe ƒe dzesi, eye Unshield All ko ne eƒe nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi le.

## Zecwallet Lite kple gakotoku tsãwo ƒe gaɖeɖe kple Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) megakpɔa dɔwɔwɔ le edzi o, eye wode repository la ɖe nuŋlɔɖi ƒe nu me. Eƒe seed ƒe ŋutinu dzadzraɖoɖo to vovo tso ɖoɖo si gakotoku siwo zãna fifia zãna la ŋu, eya ta ne ètsɔ nya ma ke ɖo gakotoku yeye me la, ate ŋu asi ga si le Zecwallet Lite ƒe gaɖoƒe ƒe dzesi siwo wotsɔ kpɔ bubu la me. [Argos](https://argos.sovright.com), tso Sovright, nye gaɖeɖe dɔwɔwɔ teƒe si wòwɔ ɖe desktop dzi, eye wòwɔe na esia kple gaɖeɖe nɔnɔme tsã bubuwo.

Argos ɖoa Zecwallet Lite ƒe seed kple gakotoku ƒe faɛlwo, zcashd `wallet.dat`, Sapling extended gazazãsafui si le ɖeka ɖeka ene, kple Sprout ƒe gazazã nu. Na Sprout la, Zecwallet Lite seed ko mesɔ o, elabena wotsɔ safui siawo wòwɔ le vovo. Argos nye gaɖeɖe dɔwɔnu, menye gakotoku si nàzãna gbe sia gbe o: kpɔ nu si wòle asii la le wò ŋutɔ ƒe teƒe, wɔ scan, eye emegbe ƒu ga la ɖe gakotoku si wòle wò ŋutɔ ƒe asi me, si wozãna fifia la me.

Least Authority [ɖo dzikpɔkpɔ le](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) dɔwɔnu la ŋu. Gaɖeɖe la ŋutɔ ko mehiã adzɔ aɖeke o. Gaɖeɖe ƒe sweep la me la, ate ŋu aɖe akpedada si wòna na Sovright.

> **Mèŋlɔ seed ɖe website dzi gbeɖe o.** Argos ƒe site la nye teƒe si nàte ŋu atsɔ download kple [dɔwɔwɔ ƒe mɔfia](https://argos.sovright.com/guide.html) ko. Safuiwo le desktop app si wode asi te la me. BIP-39 checksum la woɖoa kpee le wò ŋutɔ ƒe teƒe. Seed ƒe teƒe la le ʋuʋu ne scan la dze egɔme. Ame sia ame si aŋlɔ wò nya be wòana seed la ye be "yeakpe ɖe ŋuwò be yeaxɔ wò ga" la le wò gbɔ be yeaɖe asi le wò nuwo ŋu.

### Hafi nàʋu Argos

1. Ɖo desktop app la tso [official Argos site](https://argos.sovright.com) alo [GitHub ƒe releases page](https://github.com/sovright/argos/releases). Kpɔ checksums alo signatures ne wotsɔ wo ɖe go.
2. Zã Argos ƒe release si zãna fifia. Le September 18, 2026, **v1.3.0** nye si zãna fifia, eye wodo ŋu be wozã eya. Zã **v1.2.0 alo si sɔ gbɔ na gaɖeɖe le `wallet.dat` kple Sprout me**. Build siwo tsã wu 1.1.0 ate ŋu azɔ scan gake wòawɔ sweep siwo le ŋkeke hafi Ironwood va, si network la medze asi ɖe wo ŋu o; trɔ ɖe version yeye me eye gbugbɔ kpɔ.
3. Wɔ dɔ le kɔmpiuta si me nèka ɖe edzi dzi. Zã full-disk encryption ne wòate ŋu. Mèna ame aɖeke nakpɔ screen la ne seed, passphrase alo gazazãsafui le eŋu.
4. Dzra Destination Unified Address ɖo tso gakotoku si zãna fifia, si le wò ŋutɔ ƒe asi me, abe [ZODL](https://zodl.com/) ene. Kpɔ gaɖoƒe ƒe dzesi la le gakotoku ma me hafi nàɖoe ɖe Argos me.

### Seed gaɖeɖe

1. Ʋu Argos eye tia **I have my 24-word seed phrase**. Seed gaɖeɖe mehiã gakotoku ƒe faɛl aɖeke o.
2. Ɗo nya la me, eye ɖo **Validate seed** dzi. Ne wòŋlɔ be seed la de eme la, zɔ yi edzi.
3. Ŋlɔ **birthday block height**, alo ɣeyiɣi si wòbu be gakotoku la wɔe la ƒe nɔnɔme si le egbɔ wu. Height si le bɔbɔe wu la na wò scan la awɔ dɔ ɣeyiɣi didi wu, gake èle dedie wu ne ètia height si va yi xoxo wu.
4. Le server controls la te la, zã current-server preset, alo ŋlɔ lightwalletd ƒe URLwo. URL siwo wotsɔ comma wòɖo ɖe wo dome la, woakpɔ wo le woƒe ɖoɖo me. Xɔsewo:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ɗo Destination Unified Address la me.
6. ɖo **start scan** dzi. Esia ate ŋu awɔ dɔ le ɣleti ɖeka ƒe afã alo ŋkeke geɖe me, ɖe birthday height la nu. Àte ŋu aɖe eŋu, eye emegbe ʋu workspace ma ke; scan la agbugbɔ dze egɔme.
7. Ne scan la wu la, kpɔ balance, fee estimate, kple teƒe si ga la ayi me la ƒe nyawo, eye emegbe ɖo **sweep** dzi.

Sweep la ɖoɖe ɖa la, womate ŋu atrɔe o. Dzra gakotoku ƒe faɛl gbãtɔ la ɖo vasei gaƒuƒoƒo si hiã la katã woƒu ɖo, eye gakotoku si ga la ayi me la fia ga si wòbu be anɔ eŋu. Ne gaɖeɖe la wu la, dzudzɔ safui tsãwo zãzã, eye mègazã wo na dɔwɔwɔ yeye o.

### Gakotoku ƒe faɛlwo kple safui siwo le ɖeka ɖeka ene

Le welcome screen la, **I have a wallet file** kpɔna Zecwallet Lite ƒe faɛl, zcashd `wallet.dat`, alo Sapling extended gazazãsafui siwo le ɖeka ɖeka ene. Sprout ƒe gazazãsafui siwo le ɖeka ɖeka ene la, Argos ƒe Sprout gaɖeɖe mɔ/CLI wɔa dɔ kple wo.

Argos ɖoa gakotoku ƒe faɛlwo, eye mètrɔa wo o. Ne gakotoku la le encryption me la, ŋlɔ passphrase la ne woabia; wozãe le memory me, eye womede ɖe disk dzi o. Kpɔ nuwo ƒe ʋuʋuɖi, Sapling, kple Sprout ƒe safuiwo xexlẽ le scan la hafi.

Womexɔa nukpɔsafuiwo na sweep o, elabena womate ŋu atsɔ wo aɖe mɔ na gazazã o.

### Sprout ƒe nyatakakadzesiwo

Zecwallet Lite seed mete ŋu kpɔa Sprout safuiwo o. Wotsɔ safui siawo wòwɔ le vovo. Xɔ Sprout tso zcashd `wallet.dat`, alo tso gazazãsafui si le ɖeka ɖeka ene le CLI me.

Ne faɛl la si do gaɖeɖe mɔna la le didienu ƒe data kple cached witness la asii la, Argos ate ŋu aɖe **Sprout ƒe ga la sweep** si me gaɖoɖonu scan aɖeke mehiã o. Ne menye nenema o la, ate ŋu awɔ full-block scan si wòate ŋu atrɔ le P2P network la dzi. Scan ma me ga geɖe le, eye wòle didi. Checkpoint si wòŋlɔ la le gazazã mɔli, eya ta dzrae ɖo abe gakotoku gbãtɔ ene.

Sprout ƒe value ate ŋu ayi Sapling ko. Ne Sapling ƒe ga siwo dzi ku, eye wòate ŋu azã wo la, tsɔ wo yi **Ironwood** kple gakotoku si zãna fifia, si ɖo Sapling account si woɖe la ŋu. Mèganɔ Sapling ko o.

## Ga si woɖe la kple Ironwood gaƒuƒoƒo

Tso esime Ironwood (NU6.3) upgrade la ɖo dɔ le July 28, 2026 la, Orchard gaƒuƒoƒo la zãna na gazazã ɖeɖe ko. Value yeye aɖeke mate ŋu ade eme o, eye value si le eme la ɖea le gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe me yi Ironwood.

Ne ga si woɖe la le Orchard me la, tsɔe yi Ironwood kple **gakotoku si zãna fifia ƒe ga trɔtrɔ mɔ si wòwɔ eŋu**. Orchard le dɔ me be wòaxɔ ga ko le NU6.3 megbe.

Zkool 6.37.0 nye si zãna fifia le November 12, 2026, eye wòɖo Ironwood eŋu. Zã 6.35.0 alo si sɔ gbɔ na; build tsãwo menya NU7 ƒe Mainnet ɖoɖo ƒe height (gaɖoɖowo ƒuƒoƒe 3,543,405) o, eya ta wòawɔ gaɖoɖowo kple ɖoɖo siwo nɔ doŋgɔ na NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Eƒe trɔtrɔ ɖoɖo dea ɣaɣla ŋu, gake menye nu ma ke kple ZIP 318 ƒe ɖoɖo dzadzraɖoɖi o. Gakotoku bubu siwo zãna fifia ate ŋu azã ZIP 318 si wɔna ɖoɖo le akpa geɖewo me. Zɔ kple gakotoku si wòɖo la ƒe trɔtrɔ axa si zãna fifia kple release notes, eye mèwɔ ga amount alo mɔɖeɖe aɖeke le wò ŋutɔ ƒe susu me o.

Trɔtrɔ si wɔa ɖoɖo le akpa geɖewo me ate ŋu azã gaɖoɖo geɖe, eya ta adzɔ blibo la ate ŋu asɔ wu gaɖoɖo ɖeka ƒe adzɔ.

> **Wole trɔtrɔ ƒe ga amountwo ɖe go.** Ne value la tso gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe me la, wò amount kple block ƒe height la ɖea le on-chain, togbɔ be ame si do ga la kple ame si xɔe la ɖe ɣaɣla nu. Zã gakotoku la ƒe ɣaɣla/trɔtrɔ le akpa geɖewo me ƒe ɖoɖo ne ɣaɣla le vevie, eye zã network ƒe ɣaɣla abe Tor alo ɣaɣla mɔ bubu si me wòka ɖe edzi ene ne esɔ. Network ƒe ɣaɣla ate ŋu aɣla wò IP ŋuɖoɖo; meɣla crossing amount si woɖe ɖe go la o.

## Gaɖeɖe Didime kple ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) nye **dɔ si woɖo ɖe dɔwɔwɔ me**, Zingo Labs gaɖeɖe dɔwɔwɔ si le fokusu ɖe Zecwallet Lite gakotoku ƒe faɛlwo kple gakotoku ƒe format trɔtrɔ ŋu fifia. Eƒe README la ɖo gaɖeɖe dɔwɔlawo ɖe **Zingolib** export mɔ dzi fifia, esime wòle dɔ wɔm be wòakpe ɖe ZeWIF ƒe dɔwɔwɔ blibo la ŋu.

Bu eŋu abe dɔwɔnu na gaɖeɖe si me nɔnɔme dzi le alo si zɔ akpa bubu dzi, menye mɔ si woazãna le gaɖeɖe siaa me gbãtɔ o. Na Zecwallet Lite seed, gakotoku ƒe faɛlwo, zcashd `wallet.dat`, kple gazazãsafui siwo wozãna si le ɖeka ɖeka ene la, te ŋu kpɔ Argos gbã. Kpɔ nu si woɖe le ZExCavator me la le gakotoku si wozãna fifia me, hafi nàɖo ŋu ɖe eŋu.

## Gaɖeɖe le dɔwɔla siwo le dɔ me gbɔ, ne seed mele asiiwò o

Ne seed alo safui la bu la, wò ŋutɔ ƒe restore mate ŋu adze egɔme o. Ame aɖewo le nɔnɔme sia me zãa gaɖeɖe dɔwɔwɔ firm siwo le dɔ me na password si ŋu woŋlɔ gbe, hardware gblẽ, alo disk si womeate ŋu axlẽ o.

Mɔ sia menye seed si le wò asii la trɔtrɔ kple eŋu ɖeka o. Mègana seed si zãna na ame aɖeke si ɖe kuku be "yeaɖe asi le gaɖeɖe me" na wò o. Esiame service sia ƒe scam nɔnɔme la dze ŋgɔ geɖe.

[Unciphered](https://unciphered.com) nye firm ɖeka si wɔa dɔ sia le wo ŋutɔ ƒe dɔwɔƒe, eye nuŋlɔɖi abe Wired ene ŋu wɔ woƒe nya. Wo nye crypto gaɖeɖe service si wɔa dɔ ɖe akpa geɖe, menye Zcash ŋutɔ ƒe dɔwɔnu o, eye woxɔa ga ɖe dɔ la ta. ZecHub meɖo dzesi ɖe gaɖeɖe firm aɖeke ŋu o. Ne èbia mɔ sia la, kpɔ official domain la le wò ŋutɔ ƒe asi me, eye bu be ame sia ame si dze wò dzi gbeɖe la nye fɔdɔla.

Ne seed alo gazazãsafui si zãna le asiiwò la, dze egɔme kple wò ŋutɔ ƒe teƒe gaɖeɖe mɔ, abe Zkool alo Argos le wò kɔmpiuta ŋu ene.

## YWallet megakpɔa dɔwɔwɔ le edzi o

YWallet nye gaɖeɖe dɔwɔnu si wodo ŋu ɖe axa sia dzi le ɣeyiɣi didi aɖe me, eye mɔfiagblɔɖi tsãwo geɖe ɖo ame ɖe eŋu.

Eƒe mɔ̃ ƒe ɖoɖoŋlɔla la gblɔ fifia be YWallet megakpɔa dɔwɔwɔ le Zcash ŋu o tso esime Ironwood update la va, eye wòɖoa Zcash zãlawo ɖe **Zkool**, si nye nu si wova ɖo eŋu le ŋkeke siawo me la. Dzra YWallet seed/safui ƒe nu tsãwo ɖo, gake mèdze Zcash ƒe trɔtrɔ yeye ŋu le YWallet me o.

Ne gaɖeɖe ƒe nu tsãwo tso Zcash le asiiwò tso YWallet gbɔ la, trɔ wo va eme le Zkool kple seed/safui mɔ si wozãna si le etsɔ la.

## Axawo siwo dze ŋkɔ

- [Gakotokuwo](/using-zcash/wallets) - gakotoku siwo woɖo eŋu le ŋkeke siawo me kple woƒe Ironwood ƒe dzadzraɖoɖi, si kpe ɖe Argos ŋu
- [Ironwood](/zcash-tech/ironwood) - nu si upgrade la trɔ kple ta si wota ga la trɔna
- [Nya kpuiwo](/using-zcash/memos) - mɔ si memo siwo ɖe ɣaɣla nu wɔa dɔ le
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys) - xexlẽ mɔ si me gazazã mɔli mele o
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - lightwalletd ƒe endpoint siwo le amewo ƒe asi me, si Argos ate ŋu azã
- [Argos ƒe dɔwɔwɔ ƒe mɔfia](https://argos.sovright.com/guide.html) - mɔfiagblɔɖi si wòɖe le ŋkɔ kple dzesi la si tso Sovright
- [Naomi Brockwell ƒe gaɖeɖe dɔwɔnuwo ŋuti nya](https://x.com/naomibrockwell/status/2079146521405333526) - Argos mɔfia kple nyatakakadzesi aɖe tso gaɖeɖe le dɔwɔla siwo le dɔ me gbɔ
