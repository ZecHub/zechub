<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood malitere ịrụ ọrụ na mainnet Zcash na block 903,000 (Julaị 16, 2020 UTC).

> **Ihe ndekọ akụkọ ihe mere eme.** Ibe a na-akọwa Heartwood otú ọ dị mgbe o malitere ịrụ ọrụ na Julaị 16, 2020. network upgrade ndị mechara nwekwara ike ịgbanwe iwu ndị a. Maka ọnọdụ ugbu a, lee [network upgrade](/start-here/network-upgrades).

Heartwood bụ Zcash [network upgrade](../start-here/network-upgrades), otu consensus-rule hard fork nke akọwara mwepụta ya na [ZIP 250](https://zips.z.cash/zip-0250). O jikọtara mgbanwe atụmatụ abụọ: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase nke e chebere echebe (shielded)) na [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood bụ network upgrade nke anọ buru ibu nke Zcash, ndị [Electric Coin Company](../zcash-organizations/electric-coin-company) na [Zcash Foundation](../zcash-organizations/zcash-foundation) na-akwado ya ọnụ. Dị ka network upgrade Zcash ọ bụla, o setịpụrụ consensus branch id ọhụrụ, mkpado nke na-enye nchebe ịlọghachi azụ n'ụzọ abụọ ka Azụmahia (transaction) e wuru n'okpuru iwu ọhụrụ enweghị ike ịlọghachi na chain ochie, na nke ọzọ.

Heartwood malitere ịrụ ọrụ n'ogo block e kpebiri (903,000), ọ bụghị n'oge elekere akwụsịrị akwụsị.

## Nlele ngwa ngwa

| | |
|---|---|
| **Malitere ịrụ ọrụ** | Mainnet block 903,000, Julaị 16, 2020 (UTC) |
| **Onye wepụtara ya** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **Consensus branch id** | f5b9230b |
| **Coinbase nke e chebere echebe** (coinbase bụ Azụmahia pụrụ iche nke na-akwụ ụgwọ ọrụ block) | [ZIP 213](https://zips.z.cash/zip-0213): enwere ike ịkwụ ndị na-egwụputa ụgwọ n'ime outputs Sapling. Adreesị akpa ego (address) na ọnụ ahịa bụ nke ọha. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): ndị isi block na-ekwe nkwa nye Merkle Mountain Range maka proof ndị light-client dị nta |
| **Ndị na-akwado** | Electric Coin Company na Zcash Foundation |
| **Coinbase nke Oha (transparent)** | A ka na-ekwe ya, ya mere Kwụọ ụhwọ (payment) nke e chebere echebe bụ nhọrọ |

## Ihe mere o ji dị mkpa

Ndị na-egwụputa (miner) na-enweta ZEC ọhụrụ e gwụpụtara oge ọ bụla ha gwụpụtara block. Tupu Heartwood, ego ahụ aghaghị ịdakwasị na Adreesị akpa ego nke Oha, nke bụ nke ọha. Onye ọ bụla nwere ike ilele ego onye na-egwụputa nwetara na ebe mkpụrụ ego ahụ gara ọzọ. Heartwood mere ka ụgwọ ọrụ ahụ banye na Adreesị akpa ego Sapling nke e chebere echebe kama. Ụgwọ ọrụ ahụ n'onwe ya ezoghị ezo: ZIP 213 chọrọ ka Adreesị akpa ego ya na ọnụ ahịa ya bụrụ nke ọha. Ihe ichebe na-agbanwe bụ na imefu ya ma e mesịa adịghị ekpughe mgbe ọ na-akwagharị. Heartwood gbanwekwara ndị isi block iji kwado FlyClient, nke na-enye light client ụzọ iji nyochaa proof-of-work na proof ndị dị nnọọ nta.

## Coinbase nke e chebere echebe

Azụmahia coinbase bụ Azụmahia pụrụ iche nke na-akwụ ụgwọ ọrụ block. Tupu Heartwood, outputs ya aghaghị ịbụ nke Oha, ya mere ZEC ọhụrụ onye na-egwụputa gụpụtara na-amalite ndụ mgbe niile na Adreesị akpa ego nke ọha. Heartwood gbanwere iwu consensus ka, n'okwu nke ZIP 213, Azụmahia coinbase nwee ike ịnwe outputs Sapling. N'okwu doro anya, ndị na-egwụputa nwere ike ịnata ụgwọ ọrụ ugbu a kpọmkwem n'ime Adreesị akpa ego Sapling nke e chebere echebe. A ka na-akwado outputs coinbase nke Oha, ya mere nke a bụ nhọrọ ọhụrụ, ọ bụghị mgbanwe a manyere mmadụ. Otú ọ dị, outputs ọhụrụ ahụ ezoghị ezo: ZIP 213 chọrọ ka e nwetaghachi ha site n'otu outgoing viewing key akwụsịrị akwụsị, ya mere Adreesị akpa ego na ọnụ ahịa ha bụ nke ọha, ndị na-egwụputa nwekwara ike itinye ederede njirimara na mpaghara memo. Ọ bụ naanị imefu ụgwọ ọrụ ahụ ma e mesịa ka na-anọgide na-ejikọtaghị ya. Mgbe NU5 gasịrị, Adreesị akpa ego Orchard ghọkwara nke a pụrụ iji mee ihe maka coinbase.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Ihe mere Sapling ji bụrụ nke mbụ

Coinbase nke e chebere echebe na-elekwasị anya kpọmkwem na outputs Sapling, ma e nwere ihe kpatara ya. ZIP 213 na-akọwa na network upgrade Sapling wetara mgbanwe nhazi na mmelite arụmọrụ nke mere ka ichebe ego kpọmkwem n'ime Azụmahia coinbase kwe omume. E gbochiri ichebe coinbase akụkụ ụfọdụ iji mee ka mmejuputa dị mfe nakwa n'ihi na Azụmahia nke e chebere echebe na-eri nnukwu akụrụngwa. Mmelite arụmọrụ Sapling mere ka ọ kwe omume. Sapling n'onwe ya agbatịwo iwu ochie nke machibidoro outputs coinbase nke e chebere echebe ka iwu ahụ kpuchiekwa outputs Sapling, Heartwood na-ewepụ iwu ahụ iji kwe ka ha. Ọ bụ ezigbo ihe atụ nke otú network upgrade Zcash si ewu n'elu ibe ya: plumbing nke otu network upgrade na-aghọ ntọala nke nke ọzọ.

## FlyClient

Heartwood gbanwekwara ihe isi block na-ekwe nkwa nye ya. E degharịrị mpaghara isi a kpọrọ hashFinalSaplingRoot mgbe gara aga ma kpọgharịa ya hashLightClientRoot. Ugbu a ọ na-ekwe nkwa nye mgbọrọgwụ nke Merkle Mountain Range (MMR), usoro na-agba ọsọ e wuru n'elu data isi na metadata nke block ndị kemgbe network upgrade gara aga malitere ịrụ ọrụ, dị ka timestamps, ebumnuche difficulty, mgbọrọgwụ Sapling, ọrụ a chịkọtara, na ọnụ ọgụgụ Azụmahia. ZIP 221 na-ekwu na nke a na-ebelata ọnụ ọgụgụ isi block nke light client chọrọ site na linear gaa na logarithmic n'ogologo nke chain, na nkwenye na-aga nke ọma na ohere dị elu. O kwukwara na proof ndị nta nwere ike mee ka Zcash SPV proofs kwe omume na chain ndị ọzọ. NU5 mesịa kpọgharịa mpaghara ahụ ọzọ, ka ọ bụrụ hashBlockCommitments (ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Ebe Heartwood dabara

Heartwood bụ otu nzọụkwụ n'usoro network upgrade Zcash, nke ọ bụla na-agbakwunye otu akụkụ nke nke na-esote na-adabere na ya. Overwinter na Sapling bịara na 2018, Blossom na 2019, Heartwood na 2020 na block 903,000. Canopy sochiri mgbe e mesịrị na 2020 na block 1,046,400. Sapling bụ njikọ dị mkpa na chain a maka Heartwood: mmelite arụmọrụ ya bụ ihe ZIP 213 na-ekwu na o mere ka coinbase nke e chebere echebe kwe omume.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Nkọwa bụ isi

Tupu Heartwood, ZEC ọhụrụ onye na-egwụputa gụpụtara aghaghị ịmalite ndụ na Adreesị akpa ego nke Oha, ya mere onye ọ bụla nwere ike ilele ego onye na-egwụputa na-akpata ma chọpụta ebe ọ gara. ZIP 213 mere ka iwu consensus dị nro ka Azụmahia coinbase nwee ike ịkwụ outputs Sapling, na-edebe ụgwọ onye na-egwụputa na Nzuzo (privacy) site n'oge mbụ ọ dị. Ọ na-elekwasị anya Sapling kpọmkwem n'ihi na Sapling na-emepụta proof n'ụzọ dị mma, nke mere ka ichebe n'ime coinbase kwe omume; proof ndị dị arọ nke Sprout agaraghị ekwe omume ebe ahụ.

ZIP 221 degharịrị mpaghara isi hashFinalSaplingRoot ka ọ bụrụ hashLightClientRoot. Ugbu a ọ na-ekwe nkwa nye Merkle Mountain Range e wuru n'elu data isi nke block ndị gara aga — timestamps, ebumnuche difficulty, mgbọrọgwụ Sapling, ọrụ a chịkọtara, ọnụ ọgụgụ Azụmahia. Light client ma ọ bụ chain ọzọ nwere ike nyochaa proof-of-work nke Zcash na obere proof kama ibudata block ọ bụla.

## Ntụnyere anya

Tupu: e tinyere ụbọchị ịkwụ ụgwọ nke onye na-egwụputa ọ bụla na bọọdụ ọkwa ọha — onye ọ bụla nwere ike ịgụ ọnụ ahịa na ụzọ ọ na-eso. Mgbe e mesịrị: ụbọchị ịkwụ ụgwọ nwere ike ịbịa n'ime envelopu e mechiri emechi. Ma block ọhụrụ ọ bụla ugbu a na-ebu akara wax dị nta nke na-achịkọta block ọ bụla bu ya ụzọ, ya mere onye ọbịa nwere ike kwenye na chain ọrụ dum na ntụle anya kama ịgụ ibe ọ bụla.

## Ntụle miri emi

Mgbanwe iwu ahụ nwere akụkọ ihe mere eme: Sapling agbatịwo mmachibido mbụ nke coinbase nke e chebere echebe ka ọ kpuchiekwa outputs Sapling, Heartwood wepụrụ mmachibido ahụ iji kwe ka ha — ezigbo ihe atụ nke plumbing nke otu network upgrade na-aghọ ntọala nke network upgrade na-esote. Nkwenye MMR na-aba uru na e-akpa ego (wallet) ndị dị mfe na njikọta cross-chain, ebe nyocha ọrụ Zcash na mbụ chọrọ ibudata chain dum. Consensus branch id e tinyere na mmalite na-enye nchebe ịlọghachi azụ n'ụzọ abụọ: Azụmahia e wuru n'okpuru iwu ọhụrụ enweghị ike ịlọghachi na chain ochie, na nke ọzọ.

## Mmejọ ndị a na-emekarị

- **Iche na coinbase nke e chebere echebe ghọrọ ihe a manyere.** Outputs coinbase nke Oha ka dị irè; ndị na-egwụputa na-ahọrọ.
- **Iche na Sprout nwere ike ịnata coinbase nke e chebere echebe.** Ọ bụ naanị outputs Sapling ka ekwenyere — proof nke Sprout riri oke akụrụngwa.
- **Ikwere na FlyClient wepụrụ mkpa full node dị.** Ọ na-ejere light client na ndị na-enyocha cross-chain ozi; full node ka na-akwado network ahụ.
- **Ịchọ oge elekere akwụsị ahaziri ahazi maka mmalite.** E kọwara mmalite na block 903,000, ya mere nkeji elekere mgbidi na-adịgasị iche.
- **Ịgbagwoju hashLightClientRoot anya na hashFinalSaplingRoot ochie.** E degharịrị otu mpaghara ahụ ma kpọgharịa ya.


## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| Network upgrade (NU) | Mgbanwe ahaziri ahazi na iwu consensus nke Zcash, nke a na-arụ ọrụ na ogo block e kpebiri |
| Azụmahia Coinbase | Azụmahia pụrụ iche na block ọ bụla nke na-akwụ ụgwọ ọrụ block |
| Adreesị akpa ego Sapling nke e chebere echebe | Ụdị Adreesị akpa ego Zcash nke nzuzo nke network upgrade Sapling webatara |
| Coinbase nke e chebere echebe | Mgbanwe Heartwood nke na-ekwe ka a kwụ ụgwọ ọrụ block n'ime Adreesị akpa ego Sapling nke e chebere echebe |
| FlyClient | Usoro nke na-ekwe ka light client nyochaa proof-of-work na proof ndị nta |
| Merkle Mountain Range (MMR) | Nchịkọta na-agba ọsọ nke block ndị gara aga nke isi block na-ekwe nkwa nye ya |
| Consensus branch id | Mkpado na-egosi network upgrade nke iwu Azụmahia na-eso, e ji ya eme nchebe ịlọghachi azụ |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Heartwood ọ̀ na-agbanwe ZEC m ma ọ bụ Nzuzo m?">

Mba. Heartwood emetụtaghị ego gị dị adị. O tinyere nhọrọ ka ndị na-egwụputa nweta ụgwọ ọrụ n'ime Adreesị akpa ego nke e chebere echebe ma melite nkwado maka light client. Balans gị na Azụmahia gị nke e chebere echebe emetụtaghị ha.

</FaqItem>

<FaqItem q="Gịnị bụ coinbase nke e chebere echebe?">

Coinbase bụ Azụmahia nke na-akwụ ụgwọ ọrụ block. Heartwood na-ekwe ka ụgwọ ọrụ ahụ banye na Adreesị akpa ego Sapling nke e chebere echebe kama nke Oha. Adreesị akpa ego na ọnụ ahịa nke output ahụ bụ nke ọha.

</FaqItem>

<FaqItem q="Ndị na-egwụputa ọ̀ ga-enweta ụgwọ ọrụ n'ụzọ e chebere echebe ugbu a?">

Mba. Coinbase nke e chebere echebe bụ nhọrọ. A ka na-akwado outputs coinbase nke Oha, ya mere ndị na-egwụputa nwere ike ịhọrọ nke ọ bụla.

</FaqItem>

<FaqItem q="Gịnị mere coinbase nke e chebere echebe ji eji Sapling eme ihe kama Sprout pool ochie?">

N'ihi na mmelite arụmọrụ Sapling mere ka ọ kwe omume. E gbatịkwara mmachibido mbụ nke coinbase nke e chebere echebe ka ọ kpuchie outputs Sapling, iji mee ka network upgrade gara aga dị mfe, Heartwood wepụrụ ya.

</FaqItem>

<FaqItem q="Gịnị gbanwere maka light client?">

Isi block ugbu a na-ekwe nkwa nye Merkle Mountain Range n'elu block ndị gara aga site na mpaghara hashLightClientRoot. Nke ahụ na-ekwe ka light client na chain ndị ọzọ nyochaa proof-of-work nke Zcash na proof ndị nwere nha logarithmic kama isi block ọ bụla.

</FaqItem>

## Lelee nghọta gị

**Tupu Heartwood, gịnị mere ụgwọ ọrụ block a na-akwụ onye na-egwụputa ji apụta n'ihu ọha, na gịnị ka Heartwood gbanwere?**

Outputs Coinbase aghaghị ịbụ nke Oha, ya mere ụgwọ ọrụ ọhụrụ onye na-egwụputa gụpụtara na-adakwasị mgbe niile na Adreesị akpa ego nke Oha nke onye ọ bụla nwere ike inyocha. Heartwood gbanwere iwu consensus (ZIP 213) ka Azụmahia coinbase nwee ike ịnwe outputs Sapling, na-ekwe ka ndị na-egwụputa nweta ụgwọ ọrụ ha kpọmkwem n'ime Adreesị akpa ego nke e chebere echebe.

## Akụrụngwa

- [ZIP 250: Mwepụta nke network upgrade Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase nke e chebere echebe](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Mgbanwe nke Consensus Layer](https://zips.z.cash/zip-0221)
- [Heartwood network upgrade](https://z.cash/upgrade/heartwood/)

## Hụkwa

- [Zcash network upgrade](../start-here/network-upgrades)
- [pool ndị e chebere echebe](../using-zcash/shielded-pools)
- [e-akpa ego](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## Ibe ndị metụtara

- [Sapling](./Sapling.md) — igwe arụmọrụ dị mma nke mere ka coinbase nke e chebere echebe kwe omume
- [Canopy](./Canopy.md) — network upgrade na-esote n'usoro ahụ
- [full node](./Full_Nodes.md) — ihe nyocha zuru oke ka na-enye
- [Ihe Block Explorer nwere ike ịhụ](./What_a_Block_Explorer_Can_See.md) — ihe coinbase nke Oha na nke e chebere echebe na-ekpughe

---

Usoro: [ndepụta network upgrade](../start-here/network-upgrades) · Nke gara aga: [Blossom](../zcash-tech/blossom) · Nke na-esote: [Canopy](../zcash-tech/canopy)
