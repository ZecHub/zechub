<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Crosslink Usoro

Crosslink bụ atụmatụ e chepụtara maka ọkwa na-esote nke Zcash consensus: ngwakọta nke Proof-of-Work (PoW) na Proof-of-Stake (PoS). Ndị na-egwụputa na-aga n’ihu imepụta blocks, otu ndị validators tinyere ego na-agbakwụnyekwa ọkwa nke abụọ nke na-eme ka blocks sie ike. Shielded Labs na-emepụta ya.

> **Ọnọdụ:** Crosslink bụ atụmatụ. Ọ naghị arụ ọrụ na Zcash mainnet, ọ ga-agakwa n’usoro Gọọmentị ọkọlọtọ nke Zcash tupu e mee ka ọ rụọ ọrụ. Ọ na-arụ ọrụ ugbu a na Shielded Labs’ Feature Net, netwọkụ nnwale ọha.

## Nchịkọta ngwa ngwa

| | |
|---|---|
| **Ihe ọ bụ** | Atụmatụ PoW/PoS ngwakọ nke jikọtara PoW na usoro Byzantine Fault Tolerance (BFT) |
| **Nkwa bụ isi** | A na-ekwe nkwa na blocks agaghị agbanwe ma ọ bụrụhaala na PoW ma ọ bụ PoS ka dị nchebe |
| **Akwụkwọ ndekọ abụọ** | Akwụkwọ ndekọ e mechiri emechi (`LOG_fin`) na akwụkwọ ndekọ nwere latency dị ala (`LOG_ba`) |
| **Nchekwa mberede** | Safety Mode na-akwụsị ọrụ akụ na ụba ma ọ bụrụ na finality dị nnọọ anya n’azụ |
| **Nkewa ụgwọ ọrụ (atụmatụ ugbu a)** | 40% ndị na-egwụputa / 40% PoS (36% ndị tinyere ego, 4% finalizers) / 20% Dev Fund |
| **Onye na-ewu ya** | Shielded Labs, ya na ndị mmekọ dịka ZODL |
| **Ebe ọ na-arụ ọrụ** | Crosslink Feature Net (netwọkụ nnwale) |

## Ihe kpatara atụmatụ ngwakọ

- **Ịdabere ntakịrị n’akụrụngwa ịgwụputa.** Mkpọchi ego na-enye ọtụtụ ndị ji mkpụrụ ego ohere inye aka chebe netwọkụ, kama naanị ndị na-arụ ASIC pụrụ iche.
- **Nchekwa siri ike karị.** Validators tinyere ego na-agbakwụnye nchebe megide mgbanwe chain na mwakpo 51%.
- **Iji ume dị ala.** Akụkụ nke nchekwa na-esi na mgbakọ gaa n’ego e tinyere.
- **Ụzọ na-aga nwayọọ nwayọọ.** Ngwakọta bụ nzọụkwụ mbụ iji ruo PoS dị ọcha. Ọ na-eme ka ịgwụputa na staking biri ọnụ, ma na-egbochi ihe ize ndụ ka ego validators na ntụkwasị obi na-abawanye. Ethereum ejirila ụzọ yiri nke a rụọ ọrụ n’ezie.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Otu o si arụ ọrụ

Crosslink na-enye Zcash echiche abụọ banyere otu chain:

- **Akwụkwọ ndekọ e mechiri emechi (`LOG_fin`).** Ozugbo block banyere n’ime ya, a gaghị alaghachi azụ gbanwee ya, ma ọ bụrụhaala na usoro BFT ma ọ bụ chain PoW ka dị nchebe. Ọ na-aga n’ihu ọbụna mgbe netwọkụ kewara, ma latency ya dị ntakịrị karịa okpukpu abụọ nke blockchain Zcash dị ugbu a maka nkwenye kwekọrọ.
- **Akwụkwọ ndekọ nwere latency dị ala (`LOG_ba`).** Echiche ọsọ ọsọ. Ọ na-agbatị akwụkwọ ndekọ e mechiri emechi site n’ọtụtụ blocks na-erughị *L*, nchekwa na latency ya adịghịkwa njọ karịa nke Zcash taa. N’ime atụmatụ Crosslink 2* dị mfe, ọ bụ chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizers.** Validators a na-akpọ finalizers na-akwado blocks dabere na ZEC e tinyere. Ndị tinyere ego na-enyefe mkpụrụ ego ha n’aka finalizer, finalizers ndị nwere ego kacha ukwuu e tinyere na-atụ vootu iji mechie blocks. Akwụkwọ ochie na-akpọ ha notaries. Ọkwa mbụ na-eji otu a họpụtara tupu oge eruo, ọkwa ndị ọzọ na-ahọpụta ha site n’ego e tinyere.

**Crosslink 2.** Atụmatụ a dị mfe na-eme ka ndị na-atụpụta BFT na ndị na-egwụputa bụrụ otu. Nke a pụtara mgbanwe nhazi ole na ole, ọ na-emekwa ka o kwe omume inwe ọkwa BFT “dummy”, nke na-eme ka imepụta ụdị nnwale na itinye ya n’ọrụ dị mfe.

### Ọnọdụ Nchekwa

Ọ bụrụ na akwụkwọ ndekọ e mechiri emechi dị n’azụ akwụkwọ ndekọ latency dị ala karịa *L* blocks, Crosslink na-abanye **Safety Mode**. Ịmepụta blocks PoW na-aga n’ihu, ya mere nchekwa bụ isi ka dị, mana ọrụ akụ na ụba na-akwụsị ruo mgbe finality rutere ya. Nke a na-egbochi akwụkwọ ndekọ ọsọ ọsọ ịga n’ihu karịa ihe mechiri emechi, ọ na-enyekwa aka n’ịgbake site n’ihe pụrụ iche dịka nnukwu mwakpo.

## Ihe atụ

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ụlọ ọrụ nnyefe ngwugwu na-enye akwụkwọ abụọ maka otu nnyefe. **Ndekọ nlele ọnọdụ ngwugwu** na-apụta ngwa ngwa, a na-emezigharịkwa ya mgbe ụfọdụ. **Akwụkwọ nnata nnyefe e binyere aka** na-abịa mgbe e mesịrị, mana ozugbo ọ dị, ọ dịghị onye na-arụ ụka banyere ya. Akwụkwọ ndekọ latency dị ala bụ ndekọ nlele ahụ, akwụkwọ ndekọ e mechiri emechi bụkwa akwụkwọ nnata ahụ. Safety Mode bụ mgbe ebe a na-ebuga ngwugwu jụrụ ịkwụ ụgwọ dabere naanị na ndekọ nlele, ebe akwụkwọ nnata ndị e binyere aka akwụsịla ịbịa.

## Ọnọdụ Crosslink

Crosslink ka bụ atụmatụ. Shielded Labs’ [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) kwuru na ọ “ga-achọ ịgafe usoro Gọọmentị ọkọlọtọ nke Zcash” tupu e nwee ike ịgbalite ya na mainnet.

Ihe dị taa bụ **Feature Net**: netwọkụ nnwale nke Shielded Labs na-arụ, nke nwere mkpụrụ ego nnwale nke ya, cTAZ, ebe onye ọ bụla nwere ike ịgwụputa, itinye ego na ịrụ finalizer. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), nke e wepụtara na 1 Ọktoba 2026, malitere dị ka proof-of-work nkịtị, wee jiri nwayọọ nwayọọ gbanye Crosslink: staking malitere na block 20,736, e wepụtara ndepụta finalizers mbụ na block 34,560, BFT finality malitekwara na block 36,288. Mwepụta ndị sochiri kwalitere otu netwọkụ ahụ: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) na PoW height 55,296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Nọvemba 2026) na height 165,000, na [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Nọvemba 2026) na block 189,000. Versions [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Nọvemba), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Disemba), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Disemba) na [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Disemba 2026) sochiri n’otu netwọkụ ahụ na-enweghị upgrade heights ọhụrụ; nke ọ bụla nwere ike iso nodes nke version bu ya ụzọ kwurịta okwu. Version 22 na-emelite nchekwa data node mgbe ọ malitere nke mbụ, ya mere debe ndabere tupu imelite ya. Ọ na-akwụsị na block 342,376, ihe dịka 7 Jenụwarị 2027. Malite na [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), version ọ bụla na-akwụsị ịrụ ọrụ izu abụọ ka e wepụtara ya, ya mere na-agba [mwepụta kacha ọhụrụ](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) mgbe niile.

Ihe ole na ole dị na ibe a agbanweela kemgbe e dere ya:

- **A na-akpọ ọrụ a kpọrọ notary ebe a finalizer** na sọftụwia Shielded Labs na ndetu mwepụta ya. Ndị tinyere ego na-enyefe mkpụrụ ego ha n’aka finalizer, finalizers ndị nwere ego kacha ukwuu e tinyere na-atụ vootu iji mechie blocks.
- **Ebugharịla koodu ahụ.** E wepụrụ ebe nchekwa zebra-crosslink na 12 Nọvemba 2026. Mwepụta Feature Net na-esite na [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), e dekwara nkọwa atụmatụ ahụ n’ime akwụkwọ [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Staking na-eji pool Ironwood.** FAQ[Crosslink](https://shieldedlabs.net/crosslink-faq/) ka na-ekwu na ndị ji mkpụrụ ego na-etinye ego site na Orchard, mana Orchard abụrụla naanị nke a na-eji emefu kemgbe e mere ka [Ironwood](/zcash-tech/ironwood) rụọ ọrụ, Shielded Labs ekwenyekwala na a na-etinye ego ugbu a site na Ironwood. Ndị tinyere ego na-ekpughe naanị nha ego ha tinyere, nke e mere ka ọ bụrụ ike nke 10 kacha nso.
- **E dozila nkewa ụgwọ ọrụ na atụmatụ ugbu a,** a naghị ewebata ya nwayọọ nwayọọ ka oge na-aga: 40% nye ndị na-egwụputa, 40% nye ụgwọ ọrụ proof-of-stake (e kewara ya 90/10 n’etiti ndị tinyere ego na finalizers, ya bụ 36% na 4%), na 20% nye Dev Fund. A naghị emepụta mkpụrụ ego ọhụrụ.
- **E kpebibeghị oge finality.** Ihe dịka blocks 10 bụ ihe atụ ezi uche dị na ya, mana Shielded Labs ekwubeghị ọnụ ọgụgụ. E wuru Crosslink ka ọ bụrụ usoro nchekwa mbụ; a nabatara finality ọsọ ọsọ mana ọ bụ ihe nke abụọ.
- **Ndị ọrụ na-ahụ maka finalizers na-akpa àgwà ọjọọ.** Atụmatụ ahụ dabere na ntaramahụhụ nke ndị ọrụ na-arụ ọrụ: ndị ọrụ nwere ike ịhazi hard fork nke ga-akpọ ọkụ ego niile e nyefere n’aka finalizer na-akpa àgwà ọjọọ, ka ndị tinyere ego soro buru ibu ọrụ maka finalizer ha họọrọ. Shielded Labs edepụtala atụmatụ n’ime sọftụwia ya iji mee ka ịhazi nke a dị mfe.

E nyochara ihe ndị a na Shielded Labs na Disemba 2026, e kpuchikwara ha na [nkọwa e tinyere na forum nke Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) nyochara.

Iji nwaa ya, soro ntuziaka [Crosslink Feature Net](/guides/crosslink-feature-net). Iji lelee netwọkụ n’enweghị ịrụ ihe ọ bụla, mepee taabụ Crosslink na [ZecHub Ngwá ọrụ](https://zechub.wiki/tools?tool=crosslink).

## Ihe ọ pụtara nye ndị na-egwụputa

Dị ka atụmatụ ugbu a si dị, ndị na-egwụputa ga-enweta 40% nke ụgwọ ọrụ block ọ bụla, 40% ọzọ agaara ụgwọ ọrụ proof-of-stake (36% nye ndị tinyere ego, 4% nye finalizers), 20% ga-aga Dev Fund. Ụgwọ ọrụ si n’ihe a na-ewepụta ugbu a, ya mere oke mkpụrụ ego nde 21 agbanwebeghị. Ndị na-egwụputa na-aga n’ihu imepụta blocks. Onye ọ bụla, gụnyere ndị na-egwụputa, nwekwara ike itinye ZEC ego ma ọ bụ rụọ finalizer. Ịrụ PoW agaghị akwụsị: ọbụna n’ime Safety Mode, ịgwụputa na-aga n’ihu.

## Mmejọ a na-emekarị

- **Iche na ọ na-arụ ọrụ ugbu a.** Ọ bụ atụmatụ nwere netwọkụ nnwale, ọ bụghị iwu mainnet.
- **Iche na PoS ga-anọchi ịgwụputa.** Ọ bụ ngwakọta. Ịmepụta blocks PoW na-aga n’ihu n’akụkụ nkwenye ndị tinyere ego na-eme.
- **Iche na finality pụtara nkwenye ngwa ngwa.** Finality na-agbakwụnye nchekwa megide ịlaghachi azụ, ọ bụghị ọsọ. Akwụkwọ ndekọ latency dị ala bụ echiche ọsọ ọsọ.
- **Ịgwakọta akwụkwọ ndekọ abụọ ahụ.** `LOG_ba` abụghị chain dị iche: ọ na-agbatị akwụkwọ ndekọ e mechiri emechi site n’ọtụtụ blocks na-erughị *L*.

## Ibe ndị metụtara ya

- [Crosslink Feature Net](/guides/crosslink-feature-net): tinye ngwa kọmputa, tinye ego n’aka finalizer ma lelee ọnọdụ gị.
- [Zebra Full Node](/zcash-tech/zebra-full-node): e mere atụmatụ ka e tinye client Crosslink 2* n’ime ya.
- [Full Nodes](/zcash-tech/full-nodes): otu nodes si enyocha iwu consensus taa.
- [Network Upgrades](/start-here/network-upgrades): otu mgbanwe iwu consensus si erute netwọkụ.
- [Zcash Iwu Ego](/start-here/zcash-monetary-policy): usoro ụgwọ ọrụ block Crosslink ga-ekesa ọzọ.

## Akụrụngwa

- [Crosslink: Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink na Shielded Labs](https://shieldedlabs.net/crosslink/) na mwepụta [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Akwụkwọ Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
