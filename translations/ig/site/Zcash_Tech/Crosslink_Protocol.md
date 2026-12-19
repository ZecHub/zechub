<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Peeji"/>
</a>

# Protocol Crosslink

Crosslink bụ atụmatụ e chepụtara maka ọkwa ọzọ nke consensus Zcash: ngwakọta Proof-of-Work (PoW) na Proof-of-Stake (PoS). Ndị na-egwụputa na-aga n’ihu imepụta blocks, otu ndị validator kpọchiri ego na-agbakwụnyekwa oyi akwa nke abụọ nke na-eme ka blocks bụrụ nke ikpeazụ. Ọ bụ Shielded Labs mepụtara ya.

> **Ọnọdụ:** Crosslink bụ atụmatụ. Ọ naghị arụ ọrụ na mainnet Zcash, ọ ga-ebu ụzọ gafere usoro Gọọmentị ọkọlọtọ nke Zcash. Ọ na-arụ ọrụ taa na Shielded Labs' Feature Net, netwọk nnwale ọha.

## Nchịkọta ngwa ngwa

| | |
|---|---|
| **Ihe ọ bụ** | Atụmatụ ngwakọta PoW/PoS nke na-ejikọta PoW na protocol Byzantine Fault Tolerance (BFT) |
| **Nkwa bụ isi** | A na-ekwe nkwa ikpeazụ ma ọ bụrụhaala na PoW ma ọ bụ PoS ka dị nchebe |
| **Akwụkwọ ndekọ abụọ** | Akwụkwọ ndekọ nke e mechara ikpeazụ (`LOG_fin`) na akwụkwọ ndekọ nwere oge igbu oge dị ala (`LOG_ba`) |
| **Ụzọ nchekwa** | Safety Mode na-akwụsị ọrụ akụ na ụba ma ọ bụrụ na ikpeazụ adalata nke ukwuu |
| **Onye na-arụ ya** | Shielded Labs, ya na ndị mmekọ dịka ZODL |
| **Ebe ọ na-arụ ọrụ** | Crosslink Feature Net (netwọk nnwale) |

## Ihe mere e ji jiri atụmatụ ngwakọta

- **Ịdabere ntakịrị n’ihe igwe ịgụpụta na-eji.** Mkpọchi ego na-enye ọtụtụ ndị nwere mkpụrụ ego ohere inye aka n’ichekwa netwọk, kama ịdabere naanị n’aka ndị na-arụ ASIC pụrụ iche.
- **Nchekwa siri ike karị.** Ndị validator kpọchiri ego na-agbakwụnye nchedo megide nhazigharị chain na mwakpo 51%.
- **Iji ume dị ala karị.** Akụkụ nke nchekwa na-esi n’ịgbakọ gaa n’ego e kpọchiri.
- **Ụzọ mgbanwe nwayọ nwayọ.** Ngwakọta a bụ nzọụkwụ mbụ n’ụzọ gaa na PoS dị ọcha. Ọ na-eme ka ịgwụputa na mkpọchi ego dịrịkọọ, ma na-amachi ihe ize ndụ ka ego ndị validator kpọchiri na ntụkwasị obi na-eto. Ethereum ejirila ụzọ yiri nke a rụọ ọrụ n’ezie.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Otú o si arụ ọrụ

Crosslink na-enye Zcash echiche abụọ banyere otu chain:

- **Akwụkwọ ndekọ e mechara ikpeazụ (`LOG_fin`).** Ozugbo block banyere na ya, a gaghị eweghachi ya azụ, ma ọ bụrụhaala na protocol BFT ma ọ bụ PoW chain ka dị nchebe. Ọ na-aga n’ihu ọbụna mgbe netwọk kewara, oge igbu oge ya dịkwa ntakịrị karịa okpukpu abụọ nke blockchain Zcash dị ugbu a maka nkwenye ndị kwekọrọ.
- **Akwụkwọ ndekọ nwere oge igbu oge dị ala (`LOG_ba`).** Echiche ngwa ngwa. Ọ na-agbatị akwụkwọ ndekọ e mechara ikpeazụ ruo ihe na-erughị ma ọ bụ hà *L* blocks, nchekwa na oge igbu oge ya adịghịkwa njọ karịa nke Zcash taa. N’ime atụmatụ Crosslink 2* e mere ka ọ dị mfe, ọ bụ PoW chain.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Ndị validator a na-akpọ finalizer na-akwado blocks dabere n’ego ZEC e kpọchiri. Ndị na-akpọchi ego na-enyefe mkpụrụ ego ha n’aka finalizer, finalizer ndị nwere ego kacha ukwuu e kpọchiri na-eme votu iji mechaa blocks ikpeazụ. Akwụkwọ ochie na-akpọ ha notary. N’oge mbụ, a na-eji otu ndị edobere tupu oge eruo; n’oge ndị sochirinụ, a na-ahọpụta ha dabere n’ego e kpọchiri.

**Crosslink 2.** Atụmatụ a e mere ka ọ dị mfe na-eme ka ndị na-atụ aro BFT na ndị na-egwụputa bụrụ otu. Nke a pụtara na mgbanwe nhazi ga-adị ole na ole, ma na-eme ka o kwe omume iji oyi akwa BFT …dummy… nke na-eme ka ịnwale ma tinye ya n’ọrụ dị mfe.

### Safety Mode

Ọ bụrụ na akwụkwọ ndekọ e mechara ikpeazụ adalata n’azụ akwụkwọ ndekọ nwere oge igbu oge dị ala karịa *L* blocks, Crosslink na-abanye **Safety Mode**. Mmepụta block PoW na-aga n’ihu, ya mere nchekwa bụ isi ka dị, ma a na-akwụsị ọrụ akụ na ụba ruo mgbe ikpeazụ rutere. Nke a na-egbochi akwụkwọ ndekọ ngwa ngwa ịga n’ihu nke ukwuu karịa ihe mechara bụrụ ikpeazụ, ma na-akwado mgbake mgbe ihe pụrụ iche dịka nnukwu mwakpo mere.

## Ihe atụ

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Ụlọ ọrụ mbufe ngwugwu na-enye akwụkwọ abụọ maka otu nnyefe. **Nnyocha nsuso** na-apụta ngwa ngwa, a na-emezigharịkwa ya mgbe ụfọdụ. **Akwụkwọ nnata nnyefe e binyere aka** na-abịa ma e mesịa, ma ozugbo ọ dị, ọ dịghị onye na-arụ ụka banyere ya. Akwụkwọ ndekọ nwere oge igbu oge dị ala bụ nyocha nsuso, akwụkwọ ndekọ e mechara ikpeazụ bụkwa akwụkwọ nnata. Safety Mode bụ ebe mbufe na-ajụ ịkwụ ụgwọ dabere naanị na nyocha nsuso mgbe akwụkwọ nnata e binyere aka akwụsịla ịbịa.

## Ọnọdụ Crosslink

Crosslink ka bụ atụmatụ. FAQ Shielded Labs' [Crosslink ](https://shieldedlabs.net/crosslink-faq/) na-ekwu na ọ “ga-adị mkpa ka ọ gafee usoro Gọọmentị ọkọlọtọ nke Zcash” tupu e nwee ike ịrụ ọrụ ya na mainnet.

Ihe dị taa bụ **Feature Net**: netwọk nnwale nke Shielded Labs na-arụ, nke nwere mkpụrụ ego nnwale nke ya, cTAZ, ebe onye ọ bụla nwere ike ịgụpụta, kpọchie ego ma rụọ finalizer. E wuru ya site na [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), a na-ewepụtakwa ụdị ọhụrụ nwere nọmba kwa izu ole na ole. Ụdị 16 bụ ụdị kwụsiri ike kachasị ọhụrụ na 2 November 2026, ebe Ụdị 17 nọ n’oge tupu mwepụta na 5 November, e nwekwara atụmatụ Feature Net network upgrade.

Mwepụta ọ bụla na-amalite dị ka proof-of-work nkịtị, ma na-arụ ọrụ Crosslink n’usoro n’usoro: mkpọchi ego mbụ, mgbe ahụ otu finalizer mbụ, emesịa ikpeazụ BFT. Ogo block kpọmkwem na-agbanwe site n’otu mwepụta gaa n’ọzọ, ya mere gụọ ndetu mwepụta tupu i sonyere.

Ịrụ ọrụ Crosslink na mainnet ga-achọkwa mgbanwe consensus (ịkọwa nkesa ego e kpọchiri na imelite iwu netwọk maka consensus ngwakọta), nhazigharị usoro ụgwọ ọrụ, na ntinye ya n’usoro n’usoro. Ihe nlereanya mbụ dị na ebe nchekwa [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) na [akwụkwọ ntuziaka ya](https://shieldedlabs.github.io/zebra-crosslink/). Atụmatụ dị ugbu a dị n’akwụkwọ ntuziaka [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Iji nwalee ya, soro ntuziaka [Crosslink Feature Net](/guides/crosslink-feature-net). Iji lelee netwọk n’enweghị ịrụ ihe ọ bụla, mepee taabụ Crosslink na [ZecHub Ngwá ọrụ](https://zechub.wiki/tools?tool=crosslink).

## Ihe ọ pụtara nye ndị na-egwụputa

Ka oge na-aga, akụkụ na-arịwanye elu nke ụgwọ ọrụ block ga-agara ndị na-akpọchi ego, ya mere ndị na-egwụputa PoW ga-enweta obere ego. Atụmatụ a na-ewebata nke a nwayọ nwayọ, ka ndị na-egwụputa nwee oge ime mgbanwe, dịka ịkpọchi ego ma ọ bụ ịrụ ọrụ netwọk ndị ọzọ. PoW n’onwe ya agaghị akwụsị: ọbụna na Safety Mode, ịgwụputa na-aga n’ihu.

## Mmejọ a na-emekarị

- **Iwere ya dị ka ihe na-arụ ọrụ ugbu a.** Ọ bụ atụmatụ nwere netwọk nnwale, ọ bụghị iwu mainnet.
- **Iche na PoS ga-anọchi ịgwụputa.** Ọ bụ ngwakọta. Mmepụta block PoW na-aga n’ihu n’akụkụ nkwado nke ndị kpọchiri ego.
- **Iwere ikpeazụ dị ka nkwenye ngwa ngwa.** Ikpeazụ na-agbakwụnye nchedo megide iweghachi azụ, ọ bụghị ọsọ. Akwụkwọ ndekọ nwere oge igbu oge dị ala bụ echiche ngwa ngwa.
- **Ịgwakọta akwụkwọ ndekọ abụọ ahụ.** `LOG_ba` abụghị chain dị iche: ọ na-agbatị akwụkwọ ndekọ e mechara ikpeazụ ruo ihe na-erughị ma ọ bụ hà *L* blocks.

## Peeji ndị metụtara ya

- [Crosslink Feature Net](/guides/crosslink-feature-net): tinye ngwa kọmputa desktọpụ, kpọchie ego n’aka finalizer ma lelee ọnọdụ gị.
- [Zebra Full Node](/zcash-tech/zebra-full-node): onye ahịa nke Crosslink 2* bụ nke a na-eme atụmatụ itinye n’ime ya.
- [Full Nodes](/zcash-tech/full-nodes): otú nodes si enyocha iwu consensus taa.
- [Network Upgrades](/start-here/network-upgrades): otú mgbanwe iwu consensus si erute netwọk.
- [Zcash Iwu Ego](/start-here/zcash-monetary-policy): usoro ụgwọ ọrụ block nke Crosslink ga-ekesa ọzọ.

## Ihe ndị ọzọ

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
