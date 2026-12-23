# Zcash Gakotoku ƒe gaŋuɖoɖo

> **NU7 wòɖo dɔ le Mainnet dzi le November 6, 2026 (UTC), le gaɖoɖowo ƒuƒoƒe 3,543,405.** Etsia version 4 gaɖoɖowo ([ZIP 2003](https://zips.z.cash/zip-2003)), eye Sprout gaŋuwo ate ŋu azã le version 4 gaɖoɖowo me ko, eya ta mɔ si wo zãna tsã be woatrɔ le legacy Sprout gaƒuƒoƒo me la megawɔa dɔ azɔ o.
>
> **Sprout le ɣa me fifia.** Dɔwɔnu siwo li la mate ŋu atrɔ Sprout gaŋuwo ayi Sapling, transparent gaɖoƒewo, alo teƒe bubu aɖe o. ZIP 2003 meɖea Sprout gaŋuwo ƒu o, eye ewɔa mɔ na mɔ bubu aɖe si woate ŋu azã le etsɔ me be woaxɔ wo, gake medze ɖoɖo na mɔ sia fifia o. Ne wòle Sprout safuiwo si, lé wo dedie.

Mɔ si wòate ŋu azã be wòaxɔ gaŋuwo la dzɔa ɖe nu si wòle si kple afi si gaŋuwo le la dzi. Gadraɖoɖi nya, gazazãsafuiwo, nukpɔsafuiwo kple gakotoku ƒe faɛlwo mele nu ɖeka o. Gadzraɖoɖi nya ate ŋu adzra gakotoku ƒe safuiwo na gakotoku geɖe, gake mesubna legacy safuiwo alo gakotoku ƒe faɛlwo katã te o. Nukpɔsafui ate ŋu afia ɣaɣla gaɖoɖowo, gake mate ŋu ada mɔ be woazã gaŋuwo o.

## Dedienɔnɔ kple dutoɖo

Ele vevie be usersewo se afɔku siwo le safui siwo me ɣaɣlaɖoɖo le ŋu dɔ wɔwɔ me, eye woalé safui siawo ɖe dedie be ame si meɖe mɔ na o mate ŋu akpɔ wo o. Gaŋuwo ƒe dedienɔnɔ la ɖo ɖe dutoɖo si user la lé ɖe edzi be yeakpɔ yeƒe safuiwo dzi la ŋu. Gaŋuwo xɔxɔ la ɖo ɖe gazazã ŋu mɔɖeɖe nyui kple mɔ si wozãna fifia na gaƒuƒoƒo si gaŋuwo le me. Lé gaŋuwo xɔxɔ ƒe nɔnɔmetata ɣaɣla, eye megaɖe gadzraɖoɖi nya, gazazãsafui alo gakotoku ƒe faɛlwo na ame si wòmeɖoa dzi se o la kpɔ o.

## Dze egɔme kple nu si wòle si

> **Hafi nàdze egɔme:** fɔ̃gblɔ **nu si nèle xɔ ge kple gaŋu xɔxɔ ƒe nɔnɔmetata si wòle si**. Gakotoku yeye ƒe gadzraɖoɖi nya alo gazazãsafui si menye Sprout o, si wozãna fifia la ate ŋu adi restore blibo ko. Nɔnɔmetata xoxo — abe Zecwallet Lite gadzraɖoɖi nya, legacy `wallet.dat`, alo Sapling alo Sprout gazazãsafui si le wo ɖekaɖeka ene — ate ŋu adi gaŋu xɔxɔ ƒe mɔ si wòle si na wo.
>
> Ne wòbu be gaŋuwo le **Sprout** me la, ka ɖe edzi be gazazã ŋu mɔɖeɖe le asiwò hafi nàɖo gaŋu xɔxɔ ŋu dɔ na ɣeyiɣi. `zc...` gaɖoƒe ƒe dzesi alo nukpɔ nɔnɔmetata ko mehe na wo be nàtrɔ gaŋuwo o.
>
> **YWallet mebia dɔ na Zcash le Ironwood megbe o.** Zã **Zkool** na ordinary non-Sprout restore siwo do go kple gadzraɖoɖi nya kple safui siwo wozãna fifia. Zã **Argos** 2.0.0 alo si tso edzi na Zecwallet Lite xɔxɔ, legacy gakotoku ƒe faɛlwo kple Sapling gazazãsafui siwo le wo ɖekaɖeka ene. Sprout gaŋuwo mate ŋu atrɔ tso NU7 va se ɖe fifia o (kpɔ nya si le etsɔ); Argos galea na be woakpɔ Sprout ɖoɖowo le gakotoku ƒe faɛl me, gake mele wo kpɔɖeŋu alo zãzã me o.
>
> Zã tabel si le anyi la ɖe **nu si wòle si nyateƒe la** dzi, menye gaŋu xɔxɔ dɔwɔnu si wòɖo ŋku edzi la dzi o.

| Nu si wòle si | Dze afisia |
| --- | --- |
| Gadzraɖoɖi nya alo **non-Sprout gazazãsafui** si wozãna fifia le gakotoku yeye alo siwo wodo dɔ le wo ŋu le ɣeyiɣi kpui aɖe me, siwo me YWallet Zcash nɔnɔmetata xoxo hã le | [Zkool](#fund-recovery-with-zkool) |
| **Nukpɔsafui ɖeka ko** | Zkool ate ŋu axɔ nukpɔsafui siwo wozãna fifia be woakpɔ nu ko, gake nukpɔsafui mate ŋu ada mɔ na gaŋu xɔxɔ ƒe gazazã o. Di gadzraɖoɖi nya alo gazazãsafui si sɔ kple esia. |
| Zecwallet Lite gadzraɖoɖi nya si wɔna nya 24 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite alo zcashd `wallet.dat`, alo Sapling gazazãsafui si le ɖekaɖeka ene | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Zã [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) alo si tso edzi: eyae nye NU7 release, eye Argos team la bia users siwo zãna 1.6.1 kple siwo xoxo wu be woagbugbɔ wo nu hafi woasweep gaŋuwo yeye. |
| Sprout nɔnɔmetata (`zc...` gaŋuwo le `wallet.dat` me, alo Sprout gazazãsafui) | Dɔwɔnu aɖeke mate ŋu atrɔ esia tso NU7 va se ɖe fifia o; kpɔ nya si le dzigbã la dzi. Lé edzi dedie. Legacy sidecar mɔ si le [full field guide](/research/zec-pool-migration/view) me megawɔa dɔ le Mainnet dzi azɔ o. |
| Gadzraɖoɖi nya alo gazazãsafui si wɔa dɔ o, gake device si wotu, password si wòŋlɔ ŋu o, alo disk si wɔ dɔ o | [Professional recovery](#professional-recovery-when-you-do-not-have-the-seed). Megaɖo gadzraɖoɖi nya alo gazazãsafui si wɔa dɔ na ame si dze eƒe ŋutinya nam o la o. |

## Legacy ɣaɣla gaŋuwo: Sprout, Sapling kple Orchard

Legacy ɣaɣla ZEC ate ŋu adi be woatrɔ wo le gaŋu xɔxɔ ƒe akpa ene. Mɔ la ɖo ɖe ɣaɣla gaƒuƒoƒo si le gaŋuwo me fifia la dzi.

### Mɔ kae sɔ na gaƒuƒoƒo kae

| Wò gaŋuwo le | Mɔ si woatrɔ le eme | Nu si nàwɔ |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (megawɔa dɔ azɔ o) | Tso esime NU7 dze dɔ (gaɖoɖowo ƒuƒoƒe 3,543,405), Sprout gaŋuwo mate ŋu atrɔ le Mainnet dzi o; kpɔ nya si le etsɔ. Lé wò `wallet.dat` alo Sprout gazazãsafui dedie. Argos 2.0.0 ɖe Sprout kpɔɖeŋu kple gazazã ɖa, eye legacy sidecar mɔ la bia version 4 gaɖoɖowo siwo NU7 etsia. |
| **Sapling** | **Sapling → Ironwood** | Sprout xɔxɔ ƒe nɔnɔmetata mehiã o. Zã gakotoku si wozãna fifia si ate ŋu axɔ alo azã wò Sapling account siwo katã le siwò, eye wòawɔ Ironwood gaɖoɖowo. Ironwood ƒe kpekpeɖeŋu ɖeka ko mefia be wòate ŋu axɔ legacy-Sapling o. |
| **Orchard** | **Orchard → Ironwood** | Orchard ɖoɖo na woɖea le eme ko. Zã gakotoku si wozãna fifia, si sɔ kple esia, ƒe Orchard-to-Ironwood mɔ si wòwɔ ɖe eme. Kpɔ [Recovered funds and the Ironwood pool](#recovered-funds-and-the-ironwood-pool). |

### Nyabiase 5 ƒe nuɖoɖo mɔ

1. **Esi nye Sprout?** Gadzraɖoɖi nya ko fia be nàzã gaƒuƒoƒo si do va eme Sapling/Orchard me, menye Sprout o. `zc...` gaɖoƒe ƒe dzesi alo gakotoku si wòrestore si ɖe Sprout gaŋuwo fia la fia Sprout.
2. **Gaŋu xɔxɔ ƒe nɔnɔmetata kae wòle si?** Di `wallet.dat`, computer xoxo alo datadir, `z_exportwallet` ƒe backup, alo Sprout gazazãsafui si wòɖo ɖe eme. `zc...` gaɖoƒe ƒe dzesi ɖeka ko mehe na wo o.
3. **Argos alo legacy sidecar?** Le Sprout ŋu la, wo katã mewɔa dɔ tso esime NU7 o: lé safuiwo, eye nàtsɔ afisia. Na transparent, Sapling alo Orchard gaŋuwo si le `wallet.dat` me, Zecwallet Lite gadzraɖoɖi nya alo faɛl, alo Sapling gazazãsafui si le ɖekaɖeka ene, zã [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 alo si tso edzi.
4. **Ɖe zcashd datadir si wo synchronize, eye woɖe pruning me o la le asiwò xoxo?** Esia hehia na legacy sidecar mɔ la ko. Tɔ node data si wòle si le esime wòeɖe nu ɖa vɔ la ko; ne menye nenema o la, field guide la ɖe snapshot alo nuwɔwɔ tso egɔme ƒe mɔwo fia.
5. **Afikae gaŋuwo ayi?** **Ironwood.** Sprout to Sapling me gbã, elabena gaɖoɖo ɖeka si to kplikpaa tso Sprout me yi Ironwood me la mele o. Megaɖo afɔ le Sapling o.

### ZEC Gaƒuƒoƒo Trɔtrɔ ƒe Field Guide Blibo

Na trɔtrɔ ƒe nyatakaka blibo, si me gaŋu xɔxɔ ƒe mɔwo, sewo, adzɔwo, hardware ƒe nyawo, ɣaɣla nɔnɔmetata, dɔɖoɖo ƒe kuxiwo kple nyatakaka ƒe nɔnɔmetata kpe ɖe eŋu, xle field guide blibo la.

**Version 1.1 · Wotrɔe le September 18, 2026**

[Xle ZEC Gaƒuƒoƒo Trɔtrɔ ƒe Field Guide blibo la le ZecHub](/research/zec-pool-migration/view)

## Gaŋu Xɔxɔ kple Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) nye Zcash si do ɖe YWallet teƒe tso mɔ̃ ƒe ɖoɖoŋlɔla ma ke gbɔ. Ewɔa kpekpeɖeŋu na transparent kple ɣaɣla xɔxɔ mɔ yeye, si me legacy Sapling safuiwo hã le, gake **menye Sprout o**.

Nɔnɔme eve siwo wɔ ɖe afisia:

1. **Gakɔtaŋu gbugbɔ ɖoɖo** tso gadzraɖoɖi nya, private key alo nukpɔsafui
2. **Gaŋuwo sweep** tso gakotoku si zã transparent gaɖoƒewo koe vavã me

### 1) Gakɔtaŋu Gbugbɔ ɖoɖo

1. Ɖe Zkool tso [releases page](https://github.com/hhanh00/zkool2/releases) eye nàʋu
2. Le **Account Manager** (axɔxɔƒe gã la) dzi la, zi **+** button dzi be nàɖo **New Account** screen la dzi
3. Ŋlɔ **Account Name** be wòakpɔ account sia ɖa
4. Ɖe **Restore Account?** dzi. Esia ana key kple birth height ƒe nɔnɔ ƒoƒoawo ava eme
5. Ɖo wò key ɖe **Key (Seed Phrase, Private Key, alo Viewing Key)** me. Zkool xɔa gadzraɖoɖi nya, Sapling secret keys, transparent extended keys, kple nukpɔsafui siwo wozãna fifia. Nukpɔsafui nye nu si wòate ŋu akpɔ nu ko, eye mate ŋu ada mɔ na gazazã o.
6. Na **Birth Height** na account xoxo. Zkool mekpɔ gaɖoɖowo hafi wòɖo height sia o, eya ta ne mènya o la, tia height si de ŋgɔ wu gakotoku la ƒe dɔwɔwɔ gbãtɔ. Birth height si de megbe akpa ate ŋu ana be gaɖoɖowo si le nyateƒe me nàbu be yewo bu.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Dzra account la eye nàsync ena

### Gakotoku bubu ƒe seed restore

Ne seed la tso gakotoku si de ZIP 316 dzi la, si me ZODL (Zashi tsã), Zingo, alo zcashd hã le la, ʋu **Advanced Options** eye nàɖo **Use Internal Change** ɖe dɔme hafi nàdzrae.

ZIP 316 zã internal/change gaɖoƒe bubu. Ne wòrestore account siawo mewɔ **Use Internal Change** o la, ate ŋu ana be change outputs nàbu be yewo bu, togbɔ be gaŋuwo gale afi ma.

Nɔnɔmetata bubu eve le **Advanced Options** te:

- **Extra Passphrase (optional)**, ne gakotoku gbãtɔ la zã esia ɖeko
- **Account Index**, ne gakotoku gbãtɔ la le account geɖe si le seed ɖeka dzi. Gaŋuwo ate ŋu anɔ index bubu aɖe me

> **Nɔnɔmetata eve siawo ava ko ne gadzraɖoɖi nya si sɔ le Key field la me.** Ne field la meƒu o, alo private key alo viewing key le eme la, Zkool fia **Use Internal Change** kple **H/W Ledger** ko. Ɖo gadzraɖoɖi nya la gbã, eye nàʋu Advanced Options.

### 2) Gaŋuwo Sweep tso Transparent-Only Gakotoku me

Ne gakotoku xoxo alo account la le **transparent ZEC ko** si la, restore account la gbã, di transparent gaɖoƒe siwo wozã la katã, eye nàtrɔ gaŋuwo ayi ɣaɣla teƒe yeye si le asi me. Megaɖu dzi be gakotoku ƒe ŋkɔ xoxo la nye transparent-only ɣesiaɣi o; dɔwɔnu aɖewo ɖo ɣaɣla kpekpeɖeŋu le version siwo va eme megbe me.

1. Restore account la kple mɔ siwo le etsɔ
2. Ʋu account la eye nàyi **Receive Funds** page la dzi
3. Zi magnifying glass si le top bar la dzi (**Find other transparent addresses**). Gakotoku siwo trɔa gaɖoƒe, abe Ledger kple Exodus ene, dzraa transparent gaɖoƒe geɖe tso seed ɖeka me, eye esia dia gaɖoƒe siwo le gaŋuwo si
4. **Reset eye nàsync account la emegbe.** Gaɖoƒe yeyewo si wodi la axɔ gaŋuwo ƒe nɔnɔmetata le scan si gbɔna ko me, eya ta ne wòɖe afisia la, ate ŋu ana be wòabu be sweep la mekpɔ nu aɖeke o
5. Yi **Send** page la dzi. Le gaŋuwo nɔnɔmetata gbɔ la, icon button etɔ̃ le. Woŋlɔ nya ɖe wo ŋu o, eya ta dzra mɔ̃ alo lé asi ɖe dzi be nàkpɔ wo ƒe ŋkɔ:
   - **Shield One** (shield si woŋlɔ ɖe ɖo) trɔa transparent gaɖoƒe ɖeka le ɣeyiɣi ɖeka me
   - **Shield All** (shield si yɔ) trɔa nu sia nu tso transparent gaɖoƒe ɖe sia ɖe me ɖe ɣeyiɣi ɖeka me
   - **Unshield All** (padlock si ʋu) wɔa mɔ bubu, ayi transparent gaɖoƒe me

> **Shield Onee nye ɣaɣla mɔ si nyo wu.** Ne wòɣaɣla gaɖoƒe geɖe le gaɖoɖo ɖeka me la, ekplɔa wo ɖoƒe ƒe dzesi si dze ame ɖeka si. Zkool ŋlɔ nu sia ŋu nyawo siawo hã hafi wòazã Shield All.

6. Bu gaɖoɖo la kpɔ eye nàɖo

Unshield All nyo ne wòle gaŋuwo ɖem yi gatrɔƒe si xɔa transparent gaɖoƒewo ko. Shielding buttonwo ava ko ne account la le ɣaɣla gaɖoƒe si, eye Unshield All ava ko ne transparent gaɖoƒe le eme.

## Zecwallet Lite kple gakotoku xoxo xɔxɔ kple Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) megadoa dɔ azɔ o eye woɖe eƒe repository ɖe archive me. Eƒe seed derivation to ɖoɖo bubu si gakotoku yeye zãna la nu, eya ta seed ma ke ƒe agbalẽŋlɔ me le gakotoku yeyewo me ate ŋu aɖu gaŋu siwo le Zecwallet Lite ƒe gaɖoƒe bubuwo me. [Argos](https://argos.sovright.com), tso Sovright gbɔ, nye desktop recovery workspace si woɖo ɖe esia kple gakotoku xoxo xɔxɔ bubuwo ŋu.

Argos xɔa Zecwallet Lite gadzraɖoɖi nya kple gakotoku ƒe faɛlwo, zcashd `wallet.dat`, kple Sapling extended gazazãsafuiwo si le wo ɖekaɖeka ene, eye exɔa transparent, Sapling kple Orchard gaŋuwo tso wo me. Tso version 2.0.0 va yi la, mele Sprout kpɔɖeŋu alo gazazã me o: ne gakotoku ƒe faɛl la le Sprout ɖoɖowo si la, Argos kpɔa wo, ɖe NU7 ƒe ɖoɖo la gɔme, eye exɔa safui bubuwo. Argos nye gaŋu xɔxɔ dɔwɔnu, menye gakotoku si wòzãna gbe sia gbe o: kpɔ nɔnɔmetata ƒe faɛlwo le wò dzi, scan, eye nàsweep ayi gakotoku si wòzãna si le asiwò.

Least Authority [audited](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) dɔwɔnu la. Gaŋu xɔxɔ la mehea adzɔ o. Donate si wòwɔna le wò ŋutɔ dzi la ate ŋu aɖe Sovright ƒe sweep la me.

> **Megaŋlɔ seed le website aɖe me o.** Argos site la nye download kple [user guide](https://argos.sovright.com/guide.html) ko. Safuiwo le desktop app si woɖe asigbee le me. Wogbɔa dzesi BIP-39 ƒe checksum dzi le wò ŋutɔ ƒe mɔ̃ me. Seed field la tutu ɖa ne scan la dze egɔme. Ame sia ame si ɖo nya na wò be nàɖo seed la na ye "be yeakpe ɖe wò ŋu axɔ wò gaŋuwo" la le fetu wò.

### Hafi nàʋu Argos

1. Ɖe desktop app la tso [official Argos site](https://argos.sovright.com) alo [GitHub releases page](https://github.com/sovright/argos/releases). Ne checksum alo asidede agbalẽ te ɖe eme la, kpɔ wo nyuie.
2. Zã **Argos 2.0.0 alo si tso edzi**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (November 13, 2026) trɔa gbegbɔgblɔ ɖi ɣeyiɣi nɔnɔmetata na NU7, si me transaction branch ƒe tia, expiry kple shielded action ƒe sewo kpe ɖe eŋu, eye etsɔa sweep gãwo wɔa wo ɖoɖo ɖe batches me. Users siwo zãna 1.6.1 kple siwo xoxo wu la, ele be woagbugbɔ wo nu hafi woawɔ sweep yeye aɖe. Ne gaŋu xɔxɔ dɔ siwo wòwɔ le version xoxo me tu le afã la, lé gakotoku ƒe faɛl gbãtɔ kple gaŋu xɔxɔ data xoxo la: nu yeye dzraɖoɖo mewɔa be gaɖoɖo si woɖo asigbee tsã le mɔ se me o. Bu gaɖoɖo siwo wòdzra la ƒe nɔnɔmetata kpɔ, eye emegbe wɔ scan yeye eye kpɔ proposal la nyuie hafi nàgbugbɔ sweep.
3. Wɔ dɔ le mɔ̃ si wòɖoa dzi se dzi. Dzidze kple full-disk encryption. Megaɖo screen share o le esime gadzraɖoɖi nya, passphrase alo gazazãsafui le ŋku me.
4. Dzra destination Unified Address si tso gakotoku si wòzãna si le asiwò, abe [ZODL](https://zodl.com/) ene. Ka ɖe gaɖoƒe la dzi le gakotoku ma me hafi nàɖoe ɖe Argos me.

### Seed xɔxɔ

1. Ʋu Argos eye tia **I have my 24-word seed phrase**. Seed xɔxɔ mehiã gakotoku ƒe faɛl o.
2. Ɖo gadzraɖoɖi nya la me eye nàzi **Validate seed**. Ne egblɔ be seed la nyo la, yi edzi.
3. Ŋlɔ **birthday block height**, alo ɣeyiɣi si wòbu be woɖo gakotoku la ɖe teƒe si de eŋu wu. Height si de ŋgɔ la wɔa dɔ sesẽ wu, gake enye dedie wu to ŋkuɖoɖo si va megbe akpa nu.
4. Le server ƒe kpɔɖeŋuwo te la, zã current-server preset, alo ŋlɔ lightwalletd URLs. Wotsɔ comma da URLwo dome, eye wozã wo ɖoɖo me. Public nyabiasewo:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Ɖo destination Unified Address la me.
6. Zi **start scan**. Esia ate ŋu axɔ minutes alo ŋkeke geɖe ɖe birthday height la nu. Àte ŋu aɖe emegbe agbugbɔ workspace ma ʋu; scan la agbugbɔ adze afi si wòtu le.
7. Ne scan la wu la, kpɔ gaŋuwo, adzɔ ƒe estimate kple destination la, eye nàzi **sweep**.

Ne wòbroadcast sweep la la, megbɔna o. Lé gakotoku ƒe faɛl gbãtɔ va se ɖe esime wòwɔ sweep le gaƒuƒoƒo siwo katã le asiwò ŋu, eye destination gakotoku la fia gaŋu siwo wòbu be yeava la. Ne gaŋu xɔxɔ la wu la, ɖe legacy secretwo ɖa eye megaɖe wo azã na dɔwɔwɔ yeye o.

### Gakotoku ƒe faɛlwo kple safui siwo le wo ɖekaɖeka ene

Le welcome screen la, **I have a wallet file** ɖe Zecwallet Lite file, zcashd `wallet.dat`, alo Sapling extended gazazãsafui siwo le wo ɖekaɖeka ene ŋu. Sprout gazazãsafui siwo le wo ɖekaɖeka ene mate ŋu asweep wo azɔ o (kpɔ [Sprout notes](#sprout-notes)).

Argos xɔa gakotoku ƒe faɛlwo eye mewɔa wo ŋu nu aɖeke o. Ne wode gakotoku la ɣaɣla la, ŋlɔ passphrase la ne wobiabia; wozãa le memory me, eye meŋlɔa ɖe disk dzi o. Bu transparent, Sapling kple Sprout key xexlẽwo kpɔ hafi nàdze scan.

Woxɔa nukpɔsafuiwo na sweep o, elabena mate ŋu ada mɔ na gazazã o.

### Sprout didienuwo

Argos 1.x ate ŋu akpɔ Sprout didienuwo eye asweep wo ayi Sapling me. NU7 etsia version 4 gaɖoɖowo, si nye mɔ ɖeka pɛ si wòate ŋu azã be woazã Sprout gaŋuwo, eya ta [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) ɖe Sprout kpɔɖeŋu kple gazazã ɖa. Gakotoku ƒe agbalẽŋlɔ galea be wòakpɔ Sprout ɖoɖowo eye aɖe ɖoɖo la gɔme le esime wòxɔa safui siwo wozãna fifia.

Ne Sprout gaŋuwo le asiwò la, lé `wallet.dat`, Sprout gazazãsafui kple checkpoint si wɔa dɔ si gakotoku xoxo Argos ɖo la. ZIP 2003 meɖea Sprout gaŋuwo ƒu o, eye eɖea mɔ na be woate ŋu akpɔ mɔ bubu aɖe le etsɔ me, gake woɖo ɖoɖo na mɔ aɖeke fifia o.

## Gaɖoɖoŋuwo siwo xɔe eye wogblẽe ɖe Ironwood gaƒuƒoƒo la me

Esi Ironwood (NU6.3) ƒe yeyewɔwɔ la dze dɔ wɔ geɖe le 28 July 2026 la, Orchard gaƒuƒoƒo la nye ga si wòate ŋu azã ko. Gakɔta yeye aɖeke mate ŋu age eme o, eye ga si le eme xoxo la do le gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la me yi Ironwood.

Ne wò ga si wogblẽe ɖe wò si me la le Orchard me la, tsɔe yi Ironwood me to **gakotoku si wòzãna fifia ƒe yeyewɔwɔ ƒe mɔ si wòŋlɔ ɖe eme** me. Orchard ƒe mɔ si wòate ŋu ato do le eme ko le NU6.3 megbe.

Zkool 6.37.0 nye yeyewɔwɔ si wozãna fifia tso November 12, 2026, eye wòate ŋu azã Ironwood. Zã 6.35.0 alo esi wòto ɖe edzi: ŋgɔgbe ƒe yeyewɔwɔwo menya NU7 ƒe Mainnet ƒe dɔ wɔ geɖe ƒe ƒeƒe si nye gaɖoɖowo ƒuƒoƒe 3,543,405 o, eye ta la, wòawɔ gaɖoɖowo ɖe NU7 ƒe se xoxowo ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)) nu. Eƒe gaɖoɖoŋu ŋutɔ wɔ ɣaɣla ŋu dɔ, gake menye nu ɖeka si nye ZIP 318 ƒe sewo dzi wɔwɔ o. Gakotoku bubu siwo wozãna fifia ate ŋu azã ZIP 318 ƒe mɔ si wɔa dɔ le akpa akpa me. De ŋku ɖe yeyewɔwɔ ƒe screen si le gakotoku si wòde ɖe wò dɔwɔnu dzi la me kple eƒe release notes ŋu, eye mèwɔ gaƒe nɔƒe alo ɣeyiɣi ŋuti ŋutinya si wòŋlɔ ɖe wò ŋutɔ o.

Gaɖoɖoŋu si wɔa dɔ le akpa akpa me ate ŋu azã gaɖoɖowo geɖe, eye ta la adzɔ ƒe kɔkɔe ate ŋu atsɔ ɖe gaɖoɖo ɖeka ŋu.

> **Yeyewɔwɔ ƒe gaƒe ƒe nɔnɔme nye ŋuɖoɖoɖe.** Ne gaƒe la to gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la me la, gaƒe la kple gaɖoɖowo ƒuƒoƒe ƒe ƒeƒe le ɖoɖonu dzi ƒe nɔnɔme, evɔ gaɖoƒe ƒe dzesi si tsɔ ga la dɔ kple esi xɔe la le ɣaɣla me. Ne ɣaɣla wɔ ŋu la, zã gakotoku la ƒe yeyewɔwɔ ƒe mɔ si wɔa dɔ le ɣaɣla me alo akpa akpa me, eye zã network ƒe ɣaɣla si le ŋu, abe Tor alo ɣaɣla ƒe mɔ bubu si wòkaka ɖe edzi ene, le teƒe si wòle be wòazãe. Network ƒe ɣaɣla ate ŋu aɣla wò IP ƒe kadodo; mèɣla gaƒe ƒe nɔnɔme si le ɖoɖonu dzi o.

## Gaƒe ƒe Ɖeɖeɖe Kɔkɔe kple ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) nye Zingo Labs ƒe gaƒe ƒe ɖeɖeɖe ƒe dɔwɔwɔ si wòle fifia, eye eƒe dɔ ŋutɔ tsɔ ŋku ɖe Zecwallet Lite gakotoku ƒe faɛlwo kple gakotoku ƒe nɔnɔme ƒe trɔtrɔ ŋu. Eƒe README la ɖe gaƒe ƒe ɖeɖeɖe la wɔnɔla ŋu fia fifia be wòazã **Zingolib** export ƒe mɔ, esi wòle ZeWIF ƒe kpekpeɖeŋu kɔkɔe ŋuti dɔ wɔm.

Bu eŋu abe dɔwɔnu si dɔwɔwɔ nyo na dɔwɔla siwo lɔ̃a dɔ kɔkɔe alo teƒe si dɔwo me dzɔna geɖe ene, eye mèbu eŋu abe gaƒe ƒe mɔ si wozãna le gɔmedzedzea me o. Na Zecwallet Lite ƒe seŋuŋlɔwo, gakotoku ƒe faɛlwo, zcashd `wallet.dat` kple gazazãsafui siwo ŋutɔ zãna le dɔwɔnu ɖeka me la, te kpɔ Argos gbã. Ɖo kpɔɖeŋu ɖe nu siwo woxɔ le ZExCavator ŋu le gakotoku si wòle dɔ wɔm la me hafi nàde ŋu ɖe wo ŋu.

## Gaƒe ƒe ɖeɖeɖe kple dɔwɔla si wòle seŋuŋlɔ la

Ne seŋuŋlɔ alo safui la bu la, wò ŋutɔ wò subɔwɔwɔ mate ŋu dze o. Ame aɖewo siwo le nɔnɔme sia me la zãa gaƒe ƒe ɖeɖeɖe ƒe dɔwɔƒe siwo wɔa dɔ le seŋuŋlɔŋuŋlɔ, dɔwɔnu ƒe gbegblẽ, alo disk siwo mate ŋu woaxlẽ o ŋuti.

Mɔ sia menye seŋuŋlɔ si wòle asime la ƒe ɖegblẽɖeɖe kple nu ɖeka o. Mètsɔ seŋuŋlɔ si dɔa dɔ na ame si gblɔ be ye "aɖe gbe" na wò la o. Dɔwɔwɔ vɔ̃ siwo le dɔ sia teƒe la nyo geɖe.

[Unciphered](https://unciphered.com) nye dɔwɔƒe ɖeka si wɔa dɔ sia le ye ŋutɔ ƒe dɔwɔƒe, eye wogblɔ eŋu le teƒewo abe Wired ene. Wo nye crypto ƒe gaƒe ƒe ɖeɖeɖe ƒe dɔwɔƒe si wɔa dɔ geɖe, menye Zcash ƒe dɔwɔnu ko o, eye woxɔa ga le dɔ sia ta. ZecHub medoa ŋusẽ dɔwɔƒe aɖeke si ɖea gaƒe o. Ne èɖo ŋu le mɔ sia dzi la, kpɔ dɔwɔƒe ƒe domain si le nyateƒe me la ŋu kpɔe, eye bu ame sia ame si dɔa DM na wò gbã la abe fiaƒoƒola ene.

Ne seŋuŋlɔ alo gazazãsafui si dɔa dɔ le asime la, dze egɔme kple gaƒe ƒe mɔ si wò ŋutɔ ate ŋu adɔ, abe Zkool alo Argos ene, le wò ŋutɔ wò mɔ̃ dzi.

## YWallet megale dɔ wɔm o

YWallet nye gaƒe ƒe dɔwɔnu si wodoa ŋu na le axa sia dzi zi geɖe, eye dɔwɔƒe xoxowo geɖe gale ɖoɖo eŋu fifia.

Eƒe mɔ̃ ƒe ɖoɖoŋlɔla la gblɔ fifia be YWallet megakpɔa Zcash dzi o tso Ironwood ƒe yeyewɔwɔ megbe, eye wòle Zcash wɔnɔla la ɖem ɖe **Zkool** ŋu, esi nye dɔwɔnu yeyea si wòle dɔ wɔm. Dzra YWallet ƒe seŋuŋlɔ/safui ƒe nɔnɔme xoxowo ɖo, gake mèdze Zcash ƒe trɔtrɔ yeye aɖeke gɔme le YWallet me o.

Ne Zcash ƒe gaƒe ƒe nɔnɔme le asime tso YWallet la, ɖeɖe eƒe gaƒe ɖe eme le Zkool me, to seŋuŋlɔ/safui ƒe mɔ si wòasubɔ le etame la dzi.

## Axawo siwo kadodo le wo dome

- [Gakotokuwo](/using-zcash/wallets) - gakotoku siwo le dɔ wɔm kple woƒe Ironwood ƒe nɔnɔme, kpe ɖe Argos ŋu
- [Ironwood](/zcash-tech/ironwood) - nu siwo yeyewɔwɔ la trɔ kple nu si ta gaƒewo trɔna
- [Nya kpuiwo](/using-zcash/memos) - ale si nya kpui siwo ŋlɔ ɣaɣla me wɔa dɔ
- [Nukpɔsafuiwo](/zcash-tech/viewing-keys) - xexlẽ ko ƒe mɔ si me zazã ƒe ŋusẽ mele o
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - lightwalletd ƒe mɔzãɖeƒewo si Argos ate ŋu azã
- [Argos wɔnɔla ƒe dɔwɔwɔɖeƒe](https://argos.sovright.com/guide.html) - dɔwɔwɔŋuɖoɖo si tso Sovright
- [Naomi Brockwell le gaƒe ƒe dɔwɔnuwo ŋu](https://x.com/naomibrockwell/status/2079146521405333526) - Argos ƒe dɔwɔwɔŋuɖoɖo kple nya kpui aɖe le dɔwɔla ƒe gaƒe ƒe ɖeɖeɖe ŋu
