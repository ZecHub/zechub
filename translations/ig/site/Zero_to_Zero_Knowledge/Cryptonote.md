# Zero to Zero Knowledge: Protocol CryptoNote

**Usoro:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote bụ protocol maka ego dijitalụ nke Nzuzo. Ọ na-ezo onye zitere Kwụọ ụhwọ, onye natara ya na, n'ụdị ndị e wepụtara ka e mesịrị, ego ole e zitere. Ọ bụ atụmatụ dị n'azụ Monero na ọtụtụ coin ndị ọzọ na-echekwa Nzuzo, ọ na-esokwa ụzọ dị iche na nke Zcash iji chekwaa Nzuzo. Ibe a kọwara echiche ndị bụ isi na otu ha si dị iche.

## Ihe ndị bu ya ụzọ

E bipụtara akwụkwọ nkọwa CryptoNote na 2013, n'okpuru aha nzuzo "Nicolas van Saberhagen". Bytecoin bụ cryptocurrency mbụ e wepụtara n'usoro protocol a. Monero (XMR) bụ ọrụ a kacha mara amara e wuru n'elu ya; Aeon na ndị ọzọ ejirila ya.

## Ihe CryptoNote na-enye

| Njirimara | Ihe ọ na-eme |
|---|---|
| Azụmahia ndị a na-apụghị ịchọpụta ma ọ bụ ijikọ ọnụ | Ring signatures na-ezo onye zitere ya; Adreesị nzuzo otu oge na-ezo onye natara ya |
| proof of work nke na-enye onye ọ bụla ohere ịsọ mpi | Algọridim ịgwụputa nke chọrọ nnukwu ebe nchekwa, e mere iji mee ka CPU na GPU nwee ike ịsọ mpi na ASIC |
| Mwepụta ego na-agbanwe nwayọọ nwayọọ | Ụgwọ block na-ebelata nke nta nke nta kama ịbelata na nzọụkwụ halving |

## Izo onye zitere ya: ring signatures

Ring signature na-egosi na otu onye so n'ìgwè igodo bịanyere aka n'Azụmahia, n'emeghị ka a mara onye ọ bụ. Mgbe unu na-emefu ego, a na-agwakọta output unu n'ezie na output aghụghọ ole na ole e si na blockchain nweta. Onye na-ekiri na-ahụ ring ahụ dum, ma ọ pụghị ịmata nke bụ nke n'ezie.

Ihe abụọ dị mkpa:

- **Ihe oyiyi igodo.** Output ọ bụla e mefuru na-emepụta ihe oyiyi igodo pụrụ iche. Network na-ajụ ihe oyiyi igodo e jiriworo mee ọzọ, nke na-egbochi imefu ego ugboro abụọ n'emeghị ka a mata onye mefuru ya.
- **Ogo ring.** Ọnụọgụ output aghụghọ bụ ntọala protocol. Ring buru ibu na-enye ọtụtụ ndị nwere ike ịbụ ndị zitere ya, ma na-eme ka Azụmahia ọ bụla buru ibu. Monero na-eji ring nwere ndị otu 16 a kapịrị ọnụ: output n'ezie na output aghụghọ 15.

## Izo ego ole e zitere: Ring CT

Protocol mbụ zoro onye zitere ya ma hapụ ego ole e zitere ka a hụ ya, ya mere output aghụghọ aghaghị inwe otu ego. Ring Confidential Transactions (Ring CT) mechiri oghere ahụ:

- A na-eji **commitments Pedersen** dochie ego. Commitment na-ezo uru ahụ, ma a pụrụ ịgbakọta ma tụnyere ya, nke mere ka network nwee ike ịlele na input hà nhata output.
- **Range proof** na-egosi na ego ọ bụla e tinyere n'ime commitment dị n'ime oke ziri ezi, ka onye ọ bụla ghara ịmepụta uru site n'itinye nọmba na-adịghị mma na commitment. Monero na-eji Bulletproofs+ range proofs maka nke a.
- **Adreesị nzuzo** na-enye onye natara ego Adreesị ọhụrụ a na-eji naanị otu ugboro maka Kwụọ ụhwọ ọ bụla, ka a ghara ijikọ output na Adreesị ọha.

## proof of work nke na-enye onye ọ bụla ohere ịsọ mpi

Algọridim ịgwụputa mbụ nke CryptoNote, CryptoNight, chọrọ nnukwu ebe nchekwa: ọ na-ejupụta ebe nchekwa scratchpad buru ibu na data pseudorandom, na-eme ọtụtụ ọrụ ịgụ na ide na ya, ma hash rịzọlt ahụ. Ebumnuche ya bụ ibelata uru ngwaike ASIC pụrụ iche na-enweta. N'ezie, e mepụtara ASIC maka CryptoNight, ma kemgbe ahụ Monero agbanweela gaa n'algọridim dị iche, RandomX (2019).

## Mwepụta ego na-agbanwe nwayọọ nwayọọ

Bitcoin na-ebelata ụgwọ block ya na oge a kapịrị ọnụ. Kama nke ahụ, CryptoNote na-ebelata ụgwọ ahụ nke nta nke nta, nke na-emepụta usoro mwepụta ego na-aga n'ihu kama nkewa n'ọkwa. Monero mechara tinye **mwepụta ego na-aga n'ihu**, obere ụgwọ a kapịrị ọnụ maka block ọ bụla nke na-aga n'ihu ruo mgbe ebighị ebi ka a na-akwụ ndị na-egwụputa ego mgbe niile. Zcash na-agbaso usoro dị iche: oke ọnụọgụ ego zuru ezu nke 21 nde ZEC, nke na-enwe halving.

## Ebe Monero na-aga: FCMP++

Ring signatures nwere oke a maara nke ọma: ihe ndị e si na ha zoo bụ naanị ndị nọ na ring, ọ daberekwa n'otú e si ahọrọ output aghụghọ. Atụmatụ ọdịnihu nke Monero depụtara **FCMP++** (Full-Chain Membership Proofs) dị ka ọrụ a ka na-arụ. Ọ ga-eji proof zero-knowledge dochie ring signatures, iji gosi na output e mefuru bụ otu n'ime output niile dị na chain, nke na-eme ka atụmatụ Monero bịaruo nso n'ụdị pool nke e chebere echebe nke Zcash jirila. Soro atụmatụ ọdịnihu [Monero](https://www.getmonero.org/resources/roadmap/) ka unu mara ọkwa ọ dị; netwọk nnwale dị, ma ọ bụghị akụkụ nke protocol a kọwara n'elu ruo mgbe e mere ka ọ rụọ ọrụ na mainnet.

## Otú o si dị iche na Zcash

| | CryptoNote (Monero) | Pools nke Zcash e chebere echebe |
|---|---|---|
| Nzuzo onye zitere ya | Ring signature e mere n'elu ìgwè output aghụghọ | Proof zero-knowledge; enweghị output aghụghọ |
| Ogo ìgwè ihe ndị e si na ha zoo | Ring nwere ogo a kapịrị ọnụ (16), nke a na-ahọrọ maka Azụmahia ọ bụla | Note ọ bụla dị na pool nke e chebere echebe |
| Ego | E zoro ya site na commitments Pedersen na range proofs | E zoro ya n'ime note e chebere echebe |
| Ndabere cryptographic | Ring signatures, commitments | zk-SNARKs (Orchard na-eji Halo 2, na-enweghị trusted setup) |
| Nzuzo bụ | Ihe ndabara maka Azụmahia ọ bụla | Ihe onye ji aka ya ahọrọ: Azụmahia Oha na nke e chebere echebe dịkwa |

Isi ihe dị iche bụ ìgwè ihe ndị e si na ha zoo. N'atụmatụ dabere na ring, Nzuzo na-adabere n'otú e si ahọrọ output aghụghọ na n'ogo ring ahụ. N'atụmatụ zero-knowledge, a pụghị ịmata spend e chebere echebe n'etiti note niile dị na pool. Ihe ndị a na-atụle n'akụkụ nke ọzọ bụ na zk-SNARKs bụ usoro cryptographic ọhụrụ ma dị mgbagwoju anya karịa, nakwa na ndị ọrụ Zcash ga-ahọrọ iji Adreesị ndị e chebere echebe.

## Ihe ndị ọzọ a ga-agụ

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): usoro dum
- [Pools ndị e chebere echebe](/using-zcash/shielded-pools): otu pools nke Zcash si arụ ọrụ
- [Monero nkọwa teknụzụ](https://docs.getmonero.org/technical-specs/): akụkụ Monero nke ntụnyere a

*Dabere na mkparịta ụka Zero to Zero Knowledge nke ZecHub bipụtara na X: https://x.com/ZecHub/status/1636473585781948416*
