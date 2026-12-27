# Zero to Zero Knowledge: Ọrụ Hash

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Usoro a na-akọwa ihe ndị bụ ntọala nke usoro na-echekwa Nzuzo (privacy). Akụkụ 1 bụ ọrụ hash (hash function), ngwá ọrụ bụ isi nke cryptography nke blockchains na-eji ejikọ blocks, tinye data n'ime commitment ma wepụta igodo. Ibe ndị sochirinụ n'usoro a na-adabere n'àgwà ndị akọwara ebe a.

## Ihe ọrụ hash na-eme

Ọrụ hash na-anabata ntinye nke ogologo ọ bụla, wee mepụta nsonaazụ nwere ogologo a kapịrị ọnụ.

| Okwu | Ihe ọ pụtara |
|---|---|
| Ozi | Ntinye a ga-etinye na hash |
| Ọrụ hash | Algọridim na-ahazi ntinye ahụ |
| Uru hash (digest) | Nsonaazụ nwere ogologo a kapịrị ọnụ |

Gbanwee otu mkpụrụedemede n'ime ntinye ahụ, nsonaazụ ya agbanwezie kpamkpam. Ị nwere ike ịnwale nke a site na [ngwá ọrụ hash dị n'ịntanetị](https://cryptii.com/pipes/hash-function): tinye ederede ọ bụla ma tụnyere nsonaazụ algọridim dị iche iche.

## Àgwà nke ọrụ hash cryptographic

| Àgwà | Ihe ọ pụtara |
|---|---|
| Deterministic | Otu ntinye na-enye otu nsonaazụ mgbe niile |
| Na-eguzogide pre-image (otu ụzọ) | Ọ bụrụ na e nyere gị uru hash, ọ gaghị ekwe omume ịchọta ntinye na-emepụta ya |
| Na-eguzogide second pre-image | Ọ bụrụ na e nyere gị otu ntinye, ọ gaghị ekwe omume ịchọta ntinye ọzọ nwere otu hash |
| Na-eguzogide collision | Ọ gaghị ekwe omume ịchọta ntinye abụọ dị iche iche nwere otu hash |

A na-enyocha ọrụ hash n'ezie dabere n'àgwà ndị a. Mgbe otu ọrụ kwụsịrị igosi otu n'ime ha n'ọrụ, e kwesịghị iji ya maka nchekwa.

## Ọrụ hash ndị a na-ejikarị

| Ọrụ | Ndetu |
|---|---|
| SHA-256 (ezinụlọ SHA-2) | Bitcoin na-eji ya; a na-ejikwa ya ebe niile |
| SHA-3 (Keccak) | Ọkọlọtọ NIST kacha ọhụrụ, e wuru ya n'ụzọ dị iche na SHA-2 |
| BLAKE2b | Ọ na-adị ngwa ma dịkwa nchebe. Zcash na-eji ya, dịka ọmụmaatụ n'ịmepụta igodo [ZIP 32](https://zips.z.cash/zip-0032) na ihe nchọpụta Azụmahia 244 [ZIP](https://zips.z.cash/zip-0244). Lee [blake2.net](https://www.blake2.net) |
| MD5 | **Agbajiela ya.** Collisions nwere ike ime n'ezie, ya mere e kwesịghị iji ya maka nchekwa. Ọ ka dị naanị dị ka checksum ngwa ngwa nke na-abụghị maka nchekwa |

## Ebe a na-eji ọrụ hash

### Nyocha iguzosi ike n'ezi ihe

Checksum na-enye gị ohere ikwenye na agbanwebeghị ma ọ bụ mebie faịlụ. Mgbe ị na-ebudata ngwanrọ e-akpa ego, iji tụnyere hash e bipụtara na hash nke faịlụ gị na-egosi ma hà dakọtara.

### Osisi Merkle

Osisi Merkle (hash) na-akanye akwụkwọ ọ bụla site na hash nke data block, alaka nke ọ bụla sitekwa na hash nke ụmụ ya. Mgbọrọgwụ ya bụ commitment dị mkpirikpi maka data niile: enwere ike iji ụzọ hash dị mkpirikpi gosi na akwụkwọ ọ bụla so na ya. Osisi Merkle na-enyere ndị ọgbọ nọ na netwọk aka ịlele na agbanwebeghị data ha nwetara.

### Osisi commitment nke note Zcash

Pools nke ndị e chebere echebe na-echekwa commitments nke note ha n'ime osisi Merkle. Onye na-emefu ego na-eji zero-knowledge proof gosi na note ya bụ otu n'ime akwụkwọ osisi ahụ, n'ekpugheghị nke ọ bụ. A na-eji hashes e mere ka ọ dị ọnụ ala ịlele n'ime proofs wuo osisi ahụ: hashes Pedersen na Sapling na Sinsemilla na Orchard. Nzuzo na-esite na commitments na proof; osisi ahụ bụ ihe a na-elele proof megide ya.

### Hash nke blocks

N'ime chains ụdị Bitcoin, isi block ọ bụla nwere hash nke block bu ya ụzọ, mgbọrọgwụ Merkle nke Azụmahia ndị dị na block ahụ, akara oge, ebumnuche ihe isi ike na nonce. A na-etinye SHA-256 ugboro abụọ n'isi ahụ iji nweta hash ya. Ịgbanwe block ọ bụla gara aga ga-agbanwe hash niile sochirinụ, nke a bụkwa ihe na-eme ka chain ghara ịgbanwe n'ọrụ.

### Proof of work: Equihash

Ịgwụputa Zcash na-eji Equihash, algọridim proof-of-work nke siri ike n'ihe gbasara ebe nchekwa, nke e wuru n'elu nsogbu ụbọchị ọmụmụ e mere ka ọ gbasaa. Lee [Equihash: Proof-of-Work na-enweghị atụ nke dabeere na Nsogbu Ụbọchị Ọmụmụ E Mere Ka Ọ Gbasaa](https://eprint.iacr.org/2015/946).

## Ọgụgụ ndị ọzọ

- [Ọrụ hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro ahụ dum
