<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, nkọwa dị mfe

*Mkpọchi ọhụrụ maka ụlọ Zcash*

> **Ọnọdụ ya ruo 19 Disemba 2026:** NU8 malitere ịrụ ọrụ na Mainnet na block **3,685,000** na 17 Disemba 2026, n’elekere 03:33 UTC (mgbede 16 Disemba n’oge mpaghara dị iche iche na United States). [ZIP 280](https://zips.z.cash/zip-0280) họpụtara elu block a na 13 Disemba 2026; ọ ka nọ n’ọnọdụ akwụkwọ mbido [Draft]. NU8 malitere ịrụ ọrụ na Testnet na block 4,726,000.

## Nchịkọta dị mkpirikpi [TL;DR]

- NU8 bụ Zcash [network upgrade](/start-here/network-upgrades) kacha ọhụrụ. Ọrụ ya bụ ịkwadebe Zcash maka kọmputa kwantọm [quantum computers].
- Akụkụ Oha [transparent] nke ZEC nwetara ụdị Adreesị akpa ego [address] ọhụrụ. A ga-eji naanị **Bonsai**, signature e ji ọrụ hash (ọrụ na-atụgharị data ka ọ bụrụ akara nwere ogologo a kapịrị ọnụ) wuo, mefuo mkpụrụ ego e zigara ebe ahụ.
- Pool **Sapling**, ya bụ ebe a na-achịkọta uru mkpụrụ ego, aghọọla ebe mkpụrụ ego nwere ike isi pụọ naanị. Unu ka nwere ike imefu ma bugharịa mkpụrụ ego Sapling, ma mkpụrụ ego ọhụrụ enweghịzi ike ịbanye.
- Azụmahia [transaction] nwetara usoro nhazi ọhụrụ, **v7**. Usoro nhazi ochie ka na-arụ ọrụ.
- Oge dị n’etiti block ka bụ sekọnd 25. NU8 malitere ịrụ ọrụ na Mainnet na block 3,685,000 na 17 Disemba 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Ònye ka e dere nke a maka ya

- Ndị ọhụrụ hụrụ "NU8" ma ọ bụ "Zcash na-eguzogide mwakpo kwantọm" n’akụkọ ma chọọ nkọwa dị mkpirikpi
- Onye ọ bụla na-edobe ZEC na Adreesị akpa ego Oha, na Adreesị akpa ego Sapling, ma ọ bụ na hardware wallet
- Ndị odee na ndị na-ahụ maka nhazi mkparịta ụka chọrọ otu ibe ha ga-etinye njikọ ya

<br/>

## Ụlọ Zcash

Were ya na Zcash bụ ụlọ nwere ọnụ ụzọ 3.

- **Ihu ụlọ ahịa e ji enyo mee** bụ akụkụ Oha. Adreesị akpa ego Oha nke `t` na-arụ ọrụ dịka nke Bitcoin, onye ọ bụla nwekwara ike ịhụ ihe dị n’ime. Atụmatụ ndị nta akụkọ kwuru na e nwere ihe dị ka nde 7.45 ZEC n’ebe ahụ, ndị e kpugherela igodo ọhaneze [public keys] ha ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ọnụ ụzọ dị n’akụkụ** bụ [Sapling](/zcash-tech/sapling), pool nke e chebere echebe [shielded] nke ochie.
- **Igbe nchekwa** bụ [Ironwood](/zcash-tech/ironwood), pool nke e chebere echebe nke ọhụrụ. Enwere ike ibuga note ya, ya bụ ndekọ uru mkpụrụ ego, n’usoro iwu ga-eguzogide mwakpo kwantọm [post-quantum protocol] n’ọdịnihu.

Otu ụbọchị, kọmputa kwantọm buru ibu nwere ike imeghe mkpọchi ochie ndị ahụ n’enweghị igodo, n’ihi na ha dabere na mgbakọ nke akụkụ gbagọrọ agbagọ eliptik [elliptic-curve math]. Ụdị kọmputa ahụ adịghị taa. Ndị onye mmepụta [developer] nke Zcash họọrọ ịgbanwe mkpọchi ahụ tupu oge eruo, mgbe o nwebeghị onye na-anwale aka ọnụ ụzọ.

<br/>

## Ihe NU8 gbanwere

### Mkpọchi ọhụrụ maka ihu ụlọ ahịa

Taa, a na-eji signature ECDSA emefu mkpụrụ ego Oha. Kọmputa kwantọm nwere ike ịmepụta signature adịgboroja yiri ya. NU8 gbakwụnyere ụdị Adreesị akpa ego ọhụrụ, nke a na-eji **Bonsai** emefu mkpụrụ ego dị na ya ([ZIP 274](https://zips.z.cash/zip-0274)). Ọ bụ naanị ọrụ hash ka e ji wuo Bonsai, ndị nchọpụta amaghịkwa ụzọ mwakpo kwantọm ọ bụla ga-emeri ezigbo hash ngwa ngwa. Hardware wallet na-eji ya emepụta signature n’ime sekọnd ole na ole. Iwu maka itinye ya n’ime Zcash dị na [ZIP 273](https://zips.z.cash/zip-0273).

Mkpụrụ ego Oha ochie ka na-arụ ọrụ, a ka na-emefukwa ha dịka a na-eme taa. Ọ bụ naanị mkpụrụ ego e zigara n’ụdị Adreesị akpa ego ọhụrụ ahụ ga-enweta nchebe ọhụrụ a, ya mere ndị mmadụ ga-ebugharị mkpụrụ ego ha ozugbo e-akpa ego [wallet] ha malitere ịkwado ya.

A ka na-enyocha nhazi Bonsai, ndị nyocha nọọrọ onwe ha enyochabeghịkwa nchekwa ya.

### Sapling aghọọla ebe a pụrụ isi pụọ naanị

Mgbe NU8 gasịrị, ọ dịghị ihe ọhụrụ nwere ike ịbanye na pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Unu ka nwere ike imefu mkpụrụ ego Sapling, iziga ha site n’otu Adreesị akpa ego Sapling gaa n’ọzọ, ma ọ bụ ibuga ha na Ironwood ma ọ bụ ebe ọzọ. Onye na-egwụputa [miner] enweghịzi ike ịnata ụgwọ ọrụ block na Sapling.

Ihe kpatara ya bụ na a gaghị enwe ike iweghachite note Sapling ma ọ bụrụ na mwakpo kwantọm emebie nchebe ya. Imechi ụzọ mbata na-egbochi pool ahụ ito, ma na-eme ka ndị onye mmepụta lekwasị anya na Ironwood. Zcash emela nke a mbụ. E mechiri Sprout ka mkpụrụ ego ọhụrụ ghara ịbanye na Canopy, mecheekwa Orchard na NU6.3.

A kpọchighị mkpụrụ ego Sapling unu.

### Usoro nhazi Azụmahia ọhụrụ, v7

Azụmahia dị ka igbe e ji ezipu ngwongwo nke nwere nkewa n’ime ya. Usoro nhazi v7 ([ZIP 248](https://zips.z.cash/zip-0248)) nwere ndepụta nkewa ndị e kwekọrịtara na ha, ndị onye mmepụta nwekwara ike itinye ndị ọhụrụ ma emechaa n’agbanweghị nhazi igbe ahụ. Usoro nhazi v5 na v6 ka dị irè, node niile (mmemme na-enyocha ma na-ekekọrịta ndekọ netwọk) na-anabatakwa ha 3.

### Mgbanwe ndị ọzọ dị nta

- ZIP 280 depụtakwara iwu maka iwepụ Usoro Ịkwado Netwọk [Network Sustainability Mechanism] ([ZIP 233](https://zips.z.cash/zip-0233)), ugwo [fee] ndị e kwuru kpọmkwem ([ZIP 2002](https://zips.z.cash/zip-2002)), na mgbanwe n’otú e si ekesa ego ([ZIP 1018](https://zips.z.cash/zip-1018)). Mgbanwe ahụ na-emepụta igbe nchekwa ọhụrụ maka ego mmepe na nke ịgbachitere onwe n’iwu n’ọdịnihu, ma na-ebuga 50,000 ZEC site n’ego Zcash Community Grants n’ime Usoro Ịkwado Netwọk.
- Ndị onye mmepụta na-eji njirimara alaka consensus [consensus branch ID], `0x42E13092`, amata network upgrade ahụ.

<br/>

## Ihe NU8 na-adịghị eme

- Ọ naghị eme ka pool niile nke e chebere echebe nwee nchebe zuru ezu megide mwakpo kwantọm. Pool nwere nchebe ahụ ga-abịa n’oge ọzọ, NU8 na-akwadebekwa ụzọ maka ya.
- Ọ na-edobe oge dị n’etiti block na sekọnd 25, dịka [NU7](/zcash-tech/nu7) siri kpebie na 6 Novemba 2026. A hapụrụ atụmatụ ime ka block na-apụta n’ime sekọnd 20.

<br/>

## Ihe unu kwesịrị ime

### Ọ bụrụ na unu nwere ZEC

Ọ dịghị ihe unu kwesịrị ime ugbu a. Mgbe e-akpa ego unu wepụtara mmelite na-akwado NU8:

1. Melite e-akpa ego unu.
2. Bugharịa mkpụrụ ego Oha gaa na Adreesị akpa ego ọhụrụ unu nke na-eguzogide mwakpo kwantọm.
3. Jiri ngwá ọrụ [tools] mbufe dị na e-akpa ego unu bugharịa mkpụrụ ego Sapling gaa na Ironwood.

A ka nwere ike imefu mkpụrụ ego ochie, ya mere ọ dịghị mkpa ime ngwa ngwa.

### Ọ bụrụ na unu na-emepụta e-akpa ego

NU8 na-arụ ọrụ na Mainnet, ya mere njirimara alaka na elu block e ji malite ya agaghịzi agbanwe. Tinye nkwado maka ịnata ego na Adreesị akpa ego ọhụrụ, igosi ego fọdụrụ, imepụta signature, mmemme arụnyere n’ime ngwaọrụ [firmware] Ledger na Keystone, ngwá ọrụ mbufe, na nchebe megide iji igodo e mere maka otu ojiji eme ihe ọzọ.

### Ọ bụrụ na unu na-agba node

NU8 na-arụ ọrụ kemgbe block 3,685,000. Ụdị node ndị na-akwadoghị NU8 na Mainnet kwụsịrị tupu ha eruo elu block ahụ, ha enweghịzịkwa njikọ na netwọk. Ya mere, melite node unu ma ọ bụrụ na unu emebeghị ya.

- **Zebra**: Họrọ [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ma ọ bụ 8.0.0). Ha abụọ na-agbaso NU8. A na-akwado ha ruo block 3,777,123 (ihe dị ka 12 Jenụwarị 2027).
- **Zakura**: Họrọ [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ma ọ bụ 1.10.1 / 1.10.0). Ha niile na-akwado NU8 na Mainnet. Nkwado ga-akwụsị n’ihe dị ka block 3,728,739 (na ngwụcha Disemba 2026).
- **lightwalletd**: Melite gaa na [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). v0.6.3 na ụdị ndị bu ya ụzọ enweghị ike ịgụ usoro Azụmahia V7, ha na-akwụsịkwa imekọrịta ndekọ ha na netwọk na block 3,685,000.

### Ọ bụrụ na unu na-elekọta exchange ma ọ bụ pool ịgwụputa [mining]

A pụghịzi ịkwụ ụgwọ ọrụ block na Sapling, itinye mkpụrụ ego ọhụrụ na Sapling ka e chebe ha echebe anaghịzi arụ ọrụ. Kwadebenụ iji Adreesị akpa ego Ironwood ma ọ bụ nke Oha maka ịkwụ ụgwọ, ma kwadokwa maka ụdị Adreesị akpa ego ọhụrụ ahụ.

<br/>

## Ntuli aka ndị nwere mkpụrụ ego

Ntuli aka nọọrọ onwe ya nke ndị nwere mkpụrụ ego malitere na 5 Disemba wee kwụsị n’elekere 8 nke ụtụtụ EST na 8 Disemba 2026 ([ọkwa](https://x.com/ZakuraZcash/status/2129364079995478024) ahụ si n’aka Zakura). Ọ jụrụ ajụjụ 3: ma a ga-eji signature dabere na hash maka Azụmahia Oha, ma a ga-akwụsị Ironwood nwa oge ma ọ bụrụ na e gosipụta adịghị ike na nchebe ya, na ma a ga-akwụsị itinye ego na Sapling. Ihe dị ka nde 1.63 ZEC sonyere, ihe karịrị 99.5% nke azịza ajụjụ nke ọ bụla bụ "ee" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Nsonaazụ ntuli aka ahụ abụghị iwu a ga-agbasorịrị. ZODL kwadoro ebumnuche nke atụmatụ 3 ahụ, ma ọ kwadoghị ntuli aka ahụ n’onwe ya. Ọ rụtụkwara aka na okwu banyere itinye ego na Sapling so n’ihe akwụkwọ mbido NU8 kpuchiri ([ọnọdụ ZODL na Nzukọ Obodo Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Ndị onye mmepụta na-ahazi network upgrade site na ZIP. Ịkwụsị Ironwood nwa oge bụ naanị ajụjụ e tinyere na ntuli aka maka ọnọdụ mberede, NU8 enweghịkwa ụzọ e si eme nkwụsị dị otú ahụ. Lee [Ntuli Aka Ndị Nwere Mkpụrụ Ego nke e chebere echebe](/zcash-tech/shielded-coinholder-voting).

<br/>

## Nghọtahie ndị a na-ahụkarị

- **"NU8 na-eme ka Zcash niile ghara imeri n’okpuru mwakpo kwantọm."** Ọ na-echebe akụkụ Oha ma malite imechi Sapling. Pool nke e chebere echebe nke ga-enwe nchebe zuru ezu megide mwakpo kwantọm ga-abịa n’oge ọzọ.
- **"Adreesị akpa ego ụdị t m nke ochie ga-enweta nchebe n’onwe ya."** Ọ bụ naanị mkpụrụ ego e bugara na Adreesị akpa ego ọhụrụ nke na-eguzogide mwakpo kwantọm ga-enweta nchebe ahụ.
- **"A ga-akpọchi mkpụrụ ego Sapling m."** Imefu na ibugharị mkpụrụ ego ka ga-arụ ọrụ mgbe NU8 gasịrị.
- **"Ọ bụ ntuli aka ahụ kpebiri NU8."** Nsonaazụ ntuli aka ahụ abụghị iwu a ga-agbasorịrị. Ndị onye mmepụta ji ZIP kpebie ihe network upgrade ahụ ga-agụnye.
- **"Bonsai bụ ZIP 248."** Bonsai bụ ZIP 274. ZIP 248 bụ usoro nhazi Azụmahia.
- **"Oge dị n’etiti block ga-adị mkpụmkpụ ọzọ."** Oge dị n’etiti block ka bụ sekọnd 25.

<br/>

## Nkọwa okwu

| Okwu | Ihe ọ pụtara n’asụsụ dị mfe |
|---|---|
| NU8 | Network upgrade kacha ọhụrụ nke Zcash (nke malitere ịrụ ọrụ na Mainnet na block 3,685,000), nke a kọwara na ZIP 280 |
| Post-quantum | Ihe e mere ka ọ nagide mwakpo kọmputa kwantọm buru ibu |
| Bonsai | Usoro signature e ji ọrụ hash wuo maka mkpụrụ ego Oha (ZIP 274) |
| Transparent address | Adreesị akpa ego onye ọ bụla nwere ike ịhụ, nke na-amalite na `t` ma na-arụ ọrụ dịka Adreesị akpa ego Bitcoin |
| Sapling | Pool nke e chebere echebe nke ochie, nke mkpụrụ ego nwere ike isi na ya pụọ naanị |
| Ironwood | Pool nke e chebere echebe nke ọhụrụ, ebe a na-edobe ZEC na nzuzo |
| v7 transaction | Usoro nhazi Azụmahia ọhụrụ sitere na ZIP 248 |
| Consensus branch ID | Nọmba e ji amata otu nchịkọta iwu netwọk |

<br/>

## Ebe a ga-agụkwu

- [ZIP 280: Itinye network upgrade NU8 n’ọrụ](https://zips.z.cash/zip-0280)
- [ZIP 273: Usoro iwu Oha nke na-eguzogide mwakpo kwantọm](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, usoro signature Oha nke na-eguzogide mwakpo kwantọm](https://zips.z.cash/zip-0274)
- [ZIP 219: Ịkwụsị itinye uru ọhụrụ na pool uru nke chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Usoro nhazi Azụmahia a pụrụ ịgbasawanye](https://zips.z.cash/zip-0248)
- [Nzukọ Obodo Zcash: Ọnọdụ ZODL banyere ntuli aka nọọrọ onwe ya nke ndị nwere mkpụrụ ego](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: ọkwa ntuli aka ndị nwere mkpụrụ ego na X (5 Disemba 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Ihe fọrọ nke nta ka ọ bụrụ ndị niile nwere Zcash sonyere na ntuli aka kwadoro mmelite na-eguzogide mwakpo kwantọm (8 Disemba 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [Ụlọ Akwụkwọ CoinMarketCap: Ndị nwere Zcash kwadoro usoro nchebe 3 megide mwakpo kwantọm](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Ndị onye mmepụta nke Zcash kpughere Bonsai (Disemba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Ibe ndị metụtara isiokwu a

- [NU7](/zcash-tech/nu7)
- [Bonsai, nkọwa dị mfe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash ọ na-eguzogide mwakpo kwantọm?](/zcash-tech/is-zcash-post-quantum)
- [Nchebe megide mwakpo kwantọm](/zcash-tech/post-quantum-security)
- [Ntuli Aka Ndị Nwere Mkpụrụ Ego nke e chebere echebe](/zcash-tech/shielded-coinholder-voting)
- [Network upgrade nke Zcash](/start-here/network-upgrades)

_Ọ bụ [Olly Okeev](https://x.com/OllyOkeev) dere ya maka ZecHub._
