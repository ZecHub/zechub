<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Vichakataji vya Zcash Payment

Njia nane za kukubali ZEC kama mfanyabiashara, zikilinganishwa bega kwa bega. Kila moja ilikaguliwa kwenye tovuti na API ya mtoa huduma mwenyewe tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hivyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuziunganisha.

## Uchague ipi

Kwa faragha na udhibiti wa kiwango cha juu, tumia **BTCPay Server**, **CipherPay** unayojiendeshea, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Zote tatu ni za faragha, ni programu huria, na hazikushikii fedha.

Ili kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalosimamiwa na mwenyeji ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesitisha malipo (tazama tangazo lenye tarehe katika sehemu yake hapa chini), kwa hivyo usiichague kwa sasa.

Jambo moja la kuzingatia tena: kichakataji kinachotumia malipo ya uwazi pekee huchapisha kiasi na anwani ya kila malipo kwenye blockchain. Na kwa kichakataji chochote kisicho na uhifadhi kinachohudumiwa na mwenyeji, unakikabidhi ufunguo wako wa kutazama, kwa hivyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujihudumia mwenyewe ndiyo njia pekee ya kuepuka hilo.

**Onyo kuhusu huduma ya ZGo, 29 Julai 2026.** Mfumo wa nyuma wa ZGo katika api.zgo.cash ulirudisha HTTP 503 kwenye kila sehemu ya mwisho wakati ukurasa huu ulipokuwa ukikaguliwa. Mradi haujaachwa na msimamizi wake alikuwa hai katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Jinsi ya kusoma kadi

- **Uhifadhi** unaonyesha kama kichakataji kinashikilia ZEC yako. Kisicho na uhifadhi humpeleka kwenye pochi unayoidhibiti.
- **ZEC ya faragha** huonyesha kama unaweza kulipwa kupitia bwawa la faragha. Uwazi pekee humaanisha kiasi na anwani ziko hadharani kwenye blockchain.
- **Kujihudumia mwenyewe** huonyesha kama unaweza kuendesha programu mwenyewe, bila kampuni katikati.
- **Ada ya mfanyabiashara** haijumuishi ada za mtandao wa Zcash, ambazo mtu hulipa katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, ingizo husema “haijaelezwa” au “haijaandikwa” badala ya kukisia. Hilo si sawa na “hakuna”.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash kwa dakika chache, Bila uhifadhi, Hakuna data ya mnunuzi, Hakuna mpatanishi.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hivyo malipo huenda moja kwa moja kwenye pochi yako na haishikilii fedha kamwe. Inatumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa README ya hazina inataja Sapling.

Inagharimu 1% kwa kila malipo, na ni bure kabisa ukiendesha mwenyewe. Kila kitu ni programu huria, kama faili ya binary ya Rust yenye SQLite au picha ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, API ya REST, ukurasa wa malipo unaosimamiwa na mwenyeji, viungo vya malipo na QR ya malipo ya ana kwa ana.

Mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na haina ukaguzi wa usalama uliochapishwa. Na kwenye mpango unaosimamiwa na mwenyeji, mwendeshaji hushikilia ufunguo wako wa kutazama, kwa hivyo anaweza kuona malipo yako. Kujihudumia mwenyewe huondoa hilo. Malipo ya faragha pia ni ya mwisho, kwa hivyo ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali cha programu huria unachojiendeshea mwenyewe.*

Chaguo bora zaidi kwa upande wa uhifadhi. Mfumo wake wa nyuma wa pochi ni wa kutazama pekee na haushikilii seed wala ufunguo wa siri, kwa hivyo hata seva ikivamiwa haiwezi kutumia fedha zako.

Ni ya faragha pekee, ikijumuisha Sapling, Orchard na Anwani Zilizounganishwa. Hakuna chaguo la uwazi, kwa hivyo usipange kulitegemea.

Ili kuisakinisha unahitaji fork ya btcpay-zcash ya Docker kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliotolewa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguo-msingi huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa maduka yote kwenye mfano mmoja, kwa hivyo usiiendeshe kwenye seva inayoshirikiwa. Pochi za kila duka zinatengenezwa.

Programu yenyewe haina ada. Unalipa ada za mtandao wa Zcash na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment ya bure unayojiendeshea mwenyewe kwa wafanyabiashara wa mtandaoni, inayoendeshwa kama kontena la Docker au kupachikwa kama crate ya Rust.*

Kichakataji cha bure na programu huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi kwenye programu yake mwenyewe.

Hushikilia ufunguo wa kutazama unaoingia pekee (UIVK). Kinaweza kuona malipo yanapowasili lakini hakiwezi kuyatumia, kwa hivyo hata seva ikivamiwa haiwezi kuhamisha fedha zako. Ufunguo hubaki kwenye seva yako mwenyewe, kwa hivyo hakuna kampuni inayoyaona malipo yako pia.

Kila malipo hupata anwani mpya iliyounganishwa yenye vipokezi vya Sapling na Orchard na bila anwani ya uwazi. Malipo huenda moja kwa moja kwenye pochi yako mwenyewe.

Hakuna ada, hakuna akaunti wala kipimo cha matumizi. Unalipa ada za mtandao wa Zcash na gharama za upangishaji.

Ni ya kujihudumia mwenyewe pekee: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd unayochagua, kwa hivyo huhitaji full node.

Kuiweka kunahitaji msimbo, si programu-jalizi. Tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma wakati wa kulipia, kisha huduma huiarifu tovuti yako pesa zinapowasili kupitia webhook zilizotiwa sahihi. Kuna mteja wa npm kwa mifumo ya nyuma ya JavaScript na TypeScript, na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) la programu huria la kunakili. Hakuna programu-jalizi ya Shopify au WooCommerce, kwa hivyo unahitaji kudhibiti msimbo wa tovuti yako, au kuwa na msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, bado hakuna matoleo yaliyowekewa lebo, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hivyo iweke kwenye mtandao wa faragha na usiifungue kamwe kwa mtandao wa umma. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni jukwaa la malipo ya kielektroniki linalohamisha malipo moja kwa moja kutoka kwa mteja wako kwako, bila wahusika wengine kuhusika.*

Ni sehemu ya kulipia unayoendesha kwenye kivinjari, kwa hivyo kompyuta mpakato, tableti au simu huwa sehemu ya kulipia. Pia kuna programu-jalizi ya WooCommerce na API ya REST. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikijumuisha uhamisho kutoka zcashd hadi Zebra.

Fedha huenda kutoka kwa mteja moja kwa moja kwenye pochi yako, bila mtu katikati.

Ni ya faragha, ikijumuisha Sapling na Orchard kupitia Anwani Zilizounganishwa, na hufuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa hushughulikia anwani za uwazi, kwa hivyo ukurasa huu hauadai tena kuwa hufanya hivyo.

Huwezi kweli kujiendeshea mwenyewe. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa uwekaji. Msimbo wa chanzo uko hadharani kwenye seva ya Git ya msimamizi mwenyewe, ingawa nakala ya GitLab ambayo watu wengi hupata ni kioo cha zamani cha 2022.

Pia si bure. ZGo huuza vipindi vya kulipia mapema na inahitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hivyo hakuna kiasi kilichotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowawezesha wateja kutumia mali za kidijitali, ikijumuisha Zcash, katika maduka ya rejareja kupitia pochi ya kujihifadhi.*

Flexa si lango la malipo, kwa hivyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa, kama Zodl, huonyesha msimbo wa mara moja, kisha duka huuchanganua. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja huhifadhi sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hukulipa kwa sarafu unayochagua, kwa hivyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kuwa muunganisho wa Zcash hulipa kwa kutumia ZEC ya faragha. Haijachapishwa popote ni aina gani ya anwani ambayo Flexa hutumia kupokea malipo.

Ada ni 1% kwa kila malipo, ikijumuisha ubadilishaji na uhifadhi bila gharama ya ziada.

Inafanya kazi Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijaelezwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Hakuna usaidizi wa malipo ya faragha. Nyaraka zao zinakuambia uweke anwani ya uwazi kwa ajili ya Zcash, na ZEC ndiyo sarafu pekee wanayoitaja kwa njia hiyo. Kila malipo unayopokea huwa hadharani kwenye blockchain.

Kwa chaguo-msingi haina uhifadhi. Maswali na majibu yao yanasema kuwa hawahifadhi fedha wala kushikilia funguo za faragha kamwe. Kuna salio la hiari la uhifadhi, kwa hivyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, kiwango kisichobadilika, au “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kukubali sarafu za kidijitali; unahitaji tu kwa kutoa fedha za fiat.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali ambalo limeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesitishwa kwa sasa; tazama tangazo lenye tarehe hapo juu.*

> **Malipo yamesitishwa — yalikaguliwa 12 Novemba 2026.** Plisio[ukurasa wa mwanzo](https://plisio.net/) unasema kuwa malipo yanayoingia na kutoka yamesitishwa kwa muda huku kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake mahususi wa Zcash kwa sasa unarudisha 404; hii haithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi na usaidizi wa anwani hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Ichukulie kuwa ina uhifadhi. Matangazo ya Plisio huiita isiyo na uhifadhi, lakini kurasa zake za usaidizi zinaeleza salio linaloshikiliwa kwenye jukwaa, hifadhi baridi na utaratibu wa kutoa fedha. Dai la kutokuwa na uhifadhi halikuweza kuthibitishwa.

Plisio haisemi kamwe ni aina gani za anwani za Zcash inazotumia, kwa hivyo dhania kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni bure; lango la malipo na API hugharimu 0.5%, na White Label ni 1.5%. White Label ni chapa mpya ya huduma yao inayosimamiwa na mwenyeji, si huduma ya kujihudumia mwenyewe.

Huhitaji KYC ili kupokea malipo, na hakuna orodha iliyochapishwa ya nchi zilizowekewa vikwazo.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni jukwaa la malipo ya sarafu za kidijitali linalotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwa anwani za faragha. Kukataliwa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Ina uhifadhi kamili. Malipo huhamishwa nje ya mnyororo kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kati ya pochi ni bure; malipo kwa mfanyabiashara hugharimu 0.8%, hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji katika eneo lako kabla ya kuitegemea. Binance Pay haitolewi katika baadhi ya nchi na sekta, ZEC imeondolewa kwenye orodha kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imevurugika chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haitumiki tena kupokea ZEC

Huduma hizi mbili ziliwahi kuorodheshwa hapa. Orodha hai ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwenye zote mbili.

**CoinPayments** haiorodheshi ZEC kwenye orodha yake ya sarafu za v2, orodha yake ya zamani wala API yake ya sarafu za sasa, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haiorodheshi ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hivyo sababu na tarehe hazijulikani.

Ikiwa mojawapo itaanza tena kutumia Zcash, iongeze tena ukiwa na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hivyo ubora wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa vichakataji vyote viwili vilivyoondolewa hapo juu.
2. Kagua ni aina gani za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma husika.
