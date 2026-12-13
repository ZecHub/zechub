<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Payment Wachakataji

Njia nane za kukubali ZEC kama mfanyabiashara, zikilinganishwa moja kwa moja. Kila moja ilikaguliwa kwa kutumia tovuti na API ya mtoa huduma husika tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hiyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuiunganisha.

## Uchague ipi

Kwa faragha na udhibiti wa hali ya juu zaidi, tumia **BTCPay Server**, **CipherPay** unayojiendeshea, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu ni za faragha, ni programu huria, na hazihifadhi fedha zako.

Ili kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalopangishwa ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesimamisha malipo (tazama taarifa yenye tarehe katika maelezo yake hapa chini), kwa hiyo usiichague kwa sasa.

Jambo moja la kukumbuka: kichakataji kinachotumia malipo ya uwazi pekee huchapisha kila kiasi cha malipo na anwani kwenye blockchain. Na kwa kichakataji chochote kisichohifadhi fedha kinachopangishwa, unakabidhi ufunguo wako wa kutazama, kwa hiyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujipangishia mwenyewe ndiko kunakokuwezesha kuepuka hilo.

**ZGo onyo kuhusu huduma, 29 Julai 2026.** Backend ya ZGo katika api.zgo.cash ilirejesha HTTP 503 kwenye endpoint zote wakati ukurasa huu ulipokuwa unakaguliwa. Mradi haujaachwa na msimamizi wake alikuwa hai katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha machaguo

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Jinsi ya kusoma kadi

- **Uhifadhi** ni kama kichakataji kinahifadhi ZEC zako. Kutohifadhi maana yake zinatumwa kwenye pochi unayoidhibiti.
- **ZEC ya faragha** inaonyesha kama unaweza kulipwa kupitia bwawa la faragha. Uwazi pekee maana yake kiasi na anwani huonekana hadharani kwenye blockchain.
- **Kujipangishia mwenyewe** ni kama unaweza kuendesha programu mwenyewe, bila kampuni yoyote katikati.
- **Ada ya mfanyabiashara** haijumuishi Zcash ada za mtandao, ambazo hulipwa na mtu katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, maelezo yanasema “haijaelezwa” au “haijaandikwa” badala ya kukisia. Hilo halimaanishi “hapana”.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash kwa dakika chache, Bila kuhifadhi fedha, Bila data za mnunuzi, Bila mtu wa kati.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hiyo malipo huenda moja kwa moja kwenye pochi yako mwenyewe na huduma haihifadhi fedha kamwe. Inatumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa README ya hazina inataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama yoyote ukiendesha huduma mwenyewe. Kila kitu ni programu huria, iwe kama programu Rust yenye SQLite au kama picha ya Docker. Hakuna KYC inayohitajika, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, ukurasa wa kulipia unaopangishwa, viungo vya malipo na QR ya kulipia ana kwa ana.

Mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na haina ukaguzi wa usalama uliochapishwa. Na kwa kiwango kinachopangishwa, mwendeshaji huhifadhi ufunguo wako wa kutazama, kwa hiyo anaweza kuona malipo yako. Kujipangishia mwenyewe huondoa hilo. Malipo ya faragha pia hayawezi kubatilishwa, kwa hiyo ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali, cha programu huria na unachojiendeshea.*

Chaguo bora zaidi kwa upande wa udhibiti wa fedha. Backend ya pochi yake ni ya kutazama pekee na haihifadhi seed wala ufunguo wa siri, kwa hiyo hata seva ikivamiwa, fedha zako haziwezi kutumika.

Ni ya faragha pekee, ikijumuisha Sapling, Orchard na Anwani za Muungano. Hakuna mbadala wa uwazi, kwa hiyo usipange kutumia huo.

Ili kuisakinisha unahitaji fork ya Docker ya btcpay-zcash kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliotolewa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguo-msingi, huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kizuizi kimoja cha kujua: programu-jalizi hutumia pochi moja ya Zcash kwa maduka yote kwenye tukio moja, kwa hiyo usiiendeshe kwenye seva inayotumiwa na watu wengine. Pochi za kila duka zinafanyiwa kazi.

Programu yenyewe haina ada. Unalipa Zcash ada za mtandao na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Kichakataji cha Zcash payment cha bure na unachojiendeshea kwa wafanyabiashara wa mtandaoni, kinachoendeshwa kama kontena la Docker au kuingizwa kama crate ya Rust.*

Kichakataji cha bure na cha programu huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kwa malipo halisi kwenye programu yake mwenyewe.

Huhifadhi ufunguo wa kutazama wa mapokezi pekee (UIVK). Kinaweza kuona malipo yanapowasili lakini hakiwezi kuyatumia, kwa hiyo hata seva ikivamiwa haiwezi kuhamisha fedha zako. Ufunguo unabaki kwenye seva yako mwenyewe, kwa hiyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo hupata anwani mpya ya muungano yenye wapokeaji wa Sapling na Orchard, bila anwani ya uwazi. Malipo huenda moja kwa moja kwenye pochi yako mwenyewe.

Hakuna ada, hakuna akaunti na hakuna kipimo cha matumizi. Unalipa Zcash ada za mtandao na gharama za upangishaji.

Ni ya kujipangishia mwenyewe pekee: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayochagua, kwa hiyo huhitaji full node.

Kuisanidi kunahitaji msimbo, si programu-jalizi. Wakati wa kulipa, tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma, kisha huduma huijulisha tovuti yako pesa zinapowasili kupitia webhook zilizotiwa saini. Kuna kiteja cha npm kwa backend za JavaScript na TypeScript, na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) la programu huria ambalo unaweza kunakili. Hakuna programu-jalizi ya Shopify wala ya WooCommerce, kwa hiyo unahitaji kudhibiti msimbo wa tovuti yako au kuwa na msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, kiteja cha npm kiko kwenye toleo la 0.1, bado hakuna matoleo yaliyopewa lebo, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hiyo iweke kwenye mtandao wa faragha na usiiweke wazi kwenye intaneti kamwe. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni mfumo wa malipo ya kielektroniki unaotuma malipo moja kwa moja kutoka kwa mteja wako hadi kwako, bila kuhusisha wahusika wengine.*

Ni mashine ya malipo unayoendesha kwenye kivinjari, kwa hiyo kompyuta mpakato, kompyuta kibao au simu inakuwa sehemu ya malipo. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikijumuisha uhamishaji kutoka zcashd hadi Zebra.

Fedha huenda moja kwa moja kutoka kwa mteja hadi kwenye pochi yako, bila mtu katikati.

Ni ya faragha, ikijumuisha Sapling na Orchard kupitia Anwani za Muungano, na inafuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa hushughulikia anwani za uwazi, kwa hiyo ukurasa huu haudai tena hivyo.

Huwezi kujiendeshea mwenyewe kwa maana halisi. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa usambazaji. Msimbo uko wazi kwenye seva ya Git ya msimamizi, ingawa nakala ya GitLab ambayo kwa kawaida watu huipata ni nakala ya zamani ya 2022.

Pia si bure. ZGo huuza vipindi vya kulipia mapema na inahitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haufikiki kwa sasa, kwa hiyo hakuna bei iliyotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowaruhusu wateja kutumia mali za kidijitali, ikijumuisha Zcash, katika maduka ya rejareja kwa kutumia pochi inayojihifadhi.*

Flexa si lango la malipo, kwa hiyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa kama vile Zodl, huonyesha msimbo wa matumizi ya mara moja, kisha duka huuchanganua. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja hubaki na sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hulipa kwako kwa sarafu unayochagua, kwa hiyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo lenyewe la Flexa linaeleza muunganisho wa Zcash kuwa unaruhusu malipo kwa ZEC za faragha. Aina ya anwani ambayo Flexa hupokea malipo kupitia kwake haijachapishwa popote.

Ada ni 1% kwa kila malipo, huku ubadilishaji na uhifadhi vikijumuishwa bila gharama ya ziada.

Inafanya kazi nchini Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijaelezwa kama ZEC hasa inaweza kutumika kulipia bidhaa Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Hakuna usaidizi wa malipo ya faragha. Nyaraka zao zinakuagiza kuweka anwani ya uwazi kwa Zcash, na ZEC ndiyo sarafu pekee wanayoitaja mahsusi kwa njia hiyo. Kila malipo unayopokea huonekana hadharani kwenye blockchain.

Kwa chaguo-msingi, haihifadhi fedha. Maswali na majibu yao yanasema kuwa hawahifadhi fedha na hawamiliki kamwe funguo za faragha. Kuna salio la hiari linalohifadhiwa, kwa hiyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, kiwango kisichobadilika au “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kupokea sarafu za kidijitali; KYC inahitajika tu ili kutoa fedha za kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali ambalo limeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesimamishwa kwa sasa; tazama taarifa yenye tarehe hapo juu.*

> **Malipo yamesimamishwa — ilikaguliwa 12 Novemba 2026.** Plisio's [ukurasa wa mwanzo](https://plisio.net/) unasema kuwa malipo yanayoingia na kutoka yamesimamishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake mahususi wa Zcash kwa sasa unarejesha 404; hilo halithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi na usaidizi wa anwani hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Ichukulie kuwa inahifadhi fedha. Matangazo ya Plisio huiita huduma isiyohifadhi fedha, lakini kurasa zake za usaidizi zinaeleza salio linalohifadhiwa kwenye mfumo, hifadhi ya cold storage na utaratibu wa kutoa fedha. Dai la kutohifadhi fedha halikuweza kuthibitishwa.

Plisio haisemi kamwe ni aina zipi za anwani za Zcash inazotumia, kwa hiyo chukulia kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni bure, lango la malipo na API hugharimu 0.5%, na White Label hugharimu 1.5%. White Label ni huduma yao inayopangishwa na kupewa chapa nyingine, si huduma ya kujipangishia mwenyewe.

Huhitaji KYC ili kupokea malipo, na hakuna orodha iliyochapishwa ya nchi zilizozuiwa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni mfumo wa malipo ya sarafu za kidijitali unaotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Huduma huhifadhi fedha kikamilifu. Malipo huhamishwa off-chain kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kutoka pochi moja hadi nyingine ni bure, malipo kwa mfanyabiashara hugharimu 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji katika eneo lako kabla ya kuitegemea. Binance Pay haipatikani katika baadhi ya nchi na sekta, ZEC imeondolewa kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imeathiriwa chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haikubali tena ZEC

Zote mbili ziliwahi kuorodheshwa hapa. Orodha hai ya sarafu za kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwa wote wawili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu za v2, orodha yake ya zamani au API yake ya sarafu za sasa, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hiyo sababu na tarehe hazijulikani.

Ikiwa mojawapo itaanza kukubali Zcash tena, iongeze tena ikiwa na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hiyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa wachakataji wote wawili walioondolewa hapo juu.
2. Kagua ni aina zipi za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma husika.
