<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Halo

Halo bụ ụzọ e si egosi na e mere mgbakọ nke ọma n’ekpugheghị data dị n’azụ ya, nakwa n’enweghị emume nzuzo iji hazie sistemụ ahụ. Sean Bowe chọpụtara ya na Electric Coin Company, ma mmejuputa ya e ji arụ ọrụ, Halo 2, bụ usoro proof nke pool Orchard nke e chebere echebe nke Zcash.

## Na nkenke

- Halo bụ usoro proof zero-knowledge (zk-SNARK) nke na-achọghị trusted setup ma na-akwado recursion.
- Sean Bowe chọpụtara ya ([Halo akwụkwọ](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 bụ mmejuputa Rust.
- Zcash na-eji Halo 2 na pool Orchard, nke NU5 rụrụ ọrụ na May 31, 2022 (nke a na-eji naanị emefu kemgbe Ironwood, NU6.3).
- Isi mmalite ya bụ nke mepere emepe n’okpuru [MIT na Apache 2.0](https://github.com/zcash/halo2#readme).

## Ihe mere na 2026

Halo 2 nwere ihe omume nchekwa mbụ ya dị mkpa na 2026. Na May 29, ndị nyocha chọtara ahụhụ soundness n’ime sekit Orchard: e nwere constraint na-efu n’ime gadget na-eme mgbakọ scalar nke variable-base (CVE-2026-54496). N’echiche, nke a nwere ike ime ka onye na-enye proof n’ụzọ aghụghọ mepụta proof yiri nke ziri ezi, nke gaara emepụta ma ọ bụ zuru uru dị n’ime pool Orchard. Ahụhụ a dị kemgbe NU5 rụrụ ọrụ na 2022. Enweghị ihe akaebe na e jiri ya wakpo sistemụ ahụ.

- **June 2:** soft fork mberede kwụsịrị Azụmahia Orchard.
- **June 3:** [NU6.2](/zcash-tech/nu6-2) doziri sekit ahụ (`halo2_gadgets` 0.5.0 na `orchard` 0.14.0) ma mee ka Orchard rụọ ọrụ ọzọ.
- **July 28:** [Ironwood (NU6.3)](/zcash-tech/ironwood) gbakwunyere pool ọhụrụ, ma Orchard ghọrọ nke a na-eji naanị emefu.

Ndụmọdụ nchekwa e bipụtara na-akọwa constraint na-efu n’otu gadget sekit. Ọ na-ekwukwa na turnstile kpachiri oke mbibi ahụ, ebe ọ na-amachi uru ole nwere ike isi na pool pụọ. Na July 2026, zkSecurity bipụtara [nyocha](https://reports.zksecurity.xyz/reports/zcash-orchard/) nke koodu e doziri (orchard 0.14.0 na halo2_gadgets 0.5.0), nke Tachyon Foundation nyere iwu, akụkọ ya kwukwara na ihe ndị a chọpụtara anaghị emetụta nchekwa protocol Orchard e tinyere n’ọrụ.

## Ihe mere Halo ji dị mkpa

### Enweghị trusted setup

Pool Zcash ndị mbụ jiri usoro proof (BCTV14 maka Sprout, Groth16 maka Sapling) ndị chọrọ emume otu ugboro iji mepụta paramita ọha. Ọ bụrụ na mmadụ debere ihe nzuzo dị n’azụ paramita ndị ahụ, nke a na-akpọ …ihe mkpofu na-egbu egbu… (toxic waste), onye ahụ gaara emepụta proof aghụghọ. E ji nlezianya mee emume ndị ahụ, mana ha ka chọrọ ka onye ọ bụla tụkwasị obi na e bibiri ihe nzuzo ahụ.

Halo na-ewepụ usoro ahụ. Enweghị emume, enweghịkwa ihe nzuzo, ya mere ọ dịghị ihe a ga-ebibi, ọ dịghịkwa ihe ize ndụ a ga-emegharị n’oge nkwalite na-esote.

### Recursion

Ịchịkọta proof n’ụzọ recursion pụtara na otu proof nwere ike ịgba akaebe maka proof ndị ọzọ, nke mere na ọtụtụ ọrụ e nyochara na-adị n’ime otu proof dị nta nke dị ngwa ịlele. Tupu Halo, nke a chọrọ trusted setup ma ọ bụ nnukwu mgbakọ.

Usoro bụ isi nke Halo bụ **nested amortization**: ọ na-akụkọta ọtụtụ ihe atụ nke nsogbu siri ike ugboro ugboro n’ime usoro okirikiri nke elliptic curves, ka proof wee nwee ike ịtụgharị uche banyere onwe ha nke ọma.

Otu ụzọ isi were ya n’anya: stampụ ọhụrụ ọ bụla na-akwado nchịkọta stampụ ndị dị n’okpuru ya, ya mere ịlele nke ikpeazụ ezuola iji tụkwasị nchịkọta ahụ dum obi.

## Otu Halo 2 si arụ ọrụ

Halo 2 na-eme ka echiche Halo ghọọ ọbá akwụkwọ Rust bara uru, nke e ji akụkụ atọ wuo:

1. **Atụmatụ polynomial commitment** (arụmụka inner product). Ọ na-eme ka onye na-enye proof nwee ike commitment na polynomial site n’iji uru dị mkpirikpi, ma mesịa gosi ihe polynomial ahụ na-enye n’ebe ndị verifier họọrọ.
2. **Usoro proof ụdị PLONK.** Ọ na-enye ndị na-emepụta ya ọtụtụ ohere iji wuo mmejuputa dị irè maka mkpa ngwa.
3. **Atụmatụ nchịkọta.** A na-etinye proof ọhụrụ ọ bụla n’ime ihe a na-akpọ accumulator, mgbakwunye ọ bụla na-atụgharị uche banyere ọnọdụ nke bu ya ụzọ. Ịlele accumulator dị ugbu a na-enyocha proof niile ndị bu ya ụzọ site n’iji induction.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Ebe a na-eji Halo

**Zcash.** Pool Orchard nke e chebere echebe na-eji Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) dabeere na data na-ebu proof, bụ usoro recursion nke Halo mere ka ọ baa uru, iji mee ka nyocha too.

**Ọrụ ndị ọzọ.** Isi mmalite Halo 2 bụ nke mepere emepe n’okpuru MIT na Apache 2.0, ya mere onye ọ bụla nwere ike iwukwasị ya. Na 2021, Electric Coin Company kwupụtara nkwekọrịta ya na Protocol Labs, Filecoin Foundation na Ethereum Foundation iji nyochaa nyocha na mmepe Halo ([ọkwa ọkwa](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Ibe a edepụtaghị ọrụ ndị na-eji ya taa.

## Mmejọ ndị a na-emekarị

| Ihe a na-ekwenyekarị | Ihe bụ eziokwu |
| --- | --- |
| "Halo bụ nkwalite nke ga-eme n’ọdịnihu nke Zcash na-echere." | Orchard na-arụ ọrụ na Halo 2 kemgbe NU5 na 2022. |
| "Ahụhụ Orchard nke 2026 bụ ntụpọ dị na Halo n’onwe ya." | Ndụmọdụ nchekwa ahụ na-akọwa constraint na-efu n’otu gadget nke sekit Orchard. E doziri ya na NU6.2, enweghịkwa ihe akaebe na e jiri ya wakpo sistemụ ahụ. |
| "Halo 2 na akwụkwọ Halo bụ otu ihe." | Akwụkwọ ahụ na-akọwa nested amortization. Halo 2 bụ mmejuputa Rust, nke nwere atụmatụ nchịkọta na mgbakọ ụdị PLONK. |

## Ibe ndị metụtara ya

- [zk-SNARKs](/zcash-tech/zk-snarks): teknụzụ izugbe nke Halo so na ya
- [NU6.2](/zcash-tech/nu6-2) na [Ironwood](/zcash-tech/ironwood): ndozi ahụ na pool ọhụrụ e mepụtara mgbe ahụhụ Orchard gasịrị
- [The Turnstile](/zcash-tech/the-turnstile): otu uru si agafe n’etiti pool dị iche iche n’okpuru nyocha
- [Project Tachyon](/zcash-tech/project-tachyon): ọrụ scaling e wuru n’elu data na-ebu proof
- [Zcash Akụ nke e chebere echebe](/zcash-tech/zcash-shielded-assets): ndọtị nke Orchard

## Mụtakwuo

- [Nkọwa teknụzụ: Halo na Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Nkọwa Sean Bowe na Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Okwu mmalite banyere ZKP na Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 na Daira na str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Nchịkọta nke PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Akwụkwọ ntụaka**

- [Akwụkwọ Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 na GitHub](https://github.com/zcash/halo2)
- [Akụrụngwa Halo 2](https://github.com/mhchia/awesome-halo2)
- [Ndụmọdụ nchekwa GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), n’ihe e dere maka mwepụta orchard 0.14.0
- [Nyocha Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, July 2026
