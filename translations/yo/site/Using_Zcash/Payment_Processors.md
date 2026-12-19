<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Àwọn Olùṣàkóso Zcash Payment

Àwọn ọ̀nà 8 láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn lẹ́gbẹ̀ẹ́ ara wọn. A ṣàyẹ̀wò ọ̀kọ̀ọ̀kan lòdì sí ojúlé àti API ti olùpèsè fúnra rẹ̀ ní **29 Oṣù Keje 2026**. Àtìlẹ́yìn fún àwọn owó oníṣírò Àṣírí máa ń yí padà léraléra, nítorí náà jẹ́rìí sí i lórí ojúlé olùpèsè kí o tó so ó mọ́ ètò rẹ.

## Èwo ni o yẹ kí o yàn

Fún Àṣírí àti ìṣàkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ, tàbí **Zcash Payment Service** bí o bá lè fi kóòdù díẹ̀ kún ojúlé rẹ. Gbogbo wọn jẹ́ Tí a dáàbò bò, orísun wọn sì ṣí sílẹ̀, wọn kò sì di owó mú fún ọ.

Fún gbígba Ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ẹnu-ọ̀nà Ìsanwó tí a gbàlejò tí àwọn Ìsanwó Gbangba bá ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá Ìsanwó dúró (wo ìkéde ọjọ́ tó wà nínú àkọsílẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án báyìí.

Ohun pàtàkì kan láti tún sọ: olùṣàkóso tí ó ń ṣiṣẹ́ pẹ̀lú Gbangba nìkan máa ń tẹ iye Ìsanwó kọ̀ọ̀kan àti Àdírẹ́sì sórí blockchain. Pẹ̀lú olùṣàkóso Olùtọ́jú tí a gbàlejò èyíkéyìí, o máa ń fi viewing key rẹ fún wọn, kí ilé-iṣẹ́ náà lè rí àwọn Ìsanwó rẹ bó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbígbàlejò fúnra rẹ ni ọ̀nà kan ṣoṣo láti yẹra fún èyí.

**Ìkìlọ̀ iṣẹ́ ZGo, 29 Oṣù Keje 2026.** Ẹ̀rọ ẹ̀yìn ZGo ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojúewé yìí. A kò kọ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ń ṣiṣẹ́ nínú àwùjọ lóṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

## Fi àwọn àṣàyàn wé ara wọn

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Bí a ṣe ń ka àwọn káàdì

- **Ìtọ́jú** túmọ̀ sí bóyá olùṣàkóso náà di ZEC rẹ mú. Olùtọ́jú ni ẹni tí ó ń fi í ránṣẹ́ sí Àpò Owó tí ìwọ ń ṣàkóso.
- **Tí a dáàbò bò ZEC** túmọ̀ sí bóyá a lè sanwó sínú Púùlù tí a dáàbò bò. Gbangba nìkan túmọ̀ sí pé iye náà àti àwọn Àdírẹ́sì wà ní gbangba lórí blockchain.
- **Gbàlejò fúnra rẹ** túmọ̀ sí bóyá o lè ṣiṣẹ́ sọ́fítíwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan ní àárín.
- **Owó oníṣòwò** kò ní Owó Nẹ́tíwọ́ọ̀kì Zcash nínú, èyí tí ẹnìkan ń san ní gbogbo ọ̀ràn.

Níbi tí olùpèsè kò ti tẹ ohun kan jáde, àkọsílẹ̀ náà sọ pé “a kò sọ” tàbí “a kò ṣe àkọsílẹ̀ rẹ̀” dípò kí a máa fojú díwọ̀n. Èyí kò túmọ̀ sí “kò sí”.

## [CipherPay](https://www.cipherpay.app)

*Gba Zcash láàárín ìṣẹ́jú díẹ̀, kì í ṣe Olùtọ́jú, kò gba dátà olùra, kò sí alárinà.*

O fún CipherPay ní kọ́kọ́rọ́ ìwo-nìkan, nítorí náà àwọn Ìsanwó lọ tààrà sí Àpò Owó tìrẹ, kò sì di owó mú láéláé. Ó ń lo Àdírẹ́sì tuntun fún gbogbo risiti.

Orchard nìkan. Kò sí Sapling tàbí àtìlẹ́yìn Gbangba, bó tilẹ̀ jẹ́ pé README ibi ìpamọ́ sọ̀rọ̀ nípa Sapling.

Ó jẹ́ 1% fún Ìsanwó kọ̀ọ̀kan, kò sì ná ohunkóhun bí o bá ń ṣiṣẹ́ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun ṣíṣí sílẹ̀, gẹ́gẹ́ bí fáìlì ìṣiṣẹ́ Rust pẹ̀lú SQLite tàbí àwòrán Docker. Kò sí KYC, àwọn olùra kò sì nílò àkọọ́lẹ̀.

Àwọn ìsopọ̀ ètò bo Shopify, WooCommerce, REST API, ìsanwó lórí ayélujára tí a gbàlejò, àwọn ìjápọ̀ Ìsanwó, àti QR fún ìsanwó ojúkojú.

Àwọn ohun méjì láti ronú lé lórí. Ó bẹ̀rẹ̀ ní Oṣù Kejì 2026, kò sì ní àyẹ̀wò ààbò tí a tẹ jáde. Lórí ipele tí a gbàlejò, olùṣiṣẹ́ náà di viewing key rẹ mú, ó sì lè rí àwọn Ìsanwó rẹ. Bí o bá gbàlejò fúnra rẹ, èyí kì í ṣẹlẹ̀. Àwọn Ìsanwó tí a dáàbò bò tún jẹ́ ìkẹyìn, nítorí náà fún ìsanpadà, olùra gbọ́dọ̀ fún ọ ní Àdírẹ́sì.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server jẹ́ olùṣàkóso Ìsanwó owó oníṣírò orísun-ṣíṣí-sílẹ̀ tí a gbàlejò fúnra rẹ.*

Àṣàyàn tó lágbára jù lọ nípa ìtọ́jú. Ẹ̀rọ ẹ̀yìn Àpò Owó rẹ̀ jẹ́ ti ìwo-nìkan, kò sì di seed tàbí kọ́kọ́rọ́ àṣírí mú; nítorí náà, bí ẹ̀rọ olupin tilẹ̀ bá bàjẹ́, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó bo Sapling, Orchard àti Àwọn Àdírẹ́sì Apapọ̀. Kò sí àṣàyàn Gbangba, nítorí náà má ṣe gbèrò pé yóò wà.

Láti fi í sórí ẹ̀rọ, o nílò ẹ̀ka fork btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti inú Àpò Owó bíi Zkool tàbí Zingo. Ní ìbẹ̀rẹ̀, ó ń bá lightwalletd jíjìn sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ààlà kan láti mọ̀: plugin náà ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù tó wà lórí ẹ̀rọ iṣẹ́ kan, nítorí náà má ṣe ṣiṣẹ́ rẹ̀ lórí ẹ̀rọ olupin tí a pín. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọ́fítíwè náà fúnra rẹ kò ní owó. O san Owó Nẹ́tíwọ́ọ̀kì Zcash àti iye tí ìgbàlejò rẹ ná.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Olùṣàkóso Zcash payment ọ̀fẹ́ tí a gbàlejò fúnra rẹ fún àwọn oníṣòwò orí ayélujára, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí tí a fi sínú ohun èlò gẹ́gẹ́ bí àpò crate Rust.*

Olùṣàkóso ọ̀fẹ́, orísun ṣíṣí sílẹ̀ (MIT) tí Andrew Arnott kọ́, ẹni tí ó ti ń lò ó fún àwọn Ìsanwó gidi nínú ohun èlò tirẹ̀.

Kò di ohunkóhun mú láé àfi kọ́kọ́rọ́ ìwo tó ń wọlé (UIVK). Ó lè rí bí àwọn Ìsanwó ṣe ń dé, ṣùgbọ́n kò lè ná wọn, nítorí náà, bí ẹ̀rọ olupin tilẹ̀ bá bàjẹ́, kò lè gbé owó rẹ lọ. Kọ́kọ́rọ́ náà wà lórí ẹ̀rọ olupin tìrẹ, nítorí náà kò sí ilé-iṣẹ́ tó lè rí àwọn Ìsanwó rẹ pẹ̀lú.

Gbogbo ìsanwó ní Àdírẹ́sì Apapọ̀ tuntun pẹ̀lú àwọn olùgbà Sapling àti Orchard, kò sì ní ti Gbangba. Àwọn Ìsanwó lọ tààrà sí Àpò Owó tìrẹ.

Kò sí owó, àkọọ́lẹ̀ tàbí mítà lílo. O san Owó Nẹ́tíwọ́ọ̀kì Zcash àti owó ìgbàlejò rẹ.

A lè gbàlejò fúnra rẹ nìkan: àpótí Docker kan, tàbí crate Rust kan nínú ohun èlò tí o ti ń ṣiṣẹ́. Ó ka chain láti inú ẹ̀rọ olupin lightwalletd tí o bá yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣètò rẹ̀ nílò kóòdù, kì í ṣe plugin. Ojúlé rẹ ń béèrè lọ́wọ́ iṣẹ́ náà fún Àdírẹ́sì Ìsanwó àti kóòdù QR nígbà ìsanwó, iṣẹ́ náà sì ń sọ fún ojúlé rẹ nígbà tí owó bá dé nípasẹ̀ webhooks tí a fọwọ́ sí. Oníbàárà npm wà fún àwọn ẹ̀yìn JavaScript àti TypeScript, àti [ilé ìtajà àfihàn](https://github.com/nerdcash/zcash-payment-demo-store) orísun-ṣíṣí-sílẹ̀ tí o lè ṣe àfarawé. Kò sí plugin Shopify tàbí WooCommerce, nítorí náà o nílò láti ṣàkóso kóòdù ojúlé rẹ, tàbí ní Olùdàgbàsókè Sọ́fítíwè tó lè ṣe bẹ́ẹ̀.

Àwọn ohun láti ronú lé lórí. Ó ṣẹ̀ṣẹ̀ bẹ̀rẹ̀: ibi ìpamọ́ náà bẹ̀rẹ̀ ní Oṣù Kẹfà 2026, oníbàárà npm wà ní ẹ̀yà 0.1, kò tíì sí ẹ̀dà tí a fi àmì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ jáde. API rẹ̀ kò ní ìwọlé tirẹ̀, nítorí náà pa á mọ́ lórí nẹ́tíwọ́ọ̀kì àdáni, má sì ṣí i sí ayélujára láéláé. Bíi ti gbogbo Ìsanwó tí a dáàbò bò, fún ìsanpadà, olùra gbọ́dọ̀ fún ọ ní Àdírẹ́sì.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo jẹ́ pèpéle ìsanwó ẹ̀rọ itanna tí ó lọ tààrà láti ọ̀dọ̀ oníbàárà rẹ sí ọ, láìsí ẹni kẹta kankan.*

Pẹpẹ ìsanwó tí o ń ṣiṣẹ́ nínú ẹ̀rọ aṣàwákiri, nítorí náà kọ̀ǹpútà alágbèéká, tábìlẹ́ẹ̀tì tàbí fóònù lè di ibi ìsanwó. Plugin WooCommerce àti REST API tún wà. Vergara Technologies ló kọ́ ọ, Owó ìtìlẹ́yìn Zcash Community Grants sì ni ó ná, títí kan ìyípadà láti zcashd sí Zebra.

Owó lọ láti ọ̀dọ̀ oníbàárà tààrà sí Àpò Owó rẹ, kò sí ẹni tó wà láàárín.

Tí a dáàbò bò, ó bo Sapling àti Orchard nípasẹ̀ Àwọn Àdírẹ́sì Apapọ̀, ó sì ń tẹ̀lé ZIP 321. Kò sí orísun tuntun tó sọ pé ó ń bójútó àwọn Àdírẹ́sì Gbangba, nítorí náà ojúewé yìí kò tún sọ bẹ́ẹ̀.

O kò lè gbàlejò rẹ̀ fúnra rẹ ní ti gidi. ZGo ń ṣiṣẹ́ amáyédẹrùn Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà ìgbékalẹ̀ jáde. Orísun náà wà ní gbangba lórí ẹ̀rọ Git ti olùtọ́jú fúnra rẹ̀, ṣùgbọ́n ẹ̀dà GitLab tí àwọn ènìyàn sábà máa ń rí jẹ́ àwòkọ àtijọ́ ti 2022.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn ìgbà ìṣiṣẹ́ tí a ti sanwó tẹ́lẹ̀, ó sì nílò ìgbà Pro fún WooCommerce, ṣùgbọ́n ojúewé iye owó kò ṣeé dé báyìí, nítorí náà a kò sọ iye owó kankan níbí.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa jẹ́ nẹ́tíwọ́ọ̀kì Ìsanwó tí ó jẹ́ kí àwọn oníbàárà ná àwọn ohun ìní ẹ̀rọ itanna, pẹ̀lú Zcash, ní àwọn ibi ìtajà nípasẹ̀ Àpò Owó tí wọ́n ń ṣàkóso fúnra wọn.*

Flexa kì í ṣe ẹnu-ọ̀nà ìsanwó, nítorí náà kì í ṣe swap fún àwọn yòókù níbí. Oníbàárà ṣí Àpò Owó tí a ti múra sílẹ̀ fún Flexa bíi Zodl, ó fi kóòdù ìgbà-kan ṣoṣo hàn, ṣọ́ọ̀bù náà sì ṣàyẹ̀wò rẹ̀. Kò sí risiti ZEC tàbí plugin ìṣòwò orí ayélujára.

Oníbàárà máa ń pa àwọn owó tirẹ̀ mọ́ títí di àkókò tí ó bá sanwó. Ìwọ gẹ́gẹ́ bí oníṣòwò kò gba ZEC láéláé. Flexa ń ṣe ìsanwó ìkẹyìn fún ọ ní owó orílẹ̀-èdè tí o bá yàn, nítorí náà àwọn ọ̀ràn kírípítò wà lọ́wọ́ wọn.

Ìkéde ti ara Flexa ṣàpèjúwe ìsopọ̀ Zcash gẹ́gẹ́ bí sísanwó pẹ̀lú ZEC tí a dáàbò bò. Irú Àdírẹ́sì tí Flexa ń sanwó sí kò sí ní àkọsílẹ̀ kankan.

Owó náà jẹ́ 1% fún Ìsanwó kọ̀ọ̀kan, pẹ̀lú ìyípadà owó àti ìtọ́jú tí ó wà nínú rẹ̀ láìsí owó àfikún.

Ó ń ṣiṣẹ́ ní Orílẹ̀-èdè Amẹ́ríkà àti, láti Oṣù Keje 2026, ní àwọn orílẹ̀-èdè àti agbègbè SEPA 37. A kò sọ bóyá a lè ná ZEC ní pàtó ní Yúróòpù.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments jẹ́ ẹnu-ọ̀nà ìsanwó kírípítò tí ó jẹ́ kí àwọn oníṣòwò gba Zcash payments àti ọrẹ nírọ̀rùn.*

Kò sí àtìlẹ́yìn Tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ pé kí o ṣètò Àdírẹ́sì Gbangba fún Zcash, ZEC sì ni owó kan ṣoṣo tí wọ́n yà sọ́tọ̀ ní ọ̀nà yẹn. Gbogbo Ìsanwó tí o bá gbà wà ní gbangba lórí blockchain.

Kì í ṣe Olùtọ́jú láti ìbẹ̀rẹ̀. Àwọn ìbéèrè àti ìdáhùn wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì í di kọ́kọ́rọ́ àdáni mú láéláé. Iye owó ìtọ́jú àṣàyàn wà, nítorí náà ṣàyẹ̀wò ètò àkọọ́lẹ̀ rẹ bí o bá fẹ́ dájú.

Owó jẹ́ 0.5% fún ìsanwó tààrà, tàbí 1% fún ọ̀pọ̀ owó orílẹ̀-èdè, iye tí a dì mú, tàbí àwọn ìsanwó “olùlò ló san owó”, pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà káàkiri àgbáyé àyàfi níbi tí òfin ti fòfin de. O kò nílò KYC láti bẹ̀rẹ̀ gbígba kírípítò, ṣùgbọ́n o nílò rẹ̀ láti yọ owó orílẹ̀-èdè jáde.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio jẹ́ ẹnu-ọ̀nà ìsanwó owó oníṣírò tí ó ti ṣe àtòjọ àtìlẹ́yìn Zcash. A ti dá ṣíṣe Ìsanwó dúró lọ́wọ́lọ́wọ́; wo ìkéde ọjọ́ tó wà lókè.*

> **A dá Ìsanwó dúró — a ṣàyẹ̀wò ní 12 Oṣù Kọkànlá 2026.** Ojúlé Plisio [](https://plisio.net/) sọ pé wọ́n dá àwọn Ìsanwó tó ń wọlé àti tó ń jáde dúró fún ìgbà díẹ̀ nígbà tí iṣẹ́ ìmúpadàbọ̀ ń lọ lọ́wọ́. Ṣàyẹ̀wò lọ́dọ̀ olùpèsè kí o tó fi owó ránṣẹ́. Ojúewé tó dá lórí Zcash ń dá 404 padà lọ́wọ́lọ́wọ́; èyí kò fi hàn pé a ti yọ ZEC kúrò nínú àtòjọ. A ṣe àyẹ̀wò àwọn àlàyé owó, ìtọ́jú àti àtìlẹ́yìn Àdírẹ́sì tó wà ní ìsàlẹ̀ ní 29 Oṣù Keje 2026, a kò sì tún jẹ́rìí sí wọn.

Ka a sí Olùtọ́jú. Ìpolówó Plisio pè é ní èyí tí kì í ṣe Olùtọ́jú, ṣùgbọ́n àwọn ojúewé ìrànlọ́wọ́ tirẹ̀ ṣàlàyé àwọn ìwọ́ntúnwọ̀nsì owó lórí pèpéle, ìpamọ́ tútù àti ètò yíyọ owó. A kò lè jẹ́rìí sí ẹ̀sùn pé kì í ṣe Olùtọ́jú.

Plisio kò sọ irú Àdírẹ́sì Zcash tí ó ń lò láéláé, nítorí náà gbà pé Gbangba ni títí tí ẹnìkan yóò fi fìdí òdì rẹ̀ múlẹ̀.

Àpò Owó náà jẹ́ ọ̀fẹ́, ẹnu-ọ̀nà ìsanwó àti API sì jẹ́ 0.5%, White Label sì jẹ́ 1.5%. White Label jẹ́ iṣẹ́ tí wọ́n gbàlejò tí wọ́n tún sọ orúkọ rẹ̀ di tuntun, kì í ṣe ìgbàlejò fúnra rẹ.

O kò nílò KYC láti gba Ìsanwó, a kò sì tẹ àtòjọ àwọn orílẹ̀-èdè tí a kò gbà láti lò jáde.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay jẹ́ pèpéle Ìsanwó owó oníṣírò tí ó ń ṣe àtìlẹ́yìn fún Zcash payments.*

Binance kọ àwọn ZEC tí a rán láti Àdírẹ́sì tí a dáàbò bò. Ìkọ̀ yẹn ni ìdí tí a fi dá Àdírẹ́sì TEX sílẹ̀.

Olùtọ́jú ni ní kíkún. Àwọn Ìsanwó ń rìn lórí-chain láàárín àwọn Àpò Owó Binance Pay, o sì nílò àkọọ́lẹ̀ Binance tí a ti fìdí rẹ̀ múlẹ̀.

Gbigbe owó láàárín Àpò Owó jẹ́ ọ̀fẹ́, yíyọ owó oníṣòwò jẹ́ 0.8% tó pọ̀ jù lọ sí 5 USD, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá ó wà ní agbègbè rẹ kí o tó gbẹ́kẹ̀ lé e. A kò pèsè Binance Pay ní àwọn orílẹ̀-èdè àti ẹ̀ka iṣẹ́ kan, ZEC sì ti yọ kúrò fún àwọn olùlò ní France, Spain, Italy àti Poland láti 2023, iṣẹ́ ní EEA náà sì ti ní ìdàrúdàpọ̀ lábẹ́ MiCA.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## Kò gba ZEC mọ́

Àwọn méjèèjì yìí wà nínú àtòjọ níbí tẹ́lẹ̀. A ṣàyẹ̀wò àtòjọ owó gidi ti olùpèsè kọ̀ọ̀kan ní 29 Oṣù Keje 2026, Zcash kò sì sí mọ́ nínú àwọn méjèèjì.

**CoinPayments** kò ṣe àtòjọ ZEC nínú àtòjọ owó v2 rẹ̀, àtòjọ àtijọ́ rẹ̀, tàbí API owó rẹ̀ tó wà lórí ayélujára; àpilẹ̀kọ Zcash rẹ̀ sì ń darí lọ sí ojúewé ìbẹ̀rẹ̀ báyìí.

**CoinGate** kò ṣe àtòjọ ZEC lórí ojúewé owó tí ó ń ṣe àtìlẹ́yìn fún, tàbí nínú API gbogbogbò rẹ̀. Wọn kò kéde ìyọkúrò rẹ̀, nítorí náà a kò mọ ìdí àti ọjọ́ rẹ̀.

Bí ọ̀kan nínú wọn bá tún mú Zcash padà, fi í kún un lẹ́ẹ̀kan sí i pẹ̀lú ọjọ́ ìjẹ́rìí tuntun.

## Bí a ṣe ń pa ojúewé yìí mọ́ ní pípé

Àtìlẹ́yìn owó Àṣírí máa ń yí padà, nítorí náà bí àyẹ̀wò rẹ̀ tó kẹ́yìn ṣe rí ló ń pinnu bóyá ojúewé yìí péye. Nígbà tí o bá tún un yẹ̀wò:

1. Ṣàyẹ̀wò àtòjọ owó tàbí API ti olùpèsè fúnra rẹ̀. Àtòjọ àwọn ẹni kẹta ti di àtijọ́ fún àwọn olùṣàkóso méjèèjì tí a yọ kúrò lókè.
2. Ṣàyẹ̀wò irú Àdírẹ́sì Zcash tí wọ́n ń ṣe àtìlẹ́yìn fún. “Ó ń ṣe àtìlẹ́yìn fún Zcash” sábà máa ń túmọ̀ sí Àdírẹ́sì Gbangba nìkan.
3. Ṣàtúnṣe ọjọ́ ìjẹ́rìí nínú tábìlì àti ní abala olùpèsè náà.
