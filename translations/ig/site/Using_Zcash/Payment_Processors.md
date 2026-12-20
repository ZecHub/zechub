<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ndị nhazi

Ụzọ asatọ e si anabata ZEC dịka onye ahịa, e jiri ha tụnyere n’akụkụ ibe ha. A nyochara nke ọ bụla site na weebụsaịtị na API nke onye na-enye ya na **29 July 2026**. Nkwado maka mkpụrụ ego nzuzo na-agbanwekarị, ya mere biko kwenye na weebụsaịtị onye na-enye ọrụ tupu i tinye ya n’ọrụ.

## Nke ị ga-ahọrọ

Maka Nzuzo na njikwa kachasị, jiri **BTCPay Server**, **CipherPay** nke ị na-akwado n’onwe gị, ma ọ bụ **Zcash Payment Service** ma ọ bụrụ na ị nwere ike itinye obere koodu na weebụsaịtị gị. Ha atọ bụ nke e chebere echebe, bụ open source, ha anaghị ejide ego ọ bụla maka gị.

Maka ịnata ịkwụ ụgwọ n’ụlọ ahịa kama n’ịntanetị, jiri **Flexa**.

Maka gateway a na-akwado n’ebe ọzọ ebe ịnakwere ịkwụ ụgwọ Oha (transparent) dị mma, jiri **NOWPayments**. **Plisio** akwụsịla ịkwụ ụgwọ (lee ọkwa nwere ụbọchị n’akụkụ ya dị n’okpuru), ya mere ahọrọla ya ugbu a.

Otu ihe dị mkpa ị ga-echeta: onye nhazi na-akwado naanị ịkwụ ụgwọ Oha na-ebipụta ego ole a kwụrụ na adreesị akpa ego ọ bụla n’elu blockchain. Ọzọkwa, mgbe ị na-eji onye nhazi na-abụghị Onye nlekota nke a na-akwado n’ebe ọzọ, ị na-enye ya viewing key (igodo nlele), ya mere ụlọ ọrụ ahụ nwere ike ịhụ ịkwụ ụgwọ gị n’agbanyeghị na ọ gaghị emeli ya. Ịkwado ya n’onwe gị bụ naanị ụzọ isi gbochie nke ahụ.

**Ịdọ aka ná ntị gbasara ọrụ ZGo, 29 July 2026.** Backend ZGo dị na api.zgo.cash weghachiri HTTP 503 n’ebe endpoint ọ bụla mgbe a na-enyocha ibe a. A naghị ahapụ ọrụ a, onye na-elekọta ya nọkwa na-arụsi ọrụ ike n’obodo a n’ọnwa a, mana biko kwenye na ọrụ ahụ na-arụ ọrụ tupu ị dabere na ya.

## Tụnyere nhọrọ ndị ahụ

[[

### Otu esi agụ kaadị ndị a

- **Onye na-ejide ego (Custody)** na-egosi ma onye nhazi ò jide ZEC gị. Onye na-abụghị Onye nlekota pụtara na ego ahụ na-aga na e-akpa ego ị na-achịkwa.
- **ZEC e chebere echebe (Shielded)** na-egosi ma a ga-akwụ gị n’ime pool e chebere echebe. Ọ bụrụ na ọ bụ Oha naanị, ego ole na adreesị akpa ego ndị ahụ na-apụta n’ihu ọha n’elu blockchain.
- **Ịkwado n’onwe gị (Self-host)** na-egosi ma ị nwere ike iji sọftụwia ahụ n’onwe gị, na-enweghị ụlọ ọrụ nọ n’etiti.
- **Ugwo onye ahịa (Merchant fee)** anaghị agụnye Zcash ugwo netwọk, nke mmadụ na-akwụ n’ọnọdụ ọ bụla.

Ọ bụrụ na onye na-enye ọrụ ebipụtaghị ihe ọmụma ụfọdụ, a na-ede …ekwughị ya… ma ọ bụ …edeghị ya n’akwụkwọ… kama ịkọ nkọ. Nke ahụ apụtaghị otu ihe na …mba….

## [CipherPay](https://www.cipherpay.app)

*Nabata Zcash n’ime nkeji ole na ole, Onye nlekota abụghị ya, enweghị data onye zụrụ ihe, enweghị onye nọ n’etiti.*

Ị na-enye CipherPay viewing key nke naanị ikiri, ya mere ịkwụ ụgwọ na-aga ozugbo na e-akpa ego nke gị, ọ naghị ejidekwa ego. Ọ na-eji adreesị akpa ego ọhụrụ maka invoice ọ bụla.

Orchard naanị. Enweghị nkwado Sapling ma ọ bụ nke Oha, n’agbanyeghị na README ebe nchekwa koodu ahụ kwuru maka Sapling.

Ọ na-efu 1% maka ịkwụ ụgwọ ọ bụla, ọ naghị efu ihe ọ bụla ma ọ bụrụ na ị na-arụ ya n’onwe gị. Ihe niile bụ open source, dị ka faịlụ ọnụọgụ Rust nwere SQLite ma ọ bụ onyonyo Docker. Enweghị KYC, ndị na-azụ ihe achọghịkwa akaụntụ.

Njikọ ya gụnyere Shopify, WooCommerce, REST API, checkout a na-akwado n’ebe ọzọ, njikọ ịkwụ ụgwọ, na QR maka ịkwụ ụgwọ ihu na ihu.

E nwere ihe abụọ ị ga-atụle. E wepụtara ya na February 2026, e bipụtabeghịkwa nyocha nchekwa ya. N’ụdị a na-akwado n’ebe ọzọ, onye na-arụ ya na-ejide viewing key gị, ya mere ọ nwere ike ịhụ ịkwụ ụgwọ gị. Ịkwado ya n’onwe gị na-ewepụ nsogbu ahụ. Ịkwụ ụgwọ e chebere echebe bụkwa nke ikpeazụ, ya mere maka iweghachi ego, onye zụrụ ihe ga-enye gị adreesị akpa ego.

**Nyochara ikpeazụ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server bụ onye nhazi ịkwụ ụgwọ cryptocurrency nke bụ open source, nke ị na-akwado n’onwe gị.*

Nke a bụ nhọrọ kachasị mma n’ihe gbasara onye na-ejide ego. Backend e-akpa ego ya na-enye naanị ikike ikiri, ọ naghị ejide mkpụrụ mmalite ma ọ bụ igodo nzuzo, ya mere ọbụna ma e mebie sava ahụ, ọ gaghị emeli ego gị.

Nke e chebere echebe naanị, na-ekpuchi Sapling, Orchard na Unified Addresses. Enweghị nhọrọ Oha ọzọ, ya mere emela atụmatụ dabere na ya.

Iji tinye ya, ịchọrọ fork btcpay-zcash Docker dị na ngalaba feat/zec, yana viewing key e wepụrụ na e-akpa ego dịka Zkool ma ọ bụ Zingo. Site na ntọala mbụ, ọ na-ejikọ na lightwalletd dị n’ebe ọzọ; ma ọ bụ ị nwere ike ịrụ Zebra na lightwalletd n’onwe gị.

Otu mmachi ị kwesịrị ịma: ngwa mgbakwunye ahụ na-eji otu e-akpa ego Zcash maka ụlọ ahịa niile dị n’otu ihe atụ sava, ya mere agbala ya na sava ọtụtụ mmadụ na-ekekọrịta. A na-arụ ọrụ ugbu a iji tinye e-akpa ego dị iche iche maka ụlọ ahịa ọ bụla.

Sọftụwia ahụ n’onwe ya enweghị ugwo. Ị na-akwụ Zcash ugwo netwọk na ego ole ọ bụla ị na-akwụ maka nnabata.

**Nyochara ikpeazụ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Onye nhazi Zcash payment efu, nke ị na-akwado n’onwe gị maka ndị ahịa n’ịntanetị, a na-arụ ya dịka akpa Docker ma ọ bụ tinye ya n’ime ngwa dịka crate Rust.*

Onye nhazi efu, open source (MIT) nke Andrew Arnott wuru, onye na-ejilarị ya maka ịkwụ ụgwọ n’ezie n’ime ngwa nke ya.

Ọ na-ejide naanị igodo nlele na-abata (UIVK). Ọ nwere ike ịhụ ịkwụ ụgwọ mgbe ha rutere, mana ọ gaghị emeli ha, ya mere ọbụna ma e mebie sava ahụ, ọ gaghị enwe ike ibuga ego gị. Igodo ahụ na-anọ na sava nke gị, ya mere ụlọ ọrụ ọ bụla agaghị ahụ ịkwụ ụgwọ gị.

Checkout ọ bụla na-enweta adreesị unified ọhụrụ nwere ndị nnata Sapling na Orchard, na-enweghị nke Oha. Ịkwụ ụgwọ na-aga ozugbo na e-akpa ego nke gị.

Enweghị ugwo, akaụntụ ma ọ bụ mita ojiji. Ị na-akwụ Zcash ugwo netwọk na ụgwọ nnabata gị.

Ị nwere ike ịkwado ya naanị n’onwe gị: otu akpa Docker, ma ọ bụ crate Rust dị n’ime ngwa ị na-arụbu. Ọ na-agụ chain site na sava lightwalletd ị họọrọ, ya mere ịchọghị full node.

Ịtọlite ya chọrọ koodu, ọ bụghị ngwa mgbakwunye. Weebụsaịtị gị na-arịọ ọrụ ahụ maka adreesị ịkwụ ụgwọ na koodu QR n’oge checkout, ọrụ ahụ agwa weebụsaịtị gị mgbe ego rutere site na webhooks nwere mbinye aka. E nwere npm client maka backend JavaScript na TypeScript, yana ụlọ ahịa ngosi open-source [](https://github.com/nerdcash/zcash-payment-demo-store) ị ga-eṅomi. Enweghị ngwa mgbakwunye Shopify ma ọ bụ WooCommerce, ya mere ị ga-achịkwa koodu weebụsaịtị gị, ma ọ bụ nwee onye mmepụta na-achịkwa ya.

Ihe ị ga-atụle. Ọ ka dị ọhụrụ: ebe nchekwa koodu ahụ malitere na June 2026, npm client ahụ dị na ụdị 0.1, e nwebeghị mwepụta e tinyere mkpado, e bipụtabeghịkwa nyocha nchekwa ya. API ya enweghị ụzọ nbanye nke ya, ya mere debe ya na netwọk nzuzo ma emeghela ya n’ịntanetị. Dịkwa ka ịkwụ ụgwọ ọ bụla e chebere echebe, maka iweghachi ego, onye zụrụ ihe ga-enye gị adreesị akpa ego.

**Nyochara ikpeazụ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo bụ ikpo okwu ịkwụ ụgwọ eletrọnik nke na-aga ozugbo site n’aka onye ahịa gị ruo n’aka gị, na-enweghị ndị ọzọ etinyere n’etiti.*

Nke a bụ ebe ịnata ego ị na-arụ n’ime ihe nchọgharị, ya mere laptọọpụ, mbadamba ma ọ bụ ekwentị nwere ike ịghọ ebe ịkwụ ụgwọ. E nwekwara ngwa mgbakwunye WooCommerce na REST API. Vergara Technologies wuru ya, Zcash Community Grants kwadokwara ya ego, gụnyere mgbanwe site na zcashd gaa na Zebra.

Ego na-esi n’aka onye ahịa gaa ozugbo na e-akpa ego gị, na-enweghị onye ọ bụla n’etiti.

Nke e chebere echebe, na-ekpuchi Sapling na Orchard site na Unified Addresses, ọ na-agbasokwa ZIP 321. Enweghị isi mmalite dị ugbu a na-ekwu na ọ na-akwado adreesị Oha, ya mere ibe a anaghịzi ekwu na ọ na-akwado ha.

Ị gaghị enwe ike ịkwado ya n’onwe gị n’ezie. ZGo na-arụ akụrụngwa Zcash maka gị, ọ naghị ebipụtakwa ntụziaka maka itinye ya n’ọrụ. Isi mmalite koodu ahụ dị n’ihu ọha na sava Git nke onye na-elekọta ya, ọ bụ ezie na ụdị GitLab ndị mmadụ na-ahụkarị bụ mirror ochie nke 2022.

Ọ bụghịkwa n’efu. ZGo na-ere oge ọrụ a kwụrụ ụgwọ tupu oge eruo, ọ na-achọkwa oge ọrụ Pro maka WooCommerce, mana ibe ọnụahịa adịghị eru ugbu a, ya mere edeghị ọnụ ọgụgụ ebe a.

**Nyochara ikpeazụ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa bụ netwọk ịkwụ ụgwọ nke na-enye ndị ahịa ohere iji akụ dijitalụ, gụnyere Zcash, kwụọ ụgwọ n’ụlọ ahịa site na e-akpa ego nke ha na-achịkwa.*

Flexa abụghị gateway checkout, ya mere ọ bụghị Mgbawe maka ndị ọzọ dị ebe a. Onye ahịa ahụ mepee e-akpa ego na-akwado Flexa dịka Zodl, gosi koodu a ga-eji otu ugboro, ụlọ ahịa ahụ enyocha ya. Enweghị invoice ZEC ma ọ bụ ngwa mgbakwunye e-commerce.

Onye ahịa ahụ na-edobe mkpụrụ ego nke ya ruo mgbe ọ kwụrụ ụgwọ. Gị dịka onye ahịa agaghị anata ZEC. Flexa na-akwụ gị n’ego ị họọrọ, ya mere ha na-ahụ maka akụkụ crypto ahụ.

Ọkwa nke Flexa bipụtara n’onwe ya na-ekwu na njikọ Zcash bụ ịkwụ ụgwọ site na ZEC e chebere echebe. E bipụtabeghị ụdị adreesị Flexa na-akwụnye ego na ya.

Ugwo ya bụ 1% maka ịkwụ ụgwọ ọ bụla, mgbanwe ego na njide ego esokwa na ya n’efu.

Ọ na-arụ ọrụ na United States, kemgbe July 2026 kwa, na mba na mpaghara SEPA 37. Ekwughị ma enwere ike iji ZEC kwụọ ụgwọ na Europe.

**Nyochara ikpeazụ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments bụ gateway ịkwụ ụgwọ crypto nke na-enye ndị ahịa ohere ịnakwere Zcash payments na onyinye n’ụzọ dị mfe.*

Enweghị nkwado maka nke e chebere echebe. Akwụkwọ ntụziaka ha gwara gị ka ị tinye adreesị Oha maka Zcash, ZEC bụkwa naanị mkpụrụ ego ha kpọrọ aha n’ụzọ ahụ. Ịkwụ ụgwọ niile ị nwetara na-apụta n’ihu ọha n’elu blockchain.

Onye nlekota abụghị ya site na ntọala mbụ. FAQ ha na-ekwu na ha anaghị echekwa ego, ha anaghịkwa ejide igodo nzuzo. E nwere nhọrọ itinye ego n’aka ha, ya mere lelee ntọala akaụntụ gị ma ọ bụrụ na ịchọrọ ijide n’aka.

Ugwo bụ 0.5% maka ịkwụ ụgwọ ozugbo, ma ọ bụ 1% maka ịkwụ ụgwọ ọtụtụ mkpụrụ ego, ọnụego a kapịrị ọnụ, ma ọ bụ nke onye ji ego kwụọ ugwo, tinyere ugwo netwọk.

Ọ dị n’ụwa niile ma e wezụga ebe iwu machibidoro ya. Ị chọghị KYC iji malite ịnakwere crypto; naanị ịchọrọ ya iji wepụ ego fiat.

**Nyochara ikpeazụ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio bụ gateway ịkwụ ụgwọ cryptocurrency nke depụtara nkwado maka Zcash. Akwụsịla nhazi ịkwụ ụgwọ ugbu a; lee ọkwa nwere ụbọchị dị n’elu.*

> **Akwụsịla ịkwụ ụgwọ — enyochara 12 November 2026.** Plisio's [ibe mbu](https://plisio.net/) na-ekwu na akwụsịla ịkwụ ụgwọ ndị na-abata na ndị na-apụ nwa oge ka a na-arụ ọrụ iweghachi ya. Biko jụọ onye na-enye ọrụ tupu izipu ego. Ibe Zcash akọwapụtara nke ọma ugbu a na-alaghachi 404; nke a egosighị na e wepụrụ ZEC n’ọrụ. E nyochara nkọwa ugwo, onye na-ejide ego na nkwado ụdị adreesị dị n’okpuru ikpeazụ na 29 July 2026, e nwebeghịkwa nyochaa ha ọzọ.

Were ya dịka Onye nlekota. Ozi mgbasa ozi Plisio na-akpọ ya onye na-abụghị Onye nlekota, mana ibe enyemaka nke ha na-akọwa ego a na-edebe n’elu ikpo okwu, nchekwa oyi na usoro iwepụ ego. Enweghị ike ikwenye na nkwupụta ha bụ eziokwu.

Plisio anaghị ekwu ụdị adreesị Zcash ọ na-eji, ya mere were ya na ọ bụ Oha ruo mgbe mmadụ gosipụtara ihe ọzọ.

E-akpa ego ahụ bụ n’efu, gateway na API na-efu 0.5%, White Label na-efu 1.5%. White Label bụ ụdị ọrụ ha na-akwado n’aha ọzọ, ọ bụghị ịkwado ya n’onwe gị.

Ị chọghị KYC iji nata ịkwụ ụgwọ, e bipụtabeghịkwa ndepụta mba ndị amachibidoro.

**Nyochara ikpeazụ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay bụ ikpo okwu ịkwụ ụgwọ cryptocurrency nke na-akwado Zcash payments.*

Binance na-ajụ ZEC e si n’adreesị e chebere echebe zipu. Ịjụ ahụ bụ ihe mere e ji mepụta adreesị TEX.

Ọ bụ Onye nlekota kpamkpam. Ịkwụ ụgwọ na-esi n’otu e-akpa ego Binance Pay gaa na nke ọzọ na off-chain, ị chọkwara akaụntụ Binance enyochara.

Ịbufe ego site n’otu e-akpa ego gaa na nke ọzọ bụ n’efu, ịkwụ ndị ahịa ụgwọ na-efu 0.8%, nke a na-amachi na 5 USD, ndị ahịa Mini Program na-akwụkwa 1%.

Lelee ma ọ dị n’ebe ị nọ tupu ị dabere na ya. Anaghị enye Binance Pay na ụfọdụ mba na ngalaba ọrụ, e wepụla ZEC n’ọrụ maka ndị ọrụ nọ na France, Spain, Italy na Poland kemgbe 2023, ọrụ dị na EEA enweekwala nkwụsị n’okpuru MiCA.

**Nyochara ikpeazụ:** 2026-07-29

## Anaghịzi anabata ZEC

E tinyere ha abụọ ebe a na mbụ. E nyochara ndepụta mkpụrụ ego dị ugbu a nke onye na-enye ọrụ ọ bụla na 29 July 2026, achọtaghịkwa Zcash na ndepụta ha abụọ.

**CoinPayments** edepụtaghị ZEC na ndepụta mkpụrụ ego v2 ya, ndepụta ochie ya, ma ọ bụ API mkpụrụ ego dị ugbu a, ibe Zcash ya na-atụgharịkwa ugbu a gaa n’ibe mbu.

**CoinGate** edepụtaghị ZEC n’ibe mkpụrụ ego ọ na-akwado ma ọ bụ na API ọha ya. Ekwupụtaghị na e wepụrụ ya, ya mere amaghị ihe kpatara ya na ụbọchị e wepụrụ ya.

Ọ bụrụ na nke ọ bụla amaliteghachi Zcash, tinyeghachi ya na ụbọchị ọhụrụ e nyochara.

## Ime ka ibe a bụrụ nke ziri ezi mgbe niile

Nkwado maka mkpụrụ ego nzuzo na-agbanwe, ya mere izi ezi nke ibe a dabere n’oge e nyochara ya ikpeazụ. Mgbe ị na-enyocha ya:

1. Lelee ndepụta mkpụrụ ego ma ọ bụ API nke onye na-enye ọrụ n’onwe ya. Ndepụta ndị ọzọ ogealaala maka ndị nhazi abụọ e wepụrụ n’elu.
2. Lelee ụdị adreesị Zcash ndị a na-akwado. …Ọ na-akwado Zcash… na-apụtakarị na ọ na-akwado naanị adreesị Oha.
3. Melite ụbọchị e nyochara na tebụl na ngalaba onye na-enye ọrụ ahụ.
