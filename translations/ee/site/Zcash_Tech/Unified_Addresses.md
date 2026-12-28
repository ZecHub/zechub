# Gaɖoƒe ƒe dzesi ƒuƒoƒowo [Unified Addresses]

> Gaɖoƒe ƒe dzesi ɖeka si wɔa be woate ŋu axe fe na wò le mɔ vovovowo nu. Wò gakotoku [wallet] kple gaɖola ƒe gakotoku tia mɔ nyuitɔ le eɖokui si.

## Nyatakaka kpui

- Gaɖoƒe ƒe dzesi ƒuƒoƒo [Unified Address] (UA) ƒoa gaɖoƒe ƒe dzesi siwo xɔa ga, abe ɣaɣla [shielded] kple nuwo ƒe ʋuʋuɖi [transparent] ene, ƒu ɖe ŋɔŋlɔ ɖeka me.
- Gaɖola ƒe gakotoku tia gaɖoƒe ƒe dzesi si xɔa ga le mɔ ɣaɣlatɔ wu si ate ŋu azã. Ƒe ɖoɖo enye Orchard, emegbe Sapling, eye nuwo ƒe ʋuʋuɖi nye mamlɛtɔ.
- Ele be UA naɖo ɣaɣla gaɖoƒe ƒe dzesi si xɔa ga aɖe ŋu godoo (ZIP 316, tɔtrɔ 0).
- Mainnet dzi UA-wo dzea egɔme kple `u1`. ZIP ƒe tɔtrɔ si nye nukpɔkpɔ ŋgɔwo ƒe agbalẽ aɖe atrɔ esia, eya ta kpɔ ZIP ne èɖoa ŋu ɖe ŋɔŋlɔwo ƒe gɔmedzedze ŋu.

## Nu si ta wòle

Hafi UA-wo va la, ele be amewo natia ɖe nuwo ƒe ʋuʋuɖi, Sapling kple Orchard gaɖoƒe ƒe dzesiwo dome, eye ele be gaɖolawo nanya gaƒuƒoƒo [pool] si gaɖoxɔla zãna. UA ɖea tiatia ma ɖa: Èma gaɖoƒe ƒe dzesi ɖeka, eye woate ŋu atsɔ gaɖoƒe ƒe dzesi siwo xɔa ga ƒe tata yeye akpe ɖe eŋu emegbe, manɔ be nàtsɔ gaɖoƒe ƒe dzesi ƒe nɔnɔme yeye na amewo o.

## ZIP 316 ƒe nɔnɔme

| Revision | Nɔnɔme | Mainnet gaɖoƒe ƒe dzesi ƒe gɔmedzedze |
|---|---|---|
| Revision 0 | Le dɔ wɔm | `u1` (HRP `u`) |
| Revision 1 | Woɖe edzi ɖa | Womazãnɛ o |
| Revision 2 | Nukpɔkpɔ ŋgɔwo ƒe agbalẽ | `zu` na ɣaɣla ko, `tu` na gaɖoƒe ƒe dzesi siwo me nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi si xɔa ga le |

Womeɖo asi Revision 2 ŋu o. Le nukpɔkpɔ ŋgɔwo ƒe agbalẽ la, `zu` gaɖoƒe ƒe dzesi mate ŋu akpɔ nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi siwo xɔa ga o; esia ana amewo nate ŋu anya le eƒe dzedzeme ko me be gaɖoƒe ƒe dzesi ate ŋu aɖe nyatakaka afia le ɖoɖonu dzi [on-chain] loo alo menye nenema o. Etrɔa nukpɔsafui [viewing key] ƒe gɔmedzedzeawo hã ɖe `uvf` kple `uvi`. Va se ɖe esime woaɖo asi eŋu la, nu siwo katã le ete me la ƒo nu tso tɔtrɔ 0 ŋu.

## Ke Ironwood ɖe?

ZIP 316 meɖe Ironwood gaɖoƒe ƒe dzesi si xɔa ga tɔxɛ aɖe fia o. Le [ZODL ƒe mɔfiame tso Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool) ŋu nu la, wò ɣaɣla ga siwo le anyi xoxo la anɔ Orchard va se ɖe esime nàɖe wo ayi teƒe bubu, eye wò gaɖoƒe ƒe dzesiwo matrɔ o. Kpɔ [Ironwood](/zcash-tech/ironwood).

## Na mɔ̃ ƒe ɖoɖoŋlɔlawo [developers]: alesi woɖo UA
*Esia nye nusrɔ̃mɔfiame, menye decoder si woɖo da ɖi alo fexexe [payment] ƒe library si àte ŋu akɔpi akpe ɖe wò dɔ me o. Eɖea alesi woɖo Gaɖoƒe ƒe dzesi ƒuƒoƒo me fia, ale be nàse nu si library siwo dzi wokpɔa ɖo wɔna le emegbe la gɔme. Le nu sia nu si ku ɖe ga vavã ŋu la, ɖo ŋu ɖe [ZIP-316 ƒe seɖoɖo](https://zips.z.cash/zip-0316) kple dɔwɔmɔ siwo wotsɔ ɖo asi le ete me ŋu.*

### Nɔnɔme blibo la

Gaɖoƒe ƒe dzesi ƒuƒoƒo (UA) nye gaɖoƒe ƒe dzesi ƒe ŋɔŋlɔ ɖeka si me gaɖoƒe ƒe dzesi si xɔa ga ɖeka alo geɖe le: **Nuwo ƒe ʋuʋuɖi**, **Sapling** alo **Orchard**. Gakotoku si le fexexe wɔm tia esi nyo wu le esiwo ate ŋu azã me.

Bu UA ŋu abe xɔmegbalẽ si woɖe to kple agbalẽvi geɖe siwo ŋu woŋlɔ dzesiwo ene. Agbalẽvi ɖesiaɖe fia mɔ vovovo si dzi woate ŋu ato ava ɖe wò ŋu. Be dɔwɔmɔ aɖe nakpɔ gaɖoƒe ƒe dzesi aɖe ɖa la, ele be wò:

1. **Naʋu xɔmegbalẽ la:** Naɖe ŋɔŋlɔ la ƒe gɔme.
2. **Naɖo emenuwo ɖe woƒe ɖoɖo me ake:** Naɖe ŋɔŋlɔ ƒe ɖɔɖɔ si wɔa dedienɔnɔme (**F4Jumble**) la ɖa.
3. **Naɖe agbalẽvi ɖesiaɖe me:** Naɖe gaɖoƒe ƒe dzesi siwo xɔa ga la ɖekaɖeka.
4. **Nawɔ ɖoɖonu ƒe sewo dzi:** Naŋe agbalẽviwo gbɔ alo naɖe wo gbɔ le woƒe typecode ƒe nɔƒe nu.

---

### Nu si ta "Bech32m gɔmeɖeɖe ko" medze o

UA zãa Bech32m ƒe ŋɔŋlɔmeɖoɖo, gake Bech32m gɔmeɖeɖe ɖeɖe mate ŋu aɖe gaɖoƒe ƒe dzesi siwo xɔa ga eye woate ŋu azã la afia o.

ZIP-316 trɔa payload ƒe ɖoɖo to **F4Jumble** dzi kple susu hafi wòɖoa ŋɔŋlɔme. ZIP ɖea F4Jumble ƒe taɖodzinu eve fia: sesẽŋu si te ɖe second-preimage ŋu kple nɔnɔme si me amegbetɔ mate ŋu atrɔ nu le eŋu o. Le dɔwɔwɔ me la, esia na be sesẽ ŋutɔ be woatrɔ gaɖoƒe ƒe dzesi ƒe akpa aɖe, eye eƒe gɔmedzedze kple nuwuwu nagakpɔ dzesi nyui o.

> **Se vevi:** Tɔtrɔ si womeɖe mɔ na o ƒe dedienɔnɔme wɔa dɔ ko ne wò dɔwɔmɔ la wɔ gɔmeɖeɖe kple ŋutinya kpɔkpɔ ƒe mɔ blibo la dzi. Gɔmeɖeɖe ƒe akpa aɖe ko ɖea dedienɔnɔme ɖa, gake ɖeɖiame katã gasusɔna.

---

### Gɔmeɖeɖe ƒe mɔ la, afɔɖeɖe ɖekaɖeka

### Afɔɖeɖe 1: Ɖe Bech32m gɔme eye nàkpɔ network la ɖa
- **Akpa si amegbetɔ ate ŋu alẽ (HRP):** `u` fia mainnet; `utest` fia testnet. *(Mainnet dzi UA-wo dzea egɔme kple `u1`; afi ma la, `1` nye dzesi si ma Bech32 ƒe akpawo. Esia nye ZIP ƒe tɔtrɔ 0; nukpɔkpɔ ŋgɔwo ƒe tɔtrɔ 2 zãa gɔmedzedze vovovowo.)*
- **Didime ƒe se:** Bech32m si woɖoa dzi la ɖoa nukpɔsɔsɔme 90 ƒe se. UA-wo zi geɖe ɖea se sia dzi, eya ta ele be woatsɔ didime ƒe kpɔɖeŋu siwo woɖoa dzi la aɖe ɖa le decoder me.
- Trɔ Bech32m ƒe 5-bit nyawo ɖe 8-bit bytes siwo woɖoa dzi me ake.

### Afɔɖeɖe 2: Trɔ F4Jumble ƒe dɔ me
F4Jumble nye Feistel network si ƒo zi 4, eye woɖoe ɖe BLAKE2b dzi:
- **Miame ƒe didime:** `min(64, floor(length / 2))` bytes. Bytes 64 ƒe se la sɔ kple BLAKE2b ƒe emetsonu ƒe lolome gãtɔ kekeake. Ƒe ɖusime la le payload ƒe akpa si susɔ me.
- **Hash ƒe dɔwɔmɔwo:** Etrɔtrɔa G kple H le dzesi siwo womate ŋu atrɔ o (`UA_F4Jumble_G` kple `UA_F4Jumble_H`) nu.
- **Ziwo ƒe ɖoɖo:** Ŋɔŋlɔmeɖoɖo si yi ŋgɔ la to G(0) → H(0) → G(1) → H(1) dzi. Eƒe megbeɖeɖe, si ɖea ɖɔɖɔ la ɖa, to H(1) → G(1) → H(0) → G(0) dzi.
- **Nɔƒe ƒe ŋutinya kpɔkpɔ:** Ɖe nu siwo le ZIP-316 ƒe payload ƒe lolome ƒe sewo godo la gbɔ.

### Afɔɖeɖe 3: Ɖe nukɔkɔ akpa la ɖa eye nàkpɔ HRP ɖa
Hafi ŋɔŋlɔmeɖola natrɔ eƒe ɖoɖo la, etsɔa bytes 16 siwo me HRP le la kpea ɖe eŋu, eye etsɔa zero kɔa akpa siwo susɔ la me.
- Ɖe bytes 16 mamlɛawo ɖa le ɖoɖo la megbeɖeɖe megbe.
- Kpɔ eŋu be HRP si le eme la sɔ kple network si wo le mɔ kpɔm na (`u` alo `utest`). Esia doa alɔ be womaxɔ testnet gaɖoƒe ƒe dzesiwo le mainnet dzi le vodada me o.

### Afɔɖeɖe 4: Ɖe gaɖoƒe ƒe dzesi siwo xɔa ga la ɖa
Payload si susɔ la me `(typecode, length, content)` ƒe agbalẽviwo le; wodzraa typecode kple didime la abe compact-size ƒe xexlẽmewo ene (byte ɖeka na xexlẽme suewo). Gaɖoƒe ƒe dzesi siwo xɔa ga ƒe typecode siwo wonya:

| Typecode | Gaɖoƒe ƒe dzesi si xɔa ga ƒe tata | Emenyawo ƒe didime |
| :------- | :------------------ | :------------- |
| `0x00`   | Nuwo ƒe ʋuʋuɖi (P2PKH) | bytes 20       |
| `0x01`   | Nuwo ƒe ʋuʋuɖi (P2SH)  | bytes 20       |
| `0x02`   | Sapling             | bytes 43       |
| `0x03`   | Orchard             | bytes 43       |

Le esiawo ŋgɔ la, ZIP-316 ɖoa nɔƒe eve bubu da ɖi be woate ŋu azã wo kple nu siwo ava emegbe:

- **`0xC0`–`0xDF` (metadata si menye MUST-understand o):** Ele be ezãlawo naŋe metadata ƒe akpa siwo womekpɔ dzesi wo o le nɔƒe sia me gbɔ.
- **`0xE0` kple `0xE1` (MUST-understand ƒe expiry metadata siwo wotsɔ na dɔ):** ZIP-316 ƒe registry si le dɔ me fifia tsɔa esiawo na gaɖoƒe ƒe dzesi ƒe ŋkekeɖoƒe ƒe didime kple ɣeyiɣi. Ele be ezãlawo nase akpa siawo gɔme, alo woaɖe gaɖoƒe ƒe dzesi la gbɔ.
- **`0xE2`–`0xFC` (MUST-understand ƒe metadata siwo wometsɔ na dɔ o):** Ele be ezãlawo naɖe gaɖoƒe ƒe dzesi la gbɔ ne wokpɔ akpa si womekpɔ dzesi o le nɔƒe sia me.

Le gaɖoƒe ƒe dzesi siwo xɔa ga ƒe tata siwo wonya la, kpɔ eŋu be didime si woɖo ŋɔŋlɔme la sɔ kple emenyawo ƒe didime si woɖo na tata ma. Le metadata ƒe akpawo la, zã woƒe compact-size didime si woɖo ŋɔŋlɔme la atsɔ aɖo emenyawo ƒe didime. Ɖe agbalẽvi siwo womeŋlɔ nuwuwu o alo bytes bubu siwo susɔ le megbe la gbɔ.

**Gaɖoƒe ƒe dzesi si xɔa ga ƒe tiatia ƒe ɖoɖo.** Ne woate ŋu aɖe gaɖoƒe ƒe dzesi aɖe me nyuie la, ele be gakotoku alo fexexe dɔwɔnu [tools] natia gaɖoƒe ƒe dzesi si xɔa ga nyuitɔ le ɖoɖo sia nu: Orchard, emegbe Sapling, eye nuwo ƒe ʋuʋuɖi nye mamlɛtɔ.

---

### ZIP-316 ƒe se siwo ƒoa nu ɖe gaɖoƒe ƒe dzesiwo gbɔ godoo

**Gaɖoƒe ƒe dzesi aɖe ƒe gɔmeɖeɖe dzidzedze mefia be edze o.** Zcash ƒe gakotoku siwo nye dɔwɔmɔ ŋutɔ la ƒoa nu ɖe gaɖoƒe ƒe dzesi siwo da se siawo dzi gbɔ kple sesẽ. Ele be web dɔwɔnuwo hã naɖe wo gbɔ be fexexe ƒe vodadawo magava o:

- **Ɣaɣla gaɖoƒe ƒe dzesi siwo xɔa ga ƒe mame:** Ele **be** gaɖoƒe ƒe dzesi la nakpɔ Sapling alo Orchard gaɖoƒe ƒe dzesi si xɔa ga aɖe le eme. UA si me nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi siwo xɔa ga ko le la medze le ZIP-316 nu o.
- **Typecode siwo wogbugbɔ ŋlɔ:** Gaɖoƒe ƒe dzesi si xɔa ga ƒe tata ɖesiaɖe ate ŋu adze zi ɖeka ko.
- **Typecode siwo mele ɖoɖo me o:** Ele be gaɖoƒe ƒe dzesi siwo xɔa ga nava le typecode ƒe ɖoɖo si le ɖedem ɖe dzi, eye ɖesiaɖe le egɔme bubu ta.
- **Nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi siwo xɔa ga siwo tsi tsitre ɖe wo nɔewo ŋu:** UA ate ŋu akpɔ P2PKH alo P2SH, gake **menye wo ame evea ɖekae o**.
- **Agbalẽvi alo nukɔkɔ akpa siwo me ŋutinya le:** Network ƒe gɔmedzedze siwo mesɔ o, payload siwo womeŋlɔ nuwuwu o, alo didime siwo mesɔ o la, ele be woana woaɖe gaɖoƒe ƒe dzesi la gbɔ enumake.
- **Typecode siwo womekpɔ dzesi o:** Ele be ezãlawo naŋe akpa siwo womekpɔ dzesi o gbɔ, negbe akpa siwo le MUST-understand metadata ƒe nɔƒe (`0xE0`–`0xFC`) me; ele be woaɖe esiawo gbɔ ne womekpɔ dzesi wo o. Le registry si le dɔ me fifia la, wotsɔ `0xE0` kple `0xE1` na nuwuwu ƒe tatawo, ke wometsɔ `0xE2`–`0xFC` na dɔ o. Le esia gbɔ la, ɖe gaɖoƒe ƒe dzesi ɖesiaɖe si meɖo nyuie le se siwo woɖo godoo le etame nu o gbɔ, eye esia me ele be Sapling alo Orchard gaɖoƒe ƒe dzesi si xɔa ga nanɔ eme.

---

### Dɔwɔwɔ nyuitɔ na mɔ̃ ƒe ɖoɖoŋlɔlawo

- **Tsɔ gaɖoƒe ƒe dzesi siwo xɔa ga eye woɖe me la sɔ kpɔ, menye ŋɔŋlɔ siwo womeɖe me o.** Ɖe gaɖoƒe ƒe dzesiwo me gbã hafi nàkpɔ be wosɔ loo alo womesɔ o.
- **Zã library siwo dzi wokpɔa ɖo na nu sia nu si ku ɖe ga ŋu.** Trɔ Rust ƒe crate siwo nye dɔwɔmɔ ŋutɔ (abe `zcash_address` ene) ɖe WebAssembly me, esi nyo wu be nàɖo JavaScript decoder si wò ŋutɔ nèŋlɔ ɖe dɔ me.
- **Lé ŋku ɖe parser siwo woŋlɔ kple asi ŋu.** Ne èŋlɔ ɖeka be nàsrɔ̃ nu la, bu eŋu abe nusrɔ̃dɔ ene, eye nàtsɔ dɔwɔmɔ ŋutɔ ƒe test vector siwo le ete me la akpɔ edzeame hafi nàɖo ŋu ɖe eŋu le nu bubu aɖeke me.

---

### Seɖoɖo kple kpɔɖeŋu dɔwɔmɔ siwo nye dɔwɔmɔ ŋutɔ

- **[ZIP-316: Gaɖoƒe ƒe dzesi ƒuƒoƒowo kple Nukpɔsafuiwo](https://zips.z.cash/zip-0316)**
- **[zcash_address crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Dɔwɔmɔ ŋutɔ ƒe test vector-wo:**
  - [F4Jumble ƒe test vector-wo](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Gaɖoƒe ƒe dzesi ƒuƒoƒo ƒe test vector-wo](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Biabia siwo wobia zi geɖe

<FaqItem q="Do I need a new address after Ironwood?">

Ao. ZODL gblɔ be gaɖoƒe ƒe dzesi siwo le anyi xoxo la matrɔ o.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Menye le tɔtrɔ 0 nu o. Ele be Sapling alo Orchard gaɖoƒe ƒe dzesi si xɔa ga aɖe nanɔ eme, eye UA si me nuwo ƒe ʋuʋuɖi gaɖoƒe ƒe dzesi siwo xɔa ga ko le la medze o.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

ZIP megblɔ esia o. Revision 2 nye nukpɔkpɔ ŋgɔwo ƒe agbalẽ, eya ta naneke metrɔ haɖe o. Dze ZIP kple wò gakotoku ƒe release notes yome.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

Ao. Wotrɔa payload ƒe ɖoɖo kple F4Jumble hafi woɖoa eŋɔŋlɔme, eya ta èhiã ZIP 316 ƒe mɔ blibo la. Zã library si dzi wokpɔa ɖo na nu sia nu si ku ɖe ga ŋu.

</FaqItem>

---

## Nya veviwo ƒe gɔmeɖeɖe

| Nya | Gɔmeɖeɖe |
| :----------------------- | :-------------------------------------------------------------------- |
| **Gaɖoƒe ƒe dzesi ƒuƒoƒo (UA)** | Gaɖoƒe ƒe dzesi ƒe ŋɔŋlɔ ɖeka si ƒoa gaɖoƒe ƒe dzesi siwo xɔa ga ƒe gaƒuƒoƒo geɖe ƒu. |
| **Gaɖoƒe ƒe dzesi si xɔa ga [Receiver]** | Fexexe ƒe taɖoƒe ƒe tata tɔxɛ (nuwo ƒe ʋuʋuɖi, Sapling, alo Orchard). |
| **Bech32m** | Ŋɔŋlɔmeɖoɖo ƒe mɔ si wozãna na UA ƒe ŋɔŋlɔwo. |
| **HRP** | Akpa si amegbetɔ ate ŋu alẽ alo network ƒe gɔmedzedze (`u` alo `utest`). |
| **F4Jumble** | Mɔ si woate ŋu atrɔ eme, si ɣla nuwo ƒe ɖoɖo eye wòkpɔa eŋu be gaɖoƒe ƒe dzesi la meɖi o. |
| **Typecode** | Xexlẽme si le agbalẽvi ɖesiaɖe me eye wòfia gaɖoƒe ƒe dzesi si xɔa ga ƒe tata le payload me. |
| **Tɔtrɔ si womeɖe mɔ na o [Malleability]** | Gaɖoƒe ƒe dzesi ƒe bytes tɔtrɔ si womeɖe mɔ na o, eye womete ŋu kpɔe o. |

Kpɔ hã: [Nukpɔsafuiwo](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Nu si gaɖoɖowo ƒuƒoƒe [block] dzi nukpɔla ate ŋu akpɔ le Zcash](/zcash-tech/what-a-block-explorer-can-see)
