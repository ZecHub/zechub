<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Sprout

> Zcash malitere ọrụ na October 28, 2016, ya na pool nke e chebere echebe Sprout.

> **Ịdọ aka ná ntị:** NU7 malitere ọrụ na mainnet n’ogo 3,543,405 na November 6, 2026 (UTC; lee [ZIP 259](https://zips.z.cash/zip-0259)). Kemgbe ahụ, ZEC dị na pool Sprout enweghịzi ike imefu n’ihi na Azụmahia nke ụdị 4 adịghịzi arụ ọrụ (ZIP 2003). Maka nkọwa gbasara ụzọ isi nwetaghachi ego, gụọ [Iweghachite ego](/using-zcash/recovering-funds).

## TL;DR

* Sprout malitere ọrụ Zcash, ọ na-arụkwa ọrụ kemgbe block mbụ na October 28, 2016.
* Ọ webatara Azụmahia nke e chebere echebe mbụ bara uru na zk-SNARK: a na-ezo onye zitere ya, onye natara ya na ego ole ọ bụ, netwọk ahụ nwekwara ike ịchọpụta na Azụmahia ahụ ziri ezi.
* Usoro ọha ya sitere na Emume ahụ, nhazi nke mmadụ isii sonyere na ya, nke na-adịkwa nchebe ma ọ bụrụ na otu onye so na ya ebibie akụkụ nzuzo ya.
* Sprout bụ ntọala maka network upgrade niile sochirinụ. ZIP 200 kpọrọ iwu ya consensus branch ID 0.
* Kemgbe NU7, ZEC fọdụrụ na pool Sprout enweghịzi ike imefu. Ebibighị ego ndị ahụ. Lee [Iweghachite ego](/using-zcash/recovering-funds).

## Nkọwa bụ isi

Ihe ị ga-amụta: Sprout bụ ebe Zcash malitere, nke mbụ e jiri ego nzuzo a pụrụ ịchọpụta na blockchain na-arụ ọrụ.

Sprout bụ mmalite mbụ nke netwọk Zcash, ọ bụghị [network upgrade](/start-here/network-upgrades) e mere n’oge ọzọ. Ọ malitere ọrụ na block mbụ na October 28, 2016. Ọ dịghị ZIP nwere nọmba na-akọwa Sprout: usoro ZIP malitere mgbe e mesịrị na Overwinter, ya mere a na-akọwa Sprout site na Nkọwapụta Protocol mbụ Zcash na usoro iwu Zerocash e ji wuo ya. Ndị otu [Electric Coin Company](/zcash-organizations/electric-coin-company) (nke a na-akpọ Zerocoin Electric Coin Company n’oge ahụ), nke Zooko Wilcox duziri, bụ ndị wuru ma wepụta ya. Sprout webatara Azụmahia nke e chebere echebe mbụ bara uru na zk-SNARK na pool mbụ e chebere echebe, nke mere ka ndị mmadụ nwee ike izipu ZEC ka a na-ezo onye zitere ya, onye natara ya na ego ole ọ bụ, ebe netwọk ahụ ka na-enyocha na ngụkọta ego ndị ahụ dabara. Aha ahụ gosiri chain na-eto eto nke ka na-eto eto, nke otu ahụ tụrụ anya na ọ ga-etokwa.

Ihe mere nke a ji dị mkpa. Tupu Sprout, blockchain ọha niile na-egosi Kwụọ ụhwọ gị n’ihu ọha: onye ọ bụla nwere ike ịhụ onye kwụrụ onye ọzọ ụgwọ na ego ole ọ kwụrụ. Sprout bụ netwọk permissionless mbụ dị ndụ nke zoro nkọwa ndị ahụ, ma ka na-enye proof na ọ dịghị onye na-aghọgbu. Nke a dị mkpa maka Nzuzo ego nkịtị, ụdị Nzuzo ị na-atụ anya inweta site na ego akwụkwọ ma ọ bụ nkwupụta ụlọ akụ nke onye ọzọ na-enweghị ike ịgụ. O gosikwara na Nzuzo siri ike nke on-chain nwere ike ịrụ ọrụ n’eziokwu, ọ bụghị naanị ịbụ atụmatụ dị n’akwụkwọ. Emume trusted setup nke mere ka o kwe omume ghọrọ ihe atụ e ji atụ ọrụ cryptography ndị e mesịrị, usoro proof nke na-eji ebe nchekwa buru ibu ma na-ewe oge Sprout wepụtara bụkwa ihe kpaliri otu ahụ iwulite Sapling afọ abụọ ka e mesịrị.

### Pool mbụ e chebere echebe

Sprout kere ụdị Adreesị akpa ego abụọ. Adreesị Oha (t-addresses) na-arụ ọrụ ka nke Bitcoin, ebe nkọwa ya na-apụta n’akwụkwọ ndekọ ọha. Adreesị nke e chebere echebe (z-addresses) na-eziga ego n’ime Sprout [pool nke e chebere echebe](/using-zcash/shielded-pools), ebe a na-ezo onye zitere ego, onye natara ya na ego ole ọ bụ. Ihe na-eme ka nke a kwe omume bụ [zk-SNARKs](/zcash-tech/zk-snarks), proof zero-knowledge nke na-eme ka Azụmahia gosipụta na ọ dị mma, na-enweghị imefu ego ugboro abụọ nakwa na ngụkọta ego dabara, n’agbanyeghị na e kpugheghị nkọwa ọ bụla. Sprout bụ nke mbụ e ji nke a rụọ ọrụ n’ezi ọnọdụ, na cryptocurrency dị ndụ.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Emume ahụ

zk-SNARKs dị na Sprout chọrọ usoro ọha, imepụta ha n’ụzọ dị nchebe chọkwara nhazi otu ugboro a kpọrọ Emume ahụ. Onye ọ bụla n’ime mmadụ isii sonyere, nọ n’ebe dị iche iche ma dị anya, mepụtara otu akụkụ nzuzo a na-akpọ ihe mkpofu na-egbu egbu. Ọ bụrụ na onye ọ bụla achịkọta akụkụ niile ọzọ, ọ ga-enwe ike imepụta ZEC n’efu. Nhazi ahụ mere ka ihe ize ndụ a bụrụ iwu dị mfe: ọ bụrụhaala na opekata mpe otu onye so na ya bibiri akụkụ nke ya, a gaghị enwe ike iwughachi nzuzo ahụ dum, ya mere aghụghọ agaghị ekwe omume. Ndị sonyere a kpọpụtara aha ha n’ihu ọha gụnyere Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd na Derek Hinch nke NCC Group. Otu onye sonyere họọrọ ịnọ n’amaghị aha.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Mmalite

Sprout bụ ntọala mgbanwe niile sochirinụ dabere na ya. Mgbe usoro network upgrade bịara na Overwinter, o kpọrọ iwu mbụ ahụ consensus branch ID 0, nke pụtara naanị na etinyebeghị upgrade ọ bụla. Ihe niile sochirinụ (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, na ndị ọzọ) dị n’elu chain Sprout malitere. A mara ọkwa mmalite ahụ na August 2016, ka block mbụ pụta na October 28; Emume ahụ mere n’ime izu ndị bu ya ụzọ, oge e debere n’ime koodu block mbụ na-egosikwa October 28, 2016, n’elekere 07:56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Ihe a na-ahụ anya / Ntụnyere

Sprout na-arụ ọrụ ka ụlọ ọrụ nzipu ozi mbụ nwere mgbidi enyo. Onye ọ bụla nwere ike ikiri akwụkwọ ozi ka a na-etinye ma na-ewepụta, onye ọ bụla nwekwara ike ịchọpụta na akwụla stampụ ọ bụla. Ọ dịghị onye nwere ike ịgụ aha ndị dị n’elu envelopu ma ọ bụ hụ ihe dị n’ime ya.

Emume ahụ dị ka e kewara ihe e ji akpụ stampụ ukwu ụzọ isii, nyezie mmadụ isii bi n’obodo dị iche iche. Onye ọ bụla na-agbaze akụkụ nke ya mgbe ọrụ ahụ gwụchara. Ọ bụrụgodị na otu akụkụ efuo, ọ dịghị onye ga-enwe ike iwughachi ihe ahụ akpụzi stampụ ma bipụta stampụ adịgboroja.

## Mmejọ ndị a na-emekarị

- **Ịkpọ Sprout network upgrade.** Sprout bụ mmalite ahụ n’onwe ya. Ọ na-arụ ọrụ kemgbe block 0, ya mere o nweghị ogo mmalite.
- **Ịchọ Sprout ZIP.** Usoro ZIP malitere mgbe e mesịrị na Overwinter. A na-akọwa Sprout site na Nkọwapụta Protocol Zcash na usoro iwu Zerocash.
- **Iche na ị ga-atụkwasị ndị sonyere Emume isii niile obi.** O zuru ezu ma ọ bụrụ na otu onye na-ekwu eziokwu bibie akụkụ nke ya iji gbochie imepụta ZEC n’ụzọ aghụghọ.
- **Iche na e-akpa ego gị na-eji pool Sprout taa.** Ọtụtụ e-akpa ego na-eji pool ọhụrụ e chebere echebe, malite na Sapling.
- **Ịtụ anya na ị ga-ebupụ ZEC na Sprout mgbe NU7 gasịrị.** Azụmahia ụdị 4 adịghịzi arụ ọrụ, ya mere enweghị ike imefu ego Sprout na netwọk dị ugbu a.

## Ihe mere Sprout na 2026

Sprout kwụsịrị ịnakwere ego ọhụrụ mgbe [Canopy](/zcash-tech/canopy) malitere ọrụ na 2020. NU7 mechiri ụzọ ikpeazụ e nwere isi jiri mefu ihe fọdụrụ.

1. **September 2026:** na ntuli aka ndị ji mkpụrụ ego NU7, ndị ntuli aka kwadoro ịkwụsị Azụmahia Sprout. Lee [Ịtụ vootu ndị ji mkpụrụ ego e chebere echebe](/zcash-tech/shielded-coinholder-voting).
2. **November 6, 2026:** NU7 malitere ọrụ na block 3,543,405. Ọ na-ajụ Azụmahia ụdị 4, naanị ụdị Azụmahia nwere ike imefu ego Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Mgbe nke ahụ gasịrị:** ihe dị ka 12,224 ZEC fọdụrụ na pool, dị ka ZecStats nke [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze) zoro aka na ya si kwuo. Otu izu tupu mgbe ahụ, ihe dị ka 22,263 ZEC ka fọdụrụ, dị ka [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool) si kwuo.

A pụghị imefu mkpụrụ ego ndị ahụ n’okpuru iwu dị ugbu a, ọbụna onye nwere igodo ziri ezi. Edebeghị ha ọkụ, ha ka dịkwa n’ime mkpokọta ego e wepụtara. ZIP 2003 na-ahapụ ohere ime ka e nwee ike ịnweta ha ọzọ site na upgrade ga-eme n’ọdịnihu, ma dọọ aka ná ntị na o nwere ike ghara ikwe omume ịmalite imefu ha ọzọ. Sean Bowe atụpụtala usoro mgbake nke ndị nwe ya ga-eji proof na ha bụ ndị nwe ego ahụ, bufee ego ahụkwa n’ime pool a na-akwado, ma akwadobeghị usoro mgbake ọ bụla. Adreesị Sprout na-amalite na "zc", nke na-enyere aka mgbe a na-enyocha ndekọ e-akpa ego ochie.

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| zk-SNARK | Proof zero-knowledge nke na-egosi na Azụmahia ziri ezi n’ekpugheghị onye zitere ya, onye natara ya ma ọ bụ ego ole ọ bụ |
| Pool nke e chebere echebe | Akụkụ nzuzo nke Zcash ebe a na-ezo ego ole na ndị sonyere na ya. Pool Sprout bụ nke mbụ |
| z-address na t-address | A na-echebe z-address, a na-ezokwa nkọwa ya. t-address bụ Oha, nkọwa ya na-apụtakwa n’akwụkwọ ndekọ ọha |
| Emume ahụ | Nhazi nke ọtụtụ ndị sonyere na ya na 2016, nke mepụtara usoro ọha Sprout wee tụfuo ihe mkpofu na-egbu egbu |
| Ihe mkpofu na-egbu egbu | Akụkụ igodo nzuzo sitere na Emume ahụ nke a ga-ebibi ka a ghara imepụta ZEC n’ụzọ aghụghọ |
| Consensus branch id 0 | Aha e nyere iwu Sprout, nke pụtara ntọala tupu network upgrade ọ bụla |

## Ajụjụ ndị a na-ajụkarị

Sprout ọ na-agbanwe ZEC m ma ọ bụ Nzuzo m taa? Ọ bụ naanị ma ọ bụrụ na ị ka nwere ZEC n’ime pool Sprout. NU7 mere ka ZEC ahụ ghara inwe ike imefu na November 6, 2026. Ọ naghị emetụta ZEC dị na pool ọhụrụ, Nzuzo gị n’ebe ahụkwa dabere na e-akpa ego na pool ị na-eji ugbu a.

Enwere m ike ịweghachite ZEC fọdụrụ na Sprout? Ọ bụghị ugbu a. Akwadobeghị usoro mgbake ọ bụla. ZIP 2003 na-ahapụ ohere iweghachi ohere iji nweta ha site na upgrade ga-eme n’ọdịnihu, ma dọọ aka ná ntị na o nwere ike ọ gaghị eme, Sean Bowe atụpụtawokwa usoro mgbake. Edebeghị mkpụrụ ego ndị ahụ ọkụ.

Gịnị mere na e nweghị nọmba ZIP maka Sprout? Usoro ZIP malitere mgbe e mesịrị, na upgrade Overwinter. Sprout bụ mmalite mbụ, a na-akọwakwa ya na Nkọwapụta Protocol Zcash na usoro iwu Zerocash e ji wuo ya. ZIP 200 kpọtụrụ Sprout naanị mgbe e mesịrị, dịka consensus branch ID 0, ya bụ ntọala tupu upgrade ọ bụla.

Ọ dị m mkpa ịtụkwasị mmadụ isii nọ na Emume ahụ obi? E mere nhazi ahụ ka otu onye n’ime ha na-ekwu eziokwu zuo ezuo. Onye ọ bụla nwere otu akụkụ nzuzo, ọ bụrụhaala na otu onye so na ya bibiri nke ya, a gaghị enwe ike iwughachi nzuzo ahụ dum, ọ dịghịkwa onye ga-enwe ike imepụta ZEC n’ụzọ aghụghọ. A kpọpụtala aha mmadụ ise sonyere n’ihu ọha, otu onye ọzọ ahọrọla ịnọ n’amaghị aha.

Pool Sprout ọ bụ nke e-akpa ego m na-eji ugbu a? O yikarịrị ka ọ bụghị. Sprout bụ pool mbụ e chebere echebe, ma upgrades ndị sochirinụ dị ka Sapling webatara usoro nchebe ngwa ngwa, ọtụtụ e-akpa ego na-ejikwa pool ọhụrụ taa. Sprout ka dị mkpa dịka ọrụ gosipụtara na Azụmahia nzuzo nke a pụrụ ịchọpụta nwere ike ịrụ ọrụ na netwọk dị ndụ.

Gịnị mere Sprout ji dị iche na Bitcoin? Bitcoin na-etinye Kwụọ ụhwọ niile n’akwụkwọ ndekọ ọha, ebe ego ole na Adreesị akpa ego pụtara ìhè. Sprout gbakwunyere Azụmahia e chebere echebe nke na-ezo onye zitere ya, onye natara ya na ego ole ọ bụ, ma ka na-eme ka netwọk ahụ nwee ike ịchọpụta na Azụmahia ahụ ziri ezi. O dokwara Adreesị Oha, ya mere ụdị abụọ ahụ dị n’otu chain.

## Nyochaa nghọta gị

A na-akpọkarị Sprout network upgrade nwere ogo mmalite. Gịnị mere nke a na-ezughị oke?

<details>
<summary>Azịza</summary>

Sprout bụ mmalite mbụ nke Zcash, ọ bụghị upgrade e mere mgbe e mesịrị. Ọ na-arụ ọrụ kemgbe block mbụ (block 0) na October 28, 2016, ya mere o nweghị ogo mmalite a ga-ezo aka na ya. Usoro network upgrade bịara mgbe e mesịrị, kpọọ iwu Sprout consensus branch ID 0, ya bụ ntọala tupu upgrade ọ bụla.
</details>

### Ihe ndị ọzọ

[ZIP 200: Usoro Network Upgrade](https://zips.z.cash/zip-0200)

[Zcash network upgrade](https://z.cash/upgrade/)

[Electric Coin Company: Mmalite Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Nhazi Emume ahụ](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash na-achọ ịkpọchi $16 nde n’ime pool Nzuzo ya kacha ochie](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Lee kwa

[Pool ndị e chebere echebe](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash Network Upgrade](/start-here/network-upgrades)

[Gịnị bụ ZEC na Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Ibe ndị metụtara ya

- [Overwinter](/zcash-tech/overwinter): network upgrade mbụ sochiri Sprout.
- [Sapling](/zcash-tech/sapling): usoro e chebere echebe dị ngwa karịa nke sochiri Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): proof ndị na-eme ka Azụmahia Sprout bụrụ nke nzuzo ma bụrụkwa nke a pụrụ ịchọpụta.
- [Pool ndị e chebere echebe](/using-zcash/shielded-pools): otú pool Sprout si dị iche na pool ndị a na-eji taa.
- [NU7](/zcash-tech/nu7): upgrade kwụsịrị imefu ego na pool Sprout.
- [Iweghachite ego](/using-zcash/recovering-funds): nkọwa gbasara ụzọ a ga-esi edozi ego ochie fọdụrụ.

---

Usoro: Ndepụta [Network Upgrade](/start-here/network-upgrades) · Nke na-esote: [Overwinter](/zcash-tech/overwinter)
