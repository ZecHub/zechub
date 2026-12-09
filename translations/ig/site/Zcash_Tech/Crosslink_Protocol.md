<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie ibe"/>
</a>

# Crosslink Usoro

Crosslink bụ atụmatụ imewe maka ọkwa na-esote nke consensus Zcash: ngwakọta nke Proof-of-Work (PoW) na Proof-of-Stake (PoS). Ndị na-egwụputa na-aga n'ihu na-emepụta blocks, otu ndị validator kpọchiri ego dijitalụ na-agbakwụnye oyi akwa nke abụọ nke na-eme ka blocks bụrụ nke ikpeazụ. Ọ bụ Shielded Labs na-emepụta ya.

> **Ọnọdụ:** Crosslink bụ atụmatụ. Ọ naghị arụ ọrụ na mainnet Zcash ma, ọ ga-agakwa n'ụzọ usoro Gọọmentị Zcash si arụ ọrụ tupu e mee ya. Ọ na-arụ ọrụ taa na Shielded Labs' Feature Net, netwọk nnwale ọha.

## Na nchịkọta

| | |
|---|---|
| **Ihe ọ bụ** | Imepụta ngwakọta PoW/PoS nke jikọtara PoW na protocol Byzantine Fault Tolerance (BFT) |
| **Nkwa bụ isi** | A na-ekwe nkwa na blocks ga-abụ nke ikpeazụ ma PoW ma ọ bụ PoS ka na-echekwa nke ọma |
| **Akwụkwọ ndekọ abụọ** | Akwụkwọ ndekọ emechara ikpeazụ (`LOG_fin`) na akwụkwọ ndekọ nwere obere oge nchere (`LOG_ba`) |
| **Nchedo ọdịda** | Safety Mode na-akwụsị ọrụ akụ na ụba ma ọ bụrụ na igbu ikpeazụ adalata nke ukwuu |
| **Onye na-arụpụta ya** | Shielded Labs, ya na ndị mmekọ dịka ZODL |
| **Ebe ọ na-arụ ọrụ** | Crosslink Feature Net (netwọk nnwale) |

## Ihe kpatara imewe ngwakọta

- **Ịdabere ntakịrị n'igwé ịgụpụta ego.** Mkpọchi ego dijitalụ na-eme ka ọtụtụ ndị ji mkpụrụ ego nwee ike inye aka n'ichekwa netwọk, kama ịbụ naanị ndị na-arụ ọrụ ASIC pụrụ iche.
- **Nchekwa siri ike karị.** Ndị validator kpọchiri ego na-agbakwụnye nchedo megide mgbanwe nhazi chain na mwakpo 51%.
- **Iji ume dị nta.** Akụkụ ụfọdụ nke nchekwa na-esi n'ịgbakọ agbakọ gaa n'ego e kpọchiri.
- **Ụzọ mgbanwe nke nta nke nta.** Ngwakọta bụ nzọụkwụ mbụ gaa na PoS naanị. Ọ na-eme ka ịgwụputa na mkpọchi ego dijitalụ na-arụkọ ọrụ, ma na-egbochi ihe ize ndụ ka ego ndị validator kpọchiri na ntụkwasị obi na-abawanye. Ethereum ejirila ụzọ yiri nke a rụọ ọrụ n'ezie.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Otu o si arụ ọrụ

Crosslink na-enye Zcash echiche abụọ banyere otu chain ahụ:

- **Akwụkwọ ndekọ emechara ikpeazụ (`LOG_fin`).** Ozugbo block batara na ya, a gaghị atụgharị ya azụ, ma ọ bụrụhaala na protocol BFT ma ọ bụ PoW chain ka na-echekwa nke ọma. Ọ na-aga n'ihu na-arụ ọrụ ọbụna mgbe netwọk kewara, na oge nchere ya dị ntakịrị karịa okpukpu abụọ nke blockchain Zcash dị ugbu a maka nkwenye yiri ibe ha.
- **Akwụkwọ ndekọ nwere obere oge nchere (`LOG_ba`).** Echiche ngwa ngwa. Ọ na-agbatị akwụkwọ ndekọ emechara ikpeazụ site na blocks na-erughị ma ọ bụ hà *L*, nchekwa na oge nchere ya adịghịkwa njọ karịa nke Zcash taa. N'ime imewe Crosslink 2* dị mfe, ọ bụ PoW chain.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Ndị finalizer.** Ndị validator a na-akpọ finalizer na-akwado blocks, dabere na ZEC e kpọchiri. Ndị na-etinye ego na-enyefe mkpụrụ ego ha n'aka finalizer, ndị finalizer nwere ego kacha ukwuu e kpọchiri na-ahọpụta ime ka blocks bụrụ nke ikpeazụ. A na-akpọ ha notary n'akwụkwọ ochie. N'ọkwa mbụ, a na-eji otu ndị a họpụtara tupu oge eruo; n'ọkwa ndị sochirinụ, a na-ahọpụta ha site n'ego e kpọchiri.

**Crosslink 2.** Imewe a dị mfe na-eme ka ndị na-atụpụta BFT na ndị na-egwụputa bụrụ otu. Nke a pụtara na mgbanwe n'usoro ihe owuwu ga-adị ole na ole, ọ na-emekwa ka o kwe omume iji oyi akwa BFT …dummy… nke na-eme ka ọ dị mfe ịnwale ma tinye ya n'ọrụ.

### Ọnọdụ Nchekwa

Ọ bụrụ na akwụkwọ ndekọ emechara ikpeazụ ada azụ n'azụ akwụkwọ ndekọ nwere obere oge nchere karịa blocks *L*, Crosslink na-abanye na **Ọnọdụ Nchekwa**. Mmepụta blocks PoW na-aga n'ihu, ya mere nchekwa bụ isi ka dị, mana ọrụ akụ na ụba na-akwụsị ruo mgbe igbu ikpeazụ rutere. Nke a na-echebe pụọ n'ọnọdụ ebe akwụkwọ ndekọ ngwa ngwa ga-agba ọsọ n'ihu ihe emechara ikpeazụ, ọ na-enyekwa aka n'ịgbake mgbe ihe pụrụ iche dị ka nnukwu mwakpo mere.

## Ihe atụ

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ụlọ ọrụ na-ebuga ngwugwu na-enye akwụkwọ abụọ maka otu nnyefe. **Nyocha nsochi** na-apụta ngwa ngwa, mgbe ụfọdụkwa a na-agbazi ya. **Akwụkwọ nnata nnyefe e debanyere aha** na-abịa ma e mesịa, ma ozugbo ọ bịara, ọ dịghị onye na-arụrịta ụka banyere ya. Akwụkwọ ndekọ nwere obere oge nchere bụ nyocha nsochi, ebe akwụkwọ ndekọ emechara ikpeazụ bụ akwụkwọ nnata. N'Ọnọdụ Nchekwa, ụlọ ọrụ ahụ na-ajụ ịkwụ ụgwọ dabere naanị na nyocha nsochi mgbe akwụkwọ nnata ndị e debanyere aha kwụsịrị ịbịa.

## Ọnọdụ Crosslink dị ugbu a

Crosslink ka bụ atụmatụ. Shielded Labs' [Crosslink ajụjụ a na-ajụkarị](https://shieldedlabs.net/crosslink-faq/) [FAQ] na-ekwu na ọ "ga-adị mkpa ka ọ gabiga usoro Gọọmentị ọkọlọtọ nke Zcash" tupu enwee ike ịmalite ya na netwọkụ bụ isi [mainnet].

Ihe dị taa bụ **Feature Net**: netwọk nnwale nke Shielded Labs na-arụ, nke nwere mkpụrụ ego nnwale nke ya, cTAZ, ebe onye ọ bụla nwere ike ịgwụputa, kpọchie ego ma rụọ ọrụ dịka finalizer. E wuru ya site na [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), a na-ewepụtakwa ụdị ọhụrụ nwere nọmba kwa izu ole na ole. Ụdị 16 bụ ụdị kwụsiri ike kachasị ọhụrụ na 2 Nọvemba 2026, ebe Ụdị 17 ka bụ nke a na-anwale tupu ewepụta ya na 5 Nọvemba, e mekwara ndokwa maka Feature Net network upgrade.

Ụdị ọ bụla na-amalite dị ka proof-of-work nkịtị, mesịa na-arụ ọrụ Crosslink n'ọkwa dị iche iche: mkpọchi ego dijitalụ na-amalite, sochiri roster mbụ nke finalizer, mesịa BFT emechaa ikpeazụ. Ogologo blocks kpọmkwem na-agbanwe site n'otu ụdị gaa n'ọzọ, ya mere gụọ ihe e dere banyere ụdị ọhụrụ tupu isonye.

Ịrụ ọrụ Crosslink na mainnet ga-achọkwa mgbanwe consensus (ịkọwa nkesa ego a kpọchiri na imelite iwu netwọk maka consensus ngwakọta), imegharị usoro ụgwọ ọrụ, na itinye ya n'ọrụ n'ọkwa dị iche iche. Prototype mbụ dị na ebe nchekwa [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) na [akwụkwọ ntuziaka ya](https://shieldedlabs.github.io/zebra-crosslink/). Imewe dị ugbu a dị n'akwụkwọ ntuziaka [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Iji nwalee ya, soro ntuziaka [Crosslink Feature Net](/guides/crosslink-feature-net). Iji lelee netwọk n'emeghị ihe ọ bụla, mepee taabụ Crosslink na [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Ihe ọ pụtara nye ndị na-egwụputa

Ka oge na-aga, akụkụ ka ukwuu nke ụgwọ ọrụ block ga-aga n'aka ndị kpọchiri ego, ya mere ndị na-egwụputa PoW ga-enweta obere ego. A na-ewebata imewe a nke nta nke nta, ka ndị na-egwụputa nwee oge ime mgbanwe, dịka ịkpọchi ego ma ọ bụ ịrụ ọrụ ndị ọzọ na netwọk. PoW agaghị akwụsị: ọbụna n'Ọnọdụ Nchekwa, ịgwụputa na-aga n'ihu.

## Mmejọ ndị a na-emekarị

- **Iche na ọ na-arụ ọrụ ugbu a.** Ọ bụ atụmatụ nwere netwọk nnwale, ọ bụghị iwu mainnet.
- **Iche na PoS na-anọchi ịgwụputa.** Ọ bụ ngwakọta. Mmepụta blocks PoW na-aga n'ihu n'akụkụ nkwenye ndị nwere ego e kpọchiri.
- **Iche na igbu ikpeazụ pụtara nkwenye ngwa ngwa.** Imecha ikpeazụ na-agbakwụnye nchedo megide ịtụgharị azụ, ọ bụghị ọsọ. Akwụkwọ ndekọ nwere obere oge nchere bụ echiche ngwa ngwa.
- **Ịgwakọta akwụkwọ ndekọ abụọ ahụ.** `LOG_ba` abụghị chain dị iche: ọ na-agbatị akwụkwọ ndekọ emechara ikpeazụ site na blocks na-erughị ma ọ bụ hà *L*.

## Ibe ndị metụtara ya

- [Crosslink Feature Net](/guides/crosslink-feature-net): tinye ngwa kọmputa, kpọchie ego n'aka finalizer ma lelee ọnọdụ gị.
- [Zebra Full Node](/zcash-tech/zebra-full-node): a na-ezube itinye onye ahịa Crosslink 2* n'ime ya.
- [Full Nodes](/zcash-tech/full-nodes): otu nodes si enyocha iwu consensus taa.
- [Network Upgrades](/start-here/network-upgrades): otu mgbanwe iwu consensus si erute netwọk.
- [Zcash Iwu Ego](/start-here/zcash-monetary-policy): usoro ụgwọ ọrụ block Crosslink ga-ekesa ọzọ.

## Akụrụngwa

- [Crosslink: Feature Net nwere mkpali (Zcash Nzukọ Obodo)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink na Shielded Labs](https://shieldedlabs.net/crosslink/) nakwa mwepụta [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
