<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ɖɔɖoɖoŋlɔwo

Mɔ 8 siwo dzi wòate ŋu axɔ ZEC abe asitsala ene, woƒo wo ɖe ɖokuiwo ŋu. Míekpɔ wo ɖe sia ɖe le wɔnɔla la ƒe ɖɔɖɔwo kple API ŋu le **2026 ƒe Dzove 29**. Nudzɔdzɔ ƒe ɣaɣla ƒe kpekpeɖeŋu trɔna zi geɖe, eyata kpɔe le wɔnɔla la ƒe ɖɔɖɔwo dzi hafi nàtsɔe akpe ɖe wò dɔ ŋu.

## Nukae wòana wò tia

Ne wòdi ɣaɣla kple ɖuɖuɖoƒe si sɔ gbɔ wu la, zã **BTCPay Server**, **CipherPay** si wòŋlɔ ɖe wò ŋutɔ ƒe server dzi, alo **Zcash Payment Service** ne wòate ŋu atsɔ kɔd aɖe akpe ɖe wò websaet ŋu. Wo katã ƒe nuwo ɣaɣla, wo ƒe kɔd le dɔme, eye womeɖoa ga ɖe wò ŋu o.

Ne wòdi be nàxɔ fexexe le asitsatsaƒe me, ke menye online o la, zã **Flexa**.

Ne wòdi gateway si wòƒo ɖe anyigba dzi, eye transparent fexexe sɔ na wò la, zã **NOWPayments**. **Plisio** ɖe fexexe nu (kpɔ ɣeyiɣi kple nyawo le eƒe nyatakakadzraɖoƒe si le ete la), eye ma ke meɖo eƒe ŋkɔ o fifia.

Nyateƒe aɖe si wòle be nàɖo ŋku edzi: ɖɔɖoŋlɔ siwo wɔa transparent fexexe ko la, wotsɔa fexexe ƒe ga dometɔwo kple gaɖoƒewo ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi. Eye ne gateway si wòƒo ɖe anyigba dzi la menye asikplɔ-dzralá o la, wòna wò nukpɔsafui, eya ta dɔwɔƒe la kpɔa wò fexexewo, gake mate ŋu azã wo o. Wò ŋutɔ nàɖo dɔwɔƒe la ɖe wò ŋutɔ ƒe server dzi koe ate ŋu ade asi le esia ŋu.

**ZGo ƒe dɔwɔwɔ ŋuti nyatakakadzraɖo, 2026 ƒe Dzove 29.** ZGo backend si le api.zgo.cash la trɔ HTTP 503 le endpoint ɖe sia ɖe dzi esi míekpɔ nyatakakawo le gbe sia me. Womeɖe dɔwɔƒe la ɖi o, eye eƒe amedɔwɔla wɔ dɔ le dukɔa me le ɣleti sia me, gake kpɔe be dɔwɔƒe la le dɔ wɔm hafi nàɖo ŋu.

## Tsɔ tiaɖoɖoawo ƒo ɖe ɖokuiwo ŋu

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0HVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBPcmNoYXJkIHZpYSBVbmlmaWVkIEFkZHJlc3NlcyJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQsIGZyZWUgaWYgc2VsZi1ob3N0ZWQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBLWUMsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9jaXBoZXJwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQyJ9LHsibmFtZSI6IkJUQ1BheSBTZXJ2ZXIiLCJocmVmIjoiaHR0cHM6Ly9naXRodWIuY29tL2J0Y3BheS16Y2FzaC9idGNwYXlzZXJ2ZXItemNhc2gtcGx1Z2luIiwiYW5jaG9yIjoiYnRjcGF5LXNlcnZlciIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCwgdmlldyBrZXkgb25seSJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBzaGllbGRlZCBvbmx5IChTYXBsaW5nLCBPcmNoYXJkLCBVQSkiXSxbIlNlbGYtaG9zdCIsIlllcywgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHbG9iYWwsIG5vIEtZQyJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9idGNwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9LHsibmFtZSI6IlpjYXNoIFBheW1lbnQgU2VydmljZSIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vbmVyZGNhc2gvemNhc2gtcGF5bWVudC1zZXJ2aWNlIiwiYW5jaG9yIjoiemNhc2gtcGF5bWVudC1zZXJ2aWNlIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCBpbmNvbWluZyB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcgYW5kIE9yY2hhcmQpIl0sWyJTZWxmLWhvc3QiLCJZZXMsIHNlbGYtaG9zdGVkIG9ubHksIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCJOb25lLCB5b3UgcGF5IG5ldHdvcmsgZmVlcyBvbmx5Il0sWyJSZWdpb25zIC8gS1lDIiwiTm8gYWNjb3VudCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMTEtMDEiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Iloi fSx7Im5hbWUiOiJaR28iLCJocmVmIjoiaHR0cHM6Ly96Z28uY2FzaC8iLCJhbmNob3IiOiJ6Z28iLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgU2FwbGluZyBhbmQgT3JjaGFyZCJdLFsiU2VsZi1ob3N0IiwiTm8sIGhvc3RlZCBzZXJ2aWNlIl0sWyJNZXJjaGFudCBmZWUiLCJQcmVwYWlkIHNlc3Npb24sIHByaWNlIG5vdCBwdWJsaXNoZWQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBLWUMgc3RhdGVkLCByZWdpb25zIG5vdCBzdGF0ZWQiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvemdvLXBycDItNDk3Njc5MDM5Yi53ZWJwIiwiaW5pdGlhbCI6IloifSx7Im5hbWUiOiJG bGV4YSIsImhyZWYiOiJodHRwczovL2ZsZXhhLmNvLyIsImFuY2hvciI6ImZsZXhhIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b21lciBzZWxmLWN1c3RvZHksIG1lcmNoYW50IHNldHRsZXMgaW4gZmlhdCJdLFsiU2hpZWxkZWQgWkVDIiwiQ3VzdG9tZXIgc3BlbmRzIHNoaWVsZGVkLCByZWNlaXZpbmcgc2lkZSBub3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjElIHBlciBwYXltZW50Il0sWyJSZWdpb25zIC8gS1lDIiwiVVMgYW5kIDM3IFNFUEEgY291bnRyaWVzLCBaRUMgaW4gRVUgdW5jb25maXJtZWQiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvZmxleGE tbWFyay5wbmciLCJpbml0aWFsIjoiRiJ9LHsibmFtZSI6Ik5PV1BheW1lbnRzIiwiaHJlZiI6Imh0dHBzOi8v bm93cGF5bWVudHMuaW8vc3VwcG9ydGVkLWNvaW5zL3pjYXNoLXBheW1lbnRzIiwiYW5jaG9yIjoibm93cGF5bWVudHMiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIGJ5IGRlZmF1bHQiXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCB0cmFuc3BhcmVudCBhZGRyZXNzIG9ubHkiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlLCBvciAxJSB3aXRoIGNvbnZlcnNpb24iXSxbIlJlZ2lvbnMgLyBLWUMiLCJHbG9iYWwgZXhjZXB0IHdoZXJlIHByb2hpYml0ZWQsIG5vIEtZQyB0byBzdGFydCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6IiIsImluaXRpYWwiOiJOIn0seyJuYW1lIjoiUGxpc2lvIOKAlCBwYXltZW50cyBzdXNwZW5kZWQiLCJocmVmIjoiaHR0cHM6Ly9wbGlzaW8ubmV0LyIsImFuY2hvciI6InBsaXNpbyIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Ale si wòaxɔ nɔnɔme dzi

- **Asikplɔ** nye be ɖɔɖoŋlɔ la le wò ZEC kpɔm loo. Ne menye asikplɔ-dzralá o la, ga la yina gakotoku si wò ŋutɔ le asikplɔm me.
- **ZEC ɣaɣla** nye be woate ŋu aɖo fexexe ɖe ɣaɣla pool me loo. Ne transparent ko la, ga dometɔ kple gaɖoƒewo le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi.
- **Wò ŋutɔ nàɖo dɔwɔƒe la ɖe server dzi** nye be wòate ŋu azã software la ŋutɔ, menye dɔwɔƒe aɖe nanye teƒe la o.
- **Asitsala ƒe adzɔ** meɖea Zcash ƒe network adzɔ si ame aɖe ɖoa le nɔnɔme ɖe sia ɖe me o.

Ne wɔnɔla aɖe meŋlɔ nu aɖe ɖe nyatakakadzraɖo me o la, ŋkɔa gblɔna be "womeŋlɔe o" alo "womeŋlɔe ɖe dɔme o", eye menye be míebu nɔnɔme aɖe o. Esia menye "ao" gɔme o.

## [CipherPay](https://www.cipherpay.app)

*Xɔ Zcash le miniti ʋɛ aɖewo me, menye asikplɔ-dzralá o, meɖoa nu tso wò tɔxɛawo ŋu o, ame aɖeke mele teƒe la o.*

Nàna CipherPay nukpɔsafui si wòate ŋu akpɔ nu ko, eya ta fexexe yi ɖe wò ŋutɔ ƒe gakotoku me, eye wòmeɖoa ga aɖeke ɖe asi o. Etsɔa gaɖoƒe yeye zã le invoice ɖe sia ɖe me.

Orchard ko. Sapling kple transparent kpekpeɖeŋu mele eme o, togbɔ be repository README la yɔna Sapling.

Fexexe ɖe sia ɖe ƒe adzɔe nye 1%, eye wòmeɖoa ga aɖeke o ne wò ŋutɔ nàɖo dɔwɔƒe la ɖe server dzi. Nu blibo la le dɔme, abe Rust binary kple SQLite alo abe Docker image ene. KYC mele eme o, eye asitsalaawo mele be woaxɔ account o.

Kpekpeɖeŋuawo wɔ ɖe Shopify, WooCommerce, REST API, checkout si woɖo ɖe server dzi, fexexe ƒe linkwo, kple QR si woate ŋu azã le nudzraɖoƒe me.

Nu eve si wòle be nàbu. Dɔwɔƒe la dze egɔme le 2026 ƒe Dzome, eye womeɖe eƒe security audit aɖe ɖe go o. Eye ne èzã hosted tier la, wɔnɔla la le wò nukpɔsafui si asime, eya ta ekpɔa wò fexexe. Ne èɖo dɔwɔƒe la ɖe wò ŋutɔ ƒe server dzi la, esia vɔ̃a. Fexexe ɣaɣlaawo meɖoa nu wu o, eya ta ne wòdi be nàɖe ga la nu, asitsala la ana wò gaɖoƒe.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server nye fexexe processor si le dɔme, eye wò ŋutɔ nàɖo e ɖe server dzi.*

Ewɔ dɔ geɖe le ga asikplɔ ŋu. Eƒe gakotoku backend la kpɔa nu ko, eye seed alo secret key aɖeke mele asime o, eya ta server la mekpɔ gɔme o hã la, mate ŋu atsɔ wò ga ade asi o.

ɣaɣla ko, si lé Sapling, Orchard kple Unified Addresses. Transparent nɔnɔme aɖeke mele eme o, eya ta mègaɖo ŋu o.

Ne wòdi be nàɖo e ɖe eme la, hiã be wòaxɔ btcpay-zcash Docker fork si le feat/zec branch la, kple nukpɔsafui si wòtsɔ do le gakotoku aɖe me abe Zkool alo Zingo ene. Le nɔɖeɖe me la, ekpɔa remote lightwalletd, alo wò ŋutɔ àte ŋu aɖo Zebra kple lightwalletd ɖe server dzi.

Nu aɖe si wòle be nànya: plugin la zãa Zcash gakotoku ɖeka na nudzraɖoƒe ɖe sia ɖe le instance ɖeka me, eya ta mègaɖoe ɖe server si asitsala bubuwo hã zãna dzi o. Wole dɔ wɔm be nudzraɖoƒe ɖe sia ɖe na wo gakotoku ŋutɔ.

Software la ŋutɔ mehiã adzɔ o. Wò ɖoa Zcash ƒe network adzɔ kple host ƒe ga si wòɖoa.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment processor si wò ŋutɔ nàɖo ɖe server dzi, eye wòate ŋu azãe abe Docker container ene alo atsɔe ade eme abe Rust crate ene, na asitsala siwo wɔa dɔ online.*

Processor si le dɔme, le kɔd me (MIT), si Andrew Arnott wɔ. Eya ŋutɔ zãe le fexexe ŋutɔ wɔwɔ me le eƒe app.

Ekpɔa Incoming Viewing Key (UIVK) ko. Ete ŋu kpɔa fexexe esiwo va, gake mate ŋu atsɔ wo ade asi o, eya ta server la mekpɔ gɔme o hã la, mate ŋu atsɔ wò ga aɖe afii o. Key la le wò ŋutɔ ƒe server dzi, eya ta dɔwɔƒe aɖeke mekpɔa wò fexexe o.

Checkout ɖe sia ɖe xɔa unified address yeye si le Sapling kple Orchard receivers, eye transparent receiver aɖeke mele eme o. Fexexe yina ɖe wò ŋutɔ ƒe gakotoku me.

Adzɔ, account kple usage meter mele eme o. Wò ɖoa Zcash ƒe network adzɔ kple host ƒe ga.

Wò ŋutɔ nàɖo e ɖe server dzi ko: container Docker ɖeka alo crate Rust le app si wòle zãm xoxo me. Etsɔa ɖoɖonu la le lightwalletd server si wò tia me, eya ta mehiã be wòaxɔ full node o.

Nɔnɔme la ɖoɖo hiã kɔd, menye plugin o. Wò websaet bi service la fexexe ƒe gaɖoƒe kple QR code le checkout me, eye service la gblɔna na wò websaet esi ga la va to webhook si woɖo asi te me. Npm client li na JavaScript kple TypeScript backendwo, eye [demo store](https://github.com/nerdcash/zcash-payment-demo-store) le kɔd me si wòate ŋu atsɔ asrɔ̃. Shopify alo WooCommerce plugin aɖeke mele eme o, eya ta hiã be wò ŋutɔ nàkpɔ wò websaet ƒe kɔd dzi, alo mɔ̃ ƒe ɖoɖoŋlɔla aɖe si le asi.

Nu si wòle be nàbu. Eya nye yeyea: repository la dze egɔme le 2026 ƒe Dzasi me, npm client la le version 0.1, womeɖe release aɖeke ɖe go haɖe o, eye security audit aɖeke meɖe go o. Eƒe API me login aɖeke le eme o, eya ta ɖo e ɖe network si wòkpɔa eŋu ko me, eye mègaɖe e ɖe internet dzi o. Eye abe fexexe ɣaɣla bubuawo ene la, refund hiã be asitsala la ana wò gaɖoƒe.

**Wokpɔe mlɔetɔ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo nye electronic fexexe platform si tsɔa ga tso wò asitsala gbɔ va wò gbɔ, ame bubu aɖeke mele teƒe la o.*

Nudzraɖoƒe si wòzãna le browser me, eya ta laptop, tablet alo telefon ate ŋu azu checkout. WooCommerce plugin kple REST API hã li. Vergara Technologies wɔe, eye Zcash Community Grants na ga ƒe kpekpeɖeŋu, si ƒo kpe ɖe tsɔtsɔ zcashd va Zebra ŋu.

Ga tso asitsala la gbɔ va wò gakotoku me tẽ, ame aɖeke mele teƒe la o.

Ɖoɖo la ɣaɣla, eye lé Sapling kple Orchard to Unified Addresses dzi, eye ewɔa dɔ kple ZIP 321. Nyatakakadzraɖo siwo le dɔme fifia megbɔe na be exɔa transparent gaɖoƒe o, eya ta menye esi wòle agblɔm fifia o.

Mate ŋu aɖo e ɖe wò ŋutɔ ƒe server dzi nyateƒe o. ZGo zãa Zcash infrastructure na wò, eye meɖe deployment guide aɖe ɖe go o. Kɔd la le dɔme le amedɔwɔla la ŋutɔ ƒe Git server dzi, gake GitLab version si ameawo kpɔa zi geɖe nye mirror si meɖe vɔ le 2022 me.

Mele free hã o. ZGo dzrana session siwo wodo ga ɖe ŋgɔ, eye hiã be nàxɔ Pro session na WooCommerce, gake fexexe ƒe ɖoɖoƒe la mebu o fifia, eya ta míegblɔ ga ƒe nɔnɔme aɖeke le afisia o.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa nye fexexe network si na asitsalaawo ate ŋu azã digital nuwo, si me Zcash hã le, le nudzraɖoƒewo me, tso gakotoku si wo ŋutɔ le asikplɔm me.*

Flexa menye checkout gateway o, eya ta menye ɖɔli ɖɔli na esiwo le afisia o. Asitsala la ʋua Flexa gakotoku si le dɔ wɔm, abe Zodl ene, eye etsɔ code si zãna zi ɖeka fia, eye nudzraɖola la tsɔa scanner kpe. ZEC invoice alo e-commerce plugin aɖeke mele eme o.

Asitsala la le eƒe ga ŋutɔ asime va se ɖe ɣeyiɣi si wòɖoa fexexe. Wò abe asitsala ene la mèxɔa ZEC o. Flexa ɖoa ga na wò le ga si wò tia me, eya ta woawo wɔa crypto ƒe dɔa.

Flexa ŋutɔ ƒe nyatakakadzraɖo la gblɔ be Zcash kpekpeɖeŋu la nye fexexe wɔwɔ kple ZEC siwo ɣaɣla. Woŋlɔe ɖe teƒe aɖeke o be address ƒomevi ka Flexa xɔna fexexe ɖo.

Fexexe ɖe sia ɖe ƒe adzɔe nye 1%, eye wogblɔe kple asikplɔ ƒe adzɔ si meɖoa ga bubu ɖe ŋu o.

Ewɔa dɔ le United States, eye tso 2026 ƒe Dzove me la, le SEPA dukɔ kple anyigbaƒewo 37 me. Womeŋlɔe ɖe dɔme o be ZEC ŋutɔ ate ŋu azãe le Europe.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments nye crypto fexexe gateway si na asitsalaawo ate ŋu axɔ Zcash payments kple ga ƒe kpekpeɖeŋu ʋɛ ko.*

ɣaɣla kpekpeɖeŋu mele eme o. Wɔnɔla la ƒe nyatakakadzraɖo gblɔ be nàŋlɔ transparent gaɖoƒe ɖe Zcash, eye ZEC nye ga ɖeka si woyɔna le teƒe ma. Fexexe ɖe sia ɖe si wòxɔ la le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi ame katã kpɔna.

Le nɔɖeɖe me la, menye asikplɔ-dzralá o. FAQ la gblɔ be womeɖoa ga ɖe eme o eye womeléa private key aɖeke ɖe asi o. Asikplɔ ƒe gaʋu aɖe li, eya ta kpɔ wò account ƒe ɖoɖowo ne wòdi be nàka ɖe eŋu.

Fexexe si wòɖoa tẽ ƒe adzɔe nye 0.5%, alo 1% ne wòzã multi-currency, fixed-rate alo "fee paid by user" fexexe, eye network adzɔ ɖoa ɖe edzi.

Eli le xexeme bliboa me, negbe teƒe si kplɔa eƒe dzi o. Mehiã KYC o be nàxɔ crypto fexexe, ke nàɖe fiat ga ko.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio nye cryptocurrency fexexe gateway si ŋlɔ Zcash kpekpeɖeŋu. Fexexe dɔwɔwɔ ɖo ɖe teƒe fifia; kpɔ nyatakakadzraɖo si le ŋgɔ.*

> **Wodze fexexe ŋu — wokpɔe le 2026 ƒe Nov 12.** Plisio's [homepage](https://plisio.net/) gblɔ be fexexe siwo gbɔna kple esiwo yina ɖe anyi ɣeyiɣi kpui aɖe me esi wole dɔ wɔm be woagbugbɔ dɔwɔwɔ adze. Kpɔ wɔnɔla la gbɔ hafi nàɖo ga ɖe eme. Eƒe Zcash-ŋuti nyatakakaƒe la trɔ 404 fifia; esia mefia be woɖe ZEC ɖa o. Adzɔ, asikplɔ kple gaɖoƒe ƒe nyatakakawo si le ete la, wokpɔ wo mlɔetɔ le 2026 ƒe Dzove 29, eye womékpɔ wo ake o.

Bu be eya nye asikplɔ-dzralá. Plisio ƒe nyatakakadzraɖo gblɔ be menye asikplɔ-dzralá o, gake eƒe kpekpeɖeŋu ƒe nyatakakadzraɖowo gblɔ be gaʋuwo le platform la me, woɖoa ga ɖe cold storage me, eye wole ɖeɖe ƒe nɔnɔme aɖe. Womeka ɖe asikplɔ-dzralá mele eme o la ŋu o.

Plisio meŋlɔe ɖe teƒe aɖeke o be address ƒomevi ka Zcash zãna, eya ta bu be eya nye transparent va se ɖe esia si ame aɖe ka ɖe eŋu la.

Gakotoku la le free, gateway kple API ƒe adzɔe nye 0.5%, eye White Label ƒe adzɔe nye 1.5%. White Label nye hosted dɔwɔƒe la ƒe ŋkɔ trɔtrɔ, menye be wò ŋutɔ nàɖo e ɖe server dzi o.

Mehiã KYC o be nàxɔ fexexe, eye dukɔ siwo wòmeɖe ŋu o ƒe ŋkɔwo meɖe go o.

**Wokpɔe mlɔetɔ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay nye cryptocurrency fexexe platform si xɔ Zcash payments.*

Binance ɖoa ZEC siwo tso gaɖoƒe ɣaɣla me ɖe anyi. Ɖoɖoɖe mae wòna be wòwɔ TEX gaɖoƒewo.

Asikplɔ bliboe wòle. Fexexe yia off-chain le Binance Pay gakotokuwo dome, eye hiã be wòaxɔ Binance account si woɖo eƒe nyawo dzi.

Gakotoku va gakotoku ƒe gaɖoɖoawo le free, asitsala ƒe gaɖoƒe ƒe adzɔe nye 0.8% si meɖea USD 5 wu o, eye Mini Program asitsalaawo ɖoa 1%.

Kpɔe be dɔwɔwɔ la le teƒe si nèle me hafi nàɖo ŋu. Binance Pay mewɔa dɔ le dukɔ kple dɔwɔƒe aɖewo me o, ZEC wode eŋu le France, Spain, Italy kple Poland ƒe zãlawo dome tso 2023 me, eye dɔwɔwɔ le EEA me dzudzɔ le MiCA te.

**Wokpɔe mlɔetɔ:** 2026-07-29

## Womegaxɔa ZEC o fifia

Wode wo eve siawo ɖe afisia xoxo. Wokpɔ wɔnɔla ɖe sia ɖe ŋutɔ ƒe live currency list le 2026 ƒe Dzove 29, eye Zcash mele wo evea me o fifia.

**CoinPayments** meŋlɔ ZEC le eƒe v2 coin list, eƒe legacy list alo live currencies API me o, eye eƒe Zcash nyatakakadzraɖo la trɔa amewo yi homepage dzi fifia.

**CoinGate** meŋlɔ ZEC le eƒe supported currencies nyatakakadzraɖoƒe alo eƒe public API me o. Womeɖe be yewoɖe e ɖa gɔme la ɖe go o, eya ta si ta kple ɣeyiɣi la menya o.

Ne woɖe Zcash gbugbɔe ɖe eme, kpe e ɖe ŋu ake kple ɣeyiɣi yeye si wòkpɔe.

## Be nàɖo ŋku edzi be nyatakaka sia nye nyateƒe

Crypto ƒe ɣaɣla kpekpeɖeŋu trɔna, eya ta nyatakaka sia sɔ gbɔ va se ɖe ɣeyiɣi si wokpɔe mlɔetɔ. Ne èkpɔe:

1. Kpɔ wɔnɔla la ŋutɔ ƒe currency list alo API. Ame bubuwo ƒe listwo meɖo ŋgɔ o na processor eve si míeɖe ɖa le etsɔ.
2. Kpɔ address ƒomevi siwo xɔna le Zcash me. "Xɔ Zcash" gɔme nye be transparent gaɖoƒe ko.
3. Trɔ ɣeyiɣi si wokpɔe le table la kple wɔnɔla ɖe sia ɖe ƒe ɖoɖoƒe me.
