<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Masu sarrafa biyan kuɗi

Hanyoyi takwas na karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An duba kowanne da shafin mai bayarwa da API ɗinsa a ranar **29 Yuli 2026**. Tallafi ga kuɗaɗen sirrin kudi (privacy) yana canzawa sau da yawa, don haka tabbatar a shafin mai bayarwa kafin ka haɗa shi.

## Wanne za a zaɓa

Don samun sirrin kudi da iko mafi yawa, yi amfani da **BTCPay Server**, **CipherPay** mai gudanar da kansa, ko **Zcash Payment Service** idan za ka iya ƙara ɗan code a rukunin yanar gizonka. Duk ukun mai kariya ta sirri (shielded) ne, buɗaɗɗen tushe, kuma ba sa riƙe kuɗi a madadinka.

Don karɓar biyan kuɗi (payment) a shago maimakon a kan layi, yi amfani da **Flexa**.

Don ƙofar biyan kuɗi da aka ɗauki nauyin ta inda biyan kuɗi na bayyane ga jama'a (transparent) ya dace, yi amfani da **NOWPayments**. **Plisio** ya dakatar da biyan kuɗi (duba sanarwar da ke da kwanan wata a cikin bayaninsa da ke ƙasa), don haka kar ka zaɓe shi a yanzu.

Wata magana da ta cancanci maimaitawa: mai sarrafa biyan kuɗi na bayyane ga jama'a kawai yana wallafa kowane adadin biyan kuɗi da adireshin karbar kudi (address) a kan sarkar tubalan (blockchain). Kuma da kowane mai sarrafa biyan kuɗi mara ajiyar da kamfani dake kula da ita (non-custodial) da aka ɗauki nauyin sa, kana mika viewing key ɗinka, don haka kamfanin na iya ganin biyan kuɗinka ko da yake ba zai iya kashe su ba. Gudanarwa da kanka ita ce hanya kaɗai ta guje wa hakan.

**Gargadin sabis na ZGo, 29 Yuli 2026.** Backend ɗin ZGo a api.zgo.cash ya mayar da HTTP 503 a kan kowace hanya yayin da ake duba wannan shafi. Ba a yi watsi da aikin ba kuma mai kula da shi ya kasance mai aiki a cikin al'umma a wannan watan, amma tabbatar sabis ɗin yana aiki kafin ka dogara da shi.

## Kwatanta zaɓuɓɓukan

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Yadda za a karanta katunan

- **Ajiya** ita ce ko mai sarrafa biyan kuɗi yana riƙe da ZEC ɗinka. Mara ajiyar da kamfani dake kula da ita yana nufin yana zuwa wallet ɗin da kake sarrafawa.
- **ZEC mai kariya ta sirri** ita ce ko za a iya biyan ka cikin pool mai kariya ta sirri. Bayyane ga jama'a kawai yana nufin adadin da adireshoshin karbar kudi a bayyane suke a kan sarkar tubalan.
- **Gudanar da kanka** ita ce ko za ka iya gudanar da software ɗin da kanka, ba tare da wani kamfani a tsakiya ba.
- **Kudin sarrafa mu'amalar (fee) na ɗan kasuwa** ba ya haɗa da kudin sarrafa mu'amalar cibiyar sadarwar Zcash, wanda wani yake biya a kowane yanayi.

Inda mai bayarwa bai wallafa wani abu ba, bayanin yana cewa "ba a bayyana ba" ko "ba a rubuta ba" maimakon yin hasashe. Wannan ba daidai yake da "a'a" ba.

## [CipherPay](https://www.cipherpay.app)

*Karɓi Zcash cikin mintuna, Mara ajiyar da kamfani dake kula da ita, Babu bayanan mai siya, Babu mai shiga tsakani.*

Kana ba CipherPay key na kallo-kawai, don haka biyan kuɗi na zuwa kai tsaye cikin wallet ɗinka kuma ba ya taɓa riƙe kuɗi. Yana amfani da sabon adireshin karbar kudi ga kowace takardar kuɗi.

Orchard kawai. Babu Sapling ko tallafin bayyane ga jama'a, ko da yake README na ajiyar bayanai ya ambaci Sapling.

Yana kashe 1% a kowace biyan kuɗi, kuma babu komai idan ka gudanar da shi da kanka. Dukan abin buɗaɗɗen tushe ne, a matsayin binary na Rust tare da SQLite ko a matsayin hoton Docker. Babu KYC, kuma masu siya ba sa buƙatar asusu.

Haɗin kai ya ƙunshi Shopify, WooCommerce, REST API, wurin biyan kuɗi da aka ɗauki nauyin sa, hanyoyin haɗin biyan kuɗi, da QR na fuska da fuska.

Abubuwa biyu da za a auna. An ƙaddamar da shi a watan Fabrairu 2026 kuma ba shi da binciken tsaro da aka wallafa. Kuma a matakin da aka ɗauki nauyin sa, mai aiki yana riƙe da viewing key ɗinka, don haka yana iya ganin biyan kuɗinka. Gudanarwa da kanka yana kawar da hakan. Biyan kuɗi mai kariya ta sirri kuma na ƙarshe ne, don haka maido da kuɗi yana buƙatar mai siya ya ba ka adireshin karbar kudi.

**An tabbatar na ƙarshe:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server mai sarrafa biyan kuɗin kuɗaɗe ne mai buɗaɗɗen tushe, mai gudanar da kansa.*

Zaɓi mafi ƙarfi kan ajiya. Backend ɗin wallet ɗinsa na kallo-kawai ne kuma ba ya riƙe seed ko maɓallin sirri, don haka ko da uwar garke da aka lalata ba zai iya kashe kuɗinka ba.

Mai kariya ta sirri kawai, ya haɗa da Sapling, Orchard da Adireshoshin Haɗaɗɗiya (Unified Addresses). Babu madadin bayyane ga jama'a, don haka kar ka yi shiri a kansa.

Don shigar da shi kana buƙatar fork ɗin btcpay-zcash Docker akan reshen feat/zec, da kuma viewing key da aka fitar daga wallet kamar Zkool ko Zingo. A bisa tsoho yana magana da lightwalletd na nesa, ko za ka iya gudanar da Zebra da lightwalletd da kanka.

Iyaka ɗaya da za a sani: plugin ɗin yana amfani da wallet ɗin Zcash guda ɗaya ga kowane shago a kan instance, don haka kar ka gudanar da shi a kan uwar garke da ake rabawa. Ana aiki kan wallet na kowane shago.

Babu kudin sarrafa mu'amalar kan software ɗin kansa. Kana biyan kudin sarrafa mu'amalar cibiyar sadarwar Zcash da duk abin da ɗaukar nauyinka ya kashe.

**An tabbatar na ƙarshe:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Mai sarrafa biyan kuɗi na Zcash payment kyauta, mai gudanar da kansa ga ƴan kasuwa na kan layi, ana gudanar da shi a matsayin container na Docker ko a haɗa shi a matsayin crate na Rust.*

Mai sarrafa biyan kuɗi kyauta, mai buɗaɗɗen tushe (MIT) wanda Andrew Arnott ya gina, wanda ya riga ya yi amfani da shi don biyan kuɗi na gaske a cikin app ɗinsa.

Ba ya taɓa riƙe komai sai incoming viewing key (UIVK). Yana iya ganin biyan kuɗi suna zuwa amma ba zai iya kashe su ba, don haka ko da uwar garke da aka lalata ba zai iya motsa kuɗinka ba. Maɓallin yana kan uwar garkenka, don haka babu wani kamfani da ke ganin biyan kuɗinka.

Kowane wurin biyan kuɗi yana samun sabon adireshin karbar kudi na haɗaɗɗiya tare da masu karɓa na Sapling da Orchard kuma babu na bayyane ga jama'a. Biyan kuɗi na zuwa kai tsaye cikin wallet ɗinka.

Babu kudin sarrafa mu'amalar, babu asusu kuma babu ma'aunin amfani. Kana biyan kudin sarrafa mu'amalar cibiyar sadarwar Zcash da ɗaukar nauyinka.

Gudanar da kansa kawai ne: container na Docker guda ɗaya, ko crate na Rust a cikin app ɗin da kake riga kana gudanarwa. Yana karanta chain ɗin daga uwar garken lightwalletd da ka zaɓa, don haka ba ka buƙatar full node.

Saittare shi yana buƙatar code, ba plugin ba. Rukunin yanar gizonka na neman adireshin karbar kudi da lambar QR daga sabis ɗin a wurin biyan kuɗi, kuma sabis ɗin na gaya wa rukunin yanar gizonka lokacin da kuɗin ya iso ta webhooks da aka sa hannu. Akwai abokin ciniki na npm don backends na JavaScript da TypeScript, da [shagon demo](https://github.com/nerdcash/zcash-payment-demo-store) mai buɗaɗɗen tushe da za a kwafa daga gare shi. Babu plugin na Shopify ko WooCommerce, don haka kana buƙatar ikon sarrafa code ɗin rukunin yanar gizonka, ko mai habbaka manhaja (developer) wanda yake da shi.

Abubuwan da za a auna. Sabo ne: an fara ajiyar bayanai a watan Yuni 2026, abokin ciniki na npm yana a sigar 0.1, babu fitowa da aka yi wa alama har yanzu, kuma babu binciken tsaro da aka wallafa. API ɗinsa ba shi da shiga na kansa, don haka ajiye shi a kan cibiyar sadarwa ta sirri kuma kar ka taɓa buɗe shi ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, maido da kuɗi yana buƙatar mai siya ya ba ka adireshin karbar kudi.

**An tabbatar na ƙarshe:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo dandali ne na biyan kuɗi na lantarki wanda ke tafiya kai tsaye daga abokin cinikinka zuwa gare ka, ba tare da wata ƙungiya ta uku ba.*

Akwatin kuɗi da kake gudanarwa a browser, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya ta zama wurin biyan kuɗi. Akwai kuma plugin na WooCommerce da REST API. Vergara Technologies ne ya gina shi kuma an sami tallafin kudi (grant) daga Zcash Community Grants, gami da ƙaura daga zcashd zuwa Zebra.

Kuɗi na tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinka, ba tare da kowa a tsakiya ba.

Mai kariya ta sirri, yana haɗa da Sapling da Orchard ta hanyar Adireshoshin Haɗaɗɗiya, kuma yana bin ZIP 321. Babu wata tushe ta yanzu da ke cewa yana sarrafa adireshoshin karbar kudi na bayyane ga jama'a, don haka wannan shafi ba ya ƙara da'awar cewa yana yin haka.

Ba za ka iya gudanar da shi da kanka da gaske ba. ZGo yana gudanar da kayan aikin Zcash a madadinka kuma ba ya wallafa jagorar turawa. Tushen a bayyane yake a uwar garken Git na mai kula da shi, ko da yake kwafin GitLab da mutane suka saba samu madubi ne na 2022 da ya tsufa.

Ba shi da kyauta kuma. ZGo yana sayar da zaman da aka riga an biya kuma yana buƙatar zaman Pro don WooCommerce, amma shafin farashi ba a iya isa gare shi a yanzu, don haka ba a ambaci adadi a nan ba.

**An tabbatar na ƙarshe:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa cibiyar sadarwar biyan kuɗi ce da ke barin abokan ciniki su kashe kadarorin dijital, gami da Zcash, a wuraren kasuwanci daga wallet mai kula da kansa.*

Flexa ba ƙofar biyan kuɗi ba ce, don haka ba swap ba ce ga sauran waɗanda ke nan. Abokin ciniki yana buɗe wallet mai goyon bayan Flexa kamar Zodl, ya nuna lambar lokaci ɗaya, kuma shagon ya naɗa ta. Babu takardar kuɗi na ZEC kuma babu plugin na kasuwancin lantarki.

Abokin ciniki yana riƙe da tsabar kuɗinsa har zuwa lokacin da ya biya. Kai a matsayin ɗan kasuwa ba za ka taɓa karɓar ZEC ba. Flexa yana biyan ka a cikin kuɗin da ka zaɓa, don haka ɓangaren crypto su ne ke kula da shi.

Sanarwar Flexa da kanta ta bayyana haɗin Zcash a matsayin biya da ZEC mai kariya ta sirri. Ba a wallafa ko'ina irin nau'in adireshin karbar kudi da Flexa yake karɓa ba.

Kudin sarrafa mu'amalar shine 1% a kowace biyan kuɗi, tare da juyawa da ajiya a haɗe ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka kuma, tun watan Yuli 2026, a cikin ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko ZEC musamman za a iya kashe shi a Turai ba.

**An tabbatar na ƙarshe:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ƙofar biyan kuɗin crypto ce da ke ba ƴan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.*

Babu tallafin mai kariya ta sirri. Takardunsu na gaya maka ka saita adireshin karbar kudi na bayyane ga jama'a don Zcash, kuma ZEC ita ce kaɗai tsabar kuɗin da suka keɓe haka. Kowane biyan kuɗi da ka karɓa a bayyane yake a kan sarkar tubalan.

Mara ajiyar da kamfani dake kula da ita a bisa tsoho. FAQ ɗinsu ya ce ba sa adana kuɗi kuma ba sa taɓa riƙe maɓallan sirri. Akwai ajiyar kuɗi na zaɓi, don haka duba saitunan asusunka idan kana buƙatar tabbata.

Kudin sarrafa mu'amalar sun kai 0.5% don biyan kuɗi kai tsaye, ko 1% don kuɗaɗe da yawa, kuɗin da aka kayyade, ko biyan kuɗi na "kuɗin da mai amfani ya biya", tare da kudin sarrafa mu'amalar cibiyar sadarwa a kai.

Ana samun shi a duniya baki ɗaya sai inda doka ta hana. Ba ka buƙatar KYC don fara karɓar crypto, sai kawai don ciro fiat.

**An tabbatar na ƙarshe:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ƙofar biyan kuɗin kuɗaɗe ce da ta lissafa tallafin Zcash. An dakatar da sarrafa biyan kuɗi a yanzu; duba sanarwar da ke da kwanan wata a sama.*

> **An dakatar da biyan kuɗi — an duba 12 Nuwamba 2026.** Plisio [shafin farko](https://plisio.net/) ya ce an dakatar da biyan kuɗi masu shigowa da masu fita na ɗan lokaci yayin da ake aikin maidowa. Tuntuɓi mai bayarwa kafin aika kuɗi. Shafinsa na musamman na Zcash a yanzu yana mayar da 404; wannan ba ya tabbatar da cewa an cire ZEC daga lissafin. Bayanan kudin sarrafa mu'amalar, ajiya da tallafin adireshin karbar kudi da ke ƙasa an sake duba su na ƙarshe a ranar 29 Yuli 2026 kuma ba a sake tabbatar da su ba.

Ka ɗauke shi a matsayin ajiyar da kamfani dake kula da ita. Tallan Plisio yana kiransa mara ajiyar da kamfani dake kula da ita, amma shafukan taimakonsa da kansu sun bayyana ma'auni da ake riƙe a dandalin, ajiyar sanyi da tsarin ciro kuɗi. Ba a iya tabbatar da da'awar mara ajiyar ba.

Plisio ba ya taɓa cewa waɗanne nau'ikan adireshin karbar kudi na Zcash yake amfani da su, don haka ka ɗauka bayyane ga jama'a ne har sai wani ya tabbatar da akasin haka.

Wallet ɗin kyauta ne, ƙofar da API suna kashe 0.5%, kuma White Label 1.5% ne. White Label sake suna ne na sabis ɗinsu da aka ɗauki nauyin sa, ba gudanarwa da kanka ba.

Ba ka buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka hana ba.

**An tabbatar na ƙarshe:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay dandali ne na biyan kuɗin kuɗaɗe da ke tallafa wa Zcash payments.*

Binance yana ƙi ZEC da aka aika daga adireshoshin karbar kudi masu kariya ta sirri. Wannan ƙin shi ne dalilin da aka ƙirƙiri adireshoshin TEX.

Cikakke ajiyar da kamfani dake kula da ita ne. Biyan kuɗi na tafiya a wajen blockchain tsakanin wallet ɗin Binance Pay, kuma kana buƙatar tabbatar da asusun Binance.

Canja wuri daga wallet zuwa wallet kyauta ne, biyan kuɗin ɗan kasuwa yana kashe 0.8% wanda aka iyakance a 5 USD, kuma ƴan kasuwan Mini Program suna biyan 1%.

Duba samuwa a inda kake kafin ka dogara da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu, an cire ZEC daga lissafi ga masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma an rushe sabis a EEA ƙarƙashin MiCA.

**An tabbatar na ƙarshe:** 2026-07-29

## Ba a ƙara karɓar ZEC ba

Duk waɗannan biyun an lissafa su a nan a baya. An duba jerin kuɗaɗen kai tsaye na kowane mai bayarwa a ranar 29 Yuli 2026 kuma Zcash ya ɓace daga dukansu.

**CoinPayments** ba ya lissafa ZEC a jerin tsabar kuɗinsa na v2, jerin nasa na tsoho, ko API ɗin kuɗaɗensa kai tsaye, kuma labarinsa na Zcash a yanzu yana kaiwa zuwa shafin farko.

**CoinGate** ba ya lissafa ZEC a shafin kuɗaɗensa da ake tallafa wa ko a API ɗinsa na jama'a. Ba a sanar da cirewa daga lissafi ba, don haka dalili da kwanan wata ba a san su ba.

Idan ɗayansu ya dawo da Zcash, sake ƙara shi da sabuwar ranar tabbatarwa.

## Kiyaye wannan shafi daidai

Tallafin kuɗaɗen sirrin kudi yana canzawa, don haka wannan shafi bai fi bincikensa na ƙarshe inganci ba. Lokacin da kake sake duba shi:

1. Duba jerin kuɗaɗen mai bayarwa da kansa ko API. Jerin na ɓangare na uku sun tsufa ga dukan masu sarrafa biyan kuɗi biyun da aka cire a sama.
2. Duba waɗanne nau'ikan adireshin karbar kudi na Zcash ake tallafa wa. "Yana tallafa wa Zcash" yawanci yana nufin adireshoshin karbar kudi na bayyane ga jama'a kawai.
3. Sabunta ranar tabbatarwa a cikin tebur da a cikin sashen wannan mai bayarwa.
