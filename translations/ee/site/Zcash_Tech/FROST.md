<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST na amewo ƒe ha be woakpɔa safui ɖeka dzi kpɔ ɖekae. Ame sia ame le safui la ƒe akpa ɖeka si. Ame aɖewo siwo wogblɔ xoxo (enumake, ame 3 le ame 5 me) wòle be woawɔ ɖekae eye woade asidede agbalẽ te. Nu si wòtsɔ vaa nye asidede agbalẽ te ɖeka si wòle nɔmee, ale be ame aɖeke si le ɖoɖonu la dzi kpɔm mate ŋu anya be ame ɖeka wu ɖe asi le eŋu o.

## Kpɔ enumake

| | |
|---|---|
| **Ŋkɔ bliboa** | Flexible Round-Optimised Schnorr tɔxɛ asidede agbalẽ te |
| **Ame siwo wòtsɔ va** | Chelsea Komlo (University of Waterloo, Zcash Foundation) kple Ian Goldberg (University of Waterloo) |
| **Nu kae nye** | Tɔxɛ asidede agbalẽ te kple distributed key generation (DKG) ɖoɖo |
| **Akpa siwo wòle** | Akpa eve me asidede agbalẽ te, alo akpa ɖeka kple ŋgɔdonuwo dzraɖoƒe |
| **Nu si wòtsɔ va** | Schnorr asidede agbalẽ te ɖeka, ale be gaɖoɖo la nɔ abe gaɖoɖo si wòwɔna le ɖoɖa me ene |
| **Standard** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Ɣletiame 2024 |
| **Le Zcash me** | Ɖekae kplɔa gaɖoɖo ƒe ŋusẽ le ɣaɣla ZEC ŋu, be woatsɔ akɔnta dzi, escrow, dɔwɔwɔ si me asikplɔ-dzralá mele o kple Zcash Shielded Assets (ZSA) |

## Ŋgɔdonu: Schnorr asidede agbalẽ te

Schnorr digital asidede agbalẽ te nye algorithm etɔ̃ ƒe ƒuƒoƒo: `KeyGen`, `Sign` kple `Verify`. Woƒe ŋusẽ vevi le afisiae nye be ne safui geɖe de asidede agbalẽ te le nyagblɔɖi ɖeka ŋu la, woate ŋu ƒu woƒe asidede agbalẽ tewo ƒu ɖeka. Esia ate ŋu azã multisig fexexe kple gaɖoɖowo siwo me amewo geɖe le ƒe lolome.

## Nu si FROST tsɔ kpena ɖe eŋu

FROST nye Schnorr ɖoɖo ƒe tɔxɛ nɔnɔme. Le tɔxɛ nɔnɔme me la, wòle be asidede agbalẽ te dede amewo siwo wogblɔ xoxo, ame sia ame si safui vevi si ƒe akpa le esi, nawɔ ɖekae. Ameawo ƒe dɔwɔwɔ ɖekae la bia ɖoɖonu me akpa, eye esia wɔa fu na nuwo ne akpawo le device alo ɖoɖonu siwo ƒe dɔwɔwɔ me nyo o. FROST ɖea gaɖoɖo sia ƒe asi:

- **Akpa sue aɖewo.** Ewɔa dɔ abe ɖoɖo si ƒe akpa 2 ene, alo abe asidede agbalẽ te ƒe akpa ɖeka ene ne ŋgɔdonuwo dzraɖoƒe wòwɔ vɔ.
- **Asidede agbalẽ te le ɖekae.** Asidede agbalẽ te dɔwɔwɔ siwo anyo aɖeke mewɔa nu vevi o ate ŋu awɔ ɖekae le ɣeyiɣi ɖeka me, le mɔnu si dea ŋu le asidede agbalẽ te ƒe alakpa dɔwɔwɔwo ŋu ta.
- **Dɔwɔwɔ ŋu nu vɔ̃.** Ɖoɖo la ate ŋu aɖe asi le dɔwɔwɔ ŋu ne dɔwɔla aɖe wɔ nu vɔ̃, eye woanya dɔwɔla sia, eye wòmagakpɔ mɔ na wò le dɔwɔwɔ siwo ava me o.
- **Dedie le eƒe ŋusẽ ŋu.** [Nunyaŋlɔɖi la](https://eprint.iacr.org/2020/852.pdf#page=16) ɖea ŋusẽ si le eŋu ɖe alakpa dɔwɔwɔ ŋu siwo me woɖo nyagblɔɖi la xoxo, ne wòɖo kɔnu be discrete logarithm ƒe biabia la sesẽ eye alakpala la kpɔa dɔwɔla sue wu ame siwo wòle be wotsɔ woade asidede agbalẽ te la.

Video: [Threshold Signatures ƒe nɔnɔme kae? Chelsea Komlo le Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Ale si wòwɔa dɔe

1. **Safui ƒe ɖoɖo.** Ame *n* siwo le dɔwɔwɔ la me wòwɔa distributed key generation (DKG) ɖoɖo be woawɔ verification safui vevi ɖeka. Ame sia ame ɖoa eƒe asisafui ƒe akpa kple verification safui ƒe akpa si wòle amewo katã ƒe dɔwɔwɔ me.
2. **Asidede agbalẽ te.** Ame *t* aɖewo le ame *n* la dome wòwɔa tɔxɛ asidede agbalẽ te ƒe ɖoɖo, eye wotsɔa woƒe dɔwɔwɔ ƒu, eye wotsɔa Schnorr asidede agbalẽ te si nyo va.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Mɔnu si wɔa nɔnɔme

FROST le abe safe-deposit box si ɖua ɖa ne safui kplɔlawo si woɖe mɔ na wo la tsɔ woƒe safuiwo trɔ ɖekae ene. Safui kplɔla siaa hia o; ame siwo wogblɔ xoxo koe hia, abe ame 3 le ame 5 me ene. Ne woɖe ɖa vɔ la, ame si le go la ke mate ŋu anya safui kplɔlawo siwo va, alo be ame ɖeka wu de asi le eŋu o. Le mɔ ɖeka me la, ha aɖe ate ŋu azɔ gaɖoɖo Zcash ƒe ŋuɖoɖo ɖekae, le esime ɖoɖonu la kpɔa asidede agbalẽ te ɖeka si nɔ abe esi ame ɖeka de ene.

## Nuŋlɔme me kadodo

### Safui ƒe ɖoɖo (DKG)

Akpa sia wɔa asisafui ƒe akpawo siwo anɔ anyi ɣeyiɣi didi kple verification safui siwo wɔa dɔ ɖekae, eye ame *n* wòwɔa dɔ sia.

- FROST dze si le Pedersen ƒe DKG (GJKR03) dzi, si zãa Shamir ƒe asisafui ƒe mɔnu kple Feldman’s verifiable secret sharing abe dɔwɔnu siwo wòzãna ene.
- Ame sia ame biaa zero-knowledge ɖaseɖigbalɛ [proof] tso eya ŋutɔ ƒe asisafui ŋu, eye esia hã nye Schnorr asidede agbalẽ te. Esia dea ŋu le safui alakpa dɔwɔwɔ ŋu ne *t* ≥ *n*/2.
- Le nuwuwu la, verification safui si wòwɔa dɔ ɖekae `vk` li. Ame sia ame Pᵢ si asisafui ƒe akpa si anɔ anyi ɣeyiɣi didi `(i, skᵢ)` kple verification safui ƒe akpa `vkᵢ = skᵢ·G`. Ame bubuwo zãa `vkᵢ` be woakpɔ Pᵢ ƒe asidede agbalẽ te ƒe akpawo, eye ame siwo le go la zãa `vk` be woaɖo asidede agbalẽ te siwo tso ha la gbɔ.

### Tɔxɛ asidede agbalẽ te

Akpa sia zãa asisafui ƒe akpaɖeɖe kple akpa bɔbɔeƒe trɔtrɔ be wòawɔ asidede agbalẽ te ɖe sia ɖe ƒe nonce, nenye be ameawo mebia be woawɔ nu bubu ɖekae o. Ewɔa binding mɔnu hã be wòatsɔ ɖoɖo ɖe alakpa dɔwɔwɔ siwo wòwo nya xoxo ŋu, eye wòmagblẽ asidede agbalẽ te dɔwɔwɔ siwo wɔa dɔ ɖekae ɣeyiɣi ɖeka me la ƒe ŋusẽ ɖe anyi o.

**Ŋgɔdonu dzraɖoƒe (wɔ ɖe zi ɖeka, zãe ake le asidede agbalẽ te geɖe me).** Ame sia ame dzraa elliptic curve (EC) ƒe nuŋɔŋlɔ siwo wogblɔ xoxo ƒe ha ɖeka ɖo be woazã wo emegbe.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**Asidede agbalẽ te ƒe akpa 1.** Ame sia ame Pᵢ wɔa nonce ha si le eya ŋutɔ si `(dᵢ, eᵢ)` kple EC nuŋɔŋlɔ siwo ƒo nu ɖe eŋu `(Dᵢ, Eᵢ)`, eye wòɖe nuŋɔŋlɔwo ɖe amewo katã ŋkume, eye wòdzraa ha siwo wòxɔ la ɖo.

**Asidede agbalẽ te ƒe akpa 2.** Esia nye dɔwɔwɔ si me ame *t* aɖewo le ame *n* la dome wɔa dɔ ɖekae be woawɔ asidede agbalẽ te la. Mɔnu si nye nuvevi le eme nye asisafui ƒe akpaɖeɖe si me ame *t* ƒo ƒu tso ame *t* me, si dea alakpa dɔwɔwɔ ŋu elabena alakpalae mate ŋu ƒu asidede agbalẽ te ƒe akpawo tso asidede agbalẽ te dɔwɔwɔ vovovo me ƒu o, alo atrɔ asidede agbalẽ te dɔwɔla ƒe ɖoɖa alo nuŋɔŋlɔ siwo woɖe ɖe amewo ŋkume la o.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

Ne woɖo nyagblɔɖi `c` ɖo vɔ la, ame sia ame ɖoa ŋuɖoɖo `zᵢ` ɖe eƒe nonce si wòzãna zi ɖeka kple eƒe akpa si anɔ anyi ɣeyiɣi didi ŋu (degree *t*−1 Shamir ameawo katã ƒe safui ƒe akpa), eye wòɖea `zᵢ` ɖe amewo katã ŋkume.

Xlẽ [nunyaŋlɔɖi bliboa](https://eprint.iacr.org/2020/852.pdf).

## FROST le ecosystem la me

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** wɔ eya ŋutɔ ƒe nɔnɔme be wòazãe le eƒe tɔxɛ asidede agbalẽ te ɖoɖowo me. Eɖea asidede agbalẽ te ƒe ƒuƒoƒo dɔwɔla la ɖa, ale be dɔwɔla sia dɔ sia dɔ kpɔa dɔwɔwɔ siwo ame bubuwo wɔ la, eye wòtsɔ akpa ɖeka dzraɖoƒe si woazãna zi ɖeka la ɖe asidede agbalẽ te ƒe akpa etɔ̃lia te.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** nye wrapper si tsɔa tɔxɛ ɖoɖowo abe FROST ene ƒoa ƒu, si wòtsɔ va na [Liquid sidechain](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Eɖea mɔ be asidede agbalẽ te dɔwɔla ame dzɔdzɔe aɖewo ate ŋu xɔ asidede agbalẽ te si nyo ɣesiaɣi, hã ne asidede agbalẽ te dɔwɔla aɖewo wòwɔa nu ƒoƒom eye ɖoɖonu ƒe alɔgɔli me didi ŋutɔ.
- **IETF.** Wotsɔ akpa eve nɔnɔme la nyɔna abe [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) ene le Ɣletiame 2024 me, esi IRTF Crypto Forum Research Group kpɔe vɔ. Esia wɔe be wòzu ɖoɖo si wòɖo eŋu, si software, hardware devicewo kple dɔwɔƒewo ate ŋu awɔ dɔe.

## Nu si wòfia na Zcash

FROST na ame geɖe siwo le teƒe vovovo be woakpɔ ɣaɣla ZEC ƒe gaɖoɖo ƒe ŋusẽ dzi kpɔ ɖekae. Ame ɖeka pɛ meɖua safui bliboa o, eye gaɖoɖo la nɔ abe gaɖoɖo ɣaɣla bubu sia ene. Esia dea ŋu ŋutɔ le fexexe ŋu tsɔtsɔ ƒe ɖekemekpɔkpɔ ŋu, eye wòtsɔ gaɖoɖowo ƒe ɖoɖonu dzi nyatakaka si woate ŋu azã tsɔ awɔ akɔnta la le te.

Ewɔa dɔ na escrow dɔwɔƒewo, DAO kple dɔwɔha ƒe gadzraɖoƒe, safui dzralawo kple dɔwɔƒe bubu siwo me asikplɔ-dzralá mele o. Enyo hã be woazãe le gaɖoɖo kple issuance ŋusẽ dzram ɖo le Zcash Shielded Assets (ZSA) ŋu.

Be nànya ɣeyiɣi kae wòle be nàzãe, nu siwo le eƒe ŋu kple dɔwɔnu siwo wòde dɔ me la, xlẽ [FROST & Safui Kplɔkplɔ](/zcash-tech/frost-threshold-custody). Be nàkpɔ mɔnu siwo wòwɔna le asi me la, kpɔ [Zkool multisig](/guides/zkool-multisig) kple [YWallet FROST demo](/guides/ywallet-frost-demo) nyawo.

## Nu siwo amewo wɔa vɔ̃

- **FROST wɔwɔ abe ɖoɖonu dzi multisig xoxo ene.** Multisig xoxo ate ŋu afia asidede agbalẽ te dɔwɔla geɖe alo asidede agbalẽ te geɖe le ɖoɖonu dzi. FROST wɔa Schnorr asidede agbalẽ te ɖeka si wofɔ ƒu, ale be gaɖoɖo la medzea ame si de asidede agbalẽ te ɖeka ƒe gaɖoɖo ŋu o.
- **Nubabla be ame sue wu tɔxɛ la ate ŋu ade asidede agbalẽ te.** Ame siwo le tɔxɛ ƒe lolome (t-out-of-n) eye wòwɔa dɔ ɖekae la koe ate ŋu awɔ asidede agbalẽ te si nyo; ha sue aɖeke mate ŋu awɔe o.
- **Nubabla be FROST ɣaɣla nu sia nu si le ɖoɖonu dzi o.** FROST dea ŋu le ɖoɖonu dzi asidede agbalẽ te ŋu, gake asidede agbalẽ te dɔwɔla ƒe kadodo le ɖoɖonu dzi wòzɔa edzi, eye wòbia be woaɖo ɣaɣla kple dedie ƒe mɔnu bubuwo ɖo.

## Nyatakakawo siwo kadodo le wo dome

- [FROST & Safui Kplɔkplɔ](/zcash-tech/frost-threshold-custody): ɣeyiɣi kae wòle be nàzãe, eye dɔwɔnu kae wòde dɔ me.
- [Halo](/zcash-tech/halo): recursive ɖaseɖigbalɛ si me ame aɖeke meɖoa dzi o, si wozãna le Zcash ƒe Orchard gaƒuƒoƒo me.
- [Nukpɔsafui](/zcash-tech/viewing-keys): nyatakaka tɔxɛ ɣaɣla na gaɖoɖo ɣaɣla.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): afi si FROST kpena ɖe gaɖoɖo kple issuance ŋusẽ dzram ɖo ŋu.
- [Zcash Gakotoku Ƒe Syncing](/zcash-tech/zcash-wallet-syncing): nuvevi bubu si le Zcash ɣaɣla ƒe infrastructure me.

## Nunya bubuwo

- [Coinbase: Threshold Signatures](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Asisafui Ƒe Akpaɖeɖe: nyagblɔɖi kple kpɔɖeŋu](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Video sue tso Schnorr digital asidede agbalẽ te ŋu](https://youtu.be/r9hJiDrtukI?t=19)
