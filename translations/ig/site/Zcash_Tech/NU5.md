<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 malitere ịrụ ọrụ na mainnet nke Zcash na block 1,687,104 (Mee 31, 2022 UTC).

> **Ndekọ akụkọ ihe mere eme.** Peeji a na-akọwa NU5 dịka ọ dị mgbe ọ malitere na Mee 31, 2022. network upgrade ndị mechara nwere ike ịgbanwe iwu ndị a. Maka ọnọdụ ugbu a, lee [Network Upgrades](/start-here/network-upgrades).

NU5 (Network Upgrade 5) bụ nke isii Zcash [network upgrade](../start-here/network-upgrades), nke [ZIP 252](https://zips.z.cash/zip-0252) wepụtara. Ọ bụ nnukwu nkwalite cryptographic. Ọ webatara Orchard, protocol Kwụọ ụhwọ (payment) nke e chebere echebe (shielded), nke e wuru n'elu usoro proving Halo 2, tinyere Adreesị akpa ego (address) ndị jikọtara ọnụ na usoro Azụmahia (transaction) mbipụta 5 ọhụrụ. NU5 pụtara na mwepụta Electric Coin Company zcashd v5.0.0. E wepụrụ zcashd kemgbe ahụ; lee [Full Nodes](/zcash-tech/full-nodes).

## Nleba anya ngwa ngwa

| | |
|---|---|
| **Emebere ya** | Mainnet block 1,687,104, Mee 31, 2022 (UTC) |
| **A na-akpọkwa ya** | Network Upgrade 5, network upgrade nke isii nke Zcash |
| **Ndị wepụtara ya** | [ZIP 252](https://zips.z.cash/zip-0252), batara na zcashd 5.0.0 |
| **Consensus branch id** | c2d6d0b4 |
| **Mgbanwe ndị bụ isi** | pool Orchard na Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), Adreesị akpa ego jikọtara ọnụ ([ZIP 316](https://zips.z.cash/zip-0316)), Azụmahia version 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Trusted setup** | Ọ dịghị maka Orchard |
| **Kemgbe Ironwood** | Orchard na-emefu naanị (NU6.3, Julaị 28, 2026) |

## Ihe kpatara ọ dị mkpa

pool nke e chebere echebe nwere naanị ntụkwasị obi nke setup nke kere ya nwere. pool abụọ mbụ nke e chebere echebe nke Zcash, Sprout na Sapling, nke ọ bụla chọrọ emume trusted setup otu oge iji wepụta paramita nzuzo ha. Ọ bụrụ na e debeere paramita ndị ahụ karịa ibibi ha, mmadụ nwere ike ibipụta ZEC adịgboroja n'enweghị onye hụrụ ya. pool Orchard nke NU5 mechiri nchegbu ahụ site n'iji Halo 2 proving system, nke na-achọghị ụdị emume ahụ.

## Trusted setup

[Orchard](../zcash-tech/orchard) bụ protocol nke e chebere echebe nke NU5 webatara, nke akọwara na [ZIP 224](https://zips.z.cash/zip-0224). Ewuru ya na Halo 2 proving system, nke na-eji usoro a na-akpọ PLONKish arithmetization na Pallas na Vesta curve cycle. Uru ọ bara n'ọrụ dị mfe: Halo 2 achọghị trusted setup ma ọ bụ structured reference string, ya mere ọ dịghị paramita nzuzo a ga-eji eme ihe ọjọọ.

Sprout na Sapling dabere na trusted setup. Otu ìgwè mmadụ mere emume iji wuo paramita nke pool ọ bụla, na onye ọ bụla aghaghị ịtụkwasị obi na opekata mpe otu n'ime ha bibiri akụkụ ha nke ihe nzuzo ahụ. Orchard wepụrụ echiche ahụ. pool ndị ochie ka dị mgbe NU5 gasịrị, ya mere nkwe enweghị setup na-emetụta ego ị na-edebe na pool Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## Ihe NU5 gbanwere

NU5 chịkọtara ọtụtụ mgbanwe consensus, nke emebere ọnụ na block 1,687,104.

1. Ọ gbakwunyere pool Orchard nke e chebere echebe (ZIP 224), protocol ahụ dabere na Halo 2 nke akọwara n'elu.
2. Ọ gbakwunyere usoro Azụmahia version 5 (ZIP 225), nhazi e megharịrị nke nwere mpaghara dị iche iche maka data Oha (transparent), Sapling, na Orchard ọhụrụ. E wepụrụ ubi Sprout, na usoro version 4 nke ochie ka dị irè mgbe emebere ya.
3. Ọ webatara Adreesị akpa ego jikọtara ọnụ na viewing key ndị jikọtara ọnụ (ZIP 316), nke akọwara n'akụkụ na-esote.
4. Ọ nakweere non-malleability nke njirimara Azụmahia (ZIP 244), ụzọ ọhụrụ nke ịgbakọ id Azụmahia nke na-ekewa ihe Azụmahia na-eme na proof na signature ndị na-enye ya ikike.
5. Ọ nakweere canonical Jubjub point encodings (ZIP 216) iji wepụ encodings na-abụghị ọkọlọtọ na imesi iwu ike gbasara ihe a ga-ewere dịka Azụmahia ziri ezi.
6. Ọ kwere ka egbasa Azụmahia version 5 gafee netwọk peer-to-peer (ZIP 239).

NU5 megharịkwara ọtụtụ ZIP dị adị (32, 203, 209, 212, 213, 221, na 401) ka ha wee buru pool Orchard ọhụrụ n'uche.

## Adreesị akpa ego jikọtara ọnụ

Tupu NU5, pool ọ bụla nwere ụdị Adreesị akpa ego nke ya, na onye na-eziga aghaghị ịmara ụdị ị chọrọ. Adreesị akpa ego jikọtara ọnụ, nke akọwara na [ZIP 316](https://zips.z.cash/zip-0316), na-agbanwe nke ahụ. Otu Adreesị akpa ego jikọtara ọnụ nwere ike ịchịkọta ndị nnata maka ihe karịrị otu pool, ya mere e-akpa ego (wallet) onye na-eziga na-ahọrọ naanị nke kacha mma ọ na-akwado.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Viewing key ndị jikọtara ọnụ na-arụ ọrụ n'otu ụzọ ahụ maka ilele. Ha na-enye ohere ilele naanị ọgụgụ gafee pool ndị Adreesị akpa ego kpuchiri. Maka ihe ndị ọzọ gbasara nke ahụ, lee peeji [Viewing Keys](../zcash-tech/viewing-keys).

## Ebe NU5 nọ

NU5 sochiri network upgrade ndị mbụ nke Zcash: Overwinter, Sapling, Blossom, Heartwood, na Canopy. Emebere ya na mainnet na Mee 31, 2022. A họọrọ curve cycle nke Orchard n'ihi na ọ na-akwado recursion, nke bụ ntọala maka ọrụ scaling mechara. NU5 bụ onye bu ya ụzọ kpọmkwem maka usoro network upgrade NU6 na NU6.x, nke e wuru n'elu pool Orchard ma mechaa mezie ya.

## Nkọwa bụ isi

Nsogbu trusted-setup: Sprout (2016) na Sapling (2018) chọrọ emume otu oge nke ọ bụla iji wepụta paramita nzuzo, na nchekwa dabere na opekata mpe otu onye sonyere bibiri mpempe ha. Ọ bụrụ na onye sonyere ọ bụla debeere otu akwụkwọ na nzuzo, ọ gaara ekwe omume ibipụta ZEC adịgboroja. Orchard wepụrụ echiche ahụ kpamkpam: Halo 2 anaghị eji trusted setup ma ọ bụ structured reference string, ya mere ọ dịghị ihe nzuzo ọ bụla a ga-eji eme ihe ọjọọ.

NU5 chịkọtara ọtụtụ mgbanwe consensus, nke emebere ọnụ: pool Orchard (ZIP 224), usoro Azụmahia version 5 (ZIP 225), Adreesị akpa ego jikọtara ọnụ (ZIP 316), non-malleability nke id Azụmahia (ZIP 244), canonical Jubjub point encodings (ZIP 216), na mgbasa peer-to-peer nke Azụmahia v5 (ZIP 239). Ọ megharịkwara ZIP 32, 203, 209, 212, 213, 221, na 401 ka ha buru pool ọhụrụ ahụ n'uche.

## Ntụnyere anya

pool ndị ochie dị ka igbe nchekwa ndị e mepụtara koodu mkpọghe ha n'emume ìgwè otu oge — ị na-atụkwasị obi na onye ọ bụla sonyere dọwara akwụkwọ ya. Orchard bụ igbe nchekwa nke mkpọchi ya na-enyocha onwe ya ọzọ n'oge ọ bụla e ji ya: ọ dịghị emume, ọ dịghị isi ihe nzuzo, ọ dịghị ihe a gaara edebe. Adreesị akpa ego jikọtara ọnụ bụ kaadị aha nke na-edepụta ọnụ ụzọ ọ bụla — Oha, Sapling, Orchard — na onye ọbịa na-ahọrọ ọnụ ụzọ ọ nwere ike imepe n'ezie.

## Nnyocha miri emi

Halo 2 na-eji PLONKish arithmetization na Pallas na Vesta curve cycle — curve abụọ nwere enyi pairing nke na-emeju ibe ha, nke ahụ bụ ihe na-enyere recursion aka: proof ndị na-enyocha proof ndị ọzọ. Recursion ahụ bụ ntọala nke ọrụ scaling mechara nke Zcash wulitere. Nhazi Azụmahia v5 na-ekewa mpaghara Oha, Sapling, na Orchard ma wepụ ubi Sprout; usoro version 4 nke ochie ka dị irè mgbe emebere ya. ZIP 244 na-agbakọ id Azụmahia ọzọ site na ihe Azụmahia na-eme, ọ bụghị site na proof na signature ndị na-enye ya ikike, na-emechi ụzọ malleability.

## Mmejọ ndị a na-emekarị

- **Iche na NU5 wepụrụ trusted setup maka pool ọ bụla.** Ọ bụ naanị Orchard ka enweghị emume; paramita Sapling ka dị, ya mere nkwe enweghị setup na-emetụta ego e debere na Orchard.
- **Iche na Adreesị akpa ego ma ọ bụ e-akpa ego ochie akwụsịla ịrụ ọrụ.** NU5 gbakwunyere nhọrọ; ụdị Adreesị akpa ego nke pool ọ bụla na usoro Azụmahia v4 ka dị irè.
- **Igbagwoju Orchard na Halo 2 anya.** Orchard bụ protocol/pool nke e chebere echebe; Halo 2 bụ proving system ọ na-eji arụ ọrụ.
- **Iwere Adreesị akpa ego jikọtara ọnụ dịka naanị ụdị Adreesị akpa ego.** Ha bụ usoro ọzọ ị nwere ike iji mgbe e-akpa ego gị kwadoro ha.
- **Ikwere na NU5 gbanwere mwepụta ma ọ bụ Nzuzo (privacy) dị adị.** Ọ gbakwunyere pool na usoro; e metụghị ZEC dị adị na Nzuzo ya.


## Ihe mere Orchard mechara

Orchard rụrụ ọrụ ruo afọ anọ tupu ntụpọ pụta ìhè. Na ngwụcha Mee 2026, onye nchọpụta Taylor Hornby hụrụ ntụpọ soundness na circuit Orchard: mmachi na-efu na otu gadget (CVE-2026-54496) nke dị kemgbe NU5. Enweghị ihe akaebe na e jiri ya mee ihe ọjọọ.

1. **Juun 2, 2026:** otu soft fork mberede kwụsịtụrụ Azụmahia Orchard.
2. **Juun 3, 2026:** [NU6.2](/zcash-tech/nu6-2) meziri circuit ahụ ma mee ka Orchard rụọ ọrụ ọzọ.
3. **Julaị 28, 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) gbakwunyere pool ọhụrụ nke e chebere echebe. Orchard ghọrọ nke na-emefu naanị: uru nwere ike isi na ya pụọ, ọ dịghị uru ọhụrụ nwere ike ịbanye.

Adreesị akpa ego jikọtara ọnụ na-aga n'ihu na-arụ ọrụ, n'ihi na Ironwood na-eji otu nhazi nnata dịka Orchard. Peeji [Halo](/zcash-tech/halo) na-akọwa ntụpọ ahụ n'ụzọ zuru ezu.

## Nkọwa okwu

| Okwu | Nkọwa doro anya |
|---|---|
| Network upgrade (NU) | Mgbanwe ahaziri ahazi na iwu consensus nke Zcash, nke emebere n'ogo block a kara aka |
| Orchard | pool nke e chebere echebe nke NU5 webatara, nke e wuru na Halo 2 proving system |
| Halo 2 | Proving system nke dị n'azụ Orchard nke na-achọghị trusted setup |
| Trusted setup | Emume otu oge nke na-emepụta paramita nzuzo nke pool, nke a ghaghị ịtụkwasị obi na ha bibiri ha |
| Unified Address | Otu Adreesị akpa ego nke nwere ike ịchịkọta ndị nnata maka ihe karịrị otu pool (ZIP 316) |
| Consensus branch id | Njirimara na-egosi usoro iwu nke Azụmahia so na ya |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="NU5 ọ̀ na-agbanwe ZEC m ma ọ bụ Nzuzo m?">

Mba. NU5 gbakwunyere pool ọhụrụ nke e chebere echebe na usoro Adreesị akpa ego ọhụrụ. E metụghị ZEC gị dị adị, e belataghịkwa Nzuzo gị. N'oge ahụ, ịkwaga ego n'ime Orchard nyere gị pool nke na-achọghị trusted setup. Orchard anaghịzi anabata uru ọhụrụ kemgbe Ironwood (NU6.3), ya mere ego ọhụrụ nke e chebere echebe na-aga na pool Ironwood.

</FaqItem>

<FaqItem q="Gịnị bụ Orchard?">

Orchard bụ protocol nke e chebere echebe nke Zcash nke NU5 webatara. Ọ na-arụ ọrụ na Halo 2 proving system, ya mere ọ na-achọghị emume trusted setup.

</FaqItem>

<FaqItem q="Ọ̀ dị ihe m ga-eme?">

Mba. e-akpa ego a na-akwado na-ahụ maka NU5 n'aha gị. Ị nwere ike ịnọgide na-eji Adreesị akpa ego ochie, na ị nwere ike ịmalite iji Adreesị akpa ego jikọtara ọnụ mgbe e-akpa ego gị nyere ha.

</FaqItem>

<FaqItem q="Gịnị bụ Adreesị akpa ego jikọtara ọnụ?">

Otu Adreesị akpa ego nke nwere ike ijide ndị nnata maka ihe karịrị otu pool. e-akpa ego onye na-eziga na-ahọrọ pool ọ na-akwado, ya mere ị gaghị enye Adreesị akpa ego dị iche maka ụdị ọ bụla.

</FaqItem>

<FaqItem q="NU5 ọ̀ na-ewepụ trusted setup na ego ochie m?">

Ọ bụghị maka ihe ndị gara aga. Orchard achọghị trusted setup, mana paramita mbụ nke pool Sapling ka dị mgbe NU5 gasịrị. Nkwe enweghị setup na-emetụta ego e debere na pool Orchard.

</FaqItem>

<FaqItem q="Ụdị Azụmahia ochie ọ̀ kwụsịrị ịrụ ọrụ?">

Ọ bụghị n'oge ahụ. NU5 gbakwunyere usoro version 5, na usoro version 4 nke ochie ka dị irè mgbe emebere ya. NU7 mere ka Azụmahia version 4 ghara ịdị irè mgbe o mere na Nọvemba 6, 2026 ([ZIP 259](https://zips.z.cash/zip-0259), nke na-ewebata ZIP 2003).

</FaqItem>

## Nyochaa nghọta gị

**Sprout na Sapling chọrọ emume trusted setup. Gịnị ka pool Orchard nke NU5 gbanwere gbasara nke ahụ, na gịnị kpatara ọ dị mkpa?**

E wuru Orchard na Halo 2 proving system, nke na-achọghị trusted setup na structured reference string. Nke ahụ na-ewepụ ihe ize ndụ na paramita nzuzo fọdụrụnụ nwere ike iji mepụta ZEC adịgboroja. Nkwe ahụ na-emetụta ego e debere na pool Orchard. Paramita Sapling ndị ochie ka dị mgbe NU5 gasịrị.

## Ihe enyemaka

- [ZIP 252: Mwepụta nke NU5 Network Upgrade](https://zips.z.cash/zip-0252)
- [ZIP 224: Protocol nke e chebere echebe Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Usoro Azụmahia Version 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Adreesị akpa ego jikọtara ọnụ na Viewing Key ndị jikọtara ọnụ](https://zips.z.cash/zip-0316)
- [Network Upgrade 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: mwepụta zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Hụkwa

- [Zcash Network Upgrades](../start-here/network-upgrades)
- [Pool ndị e chebere echebe](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Peeji ndị metụtara

- [Orchard](./Orchard.md) — otú protocol nke e chebere echebe nke NU5 webatara si arụ ọrụ
- [Halo](./Halo.md) — proving system na-enweghị trusted setup nke dị n'azụ Orchard
- [Adreesị akpa ego jikọtara ọnụ](./Unified_Addresses.md) — nnyocha miri emi banyere Adreesị nke ZIP 316
- [Sapling](./Sapling.md) — pool nke e chebere echebe gara aga, nke ka jikọtara na emume ya
- [NU6](./NU6.md) — network upgrade na-esote, nke e wuru na pool Orchard
- [zk_SNARKS](./zk_SNARKS.md) — teknụzụ zero-knowledge nke dị n'okpuru

---

Usoro: [ndepụta Network Upgrades](../start-here/network-upgrades) · Nke gara aga: [Canopy](../zcash-tech/canopy) · Nke na-esote: [NU6](../zcash-tech/nu6)
