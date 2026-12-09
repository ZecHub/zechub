# Zero to Zero Knowledge: Usoro Lelantus

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus bụ usoro Nzuzo [privacy] e webatara na 2019. Ọ wuru n’elu Zerocoin, Firo (nke a na-akpọbu Zcoin) jikwa ya mee Azụmahia on-chain nke nzuzo. Firo ewepụla Lelantus V1.0 n’ọrụ ma họrọ Spark, nke nọchiri ya. Ibe a na-akọwa echiche dị n’azụ Lelantus, ihe mere Firo ji dochie ya, na otú ha abụọ si tụnyere Zcash.

## Ọnọdụ

| Usoro | Ọnọdụ, dị ka Firo si kwuo |
|---|---|
| Lelantus V1.0 | Ewepụla ya n’ọrụ. Enweghịzi ike ime mint ọhụrụ. Oge e nyere iji weghachite mkpụrụ ego ndị mmadụ nwere tupu 18 January 2024 mechiri na block 1,223,500, ihe dị ka 20 December 2025. |
| Spark | Ọ nọ na mainnet kemgbe 18 January 2024. Ọ bụ usoro Azụmahia nke nzuzo nke Firo na-eji taa. |

Nkọwa na ụbọchị dị na ọkwa Firo: [Spark dị ugbu a](https://firo.org/2024/01/18/spark-is-live.html) na [Oge iweghachite Lelantus V1.0 na-emechi](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Ebe o si malite

Zcash na Firo malitere site n’ntọala dị iche iche. Zcash wuru n’elu usoro **Zerocash** na zk-SNARKs. Firo wuru n’elu **Zerocoin**, usoro Nzuzo ya agbanwewokwa n’usoro ndị a:

1. **Zerocoin**: nhazi mbụ; e mechara mebie njirimara ya nke na-egosi na ọ ziri ezi.
2. **Sigma**: wepụrụ trusted setup, ma kwe ka e mepụta naanị mkpụrụ ego nwere ọnụ ahịa ndị a kapịrị ọnụ.
3. **Lelantus**: wepụrụ ọnụ ahịa ndị a kapịrị ọnụ.
4. **Spark**: onye nọchiri Lelantus, nwere Adreesị nke ya na nhazi proof nwere akụkụ dị iche iche.

## Nsogbu dị na Sigma

Ndị ọrụ Sigma nwere ike ime mint naanị mkpụrụ ego nwere ọnụ ahịa ndị a kapịrị ọnụ. Nke a kewara anonymity set dịka ọnụ ahịa si dị, mee ka set nke ọ bụla dị nta. O meghere ụzọ maka nyocha oge dị n’etiti mint na iweghachi ya ma emechaa, nakwa nsogbu …tainted change…: ọnọdụ a na-ejikọta mgbanwe fọdụrụ na mmefu azụ na ihe ntinye e ji mee ya.

## Otú Lelantus si kwalite Nzuzo

Lelantus na-eme ka ndị ọrụ nwee ike ime mint mkpụrụ ego nke ọnụ ahịa ha chọrọ n’ime otu set buru ibu, nke:

- na-ewepụ anonymity set dị iche iche nke ọnụ ahịa ọ bụla,
- na-ebelata mwakpo nyocha oge dị n’etiti mint na iweghachi,
- na-ewepụ nsogbu mgbanwe fọdụrụ, n’ihi na iweghachi akụkụ ụfọdụ na-ahapụ ihe fọdụrụ ma zoo ọnụ ahịa ya.

## Echiche ndị bụ isi

- **Coin commitments.** Coin commitment bụ commitment e kpuchiri ihe nzuzo ugboro abụọ nke nọmba serial na ọnụ ahịa mkpụrụ ego. Ọ na-arụ ọrụ yiri nke note dị na Zcash. A na-ebipụta ya n’akwụkwọ ndekọ mgbe e mepụtara mkpụrụ ego ahụ.
- **Basecoin ruo zerocoin.** Ndị ọrụ na-agbanwe n’etiti …basecoin… nke Oha na mkpụrụ ego nkeonwe. Dị ka ọ dị na Zcash, ịhọrọ Azụmahia Oha bụ nhọrọ doro anya.
- **Proof otu n’ime ọtụtụ.** Ndị a na-eme ka onye na-emefu ego nwee ike igosi na otu commitment n’ime set buru ibu bụ nke ya, nwetakwa ọnụ ahịa ndị dị mkpa iji nyochaa nguzozi, n’ekpugheghị nke ọ bụ na n’enweghị trusted setup. A na-ahụ usoro yiri nke a n’ọrụ nyocha Monero (lee [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo na-ezo Adreesị IP nke node na-agbasa Azụmahia. N’oge stem, Azụmahia ahụ na-aga n’aka otu onye ọgbọ a họọrọ n’amaghị ama; n’oge fluff, ọ na-agbanwe gaa n’usoro gossip nkịtị, nke na-eme ka o sie ike ịchọpụta ebe o si malite.

## Spark: onye nọchiri ya

E mere Spark ka o zoo onye zitere, onye natara na ọnụ ahịa ahụ. Dị ka Firo si kwuo, ọ na-eji usoro proof zero-knowledge nwere akụkụ dị iche iche, nke nke ọ bụla na-ekpuchi otu njirimara kpọmkwem, kama iji otu sekit dị mgbagwoju anya; ọ chọghịkwa trusted setup. Spark nwere ụdị Adreesị nke ya, nke dị iche na Adreesị Firo nke Oha.

N’August 2026, Firo kpughere adịghị ike metụtara mmefu Spark nwere ọtụtụ ihe ntinye ma bipụta ụzọ e si belata ihe ize ndụ ahụ. Gụọ [Firoakụkọ ya](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) maka nkọwa na ọnọdụ ihe ndị sochiri ya, ebe a ka na-edozi okwu ahụ mgbe e bipụtara akụkọ ahụ.

## Otú o si tụnyere Zcash

| | Firo (Lelantus, nke bụ Spark ugbu a) | pool ndị nke e chebere echebe nke Zcash |
|---|---|---|
| Ntọala | Usoro sitere na Zerocoin | Usoro sitere na Zerocash |
| Usoro proof | Proof otu n’ime ọtụtụ na proof zero-knowledge ndị ọzọ; enweghị trusted setup | zk-SNARKs (Orchard na-eji Halo 2, na-enweghị trusted setup) |
| Set a na-ezo n’ime ya | Set buru ibu nke mkpụrụ ego | Note ọ bụla dị na pool nke e chebere echebe |
| Azụmahia Oha | Nhọrọ, a na-ahọrọ ya n’ụzọ doro anya | Nhọrọ, a na-ahọrọ ya n’ụzọ doro anya |

## Gụkwuo

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro ahụ dum
- [Pool ndị nke e chebere echebe](/using-zcash/shielded-pools): otú pool Zcash si arụ ọrụ
- [Teknụzụ Firo](https://firo.org/about/tech/): nkọwa nke Firo n’onwe ya gbasara usoro ya
