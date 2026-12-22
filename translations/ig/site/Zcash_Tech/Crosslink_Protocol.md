<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Crosslink Protocol

Crosslink bụ atụmatụ e mere maka ọkwa na-esote nke Zcash consensus: ngwakọta Proof-of-Work (PoW) na Proof-of-Stake (PoS). Ndị na-egwụputa na-aga n’ihu imepụta block, otu ndị validator tinyere ego na-agbakwụnyekwa ọkwa nke abụọ nke na-eme ka block bụrụ nke ikpeazụ. Shielded Labs na-emepụta ya.

> **Ọnọdụ:** Crosslink bụ atụmatụ. Ọ naghị arụ ọrụ na Zcash mainnet, ọ ga-agafekwa usoro Gọọmentị ọkọlọtọ nke Zcash tupu arụ ọrụ ya. Ọ na-arụ ọrụ taa na Shielded Labs' Feature Net, netwọk nnwale ọha.

## Nchịkọta ngwa ngwa

| | |
|---|---|
| **Ihe ọ bụ** | Nhazi PoW/PoS ngwakọ nke jikọtara PoW na usoro Byzantine Fault Tolerance (BFT) |
| **Nkwa bụ isi** | A na-ekwe nkwa ikpeazụ ma PoW ma ọ bụ PoS ka na-echekwa |
| **Akwụkwọ ndekọ abụọ** | Akwụkwọ ndekọ e mechiri (`LOG_fin`) na akwụkwọ ndekọ nwere igbu oge dị ala (`LOG_ba`) |
| **Nchedo ọdịda** | Safety Mode na-akwụsị ọrụ akụ na ụba ma ikpeazụ adaala azụ nke ukwuu |
| **Onye na-arụ ya** | Shielded Labs, ya na ndị mmekọ dịka ZODL |
| **Ebe ọ na-arụ ọrụ** | Crosslink Feature Net (netwọk nnwale) |

## Ihe mere e ji họrọ nhazi ngwakọ

- **Ịdabere ntakịrị n’ihe eji egwupụta ego.** Mkpọchi ego dijitalụ na-enye ọtụtụ ndị ji mkpụrụ ego ohere inye aka ichekwa netwọk, kama ịbụ naanị ndị na-arụ ASIC pụrụ iche.
- **Nchekwa siri ike karị.** Ndị validator tinyere ego na-enye nchebe megide nhazigharị chain na mwakpo 51%.
- **Iji ume dị ala karị.** Akụkụ nke nchekwa na-esi na mgbakọ gaa n’ego etinyere.
- **Ụzọ mgbanwe nwayọọ nwayọọ.** Ngwakọta a bụ nzọụkwụ mbụ gaa na PoS dị ọcha. Ọ na-enye ohere ka ịgụpụta na itinye ego dijitalụ dịrịkọọ, ma na-amachi ihe ize ndụ ka ego ndị validator na ntụkwasị obi na-etolite. Ethereum ejirila ụzọ yiri nke a rụọ ọrụ n’ezie.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Otú o si arụ ọrụ

Crosslink na-enye Zcash ụzọ abụọ e si ele otu chain anya:

- **Akwụkwọ ndekọ e mechiri (`LOG_fin`).** Ozugbo block batara na ya, a gaghị eweghachi ya azụ, ma usoro BFT ma ọ bụ chain PoW ka na-echekwa. Ọ na-aga n’ihu ọbụna mgbe netwọk kewara, oge igbu oge ya dịkwa ntakịrị karịa okpukpu abụọ nke blockchain Zcash dị ugbu a maka nkwenye ndị kwekọrọ.
- **Akwụkwọ ndekọ nwere igbu oge dị ala (`LOG_ba`).** Nke a bụ echiche ngwa ngwa. Ọ na-agbatị akwụkwọ ndekọ e mechiri site na block na-erughị ma ọ bụ hà *L*, nchekwa na oge igbu oge ya adịghịkwa njọ karịa nke Zcash taa. N’ime nhazi Crosslink 2* dị mfe, ọ bụ chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Ndị validator a na-akpọ finalizer na-akwado block dabere na ZEC etinyere. Ndị tinyere ego na-enyefe mkpụrụ ego ha n’aka finalizer, ndị finalizer nwere ego kacha ukwuu etinyere na-eme votu iji mechie block. Akwụkwọ ochie na-akpọ ha notary. Ọkwa mmalite na-eji otu ahọpụtara tupu oge eruo, ma ọkwa ndị na-esote na-ahọpụta ha site n’ego etinyere.

**Crosslink 2.** Nhazi a dị mfe na-eme ka ndị na-atụ aro BFT na ndị na-egwụputa bụrụ otu. Nke a pụtara obere mgbanwe n’usoro, ma na-enye ohere maka ọkwa BFT “dummy”, nke na-eme ka imepụta ụdị nnwale na ibunye ya dị mfe.

### Safety Mode

Ọ bụrụ na akwụkwọ ndekọ e mechiri adaala n’azụ akwụkwọ ndekọ nwere igbu oge dị ala karịa block *L*, Crosslink na-abanye na **Safety Mode**. Ịmepụta block PoW na-aga n’ihu, ya mere nchekwa bụ isi ka dị, mana ọrụ akụ na ụba na-akwụsị ruo mgbe ikpeazụ bịara. Nke a na-egbochi akwụkwọ ndekọ ngwa ngwa ịga n’ihu nke ukwuu karịa ihe mechiri, ma na-akwado mgbake site n’ihe pụrụ iche dịka nnukwu mwakpo.

## Ihe atụ

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ụlọ ọrụ nnyefe ngwugwu na-enye akwụkwọ abụọ maka otu nnyefe. **Nyocha nsochi** na-apụta ngwa ngwa, a na-edozikwa ya mgbe ụfọdụ. **Akwụkwọ nnata nnyefe e binyere aka** na-abịa mgbe e mesịrị, ma ozugbo ọ dị, ọ dịghị onye na-arụ ụka banyere ya. Akwụkwọ ndekọ nwere igbu oge dị ala bụ nyocha nsochi, akwụkwọ ndekọ e mechiri bụkwa akwụkwọ nnata. Safety Mode bụ mgbe ebe nchekwa ngwugwu jụrụ ịkwụ ụgwọ dabere naanị na nyocha nsochi ka akwụkwọ nnata e binyere aka kwụsịrị ịbịa.

## Ọnọdụ Crosslink

Crosslink ka bụ atụmatụ. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) kwuru na ọ “ga-achọ ịgafe usoro Gọọmentị ọkọlọtọ Zcash” tupu e nwee ike ịrụ ya na mainnet.

Ihe dị taa bụ **Feature Net**: netwọk nnwale nke Shielded Labs na-arụ, nke nwere mkpụrụ ego nnwale nke ya, cTAZ, ebe onye ọ bụla nwere ike ịgụpụta, itinye ego ma rụọ finalizer. E wuru ya site na [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), a na-ewepụtakwa ụdị ọhụrụ nwere nọmba kwa izu ole na ole. Ụdị 16 bụ ụdị kwụsiri ike kacha ọhụrụ na 2 Nọvemba 2026, ebe Ụdị 17 nọ n’ule tupu mwepụta na 5 Nọvemba, ma akwadoro Feature Net network upgrade.

Ụdị mwepụta ọ bụla na-amalite dị ka proof-of-work dị mfe, wee gbanye Crosslink n’usoro: ibu ụzọ tinye ego, mesịa họpụta ndị finalizer mbụ, ma n’ikpeazụ tinye BFT finality. Ogo block ndị ahụ kpọmkwem na-agbanwe site n’otu mwepụta gaa n’ọzọ, ya mere gụọ ndetu mwepụta tupu i sonyere.

Ịrụ Crosslink na mainnet ga-achọkwa mgbanwe consensus (ịkọwa nkesa ego etinyere na imelite iwu netwọk maka consensus ngwakọ), nhazigharị ụgwọ ọrụ, na mwepụta nke nta nke nta. Prototype mbụ dị na ebe nchekwa [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) na [akwụkwọ ntuziaka ya](https://shieldedlabs.github.io/zebra-crosslink/). Nhazi dị ugbu a dị n’ime akwụkwọ ntuziaka [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Iji nwalee ya, soro ntuziaka [Crosslink Feature Net](/guides/crosslink-feature-net). Iji lelee netwọk n’enweghị ịrụ ihe ọ bụla, mepee taabụ Crosslink na Ngwá ọrụ [ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Ihe ọ pụtara nye ndị na-egwụputa

Ka oge na-aga, akụkụ na-abawanye nke ụgwọ ọrụ block ga-aga n’aka ndị tinyere ego, ya mere ndị na-egwụputa PoW ga-enweta obere ego. Nhazi a na-ewebata mgbanwe ahụ nwayọọ nwayọọ, ka ndị na-egwụputa nwee oge ime mgbanwe, dịka itinye ego ma ọ bụ ịrụ ọrụ ndị ọzọ na netwọk. PoW agaghị akwụsị: ọbụna n’oge Safety Mode, ịgụpụta na-aga n’ihu.

## Mmejọ ndị a na-emekarị

- **Iche na ọ na-arụ ọrụ ugbu a.** Ọ bụ atụmatụ nwere netwọk nnwale, ọ bụghị iwu mainnet.
- **Iche na PoS ga-anọchi ịgụpụta.** Ọ bụ ngwakọta. Ịmepụta block PoW na-aga n’ihu n’akụkụ nkwado nke ndị tinyere ego.
- **Iche na finality pụtara nkwenye ngwa ngwa.** Finality na-agbakwụnye nchebe megide iweghachi azụ, ọ bụghị ọsọ. Akwụkwọ ndekọ nwere igbu oge dị ala bụ echiche ngwa ngwa.
- **Ịgwakọta akwụkwọ ndekọ abụọ ahụ.** `LOG_ba` abụghị chain dị iche: ọ na-agbatị akwụkwọ ndekọ e mechiri site na block na-erughị ma ọ bụ hà *L*.

## Ibe ndị metụtara ya

- [Crosslink Feature Net](/guides/crosslink-feature-net): wụnye ngwa kọmputa, tinye ego n’aka finalizer ma lelee ọnọdụ gị.
- [Zebra Full Node](/zcash-tech/zebra-full-node): onye ahịa Crosslink 2* ka akwadoro ka etinye n’ime ya.
- [Full Nodes](/zcash-tech/full-nodes): otú nodes si enyocha iwu consensus taa.
- [Network Upgrades](/start-here/network-upgrades): otú mgbanwe iwu consensus si erute netwọk.
- [Zcash Iwu Ego](/start-here/zcash-monetary-policy): usoro ụgwọ ọrụ block Crosslink ga-ekesa ọzọ.

## Ihe enyemaka

- [Crosslink: Incentivized Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink na Shielded Labs](https://shieldedlabs.net/crosslink/) na mwepụta [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Akwụkwọ ntuziaka Crosslink](https://shieldedlabs.github.io/crosslink_book/)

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
