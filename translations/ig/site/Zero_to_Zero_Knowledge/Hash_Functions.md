# Zero to Zero Knowledge: Ọrụ Hash

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Usoro a na-akọwa ihe ndị bụ ntọala nke usoro na-echekwa nzuzo. Akụkụ 1 bụ ọrụ hash, ngwá ọrụ bụ isi n’ihe ọmụmụ nzuzo nke blockchain na-eji jikọta blocks, tinye nkwa na data, ma nweta igodo. Ibe ndị ọzọ dị n’usoro a na-adabere n’àgwà ndị a kọwara ebe a.

## Ihe ọrụ hash na-arụ

Ọrụ hash na-anata ntinye nke ogologo ọ bụla ma mepụta nsonaazụ nke ogologo a kapịrị ọnụ.

| Okwu | Ihe ọ pụtara |
|---|---|
| Ozi | Ntinye a ga-eme hash |
| Ọrụ hash | Algọridim na-ahazi ntinye |
| Uru hash (digest) | Nsonaazụ nke ogologo a kapịrị ọnụ |

Gbanwee otu mkpụrụedemede n’ime ntinye, nsonaazụ ya agbanwekwa kpamkpam. Ị nwere ike ịnwale nke a site na [ngwá ọrụ hash dị n’ịntanetị](https://cryptii.com/pipes/hash-function): tinye ederede ọ bụla ma tụnyere nsonaazụ algọridim dị iche iche.

## Àgwà ọrụ hash nzuzo

| Àgwà | Ihe ọ pụtara |
|---|---|
| Nke na-enye otu nsonaazụ mgbe niile | Otu ntinye ahụ na-enye otu nsonaazụ mgbe niile |
| Nke na-eguzogide ịchọta ntinye mbụ (otu ụzọ) | Ọ bụrụ na e nyere gị uru hash, ọ gaghị ekwe omume ịchọta ntinye ga-emepụta ya |
| Nke na-eguzogide ịchọta ntinye mbụ nke abụọ | Ọ bụrụ na e nyere gị otu ntinye, ọ gaghị ekwe omume ịchọta ntinye ọzọ nwere otu hash |
| Nke na-eguzogide nkukota | Ọ gaghị ekwe omume ịchọta ntinye abụọ dị iche iche nwere otu hash |

A na-enyocha ọrụ hash n’ezie site n’àgwà ndị a. Mgbe ọrụ hash kwụsịrị inwe otu n’ime ha n’ọrụ, ekwesịghị iji ya maka nchekwa.

## Ọrụ hash ndị a na-ejikarị

| Ọrụ | Ihe ndetu |
|---|---|
| SHA-256 (ezinụlọ SHA-2) | Bitcoin na-eji ya; a na-ejikwa ya ebe niile |
| SHA-3 (Keccak) | Ọkọlọtọ NIST kacha ọhụrụ, e wuru ya n’ụzọ dị iche na SHA-2 |
| BLAKE2b | Ọ na-adị ngwa ma dị nchebe. Zcash na-eji ya, dịka ọmụmaatụ na mwepụta igodo [ZIP 32](https://zips.z.cash/zip-0032) na NJR [ZIP 244](https://zips.z.cash/zip-0244). Lee [blake2.net](https://www.blake2.net) |
| MD5 | **Agbajiela.** Nkukota bara uru dị, ya mere a gaghị eji ya maka nchekwa. Ọ ka dị naanị dị ka checksum ngwa ngwa nke na-abụghị maka nchekwa |

## Ebe a na-eji ọrụ hash

### Nyocha iguzosi ike n’ezi ihe

Checksum na-enyere gị aka ikwenye na agbanwebeghị faịlụ ma ọ bụ mebie ya. Mgbe ị budatara sọftụwia e-akpa ego, ịtụnyere hash e bipụtara na hash nke faịlụ gị na-egosi ma ha hà nhata.

### Merkle osisi

Merkle osisi (hash) na-akanye akwụkwọ ọ bụla na hash nke data block, alaka ọ bụla kwa na hash nke ụmụ ya. Mgbọrọgwụ ya bụ commitment dị mkpirikpi maka data niile: enwere ike igosi na akwụkwọ ọ bụla so na ya site n’ụzọ dị mkpirikpi nke hashes. Osisi Merkle na-enyere ndị otu nọ na netwọk aka ịlele na agbanwebeghị data ha nwetara.

### Osisi commitment note Zcash

pool ndị nke e chebere echebe na-edobe commitments note ha n’ime osisi Merkle. Onye na-emefu ego na-egosi, site na proof nke zero-knowledge, na note ya bụ akwụkwọ dị n’osisi ahụ n’agwaghị nke ọ bụ. A na-ewu osisi ahụ site na hashes e mere ka ọ dị ọnụ ala ịlele n’ime proofs: hashes Pedersen na Sapling na Sinsemilla na Orchard. Nzuzo na-esite na commitments na proof; osisi ahụ bụ ihe a na-eji atụnyere proof ahụ mgbe a na-enyocha ya.

### Hash nke block

N’ime chains ụdị Bitcoin, isi block ọ bụla nwere hash nke block bu ya ụzọ, mgbọrọgwụ Merkle nke Azụmahia block ahụ, akara oge, ebumnuche ihe isi ike na nonce. A na-eme hash isi ahụ site na SHA-256 ugboro abụọ. Ịgbanwe block ọ bụla bu ụzọ ga-agbanwe hash niile sochiri ya, nke a bụ ihe na-eme ka chain ghara ịgbanwe n’omume.

### Proof of work: Equihash

Ịgwụputa Zcash na-eji Equihash, algọridim proof-of-work nke chọrọ nnukwu ebe nchekwa, nke e wuru n’elu nsogbu ụbọchị ọmụmụ a gbasawanyere. Lee [Equihash](/zcash-tech/equihash) maka etu egwuregwu mgbagwoju anya ahụ si arụ ọrụ na etu Zcash si eji ya. Lee [Equihash: Proof of Work Na-ejighị Igodo Ọha na Nzuzo, Nke Dabere na Nsogbu Ụbọchị Ọmụmụ A Gbasawanyere](https://eprint.iacr.org/2015/946).

## Ihe ndị ọzọ a ga-agụ

- [Ọrụ hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro ahụ dum
