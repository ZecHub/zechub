# Gaɖoƒe ƒe dzesi si ƒo nuwo ƒu

> Gaɖoƒe ƒe dzesi ɖeka si me fexexe ƒe mɔ geɖe le, ale be wòate ŋu axɔ ga le wò gbɔ. Wò gakotoku kple ɖoɖla ƒe gakotoku tia mɔ nyuie wu la le woawo ŋutɔ.

## TL;DR

- Gaɖoƒe ƒe dzesi ɖeka si ƒo nuwo ƒu (Unified Address, UA) ƒo fexexe xɔƒe geɖe, abe ɣaɣla kple nuwo ƒe ʋuʋuɖi ene, ƒu ɖe ŋɔŋlɔɖi ɖeka me.
- ɖoɖla ƒe gakotoku tia fexexe xɔƒe si le ɣaɣla wu si wò ŋutɔ le eƒe dɔwɔnu me. Ɖoɖo la nye Orchard, eye emegbe Sapling, eye nuwo ƒe ʋuʋuɖi le megbe.
- UA la ele be eƒe fexexe xɔƒe aɖeke nye ɣaɣla (ZIP 316, ŋutinya 0).
- Mainnet UAwo dze egɔme kple `u1`. Ŋutinya ɖeɖe si le ŋgɔ na ZIP ate ŋu atrɔ esia, eya ta kpɔ ZIP ne wò lɔ̃ ɖe ŋgɔŋgɔwo dzi.

## Nu ka ta wòva

UAs hafi, amewo siwo dze be yewoatia nuwo ƒe ʋuʋuɖi, Sapling kple Orchard ƒe gaɖoƒe ƒe dzesiwo dome, eye ɖoɖlawo hiã be yewoanya gaƒuƒoƒo ka me dzidzɔxɔlawo zɔ. UA ɖea tiatia sia ɖa: wòɖea gaɖoƒe ƒe dzesi ɖeka ko, eye wòate ŋu atsɔ fexexe xɔƒe yeyewo kpe ɖe eŋu le megbe, ne wòele be nàtsɔ gaɖoƒe ƒe dzesi ƒomevi yeye aɖe na ame o.

## ZIP 316 ƒe nɔnɔme

| Ŋutinya | Nɔnɔme | Mainnet gaɖoƒe ƒe dzesi ƒe ŋgɔŋgɔ |
|---|---|---|
| Ŋutinya 0 | Le dɔ me | `u1` (HRP `u`) |
| Ŋutinya 1 | Wɔ ɖe megbe | Mele zã me o |
| Ŋutinya 2 | Le ŋgɔ | `zu` na ɣaɣla ko, `tu` na gaɖoƒe ƒe dzesi siwo me nuwo ƒe ʋuʋuɖi le |

Ŋutinya 2 mete ŋu zɔ anyi o. Ŋgɔɖoɖo la me, `zu` gaɖoƒe ƒe dzesi me mate ŋu anya nuwo ƒe ʋuʋuɖi xɔƒe o, esia na amewo ate ŋu anya le eƒe nɔnɔme nu ne gaɖoƒe ƒe dzesi la ate ŋu aɖe nyatakaka ɖe ɖoɖonu dzi. Etrɔa nukpɔsafui ƒe ŋgɔŋgɔwo hã va zu `uvf` kple `uvi`. Esime womeɖe edzi o la, nu siwo katã le ete la gblɔ ŋutinya 0 ko ŋuti.

## Nu ka ta Ironwood?

ZIP 316 meɖo fexexe xɔƒe Ironwood si le eŋu vovo o. Le [ZODL ƒe kpeɖeŋu si ku ɖe Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool) ŋu nu, wò ga siwo le ɣaɣla me la anɔ Orchard esime nètsɔ woaɖo teƒe, eye wò gaɖoƒe ƒe dzesiwo mɔ̃a o. Kpɔ [Ironwood](/zcash-tech/ironwood).

## Mɔ̃ ƒe ɖoɖoŋlɔlawo: ale si wòwɔ UA

*Esia nye nuŋlɔɖi si kpe ɖe nu sɔsrɔ̃ ŋu, menye decoder si wɔ ɖoɖo na wo kple fexexe ƒe library si wòate ŋu atsɔ akɔpi ne esi o. Eɖe ale si wòwɔ Unified Address gɔme, ale be nàse nu si mɔ̃ siwo dzɔna le wo me wɔna le eme. Ne wòele nu si wɔa dɔ kple ga nyateƒe ŋu la, ɖekukuɖe ɖe [ZIP-316 ƒe ɖoɖoŋlɔ](https://zips.z.cash/zip-0316) kple dɔwɔwɔ siwo le eme la dzi.*

### Nuŋɔŋlɔ si gbɔna

Unified Address (UA) nye gaɖoƒe ƒe dzesi ŋɔŋlɔɖi ɖeka si ƒo fexexe xɔƒe ɖeka alo geɖe ƒu: **Nuwo ƒe ʋuʋuɖi**, **Sapling** alo **Orchard**. Gakotoku si wɔ fexexe la tia eƒe xɔƒe nyuie wu si wò ŋutɔ le eƒe dɔwɔnu me.

Bu UA la ŋu abe letaƒe si womeɖe ʋu o, si me kpevi siwo ŋkɔwo ŋlɔ ɖe wo ŋu geɖe le. Kpevi ɖesiaɖe fia mɔ vovovo si amewo ate ŋu azɔ wò gbɔ. Ne mɔ̃ɖeɖe ɖe gaɖoƒe ƒe dzesi ŋu la, dɔwɔnu aɖe ele be:

1. **Ʋu letaƒe la:** Ɖe ŋɔŋlɔɖi la gɔme.
2. **Ɖo nuwo ɖe woƒe teƒe:** Ɖe F4Jumble ƒe vɔ̃ɖi ƒe ɖoɖo la ɖe megbe.
3. **Xlẽ kpevi ɖesiaɖe:** Ɖe fexexe xɔƒe ɖesiaɖe ɖe go.
4. **Wɔ ɖoɖonu ƒe sewo:** Ɖe ŋgɔŋgɔ siwo alo ɖe mɔ̃ɖeɖe ɖa alo gbe ɖe wo ŋu le woƒe typecode ƒe dzesiwo nu.

---

### Nu ka ta "decode Bech32m ko" mesɔ o

UA zãa Bech32m ƒe ŋɔŋlɔɖi ƒe ɖoɖo, gake Bech32m gɔmeɖeɖe ɖeka ko mefia fexexe xɔƒe si ate ŋu azã o.

ZIP-316 ɖea ŋɔŋlɔɖi la ƒe nuŋɔŋlɔ ŋu kpɔɖeŋu le F4Jumble nu, eye wòwɔe ŋgɔ na ŋɔŋlɔɖi ƒe ɖoɖo. ZIP ɖo F4Jumble ƒe taɖodzinu eve: second-preimage resistance kple nonmalleability siwo le teƒe eve. Le dɔ me la, esia na wòva sesẽ be woatrɔ gaɖoƒe ƒe dzesi ƒe akpa aɖe, eye wòakpɔe be ŋgɔŋgɔ kple megbe ƒe akpa la nɔ teƒe dzɔdzɔe.

> **Se vevitɔ:** Malleability ƒe kpɔɖeŋu la zɔa dɔ ko ne wò dɔwɔnu wɔa gɔmeɖeɖe kple mɔ̃ɖeɖe ƒe ɖoɖo blibo. Gɔmeɖeɖe ƒe akpa aɖe ko ɖea dedienɔnɔ ɖa, eye wòŋlɔa vɔ̃ɖi la katã ɖe edzi.

---

### Gɔmeɖeɖe ƒe mɔ, step kple step

### Step 1: Ɖe Bech32m gɔme, eye kpɔ network la
- **Ameŋɔŋlɔ ŋutɔ si xlẽna (HRP):** `u` fia mainnet; `utest` fia testnet. *(Mainnet UAs dzea egɔme kple `u1`, afi si `1` nye Bech32 ƒe separator. Esia nye ZIP ƒe ŋutinya 0; ŋutinya 2 ƒe ŋgɔɖoɖo la zãa ŋgɔŋgɔ vovovowo.)*
- **Ŋɔŋlɔɖi ƒe didime:** Bech32m si le mɔ̃nu me ɖoa 90-character ƒe se. UAwo zɔa 90-character ƒe se la ta, eya ta ele be woaɖe ŋɔŋlɔɖi ƒe didime ƒe se la ɖa le decoder la me.
- Trɔ Bech32m ƒe 5-bit nyawo va zu standard 8-bit bytes.

### Step 2: Trɔ F4Jumble ƒe mɔ
F4Jumble nye 4-round Feistel network si wòwɔ ɖe BLAKE2b dzi:
- **Akpa ƒe didime:** `min(64, floor(length / 2))` bytes. 64 bytes ƒe didime didi la sɔ kple BLAKE2b ƒe output si le didi wu. Akpa mamlɛa xɔ payload la ƒe akpa si susɔ.
- **Hash ƒe dɔwɔnuwo:** Wòtsɔ G kple H ɖea wo ɖe wo ŋu, eye wòzãa personalization ƒe ŋkɔ siwo ŋlɔ ɖoɖo ɖe wo ŋu (`UA_F4Jumble_G` kple `UA_F4Jumble_H`).
- **Round ƒe ɖoɖo:** Ŋgɔɖoɖo si wòwɔna le encode me zɔa G(0) → H(0) → G(1) → H(1). Ne wòtrɔe (ɖea vɔ̃ɖi ƒe ɖoɖo ɖa) la, zɔa H(1) → G(1) → H(0) → G(0).
- **Gɔmeɖoɖo ƒe se:** Gbe input siwo le ZIP-316 payload ƒe didime ƒe sewo gbɔ o.

### Step 3: Ɖe padding ɖa, eye kpɔ HRP la
Hafi wòɖe nuwo ƒe ɖoɖo la la, encoder la kpe 16 bytes siwo me HRP la le, eye wòtsɔ zero ɖo wo ŋu.
- Ne wòɖe vɔ̃ɖi ƒe ɖoɖo la ɖa vɔ la, ɖe byte 16 mamlɛawo ɖa.
- Kpɔe be HRP si wòɖo ɖe eme la sɔ kple network si wòle didi na (`u` alo `utest`). Esia ɖea mɔ na womexɔ testnet gaɖoƒe ƒe dzesiwo le mainnet dzi dzaɖa o.

### Step 4: Ɖe fexexe xɔƒewo ɖe go
Payload si susɔ la ƒo `(typecode, length, content)` ƒu, afi si woŋlɔ typecode kple didime abe compact-size integers ene (byte ɖeka na nu suewo). Fexexe xɔƒe typecode siwo woŋlɔ:

| Typecode | Fexexe xɔƒe ƒomevi       | Nuŋɔŋlɔ ƒe didime |
| :------- | :------------------ | :------------- |
| `0x00`   | Nuwo ƒe ʋuʋuɖi (P2PKH) | 20 bytes       |
| `0x01`   | Nuwo ƒe ʋuʋuɖi (P2SH)  | 20 bytes       |
| `0x02`   | Sapling             | 43 bytes       |
| `0x03`   | Orchard             | 43 bytes       |

Esiwo keke esiawo megbe la, ZIP-316 ɖea teƒe eve siwo susɔ la ɖo na forward compatibility:

- **`0xC0`–`0xDF` (metadata si mewòhiã be woase gɔme o):** ele be nu siwo xɔa nu la naɖe metadata siwo womeɖo dɔwɔnu na o le teƒe sia ɖa.
- **`0xE0` kple `0xE1` (MUST-understand expiry metadata si wode ŋkɔ):** ZIP-316 ƒe registry si le dɔ me la de esiawo na gaɖoƒe ƒe dzesi ƒe expiry height kple expiry time. Ele be nu siwo xɔa nu la ase nu siwo nɔ teƒe siawo dzi gɔme, alo wogbe gaɖoƒe ƒe dzesi la.
- **`0xE2`–`0xFC` (MUST-understand metadata si womeɖo ŋkɔ na o):** ele be nu siwo xɔa nu la naɖe gaɖoƒe ƒe dzesi la ɖa ne yewoɖo nu aɖe si womeɖo ŋkɔ na o le teƒe sia.

Fexexe xɔƒe ƒomevi siwo wònya la, kpɔe be ŋɔŋlɔɖi ƒe didime sɔ kple nuŋɔŋlɔ ƒe didime si woɖo na ƒomevi sia. Metadata nyawo, zã encoded compact-size ƒe didime la atsɔ anya nuŋɔŋlɔ ƒe didime. Gbe nuŋɔŋlɔ siwo ƒe akpa aɖe le wo ŋu alo bytes siwo susɔ le megbe.

**Fexexe xɔƒe ƒe ɖoɖo si wòle be wòatia.** Ne gaɖoƒe ƒe dzesi la gɔmeɖeɖe dze edzi nyuie vɔ la, gakotoku alo fexexe dɔwɔnu ele be wòatia fexexe xɔƒe nyuie wu le ɖoɖo sia me: Orchard, eye emegbe Sapling, eye nuwo ƒe ʋuʋuɖi le megbe.

---

### Se siwo wòle be woaɖo me na ZIP-316

**Gɔmeɖeɖe si dzɔ nyuie mewɔa gaɖoƒe ƒe dzesi la be wòanye nyateƒe o.** Zcash ƒe gakotokuwo gbea gaɖoƒe ƒe dzesi siwo dze agɔ le se siwo gbɔna la ŋu nyuie. Web dɔwɔnuwo hã ele be woagbe wo ale be fexexe ƒe nɔnɔme vɔ̃ɖiwo nava o:

- **Ɣaɣla fexexe xɔƒe mele o:** Gaɖoƒe ƒe dzesi la **ele be** Sapling alo Orchard ƒe fexexe xɔƒe aɖe anɔ eme. UA si me nuwo ƒe ʋuʋuɖi fexexe xɔƒe ko le la mesɔ kple ZIP-316 se o.
- **Typecode siwo wòatsɔ sɔ:** Fexexe xɔƒe ƒomevi ɖesiaɖe ate ŋu adze edzi zi ɖeka ko.
- **Typecode siwo womeɖo ɖe woƒe ɖoɖo o:** Ele be fexexe xɔƒewo nadze edzi le typecode ƒe ɖoɖo si me nuwo xɔa zi geɖe la me.
- **Nuwo ƒe ʋuʋuɖi fexexe xɔƒe siwo wovɔ̃:** UA ate ŋu axɔ P2PKH alo P2SH, gake **megbe** wòaxɔ wo evea ɖeka.
- **Ŋɔŋlɔɖi alo padding si wowɔ vɔ̃:** Ne network ƒe ŋgɔŋgɔwo mesɔ o, payload ƒe akpa aɖe le eme o, alo didimewo mesɔ o la, ele be woagbe gaɖoƒe ƒe dzesi la enumake.
- **Typecode siwo womeŋlɔ ŋkɔ na o:** Ele be nu siwo xɔa nu la naɖe nu siwo womeŋlɔ ŋkɔ na o ɖa, negbe metadata siwo le MUST-understand ƒe teƒe (`0xE0`–`0xFC`) hafi, siwo ele be wogbe ne womeŋlɔ ŋkɔ na wo o. Registry si le dɔ me la, `0xE0` kple `0xE1` nye expiry ƒe ƒomevi siwo wode ŋkɔ, eye `0xE2`–`0xFC` la, womeɖo wo ŋkɔ o. Ke wòagbe gaɖoƒe ƒe dzesi ɖesiaɖe si meɖo se siwo wòle be woawɔ la nu o, si me fexexe xɔƒe Sapling alo Orchard hiã hã le.

---

### Dɔwɔnu nyuitɔ na mɔ̃ ƒe ɖoɖoŋlɔlawo

- **Kpɔ fexexe xɔƒe siwo wòɖe gɔme, menye ŋɔŋlɔɖi siwo wòkɔpi o.** Ɖe gaɖoƒe ƒe dzesiwo gɔme gbã hafi nàkpɔe be wo sɔ.
- **Zã mɔ̃ siwo wòɖo dɔ na le nu siawo katã me, ne wowɔa dɔ kple ga.** Wɔ official Rust crates la, abe `zcash_address` ene, atsɔ aɖe wo ɖe WebAssembly me, eye megawɔ custom JavaScript decoders o.
- **Wòakpɔ ŋudzedze le parsers si wòŋlɔ ŋutɔ ŋu.** Ne èŋlɔ ɖeka be yèasrɔ̃ nu la, bui abe nuŋɔŋlɔƒe si kpe ɖe nu sɔsrɔ̃ ŋu ene, eye kpɔe kple official vectors siwo le ete hafi nàka ɖe edzi be nàtsɔ awɔ nu aɖe.

---

### Official ɖoɖoŋlɔwo kple kɔpi siwo woɖo na

- **[ZIP-316: Unified Addresses kple Viewing Keys](https://zips.z.cash/zip-0316)**
- **[zcash_address crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Official test vectors:**
  - [F4Jumble test vectors](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Unified Address test vectors](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Biabia siwo wobia zi geɖe

<FaqItem q="Le be maɖe gaɖoƒe ƒe dzesi yeye ɖe Ironwood megbe?">

Ao. ZODL gblɔ be gaɖoƒe ƒe dzesi siwo xɔna fifia metrɔa o.

</FaqItem>

<FaqItem q="UA ate ŋu axɔ nuwo ƒe ʋuʋuɖi fexexe xɔƒe ko?">

Menye le ŋutinya 0 me o. Ele be eƒe fexexe xɔƒe aɖe nye Sapling alo Orchard, eye UA si me nuwo ƒe ʋuʋuɖi fexexe xɔƒe ko le la mesɔ o.

</FaqItem>

<FaqItem q="Ne woɖe ŋutinya 2 dzi la, nye u1 gaɖoƒe ƒe dzesi adzudzɔa dɔ wɔwɔ?">

ZIP meɖo nya sia ŋu o. Ŋutinya 2 nye ŋgɔɖoɖo, eya ta nu aɖeke metrɔ va se ɖe fifia o. Kplɔ ZIP kple wò gakotoku ƒe release notes.

</FaqItem>

<FaqItem q="Mate ŋu aɖe UA gɔme kple Bech32m decoder si blibo o?">

Ao. Woɖea payload la ƒe ɖoɖo ɖa kple F4Jumble hafi woaɖo ŋɔŋlɔɖi la, eya ta wòhiã ZIP 316 ƒe gɔmeɖeɖe ƒe mɔ blibo. Zã mɔ̃ si wòɖo dɔ na le nu siawo katã me, ne wowɔa dɔ kple ga.

</FaqItem>

---

## Gɔmeɖeɖe ŋɔŋlɔɖi

| Nyagɔme | Gɔmeɖeɖe |
| :----------------------- | :-------------------------------------------------------------------- |
| **Unified Address (UA)** | Gaɖoƒe ƒe dzesi ŋɔŋlɔɖi ɖeka si ƒo fexexe xɔƒe geɖe ƒu. |
| **Fexexe xɔƒe** | Fexexe ƒe nufiame si wòtia (nuwo ƒe ʋuʋuɖi, Sapling, alo Orchard). |
| **Bech32m** | Ŋɔŋlɔɖi ƒe ɖoɖo si wòzã na UA ŋɔŋlɔɖiwo. |
| **HRP** | Ameŋɔŋlɔ si xlẽna alo network ƒe ŋgɔŋgɔ (`u` alo `utest`). |
| **F4Jumble** | Nuŋɔŋlɔ ƒe ɖoɖo si wòate ŋu atrɔ, si ɖoa gaɖoƒe ƒe dzesi la ƒe dzɔdzɔenyenye. |
| **Typecode** | Nɔmba si le ŋɔŋlɔɖi ɖesiaɖe me, si fia fexexe xɔƒe ƒomevi si le payload la me. |
| **Malleability** | Gaɖoƒe ƒe dzesi ƒe bytes siwo woatrɔe le mɔ maɖeɖe nu, eye womekpɔe o. |

Kpɔ hã: [Viewing Keys](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Nu ka gaɖoƒe ƒe dzesi ƒe ŋkɔtsɔla ate ŋu akpɔ le Zcash](/zcash-tech/what-a-block-explorer-can-see)
