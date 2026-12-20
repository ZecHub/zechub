<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# Ndị Na-ahazi Ịkwụ Ụgwọ Zcash Payment

Ụzọ asatọ iji nabata ZEC dị ka onye ahịa, e jiri ha tụnyere ibe ha. A nyochara nke ọ bụla site n’iji saịtị na API nke onye na-enye ọrụ ahụ n’onwe ya na **29 July 2026**. Nkwado maka mkpụrụ ego Nzuzo na-agbanwekarị, ya mere kwenye na saịtị onye na-enye ọrụ ahụ tupu i jikọta ya.

## Nke ị ga-ahọrọ

Maka Nzuzo na njikwa kacha elu, jiri **BTCPay Server**, **CipherPay** ị na-akwado n’onwe gị, ma ọ bụ **Zcash Payment Service** ma ọ bụrụ na i nwere ike itinye ntakịrị koodu na saịtị gị. Ha atọ bụ nke e chebere echebe, koodu ha ghe oghe, ha anaghị ejide ego ọ bụla maka gị.

Maka ịnakwere ịkwụ ụgwọ n’ụlọ ahịa kama n’ịntanetị, jiri **Flexa**.

Maka ọnụ ụzọ ịkwụ ụgwọ a na-akwado n’ebe ọzọ nke ịkwụ ụgwọ Oha dị mma, jiri **NOWPayments**. **Plisio** akwụsịla ịnata ịkwụ ụgwọ (lee ọkwa nwere ụbọchị n’akụkụ ya n’okpuru), ya mere ahọrọla ya ugbu a.

Otu ihe dị mkpa icheta ọzọ: onye nhazi ịkwụ ụgwọ na-akwado n’ebe ọzọ nke na-akwado naanị Oha na-ebipụta ego ịkwụ ụgwọ na adreesị niile na blockchain. Na onye nhazi ịkwụ ụgwọ ọ bụla a na-akwado n’ebe ọzọ nke na-abụghị onye nlekota, ị na-enye ha viewing key gị, ya mere ụlọ ọrụ ahụ nwere ike ịhụ ịkwụ ụgwọ gị n’agbanyeghị na ọ gaghị emefu ha. Ịkwado ya n’onwe gị bụ naanị ụzọ isi gbanahụ nke ahụ.

**Ịdọ aka ná ntị gbasara ọrụ ZGo, 29 July 2026.** Backend ZGo dị na api.zgo.cash weghachiri HTTP 503 na endpoint niile mgbe a na-enyocha ibe a. Ahapụbeghị ọrụ ahụ, onye na-elekọta ya nọkwa na-arụsi ọrụ ike n’obodo a n’ọnwa a, mana kwenye na ọrụ ahụ na-arụ ọrụ tupu ị tụkwasị ya obi.

## Tụnyere nhọrọ ndị ahụ

[[

### Otu esi agụ kaadị ndị a

- **Njide ego** bụ ma onye nhazi ịkwụ ụgwọ ahụ na-ejide ZEC gị. “Onye nlekota abụghị” pụtara na ọ na-aga na e-akpa ego ị na-achịkwa.
- **ZEC e chebere echebe** bụ ma ị nwere ike ịnata ego n’ime pool nke e chebere echebe. “Oha naanị” pụtara na ego na adreesị ndị ahụ bụ ọha na blockchain.
- **Ịkwado n’onwe gị** bụ ma ị nwere ike iji sọftụwia ahụ n’onwe gị, na-enweghị ụlọ ọrụ dị n’etiti.
- **Ugwo onye ahịa** anaghị agụnye Zcash ugwo netwọk, nke mmadụ na-akwụ n’ọnọdụ ọ bụla.

Mgbe onye na-enye ọrụ anaghị ebipụta ihe ụfọdụ, a na-ede “ekwughị ya” ma ọ bụ “edeghị ya” kama ịkọ nkọ. Nke ahụ apụtaghị na ọ bụ “mba”.

## [CipherPay](https://www.cipherpay.app)

*Nabata Zcash n’ime nkeji ole na ole, Onye nlekota abụghị, Enweghị data onye zụrụ ahịa, Enweghị onye n’etiti.*

Ị na-enye CipherPay viewing key a na-eji naanị elele, ya mere ịkwụ ụgwọ na-aga ozugbo na e-akpa ego nke gị, ọ naghịkwa ejide ego. Ọ na-eji adreesị ọhụrụ maka akwụkwọ ọnụahịa ọ bụla.

Orchard naanị. Enweghị Sapling ma ọ bụ nkwado Oha, n’agbanyeghị na README nke ebe nchekwa koodu kwuru banyere Sapling.

Ọ na-efu 1% maka ịkwụ ụgwọ ọ bụla, ọ naghịkwa efu ihe ọ bụla ma ọ bụrụ na ị na-arụ ya n’onwe gị. Ihe niile bụ koodu ghe oghe, dị ka faịlụ Rust binary nwere SQLite ma ọ bụ dị ka onyonyo Docker. Enweghị KYC, ndị zụrụ ahịa achọghịkwa akaụntụ.

Njikọ ya gụnyere Shopify, WooCommerce, REST API, ibe ịkwụ ụgwọ a kwadoro n’ebe ọzọ, njikọ ịkwụ ụgwọ, na QR maka ịkwụ ụgwọ ihu na ihu.

E nwere ihe abụọ ị ga-atụle. Amalitere ya na February 2026, o nweghịkwa nyocha nchekwa e bipụtara. Na n’ụdị a na-akwado n’ebe ọzọ, onye na-arụ ya na-ejide viewing key gị, ya mere ọ nwere ike ịhụ ịkwụ ụgwọ gị. Ịkwado ya n’onwe gị na-ewepụ nke ahụ. Ịkwụ ụgwọ e chebere echebe bụkwa nke a na-apụghị ịgbanwe, ya mere iji weghachi ego onye zụrụ ahịa ga-enye gị adreesị.

**E nyochara ikpeazụ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server bụ onye nhazi ịkwụ ụgwọ cryptocurrency nwere koodu ghe oghe, nke a na-akwado n’onwe gị.*

Ọ bụ nhọrọ kacha mma n’ihe gbasara njide ego. Backend e-akpa ego ya na-eji naanị elele, ọ naghị ejide mkpụrụ okwu nzuzo ma ọ bụ igodo nzuzo, ya mere ọbụna ma e mebie sava ahụ, a pụghị iji ya emefu ego gị.

Ọ na-akwado naanị nke e chebere echebe, gụnyere Sapling, Orchard na Unified Addresses. Enweghị ụzọ ọzọ Oha, ya mere emela atụmatụ dabere na nke ahụ.

Iji wụnye ya, ịchọrọ fork btcpay-zcash Docker na ngalaba feat/zec, tinyere viewing key e si na e-akpa ego dị ka Zkool ma ọ bụ Zingo wepụta. Na ndabara, ọ na-agwa lightwalletd dị n’ebe ọzọ okwu, ma ọ bụ i nwere ike iji Zebra na lightwalletd nke gị.

Otu njedebe ị kwesịrị ịma: ngwa mgbakwunye ahụ na-eji otu e-akpa ego Zcash maka ụlọ ahịa niile dị n’otu ihe atụ, ya mere ejila ya na sava ọtụtụ mmadụ na-ekekọrịta. A na-arụ ọrụ ugbu a iji tinye e-akpa ego dị iche maka ụlọ ahịa ọ bụla.

Sọftụwia ahụ n’onwe ya enweghị ugwo. Ị na-akwụ Zcash ugwo netwọk na ego ọ bụla ị na-akwụ maka nnabata sava.

**E nyochara ikpeazụ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Onye nhazi ịkwụ ụgwọ Zcash payment efu, nke a na-akwado n’onwe gị maka ndị ahịa n’ịntanetị, a na-arụ ya dị ka akpa Docker ma ọ bụ tinye ya dị ka crate Rust.*

Onye nhazi ịkwụ ụgwọ efu nke nwere koodu ghe oghe (MIT) nke Andrew Arnott wuru, onye na-ejila ya anabata ịkwụ ụgwọ n’ezie na ngwa nke ya.

Ọ na-ejide naanị igodo nlele na-abata (UIVK). Ọ nwere ike ịhụ ịkwụ ụgwọ ka ha na-abata mana ọ pụghị imefu ha, ya mere ọbụna ma e mebie sava ahụ, ọ pụghị ibufe ego gị. Igodo ahụ na-anọ na sava nke gị, ya mere ụlọ ọrụ ọ bụla anaghị ahụkwa ịkwụ ụgwọ gị.

Ọpụpụ ịkwụ ụgwọ ọ bụla na-enweta adreesị jikọtara ọnụ ọhụrụ nwere ndị nnata Sapling na Orchard, enweghịkwa nke Oha. Ịkwụ ụgwọ na-aga ozugbo na e-akpa ego nke gị.

Enweghị ugwo, akaụntụ ma ọ bụ mita ojiji. Ị na-akwụ Zcash ugwo netwọk na ego nnabata sava gị.

A na-akwado ya naanị n’onwe gị: otu akpa Docker, ma ọ bụ crate Rust dị n’ime ngwa ị na-arụ ugbua. Ọ na-agụ chain site na sava lightwalletd ị họọrọ, ya mere ịchọghị full node.

Ịtọ ya chọrọ ide koodu, ọ bụghị ngwa mgbakwunye. Saịtị gị na-arịọ ọrụ ahụ maka adreesị ịkwụ ụgwọ na koodu QR mgbe a na-akwụ ụgwọ, ọrụ ahụ agwa saịtị gị mgbe ego bịarutere site na webhooks e debanyere aka. E nwere npm client maka backend JavaScript na TypeScript, na ụlọ ahịa ngosi [](https://github.com/nerdcash/zcash-payment-demo-store) nwere koodu ghe oghe ị nwere ike iṅomi. Enweghị ngwa mgbakwunye Shopify ma ọ bụ WooCommerce, ya mere ịchọrọ ikike ịchịkwa koodu saịtị gị, ma ọ bụ onye mmepụta nwere ya.

Ihe ị ga-atụle. Ọ dị ọhụrụ: ebe nchekwa koodu malitere na June 2026, npm client nọ na ụdị 0.1, enwebeghị ụdị ewepụtara e tinyere akara, enwebeghịkwa nyocha nchekwa e bipụtara. API ya enweghị nbanye nke ya, ya mere debe ya n’ime netwọk nkeonwe ma emeghela ya n’Ịntanet. Dịkwa ka ịkwụ ụgwọ ọ bụla e chebere echebe, iji weghachi ego onye zụrụ ahịa ga-enye gị adreesị.

**E nyochara ikpeazụ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo bụ ikpo okwu ịkwụ ụgwọ eletrọnik nke na-aga ozugbo site n’aka onye ahịa gị ruo n’aka gị, na-enweghị ndị ọzọ etinyere n’etiti.*

Ọ bụ igwe ndekọ ị na-agba n’ime ihe nchọgharị, ya mere laptọọpụ, mbadamba ma ọ bụ ekwentị na-aghọ ebe a na-akwụ ụgwọ. E nwekwara ngwa mgbakwunye WooCommerce na REST API. Vergara Technologies wuru ya, Zcash Community Grants kwadokwara ego ya, gụnyere mgbanwe si na zcashd gaa na Zebra.

Ego na-esi n’aka onye ahịa gaa ozugbo na e-akpa ego gị, ọ dịghịkwa onye n’etiti.

Ọ na-akwado nke e chebere echebe, gụnyere Sapling na Orchard site na Unified Addresses, ma na-agbaso ZIP 321. Enweghị isi mmalite dị ugbu a kwuru na ọ na-ejikwa adreesị Oha, ya mere ibe a anaghịzi ekwu na ọ na-eme ya.

Ị gaghị enwe ike ịkwado ya n’onwe gị n’ezie. ZGo na-arụ akụrụngwa Zcash maka gị, ọ naghị ebipụtakwa ntuziaka maka itinye ya n’ọrụ. Isi mmalite koodu dị n’ihu ọha na sava Git nke onye na-elekọta ya, n’agbanyeghị na nnomi GitLab ndị mmadụ na-ahụkarị bụ nke e mere ka ọ ghara ịdị ọhụrụ, nke sitere na 2022.

Ọ bụghịkwa n’efu. ZGo na-ere oge ọrụ a kwụrụ ụgwọ tupu oge eruo, ọ chọkwara nnọkọ Pro maka WooCommerce, mana ibe ọnụahịa anaghị eru ugbu a, ya mere e depụtaghị ọnụ ọgụgụ ebe a.

**E nyochara ikpeazụ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa bụ netwọk ịkwụ ụgwọ nke na-eme ka ndị ahịa jiri akụ dijitalụ, gụnyere Zcash, kwụọ ụgwọ n’ebe a na-ere ahịa site na e-akpa ego ha ji ejide onwe ha.*

Flexa abụghị ọnụ ụzọ ịkwụ ụgwọ, ya mere ọ bụghị Mgbawe maka ndị ọzọ dị ebe a. Onye ahịa na-emepe e-akpa ego na-akwado Flexa dịka Zodl, gosi koodu a ga-eji otu ugboro, ụlọ ahịa enyochaa ya. Enweghị akwụkwọ ọnụahịa ZEC ma ọ bụ ngwa mgbakwunye azụmahịa n’ịntanetị.

Onye ahịa na-edebe mkpụrụ ego nke ya ruo mgbe ọ na-akwụ ụgwọ. Gị dịka onye ahịa anaghị enweta ZEC. Flexa na-akwụ gị n’ego ị họọrọ, ya mere ha na-elekọta akụkụ cryptocurrency.

Ọkwa nke Flexa n’onwe ya kọwara njikọ Zcash dịka ịkwụ ụgwọ site na iji ZEC e chebere echebe. E bipụtabeghị ụdị adreesị Flexa na-akwụ ụgwọ na ya.

Ugwo ahụ bụ 1% maka ịkwụ ụgwọ ọ bụla, tinyere mgbanwe na njide ego n’enweghị ego mgbakwunye.

Ọ na-arụ ọrụ na United States, sitekwa na July 2026, na mba na ókèala SEPA 37. Ekwughị ma ZEC kpọmkwem nwere ike iji ya kwụọ ụgwọ na Europe.

**E nyochara ikpeazụ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments bụ ọnụ ụzọ ịkwụ ụgwọ cryptocurrency nke na-eme ka ndị ahịa nabata Zcash payments na onyinye n’ụzọ dị mfe.*

Enweghị nkwado maka nke e chebere echebe. Akwụkwọ ntuziaka ha gwara gị ka i tinye adreesị Oha maka Zcash, ZEC bụkwa naanị mkpụrụ ego ha kpọrọ aha kpọmkwem n’ụzọ ahụ. Ịkwụ ụgwọ ọ bụla ị natara bụ ọha na blockchain.

Onye nlekota abụghị na ndabara. FAQ ha kwuru na ha anaghị echekwa ego, ha anaghị ejidekwa igodo nzuzo. E nwere nhọrọ itinye ego n’aka onye nlekota, ya mere lelee ntọala akaụntụ gị ma ọ bụrụ na ịchọrọ ijide n’aka.

Ugwo bụ 0.5% maka ịkwụ ụgwọ nkịtị, ma ọ bụ 1% maka ịkwụ ụgwọ nwere ọtụtụ ego, ọnụego edobere, ma ọ bụ ịkwụ ụgwọ “onye ọrụ na-akwụ ugwo”, tinyere ugwo netwọk.

Ọ dị n’ụwa niile ma e wezụga ebe iwu machibidoro ya. Ịchọghị KYC ịmalite ịnakwere cryptocurrency, ọ bụ naanị iji wepụ ego fiat.

**E nyochara ikpeazụ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio bụ ọnụ ụzọ ịkwụ ụgwọ cryptocurrency depụtara nkwado maka Zcash. Akwụsịla nhazi ịkwụ ụgwọ ugbu a; lee ọkwa nwere ụbọchị dị n’elu.*

> **Akwụsịla ịkwụ ụgwọ — enyochara na 12 November 2026.** Plisio's [ibe mbụ](https://plisio.net/) kwuru na akwụsịla ịkwụ ụgwọ ndị na-abata na ndị na-apụ nwa oge mgbe a na-arụ ọrụ iweghachi ya. Kpọtụrụ onye na-enye ọrụ ahụ tupu izipu ego. Ibe Zcash kpọmkwem na-alaghachi 404 ugbu a; nke a egosighị na e wepụrụ ZEC na ndepụta ya. E nyochara nkọwa ugwo, njide ego na nkwado adreesị ndị dị n’okpuru ikpeazụ na 29 July 2026, e nyochabeghịkwa ha ọzọ.

Were ya dịka onye nlekota. Mgbasa ozi Plisio kpọrọ ya onye nlekota abụghị, mana ibe enyemaka nke ha kọwara ego a na-edebe n’elu ikpo okwu, nchekwa oyi na usoro iwepụ ego. Enweghị ike ikwenye n’okwu na ọ bụghị onye nlekota.

Plisio ekwughị ụdị adreesị Zcash ọ na-eji, ya mere were na ọ bụ Oha ruo mgbe mmadụ kwadoro ihe ọzọ.

E-akpa ego ahụ bụ n’efu, ọnụ ụzọ ịkwụ ụgwọ na API na-efu 0.5%, White Label bụkwa 1.5%. White Label bụ ọrụ ha na-akwado n’ebe ọzọ nke a gbanwere aha ya, ọ bụghị ịkwado ya n’onwe gị.

Ịchọghị KYC ịnata ịkwụ ụgwọ, e bipụtabeghịkwa ndepụta mba amachibidoro.

**E nyochara ikpeazụ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay bụ ikpo okwu ịkwụ ụgwọ cryptocurrency nke na-akwado Zcash payments.*

Binance na-ajụ ZEC e si na adreesị e chebere echebe zipu. Ọjụjụ ahụ bụ ihe mere e ji kee adreesị TEX.

Ọ bụ onye nlekota kpamkpam. Ịkwụ ụgwọ na-agafe n’etiti e-akpa ego Binance Pay site na off-chain, ịchọkwara akaụntụ Binance a kwadoro.

Nnyefe ego n’etiti e-akpa ego bụ n’efu, nnyefe ego onye ahịa na-efu 0.8% nke kacha elu bụ 5 USD, ndị ahịa Mini Program na-akwụkwa 1%.

Lelee ma ọ dị n’ebe i bi tupu ị dabere na ya. A naghị enye Binance Pay n’ụfọdụ mba na ụlọ ọrụ, e wepụla ZECkwa maka ndị ọrụ nọ na France, Spain, Italy na Poland kemgbe 2023, ọrụ dị na EEA enwewokwa nsogbu n’okpuru MiCA.

**E nyochara ikpeazụ:** 2026-07-29

## Anaghịzi anabata ZEC

Edepụtara ha abụọ ebe a na mbụ. A nyochara ndepụta ego dị ndụ nke onye na-enye ọrụ ọ bụla n’onwe ya na 29 July 2026, Zcash adịghịzi na nke ọ bụla n’ime ha.

**CoinPayments** edepụtaghị ZEC na ndepụta mkpụrụ ego v2 ya, ndepụta ochie ya, ma ọ bụ API ego dị ndụ ya, ibe Zcash ya na-atụgharịkwa ugbu a gaa na ibe mbụ.

**CoinGate** edepụtaghị ZEC na ibe mkpụrụ ego ọ na-akwado ma ọ bụ na API ọha ya. Ekwupụtaghị na e wepụrụ ya, ya mere amaghị ihe kpatara ya na ụbọchị e wepụrụ ya.

Ọ bụrụ na nke ọ bụla eweghachi Zcash, tinye ya ọzọ ma jiri ụbọchị nkwenye ọhụrụ.

## Ime ka ibe a bụrụ nke ziri ezi

Nkwado maka mkpụrụ ego Nzuzo na-agbanwe agbanwe, ya mere ịdị mma nke ibe a dabere na oge e nyochara ya ikpeazụ. Mgbe ị na-enyocha ya:

1. Lelee ndepụta ego ma ọ bụ API nke onye na-enye ọrụ ahụ n’onwe ya. Ndepụta ndị ọzọ adịkwaghị ọhụrụ maka ndị nhazi ịkwụ ụgwọ abụọ e wepụrụ n’elu.
2. Lelee ụdị adreesị Zcash a na-akwado. “Na-akwado Zcash” na-apụtakarị na ọ bụ adreesị Oha naanị.
3. Melite ụbọchị nkwenye dị na tebụl na ngalaba onye na-enye ọrụ ahụ.
