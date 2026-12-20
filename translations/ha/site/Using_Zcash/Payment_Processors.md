<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Masu sarrafa biyan kuɗi

Hanyoyi 8 na karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An bincika kowannensu ta amfani da shafin mai samar da sabis ɗin da API ɗinsa a **29 Yuli 2026**. Tallafin kuɗaɗen sirri yana canzawa akai-akai, don haka ku tabbatar da bayanin a shafin mai samar da sabis ɗin kafin ku haɗa shi da tsarin ku.

## Wanne za ku zaɓa

Don samun mafi yawan sirri da iko, ku yi amfani da **BTCPay Server**, **CipherPay** da kuke sarrafawa da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba zuwa shafinku. Dukkansu masu kariya ta sirri ne, buɗaɗɗen tushe ne, kuma ba sa riƙe muku kuɗi.

Don karɓar biyan kuɗi a shago maimakon a intanet, ku yi amfani da **Flexa**.

Don wata hanyar karɓar biyan kuɗi ta intanet da ake karɓar biyan kuɗi na bayyane ga jama'a, ku yi amfani da **NOWPayments**. **Plisio** ta dakatar da karɓar biyan kuɗi (duba sanarwar mai kwanan wata a bayanin da ke ƙasa), don haka kada ku zaɓe ta a yanzu.

Ga wani muhimmin abin tunawa: duk wata manhajar karɓar biyan kuɗi da take goyon bayan bayyane ga jama'a kawai tana wallafa kowace adadin kuɗi da adireshi a sarkar tubalan. Kuma idan kuna amfani da kowace manhajar karɓar biyan kuɗi marar ajiyar kuɗi da kamfani ke kula da ita, kuna miƙa mata viewing key, don haka kamfanin zai iya ganin biyan kuɗinku duk da cewa ba zai iya kashe su ba. Gudanarwa da kanku ita ce hanya ɗaya tilo ta kauce wa hakan.

**Gargadin sabis na ZGo, 29 Yuli 2026.** Backend na ZGo a api.zgo.cash ya mayar da HTTP 503 a kowace hanyar sadarwa yayin da ake binciken wannan shafi. Ba a yi watsi da aikin ba kuma mai kula da shi ya kasance mai aiki a cikin al'umma a wannan wata, amma ku tabbatar sabis ɗin yana aiki kafin ku dogara da shi.

## Kwatanta zaɓuɓɓukan

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Yadda ake karanta katunan

- **Riƙe kuɗi** na nufin ko manhajar karɓar biyan kuɗin tana riƙe da ZEC ɗinku. Marar riƙe kuɗi na nufin ana aika su zuwa wallet da kuke sarrafawa.
- **ZEC mai kariya ta sirri** na nufin ko za a iya biya ku cikin rukunin ZEC masu kariya ta sirri. Bayyane ga jama'a kawai na nufin adadin kuɗi da adireshoshin suna bayyane ga jama'a a sarkar tubalan.
- **Gudanarwa da kanku** na nufin ko kuna iya sarrafa manhajar da kanku, ba tare da wani kamfani a tsakiya ba.
- **Kudin sarrafa mu'amalar ɗan kasuwa** ba ya haɗa da Zcash kuɗaɗen sarrafa mu'amalar hanyar sadarwa, waɗanda wani ke biya a kowane hali.

Idan mai samar da sabis bai wallafa wani bayani ba, bayanin zai ce …ba a bayyana ba… ko …ba a rubuce ba… maimakon a yi zato. Wannan ba ya nufin …babu….

## [CipherPay](https://www.cipherpay.app)

*Karɓi Zcash cikin mintuna, ba tare da mai riƙe kuɗi ba, babu bayanan mai saye, babu mai shiga tsakani.*

Kuna ba CipherPay maɓallin duba kawai, don haka biyan kuɗi yana tafiya kai tsaye zuwa wallet ɗinku kuma ba ya riƙe kuɗi. Yana amfani da sabon adireshi ga kowace takardar neman biyan kuɗi.

Orchard kaɗai. Babu tallafin Sapling ko na bayyane ga jama'a, duk da cewa README na ma'ajiyar lambar yana ambaton Sapling.

Kudin sa 1% ne ga kowane biyan kuɗi, kuma babu komai idan kun sarrafa shi da kanku. Dukkan manhajar buɗaɗɗen tushe ce, a matsayin fayil ɗin binary na Rust tare da SQLite ko kuma hoton Docker. Babu KYC, kuma masu saye ba sa buƙatar asusu.

Haɗin tsarin ya haɗa da Shopify, WooCommerce, REST API, shafin biyan kuɗi da aka shirya, hanyoyin biyan kuɗi da QR na biyan kuɗi da mutum yake yi a wurin.

Akwai abubuwa 2 da ya kamata ku yi la'akari da su. An ƙaddamar da shi a Fabrairu 2026 kuma ba a wallafa wani binciken tsaro ba. A matakin sabis ɗin da aka shirya, mai sarrafa sabis ɗin yana riƙe da viewing key ɗinku, don haka yana iya ganin biyan kuɗinku. Sarrafa shi da kanku yana kawar da hakan. Biyan kuɗi masu kariya ta sirri sukan zama na ƙarshe, don haka don mayar da kuɗi mai saye zai buƙaci ya ba ku adireshi.

**An tabbatar da ƙarshe:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server manhajar karɓar biyan kuɗin kuɗaɗen intanet ce mai buɗaɗɗen tushe da kuke sarrafawa da kanku.*

Ita ce zaɓi mafi ƙarfi wajen hana wani riƙe kuɗinku. Backend na wallet ɗinta yana iya kallo kawai kuma ba ya riƙe seed ko maɓallin sirri, don haka ko da an kutsa uwar garken, ba za a iya kashe kuɗinku ba.

Tana tallafa wa kariya ta sirri kawai, ciki har da Sapling, Orchard da Unified Addresses. Babu madadin bayyane ga jama'a, don haka kada ku tsara aiki bisa zaton akwai shi.

Don girka ta kuna buƙatar fork ɗin btcpay-zcash Docker a reshen feat/zec, da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. A yadda aka saba tana magana da lightwalletd na nesa, ko kuma kuna iya sarrafa Zebra da lightwalletd da kanku.

Akwai iyaka ɗaya da ya kamata ku sani: plugin ɗin yana amfani da wallet Zcash guda ɗaya ga kowane shago a kan wani instans, don haka kada ku sarrafa shi a kan uwar garken da wasu ke rabawa. Ana aiki kan wallet na kowane shago.

Babu kudin amfani da manhajar kanta. Kuna biyan Zcash kuɗaɗen sarrafa mu'amalar hanyar sadarwa da kuɗin masaukin yanar gizonku.

**An tabbatar da ƙarshe:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Manhajar karɓar biyan kuɗi ta Zcash payment kyauta ce, mai sarrafa kanta, ga ’yan kasuwar intanet. Ana iya sarrafa ta a matsayin akwati na Docker ko saka ta cikin manhaja a matsayin crate na Rust.*

Manhaja ce ta karɓar biyan kuɗi kyauta kuma buɗaɗɗiyar tushe (MIT), wadda Andrew Arnott ya gina, kuma tuni yake amfani da ita wajen karɓar biyan kuɗi na gaske a manhajarsa.

Abin da take riƙewa kawai shi ne maɓallin duba kuɗi masu shigowa (UIVK). Tana iya ganin biyan kuɗi sun iso amma ba za ta iya kashe su ba, don haka ko da an kutsa uwar garken, ba za a iya motsa kuɗinku ba. Maɓallin yana nan a kan uwar garkenku, don haka babu wani kamfani da zai ga biyan kuɗinku.

Kowane shafin biyan kuɗi yana samun sabon unified address mai masu karɓar Sapling da Orchard, amma ba shi da na bayyane ga jama'a. Biyan kuɗi yana tafiya kai tsaye zuwa wallet ɗinku.

Babu kudin amfani, babu asusu, kuma babu ma'aunin amfani. Kuna biyan Zcash kuɗaɗen sarrafa mu'amalar hanyar sadarwa da kuɗin masaukin yanar gizonku.

Dole ne ku sarrafa ta da kanku: akwati ɗaya na Docker, ko crate na Rust a cikin manhajar da kuke sarrafawa tuni. Tana karanta chain daga uwar garken lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita ta yana buƙatar rubuta lamba, ba plugin ba. Shafinku yana neman adireshin biyan kuɗi da QR daga sabis ɗin a lokacin biyan kuɗi, sannan sabis ɗin yana sanar da shafinku lokacin da kuɗin suka iso ta amfani da saƙonnin webhooks da aka sa hannu. Akwai npm client na backend ɗin JavaScript da TypeScript, da wani shagon gwaji mai buɗaɗɗen tushe na [demo store](https://github.com/nerdcash/zcash-payment-demo-store) wanda za ku iya kwafi. Babu plugin na Shopify ko WooCommerce, don haka kuna buƙatar ikon gyara lambar shafinku, ko kuma mai habbaka manhaja da yake da wannan ikon.

Abubuwan da ya kamata ku yi la'akari da su. Sabuwar manhaja ce: an fara ma'ajiyar lambar a Yuni 2026, npm client yana sigar 0.1, har yanzu babu sigogin da aka fitar, kuma ba a wallafa wani binciken tsaro ba. API ɗinta ba ta da nata hanyar shiga, don haka ku ajiye ta a cibiyar sadarwa mai zaman kanta kuma kada ku taɓa buɗe ta ga intanet. Kuma kamar kowace biyan kuɗi mai kariya ta sirri, don mayar da kuɗi mai saye zai buƙaci ya ba ku adireshi.

**An tabbatar da ƙarshe:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo dandali ne na biyan kuɗi ta lantarki wanda ke aika kuɗi kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wani ɓangare na uku ba.*

Na'urar karɓar kuɗi ce da kuke sarrafawa a cikin burauza, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya ta zama wurin biyan kuɗi. Akwai kuma plugin na WooCommerce da REST API. Vergara Technologies ne ya gina ta, kuma Zcash Community Grants ne ya ba da tallafin kuɗi, ciki har da sauyawa daga zcashd zuwa Zebra.

Kuɗi suna tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinku, ba tare da wani a tsakani ba.

Tana da kariya ta sirri, tana tallafa wa Sapling da Orchard ta hanyar Unified Addresses, kuma tana bin ZIP 321. Babu wani tushe na yanzu da ya ce tana sarrafa adireshoshin bayyane ga jama'a, don haka wannan shafi ba ya ƙara cewa tana yin hakan.

Ba za ku iya sarrafa ta da kanku da gaske ba. ZGo ne ke tafiyar da tsarin Zcash a madadinku kuma bai wallafa jagorar girkawa ba. Ana samun lambar a bainar jama'a a uwar garken Git ta mai kula da manhajar, ko da yake kwafin GitLab da mutane suka fi samu tsohon madubi ne na 2022.

Ba kyauta ba ce kuma. ZGo na sayar da zaman amfani da aka biya tun da farko, kuma ana buƙatar zaman Pro don WooCommerce, amma a yanzu ba a iya shiga shafin farashi, don haka ba a bayar da adadi a nan ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa cibiyar sadarwar biyan kuɗi ce da ke ba abokan ciniki damar kashe kadarorin dijital, ciki har da Zcash, a shagunan sayar da kayayyaki ta amfani da wallet na ajiyar da suke sarrafawa da kansu.*

Flexa ba hanyar karɓar biyan kuɗi ba ce, don haka ba ta maye gurbin sauran zaɓuɓɓukan nan ba. Abokin ciniki yana buɗe wallet mai tallafin Flexa kamar Zodl, ya nuna lambar amfani sau ɗaya, sannan shago ya duba ta. Babu takardar neman biyan kuɗin ZEC kuma babu plugin na kasuwancin intanet.

Abokin ciniki yana riƙe da kuɗinsa har zuwa lokacin biyan kuɗi. Ku a matsayin ɗan kasuwa ba ku taɓa karɓar ZEC ba. Flexa yana biyan ku a kuɗin da kuka zaɓa, don haka su ne ke kula da ɓangaren kuɗin intanet.

Sanarwar Flexa da kansa ta bayyana cewa haɗin Zcash yana ba da damar biyan kuɗi da ZEC masu kariya ta sirri. Ba a wallafa ko'ina irin adireshin da Flexa ke karɓar kuɗi zuwa gare shi ba.

Kudin sarrafa mu'amalar shi ne 1% a kowane biyan kuɗi, kuma an haɗa musanya da riƙe kuɗi ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka, kuma tun daga Yuli 2026 a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko za a iya kashe ZEC musamman a Turai ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments wata manhajar karɓar biyan kuɗin kuɗaɗen intanet ce da ke ba ’yan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.*

Ba ta tallafa wa kariya ta sirri. Takardunta suna gaya muku ku saita adireshin bayyane ga jama'a don Zcash, kuma ZEC ita ce kuɗin intanet kaɗai da ta ware ta wannan hanya. Kowace biyan kuɗi da kuka karɓa tana bayyane ga jama'a a sarkar tubalan.

A yadda aka saba ba ta riƙe kuɗi. FAQ ɗinta ya ce ba sa adana kuɗi kuma ba sa taɓa riƙe maɓallan sirri. Akwai zaɓin ma'aunin kuɗin da ake riƙewa, don haka ku duba saitunan asusunku idan kuna son tabbatarwa.

Kudin sarrafa mu'amala shi ne 0.5% idan kuɗin na kuɗin intanet ɗaya ne, ko 1% idan ana amfani da kuɗaɗe da dama, ƙima tabbatacciya, ko zaɓin …mai amfani ne zai biya kuɗin sarrafa mu'amalar…, ban da kuɗaɗen sarrafa mu'amalar hanyar sadarwa.

Ana samunsa a faɗin duniya sai dai wuraren da doka ta hana. Ba kwa buƙatar KYC don fara karɓar kuɗin intanet, amma kuna buƙatarsa don cire kuɗin fiat kawai.

**An tabbatar da ƙarshe:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio manhajar karɓar biyan kuɗi ta kuɗaɗen intanet ce wadda ta lissafa tallafin Zcash. A halin yanzu an dakatar da sarrafa biyan kuɗi; duba sanarwar mai kwanan wata a sama.*

> **An dakatar da biyan kuɗi — an duba 12 Nuwamba 2026.** Shafin Plisio na [homepage](https://plisio.net/) ya ce an dakatar da biyan kuɗi masu shigowa da masu fita na ɗan lokaci yayin da ake aikin maido da sabis. Ku tuntuɓi mai samar da sabis ɗin kafin aika kuɗi. Shafinsa na musamman game da Zcash a halin yanzu yana mayar da 404; wannan ba ya tabbatar da cewa an cire ZEC daga jerin. An sake duba bayanan kuɗin sarrafa mu'amala, riƙe kuɗi da tallafin adireshi da ke ƙasa a ƙarshe a 29 Yuli 2026 kuma ba a sake tabbatar da su ba.

Ku ɗauke shi a matsayin sabis mai riƙe kuɗi. Tallan Plisio ya kira shi marar riƙe kuɗi, amma shafukan taimakonsa da kansa suna bayyana ma'aunin kuɗin da ake riƙewa a dandali, ajiyar sanyi da tsarin cire kuɗi. Ba a iya tabbatar da ikirarin cewa ba ya riƙe kuɗi ba.

Plisio bai taɓa bayyana irin adireshoshin Zcash da yake amfani da su ba, don haka ku ɗauka cewa bayyane ga jama'a ne har sai an tabbatar da akasin haka.

Wallet ɗin kyauta ne, manhajar karɓar biyan kuɗi da API suna da kuɗin 0.5%, White Label kuma 1.5%. White Label sake sanya wa sabis ɗinsu na intanet suna ne, ba sarrafa shi da kanku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka ƙuntata ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay dandali ne na biyan kuɗin kuɗaɗen intanet da ke tallafa wa Zcash payments.*

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin da ke da kariya ta sirri. Wannan ƙin karɓar ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana riƙe da kuɗi gaba ɗaya. Ana motsa biyan kuɗi tsakanin wallet ɗin Binance Pay a waje da blockchain, kuma kuna buƙatar asusun Binance da aka tabbatar.

Canja kuɗi daga wallet zuwa wallet kyauta ne, biyan kuɗin ɗan kasuwa yana da kuɗin 0.8% wanda bai wuce 5 USD ba, ’yan kasuwar Mini Program kuma suna biyan 1%.

Ku bincika samuwarsa a inda kuke kafin ku dogara da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu, an cire ZEC daga jerin ga masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma sabis a yankin EEA ya samu matsala bisa ƙa'idar MiCA.

**An tabbatar da ƙarshe:** 2026-07-29

## Ba a ƙara karɓar ZEC

An jera waɗannan biyun a nan a da. An duba jerin kuɗaɗe na kai tsaye na kowane mai samar da sabis a 29 Yuli 2026, kuma Zcash ba ya cikin ko wanne.

**CoinPayments** ba ya jera ZEC a jerin kuɗaɗen v2, jerin tsofaffi ko API ɗin kuɗaɗensa na yanzu, kuma labarin Zcash yanzu yana tura masu ziyara zuwa babban shafin.

**CoinGate** ba ya jera ZEC a shafin kuɗaɗen da yake tallafawa ko a API ɗinsa na jama'a. Ba a sanar da cirewar ba, don haka ba a san dalili ko kwanan watan ba.

Idan ɗayansu ya sake dawo da Zcash, ku ƙara shi kuma tare da sabon ranar tabbatarwa.

## Tsare daidaiton wannan shafi

Tallafin kuɗaɗen sirri yana canzawa, don haka ingancin wannan shafi ya danganta da lokacin da aka duba shi na ƙarshe. Idan kuna sake dubawa:

1. Ku duba jerin kuɗaɗen mai samar da sabis ɗin ko API ɗinsa. Jerin wasu kamfanoni ya tsufa ga duka manhajojin karɓar biyan kuɗi da aka cire a sama.
2. Ku duba irin adireshoshin Zcash da ake tallafawa. …Yana tallafa wa Zcash… yawanci yana nufin adireshoshin bayyane ga jama'a kawai.
3. Ku sabunta ranar tabbatarwa a teburin da kuma a sashen mai samar da sabis ɗin.
