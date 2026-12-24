<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Akọwara n’ụzọ dị mfe

*Mkpọchi ọhụrụ maka ụlọ Zcash*

> **Ọnọdụ dịka nke Disemba 19, 2026:** NU8 malitere ịrụ ọrụ na Mainnet na block **3,685,000** na Disemba 17, 2026 n’oge 03:33 UTC (mgbede Disemba 16 n’ógbè oge US). [ZIP 280](https://zips.z.cash/zip-0280) debere ogo a na Disemba 13, 2026; ọ ka nwere ọnọdụ Draft. NU8 malitere ịrụ ọrụ na Testnet na block 4,726,000.

## TL;DR

- NU8 bụ network upgrade Zcash [network upgrade](/start-here/network-upgrades) kacha ọhụrụ. Ọrụ ya bụ ịkwadebe Zcash maka kọmputa quantum.
- Oha ZEC na-enweta ụdị Adreesị akpa ego ọhụrụ. A pụrụ iji mkpụrụ ego ezigara ebe ahụ naanị site na **Bonsai**, signature e wuru site na hash functions.
- Pool **Sapling** aghọwo naanị ebe a na-apụ. Ị ka nwere ike imefu ma bugharịa mkpụrụ ego Sapling, mana mkpụrụ ego ọhụrụ enweghịzi ike ịbanye.
- Azụmahia na-enweta usoro ọhụrụ, **v7**. Usoro ndị ochie ka na-arụ ọrụ.
- Block na-anọgide na nkeji 25. NU8 malitere ịrụ ọrụ na Mainnet na block 3,685,000 na Disemba 17, 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Onye ka nke a bụ maka ya

- Ndị ọhụrụ hụrụ “NU8” ma ọ bụ “Zcash dị nchebe megide quantum” n’akụkọ ma chọọ nkọwa dị mkpirikpi
- Onye ọ bụla na-edobe ZEC na Adreesị akpa ego Oha, Adreesị akpa ego Sapling, ma ọ bụ hardware wallet
- Ndị edemede na ndị nhazi chọrọ otu ibe ha ga-ejikọta na ya

<br/>

## Ụlọ Zcash

Chee Zcash dịka ụlọ nwere ụzọ atọ.

- **Ụlọ ahịa enyo dị n’ihu** bụ akụkụ Oha. Adreesị akpa ego Oha `t` na-arụ ọrụ dịka Bitcoin, onye ọ bụla nwekwara ike ileba anya n’ime. Ntụle mgbasa ozi na-agụta ihe dị ka nde 7.45 ZEC ebe ahụ, ndị igodo ọha ha apụtalarị ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ụzọ dị n’akụkụ** bụ [Sapling](/zcash-tech/sapling), pool nke e chebere echebe ochie.
- **Igbe nchekwa** bụ [Ironwood](/zcash-tech/ironwood), pool nke e chebere echebe ọhụrụ. Note ya nwere ike ịbanye n’usoro ga-adị n’ọdịnihu nke na-eguzogide quantum.

Kọmputa quantum buru ibu nwere ike otu ụbọchị mebie mkpọchi ochie, n’ihi na ha dabere na mgbakọ elliptic-curve. Ọ dịghị igwe dị otú ahụ taa. Ndị mmepụta Zcash họọrọ ịgbanwe mkpọchi ahụ n’oge, mgbe onye ọ bụla anaghị anwa imeghe ụzọ ahụ.

<br/>

## Ihe NU8 gbanwere

### Mkpọchi ọhụrụ maka ụlọ ahịa dị n’ihu

Taa, a na-eji signature ECDSA emefu mkpụrụ ego Oha. Kọmputa quantum nwere ike ịmepụta ya n’ụgha. NU8 na-agbakwunye ụdị Adreesị akpa ego ọhụrụ nke a na-eji **Bonsai** emefu mkpụrụ ego ya ([ZIP 274](https://zips.z.cash/zip-0274)). E wuru Bonsai naanị site na hash functions, ndị nchọpụta amaghịkwa mwakpo quantum ngwa ngwa megide hash dị mma. Hardware wallet na-eji ya bịanye aka n’ime sekọnd ole na ole. Iwu maka itinye ya n’ime Zcash dị na [ZIP 273](https://zips.z.cash/zip-0273).

Mkpụrụ ego Oha ochie ka na-arụ ọrụ, a na-emefukwa ha dịka e si eme taa. Ọ bụ naanị mkpụrụ ego ezigara n’ụdị Adreesị akpa ego ọhụrụ na-enweta nchebe ọhụrụ ahụ, ya mere ndị mmadụ ga-ebuga mkpụrụ ego ha ozugbo e-akpa ego kwadoro ya.

A ka na-enyocha atụmatụ Bonsai, ọ nwebeghịkwa nyocha nchekwa onwe ya.

### Sapling aghọwo naanị ebe a na-apụ

Mgbe NU8 gachara, ọ dịghị ihe ọhụrụ ga-enwe ike ịbanye na pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Ị ka nwere ike imefu mkpụrụ ego Sapling, zipu ha n’etiti Adreesị akpa ego Sapling ma bupụ ha gaa Ironwood ma ọ bụ ebe ọzọ. Ndị na-egwụputa enweghịzi ike ịnata ụgwọ ọrụ block na Sapling.

Ihe kpatara ya bụ na enweghị ike iweghachite note Sapling mgbe quantum mebiri ya. Imechi ụzọ mbata na-egbochi pool ahụ ito ma na-enye ndị mmepụta ohere ilekwasị anya na Ironwood. Zcash emela nke a mbụ. Emechiri Sprout maka mkpụrụ ego ọhụrụ na Canopy, na Orchard na NU6.3.

A naghị akpọchi mkpụrụ ego Sapling gị.

### Usoro Azụmahia ọhụrụ, v7

Azụmahia dị ka igbe mbupu nwere ngalaba. Usoro v7 ([ZIP 248](https://zips.z.cash/zip-0248)) nwere ndepụta ngalaba a kwenyere na ya, ndị mmepụta nwekwara ike itinye ndị ọhụrụ ma emechaa n’enweghị imegharị igbe ahụ. Usoro v5 na v6 ka dị irè, node na-anabatakwa ha atọ.

### Ihe ndị pere mpe

- ZIP 280 depụtakwara iwu iwepụ Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), ugwo doro anya ([ZIP 2002](https://zips.z.cash/zip-2002)) na mgbanwe ego ([ZIP 1018](https://zips.z.cash/zip-1018)) nke na-emepụta igbe mkpọchi ọhụrụ maka ego mmepe na nchekwa iwu n’ọdịnihu ma bugharịa 50,000 ZEC nke ego Zcash Community Grants n’ime Network Sustainability Mechanism.
- Ndị mmepụta na-achọpụta upgrade ahụ site na consensus branch ID ya, `0x42E13092`.

<br/>

## Ihe NU8 anaghị eme

- Ọ naghị eme ka pool ndị e chebere echebe bụrụ ndị na-eguzogide quantum kpamkpam. Pool ahụ ga-abịa n’ọzọ ọzọ, NU8 na-akwadebekwa ala maka ya.
- Ọ na-edobe block na sekọnd 25, ọsọ [NU7](/zcash-tech/nu7) setịpụrụ na Nọvemba 6, 2026. A hapụrụ echiche block nke sekọnd 20.

<br/>

## Ihe ị chọrọ ime

### Ọ bụrụ na ị jide ZEC

Ugbu a, ọ dịghị ihe. Mgbe e-akpa ego gị wepụtara mmelite nwere nkwado NU8:

1. Melite e-akpa ego gị.
2. Bugharịa mkpụrụ ego Oha gaa na Adreesị akpa ego ọhụrụ gị nke na-eguzogide quantum.
3. Bugharịa mkpụrụ ego Sapling gaa Ironwood site na ngwá ọrụ mbugharị e-akpa ego gị na-enye.

Mkpụrụ ego ochie ka nwere ike imefu, ya mere ọ dịghị mkpa ime ọsọ ọsọ.

### Ọ bụrụ na ị na-ewu e-akpa ego

NU8 na-arụ ọrụ na Mainnet, ya mere branch ID na ogo mmalite ya edoziela. Tinye nkwado maka ịnata na Adreesị akpa ego ọhụrụ, nguzozi, ịbịanye aka, firmware Ledger na Keystone, ngwá ọrụ mbugharị, na nchedo megide iji igodo otu-oge ọzọ.

### Ọ bụrụ na ị na-agba node

NU8 na-arụ ọrụ kemgbe block 3,685,000. Ntọhapụ node na-enweghị nkwado Mainnet NU8 kwụsịrị tupu ogo ahụ, e wepụtakwara ha na network, ya mere melite ma ọ bụrụ na ị mebeghị ya.

- **Zebra**: Họrọ [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ma ọ bụ 8.0.0). Ha abụọ na-eso NU8. A na-akwado ruo block 3,777,123 (~12 Jenụwarị 2027).
- **Zakura**: Họrọ [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ma ọ bụ 1.10.1 / 1.10.0). Ha niile na-akwado Mainnet NU8. Oge nkwado na-agwụ ihe dịka block 3,728,739 (ngwụcha Disemba 2026).
- **lightwalletd**: Melite gaa na [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). v0.6.3 na ndị nke bu ya ụzọ enweghị ike ịkọwa Azụmahia V7 ma kwụsị imekọrịta na block 3,685,000.

### Ọ bụrụ na ị na-agba exchange ma ọ bụ pool ịgwọpụta

Enweghịzi ike ịkwụ ụgwọ ọrụ block na Sapling, ichebe mkpụrụ ego ọhụrụ n’ime Sapling akwụsịkwala ịrụ ọrụ. Kwadebe maka Ironwood ma ọ bụ Adreesị akpa ego ịkwụ ụgwọ Oha, nakwa maka ụdị Adreesị akpa ego ọhụrụ.

<br/>

## Nnyocha ndị ji mkpụrụ ego

Nnyocha onwe ya nke ndị ji mkpụrụ ego mere site na Disemba 5 ruo elekere 8 nke ụtụtụ EST na Disemba 8, 2026 ([ọkwa](https://x.com/ZakuraZcash/status/2129364079995478024) sitere na Zakura). Ọ jụrụ ajụjụ atọ: signature sitere na hash maka Azụmahia Oha, nkwụsị nwa oge Ironwood ma ọ bụrụ na egosipụta adịghị ike, na ịgbanyụ nkwụnye ego n’ime Sapling. Ihe dịka nde 1.63 ZEC sonyere, azịza nke ọ bụla nwetakwara ihe karịrị 99.5% “ee” ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Nnyocha ahụ anaghị amanye onye ọ bụla. ZODL kwadoro ebumnuche usoro atọ ahụ niile mana akwadoghị nyocha ahụ n’onwe ya, ọ na-ekwukwa na nkwụnye ego Sapling adịworị n’ókè draft NU8 ([ọnọdụ ZODL na Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Ndị mmepụta na-ahazi upgrade ahụ site na ZIP. Nkwụsị Ironwood bụ naanị ajụjụ nyocha maka ọnọdụ mberede, NU8 enweghịkwa mgba ọkụ dị otú ahụ. Lee [Ntụli Aka Ndị Ji Mkpụrụ Ego E Chebere Echebe](/zcash-tech/shielded-coinholder-voting).

<br/>

## Mmejọ ndị a na-ahụkarị

- **“NU8 na-eme Zcash dum ka ọ bụrụ nke quantum enweghị ike imeri.”** Ọ na-ekpuchi akụkụ Oha ma bido imechi Sapling. Pool e chebere echebe nke na-eguzogide quantum kpamkpam bụ nzọụkwụ ga-abịa emechaa.
- **“t-address ochie m na-adị nchebe n’onwe ya.”** Ọ bụ naanị mkpụrụ ego e bugara na Adreesị akpa ego ọhụrụ na-eguzogide quantum na-enweta nchebe ahụ.
- **“A ga-akpọchi mkpụrụ ego Sapling m.”** Imefu na mbugharị ka na-arụ ọrụ mgbe NU8 gachara.
- **“Nnyocha ahụ kpebiri NU8.”** Nnyocha ahụ anaghị amanye onye ọ bụla. ZIP na ndị mmepụta na-esetị upgrade ahụ.
- **“Bonsai bụ ZIP 248.”** Bonsai bụ ZIP 274. ZIP 248 bụ usoro Azụmahia.
- **“Block ga-adị ngwa ọzọ.”** Block na-anọgide na sekọnd 25.

<br/>

## Nkọwa okwu

| Okwu | Nkọwa dị mfe n’Igbo |
|---|---|
| NU8 | Network upgrade Zcash kacha ọhụrụ (malitere na Mainnet na block 3,685,000), nke akọwara na ZIP 280 |
| Post-quantum | E mere ka ọ guzogide mwakpo sitere na kọmputa quantum buru ibu |
| Bonsai | Usoro signature e wuru site na hash functions, maka mkpụrụ ego Oha (ZIP 274) |
| Transparent address | Adreesị akpa ego ọha na-amalite na `t`, nke na-arụ ọrụ dịka Adreesị akpa ego Bitcoin |
| Sapling | Pool nke e chebere echebe ochie, nke na-aghọ naanị ebe a na-apụ |
| Ironwood | Pool nke e chebere echebe ọhụrụ, ebe obibi maka ZEC nkeonwe |
| v7 transaction | Usoro Azụmahia ọhụrụ sitere na ZIP 248 |
| Consensus branch ID | Nọmba na-achọpụta otu iwu network |

<br/>

## Akụrụngwa

- [ZIP 280: Mbugharị Network Upgrade NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Usoro Oha Post-Quantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Usoro Signature Oha Post-Quantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Ịkwụsị Ịgbakwunye Uru Ọhụrụ na Pool Uru Chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Usoro Azụmahia Enwere Ike Ịgbasawanye](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Ọnọdụ ZODL Maka Nnyocha Onwe Ya nke Ndị Ji Mkpụrụ Ego](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: ọkwa nyocha ndị ji mkpụrụ ego na X (Disemba 5, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: ndị ji Zcash akwado upgrade post-quantum na ntuli aka fọrọ nke nta ka ọ bụrụ otu olu (Disemba 8, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: ndị ji Zcash akwado usoro nchekwa quantum atọ](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: ndị mmepụta Zcash kpughere Bonsai (Disemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Ibe ndị metụtara ya

- [NU7](/zcash-tech/nu7)
- [Bonsai, Akọwara n’ụzọ dị mfe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash ọ bụ Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Nchekwa Post-Quantum](/zcash-tech/post-quantum-security)
- [Ntụli Aka Ndị Ji Mkpụrụ Ego E Chebere Echebe](/zcash-tech/shielded-coinholder-voting)
- [Zcash Network Upgrades](/start-here/network-upgrades)

_Olly Okeev [Olly Okeev](https://x.com/OllyOkeev) dere nke a maka ZecHub._
