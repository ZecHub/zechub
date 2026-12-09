<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Vichakataji vya Zcash Payment

Njia 8 za kupokea ZEC kama mfanyabiashara, zikilinganishwa moja kwa moja. Kila moja ilikaguliwa kwa kutumia tovuti na API ya mtoa huduma husika tarehe **29 Julai 2026**. Usaidizi wa sarafu zinazolinda faragha hubadilika mara kwa mara, kwa hivyo thibitisha kwenye tovuti ya mtoa huduma kabla ya kuunganisha huduma hiyo.

## Uchague ipi?

Kwa faragha na udhibiti wa hali ya juu zaidi, tumia **BTCPay Server**, **CipherPay** unayojihostia, au **Zcash Payment Service** ikiwa unaweza kuongeza msimbo kidogo kwenye tovuti yako. Huduma zote 3 ni za faragha, chanzo huria, na hazihifadhi fedha kwa niaba yako.

Kwa kupokea malipo dukani badala ya mtandaoni, tumia **Flexa**.

Kwa lango la malipo linalopangishwa na mtoa huduma, ambako malipo ya uwazi yanakubalika, tumia **NOWPayments**. **Plisio** imesimamisha malipo (tazama tangazo lenye tarehe katika maelezo yake hapa chini), kwa hivyo usiichague kwa sasa.

Tahadhari moja ya kurudiwa: kichakataji kinachotumia uwazi pekee huchapisha kila kiasi cha malipo na anwani kwenye blockchain. Na ukitumia kichakataji chochote kisichohifadhi fedha kinachopangishwa na mtoa huduma, unakabidhi ufunguo wako wa kutazama, hivyo kampuni inaweza kuona malipo yako hata ingawa haiwezi kuyatumia. Kujihostia mwenyewe ndiyo njia pekee ya kuepuka hilo.

**Tahadhari kuhusu huduma ya ZGo, 29 Julai 2026.** Mfumo wa nyuma wa ZGo kwenye api.zgo.cash ulirejesha HTTP 503 kwa kila endpoint wakati ukurasa huu ulikuwa ukikaguliwa. Mradi haujaachwa na msimamizi wake alikuwa akishiriki katika jumuiya mwezi huu, lakini thibitisha kuwa huduma inafanya kazi kabla ya kuitegemea.

## Linganisha chaguo

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Jinsi ya kusoma kadi

- **Uhifadhi** unaonyesha kama kichakataji kinahifadhi ZEC yako. Kisichohifadhi fedha humaanisha kuwa zinaingia kwenye pochi unayoidhibiti.
- **ZEC ya faragha** huonyesha kama unaweza kulipwa kwenye bwawa la faragha. Uwazi pekee humaanisha kuwa kiasi na anwani vinaonekana hadharani kwenye blockchain.
- **Kujihostia** huonyesha kama unaweza kuendesha programu mwenyewe, bila kampuni kuwa katikati.
- **Ada ya mfanyabiashara** haijumuishi Zcash ada za mtandao, ambazo hulipwa na mtu fulani katika hali zote.

Mtoa huduma asipochapisha taarifa fulani, maelezo yanasema “haijatajwa” au “haijaandikwa” badala ya kubashiri. Hiyo si sawa na kusema “hapana”.

## [CipherPay](https://www.cipherpay.app)

*Pokea Zcash kwa dakika chache, Bila kuhifadhi fedha, Bila data ya mnunuzi, Bila mtu wa kati.*

Unaipa CipherPay ufunguo wa kutazama pekee, kwa hivyo malipo huenda moja kwa moja kwenye pochi yako na huduma hii haihifadhi fedha kamwe. Inatumia anwani mpya kwa kila ankara.

Orchard pekee. Hakuna Sapling wala usaidizi wa uwazi, ingawa faili ya README ya hazina inataja Sapling.

Gharama ni 1% kwa kila malipo, na hakuna gharama kabisa ukiendesha huduma hii mwenyewe. Huduma nzima ina msimbo huria, ikiwa ni faili ya Rust inayoweza kutekelezwa pamoja na SQLite au kama taswira ya Docker. Hakuna KYC, na wanunuzi hawahitaji akaunti.

Miunganisho inajumuisha Shopify, WooCommerce, REST API, ukurasa wa malipo unaopangishwa, viungo vya malipo na QR ya malipo ya ana kwa ana.

Kuna mambo 2 ya kuzingatia. Ilizinduliwa Februari 2026 na haijachapisha ukaguzi wowote wa usalama. Na kwenye kiwango kinachopangishwa, mwendeshaji anahifadhi ufunguo wako wa kutazama, kwa hivyo anaweza kuona malipo yako. Kujihostia huondoa tatizo hilo. Malipo ya faragha pia hayawezi kubatilishwa, kwa hivyo ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server ni kichakataji cha malipo ya sarafu za kidijitali chenye msimbo huria na kinachojihostiwa.*

Hili ndilo chaguo bora zaidi kwa udhibiti wa fedha. Mfumo wa pochi wa nyuma ni wa kutazama pekee na hauhifadhi seed wala ufunguo wa siri, kwa hivyo hata seva ikivamiwa, haiwezi kutumia fedha zako.

Malipo ya faragha pekee, yanayojumuisha Sapling, Orchard na Unified Addresses. Hakuna chaguo mbadala la uwazi, kwa hivyo usipange kutegemea hilo.

Ili kukisakinisha, unahitaji fork ya btcpay-zcash Docker kwenye tawi la feat/zec, pamoja na ufunguo wa kutazama uliotolewa kutoka kwenye pochi kama vile Zkool au Zingo. Kwa chaguomsingi, huwasiliana na lightwalletd ya mbali, au unaweza kuendesha Zebra na lightwalletd mwenyewe.

Kuna kizuizi kimoja cha kufahamu: programu-jalizi hutumia pochi moja ya Zcash kwa kila duka kwenye mfano mmoja, kwa hivyo usiiendeshe kwenye seva inayotumiwa na watu wengi. Pochi za kila duka zinafanyiwa kazi.

Programu yenyewe haina ada. Unalipa Zcash ada za mtandao na gharama zozote za upangishaji.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Kichakataji cha Zcash payment cha bure, kinachojihostiwa kwa wafanyabiashara wa mtandaoni, kinachoendeshwa kama kontena la Docker au kupachikwa kama crate ya Rust.*

Kichakataji cha bure chenye msimbo huria (MIT) kilichoundwa na Andrew Arnott, ambaye tayari anakitumia kupokea malipo halisi kwenye programu yake mwenyewe.

Kinahifadhi ufunguo wa kutazama unaoingia pekee (UIVK). Kinaweza kuona malipo yanapoingia lakini hakiwezi kuyatumia, kwa hivyo hata seva ikivamiwa, haiwezi kuhamisha fedha zako. Ufunguo hubaki kwenye seva yako mwenyewe, kwa hivyo hakuna kampuni inayoweza kuona malipo yako pia.

Kila malipo hupata anwani mpya ya pamoja yenye vipokezi vya Sapling na Orchard na bila kipokezi cha uwazi. Malipo huenda moja kwa moja kwenye pochi yako.

Hakuna ada, akaunti wala kipimo cha matumizi. Unalipa Zcash ada za mtandao na gharama za upangishaji wako.

Huduma hii inajihostia tu: kontena moja la Docker, au crate ya Rust ndani ya programu ambayo tayari unaendesha. Husoma mnyororo kutoka kwenye seva ya lightwalletd utakayochagua, kwa hivyo huhitaji full node.

Kuisanidi kunahitaji msimbo, si programu-jalizi. Tovuti yako huomba anwani ya malipo na msimbo wa QR kutoka kwenye huduma wakati wa kulipa, na huduma huiarifu tovuti yako pesa zinapoingia kupitia webhook zilizotiwa sahihi. Kuna kiteja cha npm kwa mifumo ya nyuma ya JavaScript na TypeScript, pamoja na [duka la majaribio](https://github.com/nerdcash/zcash-payment-demo-store) lenye msimbo huria la kunakili. Hakuna programu-jalizi ya Shopify wala ya WooCommerce, kwa hivyo unahitaji kudhibiti msimbo wa tovuti yako, au kuwa na msanidi programu anayeudhibiti.

Mambo ya kuzingatia. Ni mpya: hazina ilianzishwa Juni 2026, kiteja cha npm kiko kwenye toleo la 0.1, bado hakuna matoleo yaliyowekwa lebo, na hakuna ukaguzi wa usalama uliochapishwa. API yake haina mfumo wake wa kuingia, kwa hivyo ihifadhi kwenye mtandao binafsi na usiiweke wazi kwenye intaneti kamwe. Na kama ilivyo kwa malipo yoyote ya faragha, ili kurejesha fedha mnunuzi anahitaji kukupa anwani.

**Ilithibitishwa mara ya mwisho:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo ni mfumo wa malipo ya kielektroniki unaowezesha malipo yaende moja kwa moja kutoka kwa mteja kwako, bila wahusika wengine kuhusika.*

Ni mfumo wa kupokea malipo unaoendeshwa kwenye kivinjari, hivyo kompyuta mpakato, kompyuta kibao au simu huwa sehemu ya kulipia. Pia kuna programu-jalizi ya WooCommerce na REST API. Iliundwa na Vergara Technologies na kufadhiliwa na Zcash Community Grants, ikiwemo uhamishaji kutoka zcashd kwenda Zebra.

Fedha huenda moja kwa moja kutoka kwa mteja hadi kwenye pochi yako, bila mtu yeyote katikati.

Ni ya faragha, na inajumuisha Sapling na Orchard kupitia Unified Addresses, na inafuata ZIP 321. Hakuna chanzo cha sasa kinachosema kuwa inashughulikia anwani za uwazi, kwa hivyo ukurasa huu haudai tena kuwa inafanya hivyo.

Huwezi kujihostia mwenyewe kihalisi. ZGo huendesha miundombinu ya Zcash kwa niaba yako na haijachapisha mwongozo wa uwekaji. Msimbo wake uko hadharani kwenye seva ya Git ya msimamizi, ingawa nakala ya GitLab ambayo watu wengi hupata ni nakala ya zamani ya mwaka 2022.

Pia si bure. ZGo huuza vipindi vya matumizi vinavyolipiwa mapema na inahitaji kipindi cha Pro kwa ajili ya WooCommerce, lakini ukurasa wa bei haupatikani kwa sasa, kwa hivyo hakuna bei iliyotajwa hapa.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa ni mtandao wa malipo unaowezesha wateja kutumia mali za kidijitali, ikiwemo Zcash, katika maduka ya rejareja kupitia pochi inayodhibitiwa na mtumiaji.*

Flexa si lango la malipo, kwa hivyo si mbadala wa huduma nyingine zilizo hapa. Mteja hufungua pochi inayotumia Flexa kama vile Zodl, huonyesha msimbo wa mara moja, kisha duka huuchanganua. Hakuna ankara ya ZEC wala programu-jalizi ya biashara ya mtandaoni.

Mteja hubaki na sarafu zake mwenyewe hadi wakati wa kulipa. Wewe kama mfanyabiashara hupokei kamwe ZEC. Flexa hukulipa kwa sarafu utakayochagua, kwa hivyo wao hushughulikia upande wa sarafu za kidijitali.

Tangazo la Flexa lenyewe linaeleza kuwa muunganisho wa Zcash huwezesha kulipa kwa ZEC za faragha. Haijachapishwa popote ni aina gani ya anwani inayopokea malipo ya Flexa.

Ada ni 1% kwa kila malipo, ikijumuisha ubadilishaji na uhifadhi bila gharama ya ziada.

Inapatikana Marekani na, tangu Julai 2026, katika nchi na maeneo 37 ya SEPA. Haijatajwa kama ZEC hasa inaweza kutumika Ulaya.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ni lango la malipo ya sarafu za kidijitali linalowawezesha wafanyabiashara kupokea Zcash payments na michango kwa urahisi.*

Hakuna usaidizi wa malipo ya faragha. Nyaraka zao zinakuagiza kuweka anwani ya uwazi kwa ajili ya Zcash, na ZEC ndilo sarafu pekee wanaloitaja mahususi kwa namna hiyo. Kila malipo unayopokea yanaonekana hadharani kwenye blockchain.

Kwa chaguomsingi, huduma haihifadhi fedha kwa niaba yako. Maswali yao ya mara kwa mara yanasema kuwa hawahifadhi fedha wala kushikilia funguo za faragha. Kuna salio la hiari linalohifadhiwa na huduma, kwa hivyo kagua mipangilio ya akaunti yako ikiwa unahitaji kuhakikisha.

Ada ni 0.5% kwa malipo ya moja kwa moja, au 1% kwa malipo ya sarafu nyingi, ya kiwango kisichobadilika, au “ada inayolipwa na mtumiaji”, pamoja na ada za mtandao.

Inapatikana duniani kote isipokuwa pale ambapo sheria inakataza. Huhitaji KYC ili kuanza kupokea sarafu za kidijitali; unahitaji KYC tu kutoa fedha za sarafu ya kawaida.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ni lango la malipo ya sarafu za kidijitali ambalo limeorodhesha usaidizi wa Zcash. Uchakataji wa malipo umesimamishwa kwa sasa; tazama tangazo lenye tarehe hapo juu.*

> **Malipo yamesimamishwa — yalikaguliwa tarehe 12 Novemba 2026.** Plisio [ukurasa wa mwanzo](https://plisio.net/) unasema kuwa malipo yanayoingia na yanayotoka yamesimamishwa kwa muda wakati kazi ya kurejesha huduma ikiendelea. Wasiliana na mtoa huduma kabla ya kutuma fedha. Ukurasa wake mahususi wa Zcash kwa sasa unarudisha 404; hilo halithibitishi kuwa ZEC imeondolewa kwenye orodha. Maelezo ya ada, uhifadhi na anwani yaliyo hapa chini yalikaguliwa mara ya mwisho tarehe 29 Julai 2026 na hayajathibitishwa tena.

Chukulia kuwa huduma hii huhifadhi fedha kwa niaba yako. Matangazo ya Plisio yanadai kuwa haihifadhi fedha, lakini kurasa zake za usaidizi zinaeleza salio linalohifadhiwa kwenye jukwaa, hifadhi baridi na mchakato wa kutoa fedha. Dai la kutohifadhi fedha halikuweza kuthibitishwa.

Plisio haisemi kamwe ni aina gani za anwani za Zcash inazotumia, kwa hivyo chukulia kuwa ni za uwazi hadi mtu athibitishe vinginevyo.

Pochi ni ya bure, lango na API hugharimu 0.5%, na huduma ya White Label hugharimu 1.5%. White Label ni huduma yao inayopangishwa na kupewa chapa nyingine, si kujihostia mwenyewe.

Huhitaji KYC ili kupokea malipo, na hakuna orodha iliyochapishwa ya nchi zilizowekewa vikwazo.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay ni jukwaa la malipo ya sarafu za kidijitali linalotumia Zcash payments.*

Binance hukataa ZEC zinazotumwa kutoka kwenye anwani za faragha. Kukataliwa huko ndiko kulikosababisha kuundwa kwa anwani za TEX.

Huduma hii huhifadhi fedha kikamilifu. Malipo huhamishwa nje ya mnyororo kati ya pochi za Binance Pay, na unahitaji akaunti ya Binance iliyothibitishwa.

Uhamisho kati ya pochi ni bure, malipo ya mfanyabiashara hugharimu 0.8% hadi kiwango cha juu cha 5 USD, na wafanyabiashara wa Mini Program hulipa 1%.

Kagua upatikanaji wa huduma mahali ulipo kabla ya kuitegemea. Binance Pay haitolewi katika baadhi ya nchi na sekta, ZEC imeondolewa kwa watumiaji nchini Ufaransa, Uhispania, Italia na Poland tangu 2023, na huduma katika EEA imevurugika chini ya MiCA.

**Ilithibitishwa mara ya mwisho:** 2026-07-29

## Haipokei tena ZEC

Huduma hizi mbili ziliorodheshwa hapa awali. Orodha hai ya sarafu ya kila mtoa huduma ilikaguliwa tarehe 29 Julai 2026, na Zcash haipo tena kwenye orodha zote mbili.

**CoinPayments** haijaorodhesha ZEC katika orodha yake ya sarafu ya v2, orodha ya zamani, wala API yake ya sarafu zinazopatikana sasa, na makala yake ya Zcash sasa inaelekeza kwenye ukurasa wa mwanzo.

**CoinGate** haijaorodhesha ZEC kwenye ukurasa wake wa sarafu zinazotumika wala kwenye API yake ya umma. Hakuna tangazo la kuondolewa lililotolewa, kwa hivyo sababu na tarehe hazijulikani.

Ikiwa mojawapo itaanza tena kupokea Zcash, iongeze tena pamoja na tarehe mpya ya uthibitishaji.

## Kudumisha usahihi wa ukurasa huu

Usaidizi wa sarafu zinazolinda faragha hubadilika, kwa hivyo usahihi wa ukurasa huu hutegemea ukaguzi wake wa mwisho. Unapoukagua:

1. Kagua orodha ya sarafu au API ya mtoa huduma husika. Orodha za wahusika wengine zilikuwa zimepitwa na wakati kwa vichakataji vyote viwili vilivyoondolewa hapo juu.
2. Kagua ni aina gani za anwani za Zcash zinazotumika. “Inatumia Zcash” kwa kawaida humaanisha anwani za uwazi pekee.
3. Sasisha tarehe ya uthibitishaji kwenye jedwali na katika sehemu ya mtoa huduma huyo.
