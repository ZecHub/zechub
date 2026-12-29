<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Nuŋlɔɖe Ƒe Axɔ̃"/>
</a>

# Ɖe ZEC tso Sapling

> Nyatakaka aɖe di be woaɖe Sapling ƒe sɔsɔ katã ɖa tso January 12, 2027. Womeɖo nya la ɖe edzi haɖe o. Ne wòle Sapling ZEC, tsɔe yi Ironwood hafi ɣe ma va.

## TL;DR

- **Nukae woɖo ɖe anyi:** woaɖe Sapling gaɖoɖo ɖa ɣeyiɣi aɖe, tso January 12, 2027 va se ɣe quantum recovery nazu dɔwɔwɔ.
- **Woɖo nya la ɖe edzi?** Ao. Advisory poll eve la awu nu le January 5, 2027, eye nukulawo hia be woakpɔ ɖe tɔtrɔ la dzi.
- **Nuka wòle be nàwɔ:** Trɔ wò gakotoku eye tsɔ Sapling ZEC yi Ironwood. ZODL, Zkool, Cake Wallet, Vizor kple Nozy ate ŋu awɔe.
- **Ame kae mele be wòalé ŋku ɖe edzi:** ame sia ame si ƒe kɔkɔeŋɔŋlɔ woɖe tso zcashd, alo kɔkɔeŋɔŋlɔ siwo meɖo tso gadzraɖoɖi nya si le esi o.
- **Nukae esi fia:** Ga home si le dzodzom tso Sapling la nye ame sia ame ƒe nya. Teƒe si wòade le Ironwood me la menye ame sia ame ƒe nya o.

_Keŋkeŋga si woɖo ŋku edzi: December 28, 2026._

## Ɖe wòle Sapling ZEC?

Sapling nye gaƒuƒoƒo ɣaɣla si tso xoxo. Tso ɣe si [NU8](/zcash-tech/nu8) dze egɔme le December 17, 2026, la, ZEC yeye mate ŋu age ɖe eme o, gake ZEC siwo le eme xoxo ate ŋu asɔ̃a wo.

Lé ŋku ɖe eŋu ne nu siawo dometɔ aɖe le eme:

- Èxɔ ZEC le gaɖoƒe ƒe dzesi si dze egɔme kple `zs`
- Wò gakotoku fia Sapling ƒe home, alo nuŋɔŋlɔ si bia be nàtsɔ Sapling sɔsɔwo ayi
- Gakotoku xoxo aɖe, `wallet.dat` ƒe faɛl alo gadzraɖoɖi nya si mèɖe ʋu le ƒe geɖe me

Unified Address (`u1...`) ate ŋu ade Sapling receiver hã, eya ta esia zãzã meɖe eŋu kpɔɖeŋu o. Nyatakaka si wòate ŋu aka ɖe edzi la nye be nàʋu gakotoku la le app si wotrɔ ɖo anyi me eye nàɖe mɔ na wò be wòasynka.

ZEC le Ironwood, Orchard alo gaɖoƒe si nuwo ƒe ʋuʋuɖi le la mele nyatakaka sia me o.

## Nukae woɖo ɖe anyi

Le December 22, 2026, Zcash ƒe dɔwɔƒe 10 [ɖo nyatakaka](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) be woaɖe Sapling ƒe dzodzodze ɖa tso January 12, 2027. Sapling zã elliptic curve ƒe nɔnɔme bubu tso esi Orchard kple Ironwood zã, eye nuŋɔŋlɔ siwo nyanya wu le dɔme wɔwɔ ŋu le nɔnɔme ma me la trɔna kabakaba tso November. Zcash Foundation gblɔ be ye menya dɔme wɔwɔ aɖeke si le edzi fifia o, eye dɔme wɔwɔ siwo wònya la medze be woawɔ fifia o, eya ta ɖeɖe ɖa la nye dzɔdzɔe ɖe ŋgɔ. Sapling ava ʋu ake ne quantum-safe recovery mɔ nazu dɔwɔwɔ.

| Biabia | Ŋuɖoɖo |
| --- | --- |
| Nu la woɖo ɖe edzi? | Ao. Zcash Ƒuƒoƒo ƒe Advisory Panel kple coinholder poll la nye [nyatakakaɖoɖo](https://zfnd.org/the-sapling-pause-poll) eye wua nu le January 5, 2027. Nukulawo hã hia be woakpɔ ɖe tɔtrɔ la dzi. |
| Nu kae ava ne meɖo ɣe ma ŋu o? | Ne woɖe mɔ la ɖa, màte ŋu asɔ̃ Sapling ZEC vase ɣe si gaƒuƒoƒo la ava ʋu ake. Womeɖo ɣeyiɣi si woava ʋu eƒe ŋu o. |
| Recovery ate ŋu akpɔ dzesi le nye ŋu? | Woele mɔ kpɔm be woate ŋu agbugbɔ agaxɔ ga siwo tso software gakotoku siwo zã gadzraɖoɖi nya la me. Kɔkɔeŋɔŋlɔ aɖewo siwo woɖe tso zcashd, abe `z_exportkey` ene, ate ŋu manye amewo ƒe nu o. |

## Gakotoku kae ate ŋu awɔe fifia

| Gakotoku | Sapling yi Ironwood | Ale si |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 alo si wòle edzi (iPhone kple Android) | Ee, le gaɖoɖo ɖeka me | Na wòasynka, ekema dze nu si wòle Home screen la dzi.
Software gakotoku ko. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 alo si wòle edzi | Ee, le ga home suewo me | Ʋu Note Migration. Tia Sapling be wòanye dzodzeƒe, eye Ironwood be wòanye nuɖoƒe. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 alo si wòle edzi | Wòawɔe le eɖokui si | Zã app si wotrɔ ɖo anyi eye wosynka. Button aɖeke mele be nàzi o. |
| [Vizor](https://vizor.cash/) 0.0.73 alo si wòle edzi | Ee, le mɔ ɖeka dzi | Dze nuŋɔŋlɔ si le Home screen la dzi. Menye na Keystone alo Ledger accountwo o. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | Ee, didienu ɖeka ɖeka | Ʋu Sapling tab, zi Shield Sapling eye gbugbɔ wɔe vase ɣe si eƒe aɖeɖe nu. Ehiahia be Zebra node nanɔ, eya ta nu sia de asitsawo ŋutɔ ŋu. |
| Zingo | Nyateƒe o | Zingo PC 3.1.2 kple Zingo mobile 3.1.1 tsɔ Orchard sɔsɔwo ko. |
| YWallet | Ao | Emeɖe mɔ na Zcash o fifia. Ɖo wò gadzraɖoɖi nya ɖe Zkool me. |

Womeɖo nyatakaka ɖe Edge, Unstoppable kple Noir ƒe Sapling ŋu o. Biabia gakotoku ƒe team hafi nàɖo ŋu ɖe wo ŋu.

## Tsɔe yi le afɔɖeɖe afɔɖeɖe

1. **Ɖo nu ƒe akpaɖeɖe ŋgɔ.** Kpɔ egbɔ be wòŋlɔ wò gadzraɖoɖi nya ɖe anyi.
2. **Trɔ wò gakotoku** tso eƒe official website alo app store me. Nɔnɔme siwo tso ŋgɔ na NU8 mate ŋu asɔ̃ ga o.
3. **Na wòasynka blibo.** Gakotoku xoxo ate ŋu atsɔ ɣeyiɣi aɖe. Ne home la susu sue akpa, kpɔ wò [wallet ƒe dzɔdzɔgbe ƒe ŋusẽ](/using-zcash/wallet-birthday-height).
4. **Dze eƒe tsɔtsɔ gɔme** zãa table si le dzi. Xlẽ ga home kple adzɔ hafi nàɖo eŋu.
5. **Lala vase ɣe si woaɖo eŋu.** Ekema kpɔ be wò Sapling ƒe home nye 0 alo bɔbɔe ɖe eŋu. Ga sue aɖewo ate ŋu anɔ megbe ne eƒe asitsatsa le adzɔ la te.
6. **Na gaɖoƒe yeye.** Ɖe mɔ nàgagblɔ wò `zs` gaɖoƒe la: ZEC si le Sapling me xoxo koe ate ŋu afia ga ɖe eŋu.

Mègana wòava se January 11. Gakotoku gã alo xoxo ate ŋu ahiã gaɖoɖo wu ɖeka.

## Wɔe le ɣaɣla me

Tsɔtsɔ si tso Sapling la fia ga home le chain si ame sia ame kpɔ la dzi. Emefia wò gaɖoƒe alo teƒe si ZEC yi le Ironwood me o.

- **Gaɖoɖo ɖeka** nye mɔ kabakaba, gake eɖe ga home blibo la fia le ɣe ɖeka me
- **Ga home suewo le ŋkeke geɖe me** ɖe nu suewo ko fia. Zkool ate ŋu ama ga la na wò
- **Ɖe mɔ nàɖo gaɖoƒe si nuwo ƒe ʋuʋuɖi le ŋu o.** Ga home kple wò home yeye anɔ amewo katã ƒe ŋku me

Ne ɣeyiɣi la bɔbɔ, tsɔtsɔe ɣe ma ŋu sɔ wu maɖe ga la abe ale si wòle la.

## Gakotoku ƒe faɛl xoxo kple kɔkɔeŋɔŋlɔ si woɖe

Dze egɔme le afi sia fɔ̃ ne nya sia wò, elabena recovery ate ŋu makpɔ kɔkɔeŋɔŋlɔ siawo o.

- **zcashd `wallet.dat`, Zecwallet Lite, alo Sapling kɔkɔeŋɔŋlɔ ɖeka:** zã [Argos](https://argos.sovright.com/) 2.1.0 alo si wòle edzi. Edea faɛl alo kɔkɔeŋɔŋlɔ la kpɔa nu si wòkpɔ la eye wòɖoa eŋu ɖe gaɖoƒe si wòtia ŋu. Zã Unified Address yeye tso gakotoku si wotrɔ ɖo anyi me
- **Gadzraɖoɖi nya tso gakotoku xoxo me:** Ɖo eƒe dzesi ɖe Zkool me, ekema zã Note Migration

Zã afɔɖeɖe bliboawo le [Fɔliwo ƒe Xexlẽ](/using-zcash/recovering-funds) me.

## Nɔ dedie

Ɣeyiɣi siwo wowɔna na nuwɔwɔ la yɔa alɔmeŋuɖola.

- Tsɔtsɔ la wɔa le wò gakotoku ŋutɔ me. Ame aɖeke mehia wò gadzraɖoɖi nya be yeakpe ɖe ŋuwò o
- Mèŋlɔ gadzraɖoɖi nya alo kɔkɔeŋɔŋlɔ aɖeke ɖe website dzi o, eye mègana ZEC ame si gblɔ be yeatsɔe ayi na migrate na wò o
- Ɖe gakotokuwo ko tso woƒe official pagewo me

## Nya ƒe dzɔtsoƒe

- [Nyatakaka be woaɖe Sapling ƒe dzodzodze ɖa le January 12 (Zcash Ƒuƒoƒo ƒe Forum)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Sapling ƒe pause poll (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Nuvevi yeye ƒe kpekpeɖeŋu ɖe Sapling ƒe Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 na Android: tɔtrɔŋɔŋlɔ](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL na iPhone: App Store ƒe version ƒe xexlẽme](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool tɔtrɔŋɔŋlɔ](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: Ironwood ƒe migration](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: Sapling ƒe migration](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: Sapling tso Ironwood ƒe source code](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1 ƒe release ŋuti nya](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Màte ŋu aɖe Shield: gakotoku siawo ƒe didienu kple woƒe dzɔtsoƒe](https://canishield.app/sapling), esia ƒe ŋlɔla si ŋlɔ agbalẽ sia kpɔa ŋu

## Nyatakaka siwo kpe ɖe eŋu

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Gaƒuƒoƒo ɣaɣla](/using-zcash/shielded-pools)
- [Fɔliwo ƒe Xexlẽ](/using-zcash/recovering-funds)
- [Gakotokuwo](/using-zcash/wallets)
