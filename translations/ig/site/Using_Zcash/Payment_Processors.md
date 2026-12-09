<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ndị nhazi

Ụzọ asatọ e si anabata ZEC dị ka onye ahịa, atụnyere ha n’akụkụ ibe ha. A nyochara nke ọ bụla site n’iji webụsaịtị na API nke onye na-enye ọrụ ahụ tụnyere ya na **29 Julaị 2026**. Nkwado maka mkpụrụ ego Nzuzo (privacy) na-agbanwekarị, ya mere, biko kwenye ya na webụsaịtị onye na-enye ọrụ ahụ tupu unu ejikọta ya.

## Nke ị ga-ahọrọ

Maka Nzuzo (privacy) na njikwa kachasị elu, jiri **BTCPay Server**, **CipherPay** nke unu na-akwado n’onwe unu, ma ọ bụ **Zcash Payment Service** ma ọ bụrụ na unu nwere ike itinye obere koodu na webụsaịtị unu. Ha atọ bụ nke e chebere echebe (shielded), ha bụ open source, ha anaghị ejide ego unu.

Maka ịnakwere ịkwụ ụgwọ n’ụlọ ahịa kama n’ịntanetị, jiri **Flexa**.

Maka ọnụ ụzọ ịkwụ ụgwọ a na-akwado n’ebe ọzọ nke ịkwụ ụgwọ Oha (transparent) dị mma, jiri **NOWPayments**. **Plisio** akwụsịla ịkwụ ụgwọ (lee ọkwa nwere ụbọchị dị n’akụkụ nkọwa ya n’okpuru), ya mere, ahọrọla ya ugbu a.

Otu ihe dị mkpa ịkwughachi: onye nhazi na-akwado naanị ịkwụ ụgwọ Oha na-ebipụta ego ole e kwụrụ na Adreesị akpa ego niile n’elu blockchain (usoro ndekọ dijitalụ e kesara n’ọtụtụ kọmputa). Ọzọkwa, n’ebe onye nhazi ọ bụla a na-akwado n’ebe ọzọ nke na-abụghị onye nlekọta ego nọ, unu na-enyefe ya viewing key, ya mere ụlọ ọrụ ahụ nwere ike ịhụ ịkwụ ụgwọ unu n’agbanyeghị na ọ nweghị ike imefu ya. Ịkwado ya n’onwe unu bụ naanị ụzọ isi gbochie nke a.

**Ọkwa ịdọ aka ná ntị gbasara ọrụ ZGo, 29 Julaị 2026.** Backend ZGo dị na api.zgo.cash weghachiri HTTP 503 na endpoint niile mgbe a na-enyocha ibe a. Ahapụbeghị ọrụ a, onye na-elekọta ya nọkwa na-arụsi ọrụ ike n’obodo a n’ọnwa a, mana biko kwenye na ọrụ ahụ na-arụ ọrụ tupu unu adabere na ya.

## Tụnyere nhọrọ ndị ahụ

[[

### Otu esi agụ kaadị ndị a

- **Onye na-ejide ego** na-egosi ma onye nhazi ahụ na-ejide ZEC unu. Ọ bụrụ na ọ bụghị onye nlekọta ego, ọ pụtara na ego ahụ na-aga na e-akpa ego (wallet) unu na-achịkwa.
- **ZEC e chebere echebe** na-egosi ma a ga-akwụ unu n’ime pool, ebe a na-ezobe ego ole e kwụrụ na Adreesị akpa ego. Ọ bụrụ na ọ bụ naanị Oha, ego ole e kwụrụ na adreesị ndị ahụ na-apụta n’ihu ọha n’elu blockchain.
- **Ịkwado n’onwe unu** na-egosi ma unu nwere ike iji ngwanrọ ahụ n’onwe unu, na-enweghị ụlọ ọrụ nọ n’etiti.
- **Ugwo onye ahịa** anaghị agụnye Zcash ugwo netwọkụ, nke mmadụ ga-akwụ n’ọnọdụ ọ bụla.

Ebe onye na-enye ọrụ anaghị ebipụta ụfọdụ ozi, nkọwa ahụ na-ekwu …amabeghị… ma ọ bụ …edeghị ya… kama ịkọ nkọ. Nke ahụ apụtaghị otu ihe na …mba….

## [CipherPay](https://www.cipherpay.app)

*Anabata Zcash n’ime nkeji ole na ole, Ọ bụghị onye nlekọta ego, Enweghị data onye zụrụ ihe, Enweghị onye nọ n’etiti.*

Unu na-enye CipherPay viewing key nke na-enye naanị ohere ilele, ya mere ịkwụ ụgwọ na-aga ozugbo na e-akpa ego unu, ọ dịghịkwa mgbe ọ na-ejide ego. Ọ na-eji Adreesị ọhụrụ maka invoice ọ bụla.

Naanị Orchard. Enweghị Sapling ma ọ bụ nkwado Oha, n’agbanyeghị na README nke ebe nchekwa ahụ kwuru maka Sapling.

Ọ na-efu 1% maka ịkwụ ụgwọ ọ bụla, ọ naghịkwa efu ihe ọ bụla ma ọ bụrụ na unu na-arụ ya n’onwe unu. Ihe niile bụ open source, dị ka faịlụ Rust binary nwere SQLite ma ọ bụ ihe oyiyi Docker. Enweghị KYC, ndị zụrụ ihe adịghịkwa mkpa inwe akaụntụ.

Njikọ ndị a gụnyere Shopify, WooCommerce, REST API, checkout a na-akwado n’ebe ọzọ, njikọ ịkwụ ụgwọ, na QR nke a na-eji ihu na ihu.

E nwere ihe abụọ unu kwesịrị ịtụle. E bidoro ya na Febụwarị 2026, e bipụtabeghịkwa nyocha nchekwa ya. Ọzọkwa, n’ụdị a na-akwado n’ebe ọzọ, onye na-arụ ya na-ejide viewing key unu, ya mere ọ nwere ike ịhụ ịkwụ ụgwọ unu. Ịkwado ya n’onwe unu na-ewepụ nsogbu ahụ. Ịkwụ ụgwọ e chebere echebe bụkwa nke a na-apụghị ịkagbu, ya mere ka e nwee nkwụghachi ego, onye zụrụ ihe ga-enye unu Adreesị.

**Nyochara ikpeazụ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server bụ onye nhazi ịkwụ ụgwọ cryptocurrency nke bụ open source, unu na-akwado ya n’onwe unu.*

Ọ bụ nhọrọ kacha sie ike n’ihe gbasara onye na-ejide ego. Backend e-akpa ego ya na-enye naanị ohere ilele, ọ naghịejide seed ma ọ bụ igodo nzuzo, ya mere ọbụna ma e mebie sava, a gaghị enwe ike imefu ego unu.

Naanị nke e chebere echebe, na-akwado Sapling, Orchard na Unified Addresses. Enweghị nhọrọ ọzọ nke Oha, ya mere unu emela atụmatụ dabere na ya.

Iji wụnye ya, unu chọrọ fork btcpay-zcash Docker dị na ngalaba feat/zec, tinyere viewing key e si na e-akpa ego dịka Zkool ma ọ bụ Zingo bupu. Na mbụ, ọ na-ejikọ na lightwalletd dịpụrụ adịpụ, ma ọ bụ unu nwere ike ịrụ Zebra na lightwalletd n’onwe unu.

E nwere otu oke unu kwesịrị ịma: ngwa mgbakwunye ahụ na-eji otu e-akpa ego Zcash maka ụlọ ahịa niile dị n’otu nrụnye, ya mere unu ejila ya n’otu sava ọtụtụ ndị na-ekerịta. A na-arụ ọrụ ugbu a iji mee ka ụlọ ahịa nke ọ bụla nwee e-akpa ego nke ya.

Ngwanrọ ahụ n’onwe ya enweghị ugwo. Unu na-akwụ Zcash ugwo netwọkụ na ego ọ bụla unu na-akwụ maka nnabata ya.

**Nyochara ikpeazụ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Onye nhazi Zcash payment efu, nke unu na-akwado n’onwe unu maka ndị ahịa n’ịntanetị; a na-arụ ya dịka akpa Docker ma ọ bụ tinye ya n’ime ngwa dịka crate Rust.*

Onye nhazi efu, open source (MIT) nke Andrew Arnott wuru; ọ na-ejikwa ya maka ịkwụ ụgwọ n’ezie n’ime ngwa nke ya.

Ọ na-ejide naanị igodo nlele nke na-abata (UIVK). Ọ nwere ike ịhụ ịkwụ ụgwọ ka ha na-abata, mana ọ pụghị imefu ha, ya mere ọbụna ma e mebie sava, ọ gaghị enwe ike ịkwaga ego unu. Igodo ahụ na-anọ n’ime sava unu, ya mere ụlọ ọrụ ọ bụla agaghị ahụkwa ịkwụ ụgwọ unu.

Checkout ọ bụla na-enweta unified address ọhụrụ nke nwere ndị nnata Sapling na Orchard, na-enweghị nke Oha. Ịkwụ ụgwọ na-aga ozugbo na e-akpa ego unu.

Enweghị ugwo, akaụntụ ma ọ bụ ihe nlele ojiji. Unu na-akwụ Zcash ugwo netwọkụ na ego nnabata ya.

Ọ bụ naanị nke a na-akwado n’onwe unu: otu akpa Docker, ma ọ bụ crate Rust dị n’ime ngwa unu na-arụbu. Ọ na-agụ chain site na sava lightwalletd unu họọrọ, ya mere unu achọghị full node.

Ịtọlite ya chọrọ koodu, ọ bụghị ngwa mgbakwunye. Mgbe a na-akwụ ụgwọ, webụsaịtị unu na-arịọ ọrụ ahụ maka Adreesị ịkwụ ụgwọ na koodu QR, ọrụ ahụ agwa webụsaịtị unu mgbe ego ahụ bịarutere site na webhooks e ji akara aka dijitalụ bịanye. E nwere onye ahịa npm maka backend JavaScript na TypeScript, na [ụlọ ahịa ngosi](https://github.com/nerdcash/zcash-payment-demo-store) open source unu nwere ike isi na ya detuo. Enweghị ngwa mgbakwunye Shopify ma ọ bụ WooCommerce, ya mere unu ga-achịkwa koodu webụsaịtị unu, ma ọ bụ nwee onye mmepụta na-achịkwa ya.

Ihe ndị unu kwesịrị ịtụle. Ọ dị ọhụrụ: ebe nchekwa ahụ malitere na Juun 2026, onye ahịa npm dị na ụdị 0.1, e nwebeghị mwepụta ndị e tinyere akara ụdị, e bipụtabeghịkwa nyocha nchekwa. API ya enweghị nbanye nke ya, ya mere debe ya n’ime netwọkụ nzuzo, emeghekwala ya n’Ịntanet. Dịkwa ka ịkwụ ụgwọ ọ bụla e chebere echebe, ka e nwee nkwụghachi ego, onye zụrụ ihe ga-enye unu Adreesị.

**Nyochara ikpeazụ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo bụ ikpo okwu ịkwụ ụgwọ eletrọnik nke na-eziga ego ozugbo site n’aka onye ahịa gị n’aka gị, n’enweghị ndị ọzọ so na ya.*

Ọ bụ ebe a na-anata ego unu na-arụ n’ime ihe nchọgharị, nke na-eme ka laptọọpụ, tablet ma ọ bụ ekwentị ghọọ ebe a na-anata ịkwụ ụgwọ. E nwekwara ngwa mgbakwunye WooCommerce na REST API. Vergara Technologies wuru ya, Zcash Community Grants kwadokwara ya n’ego, tinyere mgbanwe si na zcashd gaa na Zebra.

Ego na-esi n’aka onye ahịa gaa ozugbo na e-akpa ego unu, n’enweghị onye nọ n’etiti.

Nke e chebere echebe, na-akwado Sapling na Orchard site na Unified Addresses, ma na-agbaso ZIP 321. Enweghị isi mmalite dị ugbu a na-ekwu na ọ na-arụ ọrụ na adreesị Oha, ya mere ibe a anaghịzi ekwu na ọ na-arụ ọrụ ahụ.

Unu enweghị ike ịkwado ya n’ezie n’onwe unu. ZGo na-arụ akụrụngwa Zcash unu, ha ebipụtabeghịkwa ntuziaka maka ibunye ya. Isi mmalite koodu ya dị n’ihu ọha na sava Git nke onye na-elekọta ya, n’agbanyeghị na oyiri GitLab ndị mmadụ na-ahụkarị bụ oyiri ochie nke afọ 2022.

Ọ bụghịkwa n’efu. ZGo na-ere oge ọrụ a kwụrụ ụgwọ tupu oge eruo ma chọọ nnọkọ Pro maka WooCommerce, mana ibe ọnụahịa ahụ anaghị arụ ọrụ ugbu a, ya mere e depụtaghị ọnụahịa ebe a.

**Nyochara ikpeazụ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa bụ netwọkụ ịkwụ ụgwọ nke na-eme ka ndị ahịa jiri akụ dijitalụ, gụnyere Zcash, kwụọ ụgwọ n’ụlọ ahịa site na e-akpa ego ha na-achịkwa n’onwe ha.*

Flexa abụghị ọnụ ụzọ checkout, ya mere ọ bụghị Mgbawe (swap) maka ndị ọzọ dị ebe a. Onye ahịa na-emepe e-akpa ego nwere Flexa dịka Zodl, gosi koodu a na-eji otu ugboro, ụlọ ahịa ewee nyochaa ya. Enweghị invoice ZEC ma ọ bụ ngwa mgbakwunye e-commerce.

Onye ahịa na-ejide mkpụrụ ego nke ya ruo mgbe ọ ga-akwụ ụgwọ. Unu dịka ndị ahịa anaghị anata ZEC ma ọlị. Flexa na-akwụ unu n’ego unu họọrọ, ya mere ha na-ahụ maka akụkụ cryptocurrency ahụ.

Ọkwa nke Flexa n’onwe ya na-akọwa njikọ Zcash dị ka ịkwụ ụgwọ site na iji ZEC e chebere echebe. E bipụtabeghị ebe ọ bụla ụdị adreesị Flexa na-anata ego na ya.

Ugwo ya bụ 1% maka ịkwụ ụgwọ ọ bụla, ma mgbanwe ego na njide ego gụnyere n’enweghị ụgwọ ọzọ.

Ọ na-arụ ọrụ na United States, sitekwa na Julaị 2026, na mba na ókèala SEPA 37. Ekwughị ma a pụrụ iji ZEC karịsịa kwụọ ụgwọ na Europe.

**Nyochara ikpeazụ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments bụ ọnụ ụzọ ịkwụ ụgwọ cryptocurrency nke na-eme ka ndị ahịa nwee ike ịnakwere Zcash payments na onyinye n’ụzọ dị mfe.*

Enweghị nkwado maka nke e chebere echebe. Akwụkwọ ntuziaka ha gwara unu ka unu tọọ adreesị Oha maka Zcash, ZEC bụkwa naanị mkpụrụ ego ha kọwara n’ụzọ ahụ. Ịkwụ ụgwọ ọ bụla unu nwetara na-apụta n’ihu ọha n’elu blockchain.

Na mbụ, ọ bụghị onye nlekọta ego. FAQ ha na-ekwu na ha anaghị echekwa ego ma ọ bụ jide igodo nzuzo. Enwere ego a pụrụ ịhọrọ ka e debe n’aka ha, ya mere lelee ntọala akaụntụ unu ma ọ bụrụ na unu chọrọ ijide n’aka.

Ugwo bụ 0.5% maka ịkwụ ụgwọ ozugbo, ma ọ bụ 1% maka ịkwụ ụgwọ ọtụtụ mkpụrụ ego, ọnụego a kapịrị ọnụ, ma ọ bụ nke …onye ọrụ na-akwụ ugwo…, tinyere ugwo netwọkụ.

Ọ dị n’ụwa niile ma e wezụga ebe iwu machibidoro ya. Unu achọghị KYC iji malite ịnakwere cryptocurrency, naanị mgbe unu na-ewepụ ego fiat.

**Nyochara ikpeazụ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio bụ ọnụ ụzọ ịkwụ ụgwọ cryptocurrency nke depụtala nkwado maka Zcash. Akwụsịla nhazi ịkwụ ụgwọ ugbu a; lee ọkwa nwere ụbọchị dị n’elu.*

> **Akwụsịla ịkwụ ụgwọ — enyochara na 12 Nọvemba 2026.** Plisio's [ibe mbụ](https://plisio.net/) na-ekwu na akwụsịla ịkwụ ụgwọ ndị na-abata na ndị na-apụ nwa oge ka ha na-arụ ọrụ iweghachi ọrụ ahụ. Biko jụọ onye na-enye ọrụ ahụ tupu izipu ego. Ibe Zcash metụtara kpọmkwem ugbu a na-eweghachite 404; nke a egosighị na ewepụla ZEC na ndepụta. E nyochara nkọwa ugwo, njide ego na nkwado adreesị ndị dị n’okpuru ikpeazụ na 29 Julaị 2026, a nyochabeghịkwa ha ọzọ.

Were ya dị ka ọrụ onye nlekọta ego. Ozi mgbasa ozi Plisio na-akpọ ya nke na-abụghị onye nlekọta ego, mana ibe enyemaka nke ha na-akọwa ego echekwara n’elu ikpo okwu, nchekwa oyi na usoro iwepụ ego. Enweghị ike ikwenye na ọ bụghị onye nlekọta ego.

Plisio ekwughị ụdị adreesị Zcash ọ na-eji, ya mere were ya na ọ bụ Oha ruo mgbe mmadụ ga-akwado ihe ọzọ.

E-akpa ego bụ n’efu, ọnụ ụzọ ịkwụ ụgwọ na API na-efu 0.5%, White Label bụkwa 1.5%. White Label bụ ụdị ọrụ ha a na-akwado n’ebe ọzọ nke e degharịrị aha ya, ọ bụghị nke unu na-akwado n’onwe unu.

Unu achọghị KYC iji nata ịkwụ ụgwọ, e bipụtabeghịkwa ndepụta mba ndị amachibidoro.

**Nyochara ikpeazụ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay bụ ikpo okwu ịkwụ ụgwọ cryptocurrency nke na-akwado Zcash payments.*

Binance na-ajụ ZEC ezitere site na adreesị e chebere echebe. Ọ bụ ịjụ ahụ mere e ji mepụta adreesị TEX.

Ọ bụ ọrụ onye nlekọta ego kpamkpam. Ịkwụ ụgwọ na-agafe n’etiti e-akpa ego Binance Pay na off-chain, unu chọkwara akaụntụ Binance akwadoro.

Nnyefe ego site n’otu e-akpa ego gaa na nke ọzọ bụ n’efu, nnyefe ego nye ndị ahịa na-efu 0.8% nke kacha elu ya bụ 5 USD, ndị ahịa Mini Program na-akwụkwa 1%.

Lelee ma ọ dị n’ebe unu nọ tupu unu adabere na ya. A naghị enye Binance Pay n’obodo na ngalaba ụfọdụ, ewepụla ZEC n’ọrụ maka ndị ọrụ nọ na France, Spain, Italy na Poland kemgbe 2023, ọrụ dịkwa n’EEA akwụsịla n’ihi MiCA.

**Nyochara ikpeazụ:** 2026-07-29

## Anaghịzi anabata ZEC

E depụtara ha abụọ ebe a na mbụ. E nyochara ndepụta ego dị ndụ nke onye ọ bụla na-enye ọrụ n’onwe ya na 29 Julaị 2026, achọtaghịkwa Zcash n’ime nke ọ bụla.

**CoinPayments** edeghị ZEC na ndepụta mkpụrụ ego v2 ya, ndepụta ochie ya, ma ọ bụ API ego dị ndụ ya, isiokwu Zcash ya na-ebugakwa ugbu a na ibe mbụ.

**CoinGate** edeghị ZEC na ibe ego ndị ọ na-akwado ma ọ bụ na API ọha ya. Ekwuputaghị na ewepụla ya, ya mere amabeghị ihe kpatara ya na ụbọchị e mere ya.

Ọ bụrụ na nke ọ bụla n’ime ha ebido ịnakwere Zcash ọzọ, tinye ya ọzọ ma jiri ụbọchị nkwenye ọhụrụ.

## Ime ka ozi dị na ibe a bụrụ nke ziri ezi

Nkwado maka mkpụrụ ego Nzuzo na-agbanwe agbanwe, ya mere izu oke ozi dị na ibe a dabere na mgbe e nyochara ya ikpeazụ. Mgbe unu na-enyocha ya:

1. Lelee ndepụta ego ma ọ bụ API nke onye na-enye ọrụ ahụ n’onwe ya. Ndepụta ndị ọzọ emechiela n’oge maka ndị nhazi abụọ e wepụrụ n’elu.
2. Lelee ụdị adreesị Zcash a na-akwado. …Na-akwado Zcash… na-apụtakarị na ọ na-akwado naanị adreesị Oha.
3. Melite ụbọchị nkwenye dị na tebụl na nke dị na ngalaba onye na-enye ọrụ ahụ.
