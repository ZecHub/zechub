<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# NU8, A kọwara ya n’ụzọ dị mfe

*Mkpọchi ọhụrụ maka ụlọ Zcash*

> **Ọnọdụ dị ka ọ dị na Disemba 11, 2026:** NU8 ka bụ akwụkwọ atụmatụ. [ZIP 280](https://zips.z.cash/zip-0280) nọ n’ọnọdụ Draft. Ọ na-edobe ịdị elu mmalite Testnet na block 4,726,000 ma hapụ ịdị elu mmalite Mainnet ka emeghe. Nkọwa nwere ike ịgbanwe tupu ewepụta nkwalite ahụ.

## Nchịkọta dị mkpirikpi

- NU8 bụ Zcash na-abịa [network upgrade](/start-here/network-upgrades). Ọrụ ya bụ ịkwadebe Zcash maka kọmputa quantum.
- ZEC Oha na-enweta ụdị Adreesị akpa ego ọhụrụ. Enwere ike imefu mkpụrụ ego ezigara ebe ahụ naanị site na **Bonsai**, signature e ji hash functions wuo.
- Pool **Sapling** ga-abụ naanị maka ịpụ. Ị ka nwere ike imefu ma bugharịa mkpụrụ ego Sapling, ma a gaghịzi enwe ike itinye mkpụrụ ego ọhụrụ n’ime ya.
- Azụmahịa ga-enweta usoro ọhụrụ, **v7**. Usoro ndị ochie ga-aga n’ihu ịrụ ọrụ.
- Blocks ga-anọgide na sekọnd 25. Edebeghị ụbọchị mmalite Mainnet.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Onye kwesịrị ịgụ nke a

- Ndị ọhụrụ hụrụ …NU8… ma ọ bụ …quantum-safe Zcash… n’ozi ọma ma chọọ nkọwa dị mkpirikpi
- Onye ọ bụla ji ZEC na Adreesị akpa ego Oha, Adreesị akpa ego Sapling ma ọ bụ hardware wallet
- Ndị ode akwụkwọ na ndị nhazi chọrọ otu ibe ha ga-ejikọta

<br/>

## Ụlọ Zcash

Were ya na Zcash bụ ụlọ nwere ọnụ ụzọ atọ.

- **Ụlọ ahịa nwere ihu enyo** bụ akụkụ Oha. Adreesị (`t`) na-arụ ọrụ ka nke Bitcoin, onye ọ bụla nwekwara ike ileba anya n’ime ya. Atụmatụ ndị nta akụkọ kwuru na e nwere ihe dị ka ZEC 7.45 nde ebe ahụ, nke igodo ọha ha ekpughereworị ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ọnụ ụzọ dị n’akụkụ** bụ [Sapling](/zcash-tech/sapling), pool ochie nke e chebere echebe.
- **Ebe nchekwa ego** bụ [Ironwood](/zcash-tech/ironwood), pool ọhụrụ nke e chebere echebe. Enwere ike ibuga notes ya n’usoro post-quantum ga-abịa n’ọdịnihu.

Kọmputa quantum dị ike nwere ike otu ụbọchị ịgbaji mkpọchi ochie ndị ahụ, n’ihi na ha dabere na mgbakọ elliptic curve. Kọmputa dị otu ahụ adịghị taa. Ndị mmepe Zcash na-ahọrọ ịgbanwe mkpọchi tupu oge eruo, mgbe ọ dịghị onye na-anwale ọnụ ụzọ ahụ.

<br/>

## Ihe NU8 na-agbanwe

### Mkpọchi ọhụrụ maka ụlọ ahịa ihu enyo

Taa, a na-eji signature ECDSA emefu mkpụrụ ego Oha. Kọmputa quantum nwere ike ịmepụta signature adịgboroja ya. NU8 na-agbakwunye ụdị Adreesị akpa ego ọhụrụ, nke a na-eji **Bonsai** emefu mkpụrụ ego ya ([ZIP 274](https://zips.z.cash/zip-0274)). E ji hash functions naanị wuo Bonsai, ndị nchọpụta amaghịkwa mwakpo quantum dị ngwa megide hash dị mma. Hardware wallet na-eji ya abanye signature n’ime sekọnd. Iwu maka itinye ya na Zcash dị na [ZIP 273](https://zips.z.cash/zip-0273).

Mkpụrụ ego Oha ochie ga-aga n’ihu ịrụ ọrụ, a ga-emefukwa ha dịka a na-eme taa. Naanị mkpụrụ ego ezigara n’ụdị Adreesị akpa ego ọhụrụ ka ga-enweta nchebe ọhụrụ ahụ, ya mere ndị mmadụ ga-achọ ịkwaga mkpụrụ ego ha otu ugboro mgbe e-akpa ego kwadoro ya.

A ka na-enyocha nhazi Bonsai, a nyochabeghịkwa nchekwa ya n’onwe ya.

### Sapling ga-abụ naanị maka ịpụ

Mgbe NU8 gasịrị, a gaghị etinye ihe ọhụrụ n’ime pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Ị ka nwere ike imefu mkpụrụ ego Sapling, iziga ha n’etiti Adreesị akpa ego Sapling ma kpọpụ ha gaa Ironwood ma ọ bụ ebe ọzọ. Ndị na-egwụputa agaghịzi enweta ụgwọ block na Sapling.

Ihe kpatara ya bụ na enweghị ike iweghachite notes Sapling mgbe e mebiri nchekwa quantum. Imechi ọnụ ụzọ mbata na-egbochi pool itolite, ma na-eme ka ndị mmepe lekwasị anya na Ironwood. Zcash emebuola nke a. E mechiri Sprout ka mkpụrụ ego ọhụrụ ghara ịbanye na Canopy, e mechikwara Orchard na NU6.3.

Mkpụrụ ego Sapling gị anaghị akwụsị ịrụ ọrụ.

### Usoro Azụmahịa ọhụrụ, v7

Azụmahịa dị ka igbe mbupu nwere akụkụ dị iche iche n’ime ya. Usoro v7 ([ZIP 248](https://zips.z.cash/zip-0248)) na-abịa na ndepụta akụkụ ndị e kwekọrịtara, ndị mmepe nwekwara ike itinye ndị ọhụrụ ma emechaa n’enweghị imegharị igbe ahụ. Usoro v5 na v6 ka dị irè, nodes na-anabatakwa ha atọ.

### Ihe ndị pere mpe

- ZIP 280 depụtakwara iwu iwepụ Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), ugwo doro anya ([ZIP 2002](https://zips.z.cash/zip-2002)) na mgbanwe ego ([ZIP 1018](https://zips.z.cash/zip-1018)) nke na-emepụta igbe mkpọchi ọhụrụ maka ego mmepe na nchekwa iwu n’ọdịnihu, ma bugharịa 50,000 ZEC nke ego Zcash Community Grants n’ime Network Sustainability Mechanism.
- Ndị mmepe na-eji consensus branch ID ya amata nkwalite ahụ, `0x42E13092`.

<br/>

## Ihe NU8 na-emeghị

- Ọ naghị eme ka pool ndị e chebere echebe bụrụ ndị post-quantum kpamkpam. Pool ahụ ga-abịa n’usoro ọzọ, NU8 na-akwadebekwa ụzọ maka ya.
- Ọ na-ahapụ blocks ka ha dị sekọnd 25, ọsọ nke [NU7](/zcash-tech/nu7) setịpụrụ na Nọvemba 6, 2026. A kagburu echiche blocks nke sekọnd 20.
- O nweghị ụbọchị Mainnet. A ga-edobe ịdị elu mmalite na ZIP 280 mgbe nkọwa teknụzụ zuru ezu gasịrị.

<br/>

## Ihe ị ga-eme

### Ọ bụrụ na i nwere ZEC

Ugbu a, ọ dịghị ihe. Mgbe mmelite e-akpa ego nwere nkwado NU8 dị, e wepụtakwara ịdị elu mmalite:

1. Melite e-akpa ego gị.
2. Bugharịa mkpụrụ ego Oha gaa na Adreesị akpa ego post-quantum ọhụrụ gị.
3. Jiri ngwá ọrụ mbugharị e-akpa ego gị na-enye bugharịa mkpụrụ ego Sapling gaa na Ironwood.

A ka nwere ike imefu mkpụrụ ego ochie, ya mere ọ dịghị mkpa ime ngwa ngwa.

### Ọ bụrụ na ị na-arụ e-akpa ego

Nzọụkwụ nke mbụ: tinye branch ID NU8, mụtakwa ịdị elu mmalite site n’ọtụtụ ebe nwere onwe ha, dịka ọmụmaatụ abụọ n’ime atọ. Nzọụkwụ nke abụọ, mgbe nkọwa teknụzụ ikpeazụ dị: ịnata na Adreesị akpa ego ọhụrụ, ịlele ego fọdụrụ, ịbanye signature, firmware Ledger na Keystone, ngwá ọrụ mbugharị na nchebe megide iji igodo otu oge eme ihe ọzọ.

### Ọ bụrụ na ị na-arụ exchange ma ọ bụ pool ịgwụputa

A gaghịzi akwụ ụgwọ block n’ebe Sapling, ọrụ ichebe mkpụrụ ego ọhụrụ n’ime Sapling agaghịkwazi arụ ọrụ. Kwadebe maka Ironwood ma ọ bụ Adreesị akpa ego Oha iji kwụọ ụgwọ, yana ụdị Adreesị akpa ego ọhụrụ ahụ mgbe nkọwa teknụzụ ikpeazụ dị.

<br/>

## Ntuli aka ndị ji mkpụrụ ego

Ntuli aka nọọrọ onwe ya maka ndị ji mkpụrụ ego malitere na Disemba 5, mechiekwa n’elekere 8 nke ụtụtụ EST na Disemba 8, 2026 (ọkwa [](https://x.com/ZakuraZcash/status/2129364079995478024) sitere na Zakura). Ọ jụrụ ajụjụ atọ: signatures dabere na hash maka Azụmahịa Oha, nkwụsị nwa oge nke Ironwood ma ọ bụrụ na e gosipụta adịghị ike nchekwa, na imechi nkwụnye ego n’ime Sapling. Ihe dị ka ZEC nde 1.63 sonyere, azịza nke ọ bụla nwetakwara ihe karịrị 99.5% …ee… ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Ntuli aka ahụ anaghị ekekọta onye ọ bụla. ZODL kwadoro ebumnuche nke usoro atọ ahụ mana akwadoghị ntuli aka ahụ n’onwe ya, ma kwuo na nkwụnye ego Sapling etinyelarị n’ime oke NU8 nke akwụkwọ atụmatụ (ọnọdụ [ZODL na Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Ndị mmepe na-ahazi nkwalite ahụ site na ZIPs. Nkwụsị Ironwood bụ naanị ajụjụ ntuli aka maka ọnọdụ mberede, NU8 enweghịkwa mgba ọkụ dị otu ahụ. Lee [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Mmejọ a na-emekarị

- **…NU8 na-eme ka Zcash niile ghara imetụta quantum.…** Ọ na-ekpuchi akụkụ Oha ma malite imechi Sapling. Pool e chebere echebe nke post-quantum kpamkpam ga-abịa n’usoro ọzọ.
- **…Adreesị t ochie m ga-adị nchebe n’onwe ya.…** Naanị mkpụrụ ego e bugara na Adreesị akpa ego post-quantum ọhụrụ ka ga-enweta nchebe ahụ.
- **…A ga-eme ka mkpụrụ ego Sapling m ghara imefu.…** Imefu na mbugharị ka ga-arụ ọrụ mgbe NU8 gasịrị.
- **…Ntuli aka ahụ kpebiri NU8.…** Ntuli aka ahụ anaghị ekekọta onye ọ bụla. ZIPs na ndị mmepe na-ekpebi nkwalite ahụ.
- **…Bonsai bụ ZIP 248.…** Bonsai bụ ZIP 274. ZIP 248 bụ usoro Azụmahịa.
- **…Blocks ga-adị ngwa ọzọ.…** Blocks ga-anọgide na sekọnd 25.

<br/>

## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| NU8 | Nkwalite Zcash network upgrade na-abịa, nke akọwara na ZIP 280 |
| Post-quantum | E mere ya ka ọ guzogide mwakpo kọmputa quantum dị ike |
| Bonsai | Usoro signature e ji hash functions wuo, maka mkpụrụ ego Oha (ZIP 274) |
| Transparent address | Adreesị ọha na-amalite na `t`, nke na-arụ ọrụ ka Adreesị Bitcoin |
| Sapling | Pool ochie e chebere echebe, nke ga-abụ naanị maka ịpụ |
| Ironwood | Pool ọhụrụ e chebere echebe, ebe ZEC nke nzuzo ga-adị |
| v7 transaction | Usoro Azụmahịa ọhụrụ sitere na ZIP 248 |
| Consensus branch ID | Nọmba na-amata otu iwu network |

<br/>

## Akụrụngwa

- [ZIP 280: Mmejuputa NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 273: Usoro Oha Post-Quantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Usoro Signature Oha Post-Quantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Ikwụsị Ịgbakwunye Uru Ọhụrụ na Pool Uru Chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Usoro Azụmahịa A Pụrụ Ịgbasa](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Ọnọdụ ZODL banyere Ntuli Aka Ndị Ji Mkpụrụ Ego Nọọrọ Onwe Ha](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: ọkwa ntuli aka ndị ji mkpụrụ ego na X (Disemba 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Ndị ji Zcash kwadoro nkwalite post-quantum n’ime ntuli aka nke ihe fọrọ nke nta ka ọ bụrụ otu olu (Disemba 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Ndị ji Zcash kwadoro usoro nchekwa quantum atọ](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Ndị mmepe Zcash kpughere Bonsai (Disemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Ibe ndị metụtara ya

- [NU7](/zcash-tech/nu7)
- [Bonsai, A kọwara ya n’ụzọ dị mfe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash ọ bụ Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Nchekwa Post-Quantum](/zcash-tech/post-quantum-security)
- [Ịtụ Aka Ndị Ji Mkpụrụ Ego E Chebere Echebe](/zcash-tech/shielded-coinholder-voting)
- [Zcash Network Upgrades](/start-here/network-upgrades)

_Edere ya site na [Olly Okeev](https://x.com/OllyOkeev) maka ZecHub._
