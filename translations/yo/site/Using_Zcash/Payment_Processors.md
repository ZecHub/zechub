<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Payment Àwọn Ẹ̀rọ Ìsanwó

Àwọn ọ̀nà mẹ́jọ láti gba ZEC gẹ́gẹ́ bí oníṣòwò, tí a fi wé ara wọn ní ẹ̀gbẹ́gbẹ́. A ṣàyẹ̀wò ọ̀kọ̀ọ̀kan lórí ojú-òpó àti API ti olùpèsè fúnra rẹ̀ ní **29 July 2026**. Àtìlẹ́yìn fún àwọn owó oníṣírí yí padà lọ́pọ̀ ìgbà, nítorí náà, jẹ́rìí lórí ojú-òpó olùpèsè kí o tó so ó mọ́ ètò rẹ.

## Èwo ni o yẹ kí o yàn

Fún Àṣírí àti àkóso tó pọ̀ jù, lo **BTCPay Server**, **CipherPay** tí o gbàlejò fúnra rẹ, tàbí **Zcash Payment Service** bí o bá lè fi kóòdù díẹ̀ kún ojú-òpó rẹ. Gbogbo wọn jẹ́ Tí a dáàbò bò, orísun ṣíṣí, wọn kì í sì í tọ́jú owó fún ọ.

Fún gbígba Ìsanwó ní ṣọ́ọ̀bù dípò lórí ayélujára, lo **Flexa**.

Fún ẹnu-ọ̀nà Ìsanwó tí a gbàlejò, níbi tí ìsanwó Gbangba ti ṣeé gbà, lo **NOWPayments**. **Plisio** ti dá ìsanwó dúró (wo ìkéde tó ní ọjọ́ tó wà nínú àkọsílẹ̀ rẹ̀ ní ìsàlẹ̀), nítorí náà má ṣe yàn án lọ́wọ́lọ́wọ́.

Ohun kan tó yẹ ká tún tẹnu mọ́ ni pé: ẹ̀rọ ìsanwó tó ń lo ìsanwó Gbangba nìkan máa ń ṣe gbogbo iye ìsanwó àti Àdírẹ́sì Kírípítò rẹ̀ ní gbangba lórí blockchain. Pẹ̀lú ẹ̀rọ ìsanwó Olùtọ́jú tí kì í ṣe olùtọ́jú owó, o máa fi viewing key rẹ fún ilé-iṣẹ́ náà, èyí tó jẹ́ kí ó rí àwọn ìsanwó rẹ bó tilẹ̀ jẹ́ pé kò lè ná wọn. Gbígbàlejò fúnra rẹ ni ọ̀nà kan ṣoṣo láti yẹra fún èyí.

**Ìkìlọ̀ iṣẹ́ ZGo, 29 July 2026.** Ẹ̀rọ ìpìlẹ̀ ZGo tó wà ní api.zgo.cash dá HTTP 503 padà lórí gbogbo endpoint nígbà tí a ń ṣàyẹ̀wò ojú-òpó yìí. A kò kọ iṣẹ́ náà sílẹ̀, olùtọ́jú rẹ̀ sì ń ṣiṣẹ́ nínú àwùjọ ní oṣù yìí, ṣùgbọ́n jẹ́rìí pé iṣẹ́ náà ń ṣiṣẹ́ kí o tó gbẹ́kẹ̀ lé e.

## Fi àwọn àṣàyàn wé ara wọn

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvc iIjoiendvIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIFNhcGxpbmcgYW5kIE9yY2hhcmQiXSxbIlNlbGYtaG9zdCIsIk5vLCBob3N0ZWQgc2VydmljZSJdLFsiTWVyY2hhbnQgZmVlIiwiUHJlcGFpZCBzZXNzaW9uLCBwcmljZSBub3QgcHVibGlzaGVkIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHN0YXRlZCwgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL3pnby1wcnAyLTQ5NzY3OTAzOWIud2VicCIsImluaXRpYWwiOiJaIn0seyJuYW1lIjoiRmxleGEiLCJocmVmIjoiaHR0cHM6Ly9mbGV4YS5jby8iLCJhbmNob3IiOiJmbGV4YSIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9tZXIgc2VsZi1jdXN0b2R5LCBtZXJjaGFudCBzZXR0bGVzIGluIGZpYXQiXSxbIlNoaWVsZGVkIFpFQyIsIkN1c3RvbWVyIHNwZW5kcyBzaGllbGRlZCwgcmVjZWl2aW5nIHNpZGUgbm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCJdLFsiUmVnaW9ucyAvIEtZQyIsIlVTIGFuZCAzNyBTRVBBIGNvdW50cmllcywgWkVDIGluIEVVIHVuY29uZmlybWVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2ZsZXhhLW1hcmsucG5nIiwiaW5pdGlhbCI6IkYifSx7Im5hbWUiOiJOT1dQYXltZW50cyIsImhyZWYiOiJodHRwczovL25vd3BheW1lbnRzLmlvL3N1cHBvcnRlZC1jb2lucy96Y2FzaC1wYXltZW50cyIsImFuY2hvc iIjoibm93cGF5bWVudHMiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIGJ5IGRlZmF1bHQiXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCB0cmFuc3BhcmVudCBhZGRyZXNzIG9ubHkiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlLCBvciAxJSB3aXRoIGNvbnZlcnNpb24iXSxbIlJlZ2lvbnMgLyBLWUMiLCJHbG9iYWwgZXhjZXB0IHdoZXJlIHByb2hpYml0ZWQsIG5vIEtZQyB0byBzdGFydCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6IiIsImluaXRpYWwiOiJOIn0seyJuYW1lIjoiUGxpc2lvIOKAkyBwYXltZW50cyBzdXNwZW5kZWQiLCJocmVmIjoiaHR0cHM6Ly9wbGlzaW8ubmV0LyIsImFuY2hvciI6InBsaXNpbyIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvc iI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Bí a ṣe ń ka àwọn káàdì

- **Ìtọ́jú** túmọ̀ sí bóyá ẹ̀rọ ìsanwó náà ń tọ́jú ZEC rẹ. Olùtọ́jú kì í ṣe ni pé ó lọ sí Àpò Owó tí o ń ṣàkóso.
- **ZEC Tí a dáàbò bò** túmọ̀ sí bóyá a lè sanwó sí Púùlù Tí a dáàbò bò fún ọ. Gbangba nìkan túmọ̀ sí pé iye àti Àdírẹ́sì Kírípítò wà ní gbangba lórí blockchain.
- **Gbàlejò fúnra rẹ** túmọ̀ sí bóyá o lè ṣiṣẹ́ sọ́fítíwè náà fúnra rẹ, láìsí ilé-iṣẹ́ kankan láàárín.
- **Owó oníṣòwò** kò ní Owó Nẹ́tíwọ́ọ̀kì Zcash nínú, èyí tí ẹnìkan máa ń san ní gbogbo ọ̀ràn.

Níbi tí olùpèsè kò ti tẹ ohun kan jáde, àkọsílẹ̀ náà sọ pé “a kò sọ” tàbí “a kò ṣe àkọsílẹ̀ rẹ̀” dípò kí a máa sọ àsọtẹ́lẹ̀. Èyí kò túmọ̀ sí “kò sí”.

## [CipherPay](https://www.cipherpay.app)

*Gba Zcash láàárín ìṣẹ́jú díẹ̀, kì í ṣe Olùtọ́jú, kò gba dátà olùrà, kò sí alárinà.*

O fún CipherPay ní kọ́kọ́rọ́ wíwo-nìkan, nítorí náà ìsanwó lọ tààrà sí Àpò Owó tirẹ, kò sì tọ́jú owó rárá. Ó máa ń lo Àdírẹ́sì tuntun fún gbogbo risiti.

Orchard nìkan. Kò sí Sapling tàbí àtìlẹ́yìn Gbangba, bó tilẹ̀ jẹ́ pé README ibi ìpamọ́ náà mẹ́nuba Sapling.

Ó jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, kò sì ná nǹkan kan rárá bí o bá ń ṣiṣẹ́ fúnra rẹ. Gbogbo rẹ̀ jẹ́ orísun ṣíṣí, gẹ́gẹ́ bí fáìlì aláṣẹ Rust pẹ̀lú SQLite tàbí àwòrán Docker. Kò sí KYC, àwọn olùrà kò sì nílò àkáǹtì.

Àwọn ìsopọ̀ rẹ̀ ní Shopify, WooCommerce, REST API, ìsanwó tí a gbàlejò, àwọn ìjápọ̀ ìsanwó, àti QR fún ìsanwó ní ojúkojú.

Ohun méjì ló yẹ kó o ronú lé lórí. A ṣe ìfilọ́lẹ̀ rẹ̀ ní February 2026, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. Pẹ̀lú ètò tí a gbàlejò, olùṣiṣẹ́ náà ń tọ́jú viewing key rẹ, nítorí náà ó lè rí àwọn ìsanwó rẹ. Gbígbàlejò fúnra rẹ yọ ìṣòro yẹn kúrò. Àwọn ìsanwó Tí a dáàbò bò tún jẹ́ ìkẹyìn, nítorí náà, fún ìsanpadà owó, olùrà gbọ́dọ̀ fún ọ ní Àdírẹ́sì kan.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server jẹ́ ẹ̀rọ ìsanwó owó oní-nọ́ńbà orísun ṣíṣí tí o lè gbàlejò fúnra rẹ.*

Èyí ni àṣàyàn tó dára jù lọ ní ti ìtọ́jú owó. Ẹ̀rọ ìpìlẹ̀ Àpò Owó rẹ̀ jẹ́ ti wíwo-nìkan, kò sì ní seed tàbí kọ́kọ́rọ́ àṣírí, nítorí náà, bí ẹ̀rọ olupin tilẹ̀ bàjẹ́, kò lè ná owó rẹ.

Tí a dáàbò bò nìkan, ó sì bo Sapling, Orchard àti Unified Addresses. Kò sí àṣàyàn ìpadàbọ̀ Gbangba, nítorí náà má ṣe gbèrò láti lò ó.

Láti fi í sórí ẹ̀rọ, o nílò ẹ̀ka btcpay-zcash Docker lórí ẹ̀ka feat/zec, pẹ̀lú viewing key tí a kó jáde láti inú Àpò Owó bíi Zkool tàbí Zingo. Ní ìbẹ̀rẹ̀, ó máa ń bá lightwalletd tó jìnnà sọ̀rọ̀, tàbí o lè ṣiṣẹ́ Zebra àti lightwalletd fúnra rẹ.

Ìdíwọ́ kan tó yẹ kó o mọ̀: plugin náà ń lo Àpò Owó Zcash kan ṣoṣo fún gbogbo ṣọ́ọ̀bù tó wà lórí àpẹẹrẹ kan, nítorí náà má ṣe ṣiṣẹ́ lórí ẹ̀rọ olupin tí àwọn ẹlòmíràn pín. Wọ́n ń ṣiṣẹ́ lórí Àpò Owó tó yàtọ̀ fún ṣọ́ọ̀bù kọ̀ọ̀kan.

Sọfítíwè náà kò gba Owó Nẹ́tíwọ́ọ̀kì. O máa san Owó Nẹ́tíwọ́ọ̀kì Zcash àti iye owó gbígbàlejò rẹ.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ẹ̀rọ ìsanwó Zcash payment ọ̀fẹ́ tí o lè gbàlejò fúnra rẹ fún àwọn oníṣòwò orí ayélujára, tí a lè ṣiṣẹ́ gẹ́gẹ́ bí àpótí Docker tàbí fi sínú ohun èlò gẹ́gẹ́ bí àpò kóòdù Rust.*

Ẹ̀rọ ìsanwó ọ̀fẹ́, orísun ṣíṣí (MIT) tí Andrew Arnott kọ́, ẹni tó ti ń lò ó fún ìsanwó gidi nínú ohun èlò tirẹ̀.

Ó máa ń tọ́jú kọ́kọ́rọ́ wíwo tó ń wọlé (UIVK) nìkan. Ó lè rí àwọn ìsanwó tí ń wọlé ṣùgbọ́n kò lè ná wọn, nítorí náà, bí ẹ̀rọ olupin tilẹ̀ bàjẹ́, kò lè gbé owó rẹ. Kọ́kọ́rọ́ náà wà lórí ẹ̀rọ olupin tirẹ, nítorí náà kò sí ilé-iṣẹ́ tó lè rí àwọn ìsanwó rẹ.

Gbogbo ìsanwó gba Unified Address tuntun pẹ̀lú àwọn olùgbà Sapling àti Orchard, kò sì sí ti Gbangba. Ìsanwó lọ tààrà sí Àpò Owó tirẹ.

Kò sí Owó Nẹ́tíwọ́ọ̀kì, àkáǹtì tàbí ààlà lílò. O máa san Owó Nẹ́tíwọ́ọ̀kì Zcash àti owó gbígbàlejò rẹ.

O lè gbàlejò fúnra rẹ nìkan: àpótí Docker kan, tàbí àpò kóòdù Rust kan nínú ohun èlò tó o ti ń ṣiṣẹ́. Ó ń kà chain láti inú ẹ̀rọ olupin lightwalletd tí o yàn, nítorí náà o kò nílò Nódù Kíkún.

Ṣíṣe ètò rẹ̀ nílò kóòdù, kì í ṣe plugin. Nígbà ìsanwó, ojú-òpó rẹ máa ń béèrè lọ́wọ́ iṣẹ́ náà fún Àdírẹ́sì ìsanwó àti kóòdù QR, iṣẹ́ náà á sì sọ fún ojú-òpó rẹ nígbà tí owó bá dé nípasẹ̀ àwọn webhook tí a fọwọ́ sí. Oníbàárà npm kan wà fún àwọn ẹ̀rọ ìpìlẹ̀ JavaScript àti TypeScript, àti [demo store](https://github.com/nerdcash/zcash-payment-demo-store) orísun ṣíṣí kan tí o lè ṣe àfarawé. Kò sí plugin Shopify tàbí WooCommerce, nítorí náà o nílò àkóso kóòdù ojú-òpó rẹ, tàbí Olùdàgbàsókè Sọ́fítíwè tó ní àkóso rẹ̀.

Ohun tó yẹ kó o ronú lé lórí. Ó ṣẹ̀ṣẹ̀ bẹ̀rẹ̀: ibi ìpamọ́ rẹ̀ bẹ̀rẹ̀ ní June 2026, oníbàárà npm wà ní ẹ̀yà 0.1, kò tíì sí ìtújáde tí a sàmì sí, kò sì sí àyẹ̀wò ààbò tí a tẹ̀ jáde. API rẹ̀ kò ní ìwọlé tirẹ̀, nítorí náà, pa á mọ́ lórí nẹ́tíwọ́ọ̀kì àdáni, má sì ṣi í sí ayélujára. Bákan náà, bí ó ti rí pẹ̀lú gbogbo ìsanwó Tí a dáàbò bò, ìsanpadà owó nílò kí olùrà fún ọ ní Àdírẹ́sì.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo jẹ́ ètò ìsanwó ẹ̀rọ ayélujára tó ń lọ tààrà láti ọ̀dọ̀ oníbàárà rẹ sí ọ, láìsí àwọn ẹgbẹ́ kẹta.*

Ibi ìsanwó tí o lè ṣiṣẹ́ nínú ẹ̀rọ aṣàwákiri, tó fi kọ̀ǹpútà alágbèéká, tábìlẹ́ẹ̀tì tàbí fóònù ṣe ibi ìsanwó. Plugin WooCommerce àti REST API náà wà. Vergara Technologies ló kọ́ ọ, Zcash Community Grants sì fún un ní owó ìtìlẹ́yìn, títí kan ìyípadà láti zcashd sí Zebra.

Owó máa ń lọ láti ọ̀dọ̀ oníbàárà tààrà sí Àpò Owó rẹ, láìsí ẹnikẹ́ni láàárín.

Tí a dáàbò bò, ó bo Sapling àti Orchard nípasẹ̀ Unified Addresses, ó sì ń tẹ̀lé ZIP 321. Kò sí orísun ìsinsìnyí tó sọ pé ó ń ṣe Àdírẹ́sì Gbangba, nítorí náà ojú-òpó yìí kò tún sọ pé ó ń ṣe bẹ́ẹ̀.

O kò lè gbàlejò rẹ̀ fúnra rẹ ní tòótọ́. ZGo ló ń ṣiṣẹ́ amáyédẹrùn Zcash fún ọ, kò sì tẹ ìtọ́sọ́nà ìgbékalẹ̀ jáde. Orísun rẹ̀ wà ní gbangba lórí ẹ̀rọ Git ti olùtọ́jú fúnra rẹ̀, bó tilẹ̀ jẹ́ pé ẹ̀dà GitLab tí àwọn ènìyàn sábà máa ń rí jẹ́ àwòkọ àtijọ́ láti 2022.

Kò tún jẹ́ ọ̀fẹ́. ZGo ń ta àwọn ìgbà iṣẹ́ tí a sanwó tẹ́lẹ̀, ó sì nílò ìgbà iṣẹ́ Pro fún WooCommerce, ṣùgbọ́n ojú-ìwé iye owó kò ṣeé dé lọ́wọ́lọ́wọ́, nítorí náà a kò sọ iye kankan níbí.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa jẹ́ nẹ́tíwọ́ọ̀kì ìsanwó tó ń jẹ́ kí àwọn oníbàárà ná àwọn ohun ìní oní-nọ́ńbà, títí kan Zcash, ní àwọn ibi títà ọjà láti inú Àpò Owó tí wọ́n ń ṣàkóso fúnra wọn.*

Flexa kì í ṣe ẹnu-ọ̀nà ibi ìsanwó, nítorí náà kì í ṣe swap fún àwọn yòókù tó wà níbí. Oníbàárà ṣí Àpò Owó tó ń lo Flexa bíi Zodl, ó fi kóòdù ìgbà kan ṣoṣo hàn, ṣọ́ọ̀bù náà á sì ṣàyẹ̀wò rẹ̀. Kò sí risiti ZEC tàbí plugin ìṣòwò ayélujára.

Oníbàárà ń pa owó rẹ̀ mọ́ títí di àkókò tí yóò sanwó. Ìwọ, gẹ́gẹ́ bí oníṣòwò, kì í gba ZEC rárá. Flexa ń sanwó fún ọ ní owó tí o yàn, nítorí náà àwọn nǹkan tó jẹ mọ́ owó orí-ayélujára wà lọ́wọ́ wọn.

Ìkéde ti Flexa fúnra rẹ ṣàpèjúwe ìsopọ̀ Zcash gẹ́gẹ́ bí sísanwó pẹ̀lú ZEC Tí a dáàbò bò. A kò tẹ̀ jáde níbikíbi irú Àdírẹ́sì tí Flexa ń gba owó sí.

Owó rẹ̀ jẹ́ 1% fún ìsanwó kọ̀ọ̀kan, pẹ̀lú ìyípadà owó àti ìtọ́jú owó nínú rẹ̀ láìsí owó àfikún.

Ó ń ṣiṣẹ́ ní United States àti, láti July 2026, ní àwọn orílẹ̀-èdè àti agbègbè SEPA 37. A kò sọ bóyá a lè ná ZEC ní pàtó ní Yúróòpù.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments jẹ́ ẹnu-ọ̀nà ìsanwó owó orí-ayélujára tó ń jẹ́ kí àwọn oníṣòwò gba Zcash payments àti àwọn ẹ̀bùn lọ́nà tó rọrùn.*

Kò sí àtìlẹ́yìn fún ìsanwó Tí a dáàbò bò. Ìwé ìtọ́sọ́nà wọn sọ pé kí o ṣètò Àdírẹ́sì Gbangba fún Zcash, ZEC sì ni owó kan ṣoṣo tí wọ́n yà sọ́tọ̀ báyìí. Gbogbo ìsanwó tí o bá gba wà ní gbangba lórí blockchain.

Kì í ṣe Olùtọ́jú ní ìbẹ̀rẹ̀. FAQ wọn sọ pé wọn kì í tọ́jú owó, wọn kì í sì í di àwọn kọ́kọ́rọ́ àdáni mú láéláé. Owó ìtọ́jú àṣàyàn wà, nítorí náà ṣàyẹ̀wò ètò àkáǹtì rẹ bí o bá fẹ́ dájú.

Owó jẹ́ 0.5% fún ìsanwó tààrà, tàbí 1% fún ìsanwó oní-owó púpọ̀, iye tí a ti dì mú, tàbí ìsanwó “olùlò ló san owó”, pẹ̀lú Owó Nẹ́tíwọ́ọ̀kì lórí rẹ̀.

Ó wà kárí ayé àyàfi níbi tí òfin ti fòfin de e. O kò nílò KYC láti bẹ̀rẹ̀ sí í gba owó orí-ayélujára; KYC nílò fún yíyọ owó fiat nìkan.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio jẹ́ ẹnu-ọ̀nà ìsanwó owó oní-nọ́ńbà tó ti ṣe àtòjọ àtìlẹ́yìn fún Zcash. Ìṣiṣẹ́ ìsanwó ti dá dúró lọ́wọ́lọ́wọ́; wo ìkéde tó ní ọjọ́ tó wà lókè.*

> **Ìsanwó ti dá dúró — a ṣàyẹ̀wò rẹ̀ ní 12 November 2026.** Plisio's [homepage](https://plisio.net/) sọ pé àwọn ìsanwó tó ń wọlé àti tó ń jáde ti dá dúró fún ìgbà díẹ̀ nígbà tí wọ́n ń ṣiṣẹ́ láti tún iṣẹ́ náà ṣe. Ṣàyẹ̀wò lọ́dọ̀ olùpèsè kí o tó fi owó ránṣẹ́. Ojú-ìwé Zcash tó dá lé lórí padà 404 lọ́wọ́lọ́wọ́; èyí kò fi hàn pé wọ́n ti yọ ZEC kúrò. A ṣàyẹ̀wò àwọn àlàyé owó, ìtọ́jú àti àtìlẹ́yìn Àdírẹ́sì tó wà ní ìsàlẹ̀ gbẹ̀yìn ní 29 July 2026, a kò sì tún jẹ́rìí sí wọn.

Ka a sí Olùtọ́jú. Ìpolówó Plisio pè é ní ẹni tí kì í ṣe Olùtọ́jú, ṣùgbọ́n àwọn ojú-ìwé ìrànlọ́wọ́ tirẹ̀ ṣàlàyé àwọn ìwọ̀ntúnwọ̀nsì owó tó wà lórí pèẹpẹ náà, ìpamọ́ tútù, àti ìlànà yíyọ owó. A kò lè jẹ́rìí sí ẹ̀sùn pé kì í ṣe Olùtọ́jú.

Plisio kò sọ irú Àdírẹ́sì Zcash tí ó ń lò láéláé, nítorí náà, gbà pé ó jẹ́ Gbangba títí ẹnìkan yóò fi jẹ́rìí sí òdìkejì.

Àpò Owó náà jẹ́ ọ̀fẹ́, ẹnu-ọ̀nà àti API sì gba 0.5%, White Label sì jẹ́ 1.5%. White Label jẹ́ iṣẹ́ tí wọ́n tún sọ di ti orúkọ mìíràn, kì í ṣe gbígbàlejò fúnra rẹ.

O kò nílò KYC láti gba ìsanwó, a kò sì tẹ àkójọ àwọn orílẹ̀-èdè tí a fòfin de jáde.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay jẹ́ pèẹpẹ ìsanwó owó orí-ayélujára tó ń ṣe àtìlẹ́yìn fún Zcash payments.*

Binance kọ̀ láti gba ZEC tí a fi ránṣẹ́ láti àwọn Àdírẹ́sì Tí a dáàbò bò. Ìkọ̀sílẹ̀ yìí ló mú kí a dá àwọn Àdírẹ́sì TEX sílẹ̀.

Olùtọ́jú ni pátápátá. Ìsanwó ń lọ láìsí chain láàárín àwọn Àpò Owó Binance Pay, o sì nílò àkáǹtì Binance tí a ti jẹ́rìí sí.

Gbigbe owó láàárín Àpò Owó jẹ́ ọ̀fẹ́, yíyọ owó oníṣòwò jẹ́ 0.8% tó pọ̀ jù sí 5 USD, àwọn oníṣòwò Mini Program sì san 1%.

Ṣàyẹ̀wò bóyá ó wà ní agbègbè rẹ kí o tó gbẹ́kẹ̀ lé e. A kò pèsè Binance Pay ní àwọn orílẹ̀-èdè àti ilé-iṣẹ́ kan, a ti yọ ZEC kúrò fún àwọn olùlò ní France, Spain, Italy àti Poland láti 2023, iṣẹ́ rẹ̀ sì ti ní ìṣòro ní EEA lábẹ́ MiCA.

**Ìjẹ́rìí tó kẹ́yìn:** 2026-07-29

## Kò gba ZEC mọ́

A ti ṣe àtòjọ àwọn méjèèjì wọ̀nyí níbí tẹ́lẹ̀. A ṣàyẹ̀wò àkójọ owó orí-ayélujára tí olùpèsè kọ̀ọ̀kan ń gbé jáde ní 29 July 2026, Zcash kò sì sí nínú èyíkéyìí mọ́.

**CoinPayments** kò ṣe àtòjọ ZEC nínú àkójọ owó v2 rẹ̀, àkójọ àtijọ́ rẹ̀, tàbí API owó orí-ayélujára rẹ̀, àpilẹ̀kọ Zcash rẹ̀ sì ń darí sí ojú-ìwé àkọ́kọ́ báyìí.

**CoinGate** kò ṣe àtòjọ ZEC lórí ojú-ìwé owó tí ó ń ṣe àtìlẹ́yìn fún, tàbí nínú API rẹ̀ tó wà ní gbangba. Wọn kò kéde pé wọ́n ti yọ ọ́ kúrò, nítorí náà a kò mọ ìdí tàbí ọjọ́ rẹ̀.

Bí èyíkéyìí bá tún mú Zcash padà, tún fi kún un pẹ̀lú ọjọ́ ìjẹ́rìí tuntun.

## Bí a ṣe ń jẹ́ kí ojú-ìwé yìí péye

Àtìlẹ́yìn fún àwọn owó oníṣírí ń yí padà, nítorí náà péye ojú-ìwé yìí sinmi lórí ìgbà tí a ṣàyẹ̀wò rẹ̀ gbẹ̀yìn. Nígbà tí o bá ń ṣe àyẹ̀wò rẹ̀:

1. Ṣàyẹ̀wò àkójọ owó orí-ayélujára tàbí API ti olùpèsè fúnra rẹ̀. Àkójọ ẹni-kẹta kò pé fún àwọn ẹ̀rọ ìsanwó méjèèjì tí a yọ kúrò lókè.
2. Ṣàyẹ̀wò irú Àdírẹ́sì Zcash tí wọ́n ń ṣe àtìlẹ́yìn fún. “Ó ṣe àtìlẹ́yìn fún Zcash” sábà máa ń túmọ̀ sí Àdírẹ́sì Gbangba nìkan.
3. Ṣe àtúnṣe ọjọ́ ìjẹ́rìí nínú tábìlì àti apá olùpèsè náà.
