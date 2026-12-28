[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Gaɖoƒe ƒe dzesi Ɖeka (ZIP 316) Meɖeɖe

## Le Nu Veviwo Me

- Gaɖoƒe ƒe dzesi ɖeka (UA) nye nɔnɔme ɖeka si me xɔɖoɖowo ɖeka alo bubuwo le: nuwo ƒe ʋuʋuɖi, Sapling, alo Orchard.
- Eɖeɖe le afɔ 4 me: Bech32m, F4Jumble ƒe trɔtrɔ, kplɔ̃ɖoɖo ƒe dzɔdzɔme kpɔkpɔ, eye le megbe la eɖe xɔɖoɖowo.
- Nɔnɔme si wòte ŋu ɖe le eŋu la ate ŋu agble. ZIP 316 ɖo se si ame siwo katã zã nɔnɔme siawo la ele be woɖo dzi.
- Gaɖoƒewo siwo dzea egɔme kple `u1` la zɔ ɖe Revision 0 si le ZIP 316 me, eye wòle dɔ me. Revision 2 tsɔ `zu` kple `tu` ŋɔŋlɔdzesiwo kpe ɖe eŋu, eye wòle ŋutinyaŋlɔɖe me le December 2026.
- Xɔɖoɖo ƒe nɔnɔme Ironwood mele asii o. Tso NU6.3 va se ɖe fifia, gakotokuwo dea fexexe na Orchard xɔɖoɖo la ɖe Ironwood gaƒuƒoƒo me.

## Nuŋlɔɖi Si Me Kɔnyawo Le

Esia nye nusɔsrɔ̃ ƒe kplɔɖeŋu. Meɖɔ decoder alo fexexe ƒe asɔe me o. Ne nu si wòwɔna la le ga si le dɔ me ŋu, zɔ ɖe [ZIP 316](https://zips.z.cash/zip-0316) nu, eye zã dɔwɔnu siwo le dɔ me, siwo ƒe kadodo le anyi la.

### Nu ka ta Bech32m meɖeɖe koe medze o

Woŋlɔ UA ɖe Bech32m me, gake byte siwo le eme la ƒoƒo ɖe wo ɖoɖo gbegbe. Hafi woaɖe nɔnɔme sia le eme, ZIP 316 zã nɔnɔme ƒe trɔtrɔ si wogbɔna, si woyɔna be **F4Jumble**, tsɔe ɖe payload la katã ŋu. Trɔtrɔ sia trɔa payload la katã.

Esia ɖe mɔ na futɔ ƒe wɔɖeɖe eve. Le wɔɖeɖe gbãtɔ me la, futɔ dzea gaɖoƒe ƒe dzesi si dze wò tɔa ŋu le ŋɔŋlɔdzesi gbãtɔ kple enu mamlɛa me. Le evelia me la, futɔ trɔa wò gaɖoƒe ƒe dzesi be wòate ŋu aɖe le eme, gake wòɣaɣla xɔɖoɖo la bu. F4Jumble wòwɔa be wɔɖeɖe eve siawo ƒe asi sesẽ akpa.

Ɖeɖefia siawɔa dɔ le wò software la ŋu si wòwɔa meɖeɖe ƒe afɔ kple kpɔkpɔwo katã.

### Afɔ 1: Ɖe Bech32m me eye kpɔ mɔ̃ la

- Xlẽ HRP (ŋɔŋlɔdzesi si ame ate ŋu ase), si nye ŋɔŋlɔ si le `1` mamlɛa hafi. Na Revision 0, eyae nye `u` le Mainnet, eye `utest` le Testnet. Mainnet gaɖoƒewo dzea egɔme kple `u1`.
- Kpɔ Bech32m checksum la. Ɖe nɔnɔme si checksum la nyo ɖe Bech32 ko me la ɖa.
- Ɖe nɔnɔme si ŋɔŋlɔdzesi siwo nye ŋɔŋlɔ kɔkɔe kple ŋɔŋlɔ suewo ƒo ɖe wo ɖoɖo me la ɖa.
- Ɖe ŋɔŋlɔdzesi 90 ƒe se si le Bech32 ƒe se gbãtɔ me la ɖa, elabena UAwo ƒe didime lolo zi geɖe.
- Trɔ 5-bit ƒe xexlẽmewo ɖe 8-bit bytewo me. Bits siwo susɔ la ele be woanye zero, eye womegale 4 wu o.

### Afɔ 2: Trɔ F4Jumble ƒe dɔwɔwɔ

F4Jumble nye Feistel ƒe ɖoɖo si ŋu dɔwɔwɔ ƒe akpa 4 le, eye wòŋlɔ ɖe BLAKE2b hash ƒe dɔwɔwɔ ŋu.

- **Nusiwo de eme ƒe didime:** ZIP 316 la ɖoa byte 38 va se ɖe 4,194,368. Revision 0 ƒe ɖoɖo gbãtɔ la ɖo teƒe ƒe didime ɖe byte 48; teƒe eve siawo dometɔ ɖeka koe ado dɔ na Revision 0 gaɖoƒe ƒe dzesi.
- **Maɖeɖe:** Akpa si le ŋgɔ la nye byte `min(64, floor(length / 2))`; akpa si susɔ la nye nusiwo katã si le megbe.
- **Hash dɔwɔnuwo:** G kple H zã ŋgɔdoƒe ƒe dzesiwo `UA_F4Jumble_G` kple `UA_F4Jumble_H`, eye woɖo round ƒe xexlẽme kplii, eye G hã kpe block ƒe akontabubu.
- **Woƒe ɖoɖo:** Nɔnɔmeŋlɔɖe zã G(0), H(0), G(1), H(1). Meɖeɖe zã H(1), G(1), H(0), G(0).

### Afɔ 3: Kpɔ kplɔ̃ɖoɖo la eye ɖe eŋu

Hafi woaƒo nɔnɔme la, nɔnɔmeŋlɔɖela la tsɔ byte 16 kpe eƒe nu mamlɛa: HRP la le ŋɔŋlɔ sue ASCII me, eye wòna zero bytewo nɔ anyi.

- Sɔ byte 16 mamlɛawo kple kplɔ̃ɖoɖo si wòbu na HRP la, tso afɔ 1 me.
- Ne womelɔ ɖe wo ŋu o la, ɖe gaɖoƒe ƒe dzesi la ɖa; ne wòlɔ ɖe wo ŋu la, ɖe wo ɖa.

### Afɔ 4: Ɖe nusiwo me

Byte siwo susɔ la nye `(typecode, length, content)` nuƒoƒowo ƒe kpa. Typecode kple didime ƒe xexlẽme nye compactSize ƒe xexlẽme si zãa byte ɖeka na xexlẽme suewo. Wo eve siawo katã ele be woanye `0x2000000` si kɔ wu o. Ɖe nusiwo wu la ɖa.

| Typecode | Xɔɖoɖo | Emenu ƒe didime |
|---|---|---|
| `0x00` | Nuwo ƒe ʋuʋuɖi (P2PKH) | byte 20 |
| `0x01` | Nuwo ƒe ʋuʋuɖi (P2SH) | byte 20 |
| `0x02` | Sapling | byte 43 |
| `0x03` | Orchard | byte 43 |

Kpɔ be xɔɖoɖo siwo wònya la ƒe didime sɔ kple table la. Ɖe nu siwo me wu le eme kple byte siwo le nu mamlɛa ɖa.

### Xɔɖoɖo si wòatu fexexe ɖe eŋu

Fexexela la ele be wòazã xɔɖoɖo ƒe nɔnɔme si wòdia ɖe asi wu, si wòate ŋu azã: Orchard, eye emegbe Sapling, eye nuwo ƒe ʋuʋuɖi le nu mamlɛa. ZIP 316 meɖe mɔ na zãla be wòatrɔ ɖoɖo sia o, negbe le nyadzɔdzɔ siwo me wòda asi ɖe ŋu ko.

Mɔ̃ ƒe sewo trɔtrɔ eve le nu si dzɔa le megbe ŋu:

- **NU6.3 (July 28, 2026).** Fexexe si yina ɖe etɔ si me Orchard xɔɖoɖo le la ele be wòayi ɖe Ironwood gaƒuƒoƒo me ([ZIP 326](https://zips.z.cash/zip-0326)). Gaɖoƒe ƒe nɔnɔme medzɔ o.
- **NU8 (December 17, 2026).** Vɔ̃ʋɔ̃ yeye mate ŋu age ɖe Sapling gaƒuƒoƒo me o, eya ta gakotokuwo ate ŋu axɔ ga na Sapling ɖoɖo si me wòɖoa vɔ̃ʋɔ̃ la tso Sapling didienuwo ko me. Gakotokuwo hã ele be woadzudzɔ Sapling xɔɖoɖowo tsɔtsɔ kpe ɖe UA yeye me ([ZIP 219](https://zips.z.cash/zip-0219)).

### Gaɖoɖo siwo wòle be nàɖe `u1` gaɖoƒe ƒe dzesiwo ɖa

Ɖe gaɖoƒe ƒe dzesi la katã ɖa ne nusiwo dometɔ ɖeka le eme:

- **Xɔɖoɖo si me ɣaɣla le o.** Revision 0 gaɖoƒe ƒe dzesi la hiã Sapling alo Orchard xɔɖoɖo geɖe. Nu si womeɖo ŋusẽ le eŋu o la mele akɔnta me o.
- **Typecode siwo sɔ ɖe wo ŋu.** Typecode ɖesiaɖe ate ŋu ade eme zi ɖeka ko.
- **Ɖoɖo si menyo o.** Nuwo ele be woadze typecode ƒe xexlẽme ƒe ɖoɖo nu.
- **Nuwo ƒe ʋuʋuɖi eve.** Gaɖoƒe ƒe dzesi ate ŋu axɔ P2PKH alo P2SH, gake menye wo evea zi ɖeka o.
- **Emenu si menyo o.** Xɔɖoɖo si wònya la ɖesiaɖe ele be wòanye dɔwɔwɔ kple eƒe nɔnɔme ƒe sewo nu.
- **Eɖoɖo menyo o.** Esia hã kɔ kplɔ̃ɖoɖo si menyo o, didime si menyo o, nu siwo me wu le eme kple byte siwo le nu mamlɛa ŋu.
- **Typecode si ele be woase.** Nu siwo tso `0xE0` va se ɖe `0xFC` me mele mɔ me o le Revision 0 gaɖoƒe ƒe dzesi me, ne wò software la nya wo gɔme hã.

Ɖe nu bubu siwo wònya o la ɖa. Se sia na gakotoku xoxo la ate ŋu axlẽ gaɖoƒe ƒe dzesi si me xɔɖoɖo yeye le.

### Nusiwo kpe ɖe nuŋlɔɖiwo ŋu

Typecode siwo tso `0xC0` va se ɖe `0xFC` me woɖo ɖe nuŋlɔɖiwo ŋu, si nye nya si menye xɔɖoɖo o. Fexexela la mele be wòatia nuŋlɔɖi ɖe fexexe ƒe teƒe o.

| Typecode | Gɔmeɖeɖe | Nu si wòwɔ le gaɖoƒe ƒe dzesi me |
|---|---|---|
| `0xC0` | Birthday height, nukpɔsafuiwo ko tɔ | Ɖe ɖa |
| `0xC1`, `0xC2` | Klasifikawo ƒe ɖoɖoŋu nyawo, Full Viewing Keywo ko tɔ | Ɖe ɖa |
| `0xC3` va se ɖe `0xDF` | Womeɖo ɖe asi o | Ɖe ɖa |
| `0xE0` | Gaɖoƒe ƒe dzesi ƒe expiring ƒe height | Revision 2 ko: zã eŋu, alo ɖe gaɖoƒe ƒe dzesi la ɖa |
| `0xE1` | Gaɖoƒe ƒe dzesi ƒe expiring ƒe ɣeyiɣi | Revision 2 ko: zã eŋu, alo ɖe gaɖoƒe ƒe dzesi la ɖa |
| `0xE2` | Post-quantum ƒe akɔntaɖoɖo ƒe nɔnɔme, nukpɔsafuiwo ko tɔ | Womeɖe mɔe na le gaɖoƒewo me o |
| `0xE3` va se ɖe `0xFC` | Womeɖo ɖe asi o | Ɖe gaɖoƒe ƒe dzesi la ɖa |

### Nusiwo Revision 2 trɔna

Revision 2 si le ZIP 316 me nye Draft, eya ta nyawo ate ŋu atrɔ. Wotso Revision 1 ɖa.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Mainnet ƒe ŋgɔdoƒe | `u1` | `zu1` | `tu1` |
| Nuwo ƒe ʋuʋuɖi xɔɖoɖowo | Wote ŋu wɔe | Womeɖe mɔe na o | Wote ŋu wɔe |
| Xɔɖoɖo si ɣaɣla la wòhiã | Ee | Le dɔwɔwɔ me la, ee | Ao |
| Expiry nuŋlɔɖi | Womeɖe mɔe na o | Wote ŋu wɔe | Wote ŋu wɔe |

Ŋgɔdoƒe yeyeawo na ame ate ŋu anya tso ŋɔŋlɔdzesi gbãtɔwo me nenye be gaɖoƒe ƒe dzesi la ate ŋu axɔ ga si le nuwo ƒe ʋuʋuɖi me.

NU8 hã tsɔ nuwo ƒe ʋuʋuɖi ƒe outputs si post-quantum (PQ) asidede agbalẽ te ɖe eme. [ZIP 273](https://zips.z.cash/zip-0273), si hã nye Draft, tsɔ provisional receiver typecode `0x04` na wo, eye wòna woƒe emenu byte 33. Wɔnela ate ŋu ade wo ko ɖe `tu` gaɖoƒe ƒe dzesi me, le wo ɖeka ko alo wo kple Orchard xɔɖoɖo me. Na ZIP 48 threshold (multisignature) gaɖoƒe ƒe dzesiwo, ele be PQ xɔɖoɖo la nanye xɔɖoɖo ɖeka si le eme.

### Aɖaŋu na mɔ̃ ƒe ɖoɖoŋlɔlawo

- **Zã asɔe siwo le dɔ me na ga si le dɔ me.** Na web app, bu be yeazã Rust crate `zcash_address` atrɔe ɖe WebAssembly me, wu be yeŋlɔ decoder le JavaScript me.
- **Sɔ xɔɖoɖo siwo wòɖe le eme la.** UA ƒe nɔnɔme ŋɔŋlɔ siwo mesɔ o ate ŋu axɔ xɔɖoɖo ɖeka, eya ta nɔnɔme ŋɔŋlɔwo ɖeka koe sɔsɔ ate ŋu ade match la le eme.
- **Ɖe gaɖoƒe ƒe dzesi la kɔ ɖe asi.** Ne èkpɔ UA ƒe nɔnɔme si wòwɔ sue ɖe screen dzi la, ZIP 316 ɖo be woaɖe ŋɔŋlɔdzesi 20 gbãtɔwo hã fia.
- **Kpɔe kple official vectors la.** Zã parser si wòŋlɔ hã abe nusɔsrɔ̃ ƒe dɔwɔwɔ ene va se ɖe esime wòate ŋu agblẽ wo nu.

### Nyagɔmeɖeɖe

| Nya | Gɔmeɖeɖe |
|---|---|
| Unified address (UA) | Gaɖoƒe ƒe dzesi ƒe nɔnɔme ɖeka si me xɔɖoɖowo ɖeka alo bubuwo le |
| Receiver | Nyatakaka si hiã be woatu fexexe ɖe ame aɖe ɖe protocol ƒe nɔnɔme ɖeka nu |
| Item | Nu si le UA me ɖeka: xɔɖoɖo alo nuŋlɔɖi ƒe akpa |
| Typecode | Xexlẽme si ɖo nuƒoƒo ƒe nɔnɔme ɖe dzesi |
| Consumer | Software si xlẽa gaɖoƒe ƒe dzesi, abe gakotoku si doa fexexe ene |
| Producer | Software si wɔa gaɖoƒe ƒe dzesi |
| HRP | Ŋɔŋlɔdzesi si ame ate ŋu ase, si nye ŋgɔdoƒe si ŋɔŋlɔa gaɖoƒe ƒe dzesi ƒe nɔnɔme kple mɔ̃ |
| Bech32m | Ŋɔŋlɔ ƒe nɔnɔme si zãna na UA ƒe nɔnɔme ŋɔŋlɔwo |
| F4Jumble | Nɔnɔme ƒe gbagbãɖoɖo si wòɖea UA ɖe asi le trɔtrɔ ŋu |
| Malleability | Mɔ si me woate ŋu atrɔ gaɖoƒe ƒe dzesi wòanye bubu si nyo, negbe eƒe aƒetɔ ƒe kpewo ko o |

## Nɔnɔme / Eŋuɖoɖo

Bu UA abe envelope si me cardwo siwo ŋɔŋlɔdzesi le wo ŋu le ene. Card ɖesiaɖe nye mɔ bubu si wòate ŋu axɔ fexexe le eƒe aƒetɔ ɖeka si.

Ne èdi be yeazãe la, ʋu envelope la (Bech32m), ɖo nusiwo ƒoƒo ɖe wo ɖoɖo me (F4Jumble), kpɔ se la (kplɔ̃ɖoɖo), eye xlẽ cardwo (xɔɖoɖowo). Ne se la gbã alo card aɖe dze zi eve la, ɖe envelope la katã ɖa.

## Nu Siwo Wɔna Gɔ̃ Hã

- **Tɔ asi le Bech32m me.** Checksum si nyo la mefia nane tso xɔɖoɖowo siwo le eme ŋu o.
- **Bu be typecode ƒe ɖoɖo nye fexexe ƒe ɖoɖo.** Wodea nuwo ɖe eme tso typecode si sue wu va se ɖe esi kɔ wu ŋu. Fexexe ƒe didi si wòwɔna nye ƒoƒo bubu si dzea egɔme kple Orchard.
- **Di Ironwood xɔɖoɖo.** Orchard xɔɖoɖo (`0x03`) kɔ pool evea katã, elabena xɔɖoɖo nye protocol ƒe nu.
- **Zã Revision 2 ƒe sewo na `u1` gaɖoƒe ƒe dzesi.** Expiry nuŋlɔɖi nyo ko ne `zu` kple `tu` ŋgɔdoƒewo le eme.

## Nusiwo Kpe ɖe Eŋu

- [ZIP 316: Gaɖoƒe ƒe dzesi ɖekawo kple Nukpɔsafui ɖekawo](https://zips.z.cash/zip-0316)
- [`zcash_address` crate](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) kple eƒe [unified address test vectors](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- [`f4jumble` crate](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) kple eƒe [test vectors](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: NU6.3 Ƒe Nusiwo Doa Dzɔ Na Gakotokuwo](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: Vɔ̃ʋɔ̃ Yeye Tsɔtsɔ ɖe Sapling ɖoɖonu Ƒe Vɔ̃ʋɔ̃ Gaƒuƒoƒo Me Ɖeɖe Le Eŋu](https://zips.z.cash/zip-0219) (Draft nɔnɔme, le Mainnet dɔ me tso NU8)
- [ZIP 273: Post-Quantum Nuwo Ƒe ʋuʋuɖi Ƒe Protocol](https://zips.z.cash/zip-0273) (Draft nɔnɔme, le Mainnet dɔ me tso NU8)

## Nyatakakawo Siwo Sɔ Kpee

- [Gaɖoƒe ƒe dzesiwo ƒoƒo ɖeka](/using-zcash/unified-addresses): user ƒe kplɔɖeŋu, encoding ƒe detɔmeŋu me.
- [Zcash Gaɖoƒe ƒe dzesi](/zero-to-zero-knowledge/zcash-addresses): ŋgɔgbe siwo le tsɔtsɔe na gaɖoƒe ƒe dzesi ƒomeviwo.
- [Gaɖoƒe ƒe dzesiwo ƒe nɔnɔmeZcash Gaɖoƒe ƒe dzesi](/guides/visualizing-zcash-addresses): UA ƒe kpɔɖeŋuwo siwo xɔla vovovowo le eme.
- [Nukpɔsafui](/zcash-tech/viewing-keys): fufui siwo wɔ 316 encoding ZIP ɖeka.
- [Orchard](/zcash-tech/orchard): protocol si le `0x03` xɔla ƒe megbe.
- [Ironwood](/zcash-tech/ironwood): gaƒuƒoƒo si xɔ fexexe siawo fifia.
- [NU8](/zcash-tech/nu8): mɔ̃ ƒe sewo trɔtrɔ si tu Sapling na ga yeye.
