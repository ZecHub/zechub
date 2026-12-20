<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Payment Vichakataji

Njia nane za kukubali ZEC kama mfanyabiashara, zikiwa zimelinganishwa bega kwa bega. Kila moja ilikaguliwa kwa kutumia tovuti na API ya mtoa huduma husika tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hivyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuunganisha huduma hiyo.

## Uchague ipi

Kwa faragha na udhibiti wa hali ya juu, tumia **BTCPay Server**, **CipherPay** unayojiendeshea mwenyewe, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu ni za faragha, ni programu huria, na hazihifadhi fedha zako.

Kwa kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalopangishwa ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesitisha malipo (tazama notisi yenye tarehe katika maelezo yake hapa chini), kwa hivyo usiichague kwa sasa.

Jambo moja la kukumbuka: kichakataji kinachotumia uwazi pekee huchapisha kiasi cha kila malipo na anwani yake kwenye blockchain. Na kwa kichakataji chochote kisichohifadhi fedha za wateja kinachopangishwa na mtoa huduma, unakabidhi ufunguo wako wa kutazama, kwa hiyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujiendeshea huduma mwenyewe ndiyo njia pekee ya kuepuka hilo.

**Onyo kuhusu huduma ya ZGo, 29 Julai 2026.** Mfumo wa nyuma wa ZGo kwenye api.zgo.cash ulirudisha HTTP 503 kwenye kila endpoint wakati ukurasa huu ulipokuwa ukikaguliwa. Mradi haujaachwa na msimamizi wake alishiriki katika jumuiya mwezi huu, lakini thibitisha kwamba huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Jinsi ya kusoma kadi

- **Uhifadhi** unaonyesha kama kichakataji kinashikilia ZEC yako. Kutohifadhi fedha za wateja kunamaanisha kwamba fedha huenda kwenye pochi unayoidhibiti.
- **ZEC ya faragha** inaonyesha kama unaweza kulipwa kwenye bwawa la faragha. Uwazi pekee unamaanisha kwamba kiasi na anwani zinaonekana hadharani kwenye blockchain.
- **Kujipangia mwenyewe** kunaonyesha kama unaweza kuendesha programu mwenyewe, bila kampuni kuwa katikati.
- **Ada ya mfanyabiashara** haijumuishi ada za mtandao wa Zcash, ambazo hulipwa na mtu katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, maelezo husema “haijaelezwa” au “haijaandikwa” badala ya kukisia. Hilo halimaanishi kwamba hakuna.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash kwa dakika chache, Haihifadhi fedha za wateja, Hakuna data ya mnunuzi, Hakuna mtu wa kati.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hiyo malipo huenda moja kwa moja kwenye pochi yako na huduma hiyo haihifadhi fedha. Inatumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa faili la README la hazina linataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama yoyote ukiendesha huduma mwenyewe. Mfumo mzima ni programu huria: unaweza kutumia faili jozi la Rust pamoja na SQLite, au picha ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, ukurasa wa malipo uliopangishwa, viungo vya malipo na QR ya malipo ya ana kwa ana.

Kuna mambo mawili ya kuzingatia. Huduma ilizinduliwa Februari 2026 na hakuna ukaguzi wa usalama uliochapishwa. Pia, katika kiwango kinachopangishwa, mhudumu hushikilia ufunguo wako wa kutazama, kwa hiyo anaweza kuona malipo yako. Kujiendeshea huduma mwenyewe huondoa hatari hiyo. Malipo ya faragha pia hayawezi kurejeshwa moja kwa moja, kwa hiyo ili kurejesha malipo mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali kilicho programu huria na unachojiendeshea mwenyewe.*

Hili ndilo chaguo imara zaidi kwa upande wa uhifadhi. Mfumo wa pochi wa nyuma una ruhusa ya kutazama pekee na hauna seed wala ufunguo wa siri, kwa hiyo hata seva ikidukuliwa, fedha zako haziwezi kutumika.

Ni ya faragha pekee, ikijumuisha Sapling, Orchard na Anwani Zilizounganishwa. Hakuna chaguo mbadala la uwazi, kwa hiyo usitegemee kuwepo kwake.

Ili kusakinisha, unahitaji fork ya btcpay-zcash ya Docker kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliotolewa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguomsingi, huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kuna kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa kila duka kwenye mfano mmoja, kwa hiyo usiiendeshe kwenye seva inayotumiwa na watu wengi. Pochi za kila duka zinatengenezwa kwa sasa.

Programu yenyewe haina ada. Unalipa ada za mtandao za Zcash na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ni kichakataji cha Zcash payment cha bure, unachojiendeshea mwenyewe kwa wafanyabiashara wa mtandaoni; huendeshwa kama kontena la Docker au huingizwa ndani ya programu kama crate ya Rust.*

Kichakataji cha bure na programu huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi katika programu yake mwenyewe.

Huhifadhi ufunguo wa kutazama unaoingia pekee (UIVK). Kinaweza kuona malipo yanapoingia lakini hakiwezi kuyatumia, kwa hiyo hata seva ikidukuliwa, fedha zako haziwezi kuhamishwa. Ufunguo hubaki kwenye seva yako mwenyewe, kwa hiyo hakuna kampuni inayoweza kuona malipo yako.

Kila malipo yanapokamilishwa, hutumia anwani mpya iliyounganishwa yenye wapokeaji wa Sapling na Orchard, bila anwani ya uwazi. Malipo huenda moja kwa moja kwenye pochi yako.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa ada za mtandao za Zcash na gharama za upangishaji.

Ni ya kujiendeshea mwenyewe pekee: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayoichagua, kwa hiyo huhitaji full node.

Kuiweka tayari kunahitaji msimbo, si programu-jalizi. Tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma wakati wa kulipa, kisha huduma huijulisha tovuti yako pesa zinapoingia kupitia webhook zilizotiwa saini. Kuna mteja wa npm kwa mifumo ya nyuma ya JavaScript na TypeScript, pamoja na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) lililo programu huria ambalo unaweza kunakili. Hakuna programu-jalizi ya Shopify wala WooCommerce, kwa hiyo unahitaji kuwa na uwezo wa kudhibiti msimbo wa tovuti yako, au kuhitaji msanidi programu anayeweza kufanya hivyo.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, hakuna matoleo yenye lebo bado, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hiyo iweke kwenye mtandao binafsi na usiifungue kamwe kwa mtandao wa umma. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha malipo mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni mfumo wa malipo ya kielektroniki unaounganisha mteja wako nawe moja kwa moja, bila wahusika wengine.*

Ni kaunta ya malipo unayoendesha kwenye kivinjari, kwa hiyo kompyuta mpakato, kompyuta kibao au simu huwa sehemu ya kulipia. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikijumuisha mabadiliko kutoka zcashd hadi Zebra.

Fedha hutoka kwa mteja moja kwa moja hadi kwenye pochi yako, bila mtu yeyote katikati.

Ni ya faragha, inajumuisha Sapling na Orchard kupitia Anwani Zilizounganishwa, na inafuata ZIP 321. Hakuna chanzo cha sasa kinachosema kwamba inashughulikia anwani za uwazi, kwa hiyo ukurasa huu hausisitizi tena kuwa inafanya hivyo.

Kwa kweli huwezi kujiendeshea mwenyewe. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa uwekaji. Msimbo wake uko wazi kwenye seva ya Git ya msimamizi mwenyewe, ingawa nakala ya GitLab ambayo watu wengi huipata ni nakala ya zamani ya mwaka 2022.

Pia si bure. ZGo huuza vipindi vya matumizi vinavyolipiwa mapema na huhitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hiyo hatutaji kiasi hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowawezesha wateja kutumia mali za kidijitali, ikijumuisha Zcash, katika maduka ya rejareja kupitia pochi wanazojidhibiti.*

Flexa si lango la malipo, kwa hiyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa kama Zodl, huonyesha msimbo wa matumizi ya mara moja, kisha duka huuchanganua. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja huhifadhi sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hukulipa kwa sarafu unayochagua, kwa hiyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kwamba muunganisho wa Zcash hufanya malipo kwa kutumia ZEC za faragha. Hakuna mahali palipochapishwa aina ya anwani ambayo Flexa hutuma malipo.

Ada ni 1% kwa kila malipo, huku ubadilishaji na uhifadhi vikijumuishwa bila gharama ya ziada.

Inapatikana Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijaelezwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Hakuna usaidizi wa malipo ya faragha. Nyaraka zao zinakuagiza kuweka anwani ya uwazi kwa Zcash, na ZEC ndilo sarafu pekee wanalolitaja mahususi kwa namna hiyo. Kila malipo unayopokea huonekana hadharani kwenye blockchain.

Kwa chaguomsingi, hawahifadhi fedha za wateja. Maswali Yanayoulizwa Mara kwa Mara yanasema kwamba hawahifadhi fedha wala kushikilia funguo binafsi. Kuna salio la hiari linalohifadhiwa na huduma, kwa hiyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, ya kiwango kisichobadilika, au “ada inalipwa na mtumiaji”; ada za mtandao huongezwa juu ya hizo.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kukubali sarafu za kidijitali; KYC inahitajika tu kutoa fedha za kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali ambalo limeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesitishwa kwa sasa; tazama notisi yenye tarehe hapo juu.*

> **Malipo yamesitishwa — ilikaguliwa tarehe 12 Novemba 2026.** Plisio inasema kwenye ukurasa wake wa [nyumbani](https://plisio.net/) kwamba malipo yanayoingia na kutoka yamesitishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake mahususi wa Zcash kwa sasa unarudisha 404; hilo halithibitishi kwamba ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi na usaidizi wa anwani hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Ichukulie kuwa inahifadhi fedha za wateja. Matangazo ya Plisio yanadai kwamba haihifadhi fedha za wateja, lakini kurasa zake za usaidizi zinaeleza salio linalohifadhiwa kwenye mfumo, hifadhi baridi na utaratibu wa kutoa fedha. Dai la kutohifadhi fedha za wateja halikuweza kuthibitishwa.

Plisio haisemi kamwe ni aina zipi za anwani za Zcash inazotumia, kwa hiyo ichukulie kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni bure, lango na API hugharimu 0.5%, na White Label hugharimu 1.5%. White Label hubadilisha chapa ya huduma yao inayopangishwa; haimaanishi kujiendeshea mwenyewe.

Huhitaji KYC kupokea malipo, na hakuna orodha ya nchi zilizowekewa vikwazo iliyochapishwa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni mfumo wa malipo ya sarafu za kidijitali unaotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Unahifadhi fedha za wateja kikamilifu. Malipo huhamishwa nje ya mnyororo kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kutoka pochi moja hadi nyingine ni bure; malipo ya mfanyabiashara yanagharimu 0.8%, hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji katika eneo lako kabla ya kuitegemea. Binance Pay haitolewi katika baadhi ya nchi na sekta, ZEC imeondolewa kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imeathiriwa chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Hazikubali tena ZEC

Zote mbili ziliorodheshwa hapa awali. Orodha za sarafu za moja kwa moja za kila mtoa huduma zilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwenye orodha zote mbili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu za v2, orodha yake ya zamani, wala API yake ya sarafu za moja kwa moja, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa nyumbani.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hiyo sababu na tarehe hazijulikani.

Mmoja wao akianza tena kukubali Zcash, iongeze tena na uweke tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hiyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa vichakataji vyote viwili vilivyoondolewa hapo juu.
2. Kagua ni aina zipi za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma husika.
