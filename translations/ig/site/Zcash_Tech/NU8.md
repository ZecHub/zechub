<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# NU8, A kọwara ya n’ụzọ dị mfe

*Mkpọchi ọhụrụ maka ụlọ Zcash*

> **Ọnọdụ dịka na Disemba 19, 2026:** NU8 rụọ ọrụ na Mainnet na block **3,685,000** na Disemba 17, 2026 n’elekere 03:33 UTC (n’abalị Disemba 16 na mpaghara oge US). [ZIP 280](https://zips.z.cash/zip-0280) setịpụrụ ogo a na Disemba 13, 2026; ọ ka nọ n’ọnọdụ Draft. NU8 rụọ ọrụ na Testnet na block 4,726,000.

## Na nkenke

- NU8 bụ Zcash [network upgrade](/start-here/network-upgrades) kachasị ọhụrụ. Ọ na-akwado Zcash maka kọmputa quantum.
- ZEC Oha na-enweta ụdị Adreesị akpa ego ọhụrụ. Enwere ike iji **Bonsai** naanị mefuo mkpụrụ ego ezigara ebe ahụ; ọ bụ signature e ji ọrụ hash rụọ.
- Pool **Sapling** ga-abụ naanị ebe a ga-esi pụọ. Ị ka nwere ike imefu ma bugharịa mkpụrụ ego Sapling, ma mkpụrụ ego ọhụrụ agaghịzi abanye.
- Azụmahịa na-enweta usoro ọhụrụ, **v7**. Usoro ochie ka na-arụ ọrụ.
- Blocks ga-anọgide na sekọnd 25. NU8 rụọ ọrụ na Mainnet na block 3,685,000 na Disemba 17, 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Onye kwesịrị ịgụ nke a

- Ndị ọhụrụ hụrụ …NU8… ma ọ bụ …Zcash… n’akụkọ ma chọọ nkọwa dị mkpirikpi
- Onye ọ bụla na-edobe ZEC na Adreesị akpa ego Oha, Adreesị akpa ego Sapling ma ọ bụ hardware wallet
- Ndị ode akwụkwọ na ndị nhazi chọrọ otu ibe ha ga-ejikọta

<br/>

## Ụlọ Zcash

Were ya na Zcash bụ ụlọ nwere ọnụ ụzọ atọ.

- **Ihu ụlọ ahịa enyo** bụ akụkụ Oha. Adreesị akpa ego Oha `t` na-arụ ọrụ dị ka nke Bitcoin, onye ọ bụla nwekwara ike ileba anya n’ime ya. Atụmatụ ndị nta akụkọ na-ekwu na e nwere ihe dị ka nde 7.45 ZEC ebe ahụ, ndị igodo ọha ha ekpughereworị ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ọnụ ụzọ dị n’akụkụ** bụ [Sapling](/zcash-tech/sapling), pool nke e chebere echebe nke ochie.
- **Igbe nchekwa** bụ [Ironwood](/zcash-tech/ironwood), pool nke e chebere echebe nke ọhụrụ. Enwere ike ibuga notes ya n’ime protocol post-quantum nke ga-abịa n’ọdịnihu.

Otu nnukwu kọmputa quantum nwere ike otu ụbọchị imeghe mkpọchi ochie, n’ihi na ha dabere na mgbakọ elliptic-curve. Igwe dị otu a adịghị taa. Ndị mmepe Zcash họọrọ ịgbanwe mkpọchi n’oge, mgbe ọ dịghị onye na-anwa aka ụzọ.

<br/>

## Ihe NU8 na-agbanwe

### Mkpọchi ọhụrụ maka ihu ụlọ ahịa

Taa, a na-eji signature ECDSA emefu mkpụrụ ego Oha. Kọmputa quantum nwere ike ịmepụta nke adịgboroja. NU8 na-agbakwunye ụdị Adreesị akpa ego ọhụrụ, nke a na-eji **Bonsai** emefu mkpụrụ ego ya ([ZIP 274](https://zips.z.cash/zip-0274)). A rụrụ Bonsai naanị site na ọrụ hash, ndị nyocha amaghị mwakpo quantum ngwa ngwa ọ bụla nwere ike imebi hash dị mma. Hardware wallet na-eji ya bịanye aka n’ime sekọnd. Iwu maka itinye ya na Zcash dị na [ZIP 273](https://zips.z.cash/zip-0273).

Mkpụrụ ego Oha ochie ka na-arụ ọrụ, a na-emefukwa ha dịka a na-eme taa. Naanị mkpụrụ ego ezigara n’ụdị Adreesị akpa ego ọhụrụ ga-enweta nchebe ọhụrụ a, ya mere ndị mmadụ ga-achọ ịkwaga mkpụrụ ego ha ozugbo e-akpa ego kwadoro ya.

A ka na-enyocha nhazi Bonsai, enwebeghịkwa nyocha nchekwa nke onwe ya.

### Sapling ga-abụ naanị ebe a ga-esi pụọ

Mgbe NU8 gasịrị, ọ dịghị ihe ọhụrụ ga-abanye na pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Ị ka nwere ike imefu mkpụrụ ego Sapling, iziga ha n’etiti Adreesị akpa ego Sapling ma bugara ha na Ironwood ma ọ bụ ebe ọzọ. Ndị na-egwụputa agaghịzi enweta ụgwọ ọrụ block na Sapling.

Ihe kpatara ya bụ na enweghị ike iweghachite notes Sapling mgbe mwakpo quantum mere. Imechi ọnụ ụzọ mbata na-egbochi pool ahụ ito ma na-enye ndị mmepe ohere ilekwasị anya na Ironwood. Zcash emela nke a na mbụ. E mechiri Sprout ka mkpụrụ ego ọhụrụ ghara ịbanye na Canopy, e mechikwara Orchard na NU6.3.

Mkpụrụ ego Sapling gị agaghị ajụ oyi n’ihi NU8. Atụmatụ ọzọ ga-akwụsị mmefu Sapling niile malite na Jenụwarị 12, 2027. Emebeghị mkpebi banyere ya. Hụ [Ịbuga ZEC n’Ọdọ Sapling](/using-zcash/moving-out-of-sapling) ka ị mara ihe ị ga-eme tupu oge ahụ.

### Usoro Azụmahịa ọhụrụ, v7

Azụmahịa dị ka igbe mbupu nwere ngalaba dị iche iche. Usoro v7 ([ZIP 248](https://zips.z.cash/zip-0248)) nwere ndepụta ngalaba ekwenyere, ndị mmepe nwekwara ike itinye ndị ọhụrụ ma emechaa n’enweghị imegharị igbe ahụ. Usoro v5 na v6 ka dị irè, node na-anabatakwa usoro atọ ahụ.

### Ihe ndị ọzọ dị nta

- ZIP 280 depụtakwara iwu iwepụ Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), ugwo akọwapụtara nke ọma ([ZIP 2002](https://zips.z.cash/zip-2002)) na mgbanwe ego ([ZIP 1018](https://zips.z.cash/zip-1018)) nke na-emepụta igbe nchekwa ọhụrụ maka ego mmepe na nchekwa iwu n’ọdịnihu ma bugharịa 50,000 ZEC n’ime ego Zcash Community Grants gaa na Network Sustainability Mechanism.
- Ndị mmepe na-eji consensus branch ID ya amata network upgrade ahụ, `0x42E13092`.

<br/>

## Ihe NU8 anaghị eme

- Ọ naghị eme ka pool ndị e chebere echebe bụrụ post-quantum kpamkpam. Pool ahụ ga-abịa n’usoro ọzọ, NU8 na-akwadebe ụzọ maka ya.
- Ọ na-edobe blocks na sekọnd 25, ọsọ nke [NU7](/zcash-tech/nu7) setịpụrụ na Nọvemba 6, 2026. A hapụrụ echiche nke blocks sekọnd 20.

<br/>

## Ihe ị kwesịrị ime

### Ọ bụrụ na i nwere ZEC

Ugbu a, ọ dịghị ihe. Mgbe e-akpa ego gị wepụtara mmelite nwere nkwado NU8:

1. Melite e-akpa ego gị.
2. Bugharịa mkpụrụ ego Oha gaa na Adreesị akpa ego post-quantum ọhụrụ gị.
3. Bugharịa mkpụrụ ego Sapling gaa na Ironwood site na ngwá ọrụ mbufe nke e-akpa ego gị nyere.

A ka nwere ike imefu mkpụrụ ego Oha ochie, ya mere ọ dịghị mkpa ịmegharị ha ọsọ ọsọ. Sapling dị iche: a tụpụtara nkwụsịtụ maka Jenụwarị 12, 2027, ya mere [bugharịa mkpụrụ ego Sapling](/using-zcash/moving-out-of-sapling) tupu oge ahụ.

### Ọ bụrụ na ị na-arụ e-akpa ego

NU8 na-arụ ọrụ na Mainnet, ya mere branch ID na ogo mmalite edoziela. Tinye nkwado maka ịnata na Adreesị akpa ego ọhụrụ, itule, ịbịanye aka, Ledger na firmware Keystone, ngwá ọrụ mbufe na nchebe megide iji igodo otu oge eme ihe ọzọ.

### Ọ bụrụ na ị na-arụ node

NU8 na-arụ ọrụ kemgbe block 3,685,000. Ụdị node na-enweghị nkwado Mainnet NU8 kwụsịrị tupu ogo ahụ, ewepụkwara ha na network, ya mere kwalite ma ọ bụrụ na i mebeghị.

- **Zebra**: Họrọ [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ma ọ bụ 8.0.0). Ha abụọ na-agbaso NU8. A ga-akwado ha ruo block 3,777,123 (ihe dịka Jenụwarị 12, 2027).
- **Zakura**: Họrọ [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ma ọ bụ 1.10.1 / 1.10.0). Ha niile na-akwado Mainnet NU8. Oge nkwado ga-agwụ n’ihe dị ka block 3,728,739 (na ngwụcha Disemba 2026).
- **lightwalletd**: Kwalite gaa na [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). v0.6.3 na ndị nke mbụ enweghị ike ịgụ Azụmahịa V7, ha akwụsịkwa ịmekọrịta na block 3,685,000.

### Ọ bụrụ na ị na-arụ exchange ma ọ bụ pool ịgwụputa

A gaghịzi akwụ ụgwọ ọrụ block na Sapling, ọrụ izochi mkpụrụ ego ọhụrụ n’ime Sapling ga-akwụsịkwa. Hazie maka adreesị ịkwụ ụgwọ Ironwood ma ọ bụ Oha, nakwa maka ụdị Adreesị akpa ego ọhụrụ ahụ.

<br/>

## Ntuli aka ndị ji mkpụrụ ego

E mere ntuli aka onwe onye nke ndị ji mkpụrụ ego site na Disemba 5 ruo elekere 8 nke ụtụtụ EST na Disemba 8, 2026 ([ọkwa](https://x.com/ZakuraZcash/status/2129364079995478024) sitere na Zakura). A jụrụ ajụjụ atọ: signature dabere na hash maka Azụmahịa Oha, nkwụsịtụ nwa oge nke Ironwood ma ọ bụrụ na e gosipụta adịghị ike nchekwa, na ịkwụsị itinye ego n’ime Sapling. Ihe dị ka nde 1.63 ZEC sonyere, azịza nke ọ bụla nwetakwara ihe karịrị 99.5% …ee… ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Ntuli aka ahụ anaghị amanye ime ihe. ZODL kwadoro ebumnuche nke usoro atọ ahụ mana akwadoghị ntuli aka ahụ n’onwe ya, o kwukwara na itinye ego Sapling adịlarị n’ime oke NU8 nke draft (ọnọdụ [ZODL na Community Forum Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Ndị mmepe na-ahazi network upgrade ahụ site na ZIPs. Nkwụsịtụ Ironwood bụ naanị ajụjụ ntuli aka maka ọnọdụ mberede, NU8 enweghịkwa ụdị mgba ọkụ ahụ. Hụ [Ịtụ vootu nke ndị ji mkpụrụ ego e chebere echebe](/zcash-tech/shielded-coinholder-voting).

<br/>

## Mmejọ ndị a na-ahụkarị

- **…NU8 na-eme ka Zcash niile ghara ịtụ egwu kọmputa quantum.…** Ọ na-ekpuchi akụkụ Oha ma malite imechi Sapling. Pool e chebere echebe nke post-quantum kpamkpam bụ usoro ga-abịa ma emechaa.
- **…Adreesị t ochie m ga-echebe onwe ya.…** Naanị mkpụrụ ego e bugara na Adreesị akpa ego post-quantum ọhụrụ ga-enweta nchebe ahụ.
- **…NU8 kpochiri mkpụrụ ego Sapling m.…** Mmefu na mbufe ga-aga n’ihu mgbe NU8 gasịrị. A tụpụtara nkwụsịtụ malite na Jenụwarị 12, 2027 iche, e mebeghịkwa mkpebi banyere ya.
- **…Ntuli aka ahụ kpebiri NU8.…** Ntuli aka ahụ anaghị amanye ime ihe. ZIPs na ndị mmepe na-ekpebi network upgrade ahụ.
- **…Bonsai bụ ZIP 248.…** Bonsai bụ ZIP 274. ZIP 248 bụ usoro Azụmahịa.
- **…Blocks ga na-adị ngwa ọzọ.…** Blocks ga-anọgide na sekọnd 25.

<br/>

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| NU8 | Network upgrade Zcash kachasị ọhụrụ (rụrụ ọrụ na Mainnet na block 3,685,000), akọwapụtara na ZIP 280 |
| Post-quantum | Emebere ya ka ọ guzogide mwakpo nke nnukwu kọmputa quantum |
| Bonsai | Usoro signature e ji ọrụ hash rụọ, maka mkpụrụ ego Oha (ZIP 274) |
| Transparent address | Adreesị ọha, na-amalite na `t`, nke na-arụ ọrụ dị ka Adreesị akpa ego Bitcoin |
| Sapling | Pool nke e chebere echebe nke ochie, nke ga-abụ naanị ebe a ga-esi pụọ |
| Ironwood | Pool nke e chebere echebe nke ọhụrụ, ebe e debere ZEC nkeonwe |
| v7 transaction | Usoro Azụmahịa ọhụrụ si na ZIP 248 |
| Consensus branch ID | Nọmba na-amata otu iwu network |

<br/>

## Akụrụngwa

- [ZIP 280: Mbugharị nke Network Upgrade NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocol Oha Post-Quantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Usoro Signature Oha Post-Quantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Ịkwụsị Ịgbakwunye Uru Ọhụrụ na Pool Uru Chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Usoro Azụmahịa A Pụrụ Ịgbatị](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Ọnọdụ ZODL Banyere Ntuli Aka Onwe Onye nke Ndị Ji Mkpụrụ Ego](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: ọkwa ntuli aka ndị ji mkpụrụ ego na X (Disemba 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Ndị ji Zcash kwadoro upgrades post-quantum n’otu olu n’ihe fọrọ nke nta ka ọ bụrụ (Disemba 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Ndị ji Zcash kwadoro usoro nchekwa quantum atọ](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Ndị mmepe Zcash kpughere Bonsai (Disemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Ibe ndị metụtara ya

- [NU7](/zcash-tech/nu7)
- [Bonsai, A kọwara ya n’ụzọ dị mfe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash bụ Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Nchekwa Post-Quantum](/zcash-tech/post-quantum-security)
- [Ịtụ vootu nke ndị ji mkpụrụ ego e chebere echebe](/zcash-tech/shielded-coinholder-voting)
- [Zcash Network Upgrades](/start-here/network-upgrades)

_Ọ bụ [Olly Okeev](https://x.com/OllyOkeev) dere ya maka ZecHub._
