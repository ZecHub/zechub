<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zcash Payment Vichakataji

Njia nane za kukubali ZEC kama mfanyabiashara, zikilinganishwa ana kwa ana. Kila moja ilikaguliwa kwenye tovuti na API ya mtoa huduma tarehe **29 Julai 2026**. Usaidizi wa sarafu za faragha hubadilika mara kwa mara, kwa hivyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuiunganisha.

## Uchague upi

Kwa faragha na udhibiti wa kiwango cha juu zaidi, tumia **BTCPay Server**, **CipherPay** inayojipangia kwenye seva yako, au **Zcash Payment Service** ikiwa unaweza kuongeza kiasi kidogo cha msimbo kwenye tovuti yako. Zote tatu zina faragha, ni programu huria, na hazikushikilii fedha.

Ili kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa mfumo wa malipo wa mtandaoni unaosimamiwa na mtoa huduma ambapo malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesitisha malipo (tazama ilani yenye tarehe katika maelezo yake hapa chini), kwa hivyo usiichague kwa sasa.

Jambo moja la kukumbuka: kichakataji kinachotumia anwani za uwazi pekee huchapisha kiasi na anwani za kila malipo kwenye blockchain. Na kwa kichakataji chochote kisichohifadhi fedha kinachosimamiwa na mtoa huduma, unampa ufunguo wako wa kutazama, kwa hivyo kampuni inaweza kuona malipo yako ingawa haiwezi kuyatumia. Kujipangia huduma kwenye seva yako ndiyo njia pekee ya kuepuka hilo.

**Ilani ya huduma ya ZGo, 29 Julai 2026.** Seva ya nyuma ya ZGo katika api.zgo.cash ilirejesha HTTP 503 kwenye kila endpoint wakati ukurasa huu ukikaguliwa. Mradi haujaachwa na msimamizi wake alikuwa akishiriki katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJpMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Jinsi ya kusoma kadi

- **Uhifadhi wa fedha** unaonyesha kama kichakataji kinashikilia ZEC yako. Kutohifadhi fedha kunamaanisha inaenda kwenye pochi unayoidhibiti.
- **ZEC ya faragha** inaonyesha kama unaweza kulipwa kwenye bwawa la faragha. “Uwazi pekee” humaanisha kiasi na anwani ziko wazi kwa umma kwenye blockchain.
- **Kujipangia kwenye seva yako** kunaonyesha kama unaweza kuendesha programu mwenyewe, bila kampuni kuwa katikati.
- **Ada ya mfanyabiashara** haijumuishi ada za mtandao wa Zcash, ambazo mtu hulipa katika kila hali.

Mtoa huduma asipochapisha taarifa fulani, maelezo yanasema “haijaelezwa” au “haijaandikwa” badala ya kukisia. Hiyo si sawa na kusema “hakuna”.

## [CipherPay](https://www.cipherpay.app)

*Kubali Zcash baada ya dakika chache, Hakihifadhi fedha, Hakikusanyi data ya mnunuzi, Hakina mtu wa kati.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hivyo malipo huenda moja kwa moja kwenye pochi yako na huduma haishikilii fedha kamwe. Hutumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa faili README ya hazina inataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama kabisa ukiendesha wewe mwenyewe. Mfumo wote ni programu huria, ukiwa kama faili ya binary ya Rust yenye SQLite au kama picha ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, malipo kupitia ukurasa wa malipo unaosimamiwa, viungo vya malipo na misimbo ya QR ya kulipia ana kwa ana.

Kuna mambo mawili ya kuzingatia. Ilizinduliwa Februari 2026 na hakuna ukaguzi wa usalama uliochapishwa. Na katika kiwango kinachosimamiwa, mwendeshaji hushikilia ufunguo wako wa kutazama, kwa hivyo anaweza kuona malipo yako. Kujipangia huduma kwenye seva yako huondoa hilo. Malipo ya faragha pia hayawezi kubatilishwa, kwa hivyo ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali kilicho programu huria na kinachojipangia kwenye seva yako.*

Hili ndilo chaguo bora zaidi kwa udhibiti wa fedha. Mfumo wake wa nyuma wa pochi huruhusu kutazama pekee na hauna seed wala ufunguo wa siri, kwa hivyo hata seva ikidukuliwa haiwezi kutumia fedha zako.

Hutumia anwani za faragha pekee, ikijumuisha Sapling, Orchard na Unified Addresses. Hakuna njia mbadala ya uwazi, kwa hivyo usipange kutegemea mojawapo.

Ili kukisakinisha, unahitaji fork ya Docker ya btcpay-zcash kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliohamishwa kutoka kwenye pochi kama Zkool au Zingo. Kwa chaguomsingi, huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kuna kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa kila duka kwenye nakala moja ya huduma, kwa hivyo usiiendeshe kwenye seva ya pamoja. Pochi za kila duka zinatengenezwa kwa sasa.

Programu yenyewe haina ada. Unalipa ada za mtandao wa Zcash na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Kichakataji cha Zcash payment cha bure, kinachojipangia kwenye seva yako kwa wafanyabiashara wa mtandaoni, kinachoendeshwa kama kontena la Docker au kupachikwa kama crate ya Rust.*

Kichakataji cha bure na programu huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi katika programu yake mwenyewe.

Hushikilia ufunguo wa kutazama unaoingia pekee (UIVK). Kinaweza kuona malipo yakifika lakini hakiwezi kuyatumia, kwa hivyo hata seva ikidukuliwa haiwezi kuhamisha fedha zako. Ufunguo unabaki kwenye seva yako mwenyewe, kwa hivyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo ya dukani hutumia anwani mpya ya pamoja yenye wapokeaji wa Sapling na Orchard, bila anwani ya uwazi. Malipo huenda moja kwa moja kwenye pochi yako.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa ada za mtandao wa Zcash na gharama za upangishaji.

Lazima ujipangie kwenye seva yako: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwa seva ya lightwalletd unayoichagua, kwa hivyo huhitaji full node.

Kuiweka kunahitaji msimbo, si programu-jalizi. Tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwa huduma wakati wa malipo, kisha huduma huiarifu tovuti yako pesa zinapowasili kupitia webhooks zilizotiwa saini. Kuna mteja wa npm kwa mifumo ya nyuma ya JavaScript na TypeScript, pamoja na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) la programu huria unaloweza kunakili. Hakuna programu-jalizi ya Shopify wala WooCommerce, kwa hivyo unahitaji uwezo wa kudhibiti msimbo wa tovuti yako au msanidi programu mwenye uwezo huo.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, mteja wa npm uko kwenye toleo la 0.1, bado hakuna matoleo yaliyowekwa lebo, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hivyo iweke kwenye mtandao wa faragha na usiwahi kuifungua kwa intaneti. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni mfumo wa malipo ya kielektroniki unaounganisha mteja wako na wewe moja kwa moja, bila wahusika wengine kuhusika.*

Ni kaunta ya malipo unayoendesha kwenye kivinjari, hivyo kompyuta mpakato, tableti au simu huwa sehemu ya kulipia. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikijumuisha uhamaji kutoka zcashd kwenda Zebra.

Fedha huenda kutoka kwa mteja moja kwa moja kwenye pochi yako, bila mtu yeyote katikati.

Hutumia anwani za faragha, ikijumuisha Sapling na Orchard kupitia Unified Addresses, na hufuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa hushughulikia anwani za uwazi, kwa hivyo ukurasa huu haudai tena hivyo.

Huwezi kujipangia huduma hii kwenye seva yako kihalisi. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa kuiweka. Msimbo wake uko wazi kwenye seva ya Git ya msimamizi mwenyewe, ingawa nakala ya GitLab ambayo watu wengi hupata ni kioo cha zamani cha 2022.

Pia si ya bure. ZGo huuza vipindi vya matumizi vya kulipia mapema na inahitaji kipindi cha Pro kwa WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hivyo hakuna kiasi kilichotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowawezesha wateja kutumia mali za kidijitali, ikiwemo Zcash, katika maeneo ya rejareja kupitia pochi wanayoidhibiti wenyewe.*

Flexa si mfumo wa malipo wa dukani, kwa hivyo si mbadala wa huduma nyingine zilizoorodheshwa hapa. Mteja hufungua pochi inayotumia Flexa kama vile Zodl, huonyesha msimbo wa matumizi ya mara moja, na duka huusoma. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja huhifadhi sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hukulipa kwa sarafu unayochagua, kwa hivyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kuwa muunganisho wa Zcash hulipa kwa kutumia ZEC za faragha. Aina ya anwani ambayo Flexa hutumia kulipa haijachapishwa popote.

Ada ni 1% kwa kila malipo, huku ubadilishaji wa sarafu na uhifadhi wa fedha vikijumuishwa bila gharama ya ziada.

Hufanya kazi nchini Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijaelezwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni mfumo wa malipo ya sarafu za kidijitali unaowawezesha wafanyabiashara kukubali Zcash payments na michango kwa urahisi.*

Haina usaidizi wa malipo ya faragha. Nyaraka zao zinakuambia uweke anwani ya uwazi kwa ajili ya Zcash, na ZEC ndiyo sarafu pekee wanayoitaja mahsusi kwa njia hiyo. Kila malipo unayopokea huwa wazi kwa umma kwenye blockchain.

Kwa chaguomsingi, haihifadhi fedha zako. Maswali yao ya kawaida yanasema hawahifadhi fedha wala kushikilia funguo za faragha. Kuna salio la hiari la kuhifadhi fedha, kwa hivyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya kawaida, au 1% kwa malipo ya sarafu nyingi, kiwango kisichobadilika au “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kukubali sarafu za kidijitali; unahitaji tu kwa kutoa fedha za kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni mfumo wa malipo ya sarafu za kidijitali ambao umeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesitishwa kwa sasa; tazama ilani yenye tarehe hapo juu.*

> **Malipo yamesitishwa — yalikaguliwa tarehe 12 Novemba 2026.** Plisio[ukurasa wa mwanzo](https://plisio.net/) unasema kuwa malipo yanayoingia na kutoka yamesitishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake mahususi wa Zcash kwa sasa unarejesha 404; hilo halithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi wa fedha na usaidizi wa anwani hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Ichukulie kuwa huduma inayohifadhi fedha. Matangazo ya Plisio yanadai kuwa haihifadhi fedha, lakini kurasa zake za usaidizi zinaeleza salio linaloshikiliwa kwenye mfumo, hifadhi baridi na mchakato wa kutoa fedha. Dai la kutohifadhi fedha halikuweza kuthibitishwa.

Plisio haisemi kamwe ni aina zipi za anwani za Zcash inazotumia, kwa hivyo chukulia kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni bure, mfumo wa malipo na API hugharimu 0.5%, na White Label ni 1.5%. White Label ni huduma yao inayosimamiwa iliyobadilishwa chapa, si huduma unayojipangia kwenye seva yako.

Huhitaji KYC kupokea malipo, na hakuna orodha iliyochapishwa ya nchi zilizowekewa vikwazo.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni mfumo wa malipo ya sarafu za kidijitali unaotumia Zcash payments.*

Binance hukataa ZEC yanayotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Huduma hii huhifadhi fedha kikamilifu. Malipo huhamishwa off-chain kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kutoka pochi moja kwenda nyingine ni bure, malipo kwa wafanyabiashara hugharimu 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji wa huduma mahali ulipo kabla ya kuitegemea. Binance Pay haitolewi katika baadhi ya nchi na sekta, ZEC imeondolewa kwa watumiaji nchini Ufaransa, Hispania, Italia na Poland tangu 2023, na huduma katika EEA imevurugika chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haikubali tena ZEC

Huduma hizi mbili ziliorodheshwa hapa awali. Orodha hai ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwenye zote mbili.

**CoinPayments** haijaorodhesha ZEC kwenye orodha yake ya sarafu ya v2, orodha yake ya zamani wala API yake ya sarafu hai, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hivyo sababu na tarehe hazijulikani.

Mtoa huduma yeyote akianza tena kutumia Zcash, iongeze tena ikiwa na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu za faragha hubadilika, kwa hivyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma mwenyewe. Orodha za watu wengine zilikuwa zimepitwa na wakati kwa vichakataji vyote viwili vilivyoondolewa hapo juu.
2. Kagua ni aina zipi za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma husika.
