<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Payment Àwọn Ẹ̀rọ Ìsanwó

Àwọn ọ̀nà 8 láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn ní ẹ̀gbẹ́gbẹ́. A ṣàyẹ̀wò ọ̀kọ̀ọ̀kan nípa lílo ojúlé àti API olùpèsè fúnra rẹ̀ ní **29 July 2026**. Àtìlẹ́yìn fún àwọn owó ìkọ̀kọ̀ máa ń yí padà lọ́pọ̀ ìgbà, nítorí náà jẹ́rìí lórí ojúlé olùpèsè kí o tó so ó pọ̀.

## Èwo ni kí o yàn

Fún Àṣírí àti ìṣàkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ̀, tàbí **Zcash Payment Service** bí o bá lè fi kóòdù díẹ̀ kún ojúlé rẹ. Gbogbo wọn jẹ́ Tí a dáàbò bò, orísun wọn ṣí sílẹ̀, wọn kò sì di owó rẹ mú.

Fún gbígba Ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ẹnu-ọ̀nà Ìsanwó tí a gbàlejò, níbi tí Gbangba ti ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá Ìsanwó dúró (wo ìfitónilétí tó ní ọjọ́ tí ó wà nínú àkọsílẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án lọ́wọ́lọ́wọ́.

Ohun kan tó yẹ ká tún tẹnu mọ́ ni pé: ẹ̀rọ ìsanwó tí ó gba Gbangba nìkan máa ń tẹ iye Ìsanwó kọ̀ọ̀kan àti Àdírẹ́sì Kírípítò rẹ̀ jáde lórí blockchain. Pẹ̀lú ẹ̀rọ ìsanwó èyíkéyìí tí a gbàlejò tí kì í ṣe Olùtọ́jú, o máa fún wọn ní viewing key rẹ, nítorí náà ilé-iṣẹ́ náà lè rí àwọn Ìsanwó rẹ bó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbígbàlejò fúnra rẹ ni ọ̀nà kan ṣoṣo láti yẹra fún èyí.

**Ìkìlọ̀ nípa iṣẹ́ ZGo, 29 July 2026.** Ẹ̀rọ ẹ̀yìn ZGo ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojúewé yìí. A kò kọ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ṣiṣẹ́ nínú àwùjọ ní oṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

## Fi àwọn àṣàyàn wé ara wọn

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Bí a ṣe ń ka àwọn káàdì

- **Ìtọ́jú** túmọ̀ sí bóyá ẹ̀rọ ìsanwó náà di ZEC rẹ mú. Tí kì í ṣe Olùtọ́jú túmọ̀ sí pé ó lọ sí Àpò Owó tí o ṣàkóso.
- **ZEC tí a dáàbò bò** túmọ̀ sí bóyá a lè fi owó ránṣẹ́ sí Púùlù tí a dáàbò bò. Gbangba nìkan túmọ̀ sí pé iye owó àti Àdírẹ́sì Kírípítò wà ní gbangba lórí blockchain.
- **Gbàlejò fúnra rẹ** túmọ̀ sí bóyá o lè ṣiṣẹ́ sọ́fítìwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan láàárín.
- **Owó oníṣòwò** kò kan owó Zcash Nẹ́tíwọ́ọ̀kì, èyí tí ẹnìkan máa ń san ní gbogbo ọ̀ràn.

Níbi tí olùpèsè kò ti tẹ ohun kan jáde, àkọsílẹ̀ náà sọ pé “a kò sọ” tàbí “a kò ṣe àkọsílẹ̀” dípò kí a máa sọ àsọtẹ́lẹ̀. Èyí kò túmọ̀ sí “rárá”.

## [CipherPay](https://www.cipherpay.app)

*Gba Zcash láàárín ìṣẹ́jú díẹ̀, kì í ṣe Olùtọ́jú, kò sí dátà olùrà, kò sí alárinà.*

O fún CipherPay ní kọ́kọ́rọ́ wíwo nìkan, nítorí náà àwọn Ìsanwó lọ tààrà sí Àpò Owó tirẹ, kò sì di owó mú láé. Ó máa ń lo Àdírẹ́sì tuntun fún gbogbo risiti.

Orchard nìkan. Kò sí Sapling tàbí àtìlẹ́yìn Gbangba, bí ó tilẹ̀ jẹ́ pé README ibi ìpamọ́ náà mẹ́nuba Sapling.

Ó jẹ́ 1% fún Ìsanwó kọ̀ọ̀kan, kò sì ná ohunkóhun tí o bá ń ṣiṣẹ́ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun ṣíṣí, gẹ́gẹ́ bí fáìlì alágbèéká Rust pẹ̀lú SQLite tàbí àwòrán Docker. Kò sí KYC, àwọn olùrà kò sì nílò àkáǹtì.

Àwọn ìsopọ̀ rẹ̀ ní Shopify, WooCommerce, REST API, ibi ìsanwó tí a gbàlejò, àwọn ìjápọ̀ ìsanwó àti QR fún ẹni tí ń san ní ojúkojú.

Àwọn ohun méjì ló yẹ ká gbé yẹ̀wò. Ó bẹ̀rẹ̀ ní February 2026, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. Ní ipele tí a gbàlejò, olùṣiṣẹ́ náà di viewing key rẹ mú, nítorí náà ó lè rí àwọn Ìsanwó rẹ. Gbígbàlejò fúnra rẹ ló mú èyí kúrò. Àwọn Ìsanwó tí a dáàbò bò tún jẹ́ ìkẹyìn, nítorí náà fún ìsanpadà, olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì Kírípítò kan.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server jẹ́ ẹ̀rọ ìsanwó owó oní-nọ́ńbà tí orísun rẹ̀ ṣí sílẹ̀, tí o gbàlejò fúnra rẹ.*

Èyí ni àṣàyàn tó lágbára jù lọ nípa ìtọ́jú. Ẹ̀rọ ẹ̀yìn Àpò Owó rẹ̀ kàn ń wò nìkan, kò sì di irúgbìn tàbí kọ́kọ́rọ́ àṣírí mú, nítorí náà kódà bí ẹnìkan bá gba olupin náà, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó bo Sapling, Orchard àti Unified Addresses. Kò sí ọ̀nà àfikún Gbangba, nítorí náà má ṣe gbèrò pé yóò wà.

Láti fi sori ẹ̀rọ, o nílò ẹ̀ka btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti Àpò Owó bíi Zkool tàbí Zingo. Ní àìyípadà, ó ń bá lightwalletd jíjìn sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ìdíwọ̀ kan tí o yẹ kí o mọ̀: plug-in náà ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù tó wà lórí àpẹẹrẹ kan, nítorí náà má ṣe ṣiṣẹ́ rẹ̀ lórí olupin tí a pín. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó ọ̀tọ̀ọ̀tọ̀ fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọfítìwè náà kò gba Owó Nẹ́tíwọ́ọ̀kì. O san owó Zcash Nẹ́tíwọ́ọ̀kì àti iye owó gbígbàlejò rẹ.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ẹ̀rọ Zcash payment ọ̀fẹ́ tí o gbàlejò fúnra rẹ fún àwọn oníṣòwò lórí ayélujára, tí a ń ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí tí a fi sínú ohun èlò gẹ́gẹ́ bí crate Rust.*

Ẹ̀rọ ìsanwó MIT ọ̀fẹ́, orísun rẹ̀ sì ṣí sílẹ̀, tí Andrew Arnott ṣe, ẹni tí ó ti ń lò ó fún àwọn Ìsanwó gidi nínú app tirẹ̀.

Ohun kan ṣoṣo tí ó máa ń di mú ni kọ́kọ́rọ́ wíwo tó ń wọlé (UIVK). Ó lè rí àwọn Ìsanwó tí ń dé, ṣùgbọ́n kò lè ná wọn, nítorí náà kódà bí ẹnìkan bá gba olupin náà, kò lè gbé owó rẹ lọ. Kọ́kọ́rọ́ náà dúró lórí olupin tirẹ, nítorí náà kò sí ilé-iṣẹ́ tó lè rí àwọn Ìsanwó rẹ.

Gbogbo ibi ìsanwó máa ń gba Àdírẹ́sì iṣọ̀kan tuntun pẹ̀lú àwọn olùgbà Sapling àti Orchard, kò sì ní ti Gbangba. Àwọn Ìsanwó lọ tààrà sí Àpò Owó tirẹ.

Kò sí Owó Nẹ́tíwọ́ọ̀kì, àkáǹtì tàbí ìwọ̀n lílo. O san owó Zcash Nẹ́tíwọ́ọ̀kì àti owó gbígbàlejò rẹ.

Gbígbàlejò fúnra rẹ nìkan ni: àpótí Docker kan, tàbí crate Rust kan nínú app tí o ti ń ṣiṣẹ́. Ó ń ka chain láti olupin lightwalletd tí o yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣètò rẹ̀ nílò kóòdù, kì í ṣe plug-in. Ojúlé rẹ máa ń béèrè lọ́wọ́ iṣẹ́ náà fún Àdírẹ́sì Kírípítò ìsanwó àti kóòdù QR nígbà ìsanwó, iṣẹ́ náà sì ń sọ fún ojúlé rẹ nígbà tí owó bá dé nípasẹ̀ àwọn webhook tí a fọwọ́ sí. Client npm kan wà fún àwọn ẹ̀rọ ẹ̀yìn JavaScript àti TypeScript, àti [ṣọ́ọ̀bù àpẹẹrẹ](https://github.com/nerdcash/zcash-payment-demo-store) orísun-ṣíṣí tí o lè ṣe àfarawé. Kò sí plug-in Shopify tàbí WooCommerce, nítorí náà o nílò láti ṣàkóso kóòdù ojúlé rẹ, tàbí kí Olùdàgbàsókè Sọ́fítíwè kan tó ní agbára yẹn wà.

Àwọn ohun tó yẹ ká gbé yẹ̀wò. Ó ṣì jẹ́ tuntun: ibi ìpamọ́ náà bẹ̀rẹ̀ ní June 2026, client npm wà ní ẹ̀dà 0.1, kò tíì sí ìtújáde tí a samì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. API rẹ̀ kò ní ìwọlé tirẹ̀, nítorí náà pa á mọ́ lórí nẹ́tíwọ́ọ̀kì àdáni, má sì ṣí i sí ayélujára láé. Bákan náà, bíi gbogbo ìsanwó tí a dáàbò bò, ìsanpadà nílò kí olùrà fún ọ ní Àdírẹ́sì Kírípítò kan.

**Jẹ́rìí kẹ́yìn:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo jẹ́ pèpéle ìsanwó ẹ̀rọ itanna tó ń lọ tààrà láti ọ̀dọ̀ oníbàárà rẹ sí ọ, láìsí ẹnikẹ́ta kankan.*

Ibi ìsanwó tí o ń ṣiṣẹ́ nínú ẹ̀rọ aṣàwárí ayélujára, tó sọ kọ̀ǹpútà alágbèéká, tábìlẹ́ẹ̀tì tàbí fóònù di ibi ìsanwó. Plug-in WooCommerce àti REST API tún wà. Vergara Technologies ló kọ́ ọ, Owó ìtìlẹ́yìn sì wá láti ọ̀dọ̀ Zcash Community Grants, títí kan ìyípadà láti zcashd sí Zebra.

Owó máa ń lọ láti ọ̀dọ̀ oníbàárà tààrà sí Àpò Owó rẹ, kò sí ẹnikẹ́ni láàárín.

Tí a dáàbò bò, ó bo Sapling àti Orchard nípasẹ̀ Unified Addresses, ó sì tẹ̀lé ZIP 321. Kò sí orísun tó wà lọ́wọ́lọ́wọ́ tó sọ pé ó ń lo Àdírẹ́sì Kírípítò Gbangba, nítorí náà ojúewé yìí kò tún sọ bẹ́ẹ̀ mọ́.

O kò lè gbàlejò rẹ̀ fúnra rẹ ní tòótọ́. ZGo ń ṣàkóso ètò Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà ìfisílẹ̀ jáde. Orísun náà wà ní gbangba lórí olupin Git ti olùtọ́jú fúnra rẹ̀, bó tilẹ̀ jẹ́ pé ẹ̀dà GitLab tí àwọn ènìyàn sábà máa ń rí jẹ́ ẹ̀dà àtijọ́ ọdún 2022.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn ìgbà ìlò tí a ti sanwó tẹ́lẹ̀, ó sì nílò ìgbà ìlò Pro fún WooCommerce, ṣùgbọ́n ojúewé iye owó kò ṣeé dé lọ́wọ́lọ́wọ́, nítorí náà a kò sọ iye kankan níbí.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa jẹ́ nẹ́tíwọ́ọ̀kì Ìsanwó tó jẹ́ kí àwọn oníbàárà na àwọn dúkìá ẹ̀rọ oní-nọ́ńbà, títí kan Zcash, ní àwọn ibi títà ọjà pẹ̀lú Àpò Owó tí wọ́n ń ṣàkóso fúnra wọn.*

Flexa kì í ṣe ẹnu-ọ̀nà ibi ìsanwó, nítorí náà kì í ṣe swap fún àwọn mìíràn tó wà níbí. Oníbàárà ṣí Àpò Owó tó ń ṣe àtìlẹ́yìn fún Flexa, bíi Zodl, ó fi kóòdù ìgbà kan ṣoṣo hàn, ṣọ́ọ̀bù náà sì ṣàyẹ̀wò rẹ̀. Kò sí risiti ZEC tàbí plug-in ìṣòwò ayélujára.

Oníbàárà náà pa àwọn owó tirẹ̀ mọ́ títí di ìgbà tí ó bá sanwó. Ìwọ gẹ́gẹ́ bí oníṣòwò kò gba ZEC rí. Flexa máa ń sanwó fún ọ ní owó orílẹ̀-èdè tí o yàn, nítorí náà àwọn ọ̀ràn kírípítò wà lọ́wọ́ wọn.

Ìkéde ti Flexa fúnra rẹ̀ ṣàpèjúwe ìsopọ̀ Zcash gẹ́gẹ́ bí sísanwó pẹ̀lú ZEC tí a dáàbò bò. Irú Àdírẹ́sì wo ni Flexa ń gba sí kò sí ní ìtẹ̀jáde kankan.

Owó náà jẹ́ 1% fún Ìsanwó kọ̀ọ̀kan, pẹ̀lú ìyípadà owó àti ìtọ́jú tí kò gba owó àfikún.

Ó ń ṣiṣẹ́ ní Orílẹ̀-èdè Amẹ́ríkà, láti July 2026 sì ti wà ní orílẹ̀-èdè àti agbègbè SEPA 37. A kò sọ bóyá a lè ná ZEC ní Yúróòpù pàápàá.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments jẹ́ ẹnu-ọ̀nà ìsanwó kírípítò tó ń jẹ́ kí àwọn oníṣòwò gba Zcash payments àti ẹ̀bùn ìrànlọ́wọ́ nírọ̀rùn.*

Kò sí àtìlẹ́yìn fún ìsanwó tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ pé kí o ṣètò Àdírẹ́sì Gbangba fún Zcash, ZEC sì ni owó kan ṣoṣo tí wọ́n tọ́ka sí lọ́nà yẹn. Gbogbo Ìsanwó tí o bá gba wà ní gbangba lórí blockchain.

Kì í ṣe Olùtọ́jú ní ìbẹ̀rẹ̀. FAQ wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì í di àwọn kọ́kọ́rọ́ àdáni mú láé. Àṣàyàn ìwọ́ntúnwọ̀nsì ìtọ́jú wà, nítorí náà ṣàyẹ̀wò ètò àkáǹtì rẹ bí o bá fẹ́ rí i dájú.

Owó iṣẹ́ jẹ́ 0.5% fún Ìsanwó tààrà, tàbí 1% fún Ìsanwó owó-oríṣiríṣi, iye-owó tí a dì mú, tàbí Ìsanwó “olùlò san owó iṣẹ́”, pẹ̀lú owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà káàkiri àgbáyé àyàfi níbi tí òfin ti fòfin dè é. O kò nílò KYC láti bẹ̀rẹ̀ sí í gba kírípítò, ìwọ̀lé owó orílẹ̀-èdè nìkan ló nílò rẹ̀.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio jẹ́ ẹnu-ọ̀nà ìsanwó owó oní-nọ́ńbà tó ti ṣe àtòjọ àtìlẹ́yìn Zcash. Ìṣiṣẹ́ Ìsanwó ti dá dúró lọ́wọ́lọ́wọ́; wo ìfitónilétí tó ní ọjọ́ tó wà lókè.*

> **Ìsanwó dá dúró — a ṣàyẹ̀wò ní 12 November 2026.** Ojúlé Plisio ti [ìfiránṣẹ́ àkọ́kọ́](https://plisio.net/) sọ pé a ti dá àwọn Ìsanwó tó ń wọlé àti tó ń jáde dúró fún ìgbà díẹ̀ nígbà tí iṣẹ́ ìmúpadàbọ̀sípò ń lọ lọ́wọ́. Bá olùpèsè sọ̀rọ̀ kí o tó fi owó ránṣẹ́. Ojúewé tó jẹ́ ti Zcash nìkan ń dá 404 padà lọ́wọ́lọ́wọ́; èyí kò fi hàn pé a ti yọ ZEC kúrò. A ṣe àyẹ̀wò àwọn àlàyé owó iṣẹ́, ìtọ́jú àti àtìlẹ́yìn Àdírẹ́sì tó wà ní ìsàlẹ̀ ní 29 July 2026, a kò sì tíì tún jẹ́rìí wọn.

Ka a sí Olùtọ́jú. Ìpolówó Plisio pè é ní ohun tí kì í ṣe Olùtọ́jú, ṣùgbọ́n àwọn ojúewé ìrànlọ́wọ́ tiwọn ṣàpèjúwe ìwọ́ntúnwọ̀nsì tí a tọ́jú lórí pèpéle, ìpamọ́ tútù àti ìlànà yíyọ owó. A kò lè fìdí ẹ̀sùn pé kì í ṣe Olùtọ́jú múlẹ̀.

Plisio kò sọ irú àwọn Àdírẹ́sì Zcash tí ó ń lò rí, nítorí náà máa rò pé Gbangba ni títí ẹnìkan yóò fi jẹ́rìí ohun mìíràn.

Àpò Owó náà jẹ́ ọ̀fẹ́, ẹnu-ọ̀nà ìsanwó àti API sì jẹ́ 0.5%, White Label sì jẹ́ 1.5%. White Label túmọ̀ sí sísọ iṣẹ́ tí wọ́n gbàlejò di tirẹ ní orúkọ, kì í ṣe gbígbàlejò fúnra rẹ.

O kò nílò KYC láti gba Ìsanwó, kò sì sí àkójọ àwọn orílẹ̀-èdè tí a fòfin dè tí wọ́n tẹ̀ jáde.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay jẹ́ pèpéle Ìsanwó owó oní-nọ́ńbà tó ń ṣe àtìlẹ́yìn fún Zcash payments.*

Binance kọ̀ láti gba ZEC tí a rán láti àwọn Àdírẹ́sì tí a dáàbò bò. Ìkọ̀sílẹ̀ yẹn ló fa kí a dá àwọn Àdírẹ́sì TEX sílẹ̀.

Ó jẹ́ Olùtọ́jú pátápátá. Àwọn Ìsanwó máa ń lọ off-chain láàárín àwọn Àpò Owó Binance Pay, o sì nílò àkáǹtì Binance tí a ti jẹ́rìí.

Gbigbe owó láàárín Àpò Owó kò ní owó iṣẹ́; yíyọ owó oníṣòwò jẹ́ 0.8%, tó ní ààlà 5 USD, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá ó wà ní agbègbè rẹ kí o tó gbẹ́kẹ̀ lé e. A kò pèsè Binance Pay ní àwọn orílẹ̀-èdè àti ilé-iṣẹ́ kan, a sì ti yọ ZEC kúrò fún àwọn olùlò ní France, Spain, Italy àti Poland láti ọdún 2023, iṣẹ́ ní EEA náà sì ti ní ìdàrúdàpọ̀ lábẹ́ MiCA.

**Jẹ́rìí kẹ́yìn:** 2026-07-29

## Kò gba ZEC mọ́

A ti ṣe àtòjọ àwọn méjèèjì níbí tẹ́lẹ̀. A ṣàyẹ̀wò àkójọ owó ìsinsìnyí ti olùpèsè kọ̀ọ̀kan ní 29 July 2026, Zcash kò sì sí nínú àwọn méjèèjì mọ́.

**CoinPayments** kò fi ZEC sínú àkójọ owó v2 rẹ̀, àkójọ àtijọ́ rẹ̀ tàbí API owó ìsinsìnyí rẹ̀, àpilẹ̀kọ Zcash rẹ̀ náà sì ń darí sí ojúewé ìbẹ̀rẹ̀ báyìí.

**CoinGate** kò fi ZEC sínú ojúewé àwọn owó tí ó ń ṣe àtìlẹ́yìn fún tàbí API gbogbogbòò rẹ̀. Wọn kò kéde pé wọ́n yọ ọ́ kúrò, nítorí náà a kò mọ ìdí àti ọjọ́ náà.

Tí ọ̀kan nínú wọn bá tún mú Zcash padà, tún fi kún un pẹ̀lú ọjọ́ ìjẹ́rìí tuntun.

## Mímú kí ojúewé yìí péye

Àtìlẹ́yìn fún owó ìkọ̀kọ̀ máa ń yí padà, nítorí náà bí àyẹ̀wò ìkẹyìn rẹ̀ ṣe rí gan-an ló ń pinnu bó ṣe péye tó. Nígbà tí o bá tún un ṣe àyẹ̀wò:

1. Ṣàyẹ̀wò àkójọ owó tàbí API ti olùpèsè fúnra rẹ̀. Àkójọ ẹnikẹta kò péye mọ́ fún àwọn ẹ̀rọ ìsanwó méjèèjì tí a yọ lókè.
2. Ṣàyẹ̀wò àwọn irú Àdírẹ́sì Zcash tí ó ń ṣe àtìlẹ́yìn fún. “Ó ń ṣe àtìlẹ́yìn fún Zcash” sábà máa ń túmọ̀ sí Àdírẹ́sì Gbangba nìkan.
3. Ṣàtúnṣe ọjọ́ ìjẹ́rìí nínú tábìlì àti ní apá olùpèsè náà.
