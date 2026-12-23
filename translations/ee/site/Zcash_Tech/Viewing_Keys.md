<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nukpɔsafuiwo

Gaɖoƒe ƒe dzesi ɣaɣla siwo le wò nawɔ gaɖoɖo, eye wòna nufiafiwo le Zcash gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi le sue wu ale si wòate ŋu. Aleke nusiawo va zɔ, ne ele be nàfia nu si nèxɔ alo nu si nèɖo la afia ame aɖe? Nukpɔsafui na ame ŋutɔnu ŋuɖoɖo, gake menana be wòazã ga o. Nukpɔsafuiwo li xoxo na Sprout; Sapling tsɔ dɔwɔwɔ yeyewo kpe eŋu, abe didienu si woxɔ la ƒe zãzã kpɔkpɔ ene. [ZIP 310](https://zips.z.cash/zip-0310) nye nyatakakadzraɖoɖo si ɖe Sapling nukpɔsafuiwo ƒe dedienɔnɔwo gɔme, menye dɔwɔwɔdzraɖoɖo si wɔ nukpɔsafuiwo va su o.

Nukpɔsafui nye dɔwɔnu si wɔa be nàɖe nyatakaka tɔxɛ ɣaɣla: àtia ame si akpɔ nu ka, eye mèna ame aɖeke gazazã ƒe ŋusẽ o.

## TL;DR

- Nukpɔsafui na ame **ŋuɖoɖo ko** be wòakpɔ ɣaɣla akawnt. Eŋu tɔ la ate ŋu akpɔ dɔwɔwɔwo, gake mate ŋu azã ga akpɔ o.
- Safui blibo (UFVK) fia gaɖoɖowo siwo woxɔ kple siwo woɖo. Nukpɔsafui si nye xɔxɔ (UIVK) fia xɔxɔwo ko.
- Ne nètsɔ safui de ame si, màte ŋu axɔe ake o. Ɖo safui si ƒe tɔxɛ sɔ kple biabia la ko.
- Àte ŋu aɖe safuiwo ɖa eye nàɖe wo ɖe eme kple [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 alo yeye wu), eye nàwɔ akawnt si ŋu wòakpɔ nu ko le gakotokuwo me abe Zkool ene. Kpɔ [Wallets](/using-zcash/wallets) be nàkpɔ gakotoku siwo kpɔa nu fifia.

---

## Nukpɔsafui nu ka ta wòazã?

Electric Coin Company ƒe ŋɔŋlɔ ŋutɔ nu sia ɖe teƒe siwo doa eme zi geɖe la kple nu siwo doa eme egbe hã:

- **Gatrɔƒe si le depositwo kpɔm.** Gatrɔƒe la ɖea nukpɔsafui si nye xɔxɔ ɖe dɛdzia ƒe ɣaɣla dzesi ŋɔŋlɔ dzi, ale be wòanya ne asi dzraɖoɖo ƒe akawntwo ɖo ga ɖe ɣaɣla gaɖoƒe, eye gazazãsafui la nɔ asikplɔwo siwo me wòate ŋu akpɔ internet nu o.
- **Dzramɔtɔ si ɖea eƒe asixɔxɔ fia.** Dzramɔtɔ la naa dɔdzikpɔla ɣaɣla nukpɔsafui blibo le gaɖoƒe ɣaɣla siwo katã ta. Dɔdzikpɔla la ate ŋu akpɔ asixɔxɔwo eye wòakpɔ nu siwo va dzɔ xoxo le gaɖoƒe siawo gbɔ kple wo, eye mate ŋu awɔ nu bubu aɖeke o.
- **Dɔdzikpɔwɔwɔ ɖe asi ƒe amewo ŋu.** Ne gatrɔƒe aɖe di be yeadzro eƒe asi tɔ ƒe ɣaɣla ŋutinya me abe dɔdzikpɔwɔwɔ dzi bubu ene la, ate ŋu abia nukpɔsafui, eye menye ga la o.

## Nu si nukpɔsafui ɖea fia kple nu si mele eƒe fia me o

Safui ƒomevi geɖe li, eye wo dome tɔtrɔ la ɖoa nu si nèɖe fia kple asi.

| Safui | Ɖoɖoɣa | Nu si wòna ŋuɖoɖo |
|---|---|---|
| Ɖoɖo blibo ƒe nukpɔsafui (UFVK) | `uview…` | Eɖea gaɖoɖo xɔxɔ **kple** ɖoɖo siawo fia le akawnt la me ƒe gaƒuƒoƒo katã me |
| Ɖoɖo xɔxɔ ƒe nukpɔsafui (UIVK) | `uivk…` | Eɖea gaɖoɖo xɔxɔwo ko fia le akawnt la me ƒe gaƒuƒoƒo katã me |
| Sapling ƒe nukpɔsafui blibo si wòtɔtrɔ | `zxviews…` | Eɖea Sapling dɔwɔwɔ xɔxɔ kple ɖoɖo siawo fia le safui la ƒe gaɖoƒewo ta |

Nukpɔsafui siawo dometɔ aɖeke mate ŋu azã ga o. Wokatã nye nu siwo megbɔna le nu si hiã la me: ne nètsɔ safui na ame la, màte ŋu axɔe ake o, ke boŋ àte ŋu alé ga la ɖe akawnt si me safuiwo le, si ame bubu la mele asime o.

Nu aɖe si te ŋu adze ame ŋu le nyatakaka ɖeɖefia me la, ele be nànya hafi nàtsɔ nu aɖe na ame.

**Xɔxɔ menye teƒe sue o.** Ɖoɖo xɔxɔ ƒe nukpɔsafui ɖo akawnt blibo la ŋu, menye gaɖoƒe ɖeka si wòbiam la ŋu o. Ne èɖe UIVK na Sapling gaɖoƒe ɖeka hã la, ekema nukpɔsafui la ana ame ŋuɖoɖo be wòakpɔ xɔxɔwo le akawnt la me ƒe gaƒuƒoƒo katã me, eye eɖea nu geɖe wu gaɖoƒe si wòle ŋu la ɖe fia. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) gblɔ nu sia kɔtɛe.

## Nukpɔsafuiwo le Ironwood megbe

NU6.3 kplɔ Ironwood ɣaɣla gaƒuƒoƒo vɛ, eye wòwɔ Orchard gaƒuƒoƒo la si zã ga ko, ale be ga la tsoa ɖeka me yina bubu me le ɣeyiɣi me. Kpɔ [Ironwood](/zcash-tech/ironwood) kple [The turnstile](/zcash-tech/the-turnstile) be nàkpɔ ɖoɖo yeye la ŋutɔ.

**Nukpɔsafui si wòɖo na ame hafi Ironwood la akpɔ dɔ le emegbe hã le ɣeyiɣi la megbe.** ZIP 326 ɖo nu si be nukpɔla, kple nukpɔsafui xɔxɔ si kplɔe la, ɖo Orchard *ɖoɖo* la ŋu, eye menye gaƒuƒoƒo aɖe ŋu o: nukpɔsafui xɔxɔ maɖe didienu ŋɔŋlɔ ƒe agbɔgblɔwɔwɔ kple Orchard-gaƒuƒoƒo kple Ironwood-gaƒuƒoƒo la me. Zallet wɔe ale, eye wòɖe ŋu be Ironwood didienuwo le Orchard-ŋutinu me, eye woƒe agbɔgblɔwɔwɔ zã akawnt la ƒe Orchard nukpɔsafuiwo le Ironwood didienu-ɣaɣlaŋlɔŋlɔ ƒe domain la me.

Nukunu etɔ̃ siwo le safui la tɔ alo si ɖea safui la na:

1. **Asixɔxɔwo trɔa teƒe le gaƒuƒoƒowo dome, eye nukpɔla la kpɔe.** [ZIP 318](https://zips.z.cash/zip-0318) ɖe migrate ƒe ɖoɖo la me abe gaɖoɖo suewo ƒe dzesi siwo wòɖo ɖe ɖeka dzi, eye wòwɔ wo ɖe Orchard-to-Ironwood gaɖoɖowo me, siwo wòdɔ ɖe ŋgɔ le ɣeyiɣi si me womanya o me. Gaɖoɖo ɖesiaɖe zã Orchard didienu ɖeka, eye wòwɔ Ironwood ɖeka si le canonical denomination me. Dɔdzikpɔla si le nukpɔsafui zãm la kpɔa asixɔxɔwo ƒe tɔtrɔ tso gaƒuƒoƒo ɖeka me yina bubu me ɖe akpa suewo me le ɣeyiɣi me, eye menye tɔtrɔ ɖeka ko o. Gakotoku ate ŋu awɔ eƒe migrate ƒe dzɔdzɔme ƒe ŋɔŋlɔ tso ɖoɖonu ƒe nyatakaka me, eye wòazã eƒe nukpɔsafuiwo.
2. **Migrate ƒe akpa ɖesiaɖe ɖea asixɔxɔ si wòtsɔna fia.** Esia le eŋu me be wòado gaɖoɖo ɖe gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe la, eye esia na migrate la te ŋu ade dɔdzikpɔwɔwɔ. Ne èma asixɔxɔ la ɖe canonical denominationwo me la, gaɖoɖo ɖeka mate ŋu aɖe Orchard-gaƒuƒoƒo ƒe asixɔxɔ blibo la fia o.
3. **Akawnt siwo wòwɔ le Ironwood megbe ate ŋu aɖe safuiwo le mɔ bubu me.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) kpe `use_qsk` dzesi si trɔ mɔ si dzi woɖea safui xɔxɔ, ɖoɖo, kple diversifier safuiwo. Eya ta `use_qsk = true` safuiwo nye safui bubu ŋutɔ. Dzesi la mele ɖoɖo si wɔa be didienu ate ŋu axɔ quantum recoverability ŋu o: Ironwood-gaƒuƒoƒo ƒe didienuwo katã le edzi, eye Orchard-gaƒuƒoƒo ƒe didienuwo mele edzi o. Gakotoku si le eƒe seed me ŋutɔ la menya asixɔxɔ la o, eye ele be wòadzro akpa eveawo. ZIP 326 bia be dzesi la nanye ɖeka le akawnt la blibo me, eye wòlea be woawɔ `use_qsk = true` safuiwo hafi NU6.3 dze dɔ wɔm le Mainnet. Eya ta safui si wòɖe ɖa tso akawnt si nɔ xoxo hafi Ironwood la nye `use_qsk = false` safui, eye ekpɔa dɔ nyuie na akawnt ma. Mègabu be safui si wòɖe ɖa tso akawnt ɖeka me le akawnt bubu ŋuti nyatakaka ɖem.

## Nukpɔsafuiwo kple asikplɔwo dzra mɔ

Ŋutifafa ŋuti ŋlɔŋlɔ ɖo teƒe sia tɔtrɔ ma dzi. Asikplɔwo dzra mɔ ɖea nukpɔsafui (UFVK, alo Orchard FVK le Ledger) ɖa na app si kplɔe, eye app la zãe be wòakpɔ akawnt la eye wòakplɔ gaɖoɖowo ɖo. Gazazãsafui la nɔ asikplɔ la me. App si kplɔe la ate ŋu akpɔ wò ɣaɣla dɔwɔwɔwo katã, eya ta bu eƒe dɔ abe ame bubu si le safui la asime ene. Kpɔ [Shielded Cold Signing](/zcash-tech/shielded-cold-signing).

## Nukpɔsafui ɖeɖe ɖa

### Zallet

[Zallet](https://github.com/zcash/zallet) nye gakotoku si zã ɣaɣla dzesi ŋɔŋlɔ blibo, eye wòɖe gakotoku si nɔ zcashd me la teƒe. Nukpɔsafui ɖeɖe ɖa kple ɖeɖe ɖe eme va le **v0.1.0-beta.2 (28 July 2026)** me, eya ta kpɔ wò version gbãtɔ; version tsitsiwo mele dɔwɔnu siawo si o. Nyatakaka ɖesiaɖe si le mɔ si wɔa dɔa ƒe ŋkɔ megbe la ele be wòanye JSON si wɔ dɔ, eya ta string valuewo ɖea woƒe double quote siwo nye wo tɔ la me. [Zallet Quick Reference Guide](/using-zcash/zallet-quick-reference-guide) ɖe command siwo le nu vovovo wɔwɔ me la gɔme.

Kpɔ nu siwo gakotoku la le:

```bash
zallet rpc listaddresses
```

Ɖe akawnt la ƒe unified nukpɔsafui blibo ɖa, eye nàtsɔ unified gaɖoƒe:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Ɖe akawnt la ƒe unified nukpɔsafui xɔxɔ ko hã ɖa, eye nàzã `ivk` dzesi si wòate ŋu azã:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Ne ètsɔ Sapling gaɖoƒe la, ekema wòxɔa akawnt la ƒe Sapling nukpɔsafui blibo si wòtɔtrɔ (`zxviews…`), si le zcashd ƒe nuwɔwɔ xoxo la nu. Nu eve siwo wòɖe kɔe: womexɔa Sprout gaɖoƒewo o, eye wòmate ŋu aɖe akawnt si woɖe ɖe eme abe akawnt si kpɔa nu ko ene la ƒe Sapling nukpɔsafui blibo si wòtɔtrɔ ɖa o, elabena gakotoku la mate ŋu agbugbɔ awɔe o. `ivk` nuwɔwɔ la wɔa dɔ na akawnt siwo woɖe ɖe eme abe akawnt si kpɔa nu ko ene.

### Gakotoku siwo ɖea nukpɔsafuiwo ɖa tso woƒe interface ŋutɔ

[Wallets](/using-zcash/wallets) nyatakakadzraɖoɖe la le nukpɔsafui ƒe kpekpeɖeŋu kple Ironwood readiness le gakotoku ɖesiaɖe ŋu. Esia ŋlɔŋlɔ le ŋgɔgbe la, gakotoku siwo ŋlɔ nukpɔsafui ƒe kpekpeɖeŋu kple **Ironwood: Ready** la me ZODL, Zingo!, Zkool, Cake, Zallet, zecd kple Nozy. Kpɔ nyatakakadzraɖoɖe ma wu esia hafi nàxɔ gakotoku ɖeka dzi, elabena readiness la trɔna.

## Nukpɔsafui ɖeɖe ɖe eme abe akawnt si kpɔa nu ko ene

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) nye mɔ si le afã geɖe wu le afi sia, elabena exɔa unified safuiwo kple safui xoxoawo hã. Eƒe README ɖe akawnt siwo kpɔa nu ko la gɔme, siwo wòwɔ tso **unified nukpɔsafui** alo **Sapling nukpɔsafui si wòtɔtrɔ** me, eye wòtsɔ kpe ɣaɣla nukpɔsafui xoxo si wòtɔtrɔ si wòɖe ɖa tso zcashd. Ɖo akawnt yeye, tia mɔ si kpɔa nu ko, eye nàɖe `uview…` alo `zxviews…` safui ɖe eme; ekema akawnt la asynk, eye wòɖe asixɔxɔ kple ŋutinya fia, ke meɖo gazazã ŋusẽ o.

Ironwood ɖoɖo ƒe kpekpeɖeŋu kple Orchard-to-Ironwood migrate va le Zkool 6.24.0 (20 July 2026) me, eye 6.26.1 (2 August 2026) ɖɔ Ironwood gaɖoɖo le mempool me dzodzro ƒe nu vɔ̃. Esi NU7 dze dɔ wɔm le Mainnet (gaɖoɖowo ƒuƒoƒe 3,543,405) ta la, zã [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) alo siwo yeye wu: eyae nye Zkool version gbãtɔ si woɖo ɖe NU7 Mainnet dɔwɔɣeyiɣi ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)) me.

6.35.0 xɔa **unified nukpɔsafui xɔxɔwo** hã. Ɖe `uivk…` safui ɖe teƒe si wòate ŋu aɖe safui aɖe ɖo, eye Zkool awɔ akawnt si xɔxɔwo ko wòkplɔ: eɖea nu si wòxɔ la fia, kple nya kpuiwo hã, eye meɖea nu si wòɖo la fia o ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Nukpɔsafui xɔxɔ mate ŋu akpɔ gazazãwo o, eya ta akawnt la ƒe asixɔxɔ nye nu si katã woxɔ, menye nu si susɔ la o, eye akawnt la mate ŋu azã ga o. Zkool ate ŋu aɖe akawnt la ƒe UIVK hã ɖa ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Nyatakaka eve lia nye rescan ɖoɖo: `"whenkeyisnew"` (si wòle eme), `"yes"` alo `"no"`. Nyatakaka etɔ̃lia nye gaɖoɖowo ƒuƒoƒe ƒe tɔxɛ si dzi nàgbugbɔ ato. Zallet ɖea safui la ɖe eme abe akawnt si kpɔa nu ko ene, eye wòkpɔa gaɖoɖo xɔxɔ kple ɖoɖo siwo le gaɖoƒewo ta, gake meɖo gazazã ŋusẽ o.

**Zallet ɖea Sapling nukpɔsafui blibo si woŋlɔ ɖe afã ko ɖe eme.** Mexɔa `uview…` unified nukpɔsafui blibo o, togbɔ be wòate ŋu aɖe ɖeka ɖa hã. Ne èdi be nàna ame ŋuɖoɖo be wòakpɔ unified akawnt blibo la, ɖe UFVK ɖa tso Zallet eye nàɖe eme ɖe gakotoku si xɔa unified safuiwo me, abe Zkool ene.

Ne èdi be nàtrɔ safui si wòɖe ɖe eme la zu gaɖoɖo ŋutinya ƒe faɛl blibo, si me txid, adzɔ kple nya kpuiwo le la, kpɔ [Exporting Transaction History from a Viewing Key](/guides/viewing-key-transaction-export).

## Nu siwo trɔ, kple nu siwo megbɔ be nàdi o

Ne èzã akpa tsitsi aɖe le nyatakaka sia alo eƒe gbeŋɔŋlɔ me la, mɔ etɔ̃ mele dɔ wɔm azɔ o.

- **`zcash-cli z_exportviewingkey` kple `z_importviewingkey`.** zcashd dze eƒe dɔwɔwɔ ƒe nuwu ƒe nuɖoɖo le 18 July 2026, eye mewɔa dɔ azɔ o. Zallet ƒe mɔ siwo ŋkɔ sɔ la va ɖe ete; kpɔ [migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Ywallet ƒe mɔfiafia.** Ywallet mekpɔa updatewo azɔ o, eye Zkool si xɔa safui ƒomevi mawo katã va ɖe eƒe teƒe. Wallets ƒe nyatakakadzraɖoɖe la ɖea Ywallet **Ironwood: Not Ready** fia, eya ta kplɔ amewo yi Zkool.
- **zcashblockexplorer.com/vk.** Dɔwɔnu la ɖoa HTTP 503 kple certificate si meɖo dɔ o, eye wòɖe eŋu kpɔ le mɔ bubu me o. Ne èɖe nukpɔsafui ɖe website me la, nètsɔ wò gaɖoɖo ƒe ŋutinya blibo na ame si kpɔa website la, eye esia nye mɔ si nye dɔwɔwɔ etɔ̃ la dometɔ si meɖo dedie wu le nyatakaka xoxo la me. Ɖe safui la ɖe gakotoku si wò ŋutɔ kpɔa la me.

## Nɔnɔme / Kpɔɖeŋu

### Dɔdzikpɔla ƒe fesre

Bu ɣaɣla akawnt la abe ga dzraƒe le bank me ene:

- **Gazazãsafui** nye xɔ ƒe safui. Ame si le asime ate ŋu aʋu boxwo eye wòatsɔ nu siwo le eme la ɖa.
- **Nukpɔsafui** nye dɔdzikpɔla ƒe fesre si le xɔ ma me. Dɔdzikpɔla la ate ŋu akpɔ box ɖesiaɖe si wòna eme alo si wòɖea eme, axlẽ ŋɔŋlɔ si woŋlɔ ɖe wo ŋu, eye wòatsɔ nyatakaka ade ledger me — ke fesre la mele afɔɖeɖe ŋu o. Ame si le kpɔm la mate ŋu atrɔ nu aɖeke si le xɔ la me o.

### Nu si fesre la mate ŋu aɖe fia o

Fesre la kpɔa xɔ la, menye xɔ la ƒe goƒe la o. Eɖea akawnt si wòle kpɔm la ƒe ɣaɣla dɔwɔwɔwo fia; mewɔa be nukpɔla la nye amesi kpɔa gaɖoɖowo ƒe ɖoɖonu blibo la dzi o, eye meɖea mɔ na nukpɔla la be wòasɔ akawnt la ƒe dɔwɔwɔwo kple ame bubuwo ƒe ŋutinya si menye ɣaɣla o. Eye esi wotsɔ fesre la ɖo akawnt ƒe level ta la, ne èna ame aɖe nukpɔɖeŋu sue be wòakpɔ deposit box ɖeka (gaɖoƒe ɖeka) hã la, nènaa ame ma ŋuɖoɖo be wòakpɔ xɔ la ƒe xɔxɔwo katã — esiae nye ta si nukpɔsafui si ƒe tɔxɛ sɔ la hiã.

## Nuwo me kɔ

### Nukpɔsafui ƒe agbɔgblɔwɔwɔ: aleke nukpɔwɔwɔ le

Gaɖoɖo ɣaɣla sia ɣaɣlaŋlɔŋlɔ eƒe didienu nyatakaka ɖeɖeɖeawo na nuŋlɔla si wòɖo ta na. Gakotoku si le nukpɔsafui la wɔ **ɖaseɖigbalɛ ƒe ɣeɣe**: gaɖoɖo sia gaɖoɖo si wòkpɔ ɖoɖonu dzi la, etea be yeɣe didienu ƒe ciphertextawo kple safui la. Ne edze la, eɖe didienu la ƒe asixɔxɔ, nuŋlɔla ƒe diversifier kple nya kpui la fia. Ne medze o la, ehiã ga abe ne edze ene, elabena dɔwɔwɔ sesẽtɔ, safui ƒe ƒoƒo, doa ŋgɔ na esia be gakotoku la anya ne didienu la nye eya tɔ, eye ta esia meŋlɔɖoɖo ƒe vevie nɔa tsɔtsɔ kple safui ɖesiaɖe si gakotoku la le ŋku ɖem (kpɔ [ɖeɖeɖe siwo woɣaɣla la ƒe ŋuɖoɖo](Detecting_Shielded_Payments.md)). Esia ta nukpɔsafui si woxɔna la dze edzi be wòazu dɔwɔna le Orchard kple Ironwood gaƒuƒoƒoawo me — [ZIP 326](https://zips.z.cash/zip-0326) ɖo receiver ɖe Orchard *ɖoɖo* ko ŋu, eya ta Ironwood didienu ƒe ciphertextawo zɔna le Orchard-ŋutinya me, eye woxɔa account la ƒe Orchard nukpɔsafuiwo tsɔ ɖe didienu-ɣaɣlaŋlɔŋlɔ ƒe domen la me le Ironwood.

### Blibo kple xɔxɔ: nu ka dzie safui ƒe ɖoɖo ɖoa

**Nukpɔsafui blibo** ate ŋu aɖe ɖoɖo-kpɔwɔwɔ ƒe ŋusẽ ɖa, si na dɔdzikpɔla ate ŋu agbugbɔ aɖo *depositor* ƒe akpa le transfer me, ne wògbugbɔ ɣaɣla gaɖoɖo la. **Nukpɔsafui xɔxɔ** ɖo teƒe aɖe ŋu: ekpɔa eye wòɣaɣla xɔxɔ didienuwo, gake mate ŋu agbugbɔ adzro ɖoɖo si kplɔ ame si ɖo ga la ŋu o. Safui eve siawo dome tɔtrɔ nye mɔ ɖeka ko: wòɖea nukpɔsafui xɔxɔ tso safui blibo me, ke megbugbɔ wòɖea safui blibo tso xɔxɔ me o. Esiae wɔa be "xɔxɔ ko" nye safui ƒe ŋusẽ ɖeɖe nu, menye nyaɖeɖe ko o. `use_qsk` dzesi si tso [ZIP 2005](https://zips.z.cash/zip-2005) trɔa safui ɖeɖe ɖa kɔtɛe, eya ta `use_qsk = true` safuiwo nye safui ƒomevi bubu, menye safui xoxo la ƒe nɔnɔme bubu ko o.

## Nu siwo kplɔna

- **Na gatrɔƒewo kple fexexe ƒe dɔwɔla:** Ɖe akawnt la ƒe nukpɔsafui xɔxɔ (alo UFVK ne wòle be wòakpɔ nuwo katã) ɖe ɣaɣla dzesi ŋɔŋlɔ si kpɔa gaɖoɖowo dzi, eye nàkpɔ asi tɔwo ƒe depositwo le mɔ si dzi dɔdzikpɔwɔwɔ wɔa la dzi. Wɔe abe nu si nàwɔ kple gaɖoƒe si meɣaɣla o ene — ke asi tɔ la ƒe gazazãsafui megbea ɣaɣla dzraƒe o.
- **Na dɔdzikpɔlawo kple asixɔxɔ ƒe ɖaseɖigbalɛ:** nukpɔsafui blibo trɔa "mì xɔ mí dzi" zu "miadzro esia" — akawnt siwo wòkpɔm la ƒe asixɔxɔ kple gaɖoɖo ƒe ŋutinya blibo, ke mewɔa be wòakpɔ wo o. Zã kple [Payment disclosures](/zcash-tech/payment-disclosures) be nàɖe fexexe ɖeka ŋuti ɖase tɔxɛ fia.
- **Na dɔdzikpɔwɔwɔ:** Na asi ɖe akawnt si le dɔa ŋu la ƒe safui, menye wò gakotoku blibo la ƒe safui o. Ne kadodo la wu la, trɔ akawnt la.
- **Na dɔwɔnu tiatia:** Zallet ɖea UFVKwo ɖa, eye wòɖea Sapling nukpɔsafui blibo si wòtɔtrɔwo ɖe eme; Zkool xɔa unified safuiwo kple safui xoxoawo abe akawnt siwo kpɔa nu ko ene. Kpɔ [Wallets](/using-zcash/wallets) ƒe nyatakakadzraɖoɖe be nàkpɔ Ironwood readiness ƒe table si le dɔ me fifia hafi nàtia gakotoku.
- **Nyatakaka ɖeɖefia ƒe asixɔxɔ mele nuwu o:** Safui la tɔ ɖesiaɖe kpe ɣaɣla credit line si nàte ŋu aɖo o. Ɖo safuiwo na kadodo ɖesiaɖe, ɖo wo ɖe akawnt ɖeka ŋu, eye ŋlɔ ame si le safui ka si.

## Nudzɔdzɔ siwo doa eme

| Nudzɔdzɔ si amewo xɔna | Nu si le eme ŋutɔ |
| --- | --- |
| "Ne nukpɔsafui ɖe le eme la, ate ŋu azã ga la." | Mate ŋu o. Nukpɔsafuiwo mele gazazã ŋusẽ si o; nu vɔ̃ si le safui la ƒe ɖeɖe ɖa me nyo wu nye ŋutinya ɖeɖefia. |
| "Màte ŋu axɔ nukpɔsafui la ake emegbe." | Màte ŋu o. Safui si wòtsɔ na ame la akpɔ dɔ va se ɖe esime ga la yi akawnt si me ame bubu la ƒe safuiwo mele o. |
| "Ne mèɖe UIVK ɖa na gaɖoƒe ɖeka ko la, eɖea gaɖoƒe ma ko fia." | Nukpɔsafuiwo le akawnt la ŋu. UIVK ɖea xɔxɔ dɔwɔwɔwo fia le akawnt la me ƒe gaƒuƒoƒo katã me. |
| "`zcash-cli z_exportviewingkey` le dɔ wɔm." | Ao. zcashd dze eƒe dɔwɔwɔ ƒe nuwu ƒe nuɖoɖo le 18 July 2026; zã Zallet ƒe `z_exportviewingkey` / `z_importviewingkey`. |
| "Nukpɔsafui ɖe website ƒe dɔwɔnu me nyo, elabena ame akpɔ nu ko." | Ame kpɔ nu ko hã fia be nètsɔ akawnt ma ƒe gaɖoɖo ŋutinya blibo la na website la ƒe dɔwɔla. Ɖe safui la ɖe gakotoku si wò ŋutɔ kpɔa la me. |
| "Zallet ate ŋu aɖe nukpɔsafui ɖesiaɖe si Zallet ate ŋu aɖe ɖa." | Ao. Zallet ɖea Sapling nukpɔsafui blibo si wòtɔtrɔwo ko ɖe eme; unified `uview…` safuiwo ele be woaɖe wo ɖe gakotoku siwo xɔa unified safuiwo me, abe Zkool ene. |

## Nyatakaka siwo sɔ kple esia

- [Payment Disclosures](/zcash-tech/payment-disclosures) — ɖase nu tɔxɛ siwo wòtia le fexexe ɖeka ŋu, gake meɖo akawnt ŋuɖoɖo le edzi o
- [Unified Addresses](/zcash-tech/unified-addresses) — gaɖoƒe ƒe akpa si me nukpɔsafui ƒe receivers le
- [Ironwood](/zcash-tech/ironwood) — NU6.3 ɣaɣla gaƒuƒoƒo si Orchard le migrate yiam
- [The Turnstile](/zcash-tech/the-turnstile) — Orchard-to-Ironwood migrate mɔ si nukpɔlawo ate ŋu akpɔ
- [Shielded Cold Signing](/zcash-tech/shielded-cold-signing) — aleke asikplɔwo dzra mɔ na ame nukpɔsafui, eye wòlé gazazãsafui la ɖe eme
- [Wallets](/using-zcash/wallets) — gakotoku ƒe directory blibo, nukpɔsafui ƒe kpekpeɖeŋu kple Ironwood readiness
- [Exporting Transaction History from a Viewing Key](/guides/viewing-key-transaction-export) — safui si wòɖe ɖe eme la trɔ zu txid/adzɔ/nya kpui ƒe ŋutinya faɛl blibo

## Dɔwɔnuwo

Zã nukpɔsafuiwo ne wòhiã wo ko, eye tia safui si ƒe tɔxɛ sɔ kple biabia si wòle ŋu la.

- [Payment disclosures](/zcash-tech/payment-disclosures) - ɖase nu tɔxɛ siwo wòtia le fexexe ɖeka ŋu, gake meɖo akawnt ŋuɖoɖo le edzi o
- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326) — aleke nukpɔsafuiwo wɔa dɔ le Orchard kple Ironwood gaƒuƒoƒowo me
- [ZIP 318: Orchard to Ironwood Migration](https://zips.z.cash/zip-0318) — aleke gakotoku migratea eŋutɔ Orchard ga, kple nu si nukpɔsafui ate ŋu anya
- [ZIP 310](https://zips.z.cash/zip-0310) — nukpɔsafui ƒe ɖoɖo
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — version ka wɔ RPC mɔ ka ŋu
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — akawnt kple safui ƒomevi siwo wòxɔa
- [ECC, Explaining Viewing Keys](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Selective Disclosure and Viewing Keys](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Video Presentation](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
