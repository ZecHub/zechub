<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Overwinter

> Overwinter dze egɔme le Zcash mainnet dzi le gaɖoɖowo ƒuƒoƒe 347,500 (June 26, 2018 UTC).

## Le kpui me [TL;DR]

* Overwinter nye Zcash mɔ̃ ƒe sewo trɔtrɔ [network upgrade] gbã, si wɔ dɔ le gaɖoɖowo ƒuƒoƒe [block] 347,500 dzi le June 26, 2018 (UTC).
* Emegbe metsɔ ɣaɣla [shielded] ƒe nɔnɔme yeye aɖeke vɛ o. Eƒe dɔ nye be wòana mɔ̃ ƒe sewo trɔtrɔ siwo katã ava emegbe nakpɔ dzidzɔ.
* Network Upgrade Mechanism (ZIP 200) tsɔ gbegbɔgblɔ ɖi [consensus] ƒe branch ID kple dɔwɔ ƒe kɔkɔme na mɔ̃ ƒe sewo trɔtrɔ ɖeka sia ɖeka.
* Replay ƒe ɣaɣla le mɔ eve dzi (ZIP 143) bla asidede agbalẽ te [signature] ɖeka sia ɖeka ɖe branch ɖeka ŋu, eyata womate ŋu azã gaɖoɖo [transaction] ɖeka ake le bubu me o.
* Gaɖoɖo ƒe ɣeyiɣi nuvɔ (ZIP 203) ɖe gaɖoɖo ɖa le mempool me ne wometsɔe ɖe nukuku [mining] me hafi gaɖoɖowo ƒuƒoƒe si woɖo la va.

## Tame ƒe Gɔmesese

Nu si nàsrɔ̃: ale si Zcash srɔ̃ be yeatrɔ yeŋutɔ ƒe sewo le dedienyi me, kple nusita dzadzraɖo sia wɔ be mɔ̃ ƒe sewo trɔtrɔ [network upgrade] siwo va emegbe katã, si Sapling dze egɔme kple, nɔ anyi.

Overwinter nye Zcash [mɔ̃ ƒe sewo trɔtrɔ](../start-here/network-upgrades), eye wònye esi gbãtɔ le network la ƒe dɔwɔwɔ gɔmedzedze megbe. Woɖe eƒe nɔnɔme fia le Zcash Improvement Proposals geɖe me: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203), kple [ZIP 143](https://zips.z.cash/zip-0143). Overwinter mehe ɣaɣla ƒe ŋutilã yeye aɖeke kpee o. Le esime menye ema o la, eƒe wɔwɔ hã se protocol la ɖe anyigba be mɔ̃ ƒe sewo trɔtrɔ siwo ava emegbe la nate ŋu ado go le dedie me. Woŋlɔ nu tso mɔ̃ ƒe sewo trɔtrɔ la ŋu le [Electric Coin Company](../zcash-organizations/electric-coin-company) me le Zcash ƒe mɔ̃ ƒe sewo trɔtrɔ ƒe axa dzi.

Nu ka ta esia le vevie. Seseawo trɔtrɔ le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu [blockchain] si le agbe me le afɔku. Ne womewɔe nyuie o la, kadodo ƒe ƒomevi eve ate ŋu awɔ dzeside o, alo woate ŋu akpɔ gaɖoɖo si woɖo be wòawɔ dɔ le ɖoɖonu ɖeka dzi la akpe ɖe bubu dzi. Hafi Overwinter, Zcash menɔ mɔ dzadzɛ si dea mɔ na gaɖoɖo ƒe gatrɔtrɔ o, be woatsɔ akplɔ se trɔtrɔ aɖe ƒe dɔwɔwɔ ɖo. Overwinter wɔe nyuie. Etsɔ mɔ si woɖo ɖi na Zcash be woawɔ mɔ̃ ƒe sewo trɔtrɔ, eye esi le vevie aleke kee la, etsɔ gatrɔtrɔ ƒe xɔɣla le mɔ eve me, ale be gaɖoɖo si le sewo ƒe ƒuƒoƒo ɖeka te la mate ŋu woagatrɔ wɔe le sewo ƒe ƒuƒoƒo bubu te o. Esia ƒe gɔmedzedze na Sapling, kple mɔ̃ ƒe sewo trɔtrɔ siawo katã siwo vae megbe, be woate ŋu awɔe dzadzɛ.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Mɔ̃ ƒe sewo trɔtrɔ ƒe mɔnu

Overwinter ƒo mɔ̃ ƒe sewo trɔtrɔ ƒe mɔ [Network Upgrade Mechanism] si woɖe egɔme le [ZIP 200 ](https://zips.z.cash/zip-0200) me. Mɔ̃ ƒe sewo trɔtrɔ sia sia gɔmeɖe nu eve fifia: gbegbɔgblɔ ɖi ƒe branch ID si na sewo ƒe ƒuƒoƒo si le dzi fifia ŋkɔ, kple dɔwɔwɔ ƒe kɔkɔme, gaɖoɖowo ƒuƒoƒe si dzi se yeyeawo dze egɔme le. Esia na ame sia ame si wɔna Zcash software mɔ ƒe ɣeyiɣi si me wòate ŋu ayɔe hafi woatrɔ.

Overwinter ŋutɔ dze egɔme le mainnet dzi le gaɖoɖowo ƒuƒoƒe 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) kpɔ ale si ɣaɣla dzesi ŋɔŋlɔwo [node] wɔa wo nɔewo ŋu le mɔ̃ ƒe sewo trɔtrɔ ƒe ɣeyiɣi me la ŋu. Do ŋgɔ na dzedze, ɣaɣla dzesi ŋɔŋlɔwo di be yewoakpɔ ɖome kple peer siwo wɔa version ma ke. Ne dzedze va, ɣaɣla dzesi ŋɔŋlɔ aɖe atsɔe ɖe le peer siwo le consensus branch bubu dzi gbɔ, ale be mɔ̃ la ama ɖe akpa nyuie le se yeyewo nu, le kuxi me teƒe o.

### Gaɖoɖo gbugbɔm ƒe ɣaɣla

Gaɖoɖo ƒe megadidi [replay] nye ne ame aɖe tsɔ gaɖoɖo [transaction] si nye etɔ le ɖoɖonu [chain] ɖeka dzi, eye wògbugbɔ ɖo eƒe nyadzɔdzɔ le ɖoɖonu bubu dzi. Overwinter tu mɔ ma kple asidede agbalẽ te [signature] ƒe ɖoɖo yeye, si woɖe fia le [ZIP 143](https://zips.z.cash/zip-0143). Ne gakotoku [wallet] dea asidede agbalẽ te ɖe gaɖoɖo ŋu la, asidede agbalẽ te la ɖe eɖokpe ɖe fifia ƒe ɖoɖonu ƒe gbegbɔgblɔ ɖi [consensus] ƒe alɔdzesi ID ŋu. Gaɖoɖo si woɖe asidede agbalẽ te ɖe eŋu na alɔdzesi ɖeka ko la, menye etɔ le alɔdzesi bubu aɖeke dzi o, le mɔ eve siaa me. Eyae nye megadidi ƒe ɣaɣla le mɔ eve me gɔme.

Esia doa dɔ ɖekae kple gaɖoɖo ƒe nɔnɔme yeye si nye version 3 tso [ZIP 202](https://zips.z.cash/zip-0202), si woyɔna be Overwintered nɔnɔme hã. Etsɔ fOverwintered flag kple version group ID va, siwo fia gbegbɔgblɔ ɖi [consensus] ƒe se ƒomekplɔ si gaɖoɖo aɖe le me. Abe viɖeŋu ene la, asidede agbalẽ te [signature] ƒe ɖoɖo yeye la hã na nuwo ƒe ʋuʋuɖi gaɖoɖowo ƒe kpekpeɖeŋu dze yi kaba.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Gaɖoɖo ƒe ɣeyiɣi nu va yi

[ZIP 203](https://zips.z.cash/zip-0203) tsɔ gaɖoɖo ƒe ɣeyiɣi ƒuƒu vɛ. Gaɖoɖo aɖe ate ŋu aɖo ƒe ɣeyiɣi ƒuƒu ƒe gaɖoɖowo ƒuƒoƒe ƒe teƒe fifia. Ne wometsɔe ɖe nukuku me hafi va teƒe ma dzi o la, ɣaɣla dzesi ŋɔŋlɔwo aɖee le mempool, si nye gaɖoɖo siwo woɖo ɖe mɔ̃ la dzi ke wometsɔ ɖe nukuku me haɖe la ƒe lɔlɔ̃ƒe. Do ŋgɔ na esia, gaɖoɖo aɖe ate ŋu anɔ afima me le ɣeyiɣi didi aɖe me esi wometsɔe ɖe nukuku me o. Ɣeyiɣi ƒuƒu gɔme be gaɖoɖo si tsi aɖe mekpe o la ana eɖe eɖokui le emegbe, si ɖea ŋkuɖeɖe le wò ŋu eye wòna mempool la megbe o kple gaɖoɖo xoxowo siwo wometsɔ ɖe nukuku me haɖe o.

### Afisi wòtso le

Overwinter nye Zcash ƒe mɔ̃ ƒe sewo trɔtrɔ gbã le October 2016 mainnet ƒe dzedze megbe, eye woɖoe ɖe ŋgɔ na Sapling le ta me. Eƒe dɔ nye dzadzraɖoɖo, menye nɔnɔme yeyeawo o. Esi wotsɔ mɔ̃ ƒe sewo trɔtrɔ ƒe mɔ kple gaɖoɖo gbugbɔzã ƒe mɔƒoƒo la ɖe teƒe gbã la, ena mɔ̃ ƒe sewo trɔtrɔ si va emegbe katã (Sapling, Blossom, Heartwood, Canopy, NU5, kple siwo va emegbe) mɔ dedie be woate ŋu adze egɔme.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Nukpɔkpɔ / Ɖɔŋlɔɖi

Overwinter wɔ dɔ abe tɔdzi ƒe mɔtrɔtrɔ ɖe ɣeyiɣi ƒe ɖoɖo yeye me ene. Ame sia ame nya mɔtrɔtrɔ la ƒe ŋkeke tsã (dzedzeƒe kɔkɔe [activation height]) kple ɣeyiɣi ƒe ɖoɖo yeye la ƒe ŋkɔ (gbegbɔgblɔ ɖi ƒe alɔ̃dzesi [consensus branch ID]).

Tiketi sia tiketi sia wode ɣeyiɣi ƒe ɖoɖo si woxɔe na ƒe dzesi ɖe edzi. Tiketi na ɣeyiɣi ƒe ɖoɖo xoxo mele vi o le yeyea dzi, eye tiketi na yeyea hã mele vi o le xoxoa dzi (gaɖoɖo gbugbɔzã ƒe mɔƒoƒo le mɔ evea me [two-way replay protection]). Tiketi sia tiketi sia hã tsɔ ŋkeke mamlɛtɔ si wòate ŋu anɔ dzidzɔe le, ale be tiketi si wometsɔ zã o manɔ anyi tegbee o (gaɖoɖo ƒe nuwuwu ƒe ɣeyiɣi [transaction expiry]).

## Vodada Ƒe Ɖeɖeŋuwo

- **Miele tame be Overwinter tsɔ Sapling kple ɣaɣla gaɖoƒe ƒe dzesiwo kpe ɖe eŋu.** Metsɔ ɣaɣla ƒe nɔnɔme aɖeke kpe ɖe eŋu o. Sapling va megbe le ɣleti ene me eye wotsɔe kpe ɖe eŋu.
- **Miele tame be replay protection wɔa dɔ le mɔ ɖeka ko dzi.** Asidede agbalẽ te dea asi ɖe fifia gbegbɔgblɔ ɖi ƒe branch ID ŋu, eyata meɖe dzɔdzɔ le branch bubu aɖeke dzi le mɔ eveawo siaa me o.
- **Mietsoa June 25 kple June 26 abe nudzɔdzɔ vovovo eve ene.** Dɔwɔwɔ gɔme le 01:37 UTC le June 26, 2018, si nye June 25 le nutomeƒe gaƒoƒo nu le ɣeyiɣi ƒe teƒewo geɖe siwo le ƒuƒoƒe ƒe ɣeto me.
- **Miele mɔm be gaɖoɖo si tsi aɖe anɔ mempool me tegbee.** Ne eƒe ɣeyiɣi ƒuƒu ƒe teƒe va yi la, ɣaɣla dzesi ŋɔŋlɔwo aɖee le.
- **Miele tame be ele be wòawɔ nane tso Overwinter ŋu egbe.** Zcash gakotoku kple ɣaɣla dzesi ŋɔŋlɔ siawo katã le eƒe sewo yome xɔm xoxo.

## Nyaawo ƒe gɔme

| Nya | Gɔmesese bɔbɔe le Yevugbe me |
|---|---|
| Network upgrade (NU) | Se ƒe trɔtrɔ si woɖo ɖekae le Zcash ƒe gbegbɔgblɔ ɖi [consensus] ƒe sewo me, si dzea egɔme le gaɖoɖowo ƒuƒoƒe ƒe teƒe si woɖo ɖa dzi |
| Consensus branch id | Dzesi kpui aɖe si na consensus ƒe se ƒomevi si le dzi fifia |
| Activation height | Gaɖoɖowo ƒuƒoƒe si dzi mɔ̃ ƒe sewo trɔtrɔ ƒe se yeyewo dzea egɔme |
| Replay protection | Se si fiana gaɖoɖo si le ɖoɖonu aɖe te la be megazã le bubu dzi o |
| Mempool | Gaƒuƒoƒo [pool] si me gaɖoɖo siwo woɖo ɖe mɔ̃ la dzi ke wometsɔ ɖe nukuku me haɖe la le |
| Transaction expiry | Gaɖoɖowo ƒuƒoƒe ƒe teƒe si va yi la megbe woaɖe gaɖoɖo si wometsɔ ɖe nukuku me o la le |

## FAQ

Ðe Overwinter trɔ nye ZEC alo nye ɣaɣla? Ao. Overwinter metsɔ nɔnɔme yeye aɖeke vɛ o eye mekpɔ ɣaɣla gaɖoɖowo ŋu o. Enye dodokpɔnu na mɔ̃ ƒe sewo trɔtrɔ siwo ava le dedienyi me. Wò ga kple ɣaɣla metrɔ o.

Ðe Overwinter tsɔ Sapling alo ɣaɣla gaɖoƒe ƒe dzesiwo [address] vɛ? Ao. Overwinter metsɔ ɣaɣla ƒe nɔnɔme aɖeke vɛ o. Edzra anyigba la ɖo be Sapling nate ŋu adze egɔme le dedienyi me emegbe.

Gbegbe ka nye gbegbɔgblɔ ɖi [consensus] ƒe branch ID? E nye dzesi kpui aɖe si na míetsɔa yɔ sewo ƒe ha si le eme fifia. Gaɖoɖowo dea asi le eŋu ne wodea asi le wo te, eye esiae naa Zcash ƒe replay protection.

Nusita teƒe aɖewo gblɔna be June 25 eye bubuwo gblɔna be June 26? Overwinter dze egɔme le 01:37 UTC le June 26, 2018. Esia nye le zã me enumake UTC megbe, eyata le ɣeyiɣi ƒe teƒe geɖe le ƒuta ƒe nutowo me la, gaƒoƒo ƒe gaƒoƒo le June 25 ha. Enye gaɖoɖowo ƒuƒoƒe ma ke kple ɣeyiɣi ma ke.

Nu ka wònye be gaɖoɖo ƒe ɣeyiɣi ƒuƒu le na? Egɔme be gaɖoɖo si wometsɔ ɖe nukuku me kpɔ o manɔ anyi tegbee o. Ne eƒe ɣeyiɣi ƒuƒu ƒe teƒe va yi la, ɣaɣla dzesi ŋɔŋlɔwo aɖee le, ale be mègale fexexe [payment] si tsi aɖe le ŋu fiakɔ o.

Ðe wò hia be nàwɔ nu aɖeke? Ao. Overwinter dze egɔme le 2018 me. Zcash gakotoku alo ɣaɣla dzesi ŋɔŋlɔ yeyetɔ aɖeke de se siawo yome xoxo.

## Dɔ wò ŋutɔ ƒe kpɔkpɔ

Overwinter metsɔ ɣaɣla ƒe nɔnɔme yeye aɖeke vɛ o. Eyata nusita wobuna be enye mɔ̃ ƒe sewo trɔtrɔ siwo le vevie wu le Zcash ƒe ŋutinya me dometɔ aɖe?

<details>
<summary>Ɖoɖo</summary>

Esi wòtso mɔ̃ si mɔ̃ ƒe sewo trɔtrɔ siwo va emegbe katã ɖoa asi le edzi la. Overwinter tsɔ Network Upgrade Mechanism kple gaɖoɖo gbugbɔzã ƒe mɔƒoƒo le afia eve vɛ, eye ena Zcash mɔ kɔkɔe, dedie be wòatrɔ eƒe gbegbɔgblɔ ɖi ƒe sewo. Ne dzadzraɖo sia menɔ o la, Sapling kple mɔ̃ ƒe sewo trɔtrɔ siwo va emegbe mate ŋu adze egɔme le nyuie me o.
</details>

### Nuwo siwo nàkpɔ

[ZIP 200: Network Upgrade Mechanism](https://zips.z.cash/zip-0200)

[ZIP 201: Mɔ̃ ƒe peer ƒe dzikpɔkpɔ na Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Version 3 Gaɖoɖo ƒe Format na Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Gaɖoɖo ƒe Ɣeyiɣi Ƒuƒu](https://zips.z.cash/zip-0203)

[ZIP 143: Gaɖoɖo ƒe Asidede Agbalẽ Te ƒe Kpekpeɖeŋu na Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Mɔ̃ ƒe sewo trɔtrɔ](https://z.cash/upgrade/overwinter/)

### Kpɔ hã

[Zcash Mɔ̃ ƒe sewo trɔtrɔwo](../start-here/network-upgrades)

[Ɣaɣla Gaƒuƒoƒowo](../using-zcash/shielded-pools)

[Ɣaɣla Dzesi Ŋɔŋlɔ Blibowo](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Nu kae nye ZEC kple Zcash](../start-here/what-is-zec-and-zcash)

## Axɔ̃ ƒe axaawo

- [Sprout](/zcash-tech/sprout): dzeɖoɖo gbãtɔ si ŋu Overwinter tu.
- [Sapling](/zcash-tech/sapling): mɔ̃ ƒe sewo trɔtrɔ gbãtɔ si wɔ dɔ kple mɔ si Overwinter ʋu.
- [ZcashMɔ̃ ƒe sewo trɔtrɔ](/start-here/network-upgrades): trɔtrɔawo katã ƒe xexlẽ le woƒe ɖoɖo me.
- [Gaɖoɖo](/using-zcash/transactions): ale si Zcash gaɖoɖo wɔ dɔ na zãlawo.
- [Ɣaɣla dzesi ŋɔŋlɔ blibo](/zcash-tech/full-nodes): software si dea mɔ̃ ƒe sewo dzi.

---

Series: [Mɔ̃ ƒe sewo trɔtrɔ ƒe index](../start-here/network-upgrades) · Do ŋgɔ: [Sprout](../zcash-tech/sprout) · Ememegbe: [Sapling](../zcash-tech/sapling)
