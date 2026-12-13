# Zcash Gakotoku ƒe ga ŋutegaɖoɖo

> **NU7 ƒe dɔwɔwɔ dze egɔme le Mainnet dzi le November 6, 2026 (UTC), le gaɖoɖowo ƒuƒoƒe 3,543,405.** Eɖe version 4 gaɖoɖowo nu ([ZIP 2003](https://zips.z.cash/zip-2003)), eye wòate ŋu azã Sprout ƒe ga ko le version 4 gaɖoɖowo me, eyata mɔ si dzi wòato tso legacy Sprout gaƒuƒoƒo me la azã geɖe o.
>
> **Sprout le ɣeyiɣi sia me ɖi le yevu me.** Dɔwɔnu siwo le esime mate ŋu aɖe Sprout ƒe ga ayi Sapling me, gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me, alo teƒe bubu aɖe sia aɖe. ZIP 2003 meɖea Sprout ƒe ga gblẽ o, eye wòɖea mɔ ɖe ŋgɔ na ɣeyiɣi si me woate ŋu agbugbɔ wo axɔ, gake woɖo ɖeɖoɖo aɖeke le fifia o. Ne wòle Sprout ƒe safuiwo si, lé wo ɖe dedie.

Mɔ si wòate ŋu azã atsɔ axɔ ga la le esi nèwɔ ɖoɖo kple afi si ga la le. Gadzraɖoɖi nya, gazazãsafuiwo, nukpɔsafuiwo, kple gakotoku ƒe faɛliwo menɔa teƒe mawo ɖe edome o. Gadzraɖoɖi nya ate ŋu ana gakotoku ƒe safuiwo na gakotoku geɖe, gake meɖoa xoxowo ƒe safui alo gakotoku ƒe faɛliwo katã ɖe teƒe o. Nukpɔsafui ate ŋu afia ɣaɣla gaɖoɖo dɔwɔwɔwo, gake mate ŋu ana mɔ be wòazã ga o.

## Ɖoɖo kple dɔdeasi

Ehiã be userwo sea afɔku siwo le gaɣaɣla safuiwo ŋu dɔ wɔwɔ me, eye woawɔ safui siawo ɣaɣla le ame siwo mewɔ mɔ na wo o ƒe asi me. Ga siwo le gakotoku me la, dɔdeasi si ame la xɔ be yeakpɔ yeƒe safuiwo dzi lae le wo ƒe dedienɔnɔ me. Ɖoɖo depends ɖe be wòaxɔ gazazã mɔ ŋutɔ, eye gaƒuƒoƒo si ga la le me la ƒe mɔ si wokpɔ dɔ le fifia la. Dzra ɖoɖo ƒe nuwo ɣaɣla, eye meɖo gadzraɖoɖi nya, gazazãsafuiwo alo gakotoku ƒe faɛliwo ɖe ame si mèna dziɖuɖu na o ƒe asi me o.

## Dze egɔme kple nu si le asiwò

> **Hafi nàdze egɔme:** ɖoɖo **nu kae nèle axɔ kple ɖoɖoƒe nu kae le asiwò** la ŋu gbã. Gakotoku yeye ƒe seed alo gazazãsafui si meɖo te ɖe Sprout o, si wosubɔna fifia, ate ŋu ahiã restore si wòwɔna ɖe etɔxɛ ko. Nu xoxowo — abe Zecwallet Lite seed, `wallet.dat` xoxo, alo Sapling alo Sprout gazazãsafui si le ɖekaɖeka me ene — ate ŋu ahiã mɔ si wosɔ kple wo ɖe etɔxɛ.
>
> Ne èbu be ga la le **Sprout** me la, kpɔe ɖa be gazazã mɔ le asiwò hafi nàtsɔ ɣeyiɣi ɖoɖo la ŋu. `zc...` gaɖoƒe ƒe dzesi alo nukpɔnuwo ko mewɔa nu siwo wòhiã be nàɖe ga la o.
>
> **YWallet megasubɔa Zcash o si va se ɖe Ironwood.** Zã **Zkool** atsɔ awɔ restore siwo meɖo te ɖe Sprout o, siwo wosubɔna fifia, tso seed kple safui siwo wosubɔna me. Zã **Argos** 2.0.0 alo esiwo kɔ ɖe edzi na Zecwallet Lite ɖoɖo, gakotoku ƒe faɛli xoxowo, kple Sapling gazazãsafui siwo le ɖekaɖeka me. Sprout ga mate ŋu ayi afi bubu si va se ɖe NU7 (kpɔ nyatakakadzraɖoɖi si le etsɔme); Argos le ɖekaɖeka me eɖoa Sprout recordwo fia le gakotoku ƒe faɛli me, gake megawɔa scan alo gazazã wo o.
>
> Zã table si le etsɔme la ɖe **nu si le asiwò ŋutɔ** ŋu, menye dɔwɔnu si nèɖo ŋku edzi be yèzã la ŋu o.

| Nu si le asiwò | Dze afisia |
| --- | --- |
| Gadzraɖoɖi nya alo gazazãsafui si wosubɔna fifia **si meɖo te ɖe Sprout o** tso gakotoku yeye alo esi wowɔ dɔ le ɣeyiɣi si me va yi me, si xoxo YWallet Zcash nuwo hã le eme | [Zkool](#fund-recovery-with-zkool) |
| **Nukpɔsafui ko** | Zkool ate ŋu ade nukpɔsafui si wosubɔna fifia ɖe eme, ne wòle be nàkpɔ nuwo ko. Gake nukpɔsafui mate ŋu ana mɔ na gazazã le ɖoɖo me o. Di seed alo gazazãsafui si sɔ kple eŋu. |
| Seed si me nya 24 le, **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite alo zcashd `wallet.dat`, alo Sapling gazazãsafui si le ɖekaɖeka me | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Zã [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) alo esiwo kɔ ɖe edzi: eyae nye NU7 ƒe ɖoɖo, eye Argos team la bia ame siwo zãna 1.6.1 kple esiwo kɔ ɖe edzi wu be woatrɔ ɖe yeye hafi woawɔ sweep yeye aɖeke. |
| Sprout nuwo (`zc...` gaƒoƒo si le `wallet.dat` me, alo Sprout gazazãsafui) | Dɔwɔnu aɖeke mate ŋu aɖe ga la ayi afi bubu si va se ɖe NU7; kpɔ nyatakakadzraɖoɖi si le ta me le axa sia dzi. Dzrae ɖo dedie. Mɔ xoxo si zãna sidecar le [full field guide](/research/zec-pool-migration/view) me megawɔa dɔ le Mainnet dzi o. |
| Seed alo gazazãsafui si dɔ wɔna aɖeke mele asiwò o, gake dɛvi si wolock, password si nèŋlɔ be nèbu, alo disk si dɔ wɔ o | [Professional recovery](#professional-recovery-when-you-do-not-have-the-seed). Meɖo seed alo gazazãsafui si dɔ wɔna ɖe ame si dze egɔme be yeakpɔ ɖe ŋuwò hafi nèbia ye o. |

## ɣaɣla ga xoxowo: Sprout, Sapling kple Orchard

Ɖoɖo ƒe ɣaɣla ga xoxowo ZEC ate ŋu ahiã be woatrɔ wo ɖe afi bubu atsɔ awɔ ɖoɖo la. Mɔ si nàzã la depend ɖe ɣaɣla gaƒuƒoƒo si le ga la me fifia ŋu.

### Mɔ ka na gaƒuƒoƒo ka

| Ga si le asiwò le | Mɔ si wòatrɔ le | Nu si nàwɔ |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (megawɔa nu o fifia) | Tso esime NU7 dze dɔ wɔ geɖe (gaɖoɖowo ƒuƒoƒe 3,543,405) va yi la, Sprout ga mate ŋu ayi afi bubu le Mainnet dzi o; kpɔ nyatakakadzraɖoɖi si le etsɔme. Dzra `wallet.dat` alo Sprout gazazãsafuiwò ɖo dedie. Argos 2.0.0 ɖe Sprout scan kple gazazã ɖa, eye mɔ xoxo si zãna sidecar depend ɖe version 4 gaɖoɖowo siwo NU7 tsia la ŋu. |
| **Sapling** | **Sapling → Ironwood** | Sprout recovery nuwɔƒe mehiã o. Zã gakotoku yeye si ate ŋu axɔ alo azã Sapling accountwò ŋutɔ, eye awɔ Ironwood gaɖoɖowo. Ironwood ƒe kpekpeɖeŋu ko mefia be wokpɔ dɔ le xoxo-Sapling ƒe ɖoɖo ŋu o. |
| **Orchard** | **Orchard → Ironwood** | Orchard mɔ si wòate ŋu ado le eme ko. Zã gakotoku yeye si sɔ kple eŋu la ƒe Orchard-me-Ironwood mɔ si woɖo ɖe eme. Kpɔ [Recovered funds and the Ironwood pool](#recovered-funds-and-the-ironwood-pool). |

### Biabia 5 ƒe mɔ si dze le eme

1. **Eyae nye Sprout?** Gadzraɖoɖi nya ko fia be wòazã mɔ si va emegbe le Sapling/Orchard ƒe ɣeyiɣi me, menye Sprout o. `zc...` gaɖoƒe ƒe dzesi, alo gakotoku si wòtrɔ ɖe eme si gblɔ be Sprout ga le eme, fia Sprout.
2. **Ɖoɖoƒe nu kae le asiwò?** Di `wallet.dat`, kɔmputa xoxo alo datadir, `z_exportwallet` backup, alo Sprout gazazãsafui si nètsɔ do go. `zc...` gaɖoƒe ƒe dzesi ko mewɔa nu si nèhiã o.
3. **Argos alo sidecar xoxo?** Ne enye Sprout la, woomewɔa dɔ o si va se ɖe NU7: dzra safuiwo ɖo, eye nàfɔ afisia. Ne enye transparent, alo Sapling alo Orchard ga si le `wallet.dat` me, Zecwallet Lite seed alo faɛli, alo Sapling gazazãsafui si le ɖekaɖeka me la, zã [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 alo esiwo kɔ ɖe edzi.
4. **zcashd datadir si me woʋu ɖo ɖe edzi, eye meɖe gaɖoɖowo ɖa o, le asiwò xoxo?** Esia kpena ɖe mɔ xoxo si zãna sidecar la ko ŋu. Tsɔ node ƒe nyatakakawo ɖe asi hafi wòawɔ shutdown ɖo; ne menye nenema o la, field guide la fia mɔ si wòazã na snapshot alo dze egɔme tso ɖa.
5. **Afi kae ga la ayi?** **Ironwood.** Sprout tsia le Sapling me gbã, elabena mɔ si wòatsɔ awɔ gaɖoɖo ɖeka tso Sprout yi Ironwood me li o. Meɖo ta le Sapling o.

### Field Guide ƒe mɔŋlɔ̃ blibo na ZEC Gaƒuƒoƒo

Ne èdi ɖoɖo ƒe mɔŋlɔ̃ blibo, si ɖoɖo ƒe mɔwo, mɔ̃ siwo nàzã, adzɔ, hardware si wòhiã, ɣaɣla nuwo ŋu nudzɔdzɔ, nu siwo nàwɔ ne dɔ mewɔ o, kple mɔŋlɔ̃ ƒe nyatakakawo hã le eme la, xle field guide blibo la.

**Version 1.1 · Wotrɔe yeye September 18, 2026**

[Xle ZEC Gaƒuƒoƒo ƒe Mɔŋlɔ̃ Blibo na Field Guide le ZecHub](/research/zec-pool-migration/view)

## Ga ƒe ɖoɖo kple Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) nye Zcash si wole dɔ wɔm fifia, si va ɖe YWallet teƒe tso mɔ̃ ƒe ɖoɖoŋlɔla ma dzi. Ete ŋu akpɔ transparent kple ɣaɣla mɔ yeye siwo wosubɔna fifia, si Sapling safui xoxowo hã le eme, gake **menye Sprout o**.

Nɔnɔme evee nye siwo wogblɔ le afisia:

1. **Account trɔtrɔ ɖe eme** tso gadzraɖoɖi nya, gaɣaɣla safui, alo nukpɔsafui me
2. **Ga sweep** tso gakotoku si transparent gaɖoƒewo ko wòzã ɣesiaɣi me

### 1) Account trɔtrɔ ɖe eme

1. Ɗe Zkool tso [releases page](https://github.com/hhanh00/zkool2/releases) me eye ʋue
2. Le **Account Manager** (axa si wòna dze egɔme la) dzi la, tsɔ **+** button la ka be nàyi **New Account** screen la
3. Ŋlɔ **Account Name** atsɔ ade dzesi account sia
4. Ɖo **Restore Account?** dɔ. Esia afia safui kple birth height ƒe nyaŋlɔƒewo
5. Ɖe safuiwò ɖe **Key (Seed Phrase, Private Key, alo Viewing Key)** me. Zkool xɔ gadzraɖoɖi nya, Sapling gaɣaɣla safuiwo, transparent extended safuiwo, kple nukpɔsafui siwo wosubɔna. Nukpɔsafui kpɔ nuwo ko eye mate ŋu ana mɔ be nàzã ga o.
6. Ɖo **Birth Height** na account xoxowo. Zkool mescan-a gaɖoɖowo siwo le gaɖoƒe sia gbã o, eya ta zã gaɖoƒe si le xoxo wu gakotoku la ƒe dɔwɔwɔ gbãtɔ ne èka ɖe edzi o. Birth height si le kɔkɔe wu la ate ŋu ana be gaɖoɖo ŋutɔ aɖe afia be mele eme o.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Dzra account la, eye nàsync-e

### Seed trɔtrɔ tso gakotoku bubu me

Ne seed la tso gakotoku si zãna ZIP 316 me, si ZODL (ŋkɔ xoxo Zashi), Zingo, alo zcashd hã le eme la, ɖo **Advanced Options** dɔ, eye dzra **Use Internal Change** dɔ hafi nàdzra ɖo.

ZIP 316 zã internal/change gaɖoƒe bubu. Ne wòtrɔ account siawo ɖe eme, eye mèɖo **Use Internal Change** dɔ o la, change si woɖo ɖe eme ate ŋu aɖe afia be ele eme o, gake ga la le eme.

Nuŋlɔɖo eve bubu le **Advanced Options** te:

- **Extra Passphrase (optional)**, ne gakotoku gbãtɔ zãna passphrase aɖe ko
- **Account Index**, ne gakotoku gbãtɔ xɔ account geɖe le seed ɖeka dzi. Ga la ate ŋu anɔ index bubu me

> **Nuŋlɔɖo eve siawo koe afia ne seed nyaŋlɔɖo si le Key la me sɔ.** Ne nyaŋlɔƒea ƒu, alo gaɣaɣla safui alo nukpɔsafui le eme la, Zkool ɖe **Use Internal Change** kple **H/W Ledger** ko fia. Ɖe seed la gbã, eye nàʋu Advanced Options.

### 2) Ga sweep tso Transparent-Only Gakotoku me

Ne gakotoku alo account xoxo xɔ **transparent ZEC ko**, trɔ account la ɖe eme gbã, di transparent gaɖoƒe siwo woza ɖe geɖe, eye nàtsɔ ga la ayi ɣaɣla gaɖoƒe yeye si le asiwò. Meɖo be gakotoku ƒe ŋkɔ xoxo zãna transparent ko ɣesiaɣi o; product aɖewo tsɔ ɣaɣla kpekpeɖeŋu kpe ɖe wo ŋu le version siwo va emegbe me.

1. Trɔ account la ɖe eme kple mɔ siwo le etsɔme
2. Ʋu account la eye nàyi **Receive Funds** axa la
3. Tsɔ mikpɔkpɔ ƒe glass icon si le top bar la ka (**Find other transparent addresses**). Gakotoku siwo trɔna gaɖoƒe, abe Ledger kple Exodus ene, ɖoa transparent gaɖoƒe geɖe tso seed ɖeka me, eye esia di gaɖoƒe siwo ga le me
4. **Trɔ account la eye nàsync-e emegbe.** Gaɖoƒe siwo wodi vovo la xɔa woƒe gaɖoƒe siwo le eme le scan si va emegbe me ko, eya ta ne mèwɔe o la, afia be sweep la mekpɔ naneke o
5. Yi **Send** axa la. Ga si le eme la ƒe didi la, icon button etɔ̃ le eme. Womeŋlɔ nya aɖeke ɖe wo ŋu o, eya ta ɖo asi ɖe wo ŋu alo ɖo asi ɖe wo ŋu didi atsɔ akpɔ woƒe ŋkɔ:
   - **Shield One** (nukpɔnu si wotsɔ nuŋlɔ la) trɔ transparent gaɖoƒe ɖeka ɖeka
   - **Shield All** (nukpɔnu blibo) trɔ transparent gaɖoƒe sia gaɖoƒe katã le ɖekawɔwɔ me
   - **Unshield All** (lock si wòʋu) wɔ mɔ bubu, ayi transparent gaɖoƒe me

> **Shield Onee le ɣaɣla wu.** Ne ètrɔ gaɖoƒe geɖe le gaɖoɖo ɖeka me la, wòade dzesi amewo katã siawoe nye ame ɖeka ƒe nuwo. Zkool ŋu hã ɖo alesi wɔe fia hafi wòaɖo Shield All dɔ.

6. Kpɔ gaɖoɖo la, eye nàɖo eŋu

Unshield All kpena ɖe eme ne èle ga ɖem yi gatrɔƒe si xɔa transparent gaɖoƒewo ko. Shielding buttonwo koe afia ne ɣaɣla gaɖoƒe le account la me, eye Unshield All koe afia ne transparent gaɖoƒe le eme.

## Zecwallet Lite kple gakotoku xoxowo ƒe ɖoɖo kple Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) megawɔa dɔ fifia o, eye wode repository la ɖe archive me. Seed ƒe nɔnɔme si wòwɔna le eŋu la to vovo tso mɔ si gakotoku yeye zãna ŋu, eya ta ne ède nya ma ɖe gakotoku yeye me la, wòate ŋu agblẽ ga si le Zecwallet Lite ƒe gaɖoƒe siwo wòɖo ɖe edzi la. [Argos](https://argos.sovright.com), si tso Sovright me, nye desktop recovery workspace si wotsɔ wɔe na esia kple nɔnɔme bubu xoxowo ɖoɖo kple wo.

Argos xɔ Zecwallet Lite seed kple gakotoku ƒe faɛliwo, zcashd `wallet.dat`, kple Sapling extended gazazãsafui siwo le ɖekaɖeka me, eye etrɔ transparent, Sapling kple Orchard ga siwo le wo me ɖo. Tso 2.0.0 va yi la, mescan-a alo gazazãa Sprout o: ne gakotoku ƒe faɛli xɔ Sprout recordwo la, Argos eɖoa wo ɖe dzesi, egblɔ NU7 ƒe nu si woatsia la, eye etrɔ safui bubuwo. Argos nye recovery dɔwɔnu, menye gakotoku si nàzã ɣesiaɣi o: kpɔ nuŋlɔɖoɖo gbãtɔwo le teƒe sia, wɔ scan, eye nàtrɔ ga la ayi gakotoku si wosubɔna, si le asiwò.

Least Authority [audited](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) dɔwɔnu la. Recovery ŋutɔ wònya aɖeke mehiã o. Wòate ŋu ana akɔnta ɖe Sovright ŋu, si wòate ŋu aɖe adzɔ le sweep la wɔwɔ me.

> **Meɖo seed ɖe website dzi gbeɖe o.** Argos site la nye download kple [user guide](https://argos.sovright.com/guide.html) ko. Safuiwo le desktop app si woɖo asidede agbalẽ te la me. Wotsɔ BIP-39 checksum kpɔe le teƒe sia. Seed ƒe nyaŋlɔƒea ɖea eɖokui ɖa ne scan la dze. Ame sia ame si ʋu nya ɖe asi na wò be yeatsɔ seed la “akpe ɖe ŋuwò atsɔ axɔ wò ga” la le nu ɖe ŋuwò.

### Hafi nàʋu Argos

1. Ɗe desktop app la tso [official Argos site](https://argos.sovright.com) alo [GitHub releases page](https://github.com/sovright/argos/releases) me. Kpɔ checksum alo asidede agbalẽ te ne woɖe wo ɖe go.
2. Zã **Argos 2.0.0 alo esiwo kɔ ɖe edzi**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) trɔ consensus ƒe ɣeyiɣi na NU7, si transaction ƒe branch si wòatrɔ, expiry kple ɣaɣla dɔwɔwɔ ƒe limitwo hã le eme, eye etɔa sweep siwo lolo wu me ɖe batchwo me. Ame siwo zãna 1.6.1 kple esiwo kɔ ɖe edzi wu la, woatrɔ ɖe yeye hafi woawɔ sweep yeye aɖe. Ne recovery do vlo le build xoxo dzi la, dzra gakotoku ƒe faɛli gbãtɔ kple recovery data xoxowo ɖo: update mewɔa gaɖoɖo si woɖo asidede agbalẽ te xoxo la nɔa dɔ o. Kpɔ gaɖoɖo si nèdzra la ƒe nɔnɔme, eye nàwɔ scan yeye, nàkpɔ proposal la hafi nàwɔ sweep bubu.
3. Wɔ dɔ le machine si mèka ɖe eŋu o. Ɖo disk bliboa ɣaɣla. Meɖe asi ɖe screen share o ne seed, passphrase, alo gazazãsafui le nuŋɔŋlɔ me.
4. Ɖo Unified Address si nàzãe yi la ɖi, tso gakotoku si wosubɔna, si le asiwò, abe [ZODL](https://zodl.com/) ene. Kpɔ gaɖoƒea le gakotoku ma me hafi nàde eŋu ɖe Argos me.

### Seed ɖoɖo

1. Ʋu Argos eye nàtia **I have my 24-word seed phrase**. Seed recovery mehiã gakotoku ƒe faɛli o.
2. Ɖe nya la me, eye nàzi **Validate seed**. Ne egblɔ be seed la sɔ la, zɔ yi edzi.
3. Ŋlɔ **birthday gaɖoɖo ƒuƒoƒe**, alo ɖoɖo si kɔ ɖe ɣeyiɣi si wòbu be woɖo gakotoku la ŋu. Gaɖoƒe xoxo wu wɔa nu ŋutɔ wu, gake edzɔ wu be nàkpɔ gaɖoƒe si le yeye wu ɖo.
4. Le server ƒe kpɔɖeŋuwo te la, zã current-server preset, alo ɖe lightwalletd URLs me. URLs si woɖe gaɖoƒe ɖe edome la, wòatrɔ wo ɖe esiwo le eme la ŋu. Public dɔwɔwɔ ƒe kpɔɖeŋuwo:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ɖe Unified Address si nàzã yi la me.
6. Zi **start scan**. Esia ate ŋu axɔ miniti alo ŋkekewo, etsɔ birthday height la ɖe dzesi. Àte ŋu aɖe account la ɖa, eye nàʋu workspace ma le eme; scan la agawɔ dɔ tso afi si wògblẽ le.
7. Ne scan la wu la, kpɔ ga siwo le eme, adzɔ ƒe xexlẽ, kple teƒe si ga la ayi, eye nàzi **sweep**.

Sweep si wòɖo ɖe go la, wòate ŋu atrɔ o. Dzra gakotoku ƒe faɛli gbãtɔ va se ɖe gaƒuƒoƒo siwo sɔ ŋu la katã sweep, eye gakotoku si nàzã yi la fia ga si nèbu be nàxɔ la. Ne wòwu ɖoɖo la, gblẽ safui xoxowo ɖa, eye meɖo dɔwɔwɔ yeyewo ɖe wo ŋu o.

### Gakotoku ƒe faɛliwo kple safui siwo le ɖekaɖeka me

Le welcome screen la dzi la, **I have a wallet file** kpea Zecwallet Lite faɛli, zcashd `wallet.dat`, alo Sapling extended gazazãsafui siwo le ɖekaɖeka me ŋu. Sprout gazazãsafui siwo le ɖekaɖeka me mate ŋu awɔ sweep fifia o (kpɔ [Sprout notes](#sprout-notes)).

Argos xɔa gakotoku ƒe faɛliwo, eye metrɔ wo ɖoɖo o. Ne wotsɔ encryption ɖo gakotoku la ŋu la, ŋlɔ passphrase la ne wobia; wozãa e le memory me, eye womeŋlɔe ɖe disk dzi o. Kpɔ transparent, Sapling, kple Sprout ƒe safui siwo le eme hafi nàdze scan.

Womexɔa nukpɔsafuiwo na sweep o, elabena mate ŋu ana mɔ na gazazã o.

### Sprout notes

Argos 1.x ate ŋu ascan Sprout notes eye awɔ sweep wo ayi Sapling me. NU7 tsia version 4 gaɖoɖowo, si nye mɔ ɖeka si wòate ŋu atsɔ azã Sprout ga, eya ta [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ɖe Sprout scan kple gazazã ɖa. Gakotoku ƒe import hã le eme la eɖoa Sprout recordwo ɖe dzesi, eye egblɔ mɔ si wotsia la, esi wòtrɔ safui si wosubɔna.

Ne Sprout ga le asiwò la, dzra `wallet.dat`, Sprout gazazãsafui kple checkpoint si ŋu woate ŋu azã ga, si Argos xoxo ŋlɔ, ɖo. ZIP 2003 meɖe Sprout ga ɖa o, eye mɔ si wòate ŋu atsɔ axɔ wo le ŋgɔ la li, gake womedo mɔ aɖeke ɖa o.

## Gaƒuƒoƒo Ironwood me dzidzimeŋu ƒe ga

Esi wò Ironwood (NU6.3) dzudzɔ kple dɔ wɔ 28 July 2026 la, gaƒuƒoƒo Orchard la wòwɔ dɔ na azãɖeɖe ko. Ŋusẽ yeye aɖeke mate ŋu age eme o, eye ŋusẽ si le eme xoxo la do le gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la me yi Ironwood.

Ne wò ga si wò dzidzime la le Orchard la, tsɔe yi Ironwood to **gakotoku si wòwɔ dɔ fifia me migration dɔwɔnu** dzi. Orchard wòwɔ dɔ na doɖeɖe ko le NU6.3 megbe.

Zkool 6.37.0 nye si wòwɔ dɔ fifia le November 12, 2026, eye wòwɔ dɔ kple Ironwood. Zã 6.35.0 alo si keke ɖe edzi: tsɔtsɔ siwo do ŋgɔ la menya NU7 ƒe Mainnet dɔwɔwɔ ƒe ɣeyiɣi (gaɖoɖowo ƒuƒoƒe 3,543,405) o, eye wòwɔ gaɖoɖowo na fɔŋli-NU7 sewo ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Eƒe migreɖoɖo ɖoɖo ƒe ŋugbedodo le ɣaɣla ŋu, gake menye nu si wòɖe gbɔna be yewɔ ZIP 318 ɖoɖo o. Gakotoku bubu siwo wòwɔ dɔ fifia ate ŋu azã ZIP 318 ƒe dzidzɔɖeɖe migreɖoɖo ɖoɖo. Kplɔ gakotoku si wòɖo ɖe wò asime ƒe migreɖoɖo screen kple release notes si wòwɔ dɔ fifia dzi, eye mèɖo ga alo ɣeyiɣi ŋu le wò ŋutɔ ƒe susu me o.

Migreɖoɖo si wòwɔ le dzidzɔɖeɖe me ate ŋu azã gaɖoɖo geɖe, eyata adzɔ blibo la ate ŋu asɔ gbɔ wu gaɖoɖo ɖeka ƒe adzɔ.

> **Migreɖoɖo ƒe ga ƒe nɔƒe ɖe ame sia ame ŋkume.** Esi ŋusẽ le gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la dzi la, ga ƒe nɔƒe kple gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi le ɖoɖonu dzi ɖe ame sia ame ŋkume, gake mɔɖeɖeŋlɔla kple nuxɔla la kpɔa ɣaɣla. Ne ɣaɣla le vevie na wò la, zã gakotoku la me ɣaɣla/migreɖoɖo ɖoɖo si wòwɔ dɔ, eye zã ɣaɣla si le network dzi abe Tor alo ɣaɣla bubu si wòka ɖe edzi le nɔƒe siwo wòle la. Network ɣaɣla ate ŋu aɣla wò IP ƒe kadodo; meɣla ɖoɖonu dzi ga si wòtsɔ yi o.

## Dzidzimeŋu Kɔkɔe kple ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) nye Zingo Labs dzidzimeŋu dɔwɔnu si le dɔwɔwɔ me, si le ŋku ɖe Zecwallet Lite gakotoku filewo kple gakotoku nɔnɔme ƒe migreɖoɖo ŋu fifia. Eƒe README fia dzidzimeŋu siwo di ga ƒe dzidzimeŋu la ɖe **Zingolib** export ɖoɖo dzi fifia, esi ZeWIF ƒe dɔwɔwɔ siwo katã menɔ anyi o la le tsɔtsɔ ɖe edzi.

Bu eŋu abe dɔwɔnu si le dɔ kɔkɔe alo nu si dzɔna le teƒe vovovo me ene, eye mègbugbɔe abe dzidzimeŋu mɔ si wòzãna xaa o. Na Zecwallet Lite seed, gakotoku filewo, zcashd `wallet.dat`, kple gazazãsafui siwo wòzãna le eme ɖekaɖeka la, dze egɔme kple Argos. Kpɔ nyawo si wòɖe le ZExCavator me la le gakotoku si wòɖo dɔe me, hafi nàxɔ ɖe edzi.

## Dzidzimeŋu ƒe dɔwɔwɔ kple dɔwɔla si wòlé seed la o

Ne seed alo safui la bu la, wò ŋutɔ wòwɔ machine dzi ƒe dzidzimeŋu mate ŋu adze egɔme o. Ame aɖewo siwo le nɔnɔme sia me zãa dzidzimeŋu firm siwo wòwɔ dɔ le password siwo wòŋlɔ o, hardware gbegbɔgblɔ, alo disk siwo wòate ŋu axlẽ o la ŋu.

Mɔ sia menye seed si wòle si wòɖo dɔe o ƒe dzidzimeŋu ene o. Mètsɔ seed si wòzãna la na ame aɖeke si gblɔna be ye "dzidzime" wòe na wò o. Afenɔƒe sia ƒe afɔku la dze egɔme geɖe.

[Unciphered](https://unciphered.com) nye firm ɖeka si wɔa dɔ sia le eƒe dɔwɔƒe, eye Wired abe nɔƒe aɖewo ɖe eŋu la. Wole crypto dzidzimeŋu dɔwɔwɔ blibo ŋu, menye Zcash ko ŋu dɔwɔnu o, eye woxɔa fe le dɔ la ta. ZecHub meɖe dzi ɖe dzidzimeŋu firm aɖeke ŋu o. Ne wòyi mɔ sia dzi la, ɖo official domain la ŋu kpɔ wò ŋutɔ, eye bu ame sia ame si dɔa DM na wò gbã la be afenɔƒelae.

Ne seed alo gazazãsafui si wòzãna le asiwò la, dze egɔme kple dzidzimeŋu mɔ si wòwɔ le wò ŋutɔ wò machine dzi, abe Zkool alo Argos ene.

## YWallet mewɔa dɔ fifia o

YWallet nye dzidzimeŋu dɔwɔnu si wòtsɔ ɖo ete le axa sia dzi ɣeyiɣi didi aɖe, eye kplɔɖoɖo xoxo geɖe ɖoa ame ɖe eŋu ha fifia.

Eƒe dɔwɔla gblɔna fifia be YWallet mewɔa dɔ kple Zcash azɔ o le Ironwood ƒe update megbe, eye wòɖoa Zcash zãlawo ɖe **Zkool** si nye eƒe dɔwɔnu yeye si wòwɔ dɔ dzi. Dzra YWallet seed/safui nyawo xoxo, gake mèdzea Zcash migreɖoɖo yeye gɔme le YWallet o.

Ne wòle YWallet me Zcash dzidzimeŋu nyawo xoxo si wòxɔ la, ɖo eƒe dzidzimeŋu ɖe Zkool me to seed/safui mɔ si wòtsɔ ɖo ete la dzi.

## Axa bubu siwo kadodo le wo kple nu sia

- [Gakotoku](/using-zcash/wallets) - gakotoku siwo wòwɔ dɔ fifia kple woƒe Ironwood ɖoɖo, si wòkpe Argos
- [Ironwood](/zcash-tech/ironwood) - nu si update la trɔ kple nu si ta ga migreɖoa
- [Nya Kpui](/using-zcash/memos) - ale si nya kpui siwo wòɣla wòwɔa dɔ
- [Nukpɔsafui](/zcash-tech/viewing-keys) - xleɖeɖe ko si me azãŋusẽ mele o
- [Lightwallet ɣaɣla dzesi ŋɔŋlɔ](/zcash-tech/lightwallet-nodes) - lightwalletd public endpoints siwo wòate ŋu azã Argos
- [Argos zãlawo ƒe kplɔɖoɖo](https://argos.sovright.com/guide.html) - official kplɔɖoɖo si wòva tso Sovright
- [Naomi Brockwell ƒe nyawo tso dzidzimeŋu dɔwɔnuwɔnu ŋu](https://x.com/naomibrockwell/status/2079146521405333526) - Argos kplɔɖoɖo kple nya kpui tso dɔwɔla ŋu dzidzimeŋu ta
