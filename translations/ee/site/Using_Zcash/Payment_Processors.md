<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ɖɔɖoɖoŋlɔlaawo

Mɔ 8 siwo dzi wòate ŋu axɔ ZEC abe asitsalawo ene, woɖo wo ɖe side. Woɖo ɖe provider la ƒe ŋutɔ ƒe website kple API dzi kpɔ wo katã **29 July 2026**. Privacy gaɖoɖowo ƒe kpekpeɖeŋu trɔna zi geɖe, eyata kpɔ provider la ƒe website hafi wòawɔ integration.

## Èle be nàtia ètɔ ka?

Ne wòele be privacy kple ŋusẽ ƒe ɖoɖo le asiwò wu la, zã **BTCPay Server**, **CipherPay** si wòawɔ ɖe wò ŋutɔ ƒe server dzi, alo **Zcash Payment Service** ne wòate ŋu atsɔ code sue aɖe akpe ɖe wò website ŋu. Wo katã ɣaɣla, wo ƒe source la le ɖe asi na amewo, eye wometsɔ ga aɖeke ɖo ɖe wo si na wò o.

Ne wòele be nàxɔ fexexe le shop me, ke menye online o la, zã **Flexa**.

Ne wòele be nàzã gateway si wotsɔ ɖo ɖe ame bubu ƒe server dzi, eye nuwo ƒe ʋuʋuɖi fexexe nye nu si wòate ŋu akpɔ la, zã **NOWPayments**. **Plisio** ɖe fexexe ɖe anyi (kpɔ ŋkɔɖoɖo si woɖo ɖe eŋu le eƒe nyati me), eyata mèga tiae azã fifia o.

Nyatakaka vevi aɖe si wòle be yewogbugbɔ agblɔ: Ɖɔɖoɖoŋlɔla si le nuwo ƒe ʋuʋuɖi fexexe ko la, ɖea fexexe ƒe gaɖoɖo kple gaɖoƒe ƒe dzesi ɖe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi. Eye ne wòzã processor si wotsɔ ɖo ɖe ame bubu ƒe server dzi, si menye asikplɔ-dzralá o la, wòna wò nukpɔsafui na wo, ale be dɔwɔlawo ate ŋu akpɔ wò fexexewo, gake womate ŋu atsɔ wo azã o. Wò ŋutɔ nàɖo server la ɖe eme ko nye mɔ si dzi wòate ŋu axɔ esia tso.

**ZGo ƒe dɔwɔwɔ ŋkɔɖoɖo, 29 July 2026.** ZGo ƒe backend le api.zgo.cash me ɖo HTTP 503 na endpoint ɖesiaɖe esi woŋlɔ nyati sia. Womeɖe project la ɖe asi o, eye eŋlɔla wɔ dɔ le community me le ɣleti sia me, gake kpɔe be service la le dɔ wɔm hafi nàxɔe dzi.

## Ɖoɖoɖo siawo ƒe ɖoɖowɔwɔ

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Ale si woakpɔ kaadwo

- **Asikplɔ** nye be processor la lé wò ZEC le asi. Ne mele asikplɔ-dzralá o la, ekema wò ga yi gakotoku si wò ŋutɔ ɖu dzi.
- **ZEC ɣaɣla** nye be woate ŋu aɖo fexexe ɖe gaƒuƒoƒo ɣaɣla me. Nuwo ƒe ʋuʋuɖi ko gɔme nye be gaƒe kple gaɖoƒe ƒe dzesiwo le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi ɖe ame katã ƒe ŋku me.
- **Wò ŋutɔ nàɖo server** gɔme nye be wòate ŋu atsɔ software la awɔ dɔ ɖe wò ŋutɔ, menye dɔwɔla aɖe le mía dome o.
- **Asitsala ƒe adzɔ** mekpɔ Zcash gaɖoɖonu ƒe adzɔwo o, si ame aɖe na le teƒe ɖesiaɖe.

Ne provider la meɖe nu aɖe fia o la, wogblɔna be "womeŋlɔe o" alo "womeɖe eŋu o", eye wometsɔ afɔku aɖe gblɔe o. Esia menye "ao" gɔme o.

## [CipherPay](https://www.cipherpay.app)

*Zcash le ɣeyiɣi sue me, Asikplɔ-dzralá menye o, Mida ƒe nyatakaka aɖeke o, Ame aɖeke mele mía dome o.*

Èna CipherPay nukpɔsafui si le nukpɔkpɔ ko wɔm, ale be fexexe yi ɖe wò ŋutɔ ƒe gakotoku me, eye wòme lé ga aɖeke o. Etsɔ gaɖoƒe ƒe dzesi yeye zãna invoice ɖesiaɖe.

Orchard ɣaɣla ko. Mele Sapling alo nuwo ƒe ʋuʋuɖi ƒe kpekpeɖeŋu aɖeke o, togbɔ be repository README gblɔna Sapling.

Ena 1% le fexexe ɖesiaɖe nu, eye menye nu aɖeke o ne wò ŋutɔ wòeɖo ɖe eme. Nu sia katã ƒe source la le ɖe asi na amewo, abe Rust binary si zãna SQLite alo abe Docker image ene. KYC mele eme o, eye woƒe asitsalaawo hiã account o.

Integrationwo ɖo Shopify, WooCommerce, REST API, hosted checkout, fexexe kplɔɖoɖo, kple QR si wozãna le asi me.

Nu eve siwo wòle be nàkpɔ dzi. Woɖe egɔme le February 2026, eye woɖe security audit aɖeke ɖe ame ƒe ŋkume kpɔ o. Eye le hosted tier la me la, operator la lé wò nukpɔsafui, ale be wòate ŋu akpɔ wò fexexe. Ne wò ŋutɔ nàɖo server la ɖe eme la, eɖea esia ɖa. Fexexe ɣaɣla hã meɖea ŋu ɖo o, eyata ne wòele be nàɖo fexexe vɔ̃ɖi aɖe ŋu la, asi aɖe nàhiã tso asitsala la gbɔ.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server nye fexexe processor si wotsɔ ɖo ɖe ame ƒe server dzi, eye eƒe source la le ɖe asi na amewo.*

Esia nye asikplɔ ƒe ɖoɖo si gɔna wu. Eƒe gakotoku backend la le nukpɔkpɔ ko wɔm, eye melé seed alo secret key aɖeke o, ale be server la gake ne woɖu eŋu la, womate ŋu atsɔ wò ga azã o.

Ɖo fexexe ɣaɣla ko, si kpɔ Sapling, Orchard kple Unified Addresses. Meli transparent mɔ aɖe si wòate ŋu azã le megbe o, eyata mègaɖo ɖoɖo ɖe eŋu o.

Be wòate ŋu adee la, hiã be nàzã btcpay-zcash Docker fork le feat/zec branch me, kple nukpɔsafui si wòtsɔ do go tso gakotoku aɖe si le abe Zkool alo Zingo ene. Le teƒe sia me la, eƒo nu kple lightwalletd si le ame bubu ƒe server dzi, alo wòate ŋu awɔ Zebra kple lightwalletd le wò ŋutɔ.

Nu aɖe si wòle be nànya: plugin la zã Zcash gakotoku ɖeka na store ɖesiaɖe le instance ɖeka me, eyata mègaɖoe ɖe server si me ame geɖe zãna o. Wole dɔ wɔm be store ɖesiaɖe nakpɔ gakotoku yeye.

Software la ŋutɔ meɖea adzɔ aɖeke o. Nàte Zcash gaɖoɖonu ƒe adzɔwo kple hosting ƒe home.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment processor si le asi na asitsala siwo wɔ dɔ online, si wòate ŋu aɖo ɖe eŋu abe Docker container ene alo atsɔ aɖo eme abe Rust crate ene.*

Processor si ƒe asixɔxɔ mele o, eƒe source le ɖe asi na amewo (MIT), eye Andrew Arnott wɔe. Eya ŋutɔ zãe na fexexe siwo le eƒe app me.

Eme lé Incoming Viewing Key (UIVK) ko. Ete ŋu akpɔ fexexe gbɔna, gake mate ŋu aɖu eŋu o, ale be ne woɖu server la gake la, womate ŋu aɖe wò ga aɖe o. Fui la le wò ŋutɔ ƒe server dzi, eyata dɔwɔla aɖeke mekpɔ wò fexexe o.

Ne asitsala aɖe wɔ checkout la, wòkpɔ unified address yeye si le Sapling kple Orchard receiverwo, eye menye transparent receiver o. Fexexe yi ɖe wò ŋutɔ ƒe gakotoku me.

Mele adzɔ, account alo nu si kplɔ zãzã ɖoɖo aɖeke o. Nàte Zcash gaɖoɖonu ƒe adzɔwo kple hosting ƒe home.

Wò ŋutɔ nàɖo server la ɖe eme ko: container Docker ɖeka, alo crate Rust si le app si wòzãna xoxo me. Etsɔ ɖoɖonu la tso lightwalletd server si wòtia gbɔ, eyata mèhiã full node o.

Be wòadee la, hiã be nàŋlɔ code, menye plugin o. Le checkout la, wò website bia service la be nàtsɔ fexexe ƒe gaɖoƒe kple QR code na ye, eye service la gblɔna na wò website ne ga va, to webhooks si woɖo ŋkɔ kpe ɖe ŋu. Npm client li na JavaScript kple TypeScript backendwo, eye [demo store](https://github.com/nerdcash/zcash-payment-demo-store) si ƒe source le ɖe asi na amewo li be nàkpɔ eŋu. Mele Shopify alo WooCommerce plugin aɖeke o, eyata wòle be wò ŋutɔ nàkpɔ ŋusẽ le wò website ƒe code dzi, alo mɔ̃ ƒe ɖoɖoŋlɔla aɖe si le ŋusẽnu sia ŋu.

Nu siwo wòle be nàkpɔ dzi. Eya nye nu yeye: repository la ƒe dɔwɔwɔ dze egɔme le June 2026, npm client la le version 0.1, tag releases aɖeke meɖe go haɖe o, eye security audit aɖeke meɖe go o. Eƒe API mele login aɖeke si wò ŋutɔ ƒe o, eyata zãe le private network me, eye mègaɖe eŋu ɖe internet dzi o. Eye abe fexexe ɣaɣla bubu ene la, ne wòle be nàɖo fexexe vɔ̃ɖi aɖe ŋu la, asi aɖe nàhiã tso asitsala la gbɔ.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo nye fexexe platform si zãna electronic, si tsɔa fexexe tso wò asitsala la gbɔ va wò gbɔ tẽ, ame bubuwo mele mía dome o.*

Tɔsi si wòzãna le browser me, ale be laptop, tablet alo phone ate ŋu azu checkout. Plugin WooCommerce kple REST API hã li. Vergara Technologies wɔe, eye Zcash Community Grants na ga si tsɔ wɔe, kpe ɖe tsɔtsɔ tso zcashd yi Zebra hã ŋu.

Ga tso asitsala la gbɔ yi ɖe wò gakotoku me tẽ, ame aɖeke mele wo dome o.

Ɖo fexexe ɣaɣla, si kpɔ Sapling kple Orchard to Unified Addresses me, eye eɖoa ŋu ɖe ZIP 321 nu. Nyatakaka yeye aɖeke meɖe fia be eɖoa transparent gaɖoƒewo ŋu o, eyata nyati sia megblɔ be eɖoa wo ŋu fifia o.

Mèate ŋu aɖo eŋu le wò ŋutɔ ƒe server dzi nyateƒee. ZGo ɖoa Zcash infrastructure la ɖe wò ŋu, eye meɖe ɖoɖo aɖe si dzi woate ŋu aɖoe ɖe eŋu ɖe go o. Eƒe source le ɖe ame ŋkume le maintainer la ŋutɔ ƒe Git server dzi, gake GitLab copy si amewo kpɔna zi geɖe la nye 2022 ƒe mirror si meɖe nyatakaka yeye o.

Eya hã menye nu si ƒe asixɔxɔ mele o o. ZGo tsɔa prepaid sessions le asi, eye wòhiã Pro session be wòazã WooCommerce, gake pricing page la meʋu fifia, eyata míeŋlɔ asixɔxɔ aɖeke le afisia o.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa nye fexexe ƒe ɖoɖonu si na asitsala ate ŋu azã digital ga, kpe ɖe Zcash ŋu, le retail teƒewo, atsɔ gakotoku si wò ŋutɔ ɖu dzi.*

Flexa menye checkout gateway o, eyata menye ɖɔli ɖɔli na ame siwo le afisia o. Asitsala la ʋua gakotoku si zãna Flexa, abe Zodl ene, eɖea code si woazã zi ɖeka ko fia, eye shop la scan-nae. ZEC invoice mele eme o, eye e-commerce plugin mele eme o.

Asitsala la lé eŋutɔ ƒe gaawo va se ɖe ɣe si wòaxɔ fexexe. Wò abe asitsala ene mèxɔa ZEC o. Flexa ɖoa ga na wò le currency si wòtia me, eyata wonye ame siwo ɖoa crypto ƒe afã.

Flexa ŋutɔ ƒe nyatakaka si woɖe ɖe go gblɔna be Zcash integration la na wòate ŋu axɔ ZEC si ɣaɣla. Womeɖe gaɖoƒe ƒe dzesi ƒome aɖe si Flexa xɔna ɖe go o.

Adzɔ la nye 1% le fexexe ɖesiaɖe nu; conversion kple asikplɔ hã le eme, eye mehiã adzɔ bubu o.

Ewɔa dɔ le United States, eye tso July 2026 la, le SEPA ƒe nutome kple teƒe siwo le wo dometɔ 37 me. Womeŋlɔ be woate ŋu azã ZEC le Europe o.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments nye crypto fexexe gateway si na asitsala ate ŋu axɔ Zcash payments kple ga ƒe kpekpeɖeŋu bɔbɔe.*

Mele fexexe ɣaɣla ƒe kpekpeɖeŋu aɖeke o. Woƒe nyatakakawo gblɔna be nàɖo gaɖoƒe si le nuwo ƒe ʋuʋuɖi la na Zcash, eye ZEC koe nye ga si woti le ɖoɖo sia me. Fexexe ɖesiaɖe si wòxɔna le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi le ame katã ƒe ŋku me.

Le teƒe sia me la, asikplɔ-dzralá menye o. Woƒe FAQ gblɔna be womelé ga aɖeke o, eye woɖoa secret keywo ɖe asi ɖa gbeɖe o. Asikplɔ ƒe balance si wòate ŋu atia li, eyata kpɔ wò account ƒe ɖoɖo me ne wòle be nàkpɔe be enyo la.

Adzɔ la nye 0.5% ne wòɖo fexexe tẽ, alo 1% ne wòɖo multi-currency, fixed-rate, alo fexexe si "asitsala la na adzɔ", kpe ɖe gaɖoɖonu ƒe adzɔwo ŋu.

Wozãe le xexeame katã, negbe teƒe si ƒe se meɖe eŋu o. KYC mehiã be nàxɔ crypto ƒe fexexe gɔme o, ke woaxɔe ne wòle be nàɖe fiat ga si wòxɔ la.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio nye crypto fexexe gateway si ɖo Zcash kpekpeɖeŋu ɖe ŋu. Wotsɔ fexexe ƒe dɔwɔwɔ ɖe anyi fifia; kpɔ ŋkɔɖoɖo si wotsɔ ɣeyiɣi kpe ɖe eŋu le etsɔ.*

> **Wotsɔ fexexe ɖe anyi — woɖo ŋku eŋu 12 November 2026.** Plisio ƒe [homepage](https://plisio.net/) gblɔna be fexexe siwo yina ɖe eme kple siwo doa go le anyi kpɔm le ɣeyiɣi kpui aɖe me, esi wole dɔ wɔm be woagbugbɔ eŋu. Bia provider la hafi nàɖo ga ɖe eŋu. Eƒe Zcash-specific page la xɔna 404 fifia; esia meɖe fia be ZEC ɖe woƒe fexexewo ƒe list me o. Wokpɔ adzɔ, asikplɔ kple gaɖoƒe ƒe dzesiwo siwo le anyi la gbɔ le 29 July 2026, eye womegbugbɔ kpɔ wo o.

Bu eŋu be asikplɔ-dzraláe. Plisio ƒe marketing gblɔna be womele asikplɔ dzralá o, gake woƒe help pages gblɔna be wo lé balancewo le platform la dzi, woɖoa ga ɖe cold storage me, eye wozãa gaɖeɖe ƒe mɔ. Womekpɔ nyateƒe be asikplɔ-dzralá menye o la o.

Plisio gblɔ ɖe teƒe aɖeke be gaɖoƒe ƒe dzesi ƒomevi ka Zcash wò zãna o, eye ta la, bui be nuwo ƒe ʋuʋuɖi wò zãna va se ɖe esime ame aɖe ɖe egblɔ na wò be mele eme o.

Gakotoku la ƒe asixɔxɔ mele o, gateway kple API ƒe adzɔ nye 0.5%, eye White Label ƒe adzɔ nye 1.5%. White Label nye woƒe service si wotsɔ ɖo ɖe ame bubu ƒe server dzi la ƒe ŋkɔ yeyewɔwɔ, menye wò ŋutɔ nàɖo server o.

Mèhiã KYC be wòaxɔ fexexe o, eye womeɖe nutome siwo ƒe kpekpeɖeŋu meɖe o la ƒe list ɖe go o.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay nye crypto fexexe platform si ɖoa Zcash payments ŋu.*

Binance ɖea ZEC siwo ɖoa go tso gaɖoƒe si ɣaɣla ŋu la ɖa. Esia nye nu si ta wowɔ TEX gaɖoƒewo.

Eya katã nye asikplɔ-dzralá. Fexexe tsɔa ɖoɖonu dzi tso Binance Pay gakotoku aɖe me yi bubu me, eye wòhiã be wòaxɔ Binance account si woɖe eme.

Gakotoku aɖe meɖo ga yi gakotoku bubu me ƒe asixɔxɔ mele o, asitsala ƒe gaɖeɖewo ƒe adzɔ nye 0.8%, eye womeɖea USD 5 wu o; Mini Program asitsalaawo na adzɔ 1%.

Kpɔe be wozãe le wò teƒe hafi nàɖo eŋu. Womeɖea Binance Pay le nutome kple nuwɔwɔ aɖewo me o, wotsɔ ZEC ɖe ame siwo le France, Spain, Italy kple Poland ƒe zãzã me tso 2023, eye EEA me ƒe service vɔ̃ ɖe to MiCA.

**Ɣeyiɣi si wowɔ ŋu kpɔ:** 2026-07-29

## Mègaɖo ZEC azã o

Woŋlɔ ame eve siawo ɖe afisia xoxo. Woɖo provider ɖesiaɖe ŋutɔ ƒe ga ƒe list si le dɔ wɔm kpɔ le 29 July 2026, eye Zcash mele wo eve siawo katã me o.

**CoinPayments** meŋlɔ ZEC le eƒe v2 ƒe coin list, eƒe legacy list, alo eƒe ga ƒe API si le dɔ wɔm me o, eye eƒe Zcash nyati la le afisia yi homepage.

**CoinGate** meŋlɔ ZEC le eƒe supported currencies page alo eƒe API si le ame katã ƒe ŋku me o. Womeɖe nyatakaka aɖeke ɖe go be woɖe eŋu ɖa o, eyata womeɖe eƒe nu kple ɣeyiɣi fia o.

Ne wo eve dometɔ aɖe gbugbɔ Zcash va la, gbugbɔ ɖoe kple ɣeyiɣi yeyea si woɖo kpɔ.

## Ale nàɖo nyati sia le nyateƒe me

Privacy gaɖoɖowo ƒe kpekpeɖeŋu trɔna, eyata nyati sia ƒe nyateƒe ɖo ɖe ɣeyiɣi si wowɔ ŋu kpɔ enu. Ne èkpɔ eŋu la:

1. Kpɔ provider la ŋutɔ ƒe ga ƒe list alo API. Ame bubuwo ƒe listwo meɖe nyatakaka yeyewo ŋu o na processor eve siwo woɖe ɖa le etsɔ.
2. Kpɔ Zcash gaɖoƒe ƒe dzesi ƒome siwo woɖoa ŋu. "Wɔa Zcash" gɔme le zi geɖe be nuwo ƒe ʋuʋuɖi gaɖoƒewo ko.
3. Trɔ ɣeyiɣi si wowɔ ŋu kpɔ le table la kple provider ɖesiaɖe ƒe nyati me.
