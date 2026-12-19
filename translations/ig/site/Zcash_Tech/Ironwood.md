<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood malitere ịrụ ọrụ na Zcash mainnet na block 3,428,143 na Julaị 28, 2026 UTC, ma na-arụ ọrụ kemgbe.

> **Nkwalite ugbu a.** Ngwá ọrụ (tools) mbugharị e-akpa ego ka na-agbanwe, ya mere soro nduzi nke e-akpa ego gị.

Ironwood bụ Zcash [network upgrade](../start-here/network-upgrades), nke aha ya zuru oke bụ NU6.3, nke na-ewebata pool nke e chebere echebe ọhụrụ nke otu aha ahụ. [pool nke e chebere echebe](../using-zcash/shielded-pools) bụ ọtụtụ ego nke ọnụọgụ na ndị nwe ha na-ezo site na [zero-knowledge cryptography](../zcash-tech/zk-snarks). Ironwood dị iji gbochie ma nyochaa soundness bug achọtara na pool nke e chebere echebe Orchard dị ugbu a, na inye obodo ụzọ siri ike karị iji lelee na mkpokọ ego niile nke ZEC ziri ezi. Edebere iwu consensus ya na [ZIP 258](https://zips.z.cash/zip-0258).

## Nchịkọta ngwa ngwa

| | |
|---|---|
| **Etinyere n'ọrụ** | Mainnet block 3,428,143, Julaị 28, 2026 (UTC) |
| **Aha ya zuru oke** | NU6.3, edepụtara na [ZIP 258](https://zips.z.cash/zip-0258) |
| **Pool ọhụrụ** | Ironwood, nke nwere otu usoro nnata ahụ dị ka Orchard, ya mere Adreesị akpa ego (addresses) dị ugbu a nwere ike iziga ego n'ime ya |
| **Orchard** | Naanị imefu: uru nwere ike isi na ya pụọ, ọ dịghị uru ọhụrụ nwere ike ịbanye |
| **Note** | Note Ironwood na-eji usoro quantum-recoverable ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Ihe kpatara ya** | Soundness bug na circuit Orchard, achọtara na ngwụcha Mee 2026 (CVE-2026-54496) ma dozie ya na NU6.2 |
| **Nrigbu** | Ọ dịghị ihe akaebe na e jiri ya mee ihe, na ọ dịghị mgbanwe na mkpokọ ego niile |
| **Ịkwagharị uru** | Nwayọ nwayọ. Ọnụọgụ nke na-esi Orchard gafee gaa Ironwood bụ nke ọha |

## Ihe mere o ji dị mkpa

Site na ego Oha (transparent) dị ka Bitcoin, onye ọ bụla nwere ike lelee na e nweghị mkpụrụ ego e chepụtara site n'ịgụ akwụkwọ ndekọ ọha. Ego nke e chebere echebe na-ezochi ọnụọgụ, ya mere ị pụghị ile anya nanị otú ahụ. Kama nke ahụ, cryptography n'onwe ya ga-ekwe nkwa na ọ dịghị onye nwere ike ịmepụta ego na nzuzo. Ironwood dị mkpa n'ihi na achọtara bug na nkwa ahụ maka pool Orchard. Nkwalite ahụ na-emechi oghere ahụ ma nye onye ọ bụla ụzọ iji kwenye na mkpokọ ego niile nke ZEC ka ziri ezi.

Ị bụ ọhụrụ na Zcash? Malite na [Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash) na [Pool ndị e chebere echebe](../using-zcash/shielded-pools), mgbe ahụ laghachi ebe a.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Ihe mere e ji chọọ Ironwood

Na ngwụcha Mee 2026, onye nchọpụta nchekwa nọọrọ onwe ya bụ Taylor Hornby, n'oge nyocha protocol maka [Shielded Labs](../zcash-organizations/shielded-labs), kpughere n'ụzọ ziri ezi soundness bug dị na pool nke e chebere echebe Orchard. Orchard bụ pool nke e chebere echebe kachasị ọhụrụ nke Zcash n'oge ahụ, mperi ahụ dịkwa n'akụkụ elliptic-curve nke zero-knowledge circuit ya, nke na-eji usoro proving [Halo](../zcash-tech/halo) 2.

1. Soundness bug pụtara na mgbakọ na mwepụ nke na-egosi na Azụmahia (transaction) ziri ezi adịghị ekwe nkwa ya kpamkpam.
2. N'echiche, onye mwakpo nwere ike iji mperi ahụ chepụta uru na-ezighị ezi n'ime pool Orchard ma mefuo ego nke na-abụghị nke ya n'ezie, na-ahapụghị akara ọ bụla node nkịtị ga-achọpụta.
3. Turnstile nke Zcash ka na-akwụsị oke uru nke nwere ike isi na Orchard pụọ, ya mere enweghị ike ịbawanye mkpokọ ego niile, mana cryptography nke pool ahụ n'onwe ya adịkwaghị ekwe nkwa na mkpụrụ ego ọ bụla zoro ezo n'ime ya bụ nke ezigbo.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Ọnụọgụ ndị dị n'elu bụ naanị nkọwa dị mfe. Ezigbo mperi ahụ dị n'otu akụkụ kpọmkwem nke mgbakọ na mwepụ nke circuit, ọ bụghị ọnụọgụ mkpụrụ ego na-abanye na nke na-apụta n'ezie. Isi ihe ị ga-ewepụta bụ naanị na soundness bug nwere ike ime ka e mepụta uru n'ime pool na-enweghị nchọpụta.

Nke dị mkpa, ọ dịghị ihe akaebe na e jiri bug ahụ mee ihe, ọ dịghị ihe akaebe na ọ metụtara ego ndị ọrụ, na ọ dịghị ihe akaebe na mkpokọ ego niile nke ZEC gbanwere. Achọtara ya site na nyocha nchekwa ma dozie ya tupu nsogbu ọ bụla amaara.

## Mmeghachi omume

Obodo Zcash wepụtara ndozi n'usoro n'usoro kama n'otu oge.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Na Juun 2, 2026, otu soft fork mberede gbanyụrụ Azụmahia Orchard nwa oge ka a na-akwadebe ndozi zuru oke.
2. Na Juun 3, hard fork NU6.2 doziri circuit Orchard n'onwe ya, na-emechi adịghị ike soundness dị n'okpuru.
3. Nkwalite NU6.3, Ironwood, na-ewebata pool nke e chebere echebe ọhụrụ na ebe nlele ọha ka uru nwee ike isi na pool ochie Orchard pụọ n'okpuru nyocha zuru oke.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Ihe pool Ironwood na-eme

NU6.2 chekwaara circuit Orchard maka Azụmahia ọhụrụ niile, mana uru e mepụtara n'okpuru iwu ochie ka dị na pool Orchard. Ironwood na-enye uru ahụ ebe ọ na-aga dị ọcha na ụzọ iji nyochaa ya ka ọ na-akwagharị.

Pool Ironwood bụ pool uru nke e chebere echebe nke NU6.3 mepụtara na block 3,428,143. E wuru ya n'elu circuit e doziri ma na-eji usoro note quantum-recoverable (ụzọ ndakọrịta n'ihu: ọ bụrụ na [kọmputa quantum](../zcash-tech/post-quantum-security) emebie cryptography elliptic-curve nke taa, ọ ga-eme ka network lelee na note e weghachiri dabara na nke ezigbo kama nke e chepụtara. Ọ naghị eme ka imefu ego bụrụ post-quantum secure, na akọwabeghị usoro mweghachi ahụ n'onwe ya), akọwara ya na [ZIP 2005](https://zips.z.cash/zip-2005).

1. Mgbe etinyere ya n'ọrụ, pool ochie Orchard ghọrọ naanị imefu, ya mere ọ dịghị uru ọhụrụ nwere ike ịbanye n'ime ya.
2. Uru nke e chebere echebe ọhụrụ na-asọba na Ironwood kama.
3. N'ime Ironwood, Azụmahia nke e chebere echebe ZEC na-edebe Nzuzo (privacy) nke na-ezochi onye zitere, onye natara, na ọnụọgụ. Ịkwagharị ZEC site na Orchard banye na Ironwood na-egosi ọnụọgụ e bugharịrị.

## Turnstile ahụ

Isi echiche dị na Ironwood bụ turnstile, ebe nlele ndekọ ego nke mkpụrụ ego ọ bụla ga-agafe mgbe ọ na-esi na pool ochie Orchard banye na Ironwood.

> Turnstile na-eme maka ego zoro ezo ihe ọnụ ụzọ iko na-eme maka ebe nchekwa ego ụlọ akụ. Ị ka enweghị ike ịhụ n'ime, mana ị nwere ike ịgụ kpọmkwem ihe na-abanye na ihe na-apụta.

1. A na-agụ ego na-apụ na Orchard n'ebe nkwenye ọha tupu ha abanye na Ironwood.
2. Nke a na-eme ka onye ọ bụla nyochaa ego ZEC ole na-akwaga, na-eme ka ntụkwasị obi sie ike na ezigbo ego na-ekesa.
3. Ọ bụrụ na e mepụtara ZEC adịgboroja ọ bụla site na bug mbụ ahụ, ọ bụ na ndekọ mbugharị a ka ọ ga-apụta.

Turnstile abụghị ihe ọhụrụ na Zcash. Network ejirila ha mee ihe tupu mgbe ahụ, n'ókè dị n'etiti pool Sprout, Sapling, na Orchard, ka uru na-akwagharị n'etiti pool nwee ike inyocha, na ka pool ọ bụla ghara ịhapụ karịa ihe banyere n'ime ya n'ụzọ ziri ezi.

Iwu consensus na-achọkwa na nguzozi uru nke Orchard enweghị ike ịdị njọ, nke ahụ bụ ihe na-egbochi uru ọhụrụ ịbanye n'ime ya.

## Ihe ndị ọrụ kwesịrị ime

E-akpa ego na sọftụwia node na-ahụ maka ọtụtụ nke a na-akpaghị aka, mana mgbanwe bara uru dị mfe: ka oge na-aga, bugharịa ego nke e chebere echebe site na pool ochie Orchard gafee turnstile banye na pool Ironwood. Mbugharị ọ bụla na-egosi ọnụọgụ ya na blockchain. Ụfọdụ e-akpa ego, dị ka Cake Wallet, na-ekewa nguzozi ahụ n'ọnụọgụ okirikiri ma kesaa mbugharị ndị ahụ n'oge, ka o siere ike ijikọ ha. Soro nduzi nke onye na-enye e-akpa ego gị, ma debe sọftụwia gị na nsụgharị a na-akwado.

## Nkọwa okwu

| Okwu | Nkọwa dị mfe |
|---|---|
| Pool nke e chebere echebe | Ọtụtụ ego nke ọnụọgụ na ndị nwe ha na-ezo site na zero-knowledge cryptography |
| Soundness bug | Mperi nke na-eme ka Azụmahia na-ezighị ezi gafee nyocha proof dị ka à ga-asị na ọ ziri ezi |
| Turnstile | Ebe nlele ọha nke na-agụ uru na-akwagharị n'etiti pool ka ego wee nwee ike inyocha mgbe niile |
| Naanị imefu | Pool ị nwere ike imefu ego na ya, mana ị nweghị ike itinye uru ọhụrụ na ya |
| Network upgrade (NU) | Mgbanwe a haziri nke ọma na iwu consensus nke Zcash, nke etinyere n'ọrụ na block height akọwapụtara |
| Note nke quantum nwere ike iweghachite | Ụdị note nke na-eme ka network mechaa lelee note e weghachiri na nke ezigbo ma ọ bụrụ na kọmputa quantum mebie cryptography nke taa. Akọwabeghị usoro mweghachi ahụ |

## Ajụjụ ndị a na-ajụkarị

<FaqItem q="Ọ metụtara ZEC m?">

Mba. Ọ dịghị ihe akaebe na e jiri bug ahụ mee ihe, ọ dịghị mmetụta na ego ndị ọrụ, na ọ dịghị mgbanwe na mkpokọ ego niile.

</FaqItem>

<FaqItem q="Ọ dị ihe ọ bụla m kwesịrị ime?">

Debe e-akpa ego gị na sọftụwia node gị na nsụgharị a na-akwado. Iji ego Orchard emefu ihe na-ebugharị ha banye na Ironwood, na ọnụọgụ na-agafe bụ nke ọha. Ụfọdụ e-akpa ego na-enye mbugharị nke na-eziga ọnụọgụ ọkọlọtọ n'oge, ya mere ọ na-esiwanye ike ijikọ nguzozi gị. Soro nduzi nke onye na-enye e-akpa ego gị.

</FaqItem>

<FaqItem q="M nwere ike ịhapụ ZEC m na Orchard?">

Ego dị na Orchard ka bụ nke gị ma nwee ike isi na ya pụọ site n'imefu, mana ọ dịghị uru ọhụrụ nwere ike ịbanye na ya. Ebe ndị e lere anya maka ibe a enyeghị oge ngwụcha maka mbugharị, ya mere lelee nduzi e-akpa ego gị.

</FaqItem>

<FaqItem q="Zcash ka na-enye nzuzo?">

Ee. Kwụọ ụhwọ (payments) n'ime Ironwood na-ezochi onye zitere, onye natara, na ọnụọgụ, dị ka Kwụọ ụhwọ Orchard mere. Ọnụọgụ na-akwagharị n'etiti pool, dị ka site na Orchard gaa Ironwood, bụ nke ọha. Nkwalite a bụ gbasara izi ezi nke mkpokọ ego.

</FaqItem>

<FaqItem q="Ọ dị mgbe e jiri bug ahụ mee ihe?">

Ọ dịghị ihe akaebe na e mere ya. Achọtara ya site na nyocha nchekwa, kpughere ya n'ụzọ ziri ezi, ma dozie ya tupu nsogbu ọ bụla amaara.

</FaqItem>

<FaqItem q="Gịnị ga-eme pool ochie Orchard?">

Ọ na-aghọ naanị imefu. Ọ dịghị uru ọhụrụ nwere ike ịbanye na ya, na uru dị ugbu a na-akwaga na Ironwood site na turnstile, ebe a na-enyocha mbugharị ahụ n'ihu ọha.

</FaqItem>

## Lelee nghọta gị

**Ọ bụrụ na e zochiri ZEC dị n'ime pool ndị e chebere echebe, olee otú onye ọ bụla ga-esi kwenye na bug Orchard ewebaghị mkpokọ ego niile na nzuzo?**

Site na turnstile. A na-agụ mkpụrụ ego ọ bụla na-apụ na pool ochie Orchard n'ebe nlele ọha ka ọ na-abanye na Ironwood. Ọ bụrụ na uru karịrị ihe banyere n'ụzọ ziri ezi chọọ ịpụ, ndekọ ego ahụ agaghị adaba, ya mere adịgboroja ọ bụla bug ahụ nwere ike ịmepụta ga-apụta n'ọnụ ụzọ ahụ.

## Akụrụngwa

- [ZIP 258: Mwepụta nke Network Upgrade NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Mwepụta nke Mgbochi Adịghị Ike Nwa Oge nke Orchard na Network Upgrade NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Mweghachi Quantum nke Ironwood](https://zips.z.cash/zip-2005)
- [Ironwood akwụkwọ ntuziaka](https://zcash.github.io/ironwood/)
- [ZIP 229: Nhazi Azụmahia nke Ụdị 6](https://zips.z.cash/zip-0229)
- [Ironwood: Pool Ọhụrụ nke e chebere echebe maka Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Hụkwa

- [Zcash Network Upgrades](../start-here/network-upgrades)
- [Pool ndị e chebere echebe](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Nchekwa Post Quantum](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Gịnị bụ ZEC na Zcash](../start-here/what-is-zec-and-zcash)

---

Usoro: [ndepụta Network Upgrades](../start-here/network-upgrades) · Nke gara aga: [NU6.2](../zcash-tech/nu6-2) · Nke na-esote: [NU7](../zcash-tech/nu7)
