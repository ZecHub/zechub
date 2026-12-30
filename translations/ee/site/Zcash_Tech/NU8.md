<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Wɔɖe Eme Bɔbɔe

*Ʋɔtru yeye na Zcash ƒe aƒe*

> **Ale si nɔnɔme le tso December 19, 2026:** NU8 Dze dɔ wɔwɔ gɔme le Mainnet dzi le gaɖoɖowo ƒuƒoƒe (block) **3,685,000** me le December 17, 2026, 03:33 UTC (le December 16 ƒe fiẽ le US ƒe ɣeyiɣi nutomewo me). [ZIP 280](https://zips.z.cash/zip-0280) Ɖo gaɖoɖowo ƒuƒoƒe sia ƒe xexlẽdzesi ɖo teƒe le December 13, 2026; Egale le nuŋlɔ gɔmedzedze ƒe nɔnɔme me. NU8 Dze dɔ wɔwɔ gɔme le Testnet dzi le gaɖoɖowo ƒuƒoƒe 4,726,000 me.

## Egɔme Le Nyateƒe Me

- NU8 Nye Zcash ƒe [mɔ̃ ƒe sewo trɔtrɔ (network upgrade)](/start-here/network-upgrades) si nye esi yeye wu. Edɔe nye be wòawɔ Zcash ɖo ɖe quantum computerwo ŋu.
- ZEC Si nye nuwo ƒe ʋuʋuɖi (transparent) la xɔ gaɖoƒe ƒe dzesi (address) ƒe ƒome yeye aɖe. Ga siwo woɖo ɖe afi ma la, **Bonsai** ko wowɔ azã ade wo go; Esia nye asidede agbalẽ te (signature) si wowɔ tso hash ƒe dɔwɔmɔwo me.
- **Sapling** ƒe gaƒuƒoƒo (pool) la zu teƒe si me woadze ga ɖo koe. Àte ŋu azã Sapling ƒe ga aɖo wo ɖe teƒe bubu, eye ga yeye mate ŋu age ɖe eme azɔ o.
- Gaɖoɖowo (transactions) xɔ nɔnɔme yeye aɖe, **v7**. Nɔnɔme xoxowo gali wɔa dɔ.
- Gaɖoɖowo ƒuƒoƒewo dzi 25 seconds. NU8 Dze dɔ wɔwɔ gɔme le Mainnet dzi le gaɖoɖowo ƒuƒoƒe 3,685,000 me le December 17, 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Ame kawoe wònya sia ŋuti

- Ame yeyewo siwo kpɔ "NU8" alo "Zcash si quantum mate ŋu abla o" le nyawo me eye wodi be yewoakpɔ nya la ƒe gomekpɔkpɔ
- Ame sia ame si dzra ZEC ɖo le nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi, Sapling ƒe gaɖoƒe ƒe dzesi alo asikplɔwo dzra mɔ (hardware wallet) dzi
- Nuŋlɔlawo kple dzikpɔlawo siwo hia axa ɖeka si dzi woate ŋu aɖo kadodo

<br/>

## Zcash ƒe aƒe

Bu Zcash abe aƒe si ƒe ʋɔtruwo nye etɔ̃ ene.

- **Asi ƒe ŋgɔ si woɖo kɔkɔe** nye nuwo ƒe ʋuʋuɖi ƒe akpa. `t` ƒe nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo wɔa dɔ abe Bitcoin ene, eye ame sia ame ate ŋu akpɔ eme. Nyagbalẽwo ƒe dzodzoɖoɖo fia be ZEC ƒe ga abe million 7.45 ene le afi ma, siwo ƒe dukɔ ƒe safeɖeɖenuwo va dzɔ kple xoxo ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ʋɔtru si le akpa** nye [Sapling](/zcash-tech/sapling), gaƒuƒoƒo ɣaɣla (shielded) si xɔ wu la.
- **Gaɖaka** nye [Ironwood](/zcash-tech/ironwood), gaƒuƒoƒo ɣaɣla si yeye wu la. Woaɖo eƒe didienuwo (notes) ɖe post-quantum ƒe dɔwɔmɔ aɖe me le etsɔ me.
  
Quantum computer gã aɖe ate ŋu aʋu ʋɔtru xoxowo ŋkeke aɖe, elabena wotsɔ elliptic-curve ƒe xexlẽmɔe wɔ wo. Mɔ̃ sia tɔ aɖeke mele anyi egbe o. Zcash ƒe mɔ̃ ƒe ɖoɖoŋlɔlawo (developers) lɔ̃ be yewoaɖɔ ʋɔtruwo kaba, le esime ame aɖeke megale eme dzem kpɔm o.

<br/>

## Nu si NU8 trɔna

### Ʋɔtru yeye na asi ƒe ŋgɔ

Egbea wozãna asidede agbalẽ te ECDSA atsɔ ade ga si nye nuwo ƒe ʋuʋuɖi go. Quantum computer ate ŋu awɔ eƒe aglẽa. NU8 Tsɔ gaɖoƒe ƒe dzesi ƒe ƒome yeye aɖe kpe ɖe edzi, si ƒe ga woazã **Bonsai** atsɔ ade go ([ZIP 274](https://zips.z.cash/zip-0274)). Hash ƒe dɔwɔmɔwo koe wotsɔ wɔ Bonsai, eye nuɖiolawo menya quantum ƒe aʋawɔ mɔ kabakaba aɖeke si woatsɔ awɔ hash nyui aɖe dzi o. Asikplɔwo dzra mɔ te ŋu tsɔe de asi agbalẽ te le second ʋɛ aɖewo me. Se siwo ɖe eƒe ɖoɖo ɖe Zcash me ŋu la le [ZIP 273](https://zips.z.cash/zip-0273) me.

Ga xoxo siwo nye nuwo ƒe ʋuʋuɖi la gali wɔa dɔ, eye woade wo go abe ale si wowɔna fifia ene. Ga siwo woɖo ɖe gaɖoƒe ƒe dzesi ƒe ƒome yeye la dzi koe na xɔa dedienu yeye la, eya ta ameawo ahiã be yewoade yewoƒe ga aɖo ɖe afi ma ne gakotokuwো (wallets) va ɖe mɔ na eƒe dɔwɔwɔ.

Bonsai ƒe ɖoɖo la, wogale ekpɔm, eye woɖeɖe menɔnɔme ƒe dzikpɔkpɔ tso ame siwo meɖe eme o gbɔ menɔ edzi haɖe o.

### Sapling Zu teƒe si me woadze ga ɖo koe

Le NU8 megbe la, nu yeye aɖeke mate ŋu age ɖe Sapling ƒe gaƒuƒoƒo me azɔ o ([ZIP 219](https://zips.z.cash/zip-0219)). Àte ŋu azã Sapling ƒe ga, aɖo wo tso Sapling ƒe gaɖoƒe ƒe dzesi ɖeka dzi ayi bubu dzi, eye nàdze wo aɖo ɖe Ironwood alo afi bubu. Nukulawo (miners) mate ŋu axɔ gaɖoɖowo ƒuƒoƒe ƒe fetu le Sapling me azɔ o.

Eƒe nu vovo nye be ne quantum ƒe aʋawɔ bla ɣaɣla la, womate ŋu axɔ Sapling ƒe didienuwo atrɔ o. Mɔ nu tuwɔ la tsi tsitre be gaƒuƒoƒo la megagã azɔ o, eye wòna mɔ̃ ƒe ɖoɖoŋlɔlawo te ŋu tsɔa yewoƒe susu ɖo Ironwood dzi. Zcash Wɔ esia xoxo. Wotu mɔ na ga yeye le Sprout me le Canopy, eye wotu mɔ le Orchard me hã le NU6.3.

Wò Sapling ƒe gawo mele aɖabu me o, NU8 mewɔe o. Mɔɖeɖe bubu aɖe ana be Sapling ƒe gaɖoɖowo katã natsi fifi tso January 12, 2027. Woɖo taɖodzinu aɖeke o haɖe. Kpɔ [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling) be nànya nu si nàwɔ hafi ɣemaɣi.

### Gaɖoɖo ƒe nɔnɔme yeye, v7

Gaɖoɖo (transaction) le abe nuɖoɖoɖaka si me akpawo le ene. V7 ƒe nɔnɔme ([ZIP 248](https://zips.z.cash/zip-0248)) kplɔa akpawo ƒe dzesiɖoɖo si ŋu woɖo gbe ɖi vɛ, eye mɔ̃ ƒe ɖoɖoŋlɔlawo ate ŋu akpe yeyewo ɖe edzi emegbe, ne womagawɔ ɖaka la ƒe ɖoɖo yeye o hã. V5 kple v6 ƒe nɔnɔmewo gale dɔ wɔm, eye ɣaɣla dzesi ŋɔŋlɔwo (nodes) xɔa etɔ̃awo katã.

### Nyɔnu sue bubuwo

- ZIP 280 Hã tsɔ Network Sustainability Mechanism ƒe ɖeɖeɖa sewo ([ZIP 233](https://zips.z.cash/zip-0233)), adzɔwo (fees) siwo wofia kɔkɔe ([ZIP 2002](https://zips.z.cash/zip-2002)) kple gaɖoɖo ƒe trɔtrɔ aɖe ([ZIP 1018](https://zips.z.cash/zip-1018)) ɖo dzesi. Trɔtrɔ sia wɔa gaɖaka si wotu ɖe gbe na etsɔ me ƒe nukpɔsusuwo wɔwɔ kple se me ɖokui detɔtrɔ ƒe ga, eye wòtsɔa Zcash Community Grants ƒe ga me ZEC 50,000 ɖoa ɖe Network Sustainability Mechanism me.
- Mɔ̃ ƒe ɖoɖoŋlɔlawo dea mɔ̃ ƒe sewo trɔtrɔ la dzesi to eƒe gbegbɔgblɔ ɖi (consensus) ƒe alɔ ƒe dzesi, `0x42E13092`, dzi.

<br/>

## Nu si NU8 mewɔna o

- Mewɔna gaƒuƒoƒo ɣaɣlawo katã be woakpɔa quantum ƒe aʋawɔ ŋu bliboe o. Gaƒuƒoƒo sia ava le afɔɖeɖe si va emegbe me, eye NU8 wɔa mɔ ɖo ɖe eŋu.
- Ena gaɖoɖowo ƒuƒoƒewo nɔa 25 seconds, kabakabanyenye si [NU7](/zcash-tech/nu7) ɖo teƒe le November 6, 2026. Wogblẽ susu si nye be gaɖoɖowo ƒuƒoƒewo nanye 20 seconds la ɖi.

<br/>

## Nu si wòhia be nàwɔ

### Ne èdzra ZEC ɖo

Fifia la, nu aɖeke o. Ne wò gakotoku ƒe dɔwɔlawo ɖe eƒe trɔtrɔ yeye si ɖe mɔ na NU8 ƒe dɔwɔwɔ la ɖa:

1. Trɔ wò gakotoku zu yeye.
2. Ɖe ga siwo nye nuwo ƒe ʋuʋuɖi la ɖo ɖe wò post-quantum ƒe gaɖoƒe ƒe dzesi yeye la dzi.
3. Tsɔ nuɖoɖo trɔtrɔ ƒe dɔwɔnu (tool) si wò gakotoku naa wò la de Sapling ƒe ga ɖo ɖe Ironwood me.

Gaɖoɖe ƒe nuwo ƒe ʋuʋuɖi siwo xoxo la ate ŋu azã, eya ta mele vevie be nàdzɔ be nàwɔ nu siawo o. Sapling le vovototo: ɖoɖo le asiwɔm be nàwɔ pause le January 12, 2027, eya ta [move Sapling gaɖoɖewo](/using-zcash/moving-out-of-sapling) hafi ŋkeke ma va.

### Ne èwɔa gakotoku

NU8 Le dɔ wɔm le Mainnet dzi, eya ta alɔ ƒe dzesi kple gaɖoɖowo ƒuƒoƒe si me wòdze dɔ wɔwɔ gɔme la ƒe xexlẽdzesi mele trɔm azɔ o. Kpe mɔ siwo na woate ŋu axɔ ga le gaɖoƒe ƒe dzesi yeyewo dzi, akpɔ ga si susɔ ɖe eme, ade asi agbalẽ te, azã Ledger kple Keystone firmware, azã nuɖoɖo trɔtrɔ ƒe dɔwɔnuwо, eye woakpɔ egbɔ be woagazã safeɖeɖenu siwo nye zã ɖeka tɔ azɔ o.

### Ne èwɔa ɣaɣla dzesi ŋɔŋlɔ dzi dɔ

NU8 Le dɔ wɔm tso gaɖoɖowo ƒuƒoƒe 3,685,000 dzi. Ɣaɣla dzesi ŋɔŋlɔ ƒe nɔnɔme siwo me mɔ mele na NU8 ƒe dɔwɔwɔ le Mainnet dzi o la tsi tsitre hafi woɖo gaɖoɖowo ƒuƒoƒe ma dzi, eye woɖe wo ɖa le mɔ̃ la dzi, eya ta ne mètrɔe zu yeye haɖe o la, wɔe azɔ.

- **Zebra**: Tia [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (alo 8.0.0). Eveliawo katã zui NU8. Mɔ le na woƒe dɔwɔwɔ va se ɖe gaɖoɖowo ƒuƒoƒe 3,777,123 dzi (~12 January 2027).
- **Zakura**: Tia [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (alo 1.10.1 / 1.10.0). Wo katã ɖe mɔ na NU8 ƒe dɔwɔwɔ le Mainnet dzi. Ɣeyiɣi si me mɔ le na woƒe dɔwɔwɔ la wu ɖo gaɖoɖowo ƒuƒoƒe 3,728,739 ŋuti (December 2026 ƒe mlɔeba).
- **lightwalletd**: Trɔe zu [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). V0.6.3 kple esiwo ŋgɔe la mate ŋu axlẽ V7 ƒe gaɖoɖowo o, eye woatsi tsitre le nuwo ƒe wɔwɔ ɖeka me le gaɖoɖowo ƒuƒoƒe 3,685,000 dzi.

### Ne èkpɔa gatrɔƒe alo nukuku ƒe gaƒuƒoƒo dzi

Womate ŋu aɖo gaɖoɖowo ƒuƒoƒe ƒe fetu ɖe Sapling me azɔ o, eye ga yeye ɖoɖo ɖe ɣaɣla me le Sapling hã megawɔa dɔ o. Ɖo ɖe Ironwood alo nuwo ƒe ʋuʋuɖi ƒe fetu ɖoɖo gaɖoƒe ƒe dzesiwo kple gaɖoƒe ƒe dzesi ƒe ƒome yeye la ŋu.

<br/>

## Gadzralawo ƒe susu bibiabia

Ame siwo meɖe eme o wɔ gadzralawo ƒe susu bibiabia tso December 5 va se ɖe December 8, 2026 ŋdi ga 8 EST ([nyatakaka la](https://x.com/ZakuraZcash/status/2129364079995478024) tso Zakura gbɔ). Ebia nyabiase etɔ̃: Hash dzi tutu ƒe asidede agbalẽ tewo na nuwo ƒe ʋuʋuɖi ƒe gaɖoɖowo, Ironwood ƒe ɣeyiɣi sue ƒe tsitsitre ne woɖi kpe edzi be adzɔgbe le eme, kple gaɖoɖo ɖe Sapling me ƒe tɔtɔ. ZEC Abe million 1.63 ene ɖe eme, eye ŋuɖoɖo ɖesiaɖe xɔ "ẽ" si wu 99.5% ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Susu bibiabia la menye se si wowui be woazui o. ZODL Ɖo dɔwɔwɔ etɔ̃awo katã ƒe taɖodzinuwo dzi, gake meɖo susu bibiabia la ŋutɔ dzi o, eye wògblɔ be gaɖoɖo ɖe Sapling me le NU8 ƒe nuŋlɔ gɔmedzedze la ƒe dɔwo me xoxo ([ZODL ƒe nɔƒe le Zcash ƒe Hame ƒe Ƒoƒoƒe](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Mɔ̃ ƒe ɖoɖoŋlɔlawo ɖoa mɔ̃ ƒe sewo trɔtrɔ la ɖo ɖeka to ZIPwo dzi. Ironwood ƒe tsitsitre la nye susu bibiabia ƒe nyabiase ko na hinhialã ƒe nɔnɔme, eye tsitreɖenu ma tɔ aɖeke mele NU8 me o. Kpɔ [Gaɣla Gadzralawo ƒe Gbeɖeɖe](/zcash-tech/shielded-coinholder-voting).

<br/>

## Vodada siwo dzɔna zi geɖe

- **"NU8 Wɔna be quantum mate ŋu abla Zcash katã o."** Ekpɔa nuwo ƒe ʋuʋuɖi ƒe akpa dzi, eye wòdzea Sapling tutu gɔme. Gaƒuƒoƒo ɣaɣla si akpɔ quantum ƒe aʋawɔ ŋu bliboe la nye afɔɖeɖe si ava emegbe.
- **"Nye t-address xoxo la nɔa dedie eɖokui tɔ."** Ga siwo wode ɖo ɖe post-quantum ƒe gaɖoƒe ƒe dzesi yeye dzi koe xɔa dedienu la.
- **"NU8 ɖe nye Sapling ƒe ga ɖi."** Ga la zãzã kple eɖoɖo ɖe teƒe bubu gali wɔa dɔ le NU8 megbe. Woɖo gbe be woatɔ asiwa le 2027 ƒe Dzome 12, gake woɖo gbe ɖe eŋu haɖe o, eye menye ɖeɖe si woɖo ta o.
- **"Susu bibiabia lae ɖo NU8 ta."** Susu bibiabia la menye se si wowui be woazui o. ZIPwo kple mɔ̃ ƒe ɖoɖoŋlɔlawo ɖoa mɔ̃ ƒe sewo trɔtrɔ la ɖo teƒe.
- **"Bonsai Nye ZIP 248."** Bonsai Nye ZIP 274. ZIP 248 Nye gaɖoɖo ƒe nɔnɔme la.
- **"Gaɖoɖowo ƒuƒoƒewo gagbɔna kaba wu azɔ."** Gaɖoɖowo ƒuƒoƒewo dzi 25 seconds.

<br/>

## Nyagɔmeɖeɖewo

| Nyagblɔɖi | Egɔme le yevugbe bɔbɔe me |
|---|---|
| NU8 | Zcash ƒe mɔ̃ ƒe sewo trɔtrɔ si yeye wu (edze dɔ wɔwɔ gɔme le Mainnet dzi le gaɖoɖowo ƒuƒoƒe 3,685,000 me), si woɖe egɔme le ZIP 280 me |
| Post-quantum | Woɖoe be wòate ŋu akpɔ quantum computer gã aɖe ƒe aʋawɔ ŋu |
| Bonsai | Asidede agbalẽ te ƒe dɔwɔmɔ si wowɔ tso hash ƒe dɔwɔmɔwo me, na ga siwo nye nuwo ƒe ʋuʋuɖi (ZIP 274) |
| Transparent address | Dukɔ ƒe gaɖoƒe ƒe dzesi si dzea gɔme kple `t`, eye wòwɔa dɔ abe Bitcoin ƒe gaɖoƒe ƒe dzesi ene |
| Sapling | Gaƒuƒoƒo ɣaɣla si xɔ wu la, si zu teƒe si me woadze ga ɖo koe |
| Ironwood | Gaƒuƒoƒo ɣaɣla si yeye wu la, ZEC ƒe ɣaɣla ƒe nɔƒe |
| v7 transaction | Gaɖoɖo ƒe nɔnɔme yeye si tso ZIP 248 me |
| Consensus branch ID | Xexlẽdzesi si dea mɔ̃ ƒe se ƒoƒo aɖe dzesi |

<br/>

## Nya ƒe fibea

- [ZIP 280: NU8 ƒe Mɔ̃ ƒe Seawo Trɔtrɔ ƒe Dɔwɔwɔ](https://zips.z.cash/zip-0280)
- [ZIP 273: Post-Quantum ƒe Nuwo ƒe Ʋuʋuɖi ƒe Dɔwɔmɔ](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Post-Quantum ƒe Nuwo ƒe Ʋuʋuɖi ƒe Asidede Agbalẽ Te ƒe Dɔwɔmɔ](https://zips.z.cash/zip-0274)
- [ZIP 219: Mɔ Tutuwɔ na Ga Yeye Kpekpeɖeɖe ɖe Sapling ƒe Ɖoɖonu (chain) ƒe Gaƒuƒoƒo me](https://zips.z.cash/zip-0219)
- [ZIP 248: Gaɖoɖo ƒe Nɔnɔme si Ŋu Woate Ŋu Akpe](https://zips.z.cash/zip-0248)
- [Zcash ƒe Hame ƒe Ƒoƒoƒe: ZODL ƒe Nɔnɔme le Gadzralawo ƒe Susu Bibiabia si Ame siwo Meɖe Eme o Wɔ la Ŋuti](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Gadzralawo ƒe susu bibiabia ƒe nyatakaka le X dzi (Dec 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash Dzralawo ɖo post-quantum ƒe trɔtrɔ yeyeawo dzi le gbeɖeɖe si me hafi ame sia ame ɖo edzi la me (Dec 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash Dzralawo ɖo quantum ƒe dedienu ƒe dɔwɔwɔ etɔ̃ dzi](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash ƒe mɔ̃ ƒe ɖoɖoŋlɔlawo ɖe Bonsai fia (Dec 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Axa siwo ƒe nyawo do go

- [NU7](/zcash-tech/nu7)
- [Bonsai, Wɔɖe Eme Bɔbɔe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Ɖe Zcash Kpɔa Quantum ƒe Aʋawɔ Ŋu Bliboea?](/zcash-tech/is-zcash-post-quantum)
- [Post-Quantum ƒe Dedienu](/zcash-tech/post-quantum-security)
- [Gaɣla Gadzralawo ƒe Gbeɖeɖe](/zcash-tech/shielded-coinholder-voting)
- [Zcash ƒe Mɔ̃ ƒe Seawo Trɔtrɔ](/start-here/network-upgrades)

_[Olly Okeev](https://x.com/OllyOkeev) Ŋlɔe na ZecHub._
