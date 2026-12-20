<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Payment Àwọn Ẹ̀rọ Ìṣiṣẹ́

Àwọn ọ̀nà 8 láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn ní ẹ̀gbẹ́gbẹ́. A ṣàyẹ̀wò ọ̀kọ̀ọ̀kan lòdì sí ojúlé àti API olùpèsè fúnra rẹ̀ ní **29 July 2026**. Àtìlẹ́yìn fún àwọn owó àṣírí máa ń yí padà lọ́pọ̀ ìgbà, nítorí náà jẹ́rìí lórí ojúlé olùpèsè kí o tó so ó mọ́ ètò rẹ.

## Èwo ni kí o yan

Fún àṣírí àti ìṣàkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ, tàbí **Zcash Payment Service** bí o bá lè fi díẹ̀ kódù kún ojúlé rẹ. Gbogbo wọn ni Tí a dáàbò bò, orísun-ṣíṣí, wọn kò sì di owó mú fún ọ.

Fún gbígba ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ẹnu-ọ̀nà ìsanwó tí a gbàlejò, níbi tí ìsanwó Gbangba ti ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá ìsanwó dúró (wo ìkìlọ̀ tó ní ọjọ́ nínú àkọsílẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án lọ́wọ́lọ́wọ́.

Ohun pàtàkì kan láti tún sọ ni pé: ẹ̀rọ ìṣiṣẹ́ tí ó gba ti Gbangba nìkan máa ń tẹ gbogbo iye ìsanwó àti Àdírẹ́sì Kírípítò jáde lórí blockchain. Pẹ̀lú gbogbo ẹ̀rọ ìṣiṣẹ́ Olùtọ́jú tí kì í ṣe ti ìtọ́jú owó tí a gbàlejò, o máa fún wọn ní viewing key rẹ, nítorí náà ilé-iṣẹ́ náà lè rí ìsanwó rẹ bó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbígbàlejò rẹ fúnra rẹ ni ọ̀nà kan ṣoṣo láti yẹra fún èyí.

**Ìkìlọ̀ iṣẹ́ ZGo, 29 July 2026.** Backend ZGo ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojúewé yìí. A kò kọ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ṣiṣẹ́ nínú àwùjọ ní oṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

## Fi àwọn àṣàyàn wé ara wọn

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Bí a ṣe ń ka àwọn káàdì

- **Ìtọ́jú owó** ni bóyá ẹ̀rọ ìṣiṣẹ́ náà di ZEC rẹ mú. Kì í ṣe ìtọ́jú owó túmọ̀ sí pé ó lọ sí Àpò Owó tí o ń ṣàkóso.
- **ZEC Tí a dáàbò bò** ni bóyá a lè sanwó sí Púùlù tí a dáàbò bò. Gbangba nìkan túmọ̀ sí pé iye àti Àdírẹ́sì Kírípítò wà ní gbangba lórí blockchain.
- **Gbàlejò fúnra rẹ** ni bóyá o lè ṣiṣẹ́ sọ́fítíwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan láàárín.
- **Owó ìṣòwò** kò ní Zcash Owó Nẹ́tíwọ́ọ̀kì, èyí tí ẹnìkan máa ń san ní gbogbo ọ̀ràn.

Níbi tí olùpèsè kò ti tẹ ohun kan jáde, àkọsílẹ̀ náà sọ pé “a kò sọ” tàbí “a kò ṣe àkọsílẹ̀” dípò kí ó sọ àsọtẹ́lẹ̀. Èyí kò túmọ̀ sí “kò sí”.

## [CipherPay](https://www.cipherpay.app)

*Gba Zcash láàárín ìṣẹ́jú díẹ̀, Kì í ṣe Olùtọ́jú, Kò gba dátà olùrà, Kò sí alárinà.*

O fún CipherPay ní kọ́kọ́rọ́ wíwo nìkan, nítorí náà ìsanwó lọ tààrà sí Àpò Owó tìrẹ, kò sì di owó mú rárá. Ó ń lo Àdírẹ́sì tuntun fún gbogbo risiti.

Orchard nìkan. Kò sí Sapling tàbí àtìlẹ́yìn Gbangba, bó tilẹ̀ jẹ́ pé README ibi ìpamọ́ náà mẹ́nu kan Sapling.

Ó ná 1% fún ìsanwó kọ̀ọ̀kan, kò sì ná ohunkóhun bí o bá ṣiṣẹ́ ẹ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun-ṣíṣí, gẹ́gẹ́ bí fáìlì alakomeji Rust pẹ̀lú SQLite tàbí àwòrán Docker. Kò sí KYC, àwọn olùrà kò sì nílò àkọọ́lẹ̀.

Àwọn ìṣọ̀kan rẹ̀ ní Shopify, WooCommerce, REST API, ìsanwó ní ojú ìṣàyẹ̀wò tí a gbàlejò, àwọn ìjápọ̀ ìsanwó, àti QR fún ìsanwó ojúkojú.

Ohun méjì láti ronú lé lórí. A ṣe ìfilọ́lẹ̀ rẹ̀ ní February 2026, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. Ní ipele tí a gbàlejò, olùṣiṣẹ́ di viewing key rẹ mú, nítorí náà ó lè rí ìsanwó rẹ. Gbígbàlejò fúnra rẹ yọ èyí kúrò. Ìsanwó tí a dáàbò bò tún jẹ́ ìkẹyìn, nítorí náà fún ìpadà owó olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì Kírípítò kan.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server jẹ́ ẹ̀rọ ìṣiṣẹ́ ìsanwó owó krípítò orísun-ṣíṣí, tí o lè gbàlejò fúnra rẹ.*

Èyí ni àṣàyàn tó dára jù lọ nípa ìtọ́jú owó. Backend Àpò Owó rẹ̀ jẹ́ fún wíwo nìkan, kò sì di irúgbìn tàbí kọ́kọ́rọ́ àṣírí mú, nítorí náà bí olupin bá tilẹ̀ bàjẹ́, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó bo Sapling, Orchard àti Unified Addresses. Kò sí ìpadàbọ̀ Gbangba, nítorí náà má ṣe gbèrò pé irú bẹ́ẹ̀ wà.

Láti fi í sí ẹ̀rọ, o nílò fork btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti inú Àpò Owó bíi Zkool tàbí Zingo. Ní àìyípadà, ó ń bá lightwalletd jíjìn sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ààlà kan láti mọ̀: plug-in náà ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù lórí àpẹẹrẹ kan, nítorí náà má ṣe ṣiṣẹ́ ẹ lórí olupin tí a pín. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọ́fítíwè náà fúnra rẹ̀ kò ní owó. O san Zcash Owó Nẹ́tíwọ́ọ̀kì àti iye owó ìgbàlejò rẹ.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ẹ̀rọ ìṣiṣẹ́ Zcash payment ọ̀fẹ́, tí o lè gbàlejò fúnra rẹ fún àwọn oníṣòwò orí ayélujára, tí a lè ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí fi sínú ohun èlò gẹ́gẹ́ bí crate Rust.*

Ẹ̀rọ ìṣiṣẹ́ ọ̀fẹ́, orísun-ṣíṣí (MIT) ni Andrew Arnott kọ́, ẹni tó ti ń lò ó fún ìsanwó gidi nínú app tirẹ̀.

Ó di incoming viewing key (UIVK) nìkan mú. Ó lè rí ìsanwó tí ń wọlé ṣùgbọ́n kò lè ná wọn, nítorí náà bí olupin bá tilẹ̀ bàjẹ́ kò lè gbé owó rẹ. Kọ́kọ́rọ́ náà dúró lórí olupin tìrẹ, nítorí náà kò sí ilé-iṣẹ́ tó rí ìsanwó rẹ pẹ̀lú.

Gbogbo ìsanwó ní ojú ìṣàyẹ̀wò máa ń gba unified address tuntun pẹ̀lú àwọn olùgbà Sapling àti Orchard, láìsí ti Gbangba. Ìsanwó lọ tààrà sí Àpò Owó tìrẹ.

Kò sí owó, àkọọ́lẹ̀ tàbí ìwọ̀n lílo. O san Zcash Owó Nẹ́tíwọ́ọ̀kì àti iye owó ìgbàlejò rẹ.

Gbígbàlejò fúnra rẹ nìkan ni: àpótí Docker kan, tàbí crate Rust kan nínú app tí o ti ń ṣiṣẹ́ tẹ́lẹ̀. Ó ń ka chain láti inú olupin lightwalletd tí o bá yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣètò rẹ̀ nílò kódù, kì í ṣe plug-in. Ojúlé rẹ máa ń béèrè lọ́wọ́ iṣẹ́ náà fún Àdírẹ́sì Kírípítò ìsanwó àti kódù QR nígbà ìsanwó, iṣẹ́ náà sì máa ń sọ fún ojúlé rẹ nígbà tí owó bá dé nípasẹ̀ signed webhooks. Oníbàárà npm wà fún backend JavaScript àti TypeScript, àti [ṣọ́ọ̀bù àpẹẹrẹ](https://github.com/nerdcash/zcash-payment-demo-store) orísun-ṣíṣí láti ṣe àwòkọ rẹ̀. Kò sí plug-in Shopify tàbí WooCommerce, nítorí náà o nílò láti ṣàkóso kódù ojúlé rẹ, tàbí kí Olùdàgbàsókè Sọ́fítíwè kan tó ní àṣẹ yẹn wà.

Ohun láti ronú lé lórí. Ó jẹ́ tuntun: ibi ìpamọ́ rẹ̀ bẹ̀rẹ̀ ní June 2026, oníbàárà npm wà ní ẹ̀yà 0.1, kò tíì sí ìtújáde tí a fi àmì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. API rẹ̀ kò ní ìwọlé tirẹ̀, nítorí náà pa á mọ́ lórí nẹ́tíwọ́ọ̀kì àdáni, má sì ṣí i sí ayélujára láéláé. Bí ó ti rí pẹ̀lú gbogbo ìsanwó tí a dáàbò bò, ìpadà owó nílò kí olùrà fún ọ ní Àdírẹ́sì Kírípítò kan.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo jẹ́ pèpéle ìsanwó ẹ̀rọ itanna tí ó lọ tààrà láti ọ̀dọ̀ oníbàárà rẹ sí ọ, láìsí ẹlòmíràn tó kópa.*

Ibi ìsanwó tí o ń ṣiṣẹ́ nínú ẹ̀rọ aṣàwákiri, nítorí náà kọ̀ǹpútà alágbèéká, tábìlìtà tàbí fóònù lè di ibi ìsanwó. Plug-in WooCommerce àti REST API tún wà. Vergara Technologies ló kọ́ ọ, Owó ìtìlẹ́yìn Zcash Community Grants sì ló ná owó rẹ̀, títí kan ìyípadà láti zcashd sí Zebra.

Owó ń lọ láti ọ̀dọ̀ oníbàárà tààrà sí Àpò Owó rẹ, láìsí ẹlòmíràn láàárín.

Tí a dáàbò bò, ó bo Sapling àti Orchard nípasẹ̀ Unified Addresses, ó sì ń tẹ̀lé ZIP 321. Kò sí orísun òde òní tó sọ pé ó ń ṣe àtìlẹ́yìn fún àwọn Àdírẹ́sì Kírípítò Gbangba, nítorí náà ojúewé yìí kò tún sọ bẹ́ẹ̀ mọ́.

O kò lè gbàlejò rẹ fúnra rẹ ní tòótọ́. ZGo ló ń ṣiṣẹ́ amáyédẹrùn Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà ìgbékalẹ̀ jáde. Orísun rẹ̀ wà ní gbangba lórí olupin Git ti olùtọ́jú fúnra rẹ̀, bí ó tilẹ̀ jẹ́ pé ẹ̀dà GitLab tí àwọn ènìyàn sábà máa ń rí jẹ́ àwòkọ 2022 tí kò tíì túnṣe.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn ìgbà ìlò tí a ti sanwó tẹ́lẹ̀, ó sì nílò ìgbà Pro fún WooCommerce, ṣùgbọ́n ojúewé owó kò sí lórí ayélujára lọ́wọ́lọ́wọ́, nítorí náà a kò sọ iye kankan níbí.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa jẹ́ nẹ́tíwọ́ọ̀kì ìsanwó tí ó jẹ́ kí àwọn oníbàárà ná àwọn ohun ìní oní-nọ́ńbà, títí kan Zcash, ní àwọn ibi títà ọjà láti inú Àpò Owó ìtọ́jú ara ẹni.*

Flexa kì í ṣe ẹnu-ọ̀nà ìsanwó, nítorí náà kì í ṣe swap fún àwọn yòókù níbí. Oníbàárà ṣí Àpò Owó tí Flexa ti ṣiṣẹ́ bíi Zodl, ó fi kódù ìgbà-kan ṣoṣo hàn, ṣọ́ọ̀bù náà sì ṣàyẹ̀wò rẹ̀. Kò sí risiti ZEC tàbí plug-in e-commerce.

Oníbàárà pa àwọn owó tirẹ̀ mọ́ títí di ìgbà tí yóò sanwó. Ìwọ gẹ́gẹ́ bí oníṣòwò kò gba ZEC rárá. Flexa ń sanwó fún ọ ní owó tí o bá yàn, nítorí náà àwọn ọ̀ràn krípítò ni wọ́n ń bójú tó.

Ìkéde tiwọn fúnra wọn ti Flexa ṣàpèjúwe ìṣọ̀kan Zcash gẹ́gẹ́ bí sísanwó pẹ̀lú ZEC tí a dáàbò bò. A kò tẹ irú Àdírẹ́sì Kírípítò tí Flexa ń gba owó sí jáde ní ibikíbi.

Owó ìṣiṣẹ́ jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, pẹ̀lú ìyípadà owó àti ìtọ́jú owó láìsí owó àfikún.

Ó ń ṣiṣẹ́ ní Orílẹ̀-èdè Amẹ́ríkà, láti July 2026 sì tún ń ṣiṣẹ́ ní àwọn orílẹ̀-èdè àti agbègbè SEPA 37. A kò sọ bóyá a lè ná ZEC ní pàtó ní Yúróòpù.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments jẹ́ ẹnu-ọ̀nà ìsanwó krípítò tó jẹ́ kí àwọn oníṣòwò gba Zcash payments àti ẹ̀bùn ní irọ̀rùn.*

Kò sí àtìlẹ́yìn fún ohun tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ fún ọ láti ṣètò Àdírẹ́sì Kírípítò Gbangba fún Zcash, ZEC sì ni owó kan ṣoṣo tí wọ́n yà sọ́tọ̀ báyẹn. Gbogbo ìsanwó tí o bá gbà wà ní gbangba lórí blockchain.

Kì í ṣe Olùtọ́jú ní àìyípadà. FAQ wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì í di kọ́kọ́rọ́ àdáni mú láéláé. Àṣàyàn ìwọ̀ntúnwọ̀nsì ìtọ́jú owó wà, nítorí náà ṣàyẹ̀wò ètò àkọọ́lẹ̀ rẹ bí o bá fẹ́ dájú.

Owó iṣẹ́ jẹ́ 0.5% fún ìsanwó tààrà, tàbí 1% fún ìsanwó oní-owó púpọ̀, iye tí a ti dì mú, tàbí ìsanwó “olùlò ló san owó iṣẹ́”, pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà káàkiri àgbáyé àyàfi níbi tí òfin ti fòfin de e. O kò nílò KYC láti bẹ̀rẹ̀ sí gba owó krípítò, ó nílò rẹ̀ fún yíyọ owó fiat jáde nìkan.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio jẹ́ ẹnu-ọ̀nà ìsanwó owó krípítò tó ti ṣe àtòjọ àtìlẹ́yìn Zcash. Ìṣiṣẹ́ ìsanwó ti dá dúró lọ́wọ́lọ́wọ́; wo ìkìlọ̀ tó ní ọjọ́ ní òkè.*

> **Ìsanwó ti dá dúró — a ṣàyẹ̀wò ní 12 November 2026.** Ojúlé Plisio [](https://plisio.net/) sọ pé ìsanwó wọlé àti jáde ti dá dúró fún ìgbà díẹ̀ nígbà tí iṣẹ́ ìmúpadàbọ̀ ń lọ lọ́wọ́. Bá olùpèsè sọ̀rọ̀ kí o tó fi owó ránṣẹ́. Ojúewé Zcash pàtó padà 404 lọ́wọ́lọ́wọ́; èyí kò fi hàn pé a ti yọ ZEC kúrò. A ṣe àyẹ̀wò àwọn àlàyé owó, ìtọ́jú owó àti àtìlẹ́yìn Àdírẹ́sì Kírípítò ní ìkẹyìn ní 29 July 2026, a kò sì tíì tún jẹ́rìí wọn.

Ka a sí Olùtọ́jú. Ìpolówó Plisio pè é ní ẹni tí kì í ṣe Olùtọ́jú, ṣùgbọ́n àwọn ojúewé ìrànlọ́wọ́ tirẹ̀ ṣàpèjúwe ìwọ̀ntúnwọ̀nsì tí a tọ́jú lórí pèpéle, ìpamọ́ tútù àti ìlànà yíyọ owó. A kò lè fìdí ẹ̀sùn pé kì í ṣe Olùtọ́jú múlẹ̀.

Plisio kò sọ irú àwọn Àdírẹ́sì Kírípítò Zcash tí ó ń lò rí, nítorí náà rò pé ó jẹ́ Gbangba títí ẹnìkan yóò fi jẹ́rìí ohun mìíràn.

Àpò Owó náà jẹ́ ọ̀fẹ́, ẹnu-ọ̀nà ìsanwó àti API sì jẹ́ 0.5%, White Label sì jẹ́ 1.5%. White Label jẹ́ iṣẹ́ tí wọ́n tún sọ di tiwọn láti inú iṣẹ́ tí wọ́n gbàlejò, kì í ṣe gbígbàlejò fúnra rẹ.

O kò nílò KYC láti gba ìsanwó, wọn kò sì tẹ àkójọ àwọn orílẹ̀-èdè tí a fòfin de jáde.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay jẹ́ pèpéle ìsanwó owó krípítò tó ṣe àtìlẹ́yìn fún Zcash payments.*

Binance kọ̀ láti gba ZEC tí a rán láti àwọn Àdírẹ́sì tí a dáàbò bò. Ìkọ̀ yẹn ni ìdí tí a fi dá àwọn Àdírẹ́sì TEX sílẹ̀.

Ó jẹ́ Olùtọ́jú pátápátá. Ìsanwó ń lọ láìsí blockchain láàárín àwọn Àpò Owó Binance Pay, o sì nílò àkọọ́lẹ̀ Binance tí a ti jẹ́rìí.

Gbigbe owó láti Àpò Owó sí Àpò Owó jẹ́ ọ̀fẹ́, àwọn ìsanwó jáde fún oníṣòwò jẹ́ 0.8% tí a fi 5 USD ṣe òpin, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá ó wà níbi tí o wà kí o tó gbẹ́kẹ̀ lé e. A kò pèsè Binance Pay ní àwọn orílẹ̀-èdè àti ẹ̀ka iṣẹ́ kan, ZEC sì ti yọ ọ́ kúrò fún àwọn olùlò ní France, Spain, Italy àti Poland láti 2023, iṣẹ́ ní EEA sì ti ní ìṣòro lábẹ́ MiCA.

**A jẹ́rìí rẹ̀ gbẹ̀yìn:** 2026-07-29

## Kò gba ZEC mọ́

A ti ṣe àtòjọ àwọn méjèèjì níbí tẹ́lẹ̀. A ṣàyẹ̀wò àkójọ owó ìgbàlódé ti olùpèsè kọ̀ọ̀kan ní 29 July 2026, a kò sì rí Zcash nínú èyíkéyìí mọ́.

**CoinPayments** kò ṣe àtòjọ ZEC nínú àkójọ owó v2 rẹ̀, àkójọ àtijọ́ rẹ̀, tàbí API owó ìgbàlódé rẹ̀, àpilẹ̀kọ Zcash rẹ̀ sì ń darí sí ojúlé ìbẹ̀rẹ̀ báyìí.

**CoinGate** kò ṣe àtòjọ ZEC lórí ojúewé owó tí ó ṣe àtìlẹ́yìn fún tàbí nínú API gbogbogbò rẹ̀. Wọn kò kéde ìyọkúrò kankan, nítorí náà a kò mọ ìdí àti ọjọ́ rẹ̀.

Bí èyíkéyìí bá tún mú Zcash padà, tún fi í kún un pẹ̀lú ọjọ́ ìjẹ́rìí tuntun.

## Mímú kí ojúewé yìí péye

Àtìlẹ́yìn fún owó àṣírí máa ń yí padà, nítorí náà bí àyẹ̀wò rẹ̀ ṣe ṣẹ̀ṣẹ̀ rí ni ó ń pinnu bí ojúewé yìí ṣe péye tó. Nígbà tí o bá tún un ṣe àyẹ̀wò:

1. Ṣàyẹ̀wò àkójọ owó tàbí API ti olùpèsè fúnra rẹ̀. Àwọn àkójọ ẹlòmíràn ti gbàgbé láti tún ṣe àtúnṣe fún àwọn ẹ̀rọ ìṣiṣẹ́ méjèèjì tí a yọ kúrò lókè.
2. Ṣàyẹ̀wò irú àwọn Àdírẹ́sì Kírípítò Zcash tí a ń ṣe àtìlẹ́yìn fún. “Ṣe àtìlẹ́yìn fún Zcash” sábà máa ń túmọ̀ sí àwọn Àdírẹ́sì Kírípítò Gbangba nìkan.
3. Ṣe àtúnṣe ọjọ́ ìjẹ́rìí nínú tábìlì àti nínú apá olùpèsè náà.
