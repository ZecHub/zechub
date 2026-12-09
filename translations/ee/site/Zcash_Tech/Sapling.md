<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling dze dɔ wɔm le Zcash mainnet me le gaɖoɖowo ƒuƒoƒe 419,200 (October 29, 2018, 02:15 UTC).

> **Ŋutinya si va yi.** Axadzinu sia ɖe Sapling ŋuti le ale si wònɔ esime wòva dze dɔ wɔm le October 29, 2018. Mɔ̃ ƒe sewo trɔtrɔ siwo va emegbe ate ŋu atrɔ se siawo. Le nɔnɔme si li fifia la ŋuti la, kpɔ [Mɔ̃ ƒe sewo trɔtrɔ](/start-here/network-upgrades).

Sapling nye Zcash mɔ̃ ƒe sewo trɔtrɔ gã evea, eye wòva dze dɔ wɔm le Zcash ƒe ƒe eve ƒe ŋkeke dzi. E nye gbegbɔgblɔ ɖi ƒe hard fork si trɔ ale si wɔa ɣaɣla (shielded) gaɖoɖowo (transactions) ƒuƒoƒo. Dɔwɔwɔ la le ZIP 205 si ɖe nu fiana, gaɖoɖo ƒe asidede agbalẽ te ƒe se yeyeawo le ZIP 243 me, eye wo evea katã tu ɖe ZIP 200, mɔ̃ ƒe sewo trɔtrɔ ƒe mɔ̃ dzi. Nu gbogbo siwo me la le Zcash Protocol Specification me. Electric Coin Company wɔ mɔ̃ ƒe sewo trɔtrɔ la, eye wòɖo eƒe version gbãtɔ si kplɔe ɖe eme, zcashd 2.0.0, le August 2018. Le ɖoɖonu dzi la, mɔ̃ la ɖea Sapling sewo ŋu kple eƒe gbegbɔgblɔ ɖi ƒe dzesi.

## Nu siwo wòhiã be nànya

| | |
|---|---|
| **Dze dɔ wɔm** | Mainnet gaɖoɖowo ƒuƒoƒe 419,200, October 29, 2018, 02:15 UTC |
| **Woyɔe hã be** | Mɔ̃ ƒe sewo trɔtrɔ 2, Zcash ƒe mɔ̃ ƒe sewo trɔtrɔ evelia |
| **Ewɔe** | [ZIP 205](https://zips.z.cash/zip-0205), kple [ZIP 243](https://zips.z.cash/zip-0243) si nye gaɖoɖowo ƒe asidede agbalẽ te ŋuti; woɖoe ɖe eme le zcashd 2.0.0 me (August 2018) |
| **Gbegbɔgblɔ ɖi ƒe dzesi** | 76b809bb |
| **Trɔtrɔ gãwo** | Spend kple Output circuits, gaɖoƒe ƒe dzesi siwo nɔa vovovo, nukpɔsafuiwo, ɖaseɖigbalɛ wɔwɔ ɖe asidede agbalẽ te wɔwɔ ŋu |
| **Gaɖoɖo ɣaɣla ɖe sia ɖe ƒe asi** | Ƒeɖoɖo ɖe sekẽ aɖewo me kple memory ƒe 40 MB abe ale si Electric Coin Company gblɔ ene |
| **Mɔ̃ ƒe ɖoɖo xexlẽnuwo** | Dɔwɔwɔ ƒe ɣeyiɣi eve ƒe kɔkɔnu si me ame geɖe de asi (Powers of Tau, eye emegbe Sapling MPC) |

## Nu ka ta wòhiã

Hafi Sapling, fexexe ɣaɣla nyateƒe la wɔwɔ fia be nàlɔ ɣeyiɣi minitiwo, esi wò kɔmpiuta nɔa gigabytes ƒe memory ɖem ɖe asi be yeawɔ ɖaseɖigbalɛ la. Esi wònɔa teƒe geɖe eye wònɔa sesẽ na ame geɖewo ta la, agbalẽƒexɔwo kple asitsatsaƒewo geɖewo wɔ ɣaɣla gaɖoɖowo o, eye wotsɔ ZEC ɖo ɖe dɔme. Sapling ɖe dɔwɔwɔ la ɖe sekẽ aɖewo me kple memory ƒe megabytes abe 40 ene. Trɔtrɔ ɖeka siae na ɣaɣla ZEC wòzu nu si ate ŋu azã le agbe sia me, le telefon siwo me dɔa wɔna, kple asikplɔwo dzra mɔ (hardware wallets) dzi.

## Nɔnɔmetata

Sprout nye ameŋuɖoɖola ɣaɣla si tsɔ agbalẽ ɖe sia ɖe kple asi tsɔe tso dukɔa ƒe go ɖeka yi go bubu — ɣaɣla ŋutɔ, gake wònɔa vivi eye wòtsɔa ŋusẽ geɖe. Sapling trɔ ameŋuɖoɖola ma wòzu alɔ̃tsotsoɖola si tsɔ afɔgbalẽ bɔbɔe le eƒe afɔkplɔ me: ɣaɣla ke, gake wòɖea dɔ wɔm kabakaba ale be wòate ŋu atsɔ nuwo ɖo le gbe sia gbe. Nukpɔsafui yeyeawo hã le abe nuɖoɖo na kɔntabɔla be wòakpɔ ameŋuɖoɖola ƒe agbalẽɖeɖe ƒe eme kɔtɛe, ke menye be wòatsɔ eƒe klíwo na ame la o.

## Nu siwo trɔ

Sapling ƒe ŋutinu nye mɔ yeye si wotsɔa wɔa zero-knowledge ɖaseɖigbalɛ, si ɖea gaɖoɖo ɣaɣla la ƒe ɣaɣla me. Sprout ƒe ɖoɖo xoxoa zãa proving circuit ɖeka (JoinSplit circuit), si wònɔa vivi eye wòɖea memory geɖe. Sapling ɖo circuit eve siwo wòwɔ ɖe dɔ siwo ɖo ŋu, Spend circuit kple Output circuit, siwo le Zcash Protocol Specification me. Esi wòva eme la, asi sesẽ la dze geɖe. Le Electric Coin Company nuŋlɔɖi nu la, wòate ŋu awɔ gaɖoɖo ɣaɣla le sekẽ aɖewo me kple memory ƒe megabytes abe 40 ene. Hafi Sapling Sprout nɔnɔme si wotsɔ wɔe la nɔa sesẽ wu, abe minitiwo kple memory ƒe gigabytes geɖe ene (Sprout-ŋu nya siwo woɖo la nye susuɖeɖe, eye axadzinu sia me nuƒoƒo si wòtsɔ wɔe le la ŋu nyatakaka pɛpɛɛpɛ mele o).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Klí yeyeawo

Sapling hã de gaɖoƒe ƒe dzesi kple klí ɣaɣla yeye aɖewo kpe ɖe eŋu. Klí ɖeka ate ŋu adze gaɖoƒe ƒe dzesi siwo nɔa vovovo geɖe, siwo nye fexexe ƒe gaɖoƒe ƒe dzesi siwo ŋkuɖola bubu mate ŋu akpɔ kadodo aɖe le wo dome o. Sapling hã de nukpɔsafuiwo kpe ɖe eŋu: nukpɔsafui blibo alo nukpɔsafui si kpɔa nu siwo yina ɖe me la na wòate ŋu ana ame bubu be wòakpɔ gakotoku ƒe gaɖoɖowo ƒe nya ŋu, gake menye be wòana eƒe gaɖaɖawo zazã ŋu ŋusẽ na ame la o. Esia nyo na nya ŋu kpɔkpɔ, kɔntabu wɔwɔ, alo ɖe fexexe aɖe wɔwɔ fiafia ko.

Trɔtrɔ siwo kadɔe ŋu lae nye be Sapling ma ɖe ɖaseɖigbalɛ wɔwɔ ƒe dɔ ɖe gaɖoɖo ƒe asidede agbalẽ te wɔwɔ ƒe dɔ ŋu. Nuŋlɔɖi si wɔa zero-knowledge ɖaseɖigbalɛ la megahiã be enye nuŋlɔɖi si le ga zazã ŋu ŋusẽ me o. Dɔ ma ɖeɖe le eve ŋu lae na asikplɔwo dzra mɔ ate ŋu aɖe wò gazazãsafui ɖa le teƒe aɖe, eye nuŋlɔɖi bubu wɔa ɖaseɖigbalɛ wɔwɔ ƒe dɔ sesẽ la.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Mɔ̃ ƒe ɖoɖo xexlẽnuwo

Sapling ƒe circuits tu ɖe public parameters aɖewo dzi, siwo wòhiã be woawɔ wo kple dzidzedze. Ne ame ɖeka ko wɔ wo, eye wòɖe nyatakaka siwo susɔ la ɖe asi (si woyɔna be "toxic waste"), ame ma ate ŋu awɔ ɖaseɖigbalɛ siwo menye nyateƒe o. Be woaɖe esia ɖa ta la, wowɔ parameters la le ɣeyiɣi eve ƒe ɖoɖo kɔkɔnu me, eye ame geɖe de asi le eme. Ɣeyiɣi 1, si woyɔna be Powers of Tau, mewɔa eya ɖeka na circuit o, si fia be medo ɖe Sapling ƒe circuits siwo wòwɔ la ŋu kpɔtɔ o. Ɣeyiɣi 2, Sapling MPC, wòwɔe ɖe circuit sia tɔxɛ ŋu. Ɣeyiɣi sia ɖe sia ɖea dedie ŋu, ne ame ɖeka ko le eme wɔ nu nyuie eye wòtsrɔ̃ eƒe toxic waste; eya ta ɖoɖo kɔkɔnu la wɔa vɔ̃ ko ne ame sia ame kpe ɖe asi ɖo.

## Ale si wòva dze dɔ wɔm

Sapling va emegbe Overwinter, mɔ̃ ƒe sewo trɔtrɔ si wɔ dɔ le June 2018 me eye wòɖo mɔ̃ ƒe sewo trɔtrɔ ƒe mɔ̃ ɖi. Electric Coin Company ɖo mainnet ƒe dze dɔ wɔm ƒe gaɖoƒe le zcashd 2.0.0 me, si wòdze ɖe eme le August 2018; eye mɔ̃ la trɔ yi Sapling sewo dzi esi woku gaɖoɖowo ƒuƒoƒe 419,200. Le ɖoɖonu dzi la, Sapling gbegbɔgblɔ ɖi ƒe dzesie ɖea ŋkeke ma ŋu kɔtɛ.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Nya siwo ame geɖe wɔa vɔ̃

- **Susunɔ be wòte ŋu zazã fexexe ɣaɣla ɣeɖe sia ɣeɖe.** Hafi Sapling, ɖaseɖigbalɛ wɔwɔ tsɔa minitiwo kple memory ƒe gigabytes geɖe, eya ta agbalẽƒexɔwo kple asitsatsaƒewo geɖe wɔ ɣaɣla gaɖoɖowo o.
- **Yɔ Sapling ƒe gaɖoƒe ƒe dzesiwo be enye nu ɖeka kple Sprout tɔwo.** Sapling de eƒe gaɖoƒe ƒe dzesi kple klí ƒomeviwo kpe ɖe eŋu (kpe ɖe gaɖoƒe ƒe dzesi siwo nɔa vovovo kple nukpɔsafuiwo ŋu); Sprout klíwo mewɔa dɔ kple Sapling gaɖoƒe ƒe dzesiwo o.
- **Xɔ se be mɔ̃ ƒe ɖoɖo xexlẽnuwo nye "dɔwɔƒe ɖeka ƒe nyatakaka si woɖe ɖa".** E nye ame geɖe ƒe ɖoɖo kɔkɔnu: ɖaseɖigbalɛ wɔwɔ ate ŋu awɔ vɔ̃ ko ne amesiame kpe ɖe asi ɖo.
- **Susunɔ be Sapling trɔ gaɖaɖawo wɔwɔ alo balancewo.** Etrɔ ale si wòwɔa gaɖoɖo ɣaɣla — ZEC ga si wòdɔ ɖe eme la dometɔ aɖeke megatrɔ o.
- **Susunɔ be wòele be wòawɔ ɖaseɖigbalɛ kple asidede agbalẽ te le nuŋlɔɖi ɖeka dzi.** Sapling ƒe dɔ ɖeɖe le eve ŋu lae na asikplɔwo dzra mɔ ate ŋu aɖe gazazãsafuiwo ɖa le teƒe aɖe, eye nuŋlɔɖi bubu wɔ ɖaseɖigbalɛwo.

## Nu siwo va emegbe

Mɔ̃ ƒe sewo trɔtrɔ eve siwo va emegbe trɔ gaƒuƒoƒo ɣaɣla siwo le Sapling ŋu:

- **Canopy (November 18, 2020)** ɖe nu yeye vava ɖe gaƒuƒoƒo Sprout xoxoa me ɖa. Kpɔ [Canopy](/zcash-tech/canopy).
- **NU5 (May 31, 2022)** de gaƒuƒoƒo Orchard si me mɔ̃ ƒe ɖoɖo xexlẽnuwo mehiã o, kple Unified Addresses siwo ate ŋu atsɔ Sapling kple Orchard receivers kpe ɖe wo ŋu. Kpɔ [NU5](/zcash-tech/nu5).

[Halo](/zcash-tech/halo) axadzinu la ɖe ɖaseɖigbalɛ ƒe ɖoɖo si le Orchard megbe la ŋu nya me.

## Nyagɔmeɖeɖe

| Nya | Gɔmeɖeɖe bɔbɔe |
|---|---|
| Gaɖoɖo ɣaɣla | Zcash gaɖoɖo ɣaɣla si ɖea nuɖola, xɔla kple ga ƒe nɔnɔme ɣaɣla. |
| Sprout | Zcash ƒe ɣaɣla ƒe ɖoɖo gbãtɔ si Sapling dze eŋu, eye wònɔa vivi wu, eye wòtsɔa ŋusẽ geɖe wu. |
| Spend kple Output circuits | Sapling proving circuits yeye eve siwo ɖe Sprout ƒe JoinSplit circuit ɖeka ɖa. |
| Gaɖoƒe ƒe dzesi siwo nɔa vovovo | Fexexe ƒe gaɖoƒe ƒe dzesi siwo menɔa kadodo o, siwo wòate ŋu adze tso klí ɖeka me. |
| Viewing Key | Klí si na ame aɖe ate ŋu akpɔ gakotoku ƒe gaɖoɖowo, gake mate ŋu azã eƒe ga o. |
| Gbegbɔgblɔ ɖi ƒe dzesi | Nɔnɔme sue si gblɔa mɔ̃ la nu si nye mɔ̃ ƒe sewo trɔtrɔ ƒe se si gaɖoɖo aɖe dze yome. |

## Biabia siwo wobia ɣeɖe

<FaqItem q="Ɖe Sapling trɔ ga siwo ZEC le asinye la?">

Ao. Sapling trɔ ale si wòwɔa gaɖoɖo ɣaɣla, menye ga si ZEC ame aɖe le asi alo ga si le eme katã o. Wò balance la mewɔ vɔ̃ o.

</FaqItem>

<FaqItem q="Ɖe nye ZEC le ɣaɣla me ko le Sapling megbe?">

Ɛ̃, eye wòzã bɔbɔ wu. Sapling ɖe ɣaɣla sesẽ si le gaɖoɖo ɣaɣla me la asi, eye wòwɔe be wòzã bɔbɔ, eye asi sesẽ menye nu aɖeke o. Ga siwo le ɣaɣla me la le ɣaɣla me abe ale si wònɔ ene.

</FaqItem>

<FaqItem q="Ɖe ele be mawɔ nu aɖe?">

Ao, wò ele be nàwɔ nu aɖeke o, ne wòle nuŋlɔɖi ƒe asi la. Sapling nye mɔ̃ ƒe sewo trɔtrɔ si gakotoku kple ɣaɣla dzesi ŋɔŋlɔ softwarewo zã. Gakotoku yeyeawo zã Sapling gaɖoƒe ƒe dzesiwo xoxo.

</FaqItem>

<FaqItem q="Nu ka vovoa Sprout kple Sapling?">

Sprout nye ɣaɣla ƒe ɖoɖo gbãtɔ, eye wòzã proving circuit ɖeka si nɔa vivi eye wòɖea memory geɖe. Sapling trɔe, tsɔ Spend kple Output circuits siwo dɔ wɔa kabakaba wu de eƒe teƒe, de nukpɔsafuiwo kple gaɖoƒe ƒe dzesi siwo nɔa vovovo kpe ɖe eŋu, eye wòwɔ gaɖoɖo ɣaɣla bɔbɔ ale be wòazã le telefonwo kple asikplɔwo dzra mɔwo dzi.

</FaqItem>

<FaqItem q="Nu ka ta nyatakaka aɖewo gblɔ October 28, eye bubuwo gblɔ October 29?">

Wɔɖo activation height la ɖi ɖiɖi hafi be wòatsɔe afia October 28, 2018. Gaɖoɖo si wɔ trɔtrɔ la, gaɖoɖowo ƒuƒoƒe 419,200, woku le UTC ƒe ŋdi ke le October 29. Le ƒeƒe geɖe ƒe nɔnɔme me la, ekema wònɔ October 28. Gaɖoɖo ma ke kple ɣeyiɣi ma ke le evea sia eve nu.

</FaqItem>

<FaqItem q="Nu ka nye nukpɔsafui?">

Nukpɔsafui na wòate ŋu ana ame bubu be wòakpɔ gakotoku ɣaɣla me. Ame si le nukpɔsafui blibo alo nukpɔsafui si kpɔa nu siwo yina ɖe me la ate ŋu akpɔ gakotoku ƒe gaɖoɖowo ƒe nya, gake mate ŋu azã eƒe ga o. Kpɔ [Nukpɔsafuiwo](/zcash-tech/viewing-keys) hena nyatakaka bubu.

</FaqItem>

## Kpɔ nu si wònya

**Le Sprout me la, nu ka ta ame geɖe mewɔ gaɖoɖo ɣaɣla o, eye aleke Sapling ɖo eŋu?**

Le Sprout me la, gaɖoɖo ɣaɣla wɔwɔ tsɔa minitiwo, eye wòzãa memory ƒe gigabytes geɖe, eya ta wònɔ vivi eye wòɖea ŋusẽ geɖe na agbalẽƒexɔwo kple asitsatsaƒewo geɖe. Sapling de Spend kple Output circuits siwo dɔ wɔa kabakaba wu, eye wòɖe dɔwɔwɔ la ɖe sekẽ aɖewo me kple memory ƒe megabytes abe 40 ene. Esia na gaɖoɖo ɣaɣla wòzu nu si ate ŋu azã le telefon siwo me dɔa wɔna kple asikplɔwo dzra mɔwo dzi.

## Nyatakakawo

- - [ZIP 205: Mɔ̃ ƒe sewo trɔtrɔ Sapling ƒe dɔwɔwɔ ɖoɖo](https://zips.z.cash/zip-0205)
- - [ZIP 243: Gaɖoɖo ƒe asidede agbalẽ te ŋu kpɔkpɔ le Sapling](https://zips.z.cash/zip-0243) me
- - [Zcash Sapling mɔ̃ ƒe sewo trɔtrɔ ƒe axadzinu](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: Sapling ƒe nyatakakadzɔdzɔ](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Nyatakakadzɔdzɔ tso Sapling MPC ŋu](https://electriccoin.co/blog/sapling-mpc/)

## Kpɔ eŋu hã

- - [Gaƒuƒoƒo ɣaɣla](/using-zcash/shielded-pools)
- - [Nukpɔsafuiwo](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Mɔ̃ ƒe sewo trɔtrɔ](/start-here/network-upgrades)
- - [Gakotokawo](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Axadzinu siwo kpe ɖe eŋu

- [Nukpɔsafuiwo](./Viewing_Keys.md) — nu si na wòate ŋu ana ame bubu be wòakpɔ nuwo, si Sapling de eŋu
- [Sprout](./Sprout.md) — ɣaɣla ƒe ɖoɖo gbãtɔ si Sapling trɔ
- [Blossom](./Blossom.md) — mɔ̃ ƒe sewo trɔtrɔ si va emegbe le ƒomea me (gaɖoɖowo ƒe ɣeyiɣi, menye cryptography o)
- [zk_SNARKS](./zk_SNARKS.md) — zero-knowledge ƒe mɔ̃ si le circuits la megbe

---

Series: [Mɔ̃ ƒe sewo trɔtrɔ ƒe xexlẽdzesi](/start-here/network-upgrades) · Previous: [Overwinter](/zcash-tech/overwinter) · Next: [Blossom](/zcash-tech/blossom)
