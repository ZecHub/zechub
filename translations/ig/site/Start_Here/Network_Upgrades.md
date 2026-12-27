# Zcash Network Upgrades

Zcash na-akawanye mma site na network upgrades: mgbanwe ahaziri ahazi n’iwu ndị node niile kwekọrịtara, nke ọ bụla na-amalite n’ogo block a kapịrị ọnụ. Ọtụtụ n’ime upgrades ndị dị n’okpuru nwere ibe nke ha na-akọwa, n’asụsụ dị mfe, ihe ọ gbanwere na ihe kpatara ya. Ọ bụrụ na ị ka malitere ịmụ gbasara Zcash, gụọ ha n’usoro, malite na Sprout ruo na NU8.

Maka akụkọ onyonyo banyere otú Nzuzo Zcash si gbanwee n’oge upgrades ndị a, lee [Mgbanwe Nzuzo](https://zechub.wiki/zcash-evolution). Ibe a bụ ndepụta ntụaka. Nke ahụ bụ usoro oge.

<div className="hidden md:block">

| Nwelite | Ịrụ ọrụ (UTC) | Block | NJirimara Branch | Ihe ọ gbanwere |
|---|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | October 28, 2016 | genesis | 00000000 | Mwepụta: pool nke mbụ nke e chebere echebe na Azụmahia nkeonwe zk-SNARK |
| [Overwinter](../zcash-tech/overwinter) | June 26, 2018 | 347,500 | 5ba81b19 | Nchedo megide imegharị, ụdị Azụmahia na oge ngafe, nke mere ka nwelite dị nchebe kwe omume |
| [Sapling](../zcash-tech/sapling) | October 29, 2018 | 419,200 | 76b809bb | Azụmahia nke e chebere echebe dị irè, na-adị ngwa nke ga-ezuru ekwentị na hardware wallet |
| [Blossom](../zcash-tech/blossom) | December 11, 2019 | 653,600 | 2bb40e60 | Blocks dị ngwa karịa, ihe dị ka sekọnd 75, na mmụba ikike nhazi |
| [Heartwood](../zcash-tech/heartwood) | July 16, 2020 | 903,000 | f5b9230b | Ụgwọ ịgwụputa nke e chebere echebe na ndị ahịa dị mfe karị (FlyClient) |
| [Canopy](../zcash-tech/canopy) | November 18, 2020 | 1,046,400 | e9ff75a6 | Ego Mmepe, halving nke mbụ, na ibelata pool Sprout |
| [NU5](../zcash-tech/nu5) | May 31, 2022 | 1,687,104 | c2d6d0b4 | Pool Orchard na Halo 2 (enweghị trusted setup), adreesị jikọtara ọnụ, na Azụmahia v5 |
| [NU6](../zcash-tech/nu6) | November 23, 2024 | 2,726,400 | c8e71055 | Igbe nchekwa ego mmepe e yigharịrị na nkewa ọhụrụ nke ego mmepe |
| [NU6.1](../zcash-tech/nu6-1) | November 24, 2025 | 3,146,400 | 4dec4df0 | Gọọmentị obodo na nke ndị ji mkpụrụ ego gbasara ego ahụ |
| [NU6.2](../zcash-tech/nu6-2) | June 3, 2026 | 3,364,600 | 5437f330 | Ndozi mberede nke doziri sekit Orchard |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | July 28, 2026 | 3,428,143 | 37a5165b | Pool Ironwood na turnstile ọha nke na-eme ka onye ọ bụla nwee ike nyochaa mkpokọta ego |
| [NU7](../zcash-tech/nu7) | November 6, 2026 | 3,543,405 | 77190ad9 | Blocks nke sekọnd 25 (ZIP 218), iweghachite ugwo NSM (ZIP 235+237), ịkwụsị Sprout (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | December 17, 2026 | 3,685,000 | 42e13092 | Adreesị Oha nke na-eguzogide kọmpụta quantum, nwere signatures Bonsai (ZIP 273+274), enweghị nkwụnye ego ọhụrụ na Sapling (ZIP 219), Azụmahia v7 (ZIP 248) |

</div>

<div className="md:hidden">

| Upgrade | Oge mmalite (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />Mmalite: pool nke e chebere echebe nke mbụ na zk-SNARK Azụmahịa nzuzo | Ọktoba 28, 2016<br />Block genesis |
| [Overwinter](../zcash-tech/overwinter)<br />Nchedo replay, ụdị Azụmahịa dị iche iche, na oge ngafe, nke mere ka upgrades dị nchebe kwe omume | Juun 26, 2018<br />Block 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Azụmahịa nke e chebere echebe dị irè, na-agba ọsọ nke ọma ọbụna na ekwentị na hardware wallets | Ọktoba 29, 2018<br />Block 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Blocks dị ngwa karịa, ihe dịka sekọnd 75, na ikike ịhazi ọtụtụ ihe ka elu | Disemba 11, 2019<br />Block 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Ụgwọ ịgwụputa nke e chebere echebe na ndị ahịa dị mfe karị (FlyClient) | Julaị 16, 2020<br />Block 903,000 |
| [Canopy](../zcash-tech/canopy)<br />Ego Mmepe, halving mbụ, na imechi pool Sprout nke nta nke nta | Nọvemba 18, 2020<br />Block 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />Pool Orchard na Halo 2 (enweghị trusted setup), adreesị jikọtara ọnụ, na Azụmahịa v5 | Mee 31, 2022<br />Block 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />Ebe nchekwa ego e yigharịrị maka Ego Mmepe na nkewa ọhụrụ nke ego mmepe | Nọvemba 23, 2024<br />Block 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Gọọmentị nke obodo na ndị nwe mkpụrụ ego gbasara ego ahụ | Nọvemba 24, 2025<br />Block 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Ndozi mberede nke meziri sekit Orchard | Juun 3, 2026<br />Block 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />Pool Ironwood na turnstile ọha na eze nke na-enye onye ọ bụla ohere inyocha ngụkọta ego dị na ya | Julaị 28, 2026<br />Block 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />Blocks nke sekọnd 25 (ZIP 218), imegharị ugwo NSM (ZIP 235+237), ịkwụsị Sprout (ZIP 2003) | Nọvemba 6, 2026<br />Block 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />Adreesị Oha na-eguzogide mwakpo quantum nwere signatures Bonsai (ZIP 273+274), enweghị ego ọhụrụ a na-etinye na Sapling (ZIP 219), na Azụmahịa v7 (ZIP 248) | Disemba 17, 2026<br />Block 3,685,000 |

</div>

E gosiri ụbọchị ndị a na UTC. Ụfọdụ dashboards na-egosi ha n’oge mpaghara, ma ọ bụ otu block na otu oge ahụ. Ihe na-akpalite upgrade ọ bụla bụ ogo block mmalite ya, ọ bụghị ụbọchị kalenda.

### Ọnọdụ NU8

NU8 malitere na Mainnet n’ogo **3,685,000** ([ZIP 280](https://zips.z.cash/zip-0280), ka bụ Draft) na **17 Disemba 2026** (03:33 UTC; mgbede 16 Disemba n’ógbè oge US). Ọ malitere na Testnet ọha na eze tupu mgbe ahụ, n’ogo **4,726,000**. Mwepụta node ndị na-enweghị nkwado Mainnet NU8 kwụsịrị tupu ogo mmalite ahụ; lee ibe [NU8](../zcash-tech/nu8) maka ihe gbanwere na ihe a ga-emelite. Consensus branch ID: `0x42E13092`.

## Otu network upgrade si arụ ọrụ

- **Ogo mmalite.** Upgrade ọ bụla na-amalite n’ogo block a kapịrị ọnụ, ka node niile gbanwee iwu n’otu block. Ụbọchị kalenda bụ naanị atụmatụ mgbe block ahụ ga-eru.
- **Branch ID.** Upgrade ọ bụla nwere consensus branch ID nke a na-eji binye aka n’Azụmahịa, nke mere na Azụmahịa e mere maka upgrade nke ọ bụla agaghị adị irè n’okpuru nke ọzọ ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Ndị na-arụ ọrụ node ga-emelite ya.** Node a na-emeliteghị tupu oge mmalite na-aga n’ihu na-agbaso iwu ochie, ya esikwa na network pụọ. Lee [Full Nodes](/zcash-tech/full-nodes).
- **Ọtụtụ ndị ọrụ na-emelite naanị e-akpa ego ha.** Ngwa e-akpa ego na-arụ ọrụ na iwu Azụmahịa ọhụrụ. Ego na adreesị gị ga-adị otu ahụ.
## NU7

NU7 malitere na Mainnet na block **3,543,405** na 6 Nọvemba 2026 ([ZIP 259](https://zips.z.cash/zip-0259)). Consensus branch ID ya bụ `0x77190ad9`. Iji soro chain mgbe mmalite gasịrị, node chọrọ Zebra 7.0.0 ma ọ bụ nke ọhụrụ, ma ọ bụ Zakura 1.7.0 ma ọ bụ nke ọhụrụ.

Ihe NU7 na-ewebata (ZIP 259):

- **Blocks nke sekọnd 25** ([ZIP 218](https://zips.z.cash/zip-0218)): block kwa sekọnd 25 kama sekọnd 75, ebe ụgwọ kwa block bụ otu ụzọ n’ime atọ. Ego a na-ewepụta kwa ụbọchị na-anọ ihe dịka otu ahụ.
- **Iwepụ ugwo na Network Sustainability Mechanism** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): 60% nke ugwo Azụmahịa nke block ọ bụla na-apụ n’ịgbasa ma debe ya n’otu nguzozi, a ga-ewepụtakwa ya ọzọ site na ụgwọ block malite na block 8,939,664.
- **A gaghịzi enwe Azụmahịa ụdị 4** ([ZIP 2003](https://zips.z.cash/zip-2003)). Blocks agaghịkwa anabata Sprout JoinSplits (ZIP 218).
- **Usoro ego** ([ZIP 214](https://zips.z.cash/zip-0214) revision 3, [ZIP 2008](https://zips.z.cash/zip-2008)): a gbatịkwuru usoro ego mmepe abụọ ruo mgbe NU7 halving nke atọ gasịrị, tinyekwa onye ọhụrụ na-anata ego n’usoro Zcash Community Grants.
- Oke omume ndị e chebere echebe kwa block na windo sara mbara karị maka ịgbakọ nkezi ihe isi ike (site na 17 ruo 102 blocks).

NU7 enweghị [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): ZIP 259 edepụtaghị ZIP 226 ma ọ bụ ZIP 227. Maka ọnụọgụ ndị dị n’azụ nhazi block ọhụrụ, lee [Zcash Iwu Ego](/start-here/zcash-monetary-policy).
## NU8

NU8 malitere na Mainnet na block **3,685,000** na 17 Disemba 2026 ([ZIP 280](https://zips.z.cash/zip-0280)). Consensus branch ID ya bụ `0x42E13092`. Ọ malitere na Testnet ọha na eze tupu mgbe ahụ, n’ogo **4,726,000** (11 Disemba 2026).

Ihe NU8 na-ewebata (ZIP 280):

- **Adreesị Oha Bonsai** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): a na-eji hash-based signatures emefu mkpụrụ ego Oha e zigara n’ụdị adreesị ọhụrụ ahụ, mwakpo quantum ndị a maara enweghịkwa ike imebi ha. Adreesị Oha ochie ka na-arụ ọrụ dịka ha si arụ ọrụ ugbu a.
- **Enweghị uru ọhụrụ a na-etinye na Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)): pool ahụ na-enye ohere naanị iwepụta ego. A ka nwere ike imefu mkpụrụ ego Sapling dị ugbu a.
- **Usoro Azụmahịa v7 nwere ike ịgbatị** ([ZIP 248](https://zips.z.cash/zip-0248)) nke nwere ugwo doro anya ([ZIP 2002](https://zips.z.cash/zip-2002)); ụdị v5 na v6 ka dị irè.
- **Ego** ([ZIP 1018](https://zips.z.cash/zip-1018)): usoro Zcash Community Grants na-abanye n’ebe nchekwa ego maka ego mmepe na nchekwa iwu n’ọdịnihu.

Lee [NU8, A kọwara ya n’ụzọ dị mfe](/zcash-tech/nu8) maka nkọwa zuru ezu site na mmalite ruo na njedebe.
Lee usoro oge [Mgbanwe Nzuzo](https://zechub.wiki/zcash-evolution) na [ZIP 259](https://zips.z.cash/zip-0259) maka nkọwa zuru ezu. Usoro oge forum: [NU7 Usoro oge](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Ibe ndị metụtara ya

- [Zcash Atụmatụ Mmezi](/guides/zcash-improvement-proposals): ZIP ndị na-akọwa upgrade ọ bụla
- [Zcash Iwu Ego](/start-here/zcash-monetary-policy): nhazi block, ego a na-ewepụta na mgbanwe NU7
- [Full Nodes](/zcash-tech/full-nodes): rụọ node ma na-emelite ya
- [Zcash Gọọmentị](/zcash-community/zcash-governance): otú e si atụpụta upgrades ma na-ekpebi ha
