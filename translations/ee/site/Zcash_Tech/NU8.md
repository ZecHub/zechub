<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Ɖe Ŋutinya Bɔbɔe

*Zcash ƒe aƒe la ƒe agba yeye*

> **Le December 19, 2026 ene:** NU8 dze dɔ me le Mainnet dzi le gaɖoɖowo ƒuƒoƒe **3,685,000** me le December 17, 2026 ŋdi 03:33 UTC (le December 16 fiẽ le US ƒe gaƒoƒewo ƒe ɣeyiɣi me). [ZIP 280](https://zips.z.cash/zip-0280) ɖo gaɖoɖowo ƒuƒoƒe sia ƒe teƒe le December 13, 2026; eƒe nɔnɔme nye Draft hã. NU8 dze dɔ me le Testnet dzi le gaɖoɖowo ƒuƒoƒe 4,726,000 me.

## TL;DR

- NU8 nye Zcash [mɔ̃ ƒe sewo trɔtrɔ](/start-here/network-upgrades) si yeyetɔ. Eƒe dɔe nye be wòatsɔ Zcash adi ɖoɖo na quantum computerwo.
- Nuwo ƒe ʋuʋuɖi ZEC xɔa gaɖoƒe ƒe dzesi yeye aɖe. Ga si woɖo afi ma la, woate ŋu asa eŋu ko kple **Bonsai**, asidede agbalẽ te si woɖo ɖe hash functions ŋu.
- **Sapling** gaƒuƒoƒo la zu siwo do go ko. Wòate ŋu asa nu eye nàɖo Sapling ƒe ga, eye ga yeye mate ŋu age ɖe eme o.
- Gaɖoɖowo xɔa format yeye, **v7**. Format xoxowo akpɔ dɔ.
- Gaɖoɖowo ƒuƒoƒewo anɔ second 25 me. NU8 dze dɔ le Mainnet dzi le gaɖoɖowo ƒuƒoƒe 3,685,000 dzi le December 17, 2026 dzi.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Ame kae nye esia

- Ame yeye siwo kpɔ "NU8" alo "quantum-safe Zcash" le nyadzɔdzɔwo me eye wodi nya bɔbɔe la
- Ame sia ame si dzra ZEC le nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi, Sapling gaɖoƒe ƒe dzesi alo asikplɔwo dzra mɔ me
- Ŋlɔla kple moderatorwo siwo hiã ɖoŋlɔ aɖe si woate ŋu na amewo

<br/>

## Zcash ƒe aƒe

Bu Zcash be enye aƒe si ƒe mɔnu etɔ̃ le.

- **Fiaɖeƒe si wɔ ɖe glas me** nye nuwo ƒe ʋuʋuɖi ƒe akpa. Nuwo ƒe ʋuʋuɖi `t` gaɖoƒe ƒe dzesiwo wɔ dɔ abe Bitcoin ene, eye ame sia ame ate ŋu akpɔ nu si le eme. Press ƒe akontaɖeɖeawo ƒo nu ɖe ZEC 7.45 million ŋu siwo le afi ma, siwo ƒe public keywo do go xoxo ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Aƒeme mɔnu** nye [Sapling](/zcash-tech/sapling), gaƒuƒoƒo ɣaɣla xoxo la.
- **Sẽkɛtɔ la** nye [Ironwood](/zcash-tech/ironwood), gaƒuƒoƒo ɣaɣla yeye la. Eƒe didienuwo ate ŋu ayi post-quantum protocol si ava emegbe me.

Quantum computer gã aɖe ate ŋu ava tsɔ agba xoxowo ɖe ɣeyiɣi aɖe me, elabena woɖo wo ɖe elliptic-curve math ŋu. Mɔ̃ sia tɔgbi mele egbe o. Zcash mɔ̃ ƒe ɖoɖoŋlɔlawo lɔ̃ be woatrɔ agba la kaba, esi ame aɖeke mele mɔnu la dodom o.

<br/>

## Nu si NU8 trɔ

### Agba yeye na fiaɖeƒe la

Egbe la, woɖoa nuwo ƒe ʋuʋuɖi ga kple ECDSA asidede agbalẽ te. Quantum computer ate ŋu asubɔ eŋu. NU8 tsɔ gaɖoƒe ƒe dzesi yeye vɛ, si ƒe ga asa kple **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Wɔ Bonsai kple hash functions ko, eye dɔdzikpɔlawo nya be quantum attack si le ɣeƒe kaba ŋu mele hash si nyo ŋu o. Asikplɔwo dzra mɔ ate ŋu atsɔ asidede agbalẽ te kple eya wɔ le seconds aɖeke me. Se siwo ɖo eƒe tsɔtsɔ ɖe Zcash me la le [ZIP 273](https://zips.z.cash/zip-0273).

Nuwo ƒe ʋuʋuɖi ga xoxowo akpɔ dɔ, eye woasa wo ŋu abe fifia ene. Ga si woɖo ɖe gaɖoƒe ƒe dzesi yeye la ko kplɔ ɣaɣla yeye la, eya ta amewo ana woaɖo woƒe ga ɖe afi ma zi ɖeka esi gakotokuwo kplɔ dɔe.

Bonsai ƒe ɖoɖo le kpɔkpɔ me hafi, eye womede asikɔkɔe sia ɖo independent security audit me haɖe o.

### Sapling zu siwo do go ko

Ne NU8 va, nu yeye aɖeke mate ŋu age ɖe Sapling gaƒuƒoƒo me o ([ZIP 219](https://zips.z.cash/zip-0219)). Wòate ŋu asa Sapling ƒe ga, aɖo wo le Sapling gaɖoƒe ƒe dzesiwo dome, eye nàɖe wo ayi Ironwood alo teƒe bubu. Nukulawo mate ŋu axɔ gaɖoɖowo ƒuƒoƒe ƒe fetu le Sapling me azɔ o.

Nyeŋuɖoɖo lae nye be womate ŋu atrɔ Sapling didienuwo le quantum break vɔ megbe o. Mɔnu la ƒe ʋuʋuɖiɖi wɔe be gaƒuƒoƒo la magagbo o, eye wòna mɔ̃ ƒe ɖoɖoŋlɔlawo ate ŋu ade ŋu ɖe Ironwood ŋu. Zcash wɔ esia xoxo. Woɖe ga yeye ɖe Sprout me nu le Canopy, eye le Orchard ha le NU6.3.

Wò Sapling ƒe ga medze agbagba o.

### Gaɖoɖo ƒe format yeye, v7

Gaɖoɖo sɔ kple adzɔyɔyɔ ƒe akpɔkplɔ si me wɔnuwo le. V7 format ([ZIP 248](https://zips.z.cash/zip-0248)) kplɔ akpɔkplɔwo ƒe ɖoɖo si woɖo gbegbɔgblɔ ɖi vɛ, eye mɔ̃ ƒe ɖoɖoŋlɔlawo ate ŋu atsɔ akpɔkplɔ yeyewo akpe ɖe eŋu emegbe, ele be woatrɔ akpɔkplɔ la o. Format v5 kple v6 anɔ dɔ me, eye ɣaɣla dzesi ŋɔŋlɔwo axɔ etɔ̃ siaa.

### Nu sue bubuwo

- ZIP 280 ɖe Network Sustainability Mechanism ƒe ɖeɖe ɖa ƒe sewo ha ɖe go ([ZIP 233](https://zips.z.cash/zip-0233)), adzɔ bɔbɔe ([ZIP 2002](https://zips.z.cash/zip-2002)) kple ga ƒe ɖoɖo trɔtrɔ ([ZIP 1018](https://zips.z.cash/zip-1018)), si wɔ lockbox yeye aɖe na mɔ̃ ƒe ɖoɖo kple se ƒe xɔxɔ si ava emegbe, eye wòtsɔ ZEC 50,000 le Zcash Community Grants ƒe ga me ayi Network Sustainability Mechanism me.
- Mɔ̃ ƒe ɖoɖoŋlɔlawo kpɔ mɔ̃ ƒe sewo trɔtrɔ la le woƒe consensus branch ID, `0x42E13092`, dzi.

<br/>

## Nu si NU8 mewɔ o

- Emeɖea be gaƒuƒoƒo ɣaɣla la siaa zu post-quantum o. Gaƒuƒoƒo ma ava le afɔɖeɖe si va emegbe me, eye NU8 ɖoa anyi ɖe eŋu.
- Eɖea gaɖoɖowo ƒuƒoƒe la le seconds 25 me, abe ale si [NU7](/zcash-tech/nu7) ɖo ɖi le November 6, 2026 ene. Ɖoɖo si nye be gaɖoɖowo ƒuƒoƒe anɔ seconds 20 me la wogbe.

<br/>

## Nu si wòle be nàwɔ

### Ne wòle ZEC

Fifia la, naneke o. Ne wò gakotoku ɖe update si kplɔ NU8 kpekpeɖeŋu la ɖe go:

1. Ɖe wò gakotoku ƒe update.
2. Ɖo nuwo ƒe ʋuʋuɖi ga ɖe wò post-quantum gaɖoƒe ƒe dzesi yeye me.
3. Ɖo Sapling ƒe ga ɖe Ironwood me kple migration tool si wò gakotoku ana wò.

Ga xoxowo makpɔ mɔ atsɔ wo azɔ, eya ta ele be nàtsɔ ɣeyiɣi.

### Ne wòle gakotoku wɔm

NU8 le dɔ wɔm le Mainnet, eyata branch ID kple dzudzɔ ƒe kɔkɔe la le teƒe ɖeka. Tsɔ kpekpeɖeŋu na xɔxɔ le gaɖoƒe ƒe dzesi yeyewo me, balances, asidede agbalẽ te, Ledger kple Keystone firmware, migration dɔwɔnuwo kple ɖoɖo si wɔe be woamagagazã one-time keys o.

### Ne èwɔ ɣaɣla dzesi ŋɔŋlɔ

NU8 le dɔ wɔm tso gaɖoɖowo ƒuƒoƒe 3,685,000 dzi. Ɣaɣla dzesi ŋɔŋlɔ [node] ƒe releases siwo me NU8 Mainnet ƒe kpekpeɖeŋu mele o tɔ dze egɔme hafi woade dzesi ma, eye woɖe wo le network [network] la me, eyata trɔ asi dzi ne wòmewɔe haɖe o.

- **Zebra**: Tia [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (alo 8.0.0) ŋu. Woƒe ŋkeke ɖeka koe le NU8. Woaɖe asi le woƒe kpekpeɖeŋu ŋu le gaɖoɖowo ƒuƒoƒe [block] 3,777,123 (~12 January 2027) dzi.
- **Zakura**: Tia [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (alo 1.10.1 / 1.10.0) ŋu. Wo katã doa Mainnet NU8 ɖe asi. Kpekpeɖeŋu ƒe ɣeyiɣi aɖo nuvɔ̃ le gaɖoɖowo ƒuƒoƒe 3,728,739 ƒe afima (December 2026 ƒe megbe).
- **lightwalletd**: Trɔ yi [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) dzi. v0.6.3 kple esiwo va do ŋgɔ la mate ŋu maɖe V7 gaɖoɖowo [transactions] me o, eye wotu woƒe sync le gaɖoɖowo ƒuƒoƒe 3,685,000.

### Ne èwɔ gatrɔƒe alo nukuku ƒe gaƒuƒoƒo

Gaɖoɖowo ƒuƒoƒe ƒe fetuwo mate ŋu woaxɔ wo ɖe Sapling o, eye ga yeye ƒe ɣaɣla ɖe Sapling me magawɔ dɔ o. Ɖo ɖo ɖe Ironwood alo nuwo ƒe ʋuʋuɖi fetu ƒe gaɖoƒe ƒe dzesiwo kple gaɖoƒe ƒe dzesi ƒome yeye la ŋu.

<br/>

## Gaƒe nudzɔdzɔ ƒe amewo ƒe nyabiase

Independent gaƒe nudzɔdzɔ ƒe amewo ƒe nyabiase la ɖe asi tso December 5 va 8 a.m. EST le December 8, 2026 ([nyadzɔdzɔ](https://x.com/ZakuraZcash/status/2129364079995478024) tso Zakura gbɔ). Ebi nyabiase etɔ̃: hash-based signatures na nuwo ƒe ʋuʋuɖi gaɖoɖowo, Ironwood si le ɣeyiɣi kpui me ne wòɖe vulnerability ɖe go kple ɖe ga ɖa tso Sapling me. ZEC 1.63 million ƒe amewo ɖe asi, eye nyabiase ɖe sia ɖe ƒe "yes" va 99.5% ŋu ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Nyabiase la mewɔ se o. ZODL kpe ɖe nyagbugbɔ siwo le ɖe dɔ etɔ̃ siaa ta ŋu, eye meɖe gbe na nyabiase la o, eye edze ŋgɔ na mí be Sapling ƒe depositwo le draft NU8 scope me xoxo ([ZODL ƒe nɔnɔme le Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Mɔ̃ ƒe ɖoɖoŋlɔlawo ɖo mɔ̃ ƒe sewo trɔtrɔ la ɖe ZIPs dzi. Ironwood ƒe dzeɖeŋu la nye nyabiase ƒe nya ko na nu vɔ̃ɖi ƒe ɣeyiɣi, eye NU8 mele esia tɔgbi ƒe kɔsɔkɔsɔ aɖeke si wòate ŋu akɔ ɖa o. Kpɔ [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Vodada siwo doa dzesi

- **"NU8 wɔ be Zcash siaa zu quantum-proof."** Eku nuwo ƒe ʋuʋuɖi ƒe akpa, eye wòwɔ be woaɖe Sapling ƒe mɔnu ɖa. Post-quantum ɣaɣla gaƒuƒoƒo la ava le afɔɖeɖe si va emegbe me.
- **"T-address xoxo nye dzidzɔ le eɖokui si."** Ga si wotsɔ ɖo gaɖoƒe ƒe dzesi post-quantum yeye la ko xɔ kɔkɔeɖeɖe.
- **"Woatu Sapling ƒe ga."** Asidede kple migration azɔ le NU8 megbe.
- **"Nyabiase la wɔ NU8."** Nyabiase la mewɔ se o. ZIPs kple mɔ̃ ƒe ɖoɖoŋlɔlawo na mɔ̃ ƒe sewo trɔtrɔ la.
- **"Bonsai nye ZIP 248."** Bonsai nye ZIP 274. ZIP 248 nye gaɖoɖo ƒe format.
- **"Gaɖoɖowo ƒuƒoƒe la ƒe ŋkekeɖoɖo gamina."** Gaɖoɖowo ƒuƒoƒe anɔ seconds 25 me.

<br/>

## Nyagɔmeɖeɖe ƒe agbalẽ

| Nunya | Gbegbe ƒe gɔmesese bɔbɔe |
|---|---|
| NU8 | Zcash mɔ̃ ƒe sewo trɔtrɔ [network upgrade] yeye wu, si wo wɔ dɔ le Mainnet dzi le gaɖoɖowo ƒuƒoƒe [block] 3,685,000, eye wo ɖe eƒe gɔmesese le ZIP 280 me |
| Post-quantum | Wo wɔe be wòatsi tsitre ɖe aʋa si quantum kɔmputa gã aɖe ate ŋu awɔ la ŋu |
| Bonsai | Asidede agbalẽ te [signature] ƒe ɖoɖo si wo tu tso hash function-wo me, na nuwo ƒe ʋuʋuɖi [transparent] coins (ZIP 274) |
| Transparent address | Dukɔme gaɖoƒe ƒe dzesi si dzea egɔme kple `t`, eye wòwɔa dɔ abe Bitcoin gaɖoƒe ƒe dzesi ene |
| Sapling | Ɣaɣla [shielded] gaƒuƒoƒo [pool] xoxo la, si le dzodzro ɖeka ko ƒe mɔ dzi |
| Ironwood | Ɣaɣla gaƒuƒoƒo yeye la, afi si nye ɣaɣla ƒe ZEC ƒe aƒe |
| v7 transaction | Gaɖoɖo ƒe format yeye si tso ZIP 248 me |
| Consensus branch ID | Xexlẽme si dzea mɔ̃ ƒe sewo ƒe ha aɖe ƒe dzesi |

<br/>

## Dɔwɔnuwo

- [ZIP 280: NU8 Mɔ̃ ƒe Se Yeye La](https://zips.z.cash/zip-0280) ƒe Dzeɖeŋu
- [ZIP 273: Post-Quantum Nuwo Ƒe ʋuʋuɖi Protocol](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Post-Quantum Nuwo Ƒe ʋuʋuɖi ƒe Asidede Agbalẽ Te ƒe Ɖoɖo](https://zips.z.cash/zip-0274)
- [ZIP 219: Ɖe Ga Yeye ƒe Kpeɖeŋu ɖe Sapling ƒe Ɖoɖonu Ƒe Gaƒuƒoƒo](https://zips.z.cash/zip-0219) me
- [ZIP 248: Gaɖoɖo ƒe Format Si Wòate Ŋu Akpe ɖe Eŋu](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: ZODL ƒe Nɔnɔme le Independent Gaƒe Nudzɔdzɔ Ƒe Nyabiase Ŋu](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: gaƒe nudzɔdzɔ ƒe amewo ƒe nyabiase ƒe nyadzɔdzɔ le X (Dec 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash ƒe asikaŋɔlawo ɖe mɔ̃ post-quantum ƒe sewo trɔtrɔ ŋu le ɖoɖo ɖeka me vevie (Dec 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash ƒe asikaŋɔlawo ɖe quantum security ƒe mɔ̃ɖeɖe etɔ̃ ŋu](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash ƒe mɔ̃ ƒe ɖoɖoŋlɔlawo ɖe Bonsai ɖe go (Dec 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Agbalẽ bubu siwo ƒo kpe ɖe eŋu

- [NU7](/zcash-tech/nu7)
- [Bonsai, Ɖe Ŋutinya Bɔbɔe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash Ɖe Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Kɔkɔeɖeɖe Post-Quantum](/zcash-tech/post-quantum-security)
- [Gaƒe Nudzɔdzɔ Ƒe Ame Ƒe Nyabiase ɣaɣla](/zcash-tech/shielded-coinholder-voting)
- [Zcash Mɔ̃ Ƒe Sewo Trɔtrɔ](/start-here/network-upgrades)

_[Olly Okeev](https://x.com/OllyOkeev) ŋlɔe na ZecHub._
