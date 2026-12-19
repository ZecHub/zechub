<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash dze egɔme le October 28, 2016, kple Sprout ɣaɣla gaƒuƒoƒo la.

> **Warning:** NU7 wɔ dɔ le mainnet dzi le gaɖoɖowo ƒuƒoƒe ƒe 3,543,405 dzi le November 6, 2026 (UTC; kpɔ [ZIP 259](https://zips.z.cash/zip-0259)). Tso esia megbe la, ZEC si le Sprout gaƒuƒoƒo la me la mate ŋu azã o, elabena version 4 gaɖoɖowo mate ŋu awɔ dɔ azɔ o (ZIP 2003). Ne wòdi nuŋlɔɖi tso ale si woate ŋu agbugbɔ axɔ ga la ŋu la, xle [Ŋuɖoɖo tso ga siwo wogblẽ ɖi ŋu](/using-zcash/recovering-funds).

## TL;DR

* Sprout ɖo go Zcash, eye wòli tso genesis gaɖoɖowo ƒuƒoƒe [block] si wòdze October 28, 2016.
* Esi wòɖo ɖe go la, ɖaseɖigbalɛ zk-SNARK zk-SNARK ƒe ɣaɣla [shielded] gaɖoɖowo [transaction] siwo nye nuŋutɔwo gbãtɔ nɔa eme: ɖoɖoɖeɖola, xɔɖeɖola kple ga homea ƒe nɔnɔme ɣaɣla, eye mɔ̃ la ate ŋu aɖo gaɖoɖo la ƒe ɖase.
* Eƒe parameter siwo le gbɔna ƒoƒo la va tso Ceremony la me; ame 6 ƒe mɔ̃ ƒe ɖoɖo xexlẽnuwo siwo nɔnɔme bibi nɔa dedie ne ame sia ame si le eme la tsrɔ eƒe nu vevi.
* Sprout nye dzesi si wotsɔna ɖo ɖoɖoƒe na mɔ̃ ƒe sewo trɔtrɔ siwo katã va emegbe. ZIP 200 ɖo eƒe sewo ɖe gbegbɔgblɔ ɖi [consensus] branch ID 0 me.
* Tso NU7 dzi, Sprout gaƒuƒoƒo la me ZEC siwo susɔ la mate ŋu azã o. Womewɔ ga la ƒe dzo o. Kpɔ [Ga siwo wòtsɔ ɖe asi](/using-zcash/recovering-funds).

## Nyatakakawo ƒe Nunya Siwo Wɔna Dɔ

Nu kae nàxɔ tso esia me: Sprout nye afi si Zcash dze egɔme, zi gbãtɔ si ga si le ɣaɣla me, si wòate ŋu ada ɖase le mɔ̃ dzi, wɔ dɔ le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu si le dɔ wɔm la dzi.

Sprout nye Zcash mɔ̃ ƒe gɔmedzedze, menye mɔ̃ ƒe sewo trɔtrɔ [network upgrade] si va emegbe o[](/start-here/network-upgrades). Ewò dze egɔme le gaɖoɖowo ƒuƒoƒe [block] gɔmedzedze dzi le 2016 ƒe Dzome 28. Numbered ZIP aɖeke mele si ɖoa Sprout gɔme o: ZIP ƒe dɔwɔwɔ dze egɔme emegbe kple Overwinter, eye ta la, woɖea Sprout gɔme to Protocol Specification si nɔa gɔmedzedze me Zcash kple nu si woɖo ɖo le egɔme, si wotu eɖo ɖo la dziZerocash. [Electric Coin Company](/zcash-organizations/electric-coin-company) (esime woyɔe be Zerocoin Electric Coin Company), si Zooko Wilcox kplɔ, wòtu eye wòɖo edziSprout. Etsɔ practical zk-SNARK gaɖoɖo ɣaɣla [shielded transactions] gbãtɔwo kple gaƒuƒoƒo ɣaɣla si nɔa gɔmedzedze me va, ale be amewo ate ŋu aɖo ZEC si ame si dɔe, ame si xɔe, kple homea ƒe nɔnɔme woɣla, ke mɔ̃ la gale ŋu kpɔm be gaɖoɖoawo ƒe akɔnta ƒo ƒu nyuie. Ŋkɔ la ɖee fia be ɖoɖonu la nye ɖevi yeye si le tsitsi ge, eye dɔwɔlawo bui be wòanyo.

Nu ka ta esia le vevie. Gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu siwo le ame katã ƒe ŋkume siwo nɔ anyi do ŋgɔ na Sprout la, wotsɔ wò fexexewo ɖo ame katã ƒe ŋkume: ame sia ame ate ŋu akpɔ ame kae ɖo ga na ame kae kple ga ƒe home. Sprout nye mɔ̃ si wɔ dɔ le ŋgɔ, si zãzã faa, si ɣla nya siawo, eye wòɖe ɖase be ame aɖeke mewɔ fu o. Esia le vevie na ɣaɣla si sɔ na ame sia ame ƒe gaŋuɖoɖo, abe ale si wòbu be ga si wòle asi me alo bank statement si ame bubuwo mate ŋu axle o ene. Eɖe ɖase hã be ɣaɣla si le ɖoɖonu dzi la ate ŋu awɔ dɔ le agbe me, menye nuŋlɔɖi si wòle woƒe susu me ko o. Ceremony si wotsɔ wɔ trusted setup si na esia wòdzɔ la zu ŋkuɖoɖo na cryptography dɔwɔwɔ siwo va emegbe, eye ɖaseɖigbalɛ dɔwɔƒe si wòle fafa, si ƒe nudzɔdzɔwo xɔa ŋutilã ƒe ŋusẽ geɖe si Sprout tsɔ vɛ lae na dɔwɔlawo wɔ Sapling le ɣleti eve megbe.

### ɣaɣla gaƒuƒoƒo gbãtɔ

Sprout wɔ gaɖoƒe ƒe dzesi ƒome eve. Gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi (t-addresses) wɔ dɔ abe Bitcoin ene, eye nyatakakawo le ame katã ƒe ledger la dzi. Gaɖoƒe ƒe dzesi siwo le ɣaɣla me (z-addresses) ɖoa ga ɖe Sprout [ɣaɣla gaƒuƒoƒo](/using-zcash/shielded-pools) me, afi si ame si doa ga, ame si xɔa, kple ga ƒe home le ɣaɣla me. Nusi wɔa dɔ lae nye [zk-SNARKs](/zcash-tech/zk-snarks), zero-knowledge ɖaseɖigbalɛ siwo na gaɖoɖo ate ŋu aɖe eƒe dɔdzikpɔkpɔ fia, be gaɖoɖo ɖeka medo ga ɖe ɖoɖo me zi eve o, eye ga ƒe homewo sɔ ɖe wo nɔewo ŋu, evɔ womeɖe nyatakakawo le eme fũ o. Sprout nye zi gbãtɔ si esia wɔ dɔ le crypto ga si le dɔ wɔm la me.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Ceremony la

zk-SNARKs si le Sprout me hiã public parameters ƒome ɖeka, eye be woawɔ wo dɔ nyuie la, ehiã setup si woawɔ zi ɖeka si woyɔna be Ceremony la. Ame 6 siwo nɔ afi siwo didi le wo nɔewo gbɔ la, wo dometɔ ɖesiaɖe wɔ eƒe asixɔxɔƒe si wole ɣaɣla me, si woyɔna be toxic waste. Ne ame aɖe kaƒuƒu asixɔxɔƒe bliboawo la, ate ŋu awɔ ZEC tso naneke me. Woɖo ɖoɖo la be nudzɔdzɔ sia nanye se bɔbɔe: ne ame ɖeka ke wɔe tsɔ eƒe asixɔxɔƒe vuvɔ la, ame aɖeke mate ŋu agbugbɔ axɔ ɣaɣla nyawo blibo o, eye ame aɖeke mate ŋu awɔ ga vɔ̃ o. Ame siwo ŋkɔwo le ame katã ƒe ŋkume la dometɔwoe nye Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, kple Derek Hinch tso NCC Group. Ame ɖeka di be eŋkɔ manɔ ame katã ƒe ŋkume o.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Gbãtɔ si dze egɔme

Sprout nye teƒe si later trɔtrɔ ɖesiaɖe tu ɖe dzi. Ne mɔ̃-ɖoɖo ƒe se trɔtrɔ ƒe mɔ va kple Overwinter la, etɔ asi ɖe se gbãtɔwo ŋu be consensus branch ID 0, si gɔme nye be womewɔ upgrade aɖeke haɖe o. Nu sia nu tso esia megbe (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, kple esiwo gbɔna) le ɖoɖonu si Sprout dze egɔme la dzi. Wogblɔ dɔdzikpɔkpɔ la ƒe nyawo ɖi le August 2016 be genesis anye le October 28; Ceremony la wɔ dɔ le kwasiɖa siwo va do ŋgɔ, eye genesis gaɖoɖowo ƒuƒoƒe la ƒe ŋkekea si wotsɔ ɖo ɖe eŋu la ɖe fia be October 28, 2016, le 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Nɔnɔmetata / Sɔhɛ

Sprout wɔa dɔ abe agbalẽƒe gbãtɔ si ƒe gliwo nye ahlɔ̃ ene. Ame sia ame ate ŋu akpɔ agbalẽwo yina eme eye wòdona le eme, eye ame sia ame ate ŋu akpɔe be woxɔ agbalẽ ƒe stamp ɖesiaɖe ƒe fe. Ame aɖeke mate ŋu axle ŋkɔ siwo le agbalẽ ƒe envelope dzi alo akpɔ nu si le eme o.

Ceremony la wɔa dɔ abe stamp ƒe mold gã si woɖe ɖe akpa 6 me, eye wode akpa siawo na ame 6 le du vovovowo me ene. Ame ɖesiaɖe ƒoa eƒe akpa ne wòwu dɔ la. Ne akpa ɖeka ke bu la, ame aɖeke mate ŋu agbugbɔ axɔ mold la, eye wòawɔ stamp vɔ̃ o.

## Nuwɔna Vɔ̃ Siwo Wɔna

- **Yɔm Sprout be mɔ̃ ƒe sewo trɔtrɔ.** Sprout nye dɔdzikpɔkpɔ la ŋutɔ. Ewɔ dɔ tso gaɖoɖowo ƒuƒoƒe 0 dzi, eyata dɔdzikpɔkpɔ ƒe gaɖoɖowo ƒuƒoƒe aɖeke mele esi o.
- **Di Sprout ZIP.** ZIP dɔwɔwɔ la dze emegbe kple Overwinter. Woɖe Sprout gɔme le Zcash Protocol Specification kple Zerocash construction la me.
- **Susu be Ceremony la hia be wòaka ɖe ame 6 siawo katã dzi.** Ame ɖeka si wɔe nyuie, si tsɔ eƒe akpa vuvɔ, sɔ na be woaɖe ga vɔ̃ wɔwɔ ɖa ZEC.
- **Susu be wò gakotoku la zãa Sprout gaƒuƒoƒo la egbe.** Gakotoku geɖe zãa ɣaɣla gaƒuƒoƒo yeye tso Sapling va yi.
- **Susu be yèate ŋu aɖo ZEC tso Sprout me ne NU7 va yi.** Version 4 gaɖoɖowo mate ŋu awɔ dɔ azɔ o, eyata womeate ŋu azã Sprout ga siwo le mɔ̃ si le dɔ wɔm fifia la dzi o.

## Nu si dzɔ na Sprout le 2026

Sprout megaxɔ ga yeye o tso esime [Canopy](/zcash-tech/canopy) wɔ dɔ le 2020. NU7 ɖe mɔ mamlɛ si nɔ be woazã ga si gblẽ ɖi la ɖa.

1. **September 2026:** le NU7 gaƒe asi-nɔla ƒe abia me la, ame siwo tsɔ ɖoɖo ɖe eŋu la de asi be woaɖe Sprout gaɖoɖowo ɖa. Kpɔ [Gaƒe Asi-nɔlawo ƒe ɖoɖoɖeɖe tso ɣaɣla ŋu](/zcash-tech/shielded-coinholder-voting).
2. **November 6, 2026:** NU7 wɔ dɔ le gaɖoɖowo ƒuƒoƒe 3,543,405. Ebe version 4 gaɖoɖowo, gaɖoɖo ƒe nɔnɔme ɖeka si ate ŋu azã be woaɖo Sprout ga la ɖa ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Emegbe:** ZEC 12,224 abe wo gblẽ ɖi le gaƒuƒoƒo la me ene, le ale si ZecStats si [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze) yɔ la nu. Kwasiɖa ɖeka do ŋgɔ la, wòle ZEC 22,263 abe ene, le [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool) nu.

Ga siawo mate ŋu azã le se siwo le dɔ wɔm fifia la te o, ne ame aɖe si xɔ eƒe gaɖoƒe ƒe dzesi la hã. Womeɖe ga la ɖa o, eye wòanɔ ga si woɖe ɖa la ƒe home me. ZIP 2003 ɖe mɔ na be woagbugbɔ ade asi le eme le upgrade si ava la me, gake eɖo ŋku be woate ŋu meɖe mɔ be woazã ga la o. Sean Bowe do gbe be woawɔ ɖoɖo si me woƒe nu-nɔla ɖe woƒe nu-nɔlawo ƒe nu, eye wotsɔ ga la ɖo gaƒuƒoƒo si wozãna me, eye womede asi ɖe ga si woagbugbɔ axɔ ƒe mɔ aɖeke ŋu haɖe o. Sprout gaɖoƒe ƒe dzesiwo dzea egɔme kple "zc", esia naa nɔvi vevie ne wòle gakotoku si xoxo ƒe nuŋlɔɖiwo kpɔm.

## Nyagɔmeɖeɖe ƒe Gɔmeɖeɖe

| Nyawo | Gɔmeɖeɖe bɔbɔe |
|---|---|
| zk-SNARK | Zero-knowledge ɖaseɖigbalɛ si ɖea fia be gaɖoɖo la wɔ dɔ nyuie, evɔ meɖea ame si doa ga, ame si xɔa, alo ga ƒe home fia o |
| ɣaɣla gaƒuƒoƒo | Zcash ƒe akpa si le ɣaɣla me, afi si ga ƒe home kple ame siwo kplɔe le ɣaɣla me. Sprout gaƒuƒoƒo lae nye gbãtɔ |
| z-address kple t-address | z-address le ɣaɣla me, eye wòɣla nuŋlɔɖiwo. t-address le nuwo ƒe ʋuʋuɖi me, eye wòɖea nuŋlɔɖiwo fia le ledger si ame katã kpɔna la dzi |
| Ceremony la | 2016 ƒe setup si ame geɖe wɔ, si wɔ Sprout ƒe public parameters, eye wòɖe toxic waste la ɖa emegbe |
| Toxic waste | Ceremony la ƒe gaɖoɖe ƒe akpa siwo le ɣaɣla me, siwo wòhiã be woaƒo vuvɔ ale be woaɖe mɔ be woaɖe ZEC ga vɔ̃ o |
| Consensus branch id 0 | Ŋkɔ si wotsɔ na Sprout ƒe sewo, si gɔme nye be wònye teƒe si wòle do ŋgɔ na mɔ̃ ƒe sewo trɔtrɔ ɖesiaɖe |

## FAQ

Ðe Sprout trɔna nye ZEC alo nye ɣaɣla egbe? Ne wòle ZEC si le Sprout gaƒuƒoƒo la me la ko. NU7 wɔ be ZEC maɖe asi o le November 6, 2026. ZEC si le gaƒuƒoƒo yeye me la meɖe asi o, eye wò ɣaɣla le gakotoku kple gaƒuƒoƒo si wòle zãm fifia la gbɔ.

Ðe mate ŋu agbugbɔ axɔ ZEC si gblẽ ɖi le Sprout me? Menye egbe o. Womede asi ɖe ga si woagbugbɔ axɔ ƒe mɔ aɖeke ŋu haɖe o. ZIP 2003 ɖe mɔ na be woagbugbɔ ade asi le eme le upgrade si ava la me, gake eɖo ŋku be esia mate ŋu adzɔ kpɔ o, eye Sean Bowe do gbe be woawɔ ga si woagbugbɔ axɔ ƒe ɖoɖo. Womeɖe ga la ɖa o.

Nu ka ta ŋkɔZIP ƒe xexlẽme mele Sprout ŋu o? ZIP dɔwɔwɔ dze emegbe kple Overwinter upgrade la. Sprout nye dɔdzikpɔkpɔ gbãtɔ, si woɖe gɔme le Zcash Protocol Specification kple Zerocash construction si wotsɔ wɔe la me. ZIP 200 gblɔ tso Sprout ŋu le emegbe ko, abe consensus branch ID 0 ene, si nye teƒe si wòle do ŋgɔ na upgrade ɖesiaɖe.

Ðe wòhiã be makpɔ ame 6 siwo nɔ Ceremony la me dzi? Woɖo setup la ale be wòhiã ame ɖeka ko si wɔe nyuie. Ame ɖesiaɖe si asixɔxɔƒe ɖeka le asi me, eye ne ame ɖeka ke tsɔ eƒe asixɔxɔƒe vuvɔ la, ame aɖeke mate ŋu agbugbɔ axɔ ɣaɣla nyawo blibo o, eye ame aɖeke mate ŋu awɔ ZEC vɔ̃ o. Ame 5 ƒe ŋkɔwo le ame katã ƒe ŋkume, eye ame ɖeka ƒe ŋkɔ medze le ame katã ƒe ŋkume o.

Ðe Sprout gaƒuƒoƒo lae nye si nye gakotoku zãa fifia? Menye nenema o. Sprout nye ɣaɣla gaƒuƒoƒo gbãtɔ, gake upgrade siwo va emegbe abe Sapling ene tsɔ ɣaɣla ƒe nɔnɔme si wɔa dɔ kaba vɛ, eye gakotoku geɖe zãa gaƒuƒoƒo yeye egbe. Sprout le vevie hã abe dɔ si ɖe ɖase fia be gaɖoɖowo si le ɣaɣla me, si wòate ŋu ada ɖase le wo ŋu la, ate ŋu awɔ dɔ le mɔ̃ si le dɔ wɔm la dzi ene.

Nukae wɔ Sprout to Bitcoin ŋu? Bitcoin ɖoa fexexe ɖesiaɖe ɖe ame katã ƒe ledger dzi, afi si wòate ŋu akpɔ ga ƒe home kple gaɖoƒe ƒe dzesiwo. Sprout tsɔ ɣaɣla gaɖoɖowo vɛ siwo ɣla ame si doa ga, ame si xɔa, kple ga ƒe home, eye mɔ̃ la hã ate ŋu akpɔe be gaɖoɖo la wɔ dɔ nyuie. Etsɔ gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me hã ɖeɖi, ale be nɔnɔme eve siawo katã le ɖoɖonu ɖeka dzi.

## Dze ŋkuɖoɖo wò ŋutɔ

Sprout yɔna zi geɖe be mɔ̃ ƒe sewo trɔtrɔ si ƒe dɔdzikpɔkpɔ ƒe gaɖoɖowo ƒuƒoƒe le. Nu ka ta esia meɖe nya la gɔme blibo o?

<details>
<summary>Nyɔɖeɖe</summary>

Sprout nye Zcash ƒe dɔdzikpɔkpɔ gbãtɔ, menye upgrade si va emegbe o. Ewɔ dɔ tso genesis gaɖoɖowo ƒuƒoƒe la (gaɖoɖowo ƒuƒoƒe 0) dzi le October 28, 2016, eyata dɔdzikpɔkpɔ ƒe gaɖoɖowo ƒuƒoƒe aɖeke mele esi o. Mɔ̃-ɖoɖo ƒe se trɔtrɔ ƒe mɔ va emegbe, eye wòɖo ŋkɔ ɖe Sprout ƒe sewo dzi be consensus branch ID 0, si nye teƒe si wòle do ŋgɔ na upgrade ɖesiaɖe.
</details>

### Nunyaƒe

[ZIP 200: Mɔ̃ ƒe Se Trɔtrɔ Ƒe Mɔ](https://zips.z.cash/zip-0200)

[Zcash mɔ̃ ƒe sewo trɔtrɔ](https://z.cash/upgrade/)

[Electric Coin Company: Zcash Sprout dɔdzikpɔkpɔ](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Ceremony la Ƒe Nɔnɔme](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash ɖe asi le $16 million ɖe eƒe ɣaɣla gaƒuƒoƒo xoxowo ŋu](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Kpɔ esiwo hã

[Gaƒuƒoƒo Siwo Le ɣaɣla Me](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash Mɔ̃ Ƒe Sewo Trɔtrɔ](/start-here/network-upgrades)

[Nukae nye ZEC kple Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Nyatakakawo Ƒe Aƒewo

- [Overwinter](/zcash-tech/overwinter): mɔ̃ ƒe sewo trɔtrɔ gbãtɔ si va emegbe Sprout.
- [Sapling](/zcash-tech/sapling): ɣaɣla ƒe nɔnɔme si wɔa dɔ kaba, si va emegbe Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): ɖaseɖigbalɛ siwo na Sprout gaɖoɖowo le ɣaɣla me, eye wòate ŋu ada ɖase le wo ŋu.
- [Gaƒuƒoƒo Siwo Le ɣaɣla Me](/using-zcash/shielded-pools): ale si Sprout gaƒuƒoƒo la sɔ kple gaƒuƒoƒo siwo zãna fifia.
- [NU7](/zcash-tech/nu7): upgrade si wɔ be womegana ga tso Sprout gaƒuƒoƒo la me o.
- [Ga Si Woagbugbɔ Axɔ](/using-zcash/recovering-funds): nyatakakawo tso mɔ siwo le ga siwo xoxo ŋu.

---

Series: [Mɔ̃ Ƒe Sewo Trɔtrɔ Ƒe Xexlẽdzesi](/start-here/network-upgrades) · Esi kplɔe: [Overwinter](/zcash-tech/overwinter)
