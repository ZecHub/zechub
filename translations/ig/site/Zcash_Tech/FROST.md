<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST na-enye ohere ka otu ndị mmadụ na-eketa njikwa otu igodo. Onye ọ bụla na-ejide otu ibe, ọ dịkwa mkpa ka ọnụọgụ ndị a kapịrị ọnụ n'ime ha (dịka ọmụmaatụ 3 n'ime 5 ọ bụla) jikọọ aka iji bịanye aka. Ihe na-esi na ya pụta bụ otu signature nkịtị, ya mere onye ọ bụla na-ele netwọk anya enweghị ike ịmata na ihe karịrị otu onye tinyere aka.

## N'otu nlele anya

| | |
|---|---|
| **Aha zuru ezu** | Flexible Round-Optimised Schnorr Threshold signatures |
| **Ndị mepụtara ya** | Chelsea Komlo (Mahadum Waterloo, Zcash Foundation) na Ian Goldberg (Mahadum Waterloo) |
| **Ihe ọ bụ** | Otu protocol signature nke threshold na mmepụta igodo ekesara (DKG) |
| **Agba** | Ịbịanye aka n'agba abụọ, ma ọ bụ otu agba na ọkwa nhazi mbido |
| **Nsonaazụ** | Otu signature Schnorr, ya mere Azụmahia (transaction) na-adị ka nke nkịtị |
| **Ụkpụrụ** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Juun 2024 |
| **Na Zcash** | Njikwa ekesara nke ikike imefu nke ZEC nke e chebere echebe (shielded), maka nchekwa, escrow, ọrụ ndị na-abụghị nke ndị nlekota (non-custodial) na Zcash Shielded Assets (ZSA) |

## Mmalite: signature Schnorr

Otu signature dijitalụ Schnorr bụ usoro algọridim atọ: `KeyGen`, `Sign` na `Verify`. Uru ha kachasị mkpa ebe a bụ na mgbe ọtụtụ igodo bịanyere aka n'otu ozi ahụ, enwere ike ijikọ signature ndị ahụ ọnụ ka ha bụrụ otu. Nke ahụ nwere ike ibelata Kwụọ ụhwọ (payment) multisig na Azụmahia ndị ọzọ nke ọtụtụ ndị sonyere na ya nke ukwuu.

## Ihe FROST na-agbakwụnye

FROST bụ ụdị threshold nke atụmatụ Schnorr. N'ọnọdụ threshold, ọnụọgụ ndị bịanyere aka a kapịrị ọnụ, ndị nke ọ bụla na-ejide otu òkè nke igodo nzuzo nkekọrịta, ga-ejikọ aka iji bịanye aka. Ịjikọ aka na-ewe agba netwọk, nke na-ewute mgbe òkè ndị ahụ dị n'ime ngwaọrụ ndị nwere oke ma ọ bụ mgbe netwọk adịghị akwụsi ike. FROST na-ebelata ụgwọ ahụ:

- **Agba ole na ole.** Ọ na-agba dị ka protocol nwere agba 2, ma ọ bụ dị ka otu agba ịbịanye aka mgbe ọkwa nhazi mbido gasịrị.
- **Ịbịanye aka n'otu oge.** Ọnụọgụ na-enweghị njedebe nke ọrụ ịbịanye aka nwere ike ịgba n'otu oge n'enweghị nsogbu, ekele maka usoro nke na-echebekwa megide mwakpo ịgha ụgha.
- **Njikwa omume ọjọọ.** Protocol ahụ nwere ike ịkwụsị mgbe onye sonyere mere omume ọjọọ, a na-achọpụta onye ahụ ma wepụ ya n'ọrụ ndị ga-abịa n'ihu.
- **Nchekwa egosipụtara.** [Akwụkwọ ahụ](https://eprint.iacr.org/2020/852.pdf#page=16) na-egosi nchekwa megide mwakpo ozi a họpụtara, na-eche na nsogbu discrete logarithm siri ike na onye mmegide na-achịkwa ndị sonyere na-erughị threshold.

Vidiyo: [Gịnị bụ Signature nke Threshold? Chelsea Komlo na Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Otu ọ si arụ ọrụ

1. **Mmepụta igodo.** Ndị sonyere *n* na-agba protocol mmepụta igodo ekesara (DKG) iji mepụta otu igodo nkwenye nkekọrịta. Onye ọ bụla na-enweta òkè igodo nzuzo na òkè igodo nkwenye ọha.
2. **Ịbịanye aka.** Ndị sonyere *t* ọ bụla n'ime *n* na-agba protocol ịbịanye aka nke threshold wee mepụta ọnụ otu signature Schnorr ziri ezi.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Ntụnyere atụ

FROST dị ka igbe nchekwa nke na-emepe naanị mgbe ndị ji igodo ikike zuru ezu tụgharịrị igodo ha ọnụ. Ọ bụghị onye ọ bụla ji igodo ka a chọrọ, naanị ọnụọgụ a kapịrị ọnụ, dịka 3 n'ime 5 ọ bụla. Ozugbo o meghere, onye nlele n'èzí enweghị ike ịmata ndị ji igodo bịara, ma ọ bụ na ihe karịrị otu onye tinyere aka. N'otu ụzọ ahụ, otu ndị mmadụ nwere ike jikọọ aka inye ikike Azụmahia Zcash ebe netwọk na-ahụ naanị otu signature dị ka nke nkịtị.

## Ntụle miri emi

### Mmepụta igodo (DKG)

Ọkwa a na-emepụta òkè igodo nzuzo na-adịte aka na otu igodo nkwenye nkekọrịta, ndị sonyere *n* na-agbakwa ya.

- FROST dabere na DKG nke Pedersen (GJKR03), nke na-eji nkekọrịta ihe nzuzo nke Shamir na nkekọrịta ihe nzuzo nke Feldman a na-enyocha dị ka subroutine.
- Onye sonyere ọ bụla na-ezigakwa zero-knowledge proof nke ihe nzuzo nke ya, nke bụ n'onwe ya signature Schnorr. Nke a na-echebe megide mwakpo igodo aghụghọ mgbe *t* ≥ *n*/2.
- N'ikpeazụ, otu igodo nkwenye nkekọrịta `vk` na-adị. Onye sonyere ọ bụla Pᵢ na-ejide òkè nzuzo na-adịte aka `(i, skᵢ)` na òkè igodo nkwenye `vkᵢ = skᵢ·G`. Ndị ọzọ na-eji `vkᵢ` lelee òkè signature nke Pᵢ, ndị nọ n'èzí na-eji `vk` nyochaa signature sitere n'otu ahụ.

### Ịbịanye aka nke threshold

Ọkwa a na-eji nkekọrịta ihe nzuzo additive na ngbanwe òkè mepụta nonce nke signature ọ bụla na-enweghị mmekọrịta ọzọ. Ọ na-ejikwa usoro njikọ igbochi mwakpo ịgha ụgha amaara ama na-enweghị igbochi ịrụ ọrụ n'otu oge.

**Nhazi mbido (otu ugboro, a na-ejighachi ya n'ọtụtụ signature).** Onye sonyere ọ bụla na-akwadebe ọnụọgụ a kapịrị ọnụ nke ụzọ abụọ nke isi ihe elliptic curve (EC) maka ojiji ọzọ.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**Agba 1 nke ịbịanye aka.** Onye sonyere ọ bụla Pᵢ na-emepụta ụzọ abụọ nonce nzuzo `(dᵢ, eᵢ)` na isi ihe EC kwekọrọ `(Dᵢ, Eᵢ)`, wee zipụ isi ihe ndị ahụ nye onye ọ bụla ma chekwaa ụzọ abụọ ọ natara.

**Agba 2 nke ịbịanye aka.** Nke a bụ ọrụ nke ndị sonyere *t* n'ime *n* na-ejikọ aka iji mepụta signature. Usoro ya bụ isi bụ nkekọrịta ihe nzuzo additive *t*-n'ime-*t*, nke na-egbochi ịgha ụgha n'ihi na ndị na-awakpo enweghị ike ijikọ òkè signature n'ofe ọrụ ịbịanye aka dị iche iche, ma ọ bụ gbanwee usoro ndị bịanyere aka ma ọ bụ isi ihe ndị e bipụtara.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

Mgbe agbakọrọ ihe ịma aka `c`, onye sonyere ọ bụla na-agbakọ nzaghachi `zᵢ` site na nonce ya ndị e jiri otu ugboro na òkè ya na-adịte aka (òkè Shamir nke ogo *t*−1 nke igodo otu ahụ), wee zipụ `zᵢ`.

Gụọ [akwụkwọ zuru ezu](https://eprint.iacr.org/2020/852.pdf).

## FROST n'ime ecosystem buru ibu

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** wuru ụdị nke ya maka usoro ịbịanye aka nke threshold ya. Ọ na-ewepụ ọrụ onye na-achịkọta signature, ya mere onye sonyere ọ bụla na-enyocha ọrụ ndị ọzọ, ma na-edochi ọkwa nhazi mbido nke otu ugboro site n'agba ịbịanye aka nke atọ.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** bụ ihe mkpuchi gburugburu atụmatụ threshold dịka FROST, nke a tụrụ aro maka [Liquid sidechain](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Ọ na-ekwe nkwa na ìgwè ndị bịanyere aka n'eziokwu ga-enweta signature ziri ezi mgbe niile, ọbụlagodi mgbe e nwere ndị bịanyere aka na-akpata nsogbu na latency netwọk dị nnukwu.
- **IETF.** E bipụtara ụdị agba abụọ ahụ dị ka [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) na Juun 2024, mgbe e nyochachara ya na IRTF Crypto Forum Research Group. Nke ahụ na-eme ka ọ bụrụ atụmatụ ahaziri ahazi nke ngwanrọ, ngwaọrụ ngwaike na ọrụ nwere ike itinye n'ọrụ.

## Ihe ọ pụtara maka Zcash

FROST na-enye ohere ka ọtụtụ ndị, n'ebe dị iche iche, jikọọ aka na-achịkwa ikike imefu nke ZEC nke e chebere echebe. Ọ dịghị otu onye na-ejide igodo dum, Azụmahia ahụ na-adịkwa ka Azụmahia ọ bụla ọzọ nke e chebere echebe. Nke ahụ na-edobe nguzogide siri ike megide nsochi Kwụọ ụhwọ ma na-ebelata data blockchain dị maka nyocha.

Ọ na-akwado ndị na-enye escrow, Ebe nchekwa ego (treasury) nke DAO na nke otu, ndị nlekota na ọrụ ndị ọzọ na-abụghị nke ndị nlekota. Ọ dabakwara nke ọma maka ijikwa ikike imefu na iwepụta ihe gburugburu Zcash Shielded Assets (ZSA).

Maka mgbe ị ga-eji ya, mgbanwe ndị dị na ya na ngwá ọrụ ndị na-akwado ya, gụọ [FROST & Nchekwa Threshold](/zcash-tech/frost-threshold-custody). Maka ntuziaka aka n'aka, lee ntuziaka [Zkool multisig](/guides/zkool-multisig) na [YWallet FROST demo](/guides/ywallet-frost-demo).

## Mmejọ ndị a na-emekarị

- **Ịgbagwoju FROST anya na multisig on-chain ọdịnala**. Multisig ọdịnala nwere ike ikpughe ọtụtụ ndị bịanyere aka ma ọ bụ ọtụtụ signature na on-chain. FROST na-emepụta otu signature Schnorr achịkọtara ọnụ, ya mere Azụmahia enweghị ike ịmata ọdịiche ya na Azụmahia nwere otu signature.
- **Iche na ndị na-erughị threshold nwere ike ịbanye aka**. Naanị ọnụọgụ threshold (t-n'ime-n) nke ndị sonyere na-emekọ ihe ọnụ nwere ike imepụta signature ziri ezi; otu ọ bụla nta karịa enweghị ike.
- **Iche na FROST na-ezo ihe niile n'èzí chain**. FROST na-echebe signature dị na on-chain, mana nhazi n'etiti ndị bịanyere aka ka na-eme n'èzí chain ma chọọ njikwa Nzuzo (privacy) na nchekwa nke ya.

## Peeji ndị metụtara ya

- [FROST & Nchekwa Threshold](/zcash-tech/frost-threshold-custody): mgbe ị ga-eji ya na ngwá ọrụ ndị na-akwado ya.
- [Halo](/zcash-tech/halo): usoro proof recursive na-enweghị ntụkwasị obi nke a na-eji na pool Orchard nke Zcash.
- [Viewing Keys](/zcash-tech/viewing-keys): Mpughe ahọpụtara (selective disclosure) maka Azụmahia ndị e chebere echebe.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): ebe FROST na-enyere aka ijikwa ikike imefu na iwepụta ihe.
- [Zcash Ndekọ e-akpa ego (wallet)](/zcash-tech/zcash-wallet-syncing): otu akụkụ isi ọzọ nke akụrụngwa Nzuzo nke Zcash.

## Mmụta ọzọ

- [Coinbase: Signature nke Threshold](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Nkekọrịta Ihe Nzuzo: nkọwa na ọmụmaatụ](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Vidiyo dị mkpụmkpụ gbasara Schnorr signature dijitalụ](https://youtu.be/r9hJiDrtukI?t=19)
