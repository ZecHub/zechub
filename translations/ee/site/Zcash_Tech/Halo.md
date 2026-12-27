<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo nye mɔ si wòato aka ɖe edzi be nuɖoɖo (computation) wòwɔ nyuie, eye wòŋlɔ nuŋɔŋlɔ (data) siwo le eme la ɖe go o, eye hiã be woawɔ gaɖoɖo aɖe si me nyawo le ɣaɣla (secret) la o, hafi woaɖo eƒe ɖoɖo. Sean Bowe ke eŋu le Electric Coin Company, eye eƒe dɔwɔwɔ ƒe ɖoɖo si wozãna le dɔ me, Halo 2, nye ɖaseɖigbalɛ ƒe ɖoɖo si wozãna le Zcash ƒe Orchard ɣaɣla gaƒuƒoƒo me.

## TL;DR

- Halo nye zero-knowledge ɖaseɖigbalɛ ƒe ɖoɖo (zk-SNARK), si me hiã mɔ̃ ƒe ɖoɖo xexlẽnuwo o, eye wò kplɔa recursion.
- Sean Bowe ke eŋu ([Halo ƒe agbalẽ](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 nye Rust ƒe dɔwɔwɔ ɖoɖo.
- Zcash zãna Halo 2 le Orchard gaƒuƒoƒo me, si wowɔ dɔ le kplim le NU5 ŋkeke May 31, 2022 (woate ŋu asubɔ le eŋu ko tso Ironwood, NU6.3).
- Woɖe eƒe ŋɔŋlɔwo ɖa le [MIT kple Apache 2.0](https://github.com/zcash/halo2#readme) ƒe ŋɔŋlɔdzɔdzɔ me.

## Nu si dzɔ le 2026

Halo 2 kple eƒe ŋgɔgbe ƒe nuŋlɔɖoɖo ƒe dedie ƒe dzɔdzɔme si gbɔ̃ le 2026. Le May 29, dɔdzikpɔlaawo ke dɔwɔwɔ ƒe ɖoɖo ƒe vodada aɖe le Orchard circuit me: nu si wòle be woaɖo ɖe eme la menɔ eme o le gadget si wɔa variable-base scalar multiplication (CVE-2026-54496) me. Le nuŋɔŋlɔ me la, ekema ɖaseɖigbalɛ wɔla si me dzɔ o la ate ŋu awɔ ɖaseɖigbalɛ si dzi woate ŋu axɔe be enye nyateƒe, eye esia ate ŋu ade asi nuwo ŋu alo aɖe nuwo le Orchard gaƒuƒoƒo me. Vodada la nɔ eme tso esime NU5 wòwɔ dɔ le le 2022. Eŋu kpɔɖeŋu aɖeke mele be woɖe asi le eŋu kpɔ o.

- **June 2:** soft fork si wɔ kɔkɔe la ɖe asi le Orchard gaɖoɖowo ŋu.
- **June 3:** [NU6.2](/zcash-tech/nu6-2) ɖo circuit la (`halo2_gadgets` 0.5.0 kple `orchard` 0.14.0) eye wòŋlɔ Orchard ƒe dɔwɔwɔ gɔme.
- **July 28:** [Ironwood (NU6.3)](/zcash-tech/ironwood) kɔ gaƒuƒoƒo yeye aɖe ɖe eme, eye Orchard zu si woate ŋu asubɔ le eŋu ko.

Nu si woɖe ɖe go le nyatakakadzraɖoɖo la me la ɖe nu si wòle be woaɖo ɖe eme la ƒe gbegblẽɖeɖe le circuit gadget ɖeka me. Edi be gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la ɖe nu vɔ̃ siwo ate ŋu adzɔ la ƒe kpɔɖeŋu ɖe anyi, elabena ekpea nu siwo ate ŋu ado go le gaƒuƒoƒo aɖe me. Le July 2026 me, zkSecurity ɖe [audit of the fixed code](https://reports.zksecurity.xyz/reports/zcash-orchard/) ɖa (orchard 0.14.0 kple halo2_gadgets 0.5.0), si Tachyon Foundation bia, eye eƒe nyatakakadzraɖoɖo la gblɔ be nu siwo wòkpɔ la menɔa anyi na Orchard protocol si wozãna fifia ƒe dedie o.

## Nu ka ta wòle be Halo na wò

### Mɔ̃ ƒe ɖoɖo xexlẽnuwo mele eme o

Zcash gaƒuƒoƒowo siwo va do ŋgɔ la zã ɖaseɖigbalɛ ƒe ɖoɖowo (BCTV14 na Sprout, Groth16 na Sapling) siwo bia be woawɔ gaɖoɖo ɖeka be woaɖo parameter siwo le mɔ gbogboa dzi. Ne woɖe asi le ŋkuɖoɖo si le parameter mawo me la, si woyɔna be "toxic waste", la dzi kpɔ, ame aɖe ate ŋu awɔ ɖaseɖigbalɛ siwo me nyateƒe mele o. Woawɔ gaɖoɖowo la kple ŋudzedze, gake wobia be amewo katã nɔ axɔe se be woɖe ŋkuɖoɖo la ɖa.

Halo ɖea gaɖoɖo sia ɖa. Gaɖoɖo alo ŋkuɖoɖo aɖeke mele eme o, eya ta nu aɖeke mele si wòle be woaɖe ɖa o, eye hiã be woaxɔ ŋudzedze le eŋu le mɔ yeye siwo adze egome la me o.

### Recursion

Recursive ɖaseɖigbalɛ ƒe ɖoɖo kplɔnu gblɔ be ɖaseɖigbalɛ ɖeka ate ŋu aɖe ɖaseɖigbalɛ bubuwo ƒe nyateƒe afia, eya ta dɔ siwo woɖo ƒe akpa gã aɖe la nɔa ɖaseɖigbalɛ sue ɖeka me, si wò kɔkɔ na woakpɔe. Hafi Halo, esia bia mɔ̃ ƒe ɖoɖo xexlẽnuwo alo kɔmputa ƒe dɔwɔwɔ geɖe.

Halo ƒe mɔ̃ si wòle vevie la nye **nested amortization** (nested amortization): Etsɔa dɔwɔwɔ ƒe ɖoɖo siwo wòle be woawɔ le nu gbegblẽwo me la ƒe akpa geɖe ƒoa ƒu edziedzi le elliptic curves ƒe tsatsakewo me, ale be ɖaseɖigbalɛwo ate ŋu ase woawo ŋutɔwo ƒe nya nu le mɔ si sesẽ o me.

Mɔ si wòato akpɔe: stamp yeye ɖesiaɖe ɖea stamp ƒe akpa si le eŋgɔ la katã ƒe nyateƒe afia, eya ta ne wòkpɔ stamp mamlɛtɔ la ko la, ekema wòaxɔ akpa la katã se.

## Ale si Halo 2 wɔa dɔ

Halo 2 tsɔa Halo ƒe susu la wɔa ezu Rust ƒe library si woate ŋu azã, si wòwɔ kple akpa etɔ̃:

1. **Polynomial commitment scheme** (inner product argument). Enaa mɔ ɖaseɖigbalɛ wɔla be wòawɔ adzɔgbeɖeɖe na polynomial kple xexlẽ sue aɖe, eye le megbe la, wòate ŋu aɖe afia nu si polynomial la ɖea ɖe go le teƒe siwo verifier la tia.
2. **PLONK-style ɖaseɖigbalɛ ƒe ɖoɖo.** Enɛa mɔ nyɔlaawo be woawɔ dɔwɔwɔ siwo dzɔa edzi na nu si app la hiã.
3. **Accumulation scheme.** Wotsɔa ɖaseɖigbalɛ yeye ɖesiaɖe kpena nu si woyɔna be accumulator la, eye kpeɖeŋu ɖesiaɖe ɖoa nya ɖe teƒe si nɔ ŋgɔ la ŋu. Ne woakpɔ accumulator si le fifia la, ekema woakpɔ ɖaseɖigbalɛ siwo nɔ ŋgɔ la katã le nuŋɔŋlɔ me.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Teƒe siwo wozãna Halo

**Zcash.** Orchard ɣaɣla gaƒuƒoƒo zãna Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) tsɔa proof-carrying data, mɔ si Halo ƒe recursion wɔe be woate ŋu azã, tu dɔ ɖe eŋu, be yeana verification dzi ayii.

**Dɔwɔƒewo bubuwo.** Halo 2 nye nuŋɔŋlɔ si wòɖe ɖa le MIT kple Apache 2.0 me, eya ta ame sia ame ate ŋu atu nu ɖe eŋu. Le 2021 me, Electric Coin Company ɖe nya ɖe go be yeawɔ dɔ ɖeka kple Protocol Labs, Filecoin Foundation kple Ethereum Foundation be woakpɔ Halo ƒe nyatakakadzraɖoɖo kple dɔwɔwɔ ([announcement](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Page sia meŋlɔ dɔwɔƒe siwo zãna fifia o.

## Vodada siwo wɔna zi geɖe

| Nusi amewo buna | Nusi le eme nyateƒe |
| --- | --- |
| "Halo nye upgrade si ava le ŋgɔ si Zcash le lalam." | Orchard zãna le Halo 2 me tso NU5 le 2022. |
| "Orchard ƒe vodada si dzɔ le 2026 la nye gbegblẽ aɖe le Halo ŋutɔ me." | Nyatakakadzraɖoɖo la gblɔ be circuit Orchard ƒe gadget ɖeka me nu si wòle be woaɖo ɖe eme la meɖo eme o. Woɖo eŋu le NU6.2, eye eŋu kpɔɖeŋu aɖeke mele be woɖe asi le eŋu kpɔ o. |
| "Halo 2 kple Halo ƒe agbalẽa nye nu ɖeka." | Agbalẽa ɖea nested amortization gɔme. Halo 2 nye Rust ƒe dɔwɔwɔ ɖoɖo, si kpe accumulation scheme kple PLONK-style xexlẽnuwɔwɔ. |

## Page siwo sɔ kple esia

- [zk-SNARKs](/zcash-tech/zk-snarks): technology si le agbo gã me, si Halo le eme
- [NU6.2](/zcash-tech/nu6-2) kple [Ironwood](/zcash-tech/ironwood): nu si woɖo kple gaƒuƒoƒo yeye siwo va le megbe na Orchard ƒe vodada
- [The Turnstile](/zcash-tech/the-turnstile): ale si nuwo tsɔa mɔ le gaƒuƒoƒowo dome le kpɔkpɔ ƒe teƒe
- [Project Tachyon](/zcash-tech/project-tachyon): dziyiyi ƒe dɔwɔwɔ siwo tu ɖe proof-carrying data dzi
- [Zcash ɣaɣla Assets](/zcash-tech/zcash-shielded-assets): Orchard ƒe nu si wowɔ kpee

## Nusɔsrɔ̃ siwo akpe ɖe ŋuwò

- [Technical explainer: Halo le Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/) ŋu
- [Sean Bowe ƒe explainer le Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Nuŋɔŋlɔ si ɖea ZKP kple Halo 2 gɔme, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 kple Daira kple str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [PLONK ƒe ŋutinyagblɔɖe](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Dokumentasi**

- [Halo 2 ƒe agbalẽ](https://zcash.github.io/halo2/)
- [Halo 2 le GitHub](https://github.com/zcash/halo2)
- [Halo 2 ƒe mɔnukpɔkpɔwo](https://github.com/mhchia/awesome-halo2)
- [Security advisory GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), le orchard 0.14.0 ƒe release notes me
- [Zcash ƒe kpɔkpɔ: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, July 2026
