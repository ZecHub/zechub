<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST kple Tɔtrɔ Dzi Asikplɔɖeɖe [Threshold Custody] na ɣaɣla [shielded] ZEC

FROST Tɔtrɔ dzi asikplɔɖeɖe tso eme zã geɖe le Zcash ƒe nyaɖoɖowo me, gake nya sia ƒe gɔmeɖeɖe menye bɔbɔe ɖe asi me ɣesiaɣi o. Page sia ɖe egɔme, ɣe ka me wò hiã, nuwo siwo wò le na, kple dɔwɔnu siwo doa eŋu fifia la ŋu. Ne èdi nu tso cryptography si le eƒe megbe la ŋu, kpɔ [FROST technical page](/zcash-tech/frost).

## Ɣeka me nàzã tɔtrɔ dzi asikplɔɖeɖe?

Tɔtrɔ dzi asikplɔɖeɖe nyo ne **fui ɖeka alo ame ɖeka ƒe bu-bu mehiã be ga la bu o**.

| Nɔnɔme | Aleke tɔtrɔ dzi asikplɔɖeɖe doa kpekpeɖeŋu |
|-----------|----------------------------|
| **DAO alo dɔwɔha ƒe treasury** | Admin ɖeka mate ŋu atsɔ ga la ɖe eɖokui si o; wòle be wòanye ɖekakpui |
| **Gatrɔƒe alo asikplɔla** | Ema fui ƒe ŋusẽ le dedzidzeƒe alo dɔwɔla geɖe dome |
| **Ŋutɔ ƒe cold storage (kple ƒome veviwo)** | 2-of-3 wò kple ƒomea me tɔ eve — ne èku alo ègabu ŋuɖoɖo la, ga la mabu o |
| **Escrow** | Nuƒla, nudzrala, kple nya ƒe ʋɔnudrɔ̃la siaa liƒo ɖeka; ga la do le esi ame eve ɖiɖi |
| **Ga ƒe kpekpeɖeŋu si sɔ ŋutɔ wò do** | ZCG ƒe nɔnɔme: wòle be fɔli ɖeka menye o, gake fɔli geɖe siwo le mɔ vovovo dzi nàtsɔ ŋu do ŋgɔ hafi wòado ga |
| **Mɔ̃ ƒe ɖoɖoŋlɔla ƒe fui ƒe kpɔkpɔ** | Zãna ƒe nyɔnu/ŋutsu ƒe aʋawɔwɔ dzi — engineer ɖeka mate ŋu ato protocol ƒe ga o |

Ɖewohĩ **mehiã** tɔtrɔ dzi asikplɔɖeɖe o ne gakotoku si nèkpɔ ɖe wò ŋutɔ ƒe asi me le, ga suewo alo nɔnɔme si me dɔwɔwɔ ƒe kpekpeɖeŋu ƒe kuxiwo wu ŋusẽ ƒe agbɔsɔsɔ la.

## Nu kae nye FROST le gbe bɔbɔe me?

Bu egɔme be dɔwɔha ƒe hatsotso etɔ̃ siaa liƒo fui ƒe akpa ɖeka. Be woatsɔ ga tso woƒe gakotoku si woma la me, ame etɔ̃a me ame eve ko wòle be woɖiɖi, eye woatsɔ woƒe asidede agbalẽ te. Gaɖoɖo si wòdo la le abe gaɖoɖo si ame ɖeka ɖoɖo ene — nukpɔla aɖeke mate ŋu anya tso gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu me be ame geɖe de eme o.

FROST (**Flexible Round-Optimized Schnorr Threshold Signatures**) nye cryptographic protocol si wɔa nu sia te ŋu na ɣaɣla Zcash. Chelsea Komlo (University of Waterloo / Zcash Foundation) kple Ian Goldberg wɔe.

Fiafia ƒe nɔnɔme veviwo:

- **Tɔtrɔ dzi:** t-of-n fɔliwo koe wòle be woade asi (e.g. 2-of-3, 3-of-5)
- **ɣaɣla:** Wòwɔa dɔ le Orchard ɣaɣla gaƒuƒoƒo me — ga ƒe lolome, ame si dɔ ga, kple ame si xɔe la katã le ɣaɣla me
- **Womate ŋu akpɔ dɔme o:** Asidede agbalẽ te mamlɛa le abe Zcash ɣaɣla gaɖoɖo bubu ene
- **Asikplɔ-dzralá menye o:** Ame ɖeka pɛ mekplɔ fui blibo la zi ɖeka o — coordinator hã menye o

## Aleke wòvɔ̃na tso nuwo ƒe ʋuʋuɖi multisig ŋu

Zcash kplɔ nuwo ƒe ʋuʋuɖi multisig ɖoɖo xoxo — fui geɖe hiã be woatsɔ ga tso t-address me. Gake nuwo ƒe ʋuʋuɖi multisig le ɣaɣla ƒe ga vevi aɖe: **multisig ƒe ɖoɖo, public keys blibo, kple fɔli blibo wòle gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi**.

FROST wòɖo kuxia sia ŋu to dɔwɔwɔ le ɣaɣla gaƒuƒoƒo me:

<div className="hidden md:block">

| | Nuwo ƒe ʋuʋuɖi multisig | FROST tɔtrɔ dzi (ɣaɣla) |
|--|---------------------|--------------------------|
| Gaƒuƒoƒo | Nuwo ƒe ʋuʋuɖi (ame katã kpɔna) | Orchard (ɣaɣla) |
| Fɔliwo le ɖoɖonu dzi | Ee — public keys blibo wòle amedzro | Ao — wòle abe ame ɖeka ƒe sɔsɔ ene |
| Ga ƒe lolome wòle | Ee | Ao |
| Kpekpeɖeŋu si wòhiã | ɖoɖonu dzi script | ɖoɖonu dzi xexlẽme ƒe ɣeyiɣi |
| ɣaɣla | Meli o | ɣaɣla blibo |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Gaƒuƒoƒo**

Nuwo ƒe ʋuʋuɖi multisig: Nuwo ƒe ʋuʋuɖi (ame katã kpɔna)

FROST tɔtrɔ dzi (ɣaɣla): Orchard (ɣaɣla)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Fɔliwo le ɖoɖonu dzi**

Nuwo ƒe ʋuʋuɖi multisig: Ee — public keys blibo wòle amedzro

FROST tɔtrɔ dzi (ɣaɣla): Ao — wòle abe ame ɖeka ƒe sɔsɔ ene

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Ga ƒe lolome wòle**

Nuwo ƒe ʋuʋuɖi multisig: Ee

FROST tɔtrɔ dzi (ɣaɣla): Ao

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Kpekpeɖeŋu si wòhiã**

Nuwo ƒe ʋuʋuɖi multisig: ɖoɖonu dzi script

FROST tɔtrɔ dzi (ɣaɣla): ɖoɖonu dzi xexlẽme ƒe ɣeyiɣi

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ɣaɣla**

Nuwo ƒe ʋuʋuɖi multisig: Meli o

FROST tɔtrɔ dzi (ɣaɣla): ɣaɣla blibo

</div>

</div>

## Aleke asidede agbalẽ te ƒe sesia wɔna

1. **Ɖoɖo (zi ɖeka):** Ame n bliboawo wɔ Distributed Key Generation (DKG) ceremony. Ame sia ame xɔ fui ƒe akpa; woɖoa public key si woma. Ame aɖeke menya private key blibo la o.

2. **Ɖo fɔliwo:** Ne wòhiã be woasɔ ga, coordinator (si ate ŋu anye fɔliwo dometɔ ɖeka) ƒoa adzɔgbeɖeɖe tso ame t siwo lɔ̃ be yeado asidede agbalẽ te.

3. **Round 1:** Fɔli siwo dea eme siaa wɔa nonce eye wòɖo adzɔgbeɖeɖe (ame katã kpɔna, menye asixɔxɔ o).

4. **Round 2:** Fɔli siwo dea eme siaa wɔa woƒe asidede agbalẽ te ƒe akpa to woƒe private shard zãzã me, eye wòɖoa eŋu.

5. **Ɖoƒoƒo:** Coordinator la ƒoa asidede agbalẽ te ƒe akpa tawo nu va wòwɔ asidede agbalẽ te Schnorr ɖeka — wòle gaɖoɖonu dzi abe ame ɖeka ƒe asidede agbalẽ te ene.

6. **Dzra ɖe ame katã si:** Wòɖoa gaɖoɖo la ɖe Zcash ɖoɖonu dzi abe alesi wòwɔna ene.

Ne fɔli aɖe ɖo asidede agbalẽ te ƒe akpa si menyo o, protocol la de asi na eya, eye wòtsɔa nuwɔwɔa ɖe megbe (wòna wòle sesiwo siwo ava va yi la me o). Wòwɔa kpekpeɖeŋu le ɖoɖonu dzi o — gaɖoɖonu la kpɔa gaɖoɖo mamlɛ ko.

## Aleke nàti tɔtrɔ dziɖoɖo

| Ɖoɖo | Dzidzedze | Ŋusẽ |
|-------|-----------|------|
| 1-of-1 | Dzidzedze mele o — nu ɖeka pɛ tea ŋu | Fui bu = bu tegbetegbe |
| 2-of-2 | Fɔli eve siaa wòle be wòli — nuwɔwɔ dzi meɖe asi le o | Ame ɖeka mekpɔa ŋu o = ga si mewɔa dɔ o |
| 2-of-3 | Fui ƒe akpa ɖeka ate ŋu abu alo mate ŋu akpɔ o | Ŋusẽ sue wu 3-of-5 |
| 3-of-5 | Fui ƒe akpa eve ate ŋu abu; ŋusẽ kɔkɔe | Kpekpeɖeŋu ƒe kpekpeɖeŋu geɖe |
| 3-of-7 | Ziɖaŋudɔ ƒe kɔkɔme; wòate ŋu aɖu fuɖeɖe eve | Kpekpeɖeŋu ƒe ga vevi |

Gɔmeɖoɖo si wòate ŋu adze egɔme na dɔwɔha geɖe: **2-of-3** (dzidzedze, kpekpeɖeŋu sue) alo **3-of-5** (ziɖaŋudɔ, ŋusẽ kɔkɔe).

## Nu siwo wòle be nàɖo ŋku dzi kple mɔkpɔkpɔ

- **Kpekpeɖeŋu ƒe kpekpeɖeŋu.** Wòle be fɔliwo nakpɔ ŋu le ɣeyiɣi ɖeka me (alo ƒe ŋkekeɖeka ƒe ɣeyiɣi me) be woawɔ asidede agbalẽ te ƒe round. Ne wò fɔli tawo le ɣeyiɣi ƒe zãdzraƒe vovovo me alo woƒe connection mekpɔa ŋu o, asɔsɔ hiã kple wò, si mehiã na gakotoku si ame ɖeka kplɔ o.
- **Asidede agbalẽ te mawɔa dɔ o ne quorum meli o.** Ne fui ƒe alɔ̃kplɔlawo geɖe mate ŋu akpɔ o (dɔléle, mɔzɔzɔ, ŋuɖoɖo mele o), womeate ŋu asɔ ga le ɣeyiɣi kpui aɖe me o. Tia tɔtrɔ dzi kple akpa ƒe xexlẽme nyuie — 2-of-3 dzidzedze wu 2-of-2.
- **Fui wɔwɔ ceremony.** FROST ƒe ɖoɖo hiã be distributed key generation (DKG) ceremony, si me ame n bliboawo le online ɖe ɣeyiɣi ɖeka me. Wòwɔna zi ɖeka ko, gake wòle be woawɔe kple dzidzedze — ne woɖu ame aɖewo ƒe ŋusẽ le DKG me, ŋusẽ la gbɔdzɔ.
- **Dɔwɔnuwo le ɖoɖo wɔ geɖe.** FROST na ɣaɣla Zcash yeye vie. FROST nye ɖoɖoŋlɔ si woŋlɔ ɖe go ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), June 2024), gake gakotokuwo ƒe kpekpeɖeŋu sue. Bu ɖe ŋu be kuxi suewo ava ɖe eme wu gakotoku si zãna fui ɖeka.
- **Atsɔtrɔ ƒe kuxi.** Fui ƒe akpa bu-bu menye xexeme ƒe nuwuwu o (eya nye tɔtrɔ dzi ƒe viɖe), gake wòle be woŋlɔ atsɔtrɔ ƒe ɖoɖowo do ŋgɔ. Ame kae kplɔ backupwo? Nu kae adzɔ ne fui ƒe akpa eve bu le ɣeyiɣi ɖeka me?

## Ame kae zãna FROST

<div className="hidden md:block">

| Project | Nu kae wòanye | Nu ka ta nàzãe |
| --- | --- | --- |
| **[ZF FROST dɔwɔnuwo](https://frost.zfnd.org)** | Rust implementations siwo wɔ [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) la, siwo Zcash Foundation kpɔa dzi, eye woŋlɔe ɖe ZF FROST Book me. | Gɔmeɖoɖo implementation na nu wɔwɔ kple teszt |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Multisig ɣaɣla account siwo wɔ ɖe FROST dzi, kple distributed key generation, eye coordinator ƒe ɖoƒe ɖeka meli o. Eya nye Ywallet ƒe edziedzi ƒe nusrɔ̃ si wòkplɔna. Kpɔ [Zkool multisig ɖoɖoɖo](/guides/zkool-multisig). | Multisig zãzã kple gakotoku |
| **[Ywallet FROST demo](/guides/ywallet-frost-demo)** | FROST ƒe kpekpeɖeŋu xoxo. Womekplɔa Ywallet dzi fifia o, eye womaɖo eŋu na Ironwood o. | Nunya tso ŋgɔ ko |
| **Coinbase (le Zcash gbɔ)** | Production FROST implementation na woƒe tɔtrɔ dzi asidede agbalẽ te ƒe ɖoɖo, na Bitcoin, si me preprocessing ƒe akpa la woɖe, eye aggregator ƒe dɔdeasi la woma le amesiame dome. | Kpɔɖeŋu be ɖoɖo sia wòwɔa dɔ le production kɔkɔme |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROST dɔwɔnuwo](https://frost.zfnd.org)**

Rust implementations siwo wɔ [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) la, siwo Zcash Foundation kpɔa dzi, eye woŋlɔe ɖe ZF FROST Book me.

*Gɔmeɖoɖo implementation na nu wɔwɔ kple teszt.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Multisig ɣaɣla account siwo wɔ ɖe FROST dzi, kple distributed key generation, eye coordinator ƒe ɖoƒe ɖeka meli o. Eya nye Ywallet ƒe edziedzi ƒe nusrɔ̃ si wòkplɔna. Kpɔ [Zkool multisig ɖoɖoɖo](/guides/zkool-multisig).

*Multisig zãzã kple gakotoku.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROST demo](/guides/ywallet-frost-demo)**

FROST ƒe kpekpeɖeŋu xoxo. Womekplɔa Ywallet dzi fifia o, eye womaɖo eŋu na Ironwood o.

*Nunya tso ŋgɔ ko.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (le Zcash gbɔ)**

Production FROST implementation na woƒe tɔtrɔ dzi asidede agbalẽ te ƒe ɖoɖo, na Bitcoin, si me preprocessing ƒe akpa la woɖe, eye aggregator ƒe dɔdeasi la woma le amesiame dome.

*Kpɔɖeŋu be ɖoɖo sia wòwɔa dɔ le production kɔkɔme.*

</div>

</div>

## Page bubu siwo wòwɔ ɖeka

- [FROST, nu meɖoɖoŋu technical](/zcash-tech/frost): protocol la ŋutɔ (DKG, asidede agbalẽ te ƒe rounds, ŋusẽ ɖaseɖigbalɛwo).
- [Ywallet FROST Demo ɖoɖoɖo](/guides/ywallet-frost-demo): ŋgɔmetata ko, womekplɔa Ywallet dzi fifia o.
- [Viewing Keys](/zcash-tech/viewing-keys): gaɖoƒe ƒe dzesi ɣaɣla ŋu nuxlẽ ko, si kpe ɖe tɔtrɔ dzi asikplɔɖeɖe ŋu.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): FROST hã nye fui ƒe ŋuʋaʋã vevi na ZSA ƒe ɖoɖo.

## Nuŋlɔɖiwo

- [FROST research paper (Komlo & Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: FROST Protocol (IETF, June 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash Foundation FROST implementation](https://frost.zfnd.org)
- [Chelsea Komlo — Tɔtrɔ Dzi Asidede Agbalẽ Te Nye Nu Ka? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Tɔtrɔ Dzi Digital Asidede Agbalẽ Te](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Robust Async Schnorr Tɔtrɔ Dzi Asidede Agbalẽ Te (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
