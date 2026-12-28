# Zero to Zero Knowledge: Ebe Mgbakọ E Tụkwasịrị Obi (TEEs)

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Ebe Mgbakọ E Tụkwasịrị Obi (Trusted Execution Environment, TEE) bụ mpaghara e chebere n'ime processor ebe koodu nwere ike ịrụ ọrụ na data nke akụkụ ndị ọzọ nke igwe ahụ, gụnyere onye nwe ya na sistemụ arụmọrụ, na-enweghị ike ịgụ. Ụfọdụ blockchain na-eji TEEs nweta Nzuzo. Zcash anaghị eji ha: ọ na-adabere na proof zero-knowledge. Ibe a na-akọwa otú TEEs si arụ ọrụ, ebe blockchain na-eji ha, na ihe ndị a na-ahapụ iji ha.

## Ihe mere e ji ejikọta blockchain na TEEs

Teknụzụ abụọ a nwere ike dị iche iche na-emegide onwe ha:

| | Blockchain | TEE |
|---|---|---|
| Ịdị na-arụ ọrụ na idobe ọnọdụ | Ee | Mba: enclave anaghị edobe ọnọdụ nke ya |
| Nyocha ọha nke ọnọdụ dum | Ee | Mba |
| Mgbakọ nzuzo siri ike | Nwere oke | Ee |

Nhazi jikọtara ha nwere ike ime mgbakọ nzuzo n'ime enclaves, ebe chain na-edobe ọnọdụ na ndekọ ọha.

## Otú TEE si arụ ọrụ

- **Enclave.** A na-ezo koodu na data dị n'ime enclave n'ime ebe nchekwa, a na-emeghekwa ya naanị n'ime processor.
- **Nkwenye dịpụrụ adịpụ.** Enclave nwere ike igosi ndị nọ n'ebe dị anya na ọ bụ ngwaike nchebe n'ezie, na ngwa a tụrụ anya ya na-arụ ọrụ, nakwa na emetụbeghị ya aka. Nkwenye a na-adabere na igodo nzuzo ngwaike ahụ ji, nke a na-apụghị ịgụ site n'èzí.
- **Ichekwa data n'enweghị nsogbu.** Ebe enclave enweghị ebe nchekwa na-adịgide adịgide, ọ na-eji igodo e si na CPU nweta ezobe data tupu o chekwaa ya n'èzí. Ọ bụ naanị otu sistemụ ahụ nwere ike imeghe ya.

## Ihe atụ na blockchain

**Secret Network** bụ chain Cosmos SDK nke ndị na-akwado ya na-arụ Intel SGX enclaves. A na-ahazi Azụmahia n'ime enclaves, a na-emeghekwa data naanị n'ebe ahụ, ya mere nkwekọrịta nwere ike iji data ntinye, data mmepụta na ọnọdụ ndị e zoro ezo rụọ ọrụ. A na-edobe mkpụrụ izo-ezo consensus n'ime TEE nke onye nkwado ọ bụla, nkwekọrịta na-ejikwa igodo izo-ezo pụrụ iche.

**Oasis Network** na-enye smart contract nzuzo site na Sapphire ParaTime. Data e zoro ezo na-abanye na TEE ya na nkwekọrịta ahụ, a na-emeghe ma hazie ya n'ebe ahụ, ma ezobeghachi ya tupu ọ pụọ.

## TEEs na igodo ndị na-akwado netwọkụ

Ndị na-akwado proof-of-stake ga-edobe igodo mbinye aka ha na nzuzo, nọrọ n'ịntanetị, ma zere ịbanye ozi na-emegiderịta onwe ha, nke nwere ike ibute ibelata ego ha. TEE nwere ike ijide ma jiri igodo ndị ahụ n'emeghị ka ha pụta n'ụdị ederede a pụrụ ịgụ, nke a bụ otu ihe mere TEEs ji apụta na nhazi proof-of-stake.

## Ihe mgbochi na ihe ize ndụ

Nzuzo dabere na TEE na-adaberekwa n'ịtụkwasị onye na-ere chip na ngwaike obi. A nwalela ntụkwasị obi a:

- **Mwakpo site n'akụkụ na mwakpo anụ ahụ.** Ndị nchọpụta ewepụtala ihe nzuzo n'ime TEEs ugboro ugboro. N'ọnwa Ọktoba 2025, mwakpo *TEE.Fail* gosiri na, site n'itinye ngwaọrụ ahaziri iche n'etiti processor na ebe nchekwa DDR5, onye mwakpo nwere ohere anụ ahụ nwere ike wepụ igodo na Intel SGX na TDX, nakwa na AMD SEV-SNP. Igodo nkwenye e wepụtara nwere ike ime ka onye mwakpo mee ka ngwaike nchebe adịgboroja dị ka nke bụ eziokwu. Lee [Akụkọ The Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Ọnọdụ ndị na-ere ngwaike.** Intel na AMD ekwuola na mwakpo anụ ahụ abụghị ihe ngwaahịa ndị a na-echebe megide ya. Ndị nchọpụta kwuru na ha ahụghị ihe akaebe na e ji mwakpo ahụ mee ihe n'ezie.
- **Ihe nke a pụtara.** TEE kacha sie ike megide ndị mwakpo dịpụrụ adịpụ. Onye na-arụ node nke nwere ohere anụ ahụ na igwe ahụ bụ ụdị ihe iyi egwu dị iche.

## Ntụnyere na Zcash

| | Nzuzo dabere na TEE | Zcash pool ndị e chebere echebe |
|---|---|---|
| Ebe Nzuzo si abịa | Ikewapụ ngwaike | proof zero-knowledge |
| Ihe ị ga-atụkwasị obi | Onye na-ere chip, nkwenye na nchekwa anụ ahụ nke nodes | Usoro nzuzo na mmejuputa protocol |
| Data ndị na-akwado netwọkụ pụrụ ịhụ | A na-emeghe ya n'ime enclaves | Ha enweghị ike ịnweta ya: ndị na-akwado netwọkụ na-enyocha proofs naanị |
| Ọ bụrụ na ngwaike agbajie | Enwere ike ikpughe data | Ọ naghị emetụta |

Na Zcash, a na-agbasa Azụmahia ndị e chebere echebe ma nyochaa ha n'ihu ọha, proof anaghị ekpughe ihe ọ bụla karịa na Azụmahia ahụ ziri ezi. Zcash Shielded Assets na-agbaso otu usoro ahụ.

## Zcash na proof of stake

Zcash nchọpụta banyere proof of stake ewepụtala [Crosslink](/zcash-tech/crosslink-protocol), protocol ngwakọ a tụrụ aro nke na-agbakwunye oyi akwa nkwenye ikpeazụ proof-of-stake na chain proof-of-work nke Zcash. Lee ibe ahụ maka nhazi ya na ọnọdụ ọ dị ugbu a.

## Ihe ọzọ a ga-agụ

- [Crosslink Protocol](/zcash-tech/crosslink-protocol)
- [The Hacker News: Mwakpo akụkụ TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro dum
