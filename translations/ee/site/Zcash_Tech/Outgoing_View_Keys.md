<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Outgoing_View_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Dzo ƒe Nukpɔsafuiwo (OVKs)

Dzo ƒe nukpɔsafui [outgoing viewing key] (OVK) nye asixɔsɔn 32 ƒe xexlẽdzeside, si wowɔna be woatsɔ aɣla dzo ƒe nyatakakadzesi [ciphertext] le ɣaɣla [shielded] dodo me ko. Ena be ame aɖe nakpɔ didienu [note] ƒe nyagbalẽ si wodɔ ɖa la (xɔla ƒe gaɖoƒe ƒe dzesi [address], asixɔsɔn, kple nya kpui [memo]) ne womate ŋu atsɔ ga la o eye womate ŋu akpɔ didienu siwo geva o.

Xɔla la ɖe didienu si geva la ɣaɣlaŋlɔŋlɔ [encryption] ɖeɖe ɣesiaɣi kple eƒe geva ƒe nukpɔsafui. OVK tiatia medzra nu si xɔla la kpɔ o. Mɔ aɖeke menɔ OVK gbɔtɔ ɖeɖe ƒe nɔnɔme o; asixɔsɔn 32 ko wònye.

## TL;DR

- OVK dzi wɔa dɔ ɖe ame si ate ŋu agbugbɔ akpɔ ɣaɣla fexexe [payment] ƒe dzo nyagbalẽ ko ŋu.
- Gakotokuwo [wallets] tia mɔ etɔ dome: **Dɔla** (gbɔgbɔkpɔ bɔbɔe kple akaunt ƒe UFVK), **Tɔxɛ** (gbɔgbɔkpɔ kple safui si nèna), alo **Discard** (ame aɖeke mate ŋu agbugbɔ akpɔ dzo nyagbalẽ la tso ɖoɖonu [chain] la dzi o).
- Togbɔ be Discard alo tɔxɛ OVK le o hã, UFVK ƒe tɔkpɔla la gakpɔ didienu siwo wozã eye wòate ŋu aku asixɔsɔn ƒe ƒeƒe si do go tso akaunt la me.
- Mɔ si dzi woate ŋu akpɔ edzi be asixɔsɔn aɖe magakpɔ ɖe UFVK aɖe ta o nye be nàwɔ be didienuwo meva tso akaunt ma me kpɔ o (akaunt bubu alo gakotoku bubu).
- Mɔ etɔ la le `zcash_client_backend` me xoxo; egbe la, gakotoku ɖe sia ɖe kloe zãa Dɔla mɔ si nye amedzro la ko.

---

## Mɔ etɔ la

Gakotoku siwo wotu ɖe `zcash_client_backend` dzi la tia `OvkPolicy` ne wowɔa gaɖoɖo [transaction]:

| Mɔ | Dzo nyatakakadzesiwo | Ame si ate ŋu agbugbɔ akpɔ dzo nyagbalẽ la emegbe |
|--------|----------------------|----------------------------------------------|
| **Dɔla** (amedzro) | Woɣla eƒe kple akaunt ƒe OVK bɔbɔe | Akaunt si dɔ la ƒe Unified Full Viewing Key |
| **Tɔxɛ** | Woɣla eƒe kple safuiwo siwo nèna | Ame si wɔ safuiwo siwo nèna la ƒe tɔkpɔla |
| **Discard** | OVK aɖeke womizã o (`ovk = ⊥`) | Ame aɖeke o (dɔla la gɔ̃ hã o) |

Mɔtɔ wɔwɔ ƒe dɔwɔnu aɖe wɔa `Custom` mɔ tso asixɔsɔn 32 ƒe xexlẽdzeside ɖeka me, ale be gota OVK kple eme OVK la woanye safui ɖeka.

![Outgoing Viewing Key policy comparison](/content-images/ovk-policies.webp)

Kpɔ [OvkPolicy nuxlɔ̃ame](https://zcash.github.io/librustzcash/rustdoc/latest/zcash_client_backend/wallet/enum.OvkPolicy.html) kple [ZIP 310](https://zips.z.cash/zip-0310).

## Nu si mɔ ɖe sia ɖe wònye na

**Dɔla** nye gakotoku ƒe nɔnɔme bɔbɔe. Ne wonuku [mining] gaɖoɖo la vɔ la, ame sia ame si wɔ akaunt la ƒe UFVK ate ŋu aɖe dzo nyatakakadzesiwo ƒe ɣaɣlaŋlɔŋlɔ, eye wòakpɔ xɔla ƒe gaɖoƒe ƒe dzesiwo, asixɔsɔnwo, kple nya kpuiwo.

**Tɔxɛ** na wò be nàtsɔ dzo fexexewo ƒe ɣaɣlaŋlɔŋlɔ ɖeɖe ƒe ŋusẽ na ame etɔ (xexleme kpɔla, fexexe ƒe dɔwɔla, receipt ƒe ɖoɖo, alo mɔdzi bubu) ne mètsɔ nukpɔsafui blibo la na wo o. Àte ŋu hã azã safui si wozã kpɔ ɖeka, si nàgbe ɖa le gaɖoɖo la megbe, alo nàzã safui vovovowo na amewo vovovo siwo kple wòle dɔwɔm, ale be safui ɖeka magakpɔ dzo fexexe siawo katã o.

**Discard** fia be gakotoku si dɔ la mate ŋu agbugbɔ akpɔ dzo nyagbalẽ la tso ɖoɖonu la dzi o. Esia wɔnɛ be nàdi be nàɖe nu si ate ŋu woakpɔ ɖe eŋu ne UFVK la geɖe eƒe ɣaɣla me emegbe, alo ne mèdi be ɖoɖonu dzi nuŋlɔɖi aɖe nanɔ si akaunt la ƒe OVK ate ŋu aʋu o.

## Nu si UFVK tɔkpɔla kpɔ hã

Togbɔ be Discard alo tɔxɛ OVK wozã hã, akaunt la ƒe UFVK ƒe tɔkpɔla la gakpɔa nu siawo:

- Wòate ŋu akpɔ didienu siwo akaunt la zã (to gaɣaɣla ɖeɖe dzesiwo [nullifiers] dzi).
- Wònya asixɔsɔn siwo le didienu siawo me.
- Wòate ŋu agbugbɔ akpɔ tɔtrɔ didienuwo (woɣlana wo ɖe eme ƒe geva nukpɔsafui, menye ɖe OVK dzi o).
- Eya ta wòate ŋu aku asixɔsɔn ƒe ƒeƒe si do go tso akaunt la me.

Nu si menɔ kpekpeɖeŋu me o nye xɔla ƒe gaɖoƒe ƒe dzesi ɖe sia ɖe, asixɔsɔn la ƒe mamae, kple nya kpuiwo. `WalletWrite` nuxlɔ̃ame la deŋugbe be nyatakaka tso gaɖoɖowo si wowɔ le Discard (alo tɔxɛ OVK si wowɔ haphaza) te la megbe mate ŋu agbugbɔ akpɔ tso ɖoɖonu ƒe nyatakaka me o ne woɖe duƒe me nuŋlɔɖi la.

## Asixɔsɔnwo ɖeɖe tso UFVK aɖe gbɔ

`OvkPolicy` wɔa dɔ ɖe dzo nyagbalẽ ƒe gbugbɔkpɔ ko ŋu. Menɔa zãɖeɖe alo asixɔsɔn ƒe ƒeƒe tso akaunt la ŋutɔ ƒe UFVK gbɔ o.

Mɔ si dzi woate ŋu akpɔ edzi be asixɔsɔn aɖe magakpɔ ɖe UFVK aɖe ta o nye be nàwɔ be didienu siwo tsɔ asixɔsɔn ma la meva tso akaunt si UFVK ma dzi wɔa dɔ la me kpɔ o:

1. **ZIP-32 akaunt vovovo** (nuku ɖeka) — Wɔ akaunt ƒe xexlẽme yeye, tsɔ ga yi ɖe eme, eye mègaɖe akaunt ma ƒe UFVK ɖe gbeɖe o. Akaunt gɔmedzedze la ƒe UFVK kpɔa be wonana ga yi akaunt yeye la me ko.
2. **Gakotoku vovovo bliboaɖe** (nuku vovovo) — Tsɔ ga na gakotoku yeye, zã ga tso eme, eye nàgbe nuku la alo UFVK la ɖa. Gakotoku gɔmedzedze la ŋlɔa gaɖoɖo si tsɔ ga na la ko.
3. **Gakotoku siwo wozã ɖeka** — Eya kee abe esi le afisia ene, gake bu gakotoku si nàzã na zãɖeɖe la be wòle be woagbe ɖa.

UFVK ɖe sia ɖe le akaunt ɖeka ƒe ta. Didienu siwo menɔ akaunt ma me kpɔ o medzea eƒe balance alo ga siwo do go ƒe ƒoƒo me o.

## Ale si gakotokuwo zãa mɔwo egbe

Gakotoku siwo le dɔ wɔm egbe katã kloe zãa **Dɔla** mɔ si nye amedzro la ko, eyata dzo ƒe ŋutinya blibo ate ŋu agbugbɔ akpɔ tso UFVK la me. Mɔ bubu eve la le library la me, gake woɖea wo ɖe go le zãla ƒe nɔnɔme siwo me medzudzɔ o.

Ŋutinya siwo ate ŋu ava emegbe dome nye:

- Kpɔɖeŋu aɖe le gaɖoɖo ɖe sia ɖe ta si na zãla la be wòatia Tɔxɛ alo Discard na fexexe ɖeka.
- Discard ƒe nɔnɔme si manɔ gbeɖe (nuku ƒe gbugbɔtrɔ akpɔ asixɔsɔn ƒe ƒeƒe siwo do go ko).
- Tɔxɛ OVKwo na fexexe ɖe sia ɖe ƒe nyatakaka tɔxɛ ɣaɣla [selective disclosure] (esi le bɔbɔe wu [ZIP 311](https://zips.z.cash/zip-0311) fexexe ƒe nyatakaka ɖeɖe).
- Akaunt alo gakotoku vovovowo ƒe zãzã yi edzi na mama bɔbɔe wu.

## Nuɖoɖowo

- [ZIP 310: Dɛdzidzi ƒe nɔnɔmewo na Sapling Nukpɔsafuiwo](https://zips.z.cash/zip-0310)
- [ZIP 316: Gaɖoƒe ƒe dzesiwo siwo wokplɔ ƒu kple Nukpɔsafuiwo siwo wokplɔ ƒu](https://zips.z.cash/zip-0316)
- [ZIP 315: Nɔnɔme nyuitɔwo na Gakotoku ƒe Dɔwɔwɔwo](https://zips.z.cash/zip-0315)
- [OvkPolicy le zcash_client_backend me](https://zcash.github.io/librustzcash/rustdoc/latest/zcash_client_backend/wallet/enum.OvkPolicy.html)
- [librustzcash](https://github.com/zcash/librustzcash)
- [zingolib](https://github.com/zingolabs/zingolib)

## Axɔ ƒe axa siwo

- [Nukpɔsafuiwo](/zcash-tech/viewing-keys)
- [Fexexe ƒe Nyatakaka ɖeɖewo](/zcash-tech/payment-disclosures)
- [Gaɖoƒe ƒe dzesiwo siwo wokplɔ ƒu](/zcash-tech/unified-addresses)
- [Nu si Gaɖoɖowo ƒe Dɔkpɔla Ate Ŋu Akpɔ](/zcash-tech/what-a-block-explorer-can-see)
