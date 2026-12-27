<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Overwinter

> Overwinter malitere ịrụ ọrụ na Zcash mainnet na block 347,500 (June 26, 2018 UTC).

## N'ịdị nkenke

* Overwinter bụ network upgrade mbụ nke Zcash, arụpụtara ya na block 347,500 n'ụbọchị June 26, 2018 (UTC).
* Ọ tinyeghị atụmatụ ọ bụla nke e chebere echebe [shielded]. Ọrụ ya bụ ime ka upgrade ọ bụla ga-esote dị nchebe ịwepụta.
* Usoro Network Upgrade [Network Upgrade Mechanism] (ZIP 200) na-enye upgrade ọ bụla ID alaka consensus na elu mmalite.
* Nchedo ikwughachi ụzọ abụọ [Two-way replay protection] (ZIP 143) na-ejikọta signature ọ bụla na otu alaka, ya mere a pụghị iji Azụmahia [transaction] ọzọ n'alaka ọzọ.
* Nkwụsị Azụmahia [Transaction expiry] (ZIP 203) na-ewepụ Azụmahia na mempool ma ọ bụrụ na a naghị egwupụta ya ruo n'elu a kara aka.

## Nkọwa Isi

Ihe ị ga-amụta: otú Zcash siri mụta ịgbanwe iwu nke ya n'enweghị nsogbu, na ihe mere ntọala ahụ ji mee ka network upgrade [network upgrade] ọ bụla sochirinụ, malite na Sapling, kwe omume.

Overwinter bụ Zcash [network upgrade](../start-here/network-upgrades), nke mbụ mgbe network ahụ malitere. A kọwara ya n'ọtụtụ Zcash Atụmatụ Nkwalite [Improvement Proposals]: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203), na [ZIP 143](https://zips.z.cash/zip-0143). Overwinter agbakwụghị njirimara nke e chebere echebe [shielded] ọhụrụ ọ bụla. Kama nke ahụ, o mere ka protocol [protocol] sie ike ka e wee nwee ike wepụta network upgrade ndị n'ọdịnihu n'enweghị nsogbu. Edekọrọ network upgrade ahụ site na [Electric Coin Company](../zcash-organizations/electric-coin-company) na ibe network upgrade Zcash gọọmentị.

Ihe kpatara nke a ji dị mkpa. Ịgbanwe iwu nke blockchain [blockchain] dị ndụ dị ize ndụ. Ọ bụrụ na e mehiere ya, ụdị netwọk [network] abụọ nwere ike ghara ikwenye, ma ọ bụ Azụmahia [transaction] e zubere maka otu chain [chain] nwere ike idetuo gaa na nke ọzọ. Tupu Overwinter, Zcash enweghị ụzọ ọkọlọtọ, nke nchekwa pụọ na imeghachi, iji hazie mgbanwe iwu. Overwinter doziri nke ahụ. O nyere Zcash usoro iwu kwadoro maka upgrade ma, nke dịkwa mkpa, nchebe imeghachi n'akụkụ abụọ, ka Azụmahia dị irè n'okpuru otu nchịkọta iwu ghara ịdịghachi n'okpuru nke ọzọ. Ntọala ahụ bụ ihe mere ka o kwe omume ịmalite Sapling, na upgrade ọ bụla sochirinụ, n'enweghị nsogbu.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Usoro nwelite [The upgrade mechanism]

Overwinter webatara Usoro network upgrade, nke akọwara na [ZIP 200](https://zips.z.cash/zip-0200). Ugbu a, network upgrade ọ bụla na-akọwa ihe abụọ: consensus branch ID nke na-akpọ aha usoro iwu dị ugbu a, na ogo mmalite, ya bụ block nke iwu ọhụrụ na-amalite ịrụ ọrụ. Nke a na-enye onye ọ bụla na-eji ngwanrọ Zcash arụ ọrụ oge doro anya iji melite tupu mgbanwe ahụ.

Overwinter n'onwe ya malitere ịrụ ọrụ na mainnet na block 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) na-ahụ maka otú nodes si emekọrịta ibe ha n'oge upgrade. Tupu mmalite, nodes na-ahọrọ ijikọ na ndị otu na-agba otu ụdị software ahụ. N'oge mmalite, node na-apụ na ndị otu nọ n'alaka consensus dị iche, ka network kewaa nke ọma dabere n'iwu ọhụrụ kama ịgba mgbagwoju anya.

### Nchedo megide mmeghachi [Replay protection]

Mmeghachi [replay] bụ mgbe mmadụ were Azụmahia [transaction] nke dị irè na otu chain zigharịa ya ọzọ na chain ọzọ. Overwinter ji usoro signature ọhụrụ, nke akọwara na [ZIP 143](https://zips.z.cash/zip-0143), mechie ụzọ ahụ. Mgbe e-akpa ego [wallet] bịanyere Azụmahia aka, signature ahụ ugbu a na-ejikọta na ID alaka consensus nke chain ugbu a. Azụmahia e binyere aka maka otu alaka anaghị adị irè ma ọlị na alaka ọ bụla ọzọ, n'akụkụ abụọ ahụ. Nke ahụ bụ ihe nchedo mmeghachi ụzọ abụọ pụtara.

Nke a na-arụkọ ọrụ ọnụ na ụdị 3 ọhụrụ nke usoro Azụmahia [transaction] sitere na [ZIP 202](https://zips.z.cash/zip-0202), nke a na-akpọ mgbe ụfọdụ usoro Overwintered. Ọ na-agbakwunye akara fOverwintered na ID otu ụdị nke na-eme ka o doo anya ụkpụrụ consensus Azụmahia so na ya. Dị ka uru ọzọ, atụmatụ signature ọhụrụ mekwara ka a na-enyocha Azụmahia Oha ngwa ngwa.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Njedebe oge Azụmahia

[ZIP 203](https://zips.z.cash/zip-0203) gbakwunyere mmebi oge Azụmahia. Azụmahia nwere ike ugbu a ịtọ ogo block njedebe. Ọ bụrụ na a gwụpụtabeghị ya ruo n'ogo ahụ, nodes na-ewepụ ya na mempool, ebe echere Azụmahia ndị a na-ekwenyebeghị. Tupu nke a, Azụmahia nwere ike ịnọ ogologo oge n'enweghị nkwenye. Mmebi oge pụtara na Azụmahia rapaara ga-emecha wepụ onwe ya, nke na-ebelata ejighị n'aka maka gị ma na-egbochi mempool imeju Azụmahia ochie a na-egwupụtabeghị.

### Ebe ọ dabara

Overwinter bụ network upgrade mbụ nke Zcash mgbe mbido mainnet nke October 2016, e wepụtakwara ya n'ebumnuche tupu Sapling. Ọrụ ya bụ akụrụngwa, ọ bụghị atụmatụ ọhụrụ. Site n'ibu ụzọ wụnye usoro upgrade na ngwaọrụ nchedo mmegharị ugboro abụọ, ọ nyere upgrade ọ bụla sochirinụ (Sapling, Blossom, Heartwood, Canopy, NU5, na ndị sochirinụ) ụzọ dị nchebe isi malite ịrụ ọrụ.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Nlereanya anya / Ntụnyere

Overwinter na-arụ ọrụ dịka ụgbọ oloko na-agbanwe gaa n'usoro oge ọhụrụ. Onye ọ bụla na-amụta tupu oge eruo ụbọchị mgbanwe ahụ (elu mmalite) na aha usoro oge ọhụrụ ahụ (ID alaka consensus).

A na-akanye tiketi ọ bụla oge e zụtara ya maka ya. Tiketi maka oge ochie abaghị uru n’oge ọhụrụ, tiketi maka oge ọhụrụ abaghịkwa uru n’oge ochie (nchedo megide mmegharị ugboro abụọ n’ụzọ abụọ [two-way replay protection]). Tiketi ọ bụla nwekwara ụbọchị ikpeazụ ọ ga-adị irè, ka tiketi a na-ejighị ghara ịdịgide ruo mgbe ebighị ebi (ngwụcha Azụmahia [transaction expiry]).

## Njehie ndị a na-ahụkarị [Common Mistakes]

- **Iche na Overwinter gbakwụnyere Sapling ma ọ bụ Adreesị akpa ego nke e chebere echebe.** Ọ tinyeghị atụmatụ nke e chebere echebe ọ bụla. Sapling bịara ọnwa anọ ka e mesịrị n’elu ya.
- **Iche na nchedo ikwughachi na-arụ ọrụ naanị n’otu ụzọ.** signature na-ekwenye na ID alaka consensus dị ugbu a, ya mere ọ naghị adaba na alaka ọ bụla ọzọ n’ụzọ abụọ ahụ.
- **Iwere June 25 na June 26 dị ka ihe omume abụọ dị iche.** Mmalite mere na 01:37 UTC na June 26, 2018, nke bụ June 25 n’usoro oge mpaghara n’ọtụtụ mpaghara oge ọdịda anyanwụ.
- **Iche na Azụmahia rapaara ga-eche n’ebe nchere (mempool) ruo mgbe ebighị ebi.** Mgbe ọ gafere ogo njedebe oge ya, nodes na-ewepụ ya.
- **Iche na ị ga-eme ihe gbasara Overwinter taa.** e-akpa ego Zcash na node ọ bụla dị ugbu a esorolarị iwu ya.

## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| Network upgrade (NU) | Mgbanwe ahaziri ahazi n'iwu consensus nke Zcash, nke na-amalite na ogo block e setịpụrụ |
| Consensus branch id | Njirimara mkpirikpi nke na-akpọ nchịkọta iwu consensus dị ugbu a |
| Activation height | Block ebe iwu ọhụrụ nke network upgrade na-amalite ịrụ ọrụ |
| Replay protection | Iwu na-egbochi Azụmahia ziri ezi na otu chain iji ọzọ na chain ọzọ |
| Mempool | Pool [pool] nke Azụmahia agbasala mana a gwụpụtabeghị n'ime block |
| Transaction expiry | Ogo block njedebe nke e mesịrị wepụ Azụmahia a na-egwupụtabeghị |

## Ajụjụ ndị a na-ajụkarị

Overwinter gbanwere e-akpa ego ZEC m ma ọ bụ Nzuzo [privacy] m? Mba. Overwinter etinyeghị atụmatụ ọhụrụ ma metụghị Azụmahia nke e chebere echebe. Ọ bụ akụrụngwa maka upgrades n'ọdịnihu dị nchebe. Ego gị na Nzuzo gị emetụghị.

Overwinter gbakwunyere Sapling ma ọ bụ Adreesị akpa ego nke e chebere echebe? Mba. Overwinter etinyeghị atụmatụ nke e chebere echebe. Ọ kwadebere ala ka Sapling nwee ike ịmalite n'enweghị nsogbu ma emechaa.

Gịnị bụ ID alaka consensus? Ọ bụ akara dị mkpirikpi nke na-akpọ aha usoro iwu dị ugbu a. Azụmahia [transactions] na-ekwenye na ya mgbe a bịanyere ha signature, nke bụ ihe na-enye Zcash nchedo megide ịkpọgharị.

Gịnị mere ụfọdụ ebe ji asị June 25 ebe ndị ọzọ na-ekwu June 26? Overwinter malitere ịrụ ọrụ na 01:37 UTC na June 26, 2018. Nke ahụ bụ obere oge ka UTC gafesịrị etiti abalị, ya mere n'ọtụtụ mpaghara oge ọdịda anyanwụ, elekere mpaghara ka na-egosi June 25. Ọ bụ otu block na otu oge ahụ.

Kedu ihe mmebi oge Azụmahia bara uru? Ọ pụtara na Azụmahia a na-egwupụtaghị agaghị anọgide ruo mgbe ebighị ebi. Mgbe ọ gafere ogo mmebi oge ya, nodes na-ewepụ ya, ka ị ghara ịnọ na-eche ihe na-eme banyere Kwụọ ụhwọ [payment] rapaara.

Ọ dị ihe ọ bụla m kwesịrị ime? Mba. Overwinter malitere ịrụ ọrụ na 2018. e-akpa ego Zcash ma ọ bụ node ọ bụla dị ugbu a na-agbaso iwu ndị a.

## Nwale nghọta gị

Overwinter etinyeghị atụmatụ ọhụrụ ọ bụla nke e chebere echebe. Ya mere, gịnị mere e ji ewere ya dịka otu n'ime upgrades kacha mkpa n'akụkọ ihe mere eme Zcash?

<details>
<summary>Azịza</summary>

N'ihi na ọ wuru ngwaọrụ upgrade ọ bụla sochirinụ dabere na ya. Overwinter webatara Usoro Network Upgrade na nchedo mmegharị ugboro abụọ n'akụkụ abụọ, na-enye Zcash ụzọ ọkọlọtọ, dị nchebe isi gbanwee iwu consensus ya. Enweghị ntọala ahụ, Sapling na upgrades ndị sochirinụ agaraghị enwe ike ịmalite nke ọma.
</details>

### Akụrụngwa

[ZIP 200: Usoro Network Upgrade](https://zips.z.cash/zip-0200)

[ZIP 201: Nlekọta ndị otu Network maka Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Usoro Azụmahia Ụdị 3 maka Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Mmebi oge Azụmahia](https://zips.z.cash/zip-0203)

[ZIP 143: Nkwado Signature Azụmahia maka Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Network Upgrade](https://z.cash/upgrade/overwinter/)

### Hụkwa

[Zcash Network Upgrades](../start-here/network-upgrades)

[Pools nke e chebere echebe](../using-zcash/shielded-pools)

[Full Nodes](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash)

## Ibe ndị metụtara ya

- [Sprout](/zcash-tech/sprout): mmalite mbụ nke Overwinter wuru n'elu ya.
- [Sapling](/zcash-tech/sapling): nkwalite mbụ jiri ụzọ Overwinter meghere.
- [Zcash network upgrades](/start-here/network-upgrades): ndepụta nkwalite zuru ezu n'usoro.
- [Azụmahia](/using-zcash/transactions): ka Azụmahia Zcash si arụ ọrụ maka ndị ọrụ.
- [Full Nodes](/zcash-tech/full-nodes): sọftụwia na-ahụ na a na-agbaso iwu nkwalite.

---

Usoro: [Ndekọ Network Upgrades](../start-here/network-upgrades) · Nke gara aga: [Sprout](../zcash-tech/sprout) · Nke na-esote: [Sapling](../zcash-tech/sapling)
