<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Zcash Payment Ndị na-ahazi ịkwụ ụgwọ

Ụzọ asatọ e si anabata ZEC dị ka onye na-ere ahịa, e jiri ha tụnyere ibe ha. A nyochara nke ọ bụla site na saịtị na API nke onye na-eweta ọrụ ahụ n’onwe ya na **29 Julaị 2026**. Nkwado maka mkpụrụ ego nzuzo na-agbanwekarị, ya mere kwenye na saịtị onye na-eweta ọrụ ahụ tupu i tinye ya n’ọrụ.

## Nke ị ga-ahọrọ

Maka nzuzo na njikwa kachasị, jiri **BTCPay Server**, **CipherPay** ị na-akwado n’onwe gị, ma ọ bụ **Zcash Payment Service** ma ọ bụrụ na i nwere ike itinye ntakịrị koodu na saịtị gị. Ha atọ bụ nke e chebere echebe, bụ sọftụwia mepere emepe, ha anaghị ejide ego ọ bụla maka gị.

Maka ịnakwere ịkwụ ụgwọ n’ụlọ ahịa kama n’ịntanetị, jiri **Flexa**.

Maka ọnụ ụzọ ịkwụ ụgwọ a na-akwado n’ebe ọzọ nke ịkwụ ụgwọ Oha na-anabata, jiri **NOWPayments**. **Plisio** akwụsịla ịkwụ ụgwọ (lee ọkwa nwere ụbọchị na ngalaba ya dị n’okpuru), ya mere ahọrọla ya ugbu a.

Otu ihe e kwesịrị ikwughachi: onye na-ahazi ịkwụ ụgwọ na-akwado Oha naanị na-ebipụta ego ịkwụ ụgwọ na Adreesị akpa ego niile na blockchain. Na onye na-ahazi ịkwụ ụgwọ ọ bụla a na-akwado n’ebe ọzọ nke na-abụghị Onye nlekota, ị na-enye ya viewing key, ya mere ụlọ ọrụ ahụ nwere ike ịhụ ịkwụ ụgwọ gị n’agbanyeghị na ọ gaghị emefu ha. Ịkwado ọrụ ahụ n’onwe gị bụ naanị ụzọ isi zere nke a.

**ZGo ịdọ aka ná ntị gbasara ọrụ, 29 Julaị 2026.** Backend ZGo na api.zgo.cash weghachiri HTTP 503 na endpoint niile mgbe a na-enyocha ibe a. Ahapụbeghị ọrụ ahụ, onye na-elekọta ya nọkwa n’ọrụ n’obodo ahụ n’ọnwa a, mana kwenye na ọrụ ahụ na-arụ ọrụ tupu ị dabere na ya.

## Tulee nhọrọ ndị ahụ

[[

### Otu esi agụ kaadị ndị ahụ

- **Nlekọta ego** na-egosi ma onye na-ahazi ịkwụ ụgwọ ahụ na-ejide ZEC gị. Onye nlekota pụtara na ọ na-aga na e-akpa ego ị na-achịkwa.
- **ZEC nke e chebere echebe** na-egosi ma a pụrụ ịkwụ gị ụgwọ n’ime pool nke e chebere echebe. Oha naanị pụtara na ego ole na Adreesị akpa ego dị n’ihu ọha na blockchain.
- **Ịkwado n’onwe gị** na-egosi ma ị nwere ike iji sọftụwia ahụ n’onwe gị, na-enweghị ụlọ ọrụ nọ n’etiti.
- **Ugwo onye na-ere ahịa** anaghị agụnye Zcash ugwo netwọk, nke mmadụ na-akwụ n’ọnọdụ ọ bụla.

Mgbe onye na-eweta ọrụ ebipụtaghị otu ihe, ngalaba ahụ na-ekwu “ekwughị” ma ọ bụ “edepụtaghị” kama ịkọ nkọ. Nke ahụ abụghị otu ihe na “ọ dịghị”.

## [CipherPay](https://www.cipherpay.app)

*Nabata Zcash n’ime nkeji ole na ole, Onye nlekota, enweghị data onye zụrụ ihe, enweghị onye nọ n’etiti.*

Ị na-enye CipherPay viewing key a na-eji naanị elele, ya mere ịkwụ ụgwọ na-aga ozugbo na e-akpa ego nke gị, ọ naghị ejidekwa ego. Ọ na-eji Adreesị akpa ego ọhụrụ maka invoice ọ bụla.

Orchard naanị. Enweghị Sapling ma ọ bụ nkwado Oha, n’agbanyeghị na README nke ebe nchekwa koodu ahụ kwuru banyere Sapling.

Ọ na-efu 1% kwa ịkwụ ụgwọ, ọ dịghịkwa ụgwọ ọ bụla ma i jiri ya n’onwe gị. Ihe niile bụ sọftụwia mepere emepe, dị ka faịlụ binary Rust nwere SQLite ma ọ bụ onyonyo Docker. Enweghị KYC, ndị zụrụ ihe achọghịkwa akaụntụ.

Njikọ ya gụnyere Shopify, WooCommerce, REST API, checkout a na-akwado n’ebe ọzọ, njikọ ịkwụ ụgwọ na QR maka ịkwụ ụgwọ ihu na ihu.

E nwere ihe abụọ a ga-atụle. E wepụtara ya na Febụwarị 2026, e bipụtabeghịkwa nyocha nchekwa ya. Na n’ụdị a na-akwado n’ebe ọzọ, onye na-arụ ọrụ ahụ na-ejide viewing key gị, ya mere ọ pụrụ ịhụ ịkwụ ụgwọ gị. Ịkwado ya n’onwe gị na-ewepụ nke ahụ. Ịkwụ ụgwọ nke e chebere echebe bụkwa nke ikpeazụ, ya mere maka nkwụghachi ego onye zụrụ ihe ga-enye gị Adreesị akpa ego.

**Nyochara ikpeazụ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server bụ onye na-ahazi ịkwụ ụgwọ cryptocurrency nke e ji sọftụwia mepere emepe, a na-akwado ya n’onwe gị.*

Ọ bụ nhọrọ kacha sie ike n’ihe gbasara nlekọta ego. Backend e-akpa ego ya na-eji viewing key naanị, ọ naghị ejide seed ma ọ bụ igodo nzuzo, ya mere ọbụna ma e mebie sava ahụ, a gaghị emefu ego gị.

Ọ bụ nke e chebere echebe naanị, na-ekpuchi Sapling, Orchard na Adreesị jikọtara ọnụ. Enweghị nhọrọ ọzọ Oha, ya mere e mere atụmatụ gị dabere na nke ahụ.

Iji wụnye ya, ị ga-achọ fork btcpay-zcash Docker na ngalaba feat/zec, tinyere viewing key e bubatara na e-akpa ego dịka Zkool ma ọ bụ Zingo. Na ndabara, ọ na-agwa lightwalletd dị n’ebe ọzọ okwu, ma ọ bụ i nwere ike iji Zebra na lightwalletd nke gị.

Otu mmachi ị kwesịrị ịma: ngwa mgbakwunye ahụ na-eji otu e-akpa ego Zcash maka ụlọ ahịa niile dị n’otu ihe nkesa, ya mere ejila ya n’ihe nkesa ọtụtụ ndị na-ekerịta. A na-arụ ọrụ na e-akpa ego nke ụlọ ahịa nke ọ bụla.

Sọftụwia ahụ n’onwe ya enweghị ugwo. Ị na-akwụ Zcash ugwo netwọk na ụgwọ nnabata ihe nkesa gị.

**Nyochara ikpeazụ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Onye na-ahazi ịkwụ ụgwọ Zcash payment n’efu, a na-akwado ya n’onwe gị maka ndị na-ere ahịa n’ịntanetị, a na-arụ ya dịka akpa Docker ma ọ bụ tinye ya n’ime ngwa dịka crate Rust.*

Onye na-ahazi ịkwụ ụgwọ MIT nke mepere emepe, nke Andrew Arnott wuru n’efu; ọ na-eji ya maka ịkwụ ụgwọ n’ezie n’ime ngwa nke ya.

Ọ na-ejide naanị igodo nlele na-abata (UIVK). Ọ nwere ike ịhụ ịkwụ ụgwọ ka ha na-abata, mana ọ gaghị emefu ha, ya mere ọbụna ma e mebie ihe nkesa, a gaghị ebugharị ego gị. Igodo ahụ na-anọ n’ihe nkesa nke gị, ya mere ụlọ ọrụ ọ bụla agaghị ahụ ịkwụ ụgwọ gị.

Checkout ọ bụla na-enweta Adreesị jikọtara ọnụ ọhụrụ nwere ndị nnata Sapling na Orchard, na enweghị nke Oha. Ịkwụ ụgwọ na-aga ozugbo na e-akpa ego nke gị.

Enweghị ugwo, akaụntụ ma ọ bụ mita ojiji. Ị na-akwụ Zcash ugwo netwọk na ụgwọ nnabata ihe nkesa gị.

A na-akwado ya n’onwe gị naanị: otu akpa Docker, ma ọ bụ crate Rust n’ime ngwa ị na-arụbu. Ọ na-agụ chain site na ihe nkesa lightwalletd ị họọrọ, ya mere ịchọghị full node.

Ịtọlite ya chọrọ koodu, ọ bụghị ngwa mgbakwunye. Mgbe mmadụ na-akwụ ụgwọ, saịtị gị na-arịọ ọrụ ahụ Adreesị akpa ego ịkwụ ụgwọ na koodu QR, ọrụ ahụ agwa saịtị gị mgbe ego rutere site na webhooks e tinyere akaebe. E nwere onye ahịa npm maka backend JavaScript na TypeScript, na ụlọ ahịa ngosi [](https://github.com/nerdcash/zcash-payment-demo-store) mepere emepe ị nwere ike iṅomi. Enweghị ngwa mgbakwunye Shopify ma ọ bụ WooCommerce, ya mere ị ga-achịkwa koodu saịtị gị, ma ọ bụ nwee onye mmepụta na-achịkwa ya.

Ihe ndị a ga-atụle. Ọ dị ọhụrụ: ebe nchekwa koodu ahụ malitere na Juun 2026, onye ahịa npm dị na ụdị 0.1, e nwebeghị mwepụta e nyere akara, e bipụtabeghịkwa nyocha nchekwa. API ya enweghị nbanye nke ya, ya mere debe ya na netwọk nkeonwe, emeghekwala ya n’ịntanetị. Dịkwa ka ịkwụ ụgwọ ọ bụla nke e chebere echebe, maka nkwụghachi ego onye zụrụ ihe ga-enye gị Adreesị akpa ego.

**Nyochara ikpeazụ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo bụ ikpo okwu ịkwụ ụgwọ eletrọnik nke na-aga ozugbo site n’aka onye ahịa gị ruo n’aka gị, na-enweghị ndị ọzọ so na ya.*

Ọ bụ ebe ịkwụ ụgwọ ị na-arụ na ihe nchọgharị, nke na-eme ka laptọọpụ, mbadamba ma ọ bụ ekwentị bụrụ ebe a na-anata ịkwụ ụgwọ. E nwekwara ngwa mgbakwunye WooCommerce na REST API. Vergara Technologies wuru ya, ego Zcash Community Grants kwadoro ya, gụnyere mgbanwe site na zcashd gaa na Zebra.

Ego na-esi n’aka onye ahịa gaa ozugbo na e-akpa ego gị, na-enweghị onye nọ n’etiti.

Ọ bụ nke e chebere echebe, na-ekpuchi Sapling na Orchard site na Adreesị jikọtara ọnụ, ọ na-esokwa ZIP 321. Ọ dịghị ebe e kwuru n’akwụkwọ nke ugbu a na ọ na-ejikwa Adreesị Oha, ya mere ibe a anaghịzi ekwu na ọ na-eme otú ahụ.

Ị gaghị enwe ike ịkwado ya n’onwe gị n’ezie. ZGo na-arụ akụrụngwa Zcash maka gị, ọ dịghịkwa ntụziaka mbubata ọrụ e bipụtara. E tinyere koodu isi ya n’ihu ọha na sava Git nke onye na-elekọta ya, n’agbanyeghị na GitLab ndị mmadụ na-ahụkarị bụ mbipụta ochie nke 2022.

Ọ bụghịkwa n’efu. ZGo na-ere oge eji ya akwụgoro ụgwọ, ọ chọkwara oge Pro maka WooCommerce, mana ibe ọnụahịa adịghị eru ugbu a, ya mere e kwughị ọnụ ọgụgụ ebe a.

**Nyochara ikpeazụ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa bụ netwọk ịkwụ ụgwọ nke na-enye ndị ahịa ohere iji akụ dijitalụ, gụnyere Zcash, kwụọ ụgwọ n’ụlọ ahịa site na e-akpa ego ha na-ejide n’onwe ha.*

Flexa abụghị ọnụ ụzọ checkout, ya mere ọ bụghị Mgbawe maka ndị ọzọ dị ebe a. Onye ahịa ahụ mepee e-akpa ego nwere Flexa dịka Zodl, gosi koodu a na-eji otu ugboro, ụlọ ahịa ahụ enyocha ya. Enweghị invoice ZEC na ngwa mgbakwunye e-commerce.

Onye ahịa ahụ na-edebe mkpụrụ ego nke ya ruo mgbe ọ kwụrụ ụgwọ. Gị, dị ka onye na-ere ahịa, anaghị anata ZEC. Flexa na-akwụ gị ụgwọ n’ego ị họọrọ, ya mere ha na-ahụ maka akụkụ cryptocurrency.

Ọkwa nke Flexa n’onwe ya na-akọwa njikọ Zcash dịka ịkwụ ụgwọ site na ZEC nke e chebere echebe. E bipụtabeghị ụdị Adreesị akpa ego Flexa na-anata na ya.

Ugwo ya bụ 1% kwa ịkwụ ụgwọ, ma mgbanwe ego na nlekọta ego so na ya n’enweghị ụgwọ mgbakwunye.

Ọ na-arụ ọrụ na United States, nakwa na mba na ókèala SEPA 37 kemgbe Julaị 2026. Ekwughị ma e nwere ike iji ZEC kwụọ ụgwọ na Europe.

**Nyochara ikpeazụ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments bụ ọnụ ụzọ ịkwụ ụgwọ crypto nke na-eme ka ndị na-ere ahịa nwee ike ịnakwere Zcash payments na onyinye n’ụzọ dị mfe.*

Enweghị nkwado maka nke e chebere echebe. Akwụkwọ ntuziaka ha gwara gị ka i tọọ Adreesị Oha maka Zcash, ZEC bụkwa naanị mkpụrụ ego ha kpọrọ aha n’ụzọ ahụ. Ịkwụ ụgwọ ọ bụla ị nwetara dị n’ihu ọha na blockchain.

Ọ bụ Onye nlekota na ndabara. FAQ ha kwuru na ha anaghị echekwa ego ma ọ bụ jide igodo nzuzo. E nwere ego nlekọta nhọrọ, ya mere lelee ntọala akaụntụ gị ma ọ dị mkpa ka ị mara nke ọma.

Ugwo bụ 0.5% maka ịkwụ ụgwọ ozugbo, ma ọ bụ 1% maka ịkwụ ụgwọ nwere ọtụtụ ego, ọnụego kwụ ọtọ, ma ọ bụ nke onye ọrụ na-akwụ ugwo, tinyere ugwo netwọk.

Ọ dị n’ụwa niile ma e wezụga ebe iwu machibidoro ya. Ịchọghị KYC ịmalite ịnakwere crypto; naanị iwepụ ego fiat chọrọ ya.

**Nyochara ikpeazụ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio bụ ọnụ ụzọ ịkwụ ụgwọ cryptocurrency depụtara nkwado Zcash. Akwụsịla nhazi ịkwụ ụgwọ ugbu a; lee ọkwa nwere ụbọchị dị n’elu.*

> **kwụsịtụrụ ịkwụ ụgwọ — enyochara ya na 12 November 2026.** Plisio's [homepage](https://plisio.net/) na-ekwu na a kwụsịtụrụ ịkwụ ụgwọ ndị na-abata na ndị na-apụ nwa oge ka a na-arụ ọrụ mweghachi. Biko lelee onye na-enye ọrụ ahụ tupu izipu ego. Ibe ya gbasara Zcash ugbu a na-eweghachi 404; nke a apụtaghị na ewepụla ZEC na ndepụta. E nyochara nkọwa gbasara ugwo, onye nlekota na nkwado Adreesị akpa ego dị n'okpuru ikpeazụ na 29 July 2026, e jighịkwa ya nyochaa ọzọ.

Were ya dị ka Onye nlekota. Ozi mgbasa ozi Plisio kpọrọ ya onye na-abụghị Onye nlekota, mana ibe enyemaka nke ha kọwara ego e debere n’elu ikpo okwu, nchekwa oyi na usoro iwepụ ego. Enweghị ike ikwenye na nkwupụta ahụ na ọ bụghị Onye nlekota.

Plisio ekwughị ụdị Adreesị akpa ego Zcash ọ na-eji, ya mere were ya na ọ bụ Oha ruo mgbe mmadụ kwadoro ihe ọzọ.

E-akpa ego ahụ bụ n’efu, ọnụ ụzọ ịkwụ ụgwọ na API na-efu 0.5%, White Label bụkwa 1.5%. White Label bụ aha ọhụrụ e tinyere n’ọrụ a na-akwado n’ebe ọzọ, ọ bụghị ịkwado ya n’onwe gị.

Ịchọghị KYC ịnata ịkwụ ụgwọ, e bipụtabeghịkwa ndepụta mba amachibidoro.

**Nyochara ikpeazụ:** 2026-07-29

## [Binance Kwụọ](https://pay.binance.com/en)

*Binance Pay bụ ikpo okwu ịkwụ ụgwọ cryptocurrency na-akwado Zcash payments.*

Binance na-ajụ ZEC e zitere site na Adreesị akpa ego nke e chebere echebe. Ọjụjụ ahụ bụ ihe mere e ji kee Adreesị TEX.

Ọ bụ Onye nlekota kpamkpam. Ịkwụ ụgwọ na-agafe n’etiti e-akpa ego Binance Pay n’èzí chain, ị chọkwara akaụntụ Binance e nyochara.

Nnyefe ego site n’otu e-akpa ego gaa na nke ọzọ bụ n’efu; iwepụ ego onye na-ere ahịa na-efu 0.8%, nke kacha elu bụ 5 USD, ndị na-ere ahịa Mini Program na-akwụ 1%.

Lelee ma ọ dị n’ebe ị nọ tupu ịdabere na ya. A naghị enye Binance Pay na mba na ngalaba ụfọdụ; ewepụla ZEC n’ọrụ maka ndị ọrụ nọ na France, Spain, Italy na Poland kemgbe 2023, ọrụ dị na EEA enwewokwa nsogbu n’okpuru MiCA.

**Nyochara ikpeazụ:** 2026-07-29

## Anaghịzi anabata ZEC

E depụtara ha abụọ ebe a na mbụ. A nyochara ndepụta ego dijitalụ dị ugbu a nke onye na-eweta ọrụ ọ bụla n’onwe ya na 29 Julaị 2026, Zcash adịghịzi na nke ọ bụla n’ime ha.

**CoinPayments** edeghị ZEC na ndepụta ego v2 ya, ndepụta ochie ya, ma ọ bụ API ego dijitalụ ya dị ugbu a; ebugharịkwara isiokwu Zcash ya ugbu a gaa n’ibe mbụ.

**CoinGate** edeghị ZEC na ibe ego dijitalụ ọ na-akwado ma ọ bụ na API ọha ya. Ekwupụtaghị iwepụ ya, ya mere amaghị ihe kpatara ya na ụbọchị o mere.

Ọ bụrụ na nke ọ bụla n’ime ha weghachite Zcash, tinyeghachi ya ma tinye ụbọchị nkwenye ọhụrụ.

## Ime ka ibe a bụrụ nke ziri ezi

Nkwado mkpụrụ ego nzuzo na-agbanwe agbanwe, ya mere ibe a bara uru naanị ruo mgbe e nyochara ya ikpeazụ. Mgbe ị na-enyocha ya:

1. Lelee ndepụta ego dijitalụ ma ọ bụ API nke onye na-eweta ọrụ ahụ n’onwe ya. Ndepụta ndị ọzọ emechiela oge gbasara ndị na-ahazi ịkwụ ụgwọ abụọ e wepụrụ n’elu.
2. Lelee ụdị Adreesị akpa ego Zcash a na-akwado. “Na-akwado Zcash” na-apụtakarị Adreesị Oha naanị.
3. Melite ụbọchị e nyochara na tebụl nakwa na ngalaba onye na-eweta ọrụ ahụ.
