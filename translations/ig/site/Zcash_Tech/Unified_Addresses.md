# Adreesị jikọtara ọnụ

> Otu Adreesị akpa ego nwere ọtụtụ ụzọ isi kwụọ gị ego. E-akpa ego nke gị na nke onye zitere ego na-ahọrọ nke kacha mma na-akpaghị aka.

## Na nkenke

- Adreesị jikọtara ọnụ (Unified Address, UA) na-ejikọta ọtụtụ ndị nnata, dịka nke e chebere echebe na nke Oha, n’otu eriri ederede.
- E-akpa ego onye zitere ego na-ahọrọ onye nnata kacha echekwa nzuzo nke ọ na-akwado. Usoro ya bụ Orchard, mesịa Sapling, mesịa nke Oha.
- UA ga-enwerịrị opekata mpe otu onye nnata nke e chebere echebe (ZIP 316, ntagharị 0).
- UAs Mainnet na-amalite na `u1`. Ntagharị nke ZIP a na-atụpụta ga-agbanwe nke a, ya mere lelee ZIP ma ọ bụrụ na ị dabere na prefixes.

## Ihe mere e ji kee ya

Tupu UAs, ndị mmadụ aghaghị ịhọrọ n’etiti Adreesị nke Oha, Sapling na Orchard, ndị na-ezitekwa ego kwesịrị ịma pool nke onye nnata ji. UA na-ewepụ mkpa ịhọrọ: ị na-ekekọrịta otu Adreesị akpa ego, a pụkwara ịgbakwunye ụdị ndị nnata ọhụrụ ma emechaa n’ebughị ụzọ nye usoro Adreesị akpa ego ọhụrụ.

## Ọnọdụ nke ZIP 316

| Ntagharị | Ọnọdụ | Prefix Adreesị akpa ego Mainnet |
|---|---|---|
| Ntagharị 0 | Ọ na-arụ ọrụ | `u1` (HRP `u`) |
| Ntagharị 1 | Ewepụrụ ya | Anaghị eji ya |
| Ntagharị 2 | Ihe a na-atụpụta | `zu` maka nke e chebere echebe naanị, `tu` maka Adreesị akpa ego nwere onye nnata nke Oha |

Anabatabeghị Ntagharị 2. N’ime ihe a na-atụpụta, Adreesị akpa ego `zu` agaghị enwe ndị nnata nke Oha, nke na-eme ka ndị mmadụ mara site n’ile ya anya ma Adreesị akpa ego nwere ike ịpụta ozi na on-chain. Ọ na-agbanwekwa prefixes viewing key ka ha bụrụ `uvf` na `uvi`. Ruo mgbe a nabatara ya, ihe niile dị n’okpuru na-akọwa ntagharị 0.

## Gịnị banyere Ironwood?

ZIP 316 akọwaghị onye nnata Ironwood dị iche. Dị ka ntuziaka [ZODL maka Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool) si kwuo, ego gị nke e chebere echebe nke dịbu adị ga-anọgide na Orchard ruo mgbe i bufere ya, na-enweghị mgbanwe n’Adreesị akpa ego gị. Lee [Ironwood](/zcash-tech/ironwood).

## Maka ndị mmepụta: otu e si hazie UA
*Nke a bụ ntuziaka mmụta, ọ bụghị ihe ngwugwu decoder ma ọ bụ ụlọ akwụkwọ ngwá ọrụ ịkwụ ụgwọ a ga-edepụtaghachi ma jiri ozugbo. Ọ na-akọwa otu e si hazie Adreesị jikọtara ọnụ ka i wee ghọta ihe ụlọ akwụkwọ ngwá ọrụ ndị a na-elekọta na-eme n’ime ya. Maka ihe ọ bụla na-ejikwa ego n’ezie, soro nkọwapụta [ZIP-316](https://zips.z.cash/zip-0316) na mmemme gọọmentị e jikọtara n’okpuru.*

### Nchịkọta zuru ezu

Adreesị jikọtara ọnụ (UA) bụ otu eriri Adreesị akpa ego nwere otu ma ọ bụ karịa ndị nnata: **Oha**, **Sapling** ma ọ bụ **Orchard**. E-akpa ego na-akwụ ụgwọ na-ahọrọ nke kacha mma ọ na-akwado.

Were UA dị ka envelopu e mechiri emechi nke nwere ọtụtụ kaadị e dere aha ha. Kaadị nke ọ bụla na-anọchi anya ụzọ dị iche isi ruo gị. Iji nyochaa Adreesị akpa ego, ngwa ga-eme ihe ndị a:

1. **Mepee envelopu:** Decode eriri ederede ahụ.
2. **Megharịa ihe ndị ahụ n’usoro ha:** Wepụ ngwakọta nchekwa (**F4Jumble**).
3. **Gụọ kaadị nke ọ bụla:** Wepụta ndị nnata n’otu n’otu.
4. **Tinye iwu protocol n’ọrụ:** Dabere n’ụdị ha, leghara ntinye ụfọdụ anya ma ọ bụ jụ ha.

---

### Ihe mere “decode Bech32m naanị ya” ezughị

UA na-eji nnọchite ederede Bech32m, ma decode Bech32m naanị ya anaghị egosi ndị nnata a pụrụ iji.

ZIP-316 na-agwakọta data a na-ebufe n’ụzọ kpachapụrụ anya site na iji **F4Jumble** tupu o tinye ya na encoding. ZIP na-akọwa ebumnuche abụọ nke F4Jumble: iguzogide ihe oyiyi nke abụọ a rụpụtara n’ụzọ dị nso, na iguzogide mgbanwe a na-achọghị. N’ọrụ, nke a na-eme ka ọ sie ike ịgbanwe akụkụ nke Adreesị akpa ego ma hapụ prefix na suffix ka ha ka dị ka ihe ziri ezi.

> **Iwu dị mkpa:** Nchedo megide mgbanwe a na-achọghị na-arụ ọrụ naanị ma ọ bụrụ na ngwa gị emecha usoro decoding na nkwenye niile. Decoding nke na-ezughị ezu na-ewepụ nchekwa ma hapụ ihe egwu niile.

---

### Usoro decoding, nzọụkwụ n’otu n’otu

### Nzọụkwụ 1: Decode Bech32m ma lelee netwọk
- **Akụkụ a pụrụ ịgụ mmadụ (HRP):** `u` na-egosi mainnet; `utest` na-egosi testnet. *(UAs Mainnet na-amalite na `u1`, ebe `1` bụ ihe nkewa Bech32. Nke a bụ ntagharị 0 nke ZIP; ntagharị 2 a na-atụpụta na-eji prefixes dị iche.)*
- **Oke ogologo:** Bech32m ọkọlọtọ na-etinye oke mkpụrụedemede 90. UAs na-adịkarị ogologo karịa oke a, ya mere a ga-agbanyụrịrị nlele ogologo ọkọlọtọ n’ime decoder.
- Tụgharịa mkpụrụokwu Bech32m 5-bit ka ọ bụrụ bytes ọkọlọtọ 8-bit.

### Nzọụkwụ 2: Mee F4Jumble azụ
F4Jumble bụ netwọk Feistel nwere gburugburu 4, nke e wuru n’elu BLAKE2b:
- **Ogologo ọkara aka ekpe:** bytes `min(64, floor(length / 2))`. Oke 64 bytes kwekọrọ n’ogo mmepụta kacha elu nke BLAKE2b. Ọkara aka nri nwere data fọdụrụ.
- **Ọrụ hash:** Na-agbanwe n’etiti G na H site na iji aha personalization edobere (`UA_F4Jumble_G` na `UA_F4Jumble_H`).
- **Usoro gburugburu:** Encoding n’ihu na-agba G(0) → H(0) → G(1) → H(1). Ịtụgharị ya azụ (iwepụ ngwakọta) na-agba H(1) → G(1) → H(0) → G(0).
- **Nlele oke:** Jụ ntinye ndị gafere oke nha data ZIP-316.

### Nzọụkwụ 3: Wepụ padding ma nyochaa HRP
Tupu agwakọta ya, encoder na-agbakwunye bytes 16 nwere HRP, ma tinye efu dị ka padding.
- Wepụ bytes 16 ikpeazụ mgbe iwepụchara ngwakọta.
- Gosi na HRP e tinyere n’ime ya dabara na netwọk a tụrụ anya ya (`u` ma ọ bụ `utest`). Nke a na-egbochi ka anabata Adreesị akpa ego testnet na mainnet n’amaghị ama.

### Nzọụkwụ 4: Wepụta ndị nnata
Data fọdụrụ nwere ntinye `(typecode, length, content)`, ebe a na-echekwa typecode na ogologo dị ka ọnụọgụ compact-size (otu byte maka obere uru). Typecode ndị nnata a maara:

| Typecode | Ụdị onye nnata       | Ogologo ọdịnaya |
| :------- | :------------------ | :------------- |
| `0x00`   | Oha (P2PKH) | bytes 20       |
| `0x01`   | Oha (P2SH)  | bytes 20       |
| `0x02`   | Sapling             | bytes 43       |
| `0x03`   | Orchard             | bytes 43       |

E wezụga ndị a, ZIP-316 debere akụkụ abụọ ọzọ maka ndakọrịta n’ọdịnihu:

- **`0xC0`–`0xDF` (metadata nke na-adịghị mkpa ka a ghọta):** ndị na-eji ya ga-eleghara ihe metadata ha na-amaghị n’akụkụ a anya.
- **`0xE0` na `0xE1` (metadata oge ngafe nke e kenyere nke a ga-aghọta):** ndekọ ZIP-316 dị ugbu a kenyere ndị a ka ha bụrụ ịdị elu na oge ngafe nke Adreesị akpa ego. Ndị na-eji ya ga-aghọta ihe ndị a ma ọ bụ jụ Adreesị akpa ego ahụ.
- **`0xE2`–`0xFC` (metadata oge ngafe nke a na-aghaghị ịghọta ma e kenyebeghị):** ndị na-eji ya ga-ajụ Adreesị akpa ego ahụ ma ha zute ihe a na-amaghị n’akụkụ a.

Maka ụdị ndị nnata a maara, nyochaa na ogologo e encode-gharịrị dabara na ogologo ọdịnaya e depụtara maka ụdị ahụ. Maka ihe metadata, jiri ogologo compact-size e encode-gharịrị chọpụta ogologo ọdịnaya. Jụ ntinye ndị e bepụrụ ma ọ bụ bytes ọ bụla fọdụrụ n’azụ.

**Usoro ndị nnata a họọrọ.** Ozugbo a kọwachara Adreesị akpa ego nke ọma, e-akpa ego ma ọ bụ ngwá ọrụ ịkwụ ụgwọ kwesịrị ịhọrọ onye nnata kacha mma n’usoro a: Orchard, mesịa Sapling, mesịa nke Oha.

---

### Iwu mmanye ZIP-316 maka ịjụ Adreesị akpa ego

**Ịmecha decoding nke ọma apụtaghị na Adreesị akpa ego ziri ezi.** E-akpa ego Zcash nke gọọmentị na-ajụ Adreesị akpa ego ndị mebiri iwu ndị a n’ụzọ siri ike. Ngwá ọrụ webụ ga-ajụkwa ha iji gbochie ọdịda ịkwụ ụgwọ:

- **Enweghị ndị nnata nke e chebere echebe:** Adreesị akpa ego ahụ **ga** enwerịrị opekata mpe otu onye nnata Sapling ma ọ bụ Orchard. UA nwere naanị ndị nnata nke Oha ezighi ezi n’okpuru ZIP-316.
- **Typecode oyiri:** Ụdị onye nnata ọ bụla nwere ike ịpụta naanị otu ugboro.
- **Typecode na-edoghị n’usoro:** Ndị nnata ga-apụta n’usoro typecode na-arịgo nke ọma.
- **Ndị nnata nke Oha na-emegiderịta onwe ha:** UA nwere ike iburu P2PKH ma ọ bụ P2SH, ma **ọ gaghị eburu ha abụọ ma ọlị**.
- **Ntinye ma ọ bụ padding na-ezighi ezi:** Prefix netwọk na-ekwekọghị, data a bepụrụ, ma ọ bụ ogologo na-ekwekọghị ga-eme ka a jụ ya ozugbo.
- **Typecode a na-amaghị:** Ndị na-eji ya ga-eleghara ihe a na-amaghị anya, ewezuga ihe ndị dị n’akụkụ metadata nke a ga-aghọta (`0xE0`–`0xFC`), nke ha ga-ajụ ma ọ bụrụ na a maghị ha. N’ime ndekọ dị ugbu a, `0xE0` na `0xE1` bụ ụdị oge ngafe e kenyere, ebe `0xE2`–`0xFC` bụ ndị e kenyebeghị. N’agbanyeghị nke a, jụ Adreesị akpa ego ọ bụla na-emezughị iwu nkwado mmanye ndị dị n’elu, gụnyere ihe a chọrọ ka o nwee onye nnata Sapling ma ọ bụ Orchard.

---

### Omume kacha mma maka ndị mmepụta

- **Tụnyere ndị nnata a kọwara, ọ bụghị eriri ederede mbụ.** Buru ụzọ decode Adreesị akpa ego tupu ịlele nha anya.
- **Jiri ụlọ akwụkwọ ngwá ọrụ ndị a na-elekọta maka ihe ọ bụla na-ejikwa ego.** Kọmpaịlụ crates Rust nke gọọmentị (dịka `zcash_address`) ka ha bụrụ WebAssembly kama ibuga decoder JavaScript ndị e mere n’aka.
- **Kpachara anya maka parsers e ji aka dee.** Ọ bụrụ na i dee otu iji mụta ihe, were ya dị ka ọrụ mmụta ma nwalee ya megide nsonaazụ ule gọọmentị ndị dị n’okpuru tupu i tụkwasị ya obi n’ihe ọ bụla.

---

### Nkọwapụta gọọmentị na mmemme ntụaka

- **[ZIP-316: Adreesị jikọtara ọnụ na Viewing Keys](https://zips.z.cash/zip-0316)**
- **[zcash_address crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Nsonaazụ ule gọọmentị:**
  - [Nsonaazụ ule F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Nsonaazụ ule Adreesị jikọtara ọnụ](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Ajụjụ a na-ajụkarị

<FaqItem q="Ọ dị m mkpa inweta Adreesị akpa ego ọhụrụ mgbe Ironwood?">

Mba. ZODL na-ekwu na Adreesị akpa ego ndị dịbu adị anaghị agbanwe.

</FaqItem>

<FaqItem q="UA nwere ike inwe naanị onye nnata nke Oha?">

Ọ bụghị n’okpuru ntagharị 0. Ọ ga-enwerịrị opekata mpe otu onye nnata Sapling ma ọ bụ Orchard, UA nwekwara naanị ndị nnata nke Oha ezighi ezi.

</FaqItem>

<FaqItem q="Adreesị u1 m ọ̀ ga-akwụsị ịrụ ọrụ ma ọ bụrụ na a nabata ntagharị 2?">

ZIP ekwughị nke ahụ. Ntagharị 2 bụ ihe a na-atụpụta, ya mere ọ dịbeghị ihe gbanwere. Soro ZIP na ndetu mwepụta nke e-akpa ego gị.

</FaqItem>

<FaqItem q="Enwere m ike iji decoder Bech32m nkịtị decode UA?">

Mba. A na-agwakọta data a na-ebufe site na iji F4Jumble tupu encoding, ya mere ị ga-eji usoro ZIP 316 zuru ezu. Jiri ụlọ akwụkwọ ngwá ọrụ a na-elekọta maka ihe ọ bụla na-ejikwa ego.

</FaqItem>

---

## Nkọwa okwu

| Okwu | Ihe ọ pụtara |
| :----------------------- | :-------------------------------------------------------------------- |
| **Adreesị jikọtara ọnụ (UA)** | Otu eriri Adreesị akpa ego jikọtara ọtụtụ pool ndị nnata. |
| **Onye nnata** | Ụdị ebe a na-eziga Kwụọ ụhwọ (Oha, Sapling, ma ọ bụ Orchard). |
| **Bech32m** | Usoro nnọchite ederede a na-eji maka eriri UA. |
| **HRP** | Akụkụ a pụrụ ịgụ mmadụ ma ọ bụ prefix netwọk (`u` ma ọ bụ `utest`). |
| **F4Jumble** | Algọridim na-ekpuchi ozi nke a pụrụ ịtụgharị azụ, nke na-eme ka Adreesị akpa ego ghara imebi. |
| **Typecode** | Ọnụọgụ dị na ntinye nke ọ bụla na-akọwa ụdị onye nnata n’ime data a na-ebufe. |
| **Mgbanwe a na-achọghị** | Mgbanwe e mere na bytes Adreesị akpa ego n’enweghị ikike, nke a na-achọghị ka achọpụta. |

Hụkwa: [Viewing Keys](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Ihe onye nyocha block nwere ike ịhụ na Zcash](/zcash-tech/what-a-block-explorer-can-see)
