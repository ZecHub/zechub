<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ɖɔɖoɖoŋlɔlaawo

Mɔ 8 siwo dzi amedzraláwo ate ŋu axɔ ZEC, woato wo dome. Womlé eme ɖe ame siwo na wo la ƒe ŋɔŋlɔdzɔgbawo kple API me le **2026 ƒe Dzove 29**. Gakɔwo ƒe ɣaɣla kpekpeɖeŋu trɔna zi geɖe, eye nàkpɔe ɖa le amedzralá la ƒe ŋɔŋlɔdzɔgbawo dzi hafi nàkpe ɖe eŋu.

## Afikae nàtia

Ne ɣaɣla kple ŋusẽ le asi na wò la, zã **BTCPay Server**, **CipherPay** si wò ŋutɔ ɖo ɖe wò asime, alo **Zcash Payment Service** ne àte ŋu atsɔ kɔda sue akpe ɖe wò wɛbsaitia ŋu. Wo katã ɣaɣla, womɔ ɖe asi na ameawo, eye womlé ga ɖe wò ta o.

Ne wòle fexexe le atikeƒe me, ke menye online o la, zã **Flexa**.

Ne gateway si wotsɔ ɖo ɖe ame bubu ƒe teƒe, eye fexexe siwo nuwo ƒe ʋuʋuɖi mewɔa vi o la, zã **NOWPayments**. **Plisio** ɖe fexexe nu ɖa (kpɔ ŋkɔɖoɖo si le eƒe nyatakaka me le esi dzi), eye ta la, mètsia eŋu azã fifia o.

Nyateƒe ɖeka si wòle be nàgblɔ ake: fexexe ƒe ɖoɖoɖo siwo ɖea nuwo ƒe ʋuʋuɖi ko la, wogblɔ fexexe ɖesiaɖe ƒe ga xexlẽme kple gaɖoƒe ƒe dzesi ɖe ga ƒuƒoƒo ƒe ɖoɖonu dzi. Eye ne wòzã gateway si ɖo ɖe ame bubu ƒe teƒe, ke menye asikplɔ-dzralá o la, èna wò nukpɔsafui na ame si le edzi ŋu, ale be dɔwɔla la ate ŋu akpɔ wò fexexe gɔ̃ hã ne mate ŋu atsɔe awɔ dɔ o. Wò ŋutɔ ɖoɖo ɖe asi me koe ate ŋu aɖe wò ɖa le esia me.

**ZGo ƒe dɔwɔwɔ ŋkuɖoɖo, 2026 ƒe Dzove 29.** ZGo backend si le api.zgo.cash la ɖo HTTP 503 ɖe endpoint ɖesiaɖe dzi esi wole axa sia me ŋku ɖom. Dɔa medzɔ ɖe eme o, eye eƒe dɔwɔla kpɔa dɔ wɔwɔ le ha me le ɣleti sia me, gake kpɔe ɖa be dɔa le edzi hafi nàɖo ŋu ɖe eŋu.

## Tsɔ Ɖoɖoawo Sɔ

[[

### Ale si nàxɔ nya le nudzɔdzɔwo ŋu

- **Asikplɔ** nye be dɔwɔla la lé wò ZEC alo mele eƒe asi me o. Ne asikplɔ-dzralá mele eŋu o la, ekema ga la yina gakotoku si wò ŋutɔ ɖuɖua.
- **ZEC** nye be wò ate ŋu axɔ ga ɖe ɣaɣla gaƒuƒoƒo me. Ne nuwo ƒe ʋuʋuɖi ko la, ekema ga xexlẽme kple gaɖoƒe ƒe dzesiwo le ga ƒuƒoƒo ƒe ɖoɖonu dzi xaa.
- **Wò ŋutɔ ɖo ɖe asi me** nye be wò ate ŋu aɖo software la ɖe wò ŋutɔ ƒe teƒe, ame aɖeke mele dɔwɔwɔ me le wo dome o.
- **Amedzralá ƒe adzɔ** meɖea Zcash ƒe adzɔ si ame aɖe ƒoa na ga ƒuƒoƒo ƒe ɖoɖonu me le esia me o.

Ne dɔwɔla la megblɔ nu aɖeke ɖe dzesi aɖe ŋu o la, woŋlɔ be "megblɔ o" alo "meŋlɔ ŋu o" eye womede dzɔdzɔme o. Esia menye "ao" ene o.

## [CipherPay](https://www.cipherpay.app)

*Xɔ Zcash le ɣeyiɣi kpui aɖe me, asikplɔ-dzralá o, ga xɔlawo ƒe nyatakaka aɖeke mele o, ame aɖeke mele wo dome o.*

Èna CipherPay nukpɔsafui si wòate ŋu akpɔ nu ko, ale be fexexeawo yina ɖe wò ŋutɔ ƒe gakotoku me eye egaméa ga ɖe asi o. Etsɔ gaɖoƒe ƒe dzesi yeye zãna invoisi ɖesiaɖe.

Orchard ko. Sapling alo nuwo ƒe ʋuʋuɖi ƒe kpekpeɖeŋu mele eme o, togbɔ be repository ƒe README ŋɔŋlɔ la yɔ Sapling hã.

Eƒe adzɔ nye 1% le fexexe ɖesiaɖe ŋu, eye ne wò ŋutɔ ɖo ɖe asi me la, adzɔ aɖeke mele o. Woɖo eƒe nuwo katã ɖe asi na ameawo, eye wòate ŋu azãe abe Rust binary kple SQLite ene alo abe Docker dzesi ene. KYC mele o, eye ga xɔlawo mehiã account o.

Wòate ŋu akpe ɖe wo ŋu kple Shopify, WooCommerce, REST API, checkout si wotsɔ ɖo ɖe ame bubu ƒe teƒe, fexexe ƒe kadodo, kple QR si azã le teƒe dzi.

Nudzɔdzɔ eve si wòle be nàbu ŋu. Wodze egɔme le 2026 ƒe Dzove me, eye wometsɔ ŋɔŋlɔdzɔgbawo ƒe nyatakaka aɖeke ɖe mɔ̃ nyawo ɖoɖo me o. Eye ne wòzã dɔwɔwɔ ƒe teƒe si wotsɔ ɖo ɖe ame bubu ƒe teƒe la, dɔwɔla la lé wò nukpɔsafui, ale be wòate ŋu akpɔ wò fexexeawo. Ne wò ŋutɔ ɖo ɖe asi me la, èɖea esia ɖa. Fexexe ɣaɣla hã megatrɔa o, eye esi be wòlé gakɔxɔla ƒe gaɖoƒe ƒe dzesi atsɔ ado ga la.

**Wokpɔe mlɔ̃:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server nye gaƒuƒoƒo ƒe fexexe ɖoɖoŋlɔ software si wotsɔ ɖo ɖe asi me, eye wò ŋutɔ ate ŋu adɔe.*

Esia nye nu si wòate ŋu axɔ ɖe asikplɔ ŋu la ƒe ŋusẽtɔ. Eƒe gakotoku backend nye si wòate ŋu akpɔ nu ko, eye meɖea seed alo secret key ɖe asi o, ale be server si wotu nu le eme hã mate ŋu atsɔ wò ga awɔ dɔ o.

Sapling, Orchard kple Unified Addresses katã kpe ɖe ɣaɣla me. Nuwo ƒe ʋuʋuɖi ƒe mɔ aɖeke mele o, eye mèɖoa wo ŋu be woaɖo ɖe esi ŋu o.

Be nàɖo eŋu la, wòhiã btcpay-zcash Docker fork le feat/zec branch dzi, kple nukpɔsafui si woɖe ɖa tso gakotoku aɖe me abe Zkool alo Zingo ene. Le teƒe si woɖo ɖe eme la, etsoa nya kple lightwalletd si le teƒe bubu, alo wò ŋutɔ ate ŋu aɖo Zebra kple lightwalletd.

Mɔxɔxɔ ɖeka si wòle be nànya ŋu: plugin la zã Zcash gakotoku ɖeka na atikeƒe ɖesiaɖe le instance ɖeka me, ale be mèzãe le server si ame bubuwo hã zã o. Wole dɔ wɔm be woawɔ gakotoku na atikeƒe ɖesiaɖe.

Software la ƒe adzɔ mele o. Wòɖea Zcash ƒe adzɔ na ga ƒuƒoƒo ƒe ɖoɖonu kple wò nu si woxɔ na hosting.

**Wokpɔe mlɔ̃:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment ƒe dɔwɔwɔ ɖoɖo si wotsɔ ɖo ɖe asi me na online amedzraláwo, eye wozãe abe Docker container ene alo woɖe eme abe Rust crate ene.*

Dɔwɔwɔ ɖoɖo si woɖo ɖe asi na ameawo (MIT), Andrew Arnott wɔe, ame si zãnae hã le eƒe app me na fexexe nyateƒetɔwo.

Elé incoming viewing key ko (UIVK) ɖe asi. Ete ŋu akpɔ fexexeawo wòva, gake mate ŋu atsɔ wo awɔ dɔ o, ale be server si wotu nu le eme hã mate ŋu atsɔ wò ga aɖo teƒe bubu o. Fui la le wò ŋutɔ ƒe server dzi, ale be dɔwɔla aɖeke mekpɔa wò fexexeawo o.

Checkout ɖesiaɖe ŋu gaɖoƒe ƒe dzesi yeyea si wɔ Unified Address kple Sapling kple Orchard receivers eye menye nu si ʋu ɖe ameawo ŋkume o. Fexexeawo yina ɖe wò ŋutɔ ƒe gakotoku me.

Adzɔ aɖeke, account aɖeke, alo zãzã ƒe xexlẽme aɖeke mele o. Wòɖea Zcash ƒe adzɔ na ga ƒuƒoƒo ƒe ɖoɖonu kple wò hosting.

Wò ŋutɔ ɖo ɖe asi me ko: Docker container ɖeka alo Rust crate si le app si wòzãna xoxo me. Etsɔ nya le ɖoɖonu la me tso lightwalletd server si wòtia, ale be mèhiã ɣaɣla dzesi ŋɔŋlɔ blibo o.

Be nàɖoe ɖe eme la, kɔda wɔwɔe wòhiã, menye plugin o. Wò wɛbsaiti bi dɔwɔwɔa be wòana fexexe ƒe gaɖoƒe ƒe dzesi kple QR code le checkout, eye dɔwɔwɔa gblɔna na wò wɛbsaiti le webhook siwo wotsɔ ŋɔŋlɔ ƒe asixɔxɔe dzi be ga la va. Npm client li na JavaScript kple TypeScript backends, kple [demo atikeƒe](https://github.com/nerdcash/zcash-payment-demo-store) si wòate ŋu atsɔ akpe ɖe eŋu. Shopify alo WooCommerce plugin mele o, ale be wòhiã be wòli wò wɛbsaiti ƒe kɔda dzi, alo mɔ̃ ƒe ɖoɖoŋlɔla si li eŋu.

Nudzɔdzɔ si wòle be nàbu ŋu. Eya nye yeye: repository la dze egɔme le 2026 ƒe Dzama me, npm client la le version 0.1, woŋlɔ release aɖeke ɖe teƒe o, eye ŋɔŋlɔdzɔgbawo ƒe nyatakaka aɖeke meɖo mɔ̃ nyawo ɖoɖo ŋu o. Eƒe API mele login aɖeke si ye ŋutɔe o, ale be nàlé eɖe internet ŋu o, eye mètsɔe ɖo internet dzi gbeɖe o. Eye abe fexexe ɣaɣla bubu ɖesiaɖe ene la, wòhiã be gakɔxɔla la ana wò gaɖoƒe ƒe dzesi be nàɖe ga la ɖa.

**Wokpɔe mlɔ̃:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo nye elektronik fexexe ƒe platform si wɔa dɔ tso wò ga xɔla dzi va ɖe wò gbɔ, ame bubu aɖeke mewɔa dɔ le wo dome o.*

Nye ga xɔxɔƒe si wòzãna le browser me, ale be laptop, tablet alo telefon ate ŋu azu checkout. WooCommerce plugin kple REST API hã li. Vergara Technologies wɔe, eye Zcash Community Grants na ga ɖe eŋu, kpe ɖe esi wosi tso zcashd yi Zebra hã.

Ga la tsoa ga xɔla la gbɔ va ɖe wò gakotoku me, ame aɖeke mele wo dome o.

Ɣaɣla, Sapling kple Orchard kpe ɖe eŋu to Unified Addresses me, eye edea ZIP 321 dzi. Nyatakaka si le teƒe si wòate ŋu aka ɖe eŋu fifia la megblɔ be wòwɔ nuwo ƒe ʋuʋuɖi ƒe gaɖoƒe ƒe dzesiwo o, ale be axa sia megblɔe azɔ o.

Mèate ŋu aɖoe ɖe asi me nyateƒee o. ZGo ɖoa Zcash infrastructure na wò, eye meɖea mɔfiame aɖeke ɖe dɔwɔwɔ ŋu o. Woɖo eƒe source public le dɔwɔla la ŋutɔ ƒe Git server dzi, gake GitLab si ame geɖewo kpɔna la nye 2022 mirror si dzɔƒo.

Eƒe ŋusẽ mele free hã o. ZGo ʋla prepaid sessions, eye ehiã be nàxɔ Pro session na WooCommerce, gake woŋlɔ be adzɔ ƒe axa la mekpɔa dzɔ o fifia, ale be womeŋlɔ ga xexlẽme aɖeke le afisia o.

**Wokpɔe mlɔ̃:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa nye fexexe ƒe ɖoɖonu si ɖea mɔ na ga xɔlawo be woazã dɔwɔnuwo le digital me, kpe ɖe Zcash hã, le atikeƒe me, tsoa gakotoku si ameawo ŋutɔ ɖuɖua.*

Flexa menye checkout gateway o, ale be menye ɖɔli ɖɔli na nudzɔdzɔ bubuwo o. Ga xɔla la ʋua Flexa-enabled gakotoku abe Zodl ene, ɖea kɔda si wozãna ɖe ɣeyiɣi kpui aɖe me fia, eye atikeƒe la ʋɔnae. ZEC invoisi alo e-commerce plugin mele o.

Ga xɔla la lé eƒe ga ŋutɔwo ɖe asi va se ɖe ɣeyiɣi si wòƒoa fexexe la. Wò abe amedzralá ene mèxɔa ZEC o. Flexa na wò ga le gaɖoɖo si wòtia me, ale be woawo koe kpɔa ga ƒe ƒoƒo la.

Flexa ŋutɔ ƒe ŋɔŋlɔdzɔgblɔ la gblɔ be Zcash kpekpeɖeŋu la nye fexexe kple ZEC ɣaɣla. Gaɖoƒe ƒe dzesi siwo Flexa xɔna la, woŋlɔ wo ɖe teƒe aɖeke o.

Adzɔ nye 1% le fexexe ɖesiaɖe ŋu, eye etsa ga ƒe trɔtrɔ kple asikplɔ kpe ɖe eŋu le adzɔ bubu aɖeke manɔ eme o.

Ewɔa dɔ le United States, eye tso 2026 ƒe Dzove me la, le SEPA ƒe nuto kple nutoawo 37 me hã. Woŋlɔ be wòate ŋu azã ZEC le Europe o.

**Wokpɔe mlɔ̃:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments nye gaƒuƒoƒo ƒe fexexe gateway si ɖea mɔ na amedzraláwo be woaxɔ Zcash payments kple nunana bɔbɔe.*

Ɣaɣla ƒe kpekpeɖeŋu aɖeke mele o. Woƒe mɔfiame gblɔ na wò be nàɖo gaɖoƒe ƒe dzesi si ʋu ɖe ameawo ŋkume na Zcash, eye ZEC koe woyɔ le mɔ sia nu. Fexexe ɖesiaɖe si wòxɔ la le ameawo ƒe ŋkume le ga ƒuƒoƒo ƒe ɖoɖonu dzi.

Le teƒe si woɖo ɖe eme la, asikplɔ-dzralá o. Woƒe FAQ gblɔ be womeɖea ga ɖe asi o, eye womeɖea private keys ɖe asi gbeɖe o. Asikplɔ ga ƒe balance hã li, ale be kpɔ wò account ƒe settings ne èdi be nàkpɔe ɖa.

Adzɔ nye 0.5% na fexexe si wòɖo tẽ, alo 1% na fexexe si wotsɔ gaƒuƒoƒo yeye, adzɔ si megbɔna o, alo "adzɔ si ga xɔla ƒoa" zã, kpe ɖe ga ƒuƒoƒo ƒe adzɔwo ŋu.

Ewɔa dɔ le xexeme katã, negbe afi si se meganae o. KYC mehiã na wò be nàdze gaƒuƒoƒo xɔxɔ me o, ke boŋ wòhiã ne wòle fiat ƒe dɔ wɔm.

**Wokpɔe mlɔ̃:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio nye gaƒuƒoƒo ƒe fexexe gateway siŋlɔ be ekpe ɖe Zcash ŋu. Wole fexexe dɔwɔwɔ ɖe asi fifia; kpɔ nyatakaka si wotsɔ ɣeyiɣi ŋu le etsɔme.*

> **Fexexe ɖe asi — womlé eme 2026 ƒe Dzove 12.** Plisio ƒe [homepage](https://plisio.net/) gblɔ be wole fexexe siwo woxɔna kple siwo wotsɔna ɖe asi le ɣeyiɣi kpui aɖe me, esi wole dɔ wɔm be woagbugbɔe ɖo dɔwɔwɔ me. Bia amedzralá la hafi nàɖo ga ɖe wo gbɔ. Eƒe Zcash-ŋutɔ ƒe axa ɖo 404 fifia; esia megblɔ be woɖe ZEC ɖa o. Woɖo ŋku ɖe adzɔ, asikplɔ kple gaɖoƒe ƒe dzesi ƒe nyatakaka si le etsɔme la ŋu mlɔ̃ le 2026 ƒe Dzove 29, eye woméɖe eme kpɔ o.

Bu eŋu abe asikplɔ-dzralá ene. Plisio ƒe ŋɔŋlɔwo gblɔ be asikplɔ-dzralá mele eŋu o, gake eƒe mɔfiame ŋɔŋlɔwo gblɔ be wobua ga le platform dzi, wotsɔe ɖoa ɖe cold storage me, eye wole mɔfiame aɖe dzi ɖeɖe ga. Womekpɔe be asikplɔ-dzralá mele eŋu o la dzi kpɔɖeŋu aɖeke o.

Plisio megblɔa gaɖoƒe ƒe dzesi ƒe mɔ siwo wozãna le Zcash me o, ale be nàbu be nuwo ƒe ʋuʋuɖi wonazã, ne ame aɖeke mefia nu bubu o.

Gakotoku la nye free, gateway kple API ƒe adzɔ nye 0.5%, eye White Label nye 1.5%. White Label nye wòƒe ŋkɔ yeye ɖe dɔwɔwɔ si wotsɔ ɖo ɖe ame bubu ƒe teƒe ŋu, menye wò ŋutɔ ɖo ɖe asi me o.

KYC mehiã be nàxɔ fexexe o, eye wometsɔ nuto siwo wogbe ƒe ŋkɔwo ɖe teƒe o.

**Wokpɔe mlɔ̃:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay nye gaƒuƒoƒo ƒe fexexe platform si kpe ɖe Zcash payments ŋu.*

Binance gbea ZEC siwo tsoa gaɖoƒe si ɣaɣla la gbɔ la. Gbeɖe maŋlɔɖo la tae wòwɔ TEX addresswo.

Esi asikplɔ la le eme ɖe blibo. Fexexeawo yina ɖe off-chain tso Binance Pay gakotoku ɖeka me ayi bubu me, eye wòhiã be wòxɔ Binance account si woɖo ŋku ɖe eŋu.

Gakotoku ɖeka me tɔ bubu ƒe gaɖoɖoawo nye free, amedzralá ƒe gaɖoɖo adzɔ nye 0.8%, eye 5 USD koe wòate ŋu azɔ, eya ta maɖo 5 USD ɖe dzi o. Mini Program amedzraláwo ɖea 1%.

Kpɔe ɖa be woate ŋu azãe le wò nuto me hafi nàɖo ŋu ɖe eŋu. Wometsɔ Binance Pay ɖo le nuto kple dɔwɔwɔ aɖewo me o, ZEC ɖe wo le ame siwo le France, Spain, Italy kple Poland la ƒe zãzã me tso 2023, eye MiCA ta dɔwɔwɔ la drɔ le EEA.

**Wokpɔe mlɔ̃:** 2026-07-29

## Mewoxɔa azɔ ZEC o

Woŋlɔ amedzralá eve siawo ɖe axa sia dzi tsã. Wokpɔ amedzralá ɖesiaɖe ƒe ga ƒe ŋkɔwo ƒe ŋkɔŋlɔ ɖe online me le 2026 ƒe Dzove 29, eye Zcash mele wo eve siawo ƒe ŋkɔwo dome azɔ o.

**CoinPayments** meŋlɔ ZEC le eƒe v2 gaƒuƒoƒo ƒe ŋkɔwo me, eƒe ŋkɔwo ƒe xoxoa me, alo eƒe online currencies API me o, eye eƒe Zcash ŋɔŋlɔ la yi homepage dzi fifia.

**CoinGate** meŋlɔ ZEC le eƒe gaƒuƒoƒo siwo woxɔ ƒe axa dzi alo eƒe public API me o. Womeɖe nya aɖe tso woɖeɖe ɖa ŋu o, ale be mɔxɔxɔ kple ɣeyiɣi la menya wo o.

Ne woawo dometɔ aɖe gbugbɔ Zcash la, tsɔe kpe ɖe axa la ŋu ake kple ŋkɔdzesi si woɖo ŋku ɖe eŋu yeye.

## Be wòaxɔ nya nyuitɔ ɖe axa sia ŋu

Gakɔwo ƒe kpekpeɖeŋu trɔna, ale be axa sia nye nu si wotsɔ ŋkuɖoɖo mlɔ̃ xoxo ƒe dzɔdzɔme. Ne èle eŋu kpɔm la:

1. Kpɔ amedzralá la ŋutɔ ƒe ga ƒe ŋkɔwo ƒe axa alo API. Ŋkɔwo ƒe tsɔtsɔ ɖe ame bubuwo ƒe nyatakaka me la tso ɣeyiɣi xoxo, na amedzralá eve si woɖe ɖa le etsɔme la.
2. Kpɔ gaɖoƒe ƒe dzesi ƒe mɔ siwo wozãna Zcash. "Kpe ɖe Zcash ŋu" la, le ɣeyiɣi geɖe me, gblɔna be gaɖoƒe ƒe dzesi siwo ʋu ɖe ameawo ŋkume ko wozãna.
3. Trɔ ŋkɔdzesi si wokpɔ mlɔ̃ le table la kple amedzralá la ƒe akpa.
