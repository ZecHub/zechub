[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Nyocha Adreesị akpa ego jikọtara ọnụ (Unified Address) (ZIP 316)

## Nchịkọta dị mkpirikpi

- Adreesị akpa ego jikọtara ọnụ (UA) bụ otu eriri ederede nwere otu ma ọ bụ karịa ụdị nnata: Oha [transparent], Sapling, ma ọ bụ Orchard.
- Ịtụgharị ya site na koodu chọrọ usoro anọ: Bech32m, ntụgharị azụ nke F4Jumble, nlele padding, na ịgụ ụdị nnata ndị dị n'ime ya.
- Eriri ederede e tụgharịrị site na koodu ka nwere ike ịbụ nke na-adịghị mma. ZIP 316 depụtara iwu niile onye ọ bụla na-eji ya ga-etinye n'ọrụ.
- Adreesị akpa ego ndị malitere na `u1` na-agbaso Revision 0 nke ZIP 316, nke na-arụ ọrụ. Revision 2 na-agbakwunye prefix `zu` na `tu`, ọ ka bụkwa Draft dịka ọ dị na Disemba 2026.
- Enweghị ụdị nnata Ironwood. Kemgbe NU6.3, e-akpa ego [wallet] na-eziga Kwụọ ụhwọ [payment] maka ụdị nnata Orchard n'ime pool Ironwood.

## Nkọwa dị mkpa

Nke a bụ ntuziaka mmụta. Ọ naghị agụnye ihe ntụgharị koodu ma ọ bụ ọbá akwụkwọ ịkwụ ụgwọ. Maka ihe ọ bụla na-ejikwa ego n'ezie, gbasoo [ZIP 316](https://zips.z.cash/zip-0316) ma jiri mmejuputa ndị a na-elekọta nke ọma, ndị e tinyere njikọ ha n'okpuru.

### Ihe kpatara na ịtụgharị Bech32m site na koodu ezughị

A na-ede UA n'ụdị Bech32m, mana a na-agbagọ bytes ndị dị n'ime ya. Tupu e tinye ya na koodu, ZIP 316 na-etinye mgbanwe a pụrụ ịtụgharị azụ, nke a na-akpọ **F4Jumble**, n'elu payload ahụ dum. Mgbanwe ọ bụla e mere na payload na-emetụta ya dum.

Nke a na-echebe pụọ n'ụdị mwakpo abụọ. N'ụdị nke mbụ, onye mwakpo na-emepụta Adreesị akpa ego nke nwere otu mkpụrụedemede mbụ na nke ikpeazụ dị ka nke gị. N'ụdị nke ọzọ, onye mwakpo na-agbanwe Adreesị akpa ego gị ka ọ ka nwee ike ịtụgharị site na koodu mana ụdị nnata ya nke e chebere echebe efunahụ. F4Jumble na-eme ka mwakpo abụọ a dị oke ọnụ karịa.

Nchedo a na-arụ ọrụ naanị ma ọ bụrụ na sọftụwia gị na-eme usoro na nlele niile nke ntụgharị koodu.

### Nzọụkwụ 1: Tụgharịa Bech32m site na koodu ma lelee netwọk ahụ

- Gụọ akụkụ a pụrụ ịgụ mmadụ (HRP), ya bụ ederede dị tupu `1` ikpeazụ. Maka Revision 0, ọ bụ `u` na Mainnet, bụrụ `utest` na Testnet. Adreesị akpa ego Mainnet na-amalite na `u1`.
- Nyochaa checksum Bech32m. Jụ eriri ederede ndị checksum ha ziri ezi naanị dị ka Bech32.
- Jụ eriri ederede ndị gwakọtara mkpụrụedemede ukwu na ndị nta.
- Gbanyụọ oke mkpụrụedemede 90 nke ọkọlọtọ Bech32 mbụ, n'ihi na UA na-adịkarị ogologo karịa nke ahụ.
- Tụgharịa ụkpụrụ 5-bit ka ha bụrụ bytes 8-bit. Bits fọdụrụ aghaghị ịbụ efu, ọ gaghịkwa adị karịa anọ.

### Nzọụkwụ 2: Tụgharịa F4Jumble azụ

F4Jumble bụ usoro Feistel nwere okirikiri 4, nke e wuru n'elu ọrụ hash BLAKE2b.

- **Ogologo ntinye:** ZIP 316 na-anabata bytes 38 ruo 4,194,368. Revision 0 setịpụrụ nke kacha nta na bytes 48 na mbụ; a na-anabata nke kacha nta n'ime ha abụọ maka Adreesị akpa ego Revision 0.
- **Ikewa:** akụkụ aka ekpe bụ bytes `min(64, floor(length / 2))`; akụkụ aka nri bụ ndị ọzọ.
- **Ọrụ hash:** G na H na-eji prefix nhazi nkeonwe `UA_F4Jumble_G` na `UA_F4Jumble_H`, nke nọmba okirikiri na-eso, tinyere ngụkọta block maka G.
- **Usoro:** itinye koodu na-eme G(0), H(0), G(1), H(1). Ịtụgharị ya site na koodu na-eme H(1), G(1), H(0), G(0).

### Nzọụkwụ 3: Lelee ma wepụ padding

Tupu e bagọọ ya, onye na-etinye koodu na-agbakwunye bytes 16 na njedebe: HRP ahụ n'asụsụ ASCII nke mkpụrụedemede ya pere mpe, tinyere bytes efu.

- Tulee bytes 16 ikpeazụ na padding ị tụrụ anya maka HRP sitere na nzọụkwụ 1.
- Ọ bụrụ na ha adịghị otu, jụ Adreesị akpa ego ahụ; ọ bụrụ na ha bụ otu, wepụ ha.

### Nzọụkwụ 4: Gụọ ihe ndị dị n'ime ya

Bytes ndị fọdụrụ bụ ndepụta ihe `(typecode, length, content)`. Typecode na ogologo ya bụ integers compactSize, ndị na-eji otu byte maka ụkpụrụ nta. Ha abụọ agaghị agafe `0x2000000`. Jụ ụkpụrụ ndị ka ukwuu.

| Typecode | Ụdị nnata | Ogologo ọdịnaya |
|---|---|---|
| `0x00` | Oha (P2PKH) | bytes 20 |
| `0x01` | Oha (P2SH) | bytes 20 |
| `0x02` | Sapling | bytes 43 |
| `0x03` | Orchard | bytes 43 |

Lelee na ogologo ụdị nnata ọ bụla a maara kwekọrọ na tebụl ahụ. Jụ ihe ndị ebipụrụ tupu ha agwụchaa na bytes ndị ọzọ fọdụrụ na njedebe.

### Ụdị nnata a ga-akwụ

Onye zitere ego aghaghị iji ụdị nnata kacha amasị n'ime ndị ọ na-akwado: Orchard, e mesịa Sapling, ma mesịa Oha. ZIP 316 anaghị ekwe ka ndị ọrụ gbanwee usoro a, ma e wezụga n'ime nnwale ha họọrọ isonye na ya.

Network upgrade abụọ na-emetụta ihe ga-eme ọzọ:

- **NU6.3 (Julaị 28, 2026).** Kwụọ ụhwọ a na-enye ụdị nnata Orchard nke dị n'èzí ga-aga n'ime pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Ụdị Adreesị akpa ego ahụ agbanwebeghị.
- **NU8 (Disemba 17, 2026).** Enweghị uru ọhụrụ nwere ike ịbanye na pool Sapling, ya mere e-akpa ego nwere ike inye ego maka mmepụta Sapling naanị site na note Sapling. E-akpa ego kwesịkwara ịkwụsị itinye ụdị nnata Sapling n'ime UA ọhụrụ ([ZIP 219](https://zips.z.cash/zip-0219)).

### Iwu ịjụ Adreesị akpa ego `u1`

Jụ Adreesị akpa ego ahụ dum ma ọ bụrụ na nke ọ bụla n'ime ihe ndị a bụ eziokwu:

- **Enweghị ụdị nnata nke e chebere echebe.** Adreesị akpa ego Revision 0 chọrọ opekata mpe otu ụdị nnata Sapling ma ọ bụ Orchard. Ihe a na-amaghị ụdị ya anaghị agụta.
- **Typecode nwere okpukpu abụọ.** Typecode ọ bụla nwere ike ịpụta naanị otu ugboro.
- **Usoro na-ezighị ezi.** Ihe ndị ahụ aghaghị ịdị n'usoro typecode na-arị elu.
- **Ụdị nnata Oha abụọ.** Adreesị akpa ego nwere ike ịnwe P2PKH ma ọ bụ P2SH, mana ọ bụghị ha abụọ.
- **Ọdịnaya na-ezighị ezi.** Ụdị nnata ọ bụla a matara aghaghị ịdị mma dịka iwu ntinye koodu nke ya si dị.
- **Nhazi na-ezighị ezi.** Nke a gụnyere padding na-ezighị ezi, ogologo na-ezighị ezi, ihe ndị ebipụrụ tupu ha agwụchaa, na bytes ndị fọdụrụ na njedebe.
- **Typecode a GHAGHỊ ileghara anya.** Anaghị ekwe ka ihe sitere na `0xE0` ruo `0xFC` dị na Adreesị akpa ego Revision 0, ọ bụrụgodị na sọftụwia gị maara ihe ha pụtara.

Leghara ihe ndị ọzọ ị na-amaghị anya. Iwu a na-eme ka e-akpa ego ochie nwee ike ịgụ Adreesị akpa ego nwere ụdị nnata ọhụrụ.

### Ihe metadata

Edebere typecode sitere na `0xC0` ruo `0xFC` maka metadata, ya bụ ozi na-abụghị ụdị nnata. Onye zitere ego agaghị ahọrọ ihe metadata ka ọ bụrụ ebe ọ ga-akwụ.

| Typecode | Ihe ọ pụtara | Ihe a ga-eme na Adreesị akpa ego |
|---|---|---|
| `0xC0` | Elu ụbọchị ọmụmụ, maka viewing key naanị | Leghara anya |
| `0xC1`, `0xC2` | Data mmepụta igodo, maka full viewing key naanị | Leghara anya |
| `0xC3` ruo `0xDF` | Ekenyeghị ya | Leghara anya |
| `0xE0` | Elu oge ngafe Adreesị akpa ego | Revision 2 naanị: tinye ya n'ọrụ, ma ọ bụ jụ Adreesị akpa ego ahụ |
| `0xE1` | Oge ngafe Adreesị akpa ego | Revision 2 naanị: tinye ya n'ọrụ, ma ọ bụ jụ Adreesị akpa ego ahụ |
| `0xE2` | Nhazi index post-quantum, maka viewing key naanị | Anaghị ekwe ka ọ dị na Adreesị akpa ego |
| `0xE3` ruo `0xFC` | Ekenyeghị ya | Jụ Adreesị akpa ego ahụ |

### Ihe Revision 2 na-agbanwe

Revision 2 nke ZIP 316 bụ Draft, ya mere nkọwa nwere ike ịgbanwe. Ewepụrụ Revision 1.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Prefix Mainnet | `u1` | `zu1` | `tu1` |
| Ụdị nnata Oha | Nhọrọ | Anaghị ekwe | Ekwe |
| A chọrọ ụdị nnata nke e chebere echebe | Ee | N'ezie, ee | Mba |
| Metadata oge ngafe | Anaghị ekwe | Ekwe | Ekwe |

Prefix ọhụrụ ahụ na-eme ka mmadụ nwee ike ịhụ site na mkpụrụedemede mbụ ma Adreesị akpa ego nwere ike ịnata ego Oha.

NU8 webakwara mmepụta Oha nke signature post-quantum (PQ) na-echebe. [ZIP 273](https://zips.z.cash/zip-0273), nke bụkwa Draft, nyere ha typecode ụdị nnata nwa oge `0x04` nwere bytes 33 nke ọdịnaya. Ndị na-emepụta ya nwere ike itinye ya naanị na Adreesị akpa ego `tu`, naanị ya ma ọ bụ jikọtara ya na ụdị nnata Orchard. Maka Adreesị akpa ego threshold (multisignature) ZIP 48, ụdị nnata PQ aghaghị ịbụ naanị ụdị nnata dị na ya.

### Ndụmọdụ maka onye mmepụta

- **Jiri ọbá akwụkwọ ndị a na-elekọta nke ọma maka ego n'ezie.** Maka ngwa webụ, tụlee ịchịkọta crate Rust `zcash_address` ka ọ bụrụ WebAssembly kama ide ihe ntụgharị koodu na JavaScript.
- **Tulee ụdị nnata ndị a tụgharịrị site na koodu.** Eriri ederede UA abụọ dị iche nwere ike inwe otu ụdị nnata, ya mere iji eriri ederede tụnyere naanị ya nwere ike ime ka ị ghara ịhụ na ha dakọtara.
- **Gosi akụkụ zuru ezu nke Adreesị akpa ego.** Ọ bụrụ na ị na-eme ka UA dị mkpirikpi n'ihuenyo, ZIP 316 chọrọ ka e gosi opekata mpe mkpụrụedemede 20 mbụ.
- **Nwalee ya megide vectors gọọmentị.** Were parser ị dere n'onwe gị dị ka ọrụ ọmụmụ ruo mgbe ọ gafere ha.

### Nkọwa okwu

| Okwu | Ihe ọ pụtara |
|---|---|
| Unified address (UA) | Otu eriri ederede Adreesị akpa ego nwere otu ma ọ bụ karịa ụdị nnata |
| Receiver | Data dị mkpa iji kwụọ mmadụ ụgwọ site na protocol a kapịrị ọnụ |
| Item | Otu ntinye n'ime UA: ụdị nnata ma ọ bụ akụkụ metadata |
| Typecode | Nọmba na-akọwa ụdị ihe |
| Consumer | Sọftụwia na-agụ Adreesị akpa ego, dịka e-akpa ego na-eziga ego |
| Producer | Sọftụwia na-emepụta Adreesị akpa ego |
| HRP | Akụkụ a pụrụ ịgụ mmadụ, prefix na-akọwa ụdị Adreesị akpa ego na netwọk |
| Bech32m | Ụdị ntinye koodu ederede eji maka eriri UA |
| F4Jumble | Nzọụkwụ ịgbagọ ihe a pụrụ ịtụgharị azụ nke na-echebe UA pụọ n'ịgbanwe ya |
| Malleability | Ikike ịgbanwe Adreesị akpa ego ka ọ bụrụ nke ọzọ ziri ezi n'enweghị igodo onye nwe ya |

## Ihe a na-ahụ anya / Ntụnyere

Were UA dị ka envelopu e mechiri emechi nke nwere ọtụtụ kaadị nwere aha n'ime ya. Kaadị nke ọ bụla bụ ụzọ dị iche isi kwụọ otu onye ahụ.

Iji ya, mepee envelopu ahụ (Bech32m), dozie ihe ndị e gwakọtara n'ime ya (F4Jumble), lelee akara mmechi ya (padding), ma gụọ kaadị ndị ahụ (ụdị nnata). Ọ bụrụ na akara mmechi ahụ agbajiri ma ọ bụ kaadị pụta ugboro abụọ, jụ envelopu ahụ dum.

## Mmejọ ndị a na-emekarị

- **Ịkwụsị mgbe Bech32m gasịrị.** Checksum ziri ezi anaghị ekwu ihe ọ bụla gbasara ụdị nnata ndị dị n'ime ya.
- **Iwere usoro typecode dị ka usoro ịkwụ ụgwọ.** A na-echekwa ihe ndị ahụ site na typecode kacha nta ruo na nke kacha elu. Nhọrọ ụdị a ga-akwụ bụ ndepụta dị iche nke na-amalite na Orchard.
- **Ịchọ ụdị nnata Ironwood.** Ụdị nnata Orchard (`0x03`) na-ekpuchi pool abụọ ahụ n'ihi na ụdị nnata bụ nke protocol.
- **Itinye iwu Revision 2 n'ọrụ na Adreesị akpa ego `u1`.** Metadata oge ngafe ziri ezi naanị na prefix `zu` na `tu`.

## Akụrụngwa

- [ZIP 316: Adreesị akpa ego jikọtara ọnụ na igodo nlele jikọtara ọnụ](https://zips.z.cash/zip-0316)
- [`zcash_address` crate](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) na [vectors nnwale Adreesị akpa ego jikọtara ọnụ](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs) ya
- [`f4jumble` crate](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) na [vectors nnwale](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs) ya
- [ZIP 326: Nsonaazụ NU6.3 Maka E-akpa Ego](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: Ịkwụsị Ịgbakwunye Uru Ọhụrụ na Pool Uru Chain Sapling](https://zips.z.cash/zip-0219) (Ọkwa Draft, na-arụ ọrụ na Mainnet kemgbe NU8)
- [ZIP 273: Protocol Oha Post-Quantum](https://zips.z.cash/zip-0273) (Ọkwa Draft, na-arụ ọrụ na Mainnet kemgbe NU8)

## Ibe ndị metụtara ya

- [Adreesị akpa ego jikọtara ọnụ](/using-zcash/unified-addresses): ntuziaka onye ọrụ, na-enweghị nkọwa ntinye koodu.
- [Zcash Adreesị akpa ego](/zero-to-zero-knowledge/zcash-addresses): mmalite maka ndị mbido gbasara ụdị Adreesị akpa ego.
- [Ịhụ Zcash Adreesị akpa ego](/guides/visualizing-zcash-addresses): ihe atụ UA nwere ụdị nnata dị iche iche.
- [Igodo Nlele](/zcash-tech/viewing-keys): igodo ndị na-eji otu ntinye koodu ZIP 316.
- [Orchard](/zcash-tech/orchard): protocol dị n'azụ ụdị nnata `0x03`.
- [Ironwood](/zcash-tech/ironwood): pool nke na-anata Kwụọ ụhwọ ndị ahụ ugbu a.
- [NU8](/zcash-tech/nu8): network upgrade mechiri Sapling ka ọ ghara ịnata uru ọhụrụ.
