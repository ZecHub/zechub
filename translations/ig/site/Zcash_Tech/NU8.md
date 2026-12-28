<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe a"/>
</a>

# NU8, Kọwara N'ụzọ Dị Mfe

*Mkpọchi ọhụrụ maka ụlọ Zcash*

> **Ọnọdụ dịka Disemba 19, 2026:** NU8 malitere ọrụ na Mainnet na block **3,685,000** na Disemba 17, 2026 n’elekere 03:33 UTC (mgbede Disemba 16 n’ógbè oge US). [ZIP 280](https://zips.z.cash/zip-0280) setịpụrụ elu a na Disemba 13, 2026; ọ ka nọ n’ọnọdụ Draft. NU8 malitere ọrụ na Testnet na block 4,726,000.

## Na nkenke

- NU8 bụ Zcash [network upgrade](/start-here/network-upgrades) kacha ọhụrụ. Ebumnuche ya bụ ịkwadebe Zcash maka kọmputa quantum.
- Otu ọhụrụ nke Adreesị dị maka ZEC Oha. A pụrụ iji naanị **Bonsai**, signature e wuru site na hash functions, mefuo mkpụrụ ego e zigara ebe ahụ.
- Sapling pool ga-abụ nke a na-apụ naanị na ya. Ị ka nwere ike imefu ma bugharịa mkpụrụ ego Sapling, ma a gaghịzi enwe ike itinye mkpụrụ ego ọhụrụ n’ime ya.
- Azụmahịa ga-enweta usoro ọhụrụ, **v7**. Usoro ochie ka ga-arụ ọrụ.
- Blocks ga-anọgide na sekọnd 25. NU8 malitere ọrụ na Mainnet na block 3,685,000 na Disemba 17, 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Onye nke a bụ maka ya

- Ndị ọhụrụ hụrụ …NU8… ma ọ bụ …quantum-safe Zcash… n’akụkọ ma chọọ nkọwa dị mkpirikpi
- Onye ọ bụla na-edebe ZEC na Adreesị Oha, Adreesị Sapling ma ọ bụ hardware wallet
- Ndị ode akwụkwọ na ndị nhazi chọrọ otu ibe ha ga-ejikọta

<br/>

## Ụlọ Zcash

Were Zcash dị ka ụlọ nwere ọnụ ụzọ atọ.

- **Ụlọ ahịa nwere ihu enyo** bụ akụkụ Oha. Adreesị `t` Oha na-arụ ọrụ dịka nke Bitcoin, onye ọ bụla nwekwara ike ileba anya n’ime. Atụmatụ ndị nta akụkọ kwuru na e nwere ihe dị ka ZEC nde 7.45 ebe ahụ nke ekpughere igodo ọha ha ugbua ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ọnụ ụzọ dị n’akụkụ** bụ [Sapling](/zcash-tech/sapling), pool nke e chebere echebe ochie.
- **Ebe nchekwa siri ike** bụ [Ironwood](/zcash-tech/ironwood), pool nke e chebere echebe ọhụrụ. A pụrụ ibuga notes ya n’ime protocol post-quantum nke ga-abịa n’ọdịnihu.

Kọmputa quantum buru ibu nwere ike otu ụbọchị imeghe mkpọchi ochie, n’ihi na ha dabere na mgbakọ elliptic-curve. Kọmputa dị otu ahụ adịghị taa. Ndị mmepụta Zcash na-ahọrọ ịgbanwe mkpọchi tupu oge eruo, mgbe ọ dịghị onye na-anwa imeghe ọnụ ụzọ.

<br/>

## Ihe NU8 na-agbanwe

### Mkpọchi ọhụrụ maka ụlọ ahịa

Taa, a na-eji signature ECDSA emefu mkpụrụ ego Oha. Kọmputa quantum nwere ike ịmepụta signature adịgboroja. NU8 na-agbakwunye ụdị Adreesị ọhụrụ nke a na-eji **Bonsai** emefu mkpụrụ ego ya ([ZIP 274](https://zips.z.cash/zip-0274)). E ji hash functions naanị wuo Bonsai, ndị nchọpụta amaghị mwakpo quantum ngwa ngwa megide hash dị mma. Hardware wallet na-eji ya bịanye aka n’ime sekọnd ole na ole. Iwu maka itinye ya n’ime Zcash dị na [ZIP 273](https://zips.z.cash/zip-0273).

Mkpụrụ ego Oha ochie ka ga-arụ ọrụ, a ga-emefukwa ha dịka a na-eme taa. Naanị mkpụrụ ego e zigara n’ụdị Adreesị ọhụrụ ka ga-enweta nchebe ọhụrụ a, ya mere ndị mmadụ ga-achọ ịkwaga mkpụrụ ego ha ozugbo e-akpa ego malitere ịkwado ya.

A ka na-enyocha nhazi Bonsai, a nyochabeghịkwa ya n’onwe ya maka nchekwa.

### Sapling ga-abụ nke a na-apụ naanị na ya

Mgbe NU8 gasịrị, a gaghịzi enwe ike itinye ihe ọhụrụ n’ime pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Ị ka nwere ike imefu mkpụrụ ego Sapling, zipu ha n’etiti Adreesị Sapling ma bugara ha na Ironwood ma ọ bụ ebe ọzọ. Ndị na-egwụputa agaghịzi enwe ike ịnata ụgwọ block na Sapling.

Ihe kpatara ya bụ na a gaghị enwe ike iweghachite notes Sapling mgbe e meriri nchebe quantum. Imechi ọnụ ụzọ mbata na-egbochi pool ịba ụba ma na-enye ndị mmepụta ohere ilekwasị anya na Ironwood. Zcash emebuola nke a. E mechiri Sprout ka a ghara itinye mkpụrụ ego ọhụrụ na Canopy, mechiekwa Orchard na NU6.3.

A naghị akpọchi mkpụrụ ego Sapling gị.

### Usoro Azụmahịa ọhụrụ, v7

Azụmahịa dị ka igbe mbupu nwere ngalaba. Usoro v7 ([ZIP 248](https://zips.z.cash/zip-0248)) na-abịa na ndepụta ngalaba ekwekọrịtara, ndị mmepụta nwekwara ike ịgbakwunye ndị ọhụrụ ma emechaa n’enweghị imegharị igbe ahụ. Usoro v5 na v6 ka dị irè, nodes na-anabatakwa ha atọ.

### Ihe ndị dị nta

- ZIP 280 depụtakwara iwu iwepụ Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), ugwo akọwapụtara nke ọma ([ZIP 2002](https://zips.z.cash/zip-2002)) na mgbanwe ego ([ZIP 1018](https://zips.z.cash/zip-1018)) nke na-emepụta lockbox ọhụrụ maka ego mmepe na nchekwa iwu ga-abịa n’ọdịnihu ma bugharịa 50,000 ZEC nke ego Zcash Community Grants n’ime Network Sustainability Mechanism.
- Ndị mmepụta na-eji consensus branch ID amata network upgrade a, `0x42E13092`.

<br/>

## Ihe NU8 na-emeghị

- Ọ naghị eme ka pools ndị e chebere echebe bụrụ post-quantum kpamkpam. Pool ahụ ga-abịa n’usoro ọzọ, NU8 na-akwadebekwa ụzọ maka ya.
- Ọ na-ahapụ blocks ka ha dị sekọnd 25, ọsọ nke [NU7](/zcash-tech/nu7) setịpụrụ na Nọvemba 6, 2026. A kwụsịrị echiche nke blocks sekọnd 20.

<br/>

## Ihe ị ga-eme

### Ọ bụrụ na i nwere ZEC

Ugbu a, ọ dịghị ihe ọ bụla. Mgbe e-akpa ego gị wepụtara mmelite nwere nkwado NU8:

1. Melite e-akpa ego gị.
2. Bugharịa mkpụrụ ego Oha gaa na Adreesị post-quantum ọhụrụ gị.
3. Jiri ngwa mbufe e-akpa ego gị nyere bugharịa mkpụrụ ego Sapling gaa na Ironwood.

A ka ga-enwe ike imefu mkpụrụ ego ochie, ya mere ọ dịghị mkpa ime ọsọ ọsọ.

### Ọ bụrụ na ị na-arụ e-akpa ego

NU8 na-arụ ọrụ na Mainnet, ya mere branch ID na elu mmalite ọrụ edoziela. Tinye nkwado maka ịnata na Adreesị ọhụrụ, nguzozi, ịbịanye aka, Ledger na firmware Keystone, ngwa mbufe na nchebe megide iji igodo otu oge eme ihe ọzọ.

### Ọ bụrụ na ị na-arụ node

NU8 na-arụ ọrụ kemgbe block 3,685,000. Nsụgharị node na-enweghị nkwado NU8 Mainnet kwụsịrị tupu elu ahụ, e kewapụkwara ha na network, ya mere mee upgrade ma ọ bụrụ na i mebeghị ya.

- **Zebra**: Họrọ [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ma ọ bụ 8.0.0). Ha abụọ na-agbaso NU8. A ga-akwado ha ruo block 3,777,123 (ihe dị ka Jenụwarị 12, 2027).
- **Zakura**: Họrọ [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ma ọ bụ 1.10.1 / 1.10.0). Ha niile na-akwado Mainnet NU8. Oge nkwado ga-agwụ gburugburu block 3,728,739 (ngwụcha Disemba 2026).
- **lightwalletd**: Mee upgrade gaa na [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). v0.6.3 na ndị bu ya ụzọ enweghị ike ịgụ Azụmahịa V7, ha na-akwụsịkwa ịmekọrịta na block 3,685,000.

### Ọ bụrụ na ị na-arụ exchange ma ọ bụ pool ịgwụputa

A gaghịzi akwụ ụgwọ block nye Sapling, shielding mkpụrụ ego ọhụrụ n’ime Sapling agaghịkwa arụ ọrụ. Mee atụmatụ maka Ironwood ma ọ bụ Adreesị ịkwụ ụgwọ Oha na ụdị Adreesị ọhụrụ ahụ.

<br/>

## Ntuli aka ndị ji mkpụrụ ego

E mere ntuli aka onwe ha maka ndị ji mkpụrụ ego site na Disemba 5 ruo elekere 8 nke ụtụtụ EST na Disemba 8, 2026 ([ọkwa](https://x.com/ZakuraZcash/status/2129364079995478024) sitere na Zakura). Ọ jụrụ ajụjụ atọ: signatures dabere na hash maka Azụmahịa Oha, nkwụsị nwa oge nke Ironwood ma ọ bụrụ na e gosipụta adịghị ike, na ịkwụsị itinye ego n’ime Sapling. Ihe dị ka ZEC nde 1.63 sonyere, azịza nke ọ bụla nwetakwara ihe karịrị 99.5% …ee… ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Ntuli aka a anaghị amanye onye ọ bụla. ZODL kwadoro ebumnuche nke usoro atọ ahụ, ma akwadoghị ntuli aka ahụ n’onwe ya; ọ kwukwara na itinye ego Sapling dịlarị n’ime oke NU8 nke draft (ọnọdụ [ZODL na Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Ndị mmepụta na-ahazi network upgrade ahụ site na ZIPs. Nkwụsị Ironwood bụ naanị ajụjụ ntuli aka maka ọnọdụ mberede, NU8 enweghịkwa mgbanwe dị otú ahụ. Lee [Ntuli Aka Ndị Ji Mkpụrụ Ego E Chebere Echebe](/zcash-tech/shielded-coinholder-voting).

<br/>

## Mmejọ ndị a na-emekarị

- **…NU8 na-eme ka Zcash niile bụrụ ihe nchebe pụọ na quantum.…** Ọ na-ekpuchi akụkụ Oha ma malite imechi Sapling. Pool e chebere echebe nke post-quantum kpamkpam bụ usoro ga-abịa ma emechaa.
- **…Adreesị t ochie m ga-adị nchebe n’onwe ya.…** Naanị mkpụrụ ego e bugara na Adreesị post-quantum ọhụrụ ka ga-enweta nchebe ahụ.
- **…A ga-akpọchi mkpụrụ ego Sapling m.…** Imefu na ịkwaga ka ga-arụ ọrụ mgbe NU8 gasịrị.
- **…Ntuli aka ahụ kpebiri NU8.…** Ntuli aka ahụ anaghị amanye onye ọ bụla. ZIPs na ndị mmepụta na-ekpebi network upgrade ahụ.
- **…Bonsai bụ ZIP 248.…** Bonsai bụ ZIP 274. ZIP 248 bụ usoro Azụmahịa.

- **Blocks ga-adị ngwa ọzọ.…** Blocks ga-anọgide na sekọnd 25.

<br/>

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| NU8 | Network upgrade Zcash kacha ọhụrụ (malitere ọrụ na Mainnet na block 3,685,000), akọwapụtara na ZIP 280 |
| Post-quantum | E mere ya ka ọ guzogide mwakpo nke nnukwu kọmputa quantum |
| Bonsai | Ụdị signature e wuru site na hash functions, maka mkpụrụ ego Oha (ZIP 274) |
| Adreesị Oha | Adreesị ọha, nke na-amalite na `t`, na-arụkwa ọrụ dịka Adreesị Bitcoin |
| Sapling | Pool e chebere echebe ochie, nke ga-abụ nke a na-apụ naanị na ya |
| Ironwood | Pool e chebere echebe ọhụrụ, ebe ZEC nzuzo ga-adị |
| Azụmahịa v7 | Usoro Azụmahịa ọhụrụ sitere na ZIP 248 |
| Consensus branch ID | Nọmba na-amata otu iwu network |

<br/>

## Ihe enyemaka

- [ZIP 280: Ntinye n’ọrụ nke NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocol Oha Post-Quantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Ụdị Signature Oha Post-Quantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Ịkwụsị Ịgbakwunye Uru Ọhụrụ na Sapling Chain Value Pool](https://zips.z.cash/zip-0219)
- [ZIP 248: Usoro Azụmahịa A Pụrụ Ịgbatị](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Ọnọdụ ZODL Banyere Ntuli Aka Onwe Ha Maka Ndị Ji Mkpụrụ Ego](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: ọkwa ntuli aka ndị ji mkpụrụ ego na X (Disemba 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Ndị ji Zcash kwadoro network upgrade post-quantum na ntuli aka fọrọ nke nta ka onye ọ bụla kwenye (Disemba 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Ndị ji Zcash kwadoro usoro nchekwa quantum atọ](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Ndị mmepụta Zcash kpughere Bonsai (Disemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Ibe ndị metụtara ya

- [NU7](/zcash-tech/nu7)
- [Bonsai, Kọwara N'ụzọ Dị Mfe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Ọ̀ Zcash bụ Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Nchekwa Post-Quantum](/zcash-tech/post-quantum-security)
- [Ntuli Aka Ndị Ji Mkpụrụ Ego E Chebere Echebe](/zcash-tech/shielded-coinholder-voting)
- [Zcash Network Upgrades](/start-here/network-upgrades)

_Edere ya site n’aka [Olly Okeev](https://x.com/OllyOkeev) maka ZecHub._
