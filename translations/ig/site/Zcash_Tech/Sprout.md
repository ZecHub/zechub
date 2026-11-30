<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash malitere na Ọktoba 28, 2016, site na Sprout nke e chebere echebe pool.

> **Ịdọ aka ná ntị:** NU7 malitere ịrụ ọrụ na mainnet n’ogo 3,543,405 na 6 Nọvemba 2026 (UTC; lee [ZIP 259](https://zips.z.cash/zip-0259)). Kemgbe ahụ, ZEC dị na pool Sprout ka enweghị ike imefu n’ihi na Azụmahia nke ụdị 4 anaghịzi adị irè (ZIP 2003). Maka nkọwa gbasara ụzọ e nwere ike isi weghachite ego, gụọ [Ịweghachi ego](../using-zcash/recovering-funds).

## Na nkenke

* Sprout wepụtara Zcash, nke na-arụ ọrụ kemgbe genesis block na Ọktoba 28, 2016.
* Ọ wepụtara Azụmahia nke e chebere echebe [shielded transactions] mbụ bara uru nke zk-SNARK: a na-ezo onye zitere, onye natara, na ego, netwọk ahụ nwekwara ike nyochaa Azụmahia ahụ.
* Oke ọha ya sitere na Ceremony, nhazi mmadụ isii nke na-adị nchebe ma ọ bụrụ na ọbụna otu onye so na ya ebibie akụkụ nzuzo ya.
* Sprout bụ ntọala maka mmelite ọ bụla mechara. ZIP 200 kpọrọ iwu ya consensus branch ID 0.
* Kemgbe NU7, ZEC fọdụrụ na pool Sprout enweghị ike imefu. A kpọghị mkpụrụ ego ndị ahụ ọkụ. Lee [Iweghachi ego](/using-zcash/recovering-funds).

## Nkọwa Isiazụ

Ihe ị ga-amụta: Sprout bụ ebe Zcash malitere, oge mbụ ego nzuzo [private], nke a pụrụ ịkwado, ji arụ ọrụ na blockchain dị ndụ.

Sprout bụ mwepụta mbụ nke netwọk Zcash, ọ bụghị [network upgrade](../start-here/network-upgrades) nke mechara. Ọ malitere ịrụ ọrụ na genesis block n’Ọktoba 28, 2016. Ọ nweghị ZIP nwere nọmba nke na-akọwa Sprout: usoro ZIP malitere mgbe e mesịrị na Overwinter, ya mere a kọwara Sprout site na Nkọwapụta Usoro Zcash mbụ na usoro Zerocash nke e wuru ya n’elu ya. [Electric Coin Company](../zcash-organizations/electric-coin-company) (nke bụ Zerocoin Electric Coin Company n’oge ahụ), nke Zooko Wilcox duziri, wuru ma wepụta ya. Sprout webatara Azụmahia nke e chebere echebe [shielded transactions] mbụ bara uru nke zk-SNARK na pool nke e chebere echebe [shielded pool] mbụ, ka ndị mmadụ nwee ike izipu ZEC ebe ezoro onye zitere, onye natara, na ego, ma netwọk ka na-enyocha na ngụkọta itule ha ziri ezi. Aha ahụ gosiri chain na-eto eto nke otu ahụ tụrụ anya na ọ ga-eto.

Ihe mere nke a ji dị mkpa. Blockchain ọha niile tupu Sprout na-egosi Kwụọ ụhwọ gị n'ihu ọha: onye ọ bụla pụrụ ịhụ onye kwụrụ onye na ego ole. Sprout bụ netwọk permissionless mbụ dị ndụ nke zoro nkọwa ndị ahụ ma ka na-egosi na ọ dịghị onye na-aghọ aghụghọ. Nke a dị mkpa maka Nzuzo ego nkịtị, ụdị Nzuzo ị na-atụ anya n'aka ego nkịtị ma ọ bụ nkwupụta ụlọ akụ onye ọzọ na-enweghị ike ịgụ. Ọ gosikwara na Nzuzo on-chain siri ike pụrụ ịrụ ọrụ n'ezi ndụ, karịa atụmatụ dị na akwụkwọ. Emume trusted setup nke mere ka o kwe omume ghọrọ ebe nrụtụ aka maka ọrụ cryptography ndị mechara, na usoro proof dị nwayọ ma na-achọ ebe nchekwa ukwuu nke Sprout wepụtara bụ kpọmkwem ihe kpaliri ndị otu ahụ iwulite Sapling afọ abụọ ka e mesịrị.

### Pool mbụ nke e chebere echebe [First shielded pool]

Sprout mepụtara ụdị Adreesị akpa ego abụọ. Adreesị Oha (t-addresses) na-arụ ọrụ dịka Bitcoin, ebe nkọwa ya na-apụta ìhè na ledger ọha. Adreesị nke e chebere echebe (z-addresses) na-eziga ego n'ime Sprout [nke e chebere echebe pool](../using-zcash/shielded-pools), ebe onye zitere ya, onye natara ya, na ego ole ka na-ezo. Ihe nzuzo ya bụ [zk-SNARKs](../zcash-tech/zk-snarks), zero-knowledge proofs nke na-ekwe ka Azụmahia gosi na ọ dị irè, na-enweghị mmefu ugboro abụọ na ngụkọta ego ziri ezi, n'ekpugheghị nkọwa ọ bụla. Sprout bụ oge mbụ nke a ji arụ ọrụ n'ahịa na cryptocurrency dị ndụ.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Emume

zk-SNARKs dị na Sprout chọrọ otu mkpụrụọdụ ọha, ma imepụta ha n'enweghị nsogbu chọrọ nhazi otu ugboro a kpọrọ Emume ahụ. Ndị sonyere isii nọ n'ebe dị iche iche, ndị dị anya n'ebe ibe ha nọ, nke ọ bụla mepụtara mpempe nzuzo a kpọrọ toxic waste. Ọ bụrụ na onye ọ bụla achịkọta mpempe niile ọzọ, ha nwere ike ịmepụta ZEC n'enweghị ihe ọ bụla. Nhazi ahụ gbanwere ihe egwu ahụ ka ọ bụrụ iwu dị mfe: ọ bụrụhaala na opekata mpe otu onye sonyere bibiri mpempe ya, a pụghị iwughachi nzuzo zuru oke, ya mere ime ego adịgboroja agaghị ekwe omume. Ndị sonyere a kpọrọ aha n'ihu ọha gụnyere Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, na Derek Hinch nke NCC Group. Otu onye sonyere họọrọ ịnọ n'amaghị aha.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Mmalite

Sprout bụ ntọala nke mgbanwe ọ bụla sochirinụ na-ewukwasị. Mgbe usoro network upgrade bịara na Overwinter, ọ kpọrọ iwu mbụ ahụ consensus branch ID 0, nke pụtara nnọọ na etinyebeghị upgrade ọ bụla. Ihe niile kemgbe ahụ (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, na ihe ndị sochirinụ) dị na chain nke Sprout malitere. A mara ọkwa mmalite ahụ n’ọnwa Ọgọọst 2016 maka genesis n’October 28; Emume ahụ mere n’izu ndị bu ya ụzọ, oge edere kpọmkwem n’ime genesis block na-ekwu October 28, 2016, na 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Nlele anya / Ntụnyere

Sprout na-arụ ọrụ dị ka ụlọ ọrụ nzipu ozi mbụ nke mgbidi ya bụ iko. Onye ọ bụla nwere ike ịhụ ka akwụkwọ ozi si abata ma si apụta, onye ọ bụla nwekwara ike ịlele na akwụụrụ stempu ọ bụla ụgwọ. Ọ dịghị onye nwere ike ịgụ aha ndị dị na envelopu ma ọ bụ hụ ihe dị n'ime.

Emume ahụ na-arụ ọrụ dịka ebu stampụ ukwu e gbubisịrị ụzọ isii ma nyefee ndị mmadụ isii nọ n'obodo dị iche iche. Onye ọ bụla na-agbazekwa mpempe nke ya mgbe ọrụ ahụ gwụchara. Ọ bụrụ na ọbụna otu mpempe efuo, ọ nweghị onye pụrụ iwughachi ebu ahụ ma bipụta stampụ adịgboroja.

## Mmejọ Ndị A Na-ahụkarị

- **Ịkpọ Sprout network upgrade.** Sprout bụ mmalite n'onwe ya. Ọ na-arụ ọrụ kemgbe block 0, yabụ na o nweghị ogo mmalite.
- **Ịchọ Sprout ZIP.** Usoro ZIP malitere mgbe e mesịrị site na Overwinter. A kọwara Sprout site na Nkọwapụta Protocol nke Zcash na nhazi Zerocash.
- **Iche na ị ghaghị ịtụkwasị ndị isii sonyere na Emume ahụ obi.** Otu onye sonyere eziokwu nke bibiri akụkụ nke ya ezuru iji wepụ proof ZEC e mepụtara aghụghọ.
- **Iche na e-akpa ego gị na-eji pool Sprout taa.** Ọtụtụ e-akpa ego na-eji pool nke e chebere echebe ọhụrụ malite na Sapling gaa n'ihu.
- **Ịtụ anya ibupụ ZEC n'ime Sprout mgbe NU7 gasịrị.** Azụmahia ụdị 4 adịkwaghị irè, yabụ enweghị ike imefu ego Sprout na netwọk ugbu a.

## Nkọwa okwu

| Okwu | Nkọwa dị mfe n'asụsụ Bekee |
|---|---|
| zk-SNARK | Zero-knowledge proof nke na-egosi na Azụmahia dị irè n'ekpugheghị onye zitere ya, onye natara ya, ma ọ bụ ego ole |
| Shielded pool | Akụkụ nzuzo nke Zcash ebe ego ole na ndị metụtara ya zoro ezo. Sprout pool bụ nke mbụ |
| z-address and t-address | z-address bụ nke e chebere echebe ma na-edobe nkọwa na nzuzo. t-address bụ Oha ma na-egosi nkọwa na ledger ọha |
| The Ceremony | Nhazi nke ọtụtụ ndị mere na 2016 nke mepụtara mkpụrụọdụ ọha nke Sprout ma mesịa tufuo toxic waste |
| Toxic waste | Mpempe igodo nzuzo sitere na Emume ahụ a ga-ebibi ka a ghara inwe ike ịmepụta ZEC adịgboroja |
| Consensus branch id 0 | Aha e nyere iwu Sprout, nke pụtara ntọala tupu network upgrade ọ bụla |

## Ajụjụ ndị a na-ajụkarị

Sprout ọ na-agbanwe ZEC m ma ọ bụ Nzuzo m taa? Mba. Sprout bụ akụkọ ihe mere eme, mmalite nke malitere chain e-akpa ego ZEC gị bi n'elu. Ego gị na Nzuzo gị taa dabere na e-akpa ego na nke e chebere echebe pool ị na-eji ugbu a, ọ bụghị n'ihe ọ bụla ị ga-eme gbasara Sprout.

Gịnị mere na ọnụọgụ ZIP adịghị maka Sprout? Usoro ZIP bidoro mgbe e mesịrị, ya na nkwalite Overwinter. Sprout bụ mbido mbụ, nke nkọwapụta Usoro Zcash na owuwu Zerocash o dabere na ya kọwara. ZIP 200 kpọtụrụ naanị Sprout mgbe e lechara anya azụ, dịka ID alaka consensus 0, ntọala dị tupu nkwalite ọ bụla.

Ọ dị m mkpa ịtụkwasị ndị mmadụ isii nọ na Emume [Ceremony] ahụ obi? E wuru nhazi [setup] ahụ ka naanị otu n’ime ha kwesịrị ịbụ onye eziokwu. Onye ọ bụla jidere mpempe nzuzo, ma ọ bụrụhaala na otu onye sonyere bibiri nke ya, a pụghị iwughachi nzuzo ahụ dum, ọ dịghịkwa onye pụrụ ịkpụpụta ZEC. A kpọpụtala aha ndị sonyere ise n’ihu ọha, otu onye anọgidekwara na-enweghị aha.

Sprout pool ọ bụ nke e-akpa ego m na-eji ugbu a? Eleghị anya ọ bụghị. Sprout bụ nke e chebere echebe pool mbụ, mana upgrades ndị mechara dịka Sapling webatara nhazi nke e chebere echebe ngwa ngwa, ọtụtụ e-akpa ego na-ejikwa pool ọhụrụ taa. Sprout ka dị mkpa dịka ọrụ gosiri na Azụmahia nzuzo, nke a pụrụ ịkwado, nwere ike ịrụ ọrụ na netwọk dị ndụ.

Gịnị mere Sprout ji dị iche na Bitcoin? Bitcoin na-etinye Kwụọ ụhwọ ọ bụla na ledger ọha ebe ego ole na Adreesị akpa ego pụtara ìhè. Sprout gbakwụnyere Azụmahia nke e chebere echebe nke na-ezo onye zitere ya, onye natara ya, na ego ole, ebe ọ ka na-ekwe netwọk ịkwado na Azụmahia ahụ dị irè. Ọ jigidere Adreesị akpa ego Oha kwa, ya mere ụdị abụọ ahụ bi n'otu chain.

## Nwalee nghọta gị

A na-akpọkarị Sprout network upgrade nke nwere ogo mmegharị. Gịnị mere nke ahụ ji bụrụ na ọ naghị ezucha oke?

<details>
<summary>Azịza</summary>

Sprout bụ mwepụta mbụ nke Zcash, ọ bụghị nkwalite e mere ka e mesịrị. Ọ nọwo na-arụ ọrụ kemgbe genesis block (block 0) na Ọktoba 28, 2016, ya mere enweghị ogo mmalite a ga-atụ aka na ya. Usoro network upgrade bịara ka e mesịrị wee kpọọ iwu Sprout dịka consensus branch ID 0, ntọala tupu nkwalite ọ bụla.
</details>

### Akụrụngwa

[ZIP 200: Usoro Network Upgrade](https://zips.z.cash/zip-0200)

[Zcash network upgrades](https://z.cash/upgrade/)

[Electric Coin Company: Mmalite Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Nhazi Emume ahụ](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Hụ kwa

[Nke e chebere echebe Pools](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash Network Upgrades](../start-here/network-upgrades)

[Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Peeji Ndị Metụtara

- [Overwinter](/zcash-tech/overwinter): network upgrade mbụ mgbe Sprout gachara.
- [Sapling](/zcash-tech/sapling): nhazi nke e chebere echebe [shielded] nke ọsọ ya ka elu nke soro Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): proof ndị na-eme ka Azụmahia [transaction] nke Sprout bụrụ nke Nzuzo [privacy] ma nwee ike inyocha.
- [Pools nke e chebere echebe](/using-zcash/shielded-pools): otu pool nke Sprout si atụnyere pool ndị a na-eji taa.
- [NU7](/zcash-tech/nu7): network upgrade nke kwụsịrị imefu ego site na pool nke Sprout.
- [Ịnwetaghachi Ego](/using-zcash/recovering-funds): ndabere banyere nhọrọ maka ego fọdụrụ ochie.

---

Usoro: [Ndepụta Network Upgrades](../start-here/network-upgrades) · Nke na-esote: [Overwinter](../zcash-tech/overwinter)
