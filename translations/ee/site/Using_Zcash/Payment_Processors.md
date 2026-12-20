<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ɖɔɖoɖoŋɔŋlɔlawo

Mɔ 8 siwo dzi wòato axɔ ZEC abe asitɔ ene, le ɖoɖoɖo ƒe kpɔɖeŋu me. Wokpɔ ɖe sia ɖe le ame si tsɔe wɔe la ƒe nyatakakawo kple API dzi le **29 July 2026**. Nuwo ƒe ɣaɣla coinwo ƒe kpekpeɖeŋu trɔna zi geɖe, eye wòle be nàkpe ɖe provider la ƒe website dzi hafi nàtsɔe ade wò ɖoɖonu me.

## Èle be nàtia ka?

Ne wòdi ɣaɣla kple ŋusẽ le asiwò ŋutɔ, zã **BTCPay Server**, **CipherPay** si wòŋlɔ ɖe wò ŋutɔ ƒe server dzi, alo **Zcash Payment Service** ne àte ŋu atsɔ kɔda sue aɖe akpe ɖe wò website ŋu. Wo katã ɣaɣla, wode le open source me, eye wòmegbe ga ɖe wo ŋu na wò o.

Ne èle ga xɔm le asitɔ ƒe núƒe, eye menye online o la, zã **Flexa**.

Ne wòdi gateway si woŋlɔ le ame bubu ƒe server dzi, eye nuwo ƒe ʋuʋuɖi mewòwɔ fu o la, zã **NOWPayments**. **Plisio** ɖe asi le fexexe ŋu (kpɔ nyatakaka si ɖo ŋkeke le eƒe nyaŋlɔɖi si le ete la), eya ta mèŋlɔe ɖe wò ŋu fifia o.

Nya ɖeka si wòle be míagaɖo ŋku edzi: processor si xɔ nuwo ƒe ʋuʋuɖi ko la ɖea fexexe ƒe gaɖoɖo kple gaɖoƒe ƒe dzesi ɖe ga ƒuƒoƒo ƒe ɖoɖonu dzi. Eye ne èzã processor si le ame bubu ƒe server dzi, eye wòƒe ga mewòle asiwò o la, èna wo wò nukpɔsafui, ale be company la ate ŋu akpɔ wò fexexe, gake mate ŋu atsɔe asã o. Wò ŋutɔ ƒe server dzi ŋlɔŋlɔe ko nye mɔ si dzi nàte ŋu asi le esia ŋu.

**ZGo ƒe dɔwɔwɔ nyanyui, 29 July 2026.** ZGo ƒe backend si le api.zgo.cash la tsɔ HTTP 503 ɖo endpoint sia endpoint ŋu le esime wokpɔ ɖe axa sia ŋu. Woɖe project la asi le eme o, eye eŋlɔla la wɔ dɔ le hadomea me le ɣleti sia me, gake kpɔe be dɔa le edzi hafi nàlɔ ɖe eŋu.

## Tsɔ ɖoɖoɖo kpɔ mɔwo

[[

### Nukae nye kaɖe ƒe gɔmeɖeɖe

- **Custody** nye ne processor la lé wò ZEC ɖe asi. Ne menye asikplɔ-dzralá o la, wò ga yi gakotoku si nàwɔ ɖoɖo na.
- **Shielded ZEC** nye ne wòate ŋu axɔ ga le gaƒuƒoƒo ɣaɣla me. Nuwo ƒe ʋuʋuɖi ko gɔme nye be ga la kple gaɖoƒe ƒe dzesiwo le ga ƒuƒoƒo ƒe ɖoɖonu dzi na amewo katã.
- **Self-host** nye ne wòate ŋu awɔ software la le wò ŋutɔ ƒe server dzi, ame aɖeke menɔa mia dome o.
- **Merchant fee** me xɔa Zcash ƒe network adzɔ si ame aɖe ɖoa ɖe asi le nu sia nu me o.

Ne provider la meɖe nu aɖe fia ɖe go o la, woŋlɔ be "not stated" alo "not documented", eye womeŋlɔ nya aɖe tso susu nu o. Esia menye "no" gɔme o.

## [CipherPay](https://www.cipherpay.app)

*Xɔ Zcash le minitiwo me, menye asikplɔ-dzralá o, nu aɖeke si le wòƒe amewo ŋu o, ame aɖeke menɔ mia dome o.*

Èna CipherPay nukpɔsafui si le nukpɔɖeɖe ko, ale be fexexe yi ɖe wò ŋutɔ ƒe gakotoku me, eye eŋeɖea ga ɖe asi o. Etsɔ gaɖoƒe yeye wɔa invoice ɖe sia ɖe.

Orchard ko. Sapling alo nuwo ƒe ʋuʋuɖi ƒe kpekpeɖeŋu aɖeke mele eme o, togbɔ be repository ƒe README la yɔ Sapling hã.

Wòna 1% le fexexe ɖe sia ɖe ŋu, eye wòna naneke o ne èwɔe le wò ŋutɔ ƒe server dzi. Nu sia nu le open source me, abe Rust binary si zã SQLite kple alo Docker image ene. KYC meli o, eye asiwoƒe amewo mehiã account o.

Integrationwo kpe ɖe Shopify, WooCommerce, REST API, checkout si woŋlɔ le ame bubu ƒe server dzi, fexexe ƒe linkwo, kple QR si wozã le asitɔ ƒe núƒe ŋu.

Nya eve si wòle be nàbu ŋu. Wodze egɔme le February 2026, eye security audit si woɖe ɖe go me la meli o. Eye le hosted tier la, operator la lé wò nukpɔsafui, ale be ate ŋu akpɔ wò fexexe. Ne èwɔe le wò ŋutɔ ƒe server dzi la, èɖe asi le esia ŋu. Fexexe siwo ɣaɣla hã nuwuwu le wo ŋu, eya ta ne wòdi ga ŋu agatrɔ la, asiwoƒe ame la ana wò gaɖoƒe ƒe dzesi.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server nye cryptocurrency fexexe ƒe processor si le open source me, eye wòŋlɔe ɖe wò ŋutɔ ƒe server dzi.*

Esi wòle asiwò ŋutɔ la nye mɔ si dzi wòƒe ga le dedie. Eƒe gakotoku backend la kpɔa nuwo ko, eye meɖoa seed alo secret key aɖeke ɖe asi o, eya ta server si wokpɔ ge la hã mate ŋu asã wò ga o.

Ɖoɖonu ɣaɣla ko, si kpe ɖe Sapling, Orchard kple Unified Addresses ŋu. Transparent mɔ vɔ̃ɖi aɖeke meli o, eya ta mèɖo ŋu ɖe eŋu o.

Ne èdi be nàte ŋu asɔe la, wòhiã be nàtsɔ btcpay-zcash Docker fork le feat/zec branch me, kple nukpɔsafui si woɖe tso gakotoku aɖe me abe Zkool alo Zingo ene. Le gɔmedzedzea me la, eƒoa nu kple lightwalletd si le didiƒe, alo àte ŋu awɔ Zebra kple lightwalletd le wò ŋutɔ ƒe server dzi.

Nuŋlɔɖi ɖeka si nèhiã be nànyae nye be: plugin la zãa Zcash gakotoku ɖeka na asitsalawo katã le instance ɖeka me, eye mele be nàzãe le server si miaƒo kpe ɖe edzi o. Wole dɔ wɔm ɖe gakotoku siwo woɖo ɖe asitsala ɖesiaɖe ŋu.

Software la ŋutɔ meɖoa adzɔ aɖeke o. Èɖoa Zcash ƒe network adzɔ kple wò hosting ƒe agba.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment processor si wotsɔ na online asitɔwo, si wòate ŋu awɔ le wò ŋutɔ ƒe server dzi abe Docker container ene, alo atsɔ ade eme abe Rust crate ene.*

Processor si le free kple open-source (MIT), si Andrew Arnott wɔ, ame si zãe xɔ geɖe le eƒe app ŋutɔ me.

Eŋeɖea Incoming Viewing Key (UIVK) ko ɖe asi. Ete ŋu kpɔa fexexe siwo va, gake mate ŋu asã wò ga o, eya ta server si wokpɔ ge hã mate ŋu atsɔ wò ga aɖe afii o. Key la nɔa wò ŋutɔ ƒe server dzi, eya ta company aɖeke mekpɔa wò fexexe o.

Checkout ɖe sia ɖe xɔa gaɖoƒe ƒe dzesi yeye si wɔna dɔ le Sapling kple Orchard dzi, eye menɔ transparent gaɖoƒe aɖeke o. Fexexe yi ɖe wò ŋutɔ ƒe gakotoku me.

Adzɔ aɖeke mele eme o, account meli o, eye zãzã ƒe mita mele eme o. Èɖoa Zcash ƒe network adzɔ kple wò hosting ƒe agba.

Wò ŋutɔ ƒe server dzi ko: container Docker ɖeka, alo crate Rust si wòatsɔ ade app si wòzã xoxo me. Etsɔ chain la xɔa tso lightwalletd server si nàtia me, eya ta full node mehiã wò o.

Wòƒe software ɖoɖo ŋuŋɔŋlɔ hiã, menye plugin ko o. Wò website biaa dɔwɔwɔ la be wòana fexexe ƒe gaɖoƒe ƒe dzesi kple QR code le checkout, eye dɔwɔwɔ la gblɔa na wò website le signed webhookwo me ne ga va. Npm client le asiwò na JavaScript kple TypeScript backendwo, eye open-source [demo store](https://github.com/nerdcash/zcash-payment-demo-store) si nàte ŋu asrɔ̃ tso eme hã le asiwò. Shopify alo WooCommerce plugin aɖeke meli o, eya ta wòle be wòakpɔ ŋusẽ le wò website ƒe kɔda ŋu, alo mɔ̃ ƒe ɖoɖoŋlɔla si le ŋusẽ sia ŋu.

Nya si wòle be nàbu ŋu. Eya nye yeyea: repository la dze egɔme le June 2026, npm client la le version 0.1, tagged release aɖeke meɖe go haɖe o, eye security audit si woɖe ɖe go me la meli o. Eƒe API me login aɖeke mele eŋu o, eya ta ɖe wò private network me, eye mèɖe eŋu ɖe internet dzi gbeɖe o. Eye abe fexexe ɣaɣla ɖe sia ɖe ene la, ne wòdi ga ŋu agatrɔ la, asiwoƒe ame la ana wò gaɖoƒe ƒe dzesi.

**Wokpɔe mlɔetɔ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo nye fexexe ƒe electronic platform si tsɔa ga tso wòƒe asiwoƒe amewo gbɔ va wò gbɔ tẽ, ame bubu aɖeke menɔ mia dome o.*

Checkout si wòwɔna le browser me, eya ta laptop, tablet alo phone ate ŋu azu checkout. WooCommerce plugin kple REST API hã le asiwò. Vergara Technologies wɔe eye Zcash Community Grants na ga tso eme, esi kpe ɖe tso zcashd yi Zebra la hã ŋu.

Ga tso asiwoƒe ame la gbɔ yi wò gakotoku me tẽ, ame aɖeke menɔ mia dome o.

Wòwɔ dɔ le ɣaɣla ŋu, si kpe ɖe Sapling kple Orchard ŋu to Unified Addresses dzi, eye edze ZIP 321 ŋu. Nyatakaka yeye aɖeke si le asiwò meɖe fia be eƒo nu kple gaɖoƒe ƒe dzesi siwo ʋu o, eya ta axa sia megblɔa egbe be eƒo nu kple wo o.

Mèate ŋu aŋlɔe ɖe wò ŋutɔ ƒe server dzi o. ZGo wòna Zcash infrastructure na wò, eye meɖe mɔfiame aɖeke na dɔwɔwɔ la ŋu o. Eƒe source le maintainer la ŋutɔ ƒe Git server dzi, gake GitLab ƒe copy si amewo kpɔna zi geɖe nye mirror si megbee tso 2022.

Emeɖi free hã o. ZGo dzraa prepaid sessionwo, eye wòhiã Pro session na WooCommerce, gake pricing page la mese le asiwò fifia o, eya ta womeŋlɔ ɣeyiɣi ƒe asixɔxɔ aɖeke le afi sia o.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa nye fexexe ƒe ɖoɖonu si na asiwoƒe amewo zãa digital assetwo, si kpe ɖe Zcash ŋu, le dɔdzikpɔƒewo le gakotoku si menye ame bubu ƒe asi me o.*

Flexa menye checkout gateway o, eya ta menye mɔ si atsɔ aɖɔli ɖɔli kple nu bubuwo le afi sia o. Asiwoƒe ame la ʋua Flexa-enabled gakotoku abe Zodl ene, ɖea code ɖeka-zãɖe-fia, eye dɔdzikpɔla la ɖea scan ɖe eŋu. ZEC invoice alo e-commerce plugin aɖeke mele eme o.

Asiwoƒe ame la léa eƒe ga ŋutɔ va se ɖe ɣeyiɣi si wòɖoa fexexe. Wò abe asitɔ ene la, méxɔa ZEC o. Flexa ɖea fexexe na wò le ga si nàtia me, eya ta wo ŋutɔ ɖoa crypto ƒe akpa dzi.

Flexa ŋutɔ ƒe nyatakaka gblɔ be Zcash ƒe integration la wɔ fexexe kple ZEC siwo ɣaɣla. Gaɖoƒe ƒe dzesi siwo dzi Flexa xɔna ga la, meɖe fia ɖe afi aɖeke o.

Adzɔa nye 1% le fexexe ɖe sia ɖe ŋu, conversion kple ga léɖe asi hã le eme, eye meɖoa ga bubu aɖeke o.

Ewɔa dɔ le United States, eye tso July 2026 la, le SEPA ƒe nutome kple anyigbawo 37 hã. Menye nya si le asiwò me be wòate ŋu azã ZEC le Europe o.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments nye crypto fexexe ƒe gateway si na asitɔwo xɔa Zcash payments kple nuwɔna na ame bubuwo bɔbɔe.*

Kpekpeɖeŋu aɖeke mele ga ɣaɣla ŋu o. Woƒe mɔfiame la gblɔ be nàɖo transparent gaɖoƒe ƒe dzesi na Zcash, eye ZEC ko nye ga si wogblɔ tsoe be nàwɔe ale. Fexexe ɖe sia ɖe si wòxɔ la le ga ƒuƒoƒo ƒe ɖoɖonu dzi na amewo katã.

Le gɔmedzedzea me la menye asikplɔ-dzralá o. Woƒe FAQ gblɔ be womeɖoa ga ɖe asi o, eye womeɖoa private keywo ɖe asi kpɔ o. Ga si wòate ŋu aɖo ɖe asi le custody me hã le eme, eya ta kpɔ wò account ɖoɖo ne èle be nànyae.

Adzɔa nye 0.5% ne èɖoa fexexe tẽ, alo 1% ne èzã ga menye ɖeka o, rate si wotsɔ ta ɖe edzi, alo "adzɔ la ɖoa user", kple network adzɔwo dzi.

Ewɔa dɔ le xexeame katã, esi mɔa meɖe asi le eŋu o. KYC mehiã wò hafi nàte ŋu axɔ crypto fexexe o, gake wòhiãe hafi nàɖe fiat ga.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio nye cryptocurrency fexexe ƒe gateway si ɖe Zcash ƒe kpekpeɖeŋu ɖe eƒe nyatakaka me. Wode fexexe ƒe dɔwɔwɔ ɖe asi fifia; kpɔ nyatakaka si ɖo ŋkeke le etsɔ.*

> **Wode fexexe ɖe asi — wokpɔe 12 November 2026.** Plisio ƒe [homepage](https://plisio.net/) gblɔ be wode ga siwo yina kple siwo trɔna ɖe asi enumake le esime wòwɔa dɔ be wòatrɔ. Bia provider la hafi nàɖo ga. Eƒe Zcash-ŋutɔ ƒe axa tsɔa 404 trɔ fifia; esia meɖee fia be woɖe ZEC le eŋu o. Wokpɔ adzɔ, ga léɖe asi, kple gaɖoƒe ƒe dzesi ƒe nyatakakawo le 29 July 2026, eye womete ŋu kpɔ wo mlɔ o.

Bu eŋu be wò nye asikplɔ-dzralá. Plisio ƒe marketing gblɔ be menye asikplɔ-dzralá o, gake wo ŋutɔ ƒe kpekpeɖeŋu axawo gblɔ be ga le platform la me, eye wodea ga ɖe cold storage me, eye mɔ aɖe le asiwò be nàɖe ga la. Womete ŋu ɖo alesi menye asikplɔ-dzralá o la ƒe nya la dzi o.

Plisio meɖe ɣeyiɣi aɖeke fia be yeh zãa Zcash gaɖoƒe ƒe dzesi ka o, eya ta bu eŋu be eƒe nuwo ƒe ʋuʋuɖi le eŋu hafi ame aɖe ɖe eŋu nu bubu.

Gakotoku la le free, gateway kple API ƒe asixɔxɔ nye 0.5%, eye White Label nye 1.5%. White Label nye woƒe dɔwɔwɔ si woŋlɔ le ame bubu ƒe server dzi si wotrɔ eƒe ŋkɔ, menye dɔwɔwɔ si wòŋlɔ ɖe wò ŋutɔ ƒe server dzi o.

KYC mehiã wò hafi nàxɔ fexexe o, eye womeɖe xɔse ƒe nutome aɖeke ƒe ŋkɔ ɖe go o.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay nye cryptocurrency fexexe ƒe platform si kpe ɖe Zcash payments ŋu.*

Binance gbea asi le ZEC siwo wotsɔ tso gaɖoƒe siwo ɣaɣla me la ŋu. Esia ƒe gbeɖeɖe nye ta si wotsɔ wɔ TEX gaɖoƒewo.

Eya katã le asikplɔ-dzralá ƒe asi me. Fexexe ɖoa le Binance Pay gakotokuwo dome le ɖoɖonu dzi o, eye wòhiã be wòaxɔ Binance account si wotsi kpekpe ɖe edzi.

Gakotoku ɖeka me fexexe yi bubu me le free, asitɔ ƒe gaɖeɖe la nye 0.8%, eye 5 USD nye afɔɖeɖe ƒe sɔsɔe, eye Mini Program asitɔwo ɖoa 1%.

Kpɔ ne woate ŋu azãe le teƒe si nèle la hafi nàɖo ɖe eŋu. Binance Pay mewɔa dɔ le nutome kple dɔwɔƒe aɖewo me o, ZEC ɖe asi le eƒe nuwo ŋu na France, Spain, Italy kple Poland ƒe zãlawo tso 2023, eye dɔwɔwɔ le EEA la hã do fu le MiCA ta.

**Wokpɔe mlɔetɔ:** 2026-07-29

## Mèxɔa ZEC fifia o

Míŋlɔ wo eve sia le afisia xoxo. Wokpɔ provider ɖe sia ɖe ƒe ga ƒe ŋkɔwo ƒe list si le dɔwɔwɔ me le 29 July 2026, eye Zcash meka o le wo eve sia ƒe listwo me fifia.

**CoinPayments** meɖe ZEC fia le eƒe v2 coin list, eƒe legacy list, alo eƒe live currencies API me o, eye eƒe Zcash nyati la trɔ yi homepage dzi fifia.

**CoinGate** meɖe ZEC fia le eƒe ga siwo wòxɔ ƒe axa alo eƒe API si le ame sia ame gbɔ o. Womegblɔ be woɖe ga la le eŋu o, eya ta ta kple ɣeyiɣi la menya o.

Ne ɖeka le wo dome trɔna tsɔ Zcash va la, tsɔe kpe ɖe eme ake, eye nàtsɔ ɣeyiɣi yeye si wokpɔe ɖo.

## Ale si nàwɔ axa sia ŋu be wòanye nyateƒe

Gaɣaɣla coinwo ƒe kpekpeɖeŋu trɔna, eya ta axa sia dzi kpɔa ɖe eƒe kpɔkpɔ mlɔetɔ ŋu. Ne èkpɔe la:

1. Ɖo kpɔ ganyawo ƒe ŋkɔwo ƒe xexlẽdzesi alo API si provider la ŋutɔ wɔ. Third-party xexlẽdzesiwo tso nyateƒe me le processor eve siwo wóɖe ɖa le etame la siaa ŋu.
2. Ɖo kpɔ gaɖoƒe ƒe dzesi siwo wɔna le Zcash la dzi. "Supports Zcash" la gɔme nye gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi la xɔa ko.
3. Ɖo verified ŋkekea ɖoɖo le tafea kple provider la ƒe akpa me.
