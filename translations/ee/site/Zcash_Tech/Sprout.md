<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Aɖe Axawo Ŋu"/>
</a>

# Sprout

> Zcash dze egɔme le October 28, 2016, kple Sprout ɣaɣla [shielded] gaƒuƒoƒo [pool].

> **Nuxlɔ̃ame:** NU7 dze egɔme le mainnet dzi, le teƒe 3,543,405, le 6 November 2026 (UTC; kpɔ [ZIP 259](https://zips.z.cash/zip-0259)). Tso esia megbe la, ZEC si le Sprout gaƒuƒoƒo me la mate ŋu wɔ fexexe o elabena version 4 gaɖoɖowo mexɔa dzesi akpɔ o (ZIP 2003). Ne èdi nuŋɔŋlɔ si le mɔ̃ɖoɖo ƒe mɔnuwo ŋu la, xlẽ [Gaxɔ ga siwo](../using-zcash/recovering-funds).

## Le kpuie

* Sprout ɖe Zcash gɔme, eye wòle agbe tso genesis block dzi le October 28, 2016.
* Eɖe zk-SNARK ɣaɣla [shielded] gaɖoɖowo [transactions] siwo wɔnɔ dɔ me gbãtɔ fia: amesi dɔe, amesi xɔe, kple gaƒe la nɔ ɣla, eye network la ate ŋu aɖe gaɖoɖo la ƒe ɖase.
* Eƒe public parameters tso Ceremony, ame adẽ ƒe ɖoɖo si le dedie ne hã ame ɖeka ko ƒe nya me tɔ asrɔ eƒe dzɔdzɔe, me.
* Sprout nye gɔmeɖoƒe na mɔ̃ ƒe sewo trɔtrɔ siawo katã siwo va emegbe. ZIP 200 yɔ eƒe sewo be gbegbɔgblɔ ɖi [consensus] ƒe branch ID 0.
* Tso NU7, ZEC siwo le Sprout gaƒuƒoƒo me la megbɔna o. Wometsɔ gaawo wɔ dzo o. Kpɔ [Gaxɔxɔ](/using-zcash/recovering-funds).

## Gɔmeɖeɖe Vevi

Nu si nàkpɔe: Sprout nye afi si Zcash dze egɔme le, esi wòwɔ ga si le ɣaɣla me eye wòate ŋu aɖe eɖokui fia le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu si le agbe dzi me zi gbã.

Sprout nye Zcash network ƒe gɔmedzedze, menye [mɔ̃ ƒe sewo trɔtrɔ network upgrade](../start-here/network-upgrades) si va megbe o. Ede dɔ le genesis block dzi le October 28, 2016. ZIP si wode xexlẽ mele o la mee ɖe Sprout gɔme o: ZIP ƒe ɖoɖo la dze egɔme emegbe kple Overwinter, eyata Sprout ƒe numetoto tso Zcash Protocol Specification gbãtɔ kple Zerocash ƒe tutu si dzi wotu e la dzi. [Electric Coin Company](../zcash-organizations/electric-coin-company) (le esime ma me la, Zerocoin Electric Coin Company), si Zooko Wilcox nɔ kplɔm, wɔe eye wodo e ɖe asi. Sprout ɖe zk-SNARK ɣaɣla [shielded] gaɖoɖowo [transactions] siwo wɔnɔ dɔ me gbãtɔ kple ɣaɣla gaƒuƒoƒo [pool] gbãtɔ fia, ale be amewo ate ŋu adɔ ZEC kple amesi dɔe, amesi xɔe, kple gaƒe si woɣla, ke network la hã kpɔ be gaƒeawo ƒe akonta sɔ. Ŋkɔ la fia ɖoɖonu [chain] ɖevi si mele tsitsi me, si timu la katã xɔe se be wòatsi.

Nu ka ta esia le vevie. Gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu siawo katã siwo nɔ anyi hafi Sprout la ɖea wò fexexewo fia: ame sia ame ate ŋu akpɔ ame si xe ga na ame kae kple gaƒe si wòxe. Sprout nye network gbãtɔ si le agbe me eye zãzã faa [permissionless], si te ŋu fia nudzɔdzɔ siawo le ɣaɣla me eye wòagaɖe ɖase be ame aɖeke mele aʋaʋã wɔm o. Esia le vevie na ga ƒe ɣaɣla si le amewo ƒe gbe sia gbe agbeme, si nèle mɔ kpɔm na le cash alo bank ƒe nyagbalẽ si ame bubu mate ŋu axlẽ o me. Egblɔ hã be ɣaɣla sesẽ si le ɖoɖonu dzi [on-chain] ate ŋu awɔ dɔ le nuwɔna me, ke menye agbalẽ ƒe aɖaŋu ko o. Mɔ̃ ƒe ɖoɖo xexlẽnuwo [trusted setup] ƒe Ceremony si na esia dzɔ la zu kpɔɖeŋu na cryptography ƒe dɔwo si va megbe, eye ɖaseɖigbalɛ [proof] ƒe mɔɖoɖo si blea ɣeyiɣi eye wòhia memory geɖe, si Sprout va kple la, eyae wɔ be timu la tu Sapling le ƒe eve megbe.

### Ɣaɣla gaƒuƒoƒo gbãtɔ [First shielded pool]

Sprout wɔ gaɖoƒe ƒe dzesi [address] ƒomevi eve. Nuwo ƒe ʋuʋuɖi [transparent] gaɖoƒe ƒe dzesiwo (t-addresses) wɔ dɔ abe Bitcoin ene, eye nudzɔdzɔwo katã le agbalẽ si le dukɔ bliboa ƒe asi me dzi. Ɣaɣla gaɖoƒe ƒe dzesiwo (z-addresses) ɖoa ga ɖe Sprout [ɣaɣla gaƒuƒoƒo](../using-zcash/shielded-pools) me, afi si ame si do ga, ame si xɔ ga, kple gaƒe la katã nɔa ɣaɣla me. Nunya si le eme nye [zk-SNARKs](../zcash-tech/zk-snarks), zero-knowledge ɖaseɖigbalɛwo siwo na gaɖoɖo aɖe ate ŋu afia be enyo, ne ga meɖo zi eve o eye asitsɔwo ƒe xexlẽ sɔ, ke mefia nudzɔdzɔ aɖeke o. Sprout nye zi gbãtɔ si esia wɔ dɔ le production me le cryptocurrency si le agbe me dzi.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Kɔnu

zk-SNARKs si le Sprout me hia public parameters aɖe, eye be woawɔ wo dedie la, ehia mɔ̃ ƒe ɖoɖo zi ɖeka si woyɔna be Ceremony. Ame ade siwo nɔ teƒe vovovo kple didi me la, ame sia ame wɔ dɔ kple ɣ secret aɖe, si woyɔna be toxic waste. Ne ame aɖeke ate ŋu afɔ nu siwo katã ƒo ƒu ake la, ate ŋu awɔ ZEC tso naneke me. Aɖaŋua trɔ afɔku sia zu se bɔbɔe aɖe: Ne ame ɖeka ko hã tsrɔ eƒe akpa la, woagate ŋu afɔ secret bliboa ƒo ƒu ake o, eyata ga ƒe aʋaʋã wɔwɔ megate ŋu adzɔ o. Ame siwo ƒe ŋkɔwo woɖe fia le dukɔ bliboa me la domee nye Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, kple Derek Hinch tso NCC Group. Ame ɖeka tia be yeanɔ ŋkɔmanya me.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Dzodzoƒe

Sprout nye gɔmeɖoƒe si tɔtrɔ yeyewo katã tu ɖo. Esi mɔ̃ ƒe sewo trɔtrɔ ƒe mɔnu va kple Overwinter la, eƒo dzesi se gbãtɔwo be wo nye consensus branch ID 0, si fia ko be mɔ̃ ƒe sewo trɔtrɔ aɖeke mede dzi haɖe o. Nu siawo katã siwo va emegbe (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, kple siwo kplɔe ɖo) le ɖoɖonu si Sprout dze egɔme la dzi. Wogblɔ ɖe go le ƒe 2016 ƒe tedoxe me be woadze egɔme le kele 28 lia ƒe 2016 me; Ceremony la wɔ le kwasiɖawo siwo le esime la ƒe do ŋgɔ me, eye genesis gaɖoɖowo ƒuƒoƒe la ƒe gaƒoƒo si wode ɖe eme sesĩe la gblɔ be kele 28 lia ƒe 2016, le gaƒoƒo 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Nukpɔkpɔ [Visual] / Sɔsɔsɔ ƒe kpɔɖeŋu [Analogy]

Sprout wɔa dɔ abe posita ƒe dɔwɔƒe gbãtɔ si ƒe gliwo nye klasi ene. Ame sia ame ate ŋu akpɔ agbalẽwo ge ɖe eme eye woado go, eye ame sia ame ate ŋu akpɔe be woxe fe na tɔtsɔ ɖe agbalẽ sia kple sia dzi. Ame aɖeke mate ŋu axlẽ ŋkɔ siwo le envɛlopwo dzi alo akpɔ nu si le wo me o.

Ceremony la wɔa dɔ abe asi dzesi ƒe nuwɔƒe gã aɖe si wotia kɔkɔe me yi akpa ade eye wotsɔ na ame ade le du vovovo me ene. Ame sia ame ƒua eƒe akpa ne wuwɔ dɔa nu. Ne akpa ɖeka hã bu la, ame aɖeke mate ŋu atu nuwɔƒea ake eye wòatsi asi dzesi aʋaʋãwo o.

## Vodada siwo wowɔa zi geɖe

- **Yɔm na Sprout be ye nye mɔ̃ ƒe sewo trɔtrɔ.** Sprout nye hadzidzi ŋutɔ. Enɔ wɔwɔm tso gaɖoɖowo ƒuƒoƒe 0 me, eyata menye dɔwɔwɔ ƒe kɔkɔe teƒe aɖeke si wònɛ o.
- **Dim be wòakpɔ Sprout ZIP.** ZIP ƒe wɔwɔ dze egɔme emegbe kple Overwinter. Woɖe Sprout ƒe nyateƒe gɔme le Zcash Protocol Specification kple Zerocash ƒe tutu me.
- **Bubu be ele be nàxɔ dzi ase na Ceremony me tɔgbui ade siawo katã.** Ame ɖeka si wɔ nyateƒe eye wòtsrɔ eƒe akpa la ɖeɖe koe dze be wòagbe ɖaseɖigbalɛ ZEC siwo woɖo be woɖe wɔnɛ la.
- **Bubu be wò gakotoku zãa Sprout gaƒuƒoƒo egbe.** Gakotoku geɖe zãa ɣaɣla gaƒuƒoƒowo siwo yeyee tso Sapling yi dzi.
- **Lalam be nàte ŋu aɖe ZEC le Sprout me le NU7 megbe.** Version 4 gaɖoɖowo meganye esiwo sɔ o, eyata Sprout ƒe gawo menɔ ŋu be woate ŋu azi wo ɖe network si le fifia me o.

## Nyawo ƒe Gɔmeɖeɖe

| Nyagblɔɖi | Gɔme si le English bɔbɔe me |
|---|---|
| zk-SNARK | Zero-knowledge ɖaseɖigbalɛ si fia be gaɖoɖo aɖe nyo, ke mefia ame si do ga, ame si xɔ ga, alo gaƒe o |
| Shielded pool | Zcash ƒe akpa si le ɣaɣla me, afi si gaƒewo kple amewo ƒe nyawo le ɣaɣla me. Sprout gaƒuƒoƒo nye gbãtɔ |
| z-address and t-address | z-address nye ɣaɣla eye wòna nudzɔdzɔwo nɔ ɣaɣla me. t-address nye nuwo ƒe ʋuʋuɖi eye wòfia nudzɔdzɔwo le agbalẽ si le dukɔ bliboa ƒe asi me dzi |
| The Ceremony | Ƒe 2016 ame geɖe ƒe mɔ̃ ƒe ɖoɖo si wɔ Sprout ƒe public parameters eye wotsrɔ toxic waste la |
| Toxic waste | Secret key ƒe akpawo tso Ceremony me siwo wòhia be woatsrɔ, be woagate ŋu awɔ ZEC aʋaʋã o |
| Consensus branch id 0 | Ŋkɔ si wotsɔ na Sprout ƒe sewo, si fia be nye gɔmeɖoƒe hafi mɔ̃ ƒe sewo trɔtrɔ aɖeke ava do |

## Biabia Siwo Wobia Zi Geɖe

Ðe Sprout trɔm wò ZEC alo wò ɣaɣla egbea? Ao. Sprout nye xexlẽme, dzeɖoɖo si dze ɖoɖonu si wò ZEC le dzi egɔme. Wò coins kple wò ɣaɣla egbe dze gakotoku [wallet] kple ɣaɣla gaƒuƒoƒo si nèzã fifia ŋu, menye nu aɖeke si wòhia be nàwɔ tso Sprout ta o.

Nu ka ta womeɖo ZIP xexlẽnu na Sprout o? ZIP ƒe dɔwɔwɔ [process] dzi tso emegbe kple Overwinter mɔ̃ ƒe sewo trɔtrɔ [network upgrade]. Sprout nye dzidzime ƒe dɔwɔwɔ, si Zcash Protocol Specification kple Zerocash ƒe tutu, si wotu eƒe dzi la, gblɔe. ZIP 200 gblɔ Sprout koe le emegbe nukpɔm, abe gbegbɔgblɔ ɖi [consensus] ƒe branch ID 0 ene, si nye gɔmedzedze va yi ɖo mɔ̃ ƒe sewo trɔtrɔ aɖeke mede o.

Mele be wòhia be wòatsɔ dzidzɔ na amedzrowo ade le Ceremony me oa? Wotu ɖoɖoa ale be, wòle be ame ɖeka koe nanɔ nyateƒe. Ame sia ame kpɔ dzɔdzɔme ƒe akpa ɖe asi, eye ne ame ɖeka koe hã gbã eƒe la, womate ŋu awɔ dzɔdzɔme bliboa ɖo ake o, eye ame aɖeke mate ŋu awɔ ZEC atam o. Wodo ŋkɔ na amedzrowo atɔ̃ le dukɔ bliboa me, eye ame ɖeka nɔ agbã.

Ðe Sprout gaƒuƒoƒo nye esi wò gakotoku zãna fifiaa? Ðewohĩ ao. Sprout nye ɣaɣla gaƒuƒoƒo gbãtɔ, ke mɔ̃ ƒe sewo trɔtrɔ siwo va megbe abe Sapling ene va kple ɣaɣla ƒe aɖaŋu si le kabakaba wu, eye gakotoku geɖewo zãna gaƒuƒoƒowo siwo yeyee egbe. Sprout gale vevie hã abe dɔ si ɖe ɖase be gaɖoɖowo si le ɣaɣla me eye woate ŋu aɖe eɖokui fia ate ŋu awɔ dɔ le network si le agbe me dzi ene.

Nu kae wɔ be Sprout to vovo na Bitcoin? Bitcoin ɖoa fexexe sia fexexe ɖe agbalẽ si le dukɔ bliboa ƒe asi me dzi, afi si gaƒewo kple gaɖoƒe ƒe dzesiwo le ʋuʋuɖi me. Sprout tsɔ ɣaɣla gaɖoɖowo kpe ɖe eŋu, siwo ɣlaa ame si do ga, ame si xɔ ga, kple gaƒe la, ke wòna network la ate ŋu aka ɖe edzi be gaɖoɖoa nyo. Ewɔ nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesiwo hã ɖe eŋu, ale be mɔ eve siawo katã le ɖoɖonu ma ke dzi.

## Do wò gɔmesese kpɔ

Sprout woyɔna zi geɖe be mɔ̃ ƒe sewo trɔtrɔ kple dzeɖoɖo ƒe teƒe. Nu ka ta esia menye nyateƒe bliboa o?

<details>
<summary>Ŋuɖoɖo</summary>

Sprout nye Zcash ƒe dzidzime gɔmedzedze, menye mɔ̃ ƒe sewo trɔtrɔ si va emegbe o. Wòle dɔm tso genesis gaɖoɖowo ƒuƒoƒe (gaɖoɖowo ƒuƒoƒe 0) le October 28, 2016 dzi, eyata mele dɔwɔwɔ ƒe teƒe kɔkɔe aɖeke si wòate ŋu aɖo asi ƒe o. Mɔ̃ ƒe sewo trɔtrɔ ƒe ɖoɖo va emegbe eye wòde dzesi na Sprout ƒe sewo be wonye gbegbɔgblɔ ɖi ƒe branch ID 0, si nye gɔmedzedze ƒe sewo hafi mɔ̃ ƒe sewo trɔtrɔ aɖeke ava.
</details>

### Nu Siwo Wòate Ŋu Azã

[ZIP 200: Network Upgrade Mechanism](https://zips.z.cash/zip-0200)

[Zcash mɔ̃ ƒe sewo trɔtrɔwo](https://z.cash/upgrade/)

[Electric Coin Company: Zcash Sprout ƒe dzeɖoɖo](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Ceremony ƒe Ŋuɖoɖo](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Kpɔ Hã

[Ɣaɣla Gaƒuƒoƒowo](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash Mɔ̃ ƒe Sewo Trɔtrɔwo](../start-here/network-upgrades)

[Nu kae nye ZEC eye Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Axa siwo do ŋu

- [Overwinter](/zcash-tech/overwinter): Mɔ̃ ƒe sewo trɔtrɔ [network upgrade] gbãtɔ le Sprout megbe.
- [Sapling](/zcash-tech/sapling): Ɣaɣla [shielded] ƒe ɖoɖo le tsɔtsɔme si dze Sprout yome.
- [zk-SNARKs](/zcash-tech/zk-snarks): Ɖaseɖigbalɛ [proof] siwo na Sprout gaɖoɖowo [transaction] nanye ɣaɣla eye woate ŋu akpɔ wo ƒe nyateƒe.
- [Ɣaɣla Gaƒuƒoƒowo](/using-zcash/shielded-pools): Ale si Sprout gaƒuƒoƒo [pool] sɔ kple gaƒuƒoƒowo siwo wozã egbe.
- [NU7](/zcash-tech/nu7): Mɔ̃ ƒe sewo trɔtrɔ si tɔ gaɖoɖo tso Sprout gaƒuƒoƒo me.
- [Gaxɔxɔgbɔgblɔ](/using-zcash/recovering-funds): Nya tso mɔ siwo dzi wòate ŋu axɔ xoxɔ gaƒe siwo le asi.

---

Series: [Mɔ̃ ƒe sewo trɔtrɔwo ƒe index](../start-here/network-upgrades) · Esi kplɔe ɖo: [Overwinter](../zcash-tech/overwinter)
