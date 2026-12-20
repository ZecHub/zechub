<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ƒe Akpaɖeɖeŋutɔwo

Mɔ 8 siwo dzi wòato axɔ ZEC ne wòle asiŋudɔwɔlae, woŋlɔ wo ɖe eve eve be nàte ŋu atsɔ wo akpɔ. Míeɖo ŋku ɖe ameawo ƒe ŋutɔ ƒe nyatakakawo kple API dzi le **29 July 2026**. Privacy ƒe ga siwo wòate ŋu akpɔ la trɔna zi geɖe, eyata kpɔe ɖe ameawo ƒe nyatakakawo dzi hafi nàtsɔe ade wò dɔwɔƒe.

## Èle be nàtia ka?

Ne wòdi ɣaɣla kple ŋusẽ si asiwò la, zã **BTCPay Server**, **CipherPay** si wò ɖokui nàɖo, alo **Zcash Payment Service** ne èate ŋu atsɔ kɔda sue aɖe akpe ɖe wò wesaitia ŋu. Wo katã ƒe ɣaɣla le, woƒe mɔxenuwo le ʋuʋu, eye womeɖe asi ɖe wò ga ŋu o.

Ne èle be nàxɔ fexexe le asinuŋudɔwɔƒe, eye menye online o la, zã **Flexa**.

Ne èdi gateway si wòɖo ɖe ame bubu ƒe dɔwɔƒe dzi, eye fexexe siwo le nuwo ƒe ʋuʋuɖi me nye dɔwɔwɔ la, zã **NOWPayments**. **Plisio** ɖe fexexe ɖa (kpɔ nyatakaka si le eƒe dɔwɔƒe ƒe ɖoɖo me le esiwo gbɔna), eyata mèatiae fifia o.

Míegale be míagbe nu aɖe gɔ̃ hã: Ƒe akpaɖeɖeŋutɔ si wòɖe nuwo ƒe ʋuʋuɖi ko la, ƒe fexexe ƒe gaɖoɖo kple gaɖoƒe ƒe dzesi katã ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi. Eye ne èzã asikplɔ-dzralá si meɖe asi le wò ga ŋu o, wòle be nàtsɔ wò nukpɔsafui nae, ale be dɔwɔƒe la ate ŋu akpɔ wò fexexewo, gake mate ŋu atsɔ woasɔ o. Wò ɖokui wòɖo dɔwɔƒe la ko ate ŋu aɖeɖa wò le esia gbɔ.

**ZGo Ƒe dɔwɔwɔ ƒe nyatakakakpeɖeŋu, 29 July 2026.** ZGo backend le api.zgo.cash tsɔ HTTP 503 ɖo ɖe endpoint ɖe sia ɖe ŋu esime míekpɔ nyatakakawo ɖe wò page sia ŋu. Womeɖe asi le dɔa ŋu o, eye eƒe ŋkɔla kpe ɖe ameawo ƒe ƒuƒoƒo ŋu le ɣleti sia me, gake kpɔe be dɔwɔƒea le dɔ wɔm hafi nàɖo ŋu ɖe eŋu.

## Tsɔ asiwo kpɔ ɖe mɔnuwo ŋu

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Kadiwo si nànya ka

- **Ŋusẽ ɖe ga ŋu** fia ne ƒe akpaɖeɖeŋutɔ la lé wò ZEC. Si meɖe asi ɖe ga ŋu o fia be wò ɖokui wòtsɔe ɖo gakotoku si wò ɖu dzi.
- **ZEC ɣaɣla** fia ne ate ŋu axɔ fexexe ɖe gaƒuƒoƒo ɣaɣla me. Ƒe akpaɖeɖeŋutɔ si wòɖe nuwo ƒe ʋuʋuɖi ko la, ga si woxɔ kple gaɖoƒe ƒe dzesiwo le gbɔgbɔe ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi.
- **Wò ɖokui wòɖo dɔwɔƒe** fia ne wò ɖokui wòate ŋu aɖo software la, dɔwɔƒe aɖeke menɔ wò dome o.
- **Asiŋudɔwɔla ƒe adzɔ** mekpɔ Zcash ƒe ɖoɖonu ƒe adzɔ si ame aɖeɖe na le fexexe ɖe sia ɖe me o.

Ne ame aɖe meɖe nu aɖe ɖe dɔwɔƒe ŋu o la, nuŋlɔɖi la agblɔ be "womeŋlɔe o" alo "womeɖe nuŋlɔɖi ɖe eŋu o", eye menye be míeɖo ŋku ɖe eŋu ko o. Esia menye "meɖe nu aɖeke o" ene o.

## [CipherPay](https://www.cipherpay.app)

*Xɔ Zcash le miniti vovowo me, Meɖe asi ɖe ga ŋu o, Tsɔ gaɖoƒe ƒe nyatakaka aɖeke na ame si le xɔxɔ me o, Ame aɖeke menɔ wò dome o.*

Èna CipherPay kpeɖeŋu nuŋkpɔɖeŋu ko ƒe fũ, ale be fexexe la yi ɖe wò gakotoku ŋutɔ me, eye wòmeɖe asi ɖe ga ŋu kpɔ o. Etsɔ gaɖoƒe ƒe dzesi yeye zã le invoice ɖe sia ɖe me.

Orchard ɣaɣla ko. Sapling aɖeke meli o, eye nuwo ƒe ʋuʋuɖi ƒe kpekpeɖeŋu mele o, togbɔ be repository README ƒo nu tso Sapling ŋu hã.

Eƒe adzɔ nye 1% le fexexe ɖe sia ɖe me, eye menye naneke o ne wò ɖokui èɖoe. Nu sia nu le ʋuʋu, eye wòate ŋu azãe abe Rust ƒe binary kple SQLite alo abe Docker ƒe nɔnɔme ene. KYC mele o, eye ame siwo dzɔa nu hã mehiã be woaxɔ account o.

Integrations ƒe kpekpeɖeŋu de Shopify, WooCommerce, REST API, checkout si wòɖo ɖe ame bubu ƒe dɔwɔƒe dzi, fexexe ƒe linkwo kple QR si wozãna le ameawo gbɔ.

Nu eve si nàkpɔ ŋu. Eɖo dɔ wɔm le February 2026 me, eye security audit si woɖe ɖe eme aɖeke mele o. Eye ne èzã hosted tier la, eŋudɔwɔla la lé wò nukpɔsafui, eyata ate ŋu akpɔ wò fexexe. Ne èɖo dɔwɔƒe la ɖokui, èɖe esia ɖa. Fexexe ɣaɣla hã tsɔa nuwuwu vɔ, eyata ne wòdi be nàgbugbɔ ga aɖe la, wòhiã be ame si xɔ ga la ana wò gaɖoƒe ƒe dzesi.

**Wogbe ƒe ŋkekea:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server nye fexexe ƒe akpaɖeɖeŋu si le ʋuʋu, wò ɖokui wòɖona, si wozãna ɖe gaɖoɖowo ƒe ɖoɖonu dzi.*

Esi wòtsɔ ga léna la, esia nye mɔ si dze ŋgɔ wu. Eƒe gakotoku backend la kpɔa nu ko eye wòmele seed alo secret key aɖeke o, eyata server ne woɖe eme hã, mate ŋu atsɔ wò ga akpɔ o.

Ɣaɣla ko, eƒe dɔwɔwɔ de Sapling, Orchard kple Unified Addresses. Nuwo ƒe ʋuʋuɖi ƒe mɔ aɖeke meli o, eyata mèɖo ŋku ɖe mɔ sia dzi o.

Be nàɖoe la, èhiã btcpay-zcash Docker fork le feat/zec branch dzi, kple nukpɔsafui si wòtsoa le gakotoku aɖe me, abe Zkool alo Zingo ene. Le eƒe nɔnɔme si le eŋu la, etsoa nu tso lightwalletd si le dɔwɔƒe bubu me, alo wò ɖokui nàɖo Zebra kple lightwalletd.

Nu aɖe si nànya tso eŋu: plugin la zãa Zcash gakotoku ɖeka na shop ɖe sia ɖe le instance ɖeka me, eyata mèzãe le server si wozãna kple ame bubuwo ŋu o. Wole dɔ wɔm be woaɖo gakotoku vovowo na shop ɖe sia ɖe.

Software la ŋutɔ ƒe adzɔ aɖeke mele o. Èaɖe Zcash ƒe ɖoɖonu ƒe adzɔ kple wò hosting ƒe ga.

**Wogbe ƒe ŋkekea:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment ƒe akpaɖeɖeŋu si meɖe asi le o, wò ɖokui wòɖona, si wozãna na online asinuŋudɔwɔlawo. Wòate ŋu aɖoe abe Docker container ene alo atsɔe ade app me abe Rust crate ene.*

MIT ƒe akpaɖeɖeŋu si meɖe asi le o, Andrew Arnott wòe wɔ, ame si tsɔna eya ŋutɔ ƒe app me le fexexe ŋutɔwo wɔm.

Esi wòléna la nye Incoming Viewing Key (UIVK) ko. Ete ŋu akpɔ fexexewo va, gake mate ŋu atsɔ ga aɖe o, eyata server ne woɖe eme hã, mate ŋu aɖe wò ga ɖa o. Fũ la le server si wò ŋutɔ èɖo dzi, eyata dɔwɔƒe aɖeke mekpɔ wò fexexewo o.

Checkout ɖe sia ɖe xɔ unified address yeye si le Sapling kple Orchard receivers, eye meɖe nuwo ƒe ʋuʋuɖi receiver aɖeke o. Fexexeawo yi ɖe wò gakotoku ŋutɔ me.

Adzɔ aɖeke mele o, account aɖeke mele o, eye woxɔa ga abe alesi wozã nɛ ene o. Èaɖe Zcash ƒe ɖoɖonu ƒe adzɔ kple wò hosting ƒe ga.

Wò ɖokui wòɖona ko: container Docker ɖeka, alo Rust crate si wòade app si wòle zãm xoxo me. Eŋlɔa ɖoɖonu la tso lightwalletd server si wòtia me, eyata mehiã be nàɖo ɣaɣla dzesi ŋɔŋlɔ blibo o.

Nàɖoe la, kɔda nàŋlɔ, menye plugin nàtsɔe wɔe o. Wò site biaa dɔwɔƒea fexexe ƒe gaɖoƒe kple QR code le checkout, eye dɔwɔƒea gblɔa na wò site ne ga la va to signed webhooks dzi. Npm client aɖe li na JavaScript kple TypeScript backends, eye [demo store](https://github.com/nerdcash/zcash-payment-demo-store) si meɖe asi le o li be nàkpɔ nu tso eŋu. Shopify alo WooCommerce plugin aɖeke meli o, eyata wòhiã be nàɖu wò site ƒe kɔda dzi, alo mɔ̃ ƒe ɖoɖoŋlɔla si ɖua dzi.

Nu si nàkpɔ ŋu. Eya nye yeye: repository la dze egɔme le June 2026 me, npm client la le version 0.1, tagged release aɖeke meli haɖe o, eye security audit si woɖe ɖe eme aɖeke meli o. Eƒe API me login aɖeke mele eya ŋutɔ o, eyata zãe le network si me ame bubuwo mekpɔ o, eye mèɖee ɖe internet dzi kpɔ o. Eye abe fexexe ɣaɣla ɖe sia ɖe ene la, ne wòdi be nàgbugbɔ ga aɖe la, wòhiã be ame si xɔ ga la ana wò gaɖoƒe ƒe dzesi.

**Wogbe ƒe ŋkekea:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo nye fexexe ƒe akpaɖeɖeŋu si wòtsɔa fexexe tso wò asiŋudɔwɔla gbɔ va wò gbɔ tẽ, ame bubuwo menɔ eƒe dome o.*

Eya nye till si wòzãna le browser me, ale be laptop, tablet alo phone ate ŋu azu checkout. WooCommerce plugin kple REST API hã li. Vergara Technologies wòe wɔ, eye Zcash Community Grants na ga, si de dzɔgbe le mɔ si dzi woɖo tso zcashd va Zebra.

Ga si woxɔna tso ame si dɔna nu la yi ɖe wò gakotoku ŋutɔ me, ame aɖeke menɔ wò dome o.

Ɣaɣla, eƒe dɔwɔwɔ de Sapling kple Orchard to Unified Addresses dzi, eye edzɔa ZIP 321. Nyatakakakpeɖeŋu yeye aɖeke megbɔ be wòle gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi le me zãm o, eyata page sia megblɔe be eya wɔa esia o.

Mèate ŋu aɖoe wò ɖokui o. ZGo ɖoa Zcash ƒe dɔwɔƒe ɖe wò ŋu, eye meɖe mɔ si wozãna ɖoe fia o. Dɔwɔwɔ ƒe kɔda le eŋudɔwɔla ŋutɔ ƒe Git server dzi ɖe gbɔgbɔ, gake GitLab ƒe nu si ameawo kpɔa zi geɖe nye mirror si tso 2022 me, eye megale edzi o.

Eya menye free hã o. ZGo ɖona sessions si woɖe ga ɖe ŋgɔ, eye èhiã Pro session na WooCommerce, gake fexexe ƒe nyatakakawo ƒe page la meɖea eme fifia o, eyata míegblɔ gaɖoɖi aɖeke le afi sia o.

**Wogbe ƒe ŋkekea:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa nye fexexe ƒe network si na asiŋudɔwɔlawo ate ŋu azã digital assets, siwo dome Zcash hã le, le dukɔ ƒe asinuŋudɔwɔƒewo, tso gakotoku si me wò ɖokui èlé ga le me.*

Flexa menye checkout gateway o, eyata meɖɔli ɖɔli le mɔnu bubu siwo le afi sia o. Asiŋudɔwɔla la ʋuna Flexa-enabled gakotoku abe Zodl ene, eye wòɖea code si zãna zi ɖeka ko fia, eye asinuŋudɔwɔla la scan-nae. ZEC invoice aɖeke meli o, eye e-commerce plugin aɖeke meli hã o.

Asiŋudɔwɔla la lé eya ŋutɔ ƒe ga wo, va se ɖe ɣe si wòna fexexe. Wò, abe asinuŋudɔwɔla ene, mèxɔ ZEC o. Flexa ɖoa asiŋu ɖe ga si wòtia dzi, eyata woawo wòkplɔa digital ga ƒe akpa la.

Flexa ŋutɔ ƒe nyatakakakpeɖeŋu gblɔ be Zcash ƒe dɔwɔwɔ wòna ame axɔ ZEC si le ɣaɣla me. Womeɖe gaɖoƒe ƒe dzesi si Flexa xɔna ɖe woŋlɔ ɖe afi aɖeke o.

Eƒe adzɔ nye 1% le fexexe ɖe sia ɖe me, eye conversion kple ga léɖeŋu de eme le ga bubu aɖeke me o.

Ewɔa dɔ le United States, eye tso July 2026 me hã, le 37 SEPA ƒe dukɔwo kple nutomewo me. Womeŋlɔe be ne ZEC ŋutɔ woate ŋu azãe le Europe o.

**Wogbe ƒe ŋkekea:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments nye crypto fexexe ƒe gateway si na asiŋudɔwɔlawo ate ŋu axɔ Zcash payments kple ga ƒe nunana bɔbɔe.*

Ɣaɣla ƒe kpekpeɖeŋu aɖeke mele o. Woƒe nyatakakawo gblɔ be nàɖo gaɖoƒe si nuwo ƒe ʋuʋuɖi le na Zcash, eye ZEC koe nye ga si wogblɔ le mɔ sia nu. Fexexe ɖe sia ɖe si wòxɔ la le gbɔgbɔe ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi.

Le eƒe nɔnɔme si le eŋu la, wòmeɖe asi ɖe ga ŋu o. Woƒe FAQ gblɔ be womeɖea asi ɖe ga ŋu o, eye womeɖea asi ɖe private keywo ŋu kpɔ o. Ga si wòate ŋu aɖo ɖe platform la me le ga léɖeŋu ɖe mɔ si wòtia nu, eyata kpɔ wò account ƒe ɖoɖoawo ne èdi be nàka ɖe esia ŋu.

Adzɔ nye 0.5% ne wòle ga ɖeka ko ɖom, alo 1% ne multi-currency, fixed-rate, alo "ame si wɔ fexexe la na adzɔ" ƒe fexexe la, eye network adzɔwo kpe ɖe eŋu.

Ewɔa dɔ le xexeme katã, si le afi si se meɖe mɔe o. Mehiã be wòwɔ KYC hafi nàxɔ crypto, koe ne èdi be nàɖe fiat ga ɖa.

**Wogbe ƒe ŋkekea:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio nye cryptocurrency fexexe ƒe gateway si ɖe Zcash ƒe kpekpeɖeŋu ɖe eme. Wole fexexe ɖoɖo ɖe te fifia; kpɔ nyatakaka si ƒe ŋkeke le etsɔ.*

> **Wode fexexe ɖe te — wogbe 12 November 2026.** Plisio ƒe [homepage](https://plisio.net/) gblɔ be fexexe siwo yina kple siwo vaa ɖe te ɖi zi vie, esime woɖoa dɔ ɖe woƒe agbagba be woagbugbɔ dɔ la ɖo. Bia ame si wòtsɔ dɔ la na hafi nàɖo ga ɖa. Eƒe Zcash ƒe page la tsɔ 404 ɖo fifia; esia mefia be woɖe ZEC ɖa le fexexeawo dome o. Wokpɔ adzɔ, ga léɖeŋu kple gaɖoƒe ƒe dzesi ƒe nyatakakawo siwo le afi si ɖaɖa le 29 July 2026, eye woméɖo ŋku ɖe wo dzi kpɔ o.

Bu eŋu be wòléa ga. Plisio ƒe nyatakakawo na ameawo gblɔ be wòmeɖe asi ɖe ga ŋu o, gake eƒe kpekpeɖeŋu ƒe pagewo ŋutɔ gblɔ ga si wole platform la dzi, ga léɖeŋu dzodzrowo kple ga ɖeɖe ɖa ƒe mɔ. Womeka ɖe wòmeɖe asi ɖe ga ŋu o ƒe nyatakakawo ŋu o.

Plisio megblɔ nu tso Zcash ƒe gaɖoƒe ƒe dzesi siwo wòzãna ŋu o, eyata bu be nuwo ƒe ʋuʋuɖi la le eme, vase ɖe esime ame aɖe gaɖe eme.

Gakotoku la le free, gateway kple API ƒe adzɔ nye 0.5%, eye White Label ƒe adzɔ nye 1.5%. White Label nye woƒe dɔwɔƒe si wòɖo ɖe ame bubu ƒe dɔwɔƒe dzi la ƒe ŋkɔtrɔtrɔ, menye wò ɖokui wòɖo dɔwɔƒe o.

Mehiã be wòwɔ KYC hafi nàxɔ fexexe, eye womeɖe dukɔ siwo woɖe mɔ le me o ƒe list ɖe eme o.

**Wogbe ƒe ŋkekea:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay nye cryptocurrency fexexe ƒe platform si na Zcash payments ƒe kpekpeɖeŋu.*

Binance gblẽa ZEC siwo wòtsɔ tso gaɖoƒe siwo le ɣaɣla me ɖo ɖa. Wogbe fexexeawo nu lae na woɖo TEX gaɖoƒewo.

Wòlé ga ɖe asi blibo. Fexexeawo yina le ɖoɖonu ŋu o, le Binance Pay gakotokuwo dome, eye wòhiã Binance account si woɖe ŋku eŋu.

Gakotoku-to-gakotoku fexexe le free, asinuŋudɔwɔla ƒe ga si wòɖea ɖa ƒe adzɔ nye 0.8% si ƒe gaɖoɖi nye 5 USD, eye Mini Program asinuŋudɔwɔlawo na 1%.

Kpɔe ɖa be wòte ŋu azãe le teƒe si nèle hafi nàɖo ŋu ɖe eŋu. Binance Pay mele asitsanyawo kple dɔwɔƒewo katã o, ZEC ɖeɖe le France, Spain, Italy kple Poland dzi amewo ƒe zãzã me tso 2023, eye EEA me subɔsubɔwɔwɔwo hã dze agbagba le MiCA te.

**Wogbe ƒe ŋkekea:** 2026-07-29

## Mègaxɔ ZEC fifia o

Míeŋlɔ ame eve siawo ɖe afi sia xoxo. Míekpɔ ame ɖe sia ɖe ƒe ga si xɔna fifia ƒe list le 29 July 2026, eye Zcash meli le wo evea dometɔ ɖeka pɛ hã o.

**CoinPayments** megblɔ ZEC le eƒe v2 coin list, eƒe legacy list, alo eƒe API si xɔa ga fifia me o, eye eƒe Zcash article wogbugbɔ tsɔe yi homepage dzi fifia.

**CoinGate** megblɔ ZEC le ga si wòxɔa ƒe page alo eƒe API si le gbɔgbɔ me. Womegblɔ be woɖe eŋu ɖa o, eyata gɔmeɖeɖe kple ɣe si wɔe la menya o.

Ne woaɖe Zcash gagbɔ la, kpe ɖe eŋu ake kple ŋkeke yeye si wogbe nyatakaka la.

## Be page sia nanye ŋutɔdzɔ

Privacy ƒe ga siwo wòate ŋu akpɔ la trɔna, eyata ŋutɔdzɔ le page sia ƒe ŋkekea si wogbe la ŋu. Ne èkpɔe:

1. Kpɔ ame si dɔ la ŋutɔ ƒe ga si wòxɔna ƒe list alo API. Ame bubuwo ƒe listwo megbɔ o na processor eve siwo míeɖe ɖa la.
2. Kpɔ gaɖoƒe ƒe dzesi siwo Zcash zãna. "Wòxɔa Zcash" fia gaɖoƒe siwo nuwo ƒe ʋuʋuɖi le me zãa geɖe.
3. Trɔ ŋkekea si wogbe nyatakaka la le table me kple ame si dɔ la ƒe akpa me.
