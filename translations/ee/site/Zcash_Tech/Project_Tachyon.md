<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Project Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## Nudzɔdzɔ

- Ɣaɣla [shielded] gakotoku si le mɔ̃ dzi egbea la le blockchain [blockchain] ƒe akpa gã aɖe ƒe nuŋlɔɖi ƒe ɣaɣlaŋlɔŋlɔ dzɔ ge le be yeakpɔ eƒe fexexe. Esia nye nu vevi si ta ɣaɣla ƒe nusync didi.
- Tachyon trɔa esia ɖo **ɣaɣla me sync**: Gakotoku la xɔa nu si wòhiã, eye mewɔa blockchain blibo ƒe ŋuɖoɖo o, eye meɖea nu na server be yeanya blockchain ƒe akpa si wòdi o.
- Eya hã tsɔa fexexe ƒe nyatakaka tso blockchain la me, eye wòde wo ɖe fexexe ƒe biabia la me; esia na protocol la bɔbɔe, eye wòtsɔ dɔdeasi geɖe na gakotokuwo.
- Esi nye proposal ko, menye nu si wòwu dɔ eye woɖo ɖe mɔ̃ dzi o, eye ehiã dɔwɔwɔ ƒe ŋusẽ si le Sapling upgrade la tɔgbi.

## Nukae Tachyon doa ɖo

Zcash ɣaɣlaa ame siwo fexexe la le wo ŋu. Esia nye eƒe taɖodzinu ŋutɔ, eye wòna nya sesẽ aɖe: Ne ame aɖeke mate ŋu anya ame si fexexe aɖe nye tɔ o la, aleke wò gakotoku ŋutɔ akpɔ wò tɔwo?

Le Bitcoin me la, esia bɔbɔe. Gaɖoƒe ƒe dzesiwo le amewo katã ƒe ŋkume, eye ta la gakotoku ate ŋu abia server be "Nukae woɖo ɖe gaɖoƒe ƒe dzesi sia?" eye wòaxɔ ŋuɖoɖo. Ɣaɣla gakotoku Zcash mate ŋu abia biabia sia o, elabena abiaɖeɖe la afia nu si ɣaɣla gaƒuƒoƒo la di be wòɣaɣla.

Eya ta Zcash wɔa nu bubu. Ame si ɖoa ga la ɣaɣla fexexe ƒe nyatakaka, eye wòtsɔ de gaɖoɖo la me. Emegbe wò gakotoku la dzroa gaɖoɖowo siwo le ɖoɖonu la dzi, eye wòle kpekpeɖeŋu be yeaɣla wo ɖesiaɖe. Kpekpeɖeŋu siwo katã le eŋu la, akpa gãtɔ mewɔa dɔ o, eye kpekpeɖeŋu fewo siwo wɔ dɔ la nye wò fexexe. Esia woyɔna be **ɣaɣlaŋlɔŋlɔ ƒe dodokpɔ**. Eɣla nu, eye eƒe nyateƒe le eme, gake wòle didi.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Nya sesẽ lae nye nu si dɔwɔwɔ la ɖo ŋu. Wò gakotoku ƒe dɔwɔwɔ ƒe asixɔxɔ ɖo ɖe ɖoɖonu la ƒe lolome ŋu, menye fexexe si wòxɔ la ƒe xexlẽme ŋu o. Ame si mewɔ fexexe aɖeke xɔ kpɔ o la, ewɔa dɔ sue aɖe ko wu ame si xɔa wo gbe sia gbe. Le esi Zcash dzia la, esia wòwɔa nu sesẽ na ame sia ame. Le proposal la ƒe nya me, "menye nu si ate ŋu akpɔ dziyiyi o."

## Nukae Tachyon trɔna

Tachyon tsɔa nya la ɖo eƒe gɔme: Etsɔa blockchain la me be wòanye mɔ si zãna tsɔa fexexe ƒe ɣaɣla nyatakaka.

Le esia teƒe la, nyatakaka si wòhiã la zɔa kple fexexe ƒe biabia la, le mɔ bubu dzi. Fexexe ƒe biabia, URI alo QR code la tsɔa nyatakaka si wotsɔ ɣaɣla de gaɖoɖo me tsã la. Sean Bowe gblɔna be esia nye **fexexe siwo zɔa le mɔ bubu dzi** ƒe ŋuɖoɖo le Zcash ɣaɣla protocol me zi gbãtɔ. Ne ɖoɖonu la megakpɔa nyatakaka sia o la, wò gakotoku la mehiã be wòadzro eŋu o, eye ɣaɣlaŋlɔŋlɔ ƒe dodokpɔ ƒe kuxi la bu.

Wò gakotoku la hiã hã be yeanya ɖoɖonu ƒe nɔnɔme si le fifia, be wòate ŋu aɖo fexexe. Esia nye ɖoɖo la ƒe akpa evelia, **ɣaɣla me sync**: Mɔ si dzi gakotoku ate ŋu axɔ nu siwo wòhiã pɛpɛɛpɛ, eye meɖea nu na server be wòanya nu siwo wòbia o.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Nu si wòanɔ na ame si zãa gakotoku

- **Sync ƒe ɣeyiɣi megadzia kple ɖoɖonu la o.** Ɣeyiɣi si wò gakotoku la zãna be wòatsɔ nu siwo bu la ava la adzɔ kple wò dɔwɔwɔ, menye Zcash ƒe lolome o.
- **Fexexe awɔ dɔ abe ŋɔli aɖe nana ame bubu ene.** Fexexe ƒe biabia la tsɔa nu si amesi xɔa fexexe la hiã vɛ, eya ta ame si ɖoa ga la kple amesi xɔa la ƒe dzɔdzɔme kpena wu le fifia.
- **Gakotokuwo awɔ dɔdeasi geɖe.** Esi ɖoɖonu la megakpɔ wò fexexe ƒe nyatakaka si wotsɔ ɣaɣla wɔwɔe la ƒe copy o la, ne wò gakotoku ƒe data bu la, eƒe nya vevi wu. Gakpɔɖeɖe kple nu si dzi wògatrɔna la trɔ tso protocol ƒe dɔwɔwɔ me, eye wòzu nu si gakotoku software la wɔ be wòawɔ dɔ nyuie.
- **Nu siwo wònya la dometɔ aɖewo atɔ.** Tachyon ɖea key diversification, viewing keys kple fexexe ƒe gaɖoƒe dzesiwo ɖa tso protocol si le gɔmedzedze la me, eye wòɖe wo ɖe gakotoku ƒe layer la me. Esia nye proposal la ƒe akpa veviwo dometɔ ɖeka, eye wole eŋu dɔ wɔm fifia hã.

## Nukae va dzɔ tso proposal la vɔ

| Ɣeyiɣi | Dzɔdzɔme |
|---|---|
| April 2, 2025 | Sean Bowe ɖe proposal la ɖe go, [Tachyon: Scaling Zcash with Oblivious Synchronization](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| May 15, 2025 | Nuŋlɔɖe si kplɔe ɖo, [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/), dzroa consensus kple protocol ƒe nya ɖeɖe |
| July 2026 | [Zakura](/zcash-tech/zakura-node), ɣaɣla dzesi ŋɔŋlɔ blibo si Tachyon kple Valar Group tiame wɔe la, wodee ɖe mɔ̃ dzi |
| September 17, 2026 | Ɖoɖo siwo wode kpe ɖe NU7 ŋu la meɖe Tachyon o ([ZIP 259](https://zips.z.cash/zip-0259)) |
| September 28, 2026 | Udon, nu si wotsɔ wɔ ɖe Tachyon ŋu gbã la, wodee ɖe Zakura Common, ɣaɣlaŋlɔŋlɔ ƒe laibibi si wotsɔna le wo dome la me ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| November 6, 2026 | NU7 wòva dɔ wɔ le gaɖoɖowo ƒuƒoƒe 3,543,405 dzi, kple gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi si wotsɔna 25-second, eye mewɔ gaɖoɖo ƒe nɔnɔme yeye aɖeke o ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

CoinDesk ƒe nyaŋlɔɖe tso Udon ƒe ɖeɖe go ŋu ɖo ŋu le eƒe mɔwɔwɔ ƒe didi ŋu: Egblɔ be Udon meɖea Tachyon ƒe ŋusẽ fia o, eye mɔ̃ ƒe sewo trɔtrɔ la hiã dɔwɔwɔ bubu kple ɣaɣlaŋlɔŋlɔ ƒe kpɔkpɔ hafi wòate ŋu asusɔ be woaɖo eƒe activation. Nyaŋlɔɖe ma gblɔ hã be taɖodzinu si le ɖe edzi la, si Sean Bowe kple Dev Ojha ɖo la, nye fexexe ɣaɣla 50,000 wu le sekan ɖeka me.

Le BigGo Finance ƒe nyagblɔɖi aɖe si ɖo ŋu le Bowe kple Ojha ƒe nya ŋu, si nye nyatakaka siwo wòxɔ tso mɔ bubu aɖe me, ɖoɖo la le akpa etɔ̃: ɖaseɖigbalɛ siwo wògatrɔna be ɣaɣla dzesi ŋɔŋlɔ la nakpɔ ɖaseɖigbalɛ ɖeka le gaɖoɖowo ƒuƒoƒe ɖesiaɖe ta, esia teƒe ɖaseɖigbalɛ ɖeka ɣaɣla gaɖoɖo ɖesiaɖe ta; gaɣaɣla ɖeɖe dzesi ƒe xexlẽdzesiwo ƒe bɔbɔe; kple private information retrieval be gakotokuwo nakpɔ woƒe fexexe, gake meɖe nu na ame aɖeke be wòanya fexexe siwo nye wo tɔ o. Bu esia ɖe taɖodzinu ƒe ŋutinya ene, menye ɖoɖo ƒe nɔnɔme ene o.

## Dzroɖeɖe bɔbɔe na nuŋlɔla siwo de nu me

Tachyon ŋu wogblɔna be enye trɔtrɔ si megana nu siwo wòwɔ dɔ xoxo la naɖe dɔ o, le Orchard protocol me. Woate ŋu aɖo eƒe dɔwɔwɔ abe mɔ̃ ƒe sewo trɔtrɔ ene le Orchard gaƒuƒoƒo si le fifia la me, alo wòanye gaƒuƒoƒo ɣaɣla bubu si woakpɔ to [turnstile](/zcash-tech/the-turnstile) dzi, mɔ si Zcash zãna le Ironwood ŋu. Tiatia la trɔa dɔwɔwɔ ƒe ɖoɖo, menye nuwɔwɔ la ƒe nɔnɔme o.

Ewɔa nu geɖe siwo tso Orchard me: RedPallas ƒe key re-randomization, homomorphic value commitments kple binding signatures, kple key structure si me wòwɔ akpa akpa, si na mɔ̃ ate ŋu atsɔ ɖaseɖigbalɛ wɔwɔ de ame bubu asi, gake mele spend ƒe ŋusẽ na ame ma o.

Dziyiyi ƒe dɔ la zãa **ɖaseɖigbalɛ-kplɔ data**, mɔ si me data zɔa kple eƒe nyateƒe ƒe ɖaseɖigbalɛ, ale be ne wokakae kple ɖaseɖigbalɛ-kplɔ data bubu la, nu si wòtsɔna la xɔa ɖaseɖigbalɛ siawo, eye wòtsɔa wo kpe ɖe edzi. Esiae na mɔ be dɔ siwo woɖo kpɔ ɖe edzi geɖe ate ŋu aɖe ɖe nu sue aɖe me, eye wòate ŋu akpɔ eƒe nyateƒe kabakaba. Halo, si tiame si wɔ Zcash kpɔe la, eyae na ɖaseɖigbalɛ-kplɔ data ƒe zãzã zu nu si ate ŋu awɔ dɔ kple eŋu.

Akpa etɔ̃lia nye **ɣaɣla gaɖoɖo ƒuƒoƒo**, si trɔa mɔ si dzi wokpɔa nu siwo trɔna le ɣaɣla nɔnɔme me, eye wòwɔa nu bubuwo hã na mɔ si dzi asidede ƒe dɔwɔwɔ wɔna.

## Afikae dɔ la le

Tachyon nye **proposal, menye nu si wòwu dɔ eye woɖo ɖe mɔ̃ dzi o**. Woyɔe be enye NU7 ƒe asiɖeɖe aɖe, gake NU7 le dɔ wɔm fifia, eye eƒe nuwo bubu: gaɖoɖowo ƒuƒoƒe siwo ƒe ɣeyiɣi nye 25-second, gaɖoɖowo ƒe adzɔwo ƒe akpa yeye, kple version 4 gaɖoɖowo ƒe nuwuwu. Womeɖo activation ƒe ŋkeke aɖeke na Tachyon o, eye proposal la ŋlɔla gblɔna be enye ɖoɖo si ate ŋu awɔ dɔ, eye wòhiã dɔwɔwɔ ƒe ŋusẽ si sɔ kple Sapling, kple nya sesẽ aɖewo si woɖe ɖe megbe tso eŋu.

Dɔ siwo kpena ɖe eŋu la le ŋkume xoxo. [Zakura](/zcash-tech/zakura-node) ɖea mɔ̃ ƒe trɔtrɔ aɖewo fia, eye [private information retrieval](/zcash-tech/private-information-retrieval) ƒe dzroɖeɖe la di be wòakpɔ mɔ bubu aɖe tsɔ aɖo gakotoku ƒe ŋuɖoɖo ƒe kuxi ma ŋu.

## Nya siwo amewo dea asi le

- **Tachyon medɔa dɔ le mɔ̃ dzi fifia o.** Gakotoku aɖeke me zãa eŋu egbea o, eye mɔ̃ ƒe sewo trɔtrɔ aɖeke meɖo eŋu dɔ o.
- **Tachyon mele NU7 me o.** NU7 va dɔ wɔ le November 6, 2026, gake mele eme o. Esi wɔa dɔe nye gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi siwo le sue, adzɔ ƒe trɔtrɔ, kple version 4 gaɖoɖowo ƒe nuwuwu.
- **Tachyon menye nu si sɔ kple Ironwood o.** Ironwood va dɔ wɔ le July 2026, eye wòde ta ɖe Orchard gaƒuƒoƒo kple turnstile ŋu. Tachyon nye proposal bubu si va ɖo emegbe, eye wòle dziyiyi ŋu.
- **Tachyon menye ɣaɣla ƒe ɖeɖeɖe o.** Taɖodzinu nye be woaɖe ɖoɖonu la ƒe ame mate ŋu akpɔ wo dometɔwo ƒe nɔnɔme ɖeɖe o la ɖe asi, eye woaɖe dziyiyi ƒe asixɔxɔ ɖa, menye be woatsɔ ɣaɣla atsɔ nɔnɔme yeye si gblẽna le kabakaba o.
- **zk-SNARK ƒe kpɔkpɔ nye nu si mezu dɔwɔwɔ ƒe kuxi o.** Proposal la gblɔe ɖe dzesi me be nu si wòwɔa dɔ vivi la nye mɔ si dzi gakotokuwo kpɔa nɔnɔme si wòwɔa dɔ kple eŋu la, menye ɖaseɖigbalɛ ƒe kpɔkpɔ ƒe asixɔxɔ o.
- **Udon menye Tachyon o.** Enye nu siwo wotsɔ wɔna na Tachyon la dometɔ ɖeka, eye wodee ɖe software si amewo katã zãa la me kaba. Ewɔa nu aɖeke na mɔ̃ ƒe nɔnɔme ƒe trɔtrɔ o.

## Nyagɔmeɖeɖe

| Nya | Gɔmeɖeɖe |
|---|---|
| Ɣaɣlaŋlɔŋlɔ ƒe dodokpɔ | Be wòadzro gaɖoɖo ɖesiaɖe ŋu ale be yeakpɔ wo siwo wotsɔ ɖo ɖe wò ŋu |
| ɣaɣla nyatakaka ƒe ɖoɖo le gaɖoɖo me | Be woaɖe fexexe ƒe ɣaɣla nyatakaka ɖe gaɖoɖo la me le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu me, abe si Zcash wɔna fifia ene |
| Fexexe si zɔa le mɔ bubu dzi | Be woatsɔ fexexe ƒe nyatakaka na ame si ɖoa ga la kple amesi xɔa la ƒe ŋutɔ, menye to ɖoɖonu la dzi o |
| ɣaɣla me sync | Be gakotoku la axɔ ɖoɖonu ƒe data si wòhiã, eye meɖe nu afia ame si wòbia data la o |
| ɖaseɖigbalɛ-kplɔ data (PCD) | Data si zɔa kple eƒe nyateƒe ƒe ɖaseɖigbalɛ, ale be woate ŋu akaka ɖaseɖigbalɛwo eye woabɔ wo |
| ɣaɣla gaɖoɖo ƒuƒoƒo | Mɔ si dzi Tachyon ƒoa nu siwo trɔna le ɣaɣla nɔnɔme me ƒu, si trɔa mɔ si dzi wogblɔa wo kple mɔ si dzi wotsɔa asidede na wo |
| Ledger ƒe nɔnɔme si mewɔa ame mate ŋu akpɔ wo dometɔwo ƒe nɔnɔme ɖeɖe o | Nɔnɔme si me ame mate ŋu anya ɣaɣla gaɖoɖowo dometɔ ɖeka tso bubuwo ŋu o |

## Biabiawo kple ŋuɖoɖowo

<FaqItem q="Will this make my wallet sync faster?">
Esia nye taɖodzinu. Sync ƒe ɣeyiɣi adzɔ kple wò dɔwɔwɔ, menye ɖoɖonu la ƒe lolome o. Womeɖo nu aɖeke ɖe mɔ̃ dzi haɖe o, eya ta xexlẽdzesi si wotsɔ kpɔe la meli be woagblɔ fifia o.
</FaqItem>

<FaqItem q="Do I need to do anything now?">
Ao. Tachyon nye proposal. Ne wodze eŋu la, ava to mɔ̃ ƒe sewo trɔtrɔ me, kple nyatakaka si wotsɔna le mɔwɔwɔ me.
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
Proposal la ɖea ŋusẽ sia ɖa tso protocol si le gɔmedzedze la me, eye wòde eŋu ɖe gakotoku ƒe layer la me. Mɔ si dzi wòawɔ dɔ le agbe me la nye biabia siwo mewu o la dometɔ ɖeka.
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
Woatsɔ Orchard upgrade alo turnstile aɖe ayɔ dɔwɔwɔ la, ewo eve siawo katã wotsɔ wɔ ale be asixɔxɔ la natrɔ le xexlẽɖoɖo si le amewo ƒe ŋkume me. [Ironwood](/zcash-tech/ironwood) ƒe axa la ɖe mɔ si dzi wozãa turnstile la gɔme.
</FaqItem>

## Axa siwo kpena ɖe eŋu

- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - mɔ bubu si doa gakotoku ƒe ŋuɖoɖo ƒe kuxi ma ŋu
- [Zakura Node](/zcash-tech/zakura-node) - ɣaɣla dzesi ŋɔŋlɔ si Tachyon kple Valar Group tiame wɔ
- [Ironwood](/zcash-tech/ironwood) - mɔ̃ ƒe sewo trɔtrɔ si va dɔ wɔ le July 2026, eye womekpɔ eŋu ɖe Tachyon kple zi geɖe o
- [The Turnstile](/zcash-tech/the-turnstile) - mɔ si Tachyon ate ŋu azã ne woɖoe abe eya ŋutɔ ƒe gaƒuƒoƒo ene
- [Post-Quantum Security](/zcash-tech/post-quantum-security) - protocol ƒe dɔ siwo le ɖe megbe wu
- [How Zcash Is Organized](/start-here/how-zcash-is-organized) - ame siwo le dɔ sia wɔm kple mɔ si nuwo katã ƒe kpekpeɖeŋu kpɔa nɔnɔme le

## Nudzraɖoɖowo

- [Tachyon: Scaling Zcash with Oblivious Synchronization](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, April 2, 2025, proposal gbãtɔ
- [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, May 15, 2025, consensus kple protocol ƒe nya ɖeɖe
- [Sean Bowe's blog](https://seanbowe.com/blog/) - afikae Tachyon ƒe nyagblɔɖiwo do go
- [tachyon.z.cash](https://tachyon.z.cash/) - project la ƒe website
- [CoinDesk, September 29, 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon si wode ɖe Zakura Common me
- [CoinDesk, November 6, 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 wòva dɔ wɔ le mɔ̃ dzi
