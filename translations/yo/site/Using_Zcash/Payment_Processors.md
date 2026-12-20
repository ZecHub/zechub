<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Payment Àwọn Ẹ̀rọ Ìṣiṣẹ́

Àwọn ọ̀nà mẹ́jọ láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn ní ẹ̀gbẹ́gbẹ́. A ṣàyẹ̀wò ọ̀kọ̀ọ̀kan lòdì sí ojúlé àti API olùpèsè náà fúnra rẹ̀ ní **29 July 2026**. Ìtìlẹ́yìn fún àwọn owó ìkọ̀kọ̀ máa ń yí padà lọ́pọ̀ ìgbà, nítorí náà jẹ́rìí lórí ojúlé olùpèsè náà kí o tó ṣàfikún rẹ̀.

## Èwo ló yẹ kí o yàn

Fún Àṣírí àti ìṣàkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ̀, tàbí **Zcash Payment Service** bí o bá lè fi díẹ̀ kódù kún ojúlé rẹ. Gbogbo wọn ni Tí a dáàbò bò, orísun-ṣíṣi, wọn kò sì di owó mú fún ọ.

Fún gbígba ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ẹnu-ọ̀nà ìsanwó tí a gbàlejò, níbi tí ìsanwó Gbangba ti ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá ìsanwó dúró (wo ìkìlọ̀ tó ní ọjọ́ nínú àkọsílẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án lọ́wọ́lọ́wọ́.

Ohun kan tó yẹ ká tún sọ: ẹ̀rọ ìṣiṣẹ́ tó ń lo ìsanwó Gbangba nìkan máa ń tẹ iye ìsanwó àti Àdírẹ́sì Kírípítò kọ̀ọ̀kan jáde lórí blockchain. Pẹ̀lú ẹ̀rọ ìṣiṣẹ́ kankan tí a gbàlejò tí kì í ṣe Olùtọ́jú, o máa fún wọn ní viewing key rẹ, nítorí náà ilé-iṣẹ́ náà lè rí ìsanwó rẹ bí ó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbígbàlejò rẹ fúnra rẹ ni ọ̀nà kan ṣoṣo láti yẹra fún èyí.

**Ìkìlọ̀ iṣẹ́ ZGo, 29 July 2026.** Ẹ̀rọ ẹ̀yìn ZGo ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojúewé yìí. A kò kọ̀ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ṣiṣẹ́ nínú àwùjọ ní oṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

## Fi àwọn àṣàyàn wé ara wọn

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Bí a ṣe ń ka àwọn káàdì

- **Ìtọ́jú owó** túmọ̀ sí bóyá ẹ̀rọ ìṣiṣẹ́ náà di ZEC rẹ mú. Tí kì í ṣe Olùtọ́jú túmọ̀ sí pé ó lọ sínú Àpò Owó tí o ń ṣàkóso.
- **ZEC tí a dáàbò bò** túmọ̀ sí bóyá a lè sanwó sí ọ sínú Púùlù tí a dáàbò bò. Tí ó bá jẹ́ Gbangba nìkan, iye àti Àdírẹ́sì Kírípítò wà ní gbangba lórí blockchain.
- **Gbígbàlejò fúnra rẹ** túmọ̀ sí bóyá o lè ṣiṣẹ́ sọ́fítíwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan láàárín.
- **Owó oníṣòwò** kò ní àwọn Owó Nẹ́tíwọ́ọ̀kì Zcash nínú rẹ̀, èyí tí ẹnì kan máa ń san ní gbogbo ọ̀ràn.

Níbi tí olùpèsè kò ti ṣe àtẹ̀jáde ohun kan, àkọsílẹ̀ náà sọ pé “a kò sọ” tàbí “a kò ṣe àkọsílẹ̀” dípò kí a máa sọ àsọtẹ́lẹ̀. Èyí kò túmọ̀ sí “kò sí”.

## [CipherPay](https://www.cipherpay.app)

*Gba Zcash ní ìṣẹ́jú díẹ̀, Kì í ṣe Olùtọ́jú, Kò gba dátà olùrà, Kò sí alárinà.*

O fún CipherPay ní kọ́kọ́rọ́ ìwòran-nìkan, nítorí náà ìsanwó lọ tààrà sínú Àpò Owó tìrẹ, kò sì di owó mú láé. Ó máa ń lo Àdírẹ́sì tuntun fún gbogbo risiti.

Orchard nìkan. Kò sí Sapling tàbí ìtìlẹ́yìn Gbangba, bí ó tilẹ̀ jẹ́ pé README ibi ìpamọ́ náà mẹ́nuba Sapling.

Ó ná 1% fún ìsanwó kọ̀ọ̀kan, kò sì ná ohunkóhun bí o bá ń ṣiṣẹ́ rẹ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun-ṣíṣi, gẹ́gẹ́ bí fáìlì alakomeji Rust pẹ̀lú SQLite tàbí gẹ́gẹ́ bí àwòrán Docker. Kò sí KYC, àwọn olùrà kò sì nílò àkọọ́lẹ̀.

Àwọn ìsopọ̀ rẹ̀ ní Shopify, WooCommerce, REST API, ìsanwó ìparí tí a gbàlejò, àwọn ìjápọ̀ ìsanwó àti QR fún ìsanwó ní ojúkojú.

Ohun méjì ló yẹ kí o ronú lé lórí. Ó bẹ̀rẹ̀ ní February 2026, kò sì ní àyẹ̀wò ààbò tí a tẹ̀ jáde. Ní ipele tí a gbàlejò, olùṣiṣẹ́ náà di viewing key rẹ mú, nítorí náà ó lè rí ìsanwó rẹ. Gbígbàlejò fúnra rẹ yọ èyí kúrò. Ìsanwó tí a dáàbò bò tún jẹ́ ìkẹyìn, nítorí náà fún ìsanpadà, olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì Kírípítò.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server jẹ́ ẹ̀rọ ìṣiṣẹ́ ìsanwó owó kírípítò tí orísun rẹ̀ ṣí sílẹ̀, tí o sì gbàlejò fúnra rẹ.*

Àṣàyàn tó dára jù lọ nípa ìtọ́jú owó. Ẹ̀yìn Àpò Owó rẹ̀ jẹ́ fún wíwo-nìkan, kò sì ní seed tàbí kọ́kọ́rọ́ aṣírí, nítorí náà bí ẹnìkan tilẹ̀ wọ inú server náà, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó bo Sapling, Orchard àti Unified Addresses. Kò sí àṣàyàn Gbangba, nítorí náà má ṣe gbèrò lé e lórí.

Láti fi í sórí ẹ̀rọ, o nílò ẹ̀ka btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti inú Àpò Owó bíi Zkool tàbí Zingo. Ní ìbẹ̀rẹ̀, ó ń bá lightwalletd jíjìn sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ààlà kan tí o yẹ kí o mọ̀: plugin náà ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù lórí instance kan, nítorí náà má ṣe ṣiṣẹ́ rẹ lórí server tí a pín. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó tó yàtọ̀ fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọfítíwè náà fúnra rẹ kò gba owó. O san àwọn Owó Nẹ́tíwọ́ọ̀kì Zcash àti iye tí gbígbàlejò rẹ ná.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ẹ̀rọ ìṣiṣẹ́ Zcash payment ọ̀fẹ́ tí o gbàlejò fúnra rẹ fún àwọn oníṣòwò ayélujára, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí tí a fi sínú rẹ gẹ́gẹ́ bí crate Rust.*

Ẹ̀rọ ìṣiṣẹ́ MIT ọ̀fẹ́ tí orísun rẹ̀ ṣí sílẹ̀, tí Andrew Arnott kọ́, ẹni tó ti ń lò ó fún ìsanwó gidi nínú app tirẹ̀.

Ó máa ń di kọ́kọ́rọ́ wíwo ìwọlé nìkan (UIVK) mú. Ó lè rí ìsanwó tó dé ṣùgbọ́n kò lè ná wọn, nítorí náà bí ẹnìkan tilẹ̀ wọ inú server náà, kò lè gbé owó rẹ lọ. Kọ́kọ́rọ́ náà wà lórí server tìrẹ, nítorí náà kò sí ilé-iṣẹ́ tó rí ìsanwó rẹ pẹ̀lú.

Gbogbo ìsanwó ìparí gba Àdírẹ́sì ìṣọ̀kan tuntun pẹ̀lú àwọn olùgbà Sapling àti Orchard, láìsí ti Gbangba. Ìsanwó lọ tààrà sínú Àpò Owó tìrẹ.

Kò sí owó iṣẹ́, àkọọ́lẹ̀ tàbí ìwọ̀n lílo. O san àwọn Owó Nẹ́tíwọ́ọ̀kì Zcash àti iye gbígbàlejò rẹ.

A gbọ́dọ̀ gbàlejò rẹ fúnra rẹ: àpótí Docker kan, tàbí crate Rust nínú app tí o ti ń ṣiṣẹ́. Ó ka chain láti inú server lightwalletd tí o yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣètò rẹ̀ nílò kódù, kì í ṣe plugin. Ojúlé rẹ béèrè lọ́wọ́ iṣẹ́ náà fún Àdírẹ́sì ìsanwó àti kóòdù QR nígbà ìsanwó ìparí, iṣẹ́ náà sì sọ fún ojúlé rẹ nígbà tí owó bá dé nípasẹ̀ àwọn webhook tí a fọwọ́ sí. Oníbàárà npm kan wà fún àwọn ẹ̀yìn JavaScript àti TypeScript, àti ilé ìtajà àpẹẹrẹ [demo store](https://github.com/nerdcash/zcash-payment-demo-store) orísun-ṣíṣi tí o lè ṣe àfarawé. Kò sí plugin Shopify tàbí WooCommerce, nítorí náà o nílò láti ṣàkóso kódù ojúlé rẹ, tàbí Olùdàgbàsókè Sọ́fítíwè tó lè ṣe bẹ́ẹ̀.

Ohun tí o yẹ kí o wọǹ wò. Ó jẹ́ tuntun: ibi ìpamọ́ náà bẹ̀rẹ̀ ní June 2026, oníbàárà npm wà ní ẹ̀dà 0.1, kò tíì sí ẹ̀dà tí a fi àmì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. API rẹ kò ní ìwọlé tirẹ̀, nítorí náà pa á mọ́ lórí nẹ́tíwọ́ọ̀kì aládani, má sì ṣí i sí ayélujára láé. Bí ó ti rí pẹ̀lú gbogbo ìsanwó tí a dáàbò bò, ìsanpadà nílò kí olùrà fún ọ ní Àdírẹ́sì Kírípítò.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo jẹ́ pèpéle ìsanwó ẹ̀rọ ayélujára tó ń lọ tààrà láti ọ̀dọ̀ oníbàárà rẹ sí ọ, láìsí àwọn ẹni kẹta.*

Ibi ìsanwó tí o ń ṣiṣẹ́ nínú ẹ̀rọ aṣàwákiri, nítorí náà kọ̀ǹpútà alágbèéká, tábìlẹ́ẹ̀tì tàbí fóònù lè di ibi ìsanwó ìparí. Plugin WooCommerce àti REST API tún wà. Vergara Technologies ló kọ́ ọ, Zcash Community Grants sì pèsè owó fún un, títí kan ìyípadà láti zcashd sí Zebra.

Owó ń lọ láti ọ̀dọ̀ oníbàárà tààrà sínú Àpò Owó rẹ, láìsí ẹnikẹ́ni láàárín.

Tí a dáàbò bò, ó bo Sapling àti Orchard nípasẹ̀ Unified Addresses, ó sì tẹ̀lé ZIP 321. Kò sí orísun ìsọfúnni tuntun tó sọ pé ó ń bójú tó àwọn Àdírẹ́sì Kírípítò Gbangba, nítorí náà ojúewé yìí kò tún sọ bẹ́ẹ̀ mọ́.

Kò ṣeé ṣe gan-an láti gbàlejò rẹ fúnra rẹ. ZGo ló ń ṣiṣẹ́ amáyédẹrùn Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà ìgbékalẹ̀ jáde. Orísun náà wà ní gbangba lórí server Git ti olùtọ́jú fúnra rẹ̀, bó tilẹ̀ jẹ́ pé ẹ̀dà GitLab tí àwọn ènìyàn sábà máa ń rí jẹ́ àwòkọ àtijọ́ ti 2022.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn àkókò ìṣiṣẹ́ tí a sanwó tẹ́lẹ̀, o sì nílò àkókò ìṣiṣẹ́ Pro fún WooCommerce, ṣùgbọ́n ojúewé iye owó kò ṣeé dé bá lọ́wọ́lọ́wọ́, nítorí náà a kò darukọ iye kankan níbí.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa jẹ́ nẹ́tíwọ́ọ̀kì ìsanwó tó jẹ́ kí àwọn oníbàárà ná àwọn ohun-ìní oní-nọ́ńbà, títí kan Zcash, ní àwọn ibi títà ọjà pẹ̀lú Àpò Owó ìtọ́jú ara ẹni.*

Flexa kì í ṣe ẹnu-ọ̀nà ìsanwó ìparí, nítorí náà kì í ṣe swap fún àwọn yòókù níbí. Oníbàárà ṣí Àpò Owó tó ní Flexa bíi Zodl, ó fi kóòdù ìgbà-kan hàn, ṣọ́ọ̀bù náà sì ṣàyẹ̀wò rẹ̀. Kò sí risiti ZEC tàbí plugin ìtajà ayélujára.

Oníbàárà náà pa àwọn owó tirẹ̀ mọ́ títí di àkókò tí yóò sanwó. Ìwọ gẹ́gẹ́ bí oníṣòwò kò gba ZEC rárá. Flexa ló ń sanwó fún ọ ní owó orílẹ̀-èdè tí o yàn, nítorí náà àwọn nǹkan tó jẹ mọ́ owó kírípítò wà lọ́wọ́ wọn.

Ìkéde ti ara Flexa ṣàpèjúwe ìsopọ̀ Zcash gẹ́gẹ́ bí sísanwó pẹ̀lú ZEC tí a dáàbò bò. A kò tẹ irú Àdírẹ́sì tí Flexa ń gba sí jáde ní ibikíbi.

Owó iṣẹ́ jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, pẹ̀lú ìyípadà owó àti ìtọ́jú owó láìsí owó àfikún.

Ó ń ṣiṣẹ́ ní United States àti, láti July 2026, ní àwọn orílẹ̀-èdè àti agbègbè SEPA 37. A kò sọ bóyá a lè ná ZEC ní Europe pàtó.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments jẹ́ ẹnu-ọ̀nà ìsanwó owó kírípítò tó jẹ́ kí àwọn oníṣòwò gba Zcash payments àti ẹ̀bùn rọrùn.*

Kò ní ìtìlẹ́yìn fún èyí tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ pé kí o ṣètò Àdírẹ́sì Gbangba fún Zcash, ZEC sì ni owó kan ṣoṣo tí wọ́n dárúkọ lọ́nà yẹn. Gbogbo ìsanwó tí o bá gba yóò hàn ní gbangba lórí blockchain.

Kì í ṣe Olùtọ́jú ní ìbẹ̀rẹ̀. FAQ wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì í di kọ́kọ́rọ́ aṣírí mú láé. Ìwọ̀ntúnwọ̀nsì ìtọ́jú owó àṣàyàn wà, nítorí náà ṣàyẹ̀wò àwọn ètò àkọọ́lẹ̀ rẹ bí o bá fẹ́ dájú.

Owó iṣẹ́ jẹ́ 0.5% fún ìsanwó tààrà, tàbí 1% fún ìsanwó owó púpọ̀, iye tí a dì mú, tàbí ìsanwó “olùlò ló san owó iṣẹ́”, pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà káàkiri àgbáyé àyàfi níbi tí òfin ti fòfin de. O kò nílò KYC láti bẹ̀rẹ̀ sí gba owó kírípítò, ṣùgbọ́n o nílò rẹ̀ láti yọ owó orílẹ̀-èdè.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio jẹ́ ẹnu-ọ̀nà ìsanwó owó kírípítò tó ti ṣe àtòkọ ìtìlẹ́yìn fún Zcash. Ìṣiṣẹ́ ìsanwó dúró lọ́wọ́lọ́wọ́; wo ìkìlọ̀ tó ní ọjọ́ lókè.*

> **Ìsanwó dá dúró — a ṣàyẹ̀wò ní 12 November 2026.** Plisio's [homepage](https://plisio.net/) sọ pé ìsanwó tó ń wọlé àti tó ń jáde ti dá dúró fún ìgbà díẹ̀ nígbà tí iṣẹ́ ìmúpadàbọ̀sípò ń lọ lọ́wọ́. Bá olùpèsè sọ̀rọ̀ kí o tó fi owó ránṣẹ́. Ojúewé pàtó fún Zcash padà 404 lọ́wọ́lọ́wọ́; èyí kò fi hàn pé a ti yọ ZEC kúrò. A ṣàyẹ̀wò àwọn àlàyé owó iṣẹ́, ìtọ́jú owó àti ìtìlẹ́yìn fún irú Àdírẹ́sì ní 29 July 2026, a kò sì tún jẹ́rìí sí wọn.

Ka a sí Olùtọ́jú. Ìpolówó Plisio pè é ní ẹni tí kì í ṣe Olùtọ́jú, ṣùgbọ́n àwọn ojúewé ìrànlọ́wọ́ tirẹ̀ ṣàpèjúwe ìwọ̀ntúnwọ̀nsì owó tó wà lórí pèpéle, ìpamọ́ tútù àti ìlànà yíyọ owó. A kò lè jẹ́rìí sí ẹ̀sùn pé kì í ṣe Olùtọ́jú.

Plisio kò sọ irú àwọn Àdírẹ́sì Zcash tí ó ń lò rárá, nítorí náà rò pé wọ́n jẹ́ Gbangba títí ẹnìkan yóò fi jẹ́rìí sí òdì kejì.

Àpò Owó náà jẹ́ ọ̀fẹ́, ẹnu-ọ̀nà ìsanwó àti API sì gba 0.5%, White Label sì jẹ́ 1.5%. White Label jẹ́ àtúnṣe àmì iṣẹ́ tí wọ́n gbàlejò, kì í ṣe gbígbàlejò fúnra rẹ.

O kò nílò KYC láti gba ìsanwó, a kò sì ṣe àtẹ̀jáde àkójọ àwọn orílẹ̀-èdè tí a fòfin de.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay jẹ́ pèpéle ìsanwó owó kírípítò tó ń ṣe àtìlẹ́yìn fún Zcash payments.*

Binance kọ̀ láti gba ZEC tí a rán láti inú Àdírẹ́sì tí a dáàbò bò. Ìkọ̀ yẹn ló mú kí a dá àwọn Àdírẹ́sì TEX sílẹ̀.

Ó jẹ́ Olùtọ́jú pátápátá. Ìsanwó ń lọ láìsí chain láàárín Àpò Owó Binance Pay, o sì nílò àkọọ́lẹ̀ Binance tí a ti jẹ́rìí sí.

Gbigbe owó láti Àpò Owó kan sí òmíràn jẹ́ ọ̀fẹ́, sísanwó fún àwọn oníṣòwò jẹ́ 0.8% pẹ̀lú ààlà 5 USD, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá iṣẹ́ náà wà ní agbègbè rẹ kí o tó gbẹ́kẹ̀ lé e. Binance Pay kò sí ní àwọn orílẹ̀-èdè àti ẹ̀ka iṣẹ́ kan, ZEC sì ti yọ kúrò fún àwọn olùlò ní France, Spain, Italy àti Poland láti 2023, iṣẹ́ ní EEA sì ti ní ìdàrúdàpọ̀ lábẹ́ MiCA.

**Ọjọ́ ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## Kò tún gba ZEC mọ́

A ti ṣe àtòkọ àwọn méjèèjì níbí tẹ́lẹ̀. A ṣàyẹ̀wò àtòkọ owó tó wà lọ́wọ́lọ́wọ́ ti olùpèsè kọ̀ọ̀kan ní 29 July 2026, Zcash kò sì sí mọ́ nínú àwọn méjèèjì.

**CoinPayments** kò ṣe àtòkọ ZEC nínú àtòkọ owó v2 rẹ̀, àtòkọ àtijọ́ rẹ̀, tàbí API owó tó wà lọ́wọ́lọ́wọ́, àpilẹ̀kọ Zcash rẹ̀ sì ń darí sí ojúewé ìbẹ̀rẹ̀ báyìí.

**CoinGate** kò ṣe àtòkọ ZEC lórí ojúewé owó tí ó ń ṣe àtìlẹ́yìn fún tàbí nínú API àkọsílẹ̀ rẹ̀. A kò kéde yíyọ kúrò, nítorí náà a kò mọ ìdí àti ọjọ́ náà.

Bí ọ̀kan nínú wọn bá tún gba Zcash, tún fi í kún un pẹ̀lú ọjọ́ ìjẹ́rìí tuntun.

## Mímú kí ojúewé yìí péye

Ìtìlẹ́yìn fún owó ìkọ̀kọ̀ máa ń yí padà, nítorí náà ojúewé yìí dára tó bí àyẹ̀wò tó kẹ́yìn. Nígbà tí o bá tún un yẹ̀wò:

1. Ṣàyẹ̀wò àtòkọ owó tàbí API ti olùpèsè fúnra rẹ̀. Àtòkọ ẹni kẹta ti di àtijọ́ fún àwọn ẹ̀rọ ìṣiṣẹ́ méjèèjì tí a yọ lókè.
2. Ṣàyẹ̀wò irú àwọn Àdírẹ́sì Zcash tí a ń ṣe àtìlẹ́yìn fún. “Ó ń ṣe àtìlẹ́yìn fún Zcash” sábà máa ń túmọ̀ sí Àdírẹ́sì Gbangba nìkan.
3. Ṣe àtúnṣe ọjọ́ ìjẹ́rìí nínú tábìlì àti apá olùpèsè náà.
