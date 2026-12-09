<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>

# Sapling

Sapling malitere ịrụ ọrụ na mainnet Zcash na block 419,200 (October 29, 2018, 02:15 UTC).

> **Ihe ndekọ akụkọ ihe mere eme.** Ibe a na-akọwa Sapling ka ọ dị mgbe ọ malitere ịrụ ọrụ na October 29, 2018. Network upgrade ndị sochirinụ nwere ike gbanwee iwu ndị a. Maka ọnọdụ dị ugbu a, lee [Network Upgrades](/start-here/network-upgrades).

Sapling bụ network upgrade Zcash nke abụọ dị mkpa, malitekwara ịrụ ọrụ n’ụbọchị ncheta afọ abụọ nke Zcash. Ọ bụ hard fork consensus nke wughachiri etu e si achịkọta Azụmahia ndị nke e chebere echebe (nkeonwe). A kọwara ntinye ya na ZIP 205, iwu ọhụrụ maka signature Azụmahia dịkwa na ZIP 243; ha abụọ gbadoro ụkwụ na ZIP 200, usoro network upgrade. Nkọwa zuru ezu dị na Zcash Protocol Specification. Electric Coin Company rụrụ network upgrade a ma wepụta nsụgharị mbụ kwadoro ya, zcashd 2.0.0, n’August 2018. N’elu chain, netwọk na-amata iwu Sapling site na consensus branch id ya.

## Nchịkọta ngwa ngwa

| | |
|---|---|
| **Malitere ịrụ ọrụ** | Mainnet block 419,200, October 29, 2018, 02:15 UTC |
| **A na-akpọkwa ya** | Network Upgrade 2, network upgrade nke abụọ nke Zcash |
| **Onye tinyere ya n’ọrụ** | [ZIP 205](https://zips.z.cash/zip-0205), ya na [ZIP 243](https://zips.z.cash/zip-0243) maka signature Azụmahia; e wepụtara ya na zcashd 2.0.0 (August 2018) |
| **Consensus branch id** | 76b809bb |
| **Mgbanwe ndị bụ isi** | Spend na Output circuits, adreesị dị iche iche, viewing keys, ikewapụ ịrụ proof na ịbanye aka n’akwụkwọ |
| **Ọnụ ọrụ maka Azụmahia nke e chebere echebe** | Sekọnd ole na ole na ihe dị ka 40 MB nke ebe nchekwa, dị ka Electric Coin Company si kwuo |
| **Trusted setup** | Emume ọtụtụ mmadụ nwere akụkụ abụọ (Powers of Tau, ma mesịa Sapling MPC) |

## Ihe mere o ji dị mkpa

Tupu Sapling, ime Kwụọ ụhwọ nkeonwe n’ezie pụtara ichere ọtụtụ nkeji ka kọmputa gị na-arụsi ọrụ ike iji ọtụtụ gigabytes ebe nchekwa wuo proof. Nke a dị nwayọ nke ukwuu ma chọọ akụrụngwa dị ukwuu nke na ọtụtụ mmadụ enweghị ike iji ya, ya mere ọtụtụ ndị ọrụ, exchange, na ụlọ ahịa hapụrụ Azụmahia ndị nke e chebere echebe, kama iziga ZEC n’ihu ọha. Sapling belatara ọrụ ahụ ka ọ bụrụ sekọnd ole na ole na ihe dị ka megabyte 40 nke ebe nchekwa. Mgbanwe a naanị ya mere ka ZEC nke e chebere echebe dị mfe iji kwa ụbọchị, na ekwentị nkịtị nakwa na hardware wallet.

## Ntụnyere anya

Sprout bụ onye ozi nzuzo ji ụkwụ gafee obodo niile na-ebuga akwụkwọ ozi ọ bụla — nzuzo zuru oke, ma nwayọ ma na-agwụ ike. Sapling mere ka otu onye ozi ahụ ghọọ onye na-agba ịnyịnya nwere obere akpa dị mfe: ọ ka bụ nkeonwe, ma ọ na-agba ọsọ nke ọma iji na-ebuga ihe kwa ụbọchị. Viewing keys ọhụrụ ahụ dịkwa ka inye onye nyocha windo doro anya o ji hụ ihe dị n’akwụkwọ ndekọ onye ozi ahụ, n’ebughị ụzọ nye ya igodo nke ihe a na-ebu.


## Ihe gbanwere

Isi ihe dị na Sapling bụ ụzọ dị ngwa iji wuo proof zero-knowledge nke na-eme ka Azụmahia nke e chebere echebe bụrụ nkeonwe. Nhazi mbụ nke Sprout jiri otu proving circuit (JoinSplit circuit), nke dị nwayọ ma na-achọ ebe nchekwa buru ibu. Sapling ji circuit abụọ e mere maka ọrụ kpọmkwem dochie ya: Spend circuit na Output circuit, ndị a kọwara na Zcash Protocol Specification. Ihe si na ya pụta bụ nnukwu mbelata ọnụ ahịa. Dị ka Electric Coin Company si kwuo, a pụrụ iwulite Azụmahia nke e chebere echebe n’ime sekọnd ole na ole, jiri ihe dị ka megabyte 40 nke ebe nchekwa. Ọnọdụ ntọala nke Sprout tupu Sapling dị arọ karịa nke ukwuu, were ọtụtụ nkeji na ọtụtụ gigabyte ebe nchekwa (ọnụọgụ ndị metụtara Sprout bụ atụmatụ, ibe a enyeghịkwa isi mmalite kpọmkwem maka ha).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Igodo ọhụrụ

Sapling webatakwara ụdị adreesị na igodo ọhụrụ nke e chebere echebe. Otu igodo nwere ike iwepụta ọtụtụ adreesị dị iche iche, ya bụ adreesị Kwụọ ụhwọ dị iche iche nke onye na-ekiri ihe si n’èzí na-apụghị ijikọ ọnụ. Sapling gbakwụnyere viewing keys: full viewing key ma ọ bụ incoming viewing key na-enye gị ohere ịkekọrịta ikike ịhụ nkọwa Azụmahia nke e-akpa ego n’ebughị ụzọ nye ikike imefu ego dị na ya. Nke a bara uru maka nyocha, idekọ ego, ma ọ bụ igosi naanị na e mere Kwụọ ụhwọ.

Mgbanwe ọzọ metụtara ya bụ na Sapling kewapụrụ ọrụ iwu proof na ọrụ ịbanye aka n’akwụkwọ Azụmahia. Ngwaọrụ na-ewu proof zero-knowledge adịkwaghị mkpa ịbụ otu ngwaọrụ ahụ na-ejide ikike imefu ego. Nkewapụ a na-eme ka hardware wallet nwee ike idobe igodo ego gị n’ebe dịpụrụ adịpụ, ebe ngwaọrụ ọzọ na-arụ ọrụ proof dị arọ karị.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Trusted setup

Circuit nke Sapling na-adabere na ọtụtụ parameters ọha e kwesịrị iwepụta nke ọma. Ọ bụrụ na otu onye mepụtara ha naanị ya ma debe data nzuzo fọdụrụnụ (…ihe mkpofu na-egbu egbu…), onye ahụ gaara enwe ike imepụta proof ụgha. Iji gbochie nke a, e si n’emume ọtụtụ mmadụ nwere akụkụ abụọ nweta parameters ndị ahụ. Akụkụ nke mbụ, nke a na-akpọ Powers of Tau, anaghị adabere na circuit, ya bụ na e jighị ya kpọmkwem maka circuit nke Sapling. Akụkụ nke abụọ, Sapling MPC, bụ nke a haziri maka circuit kpọmkwem. Akụkụ nke ọ bụla na-anọgide na-adị nchebe ma ọ bụrụhaala na opekata mpe otu onye sonyere na-eme ihe n’eziokwu ma bibie data mkpofu ya; ya mere, emume ahụ ga-ada naanị ma ọ bụrụ na ndị niile sonyere jikọrọ aka n’aghụghọ.

## Etu o si malite ịrụ ọrụ

Sapling sochiri Overwinter, network upgrade nke June 2018 nke kwadebere usoro network upgrade nke netwọk ahụ. Electric Coin Company setịpụrụ ịdị elu mmalite mainnet na zcashd 2.0.0, nke e wepụtara na August 2018, netwọk ahụ wee gbanwee gaa n’iwu Sapling mgbe a gwupụtara block 419,200. N’elu chain, consensus branch id nke Sapling na-egosi oge ahụ.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Mmejọ ndị a na-emekarị

- **Iche na a na-eji Kwụọ ụhwọ ndị e chebere echebe eme ihe mgbe niile.** Tupu Sapling, iwu proof na-ewe ọtụtụ nkeji ma jiri ọtụtụ gigabyte ebe nchekwa, ya mere ọtụtụ ndị ọrụ, exchange, na ụlọ ahịa hapụrụ Azụmahia ndị nke e chebere echebe kpamkpam.
- **Ịkpọ adreesị Sapling otu ihe na nke Sprout.** Sapling webatara ụdị adreesị na igodo nke ya (tinyere adreesị dị iche iche na viewing keys); igodo Sprout anaghị arụkọ ọrụ na adreesị Sapling.
- **Ikwere na trusted setup bụ …ihe nzuzo nke otu ụlọ ọrụ….** Ọ bụ emume ọtụtụ mmadụ: naanị ma ọ bụrụ na ndị niile sonyere jikọrọ aka ka a ga-enwe ike imepụta proof ụgha.
- **Iche na Sapling gbanwere mwepụta ego ma ọ bụ nguzozi.** Ọ gbanwere etu e si ewu Azụmahia ndị nke e chebere echebe — o nweghị ego ZEC metụtara.
- **Iche na iwu proof na ịbanye aka n’akwụkwọ ga-emerịrị n’otu ngwaọrụ.** Nkewapụ Sapling bụ kpọmkwem ihe na-enye hardware wallet ohere idobe igodo ego n’ebe dịpụrụ adịpụ, ebe ngwaọrụ ọzọ na-ewu proof.


## Ihe sochirinụ

Network upgrade abụọ ndị mechara gbanwere shielded pool ndị dị gburugburu Sapling:

- **Canopy (November 18, 2020)** kwụsịrị itinye uru ọhụrụ n’ime pool ochie nke Sprout. Lee [Canopy](/zcash-tech/canopy).
- **NU5 (May 31, 2022)** gbakwụnyere pool Orchard, nke na-achọghị trusted setup, yana Unified Addresses nwere ike ijide ma ndị nnata Sapling ma ndị nnata Orchard. Lee [NU5](/zcash-tech/nu5).

Ibe [Halo](/zcash-tech/halo) na-akọwa usoro proof dị n’azụ Orchard.

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| Azụmahia nke e chebere echebe | Azụmahia Zcash nkeonwe nke na-ezo onye zitere, onye nnata, na ego ole. |
| Sprout | Protocol nke e chebere echebe mbụ Zcash jiri malite; ọ dị nwayọ ma chọọ akụrụngwa karịa Sapling. |
| Spend na Output circuits | Circuit proving abụọ ọhụrụ nke Sprout ji dochie otu JoinSplit circuit nke Sapling. |
| Adreesị dị iche iche | Otu n’ime ọtụtụ adreesị Kwụọ ụhwọ Ihe na-apughi ijikọ ọnụ nke ị nwere ike isi n’otu igodo wepụta. |
| Viewing Key | Igodo na-enye mmadụ ohere ịhụ Azụmahia nke e-akpa ego n’ebughị ụzọ nye ya ikike imefu ego dị na ya. |
| Consensus branch id | Koodu dị mkpirikpi na-agwa netwọk iwu network upgrade nke Azụmahia na-agbaso. |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Sapling gbanwere ego ole ZEC m nwere?">

Mba. Sapling gbanwere etu e si ewu Azụmahia ndị nke e chebere echebe, ọ bụghị ego ole onye ọ bụla nwere na ZEC ma ọ bụ mkpokọta ego dị. Ọ naghị emetụta nguzozi gị.

</FaqItem>

<FaqItem q="ZEC m ka bụ nkeonwe mgbe Sapling gasịrị?">

Ee, ọ dịkwa mfe iji karịa. Sapling chekwadoro Nzuzo siri ike nke Azụmahia ndị nke e chebere echebe ma mee ka ha dị ngwa ma dị ọnụ ala nke ọma iji mee ihe n’ezie. Ego ndị e chebere echebe ka na-anọgide na-ezo otu ahụ.

</FaqItem>

<FaqItem q="Ọ dị ihe m kwesịrị ime?">

Ọ dịghị ihe ị ga-eme ma ọ bụrụ na ị bụ onye ji ego. Sapling bụ network upgrade nke ngwanrọ e-akpa ego na node nakweere. E-akpa ego nke oge a akwadola adreesị Sapling.

</FaqItem>

<FaqItem q="Kedu ihe dị iche n’etiti Sprout na Sapling?">

Sprout bụ protocol nke e chebere echebe mbụ, o jikwa otu proving circuit dị nwayọ ma na-achọ ebe nchekwa buru ibu. Sapling ji Spend na Output circuits dị ngwa dochie ya, gbakwụnye viewing keys na adreesị dị iche iche, ma mee ka Azụmahia ndị nke e chebere echebe dị mfe nke ọma iji na ekwentị na hardware wallet.

</FaqItem>

<FaqItem q="Gịnị mere ụfọdụ isi mmalite ji sị October 28, ebe ndị ọzọ na-ekwu October 29?">

E setịpụrụ ịdị elu mmalite tupu oge eruo ka ọ bụrụ nke a tụrụ anya na ọ ga-eme na October 28, 2018. E gwupụtara block ahụ kpalitere mgbanwe ahụ n’ezie, block 419,200, n’isi ụtụtụ October 29 UTC. N’ọtụtụ mpaghara oge obodo, ọ ka bụ October 28. Ọ bụ otu block na otu oge n’agbanyeghị otú e si ele ya anya.

</FaqItem>

<FaqItem q="Gịnị bụ viewing key?">

Viewing key na-enye gị ohere ịkekọrịta ikike ịgụ ihe dị na e-akpa ego nke e chebere echebe. Onye nwere full viewing key ma ọ bụ incoming viewing key nwere ike ịhụ nkọwa Azụmahia nke e-akpa ego ahụ, ma ọ pụghị imefu ego dị na ya. Lee [Viewing Keys](/zcash-tech/viewing-keys) maka nkọwa ndị ọzọ.

</FaqItem>

## Nyochaa nghọta gị

**N’okpuru Sprout, gịnị mere ọtụtụ mmadụ ji zere Azụmahia ndị nke e chebere echebe, oleekwa otu Sapling si dozie ya?**

N’okpuru Sprout, iwu Azụmahia nke e chebere echebe na-ewe ọtụtụ nkeji ma jiri ọtụtụ gigabyte ebe nchekwa, ya mere ọ dị nwayọ ma chọọ akụrụngwa dị ukwuu nke na ọtụtụ ndị ọrụ, exchange, na ụlọ ahịa enweghị ike iji ya. Sapling webatara Spend na Output circuits dị ngwa nke belatara ọrụ ahụ ka ọ bụrụ sekọnd ole na ole na ihe dị ka megabyte 40, mee ka Azụmahia ndị nke e chebere echebe dị mfe iji na ekwentị nkịtị na hardware wallet.

## Akụrụngwa

- - [ZIP 205: Ntinye nke Sapling Network Upgrade](https://zips.z.cash/zip-0205)
- - [ZIP 243: Nyocha Signature Azụmahia maka Sapling](https://zips.z.cash/zip-0243)
- - [Zcash Ibe network upgrade Sapling](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: Ọkwa ọkwa Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Ikwupụta Sapling MPC](https://electriccoin.co/blog/sapling-mpc/)

## Hụkwa

- - [Shielded Pools](/using-zcash/shielded-pools)
- - [Viewing Keys](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Network Upgrades](/start-here/network-upgrades)
- - [E-akpa ego](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Ibe ndị metụtara ya

- [Viewing Keys](./Viewing_Keys.md) — atụmatụ nkekọrịta nyocha nke Sapling webatara
- [Sprout](./Sprout.md) — protocol mbụ nke e chebere echebe nke Sapling ji dochie
- [Blossom](./Blossom.md) — network upgrade sochirinụ n’usoro a (oge block, ọ bụghị cryptography)
- [zk_SNARKS](./zk_SNARKS.md) — teknụzụ zero-knowledge dị n’azụ circuit ndị ahụ

---

Usoro: [Ndepụta Network Upgrades](/start-here/network-upgrades) · Nke bu ụzọ: [Overwinter](/zcash-tech/overwinter) · Nke na-esote: [Blossom](/zcash-tech/blossom)
