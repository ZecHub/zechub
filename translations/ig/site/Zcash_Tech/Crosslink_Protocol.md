<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protocol

Crosslink bụ atụmatụ a tụrụ aro maka ọkwa ọzọ nke consensus [consensus] Zcash: ngwakọta nke Proof-of-Work (PoW) na Proof-of-Stake (PoS). Ndị na-egwụputa na-aga n'ihu n'ịmepụta block, otu ndị nkwado a kpọchiri ego ha na-agbakwụnye oyi akwa nke abụọ nke na-eme ka block bụrụ nke ikpeazụ. Ọ bụ Shielded Labs na-emepụta ya.

> **Ọnọdụ:** Crosslink bụ atụmatụ. Ọ naghị arụ ọrụ na mainnet Zcash, ọ ga-ebu ụzọ gafee usoro Gọọmentị [governance] ọkọlọtọ nke Zcash. Ọ na-arụ ọrụ taa na Shielded Labs' Feature Net, netwọk nnwale nke ọha.

## Na nlele

| | |
|---|---|
| **Ihe ọ bụ** | Nhazi PoW/PoS ngwakọta nke jikọtara PoW na protocol Byzantine Fault Tolerance (BFT) |
| **Nkwa bụ isi** | Iji n'aka na ọ bụ nke ikpeazụ ma ọ bụrụ na PoW ma ọ bụ PoS ka dị nchebe |
| **Akwụkwọ ndekọ abụọ** | Akwụkwọ ndekọ e mechara (`LOG_fin`) na akwụkwọ ndekọ na-adị ngwa karịa (`LOG_ba`) |
| **Nchedo ọdịda** | Safety Mode na-akwụsị ọrụ akụ na ụba ma ọ bụrụ na imecha azụọ nke ukwuu |
| **Nkewa ụgwọ ọrụ (atụmatụ ugbu a)** | 40% ndị na-egwụputa / 40% PoS (36% ndị Mkpọchi ego dijitalụ, 4% finalizer) / 20% Dev Fund |
| **Onye na-ewu ya** | Shielded Labs, ya na ndị mmekọ dị ka ZODL |
| **Ebe ọ na-arụ ọrụ** | Crosslink Feature Net (netwọk nnwale) |

## Ihe kpatara nhazi ngwakọta

- **Ntụkwasị obi pere mpe na ngwa ịgwọputa.** Mkpọchi ego dijitalụ na-ekwe ka ọtụtụ ndị ji mkpụrụ ego nyere aka ichekwa netwọk, kama ịbụ naanị ndị na-arụ ASIC pụrụ iche.
- **Nchebe ka sie ike.** Ndị nkwado a kpọchiri ego ha na-agbakwunye nchedo megide nhazigharị chain na mwakpo 51%.
- **Iji ike dị ala.** Akụkụ nke nchebe na-esi na mgbakọ na mwepụ kwaga na ego a kpọchiri.
- **Ụzọ nwayọọ nwayọọ.** Ngwakọta bụ nzọụkwụ mbụ ruo PoS dị ọcha. Ọ na-ekwe ka ịgwọputa na Mkpọchi ego dijitalụ dịkọọ ọnụ, ma na-ebelata ihe ize ndụ ka ego ndị nkwado na ntụkwasị obi na-abawanye. Ethereum ejirila ụzọ yiri nke a rụọ ọrụ n'ezi ọnọdụ.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Otu ọ si arụ ọrụ

Crosslink na-enye Zcash nlele abụọ nke otu chain:

- **Akwụkwọ ndekọ e mechara (`LOG_fin`).** Ozugbo block dị na ya, a gaghị atụgharị ya azụ, ma ọ bụrụ na protocol BFT ma ọ bụ chain PoW ka dị nchebe. Ọ na-aga n'ihu ọbụna n'oge nkewa netwọk, site n'igbu oge karịrị okpukpu abụọ nke blockchain [blockchain] Zcash ugbu a ntakịrị maka nkwenye hà.
- **Akwụkwọ ndekọ na-adị ngwa karịa (`LOG_ba`).** Nke a bụ nlele ngwa ngwa. Ọ na-agbatị akwụkwọ ndekọ e mechara karịa naanị block *L*, nchebe na igbu oge ya adịghị njọ karịa nke Zcash taa. Na nhazi dị mfe Crosslink 2*, ọ bụ chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Ndị nkwado a na-akpọ finalizer na-edebanye aka na block dabere na ZEC a kpọchiri ego ha. Ndị na-eme Mkpọchi ego dijitalụ na-enyefe finalizer mkpụrụ ego, finalizer ndị nwere ego a kpọchiri kacha ukwuu na-atụ vootu imecha block. Akwụkwọ ochie na-akpọ ha notaries. Ọkwa mbụ na-eji otu edoziri, ọkwa ndị ọzọ na-ahọpụta ha site n'ego a kpọchiri.

**Crosslink 2.** Nhazi a dị mfe na-eme ka ndị na-atụ aro BFT na ndị na-egwụputa bụrụ otu. Nke ahụ pụtara mgbanwe usoro ole na ole, ọ na-ekwekwa ka e nwee oyi akwa BFT “dummy”, nke na-eme ka ịmepụta ụdị nnwale na ibunye ya dị mfe.

### Safety Mode

Ọ bụrụ na akwụkwọ ndekọ e mechara adaa azụ n'azụ akwụkwọ ndekọ na-adị ngwa karịa karịa block *L*, Crosslink na-abanye na **Safety Mode**. Mmepụta block PoW na-aga n'ihu, ya mere nchebe bụ isi ka dị, mana ọrụ akụ na ụba na-akwụsị ruo mgbe imecha ga-erute ya. Nke a na-echebe megide akwụkwọ ndekọ ngwa ngwa ịga n'ihu nke ukwuu karịa ihe e mechara, ọ na-akwado mgbake site na ihe omume pụrụ iche dị ka nnukwu mwakpo.

## Ihe atụ

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ọrụ mbufe ngwugwu na-enye akwụkwọ abụọ maka otu nnyefe. **Nyocha nsuso** na-apụta ngwa ngwa, a na-agbazikwa ya mgbe ụfọdụ. **Nnata nnyefe e ji aka bịa** na-abịa mgbe e mesịrị, mana ozugbo ọ dị, ọ dịghị onye na-agbagha ya. Akwụkwọ ndekọ na-adị ngwa karịa bụ nyocha ahụ, akwụkwọ ndekọ e mechara bụ natara ahụ. Safety Mode dị ka ebe nkwakọba ihe na-ajụ ịkwụ ụgwọ dabere naanị na nyocha mgbe natara e ji aka bịa akwụsịla ịbịa.

## Ebe Crosslink kwụsịrị

Crosslink ka bụ atụmatụ. FAQ Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) kwuru na ọ “ga-adị mkpa ịgafe usoro Gọọmentị ọkọlọtọ nke Zcash” tupu o nwee ike ịrụ ọrụ na mainnet.

Ihe dị taa bụ **Feature Net**: netwọk nnwale nke Shielded Labs na-agba, nke nwere mkpụrụ ego nnwale nke ya, cTAZ, ebe onye ọ bụla nwere ike ịgwọpụta, mee Mkpọchi ego dijitalụ ma gbaa finalizer. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), ewepụtara na 1 Ọktoba 2026, malitere dị ka proof-of-work nkịtị wee gbanye Crosslink n'ọkwa: Mkpọchi ego dijitalụ site na block 20,736, ndepụta mbụ nke finalizer ewere na block 34,560, na imecha BFT site na block 36,288. Mwepụta ndị sochirinụ kwalitere otu netwọk ahụ: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) na ogo PoW 55,296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Nọvemba 2026) na ogo 165,000, na [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Nọvemba 2026) na block 189,000. Versions [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Nọvemba), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Disemba), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Disemba) na [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Disemba 2026) sochiri na otu netwọk ahụ na-enweghị ogo nkwalite ọhụrụ, nke ọ bụla nwere ike ikwurịta okwu na node nke version gara aga. Version 22 na-akwalite nchekwa data node mgbe mbụ ọ malitere, ya mere mee nkwado ndabere tupu imelite. Ọ na-akwụsị na block 342,376, ihe dị ka 7 Jenụwarị 2027. Malite na [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), version ọ bụla na-akwụsị ịrụ ọrụ izu abụọ ka e wepụtachara ya, ya mere na-agba [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) mgbe niile.

Ihe ole na ole dị na ibe a agbanweela kemgbe e dere ya:

- **Ọrụ a kpọrọ notary n'ebe a ka a na-akpọ finalizer** na sọftụwia na ndetu mwepụta Shielded Labs. Ndị na-eme Mkpọchi ego dijitalụ na-enyefe finalizer mkpụrụ ego, finalizer ndị nwere ego a kpọchiri kacha ukwuu na-atụ vootu imecha block.
- **Koodu ahụ ebugala.** E wepụrụ ebe nchekwa zebra-crosslink na 12 Nọvemba 2026. Mwepụta Feature Net sitere na [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), e dekwara nhazi ahụ n'akwụkwọ [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Mkpọchi ego dijitalụ na-eji pool Ironwood.** FAQ [Crosslink](https://shieldedlabs.net/crosslink-faq/) ka na-ekwu na ndị ji ego eme Mkpọchi ego dijitalụ site na Orchard, mana Orchard abụrụla naanị maka mmefu kemgbe [Ironwood](/zcash-tech/ironwood) malitere, Shielded Labs ekwenyekwala na Mkpọchi ego dijitalụ na-eme ugbu a site na Ironwood. Ndị na-eme Mkpọchi ego dijitalụ na-ekpughe naanị nha ego ha kpọchiri, nke a tụkọrọ gaa na ike nke 10.
- **Nkewa ụgwọ ọrụ ka edoziri n'atụmatụ ugbu a,** ọ bụghị ka a ga-etinye ya nwayọọ nwayọọ ka oge na-aga: 40% maka ndị na-egwụputa, 40% maka ụgwọ ọrụ proof-of-stake (ekewara 90/10 n'etiti ndị na-eme Mkpọchi ego dijitalụ na finalizer, ya mere 36% na 4%), na 20% maka Dev Fund. Ọ dịghị mkpụrụ ego ọhụrụ a na-emepụta.
- **Ekpebibeghị oge imecha.** Ihe dịka block 10 bụ ihe atụ ezi uche dị na ya, mana Shielded Labs etinyebeghị onwe ya n'ọnụọgụ. Crosslink bụ nke e wuru dị ka usoro nchebe mbụ; imecha ngwa ngwa ka anabatara mana ọ bụ nke abụọ.
- **Ndị finalizer na-akpa àgwà ọjọọ bụ ndị ọrụ na-ahụ ha.** Nhazi ahụ na-adabere na slashing nke ndị ọrụ malitere: ndị ọrụ nwere ike ịhazi hard fork nke na-akpọ ọkụ ego niile e nyefere finalizer na-akpa àgwà ọjọọ, ya mere ndị na-eme Mkpọchi ego dijitalụ na-ekekọrịta ọrụ maka finalizer ha họọrọ. Shielded Labs edeela atụmatụ dị na sọftụwia ya iji mee ka nhazi ahụ dị mfe.

E ji Shielded Labs nyochaa isi ihe ndị a na Disemba 2026, e kpuchikwara ha n'ime [nkọwa forum nke Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) nyochara.

Iji nwalee ya, soro ntuziaka [Crosslink Feature Net](/guides/crosslink-feature-net). Iji lelee netwọk na-enweghị ịgba ihe ọ bụla, mepee taabụ Crosslink na [ZecHub Ngwá ọrụ](https://zechub.wiki/tools?tool=crosslink).

## Ihe ọ pụtara maka ndị na-egwụputa

N'okpuru atụmatụ ugbu a, ndị na-egwụputa ga-anata 40% nke ụgwọ ọrụ block ọ bụla, ebe 40% ọzọ ga-aga na ụgwọ ọrụ proof-of-stake (36% maka ndị na-eme Mkpọchi ego dijitalụ, 4% maka finalizer) na 20% maka Dev Fund. Ụgwọ ọrụ sitere na mmepụta dị adị, ya mere oke nde 21 agbanweghị. Ndị na-egwụputa na-aga n'ihu n'ịmepụta block. Onye ọ bụla, gụnyere ndị na-egwụputa, nwekwara ike ime Mkpọchi ego dijitalụ ZEC ma ọ bụ gbaa finalizer. PoW n'onwe ya anaghị apụ: ọbụna na Safety Mode, ịgwọputa na-aga n'ihu.

## Njehie a na-ahụkarị

- **Iwere ya dịka ihe na-arụ ọrụ.** Ọ bụ atụmatụ nwere netwọk nnwale, ọ bụghị iwu mainnet.
- **Iche na PoS dochiri ịgwọputa.** Ọ bụ ngwakọta. Mmepụta block PoW na-aga n'ihu n'akụkụ nkwado sitere n'ego a kpọchiri.
- **Ịgụ imecha dịka nkwenye ngwa ngwa.** Imecha na-agbakwunye nchebe megide ntụgharị azụ, ọ bụghị ọsọ. Akwụkwọ ndekọ na-adị ngwa karịa bụ nlele ngwa ngwa.
- **Ịgwakọta akwụkwọ ndekọ abụọ ahụ.** `LOG_ba` abụghị chain dị iche: ọ na-agbatị akwụkwọ ndekọ e mechara karịa naanị block *L*.

## Ibe ndị metụtara ya

- [Crosslink Feature Net](/guides/crosslink-feature-net): wụnye ngwa desktọọpụ, mee Mkpọchi ego dijitalụ na finalizer ma lelee ọnọdụ gị.
- [Zebra Full Node](/zcash-tech/zebra-full-node): onye ahịa a na-eme atụmatụ itinye Crosslink 2* n'ime ya.
- [Full Nodes](/zcash-tech/full-nodes): otu node si akwado iwu consensus taa.
- [Network Upgrades](/start-here/network-upgrades): otu mgbanwe iwu consensus si erute netwọk.
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy): nhazi ụgwọ ọrụ block nke Crosslink ga-ekesaghachi.

## Akụrụngwa

- [Crosslink: Feature Net e nyere mkpali (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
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
