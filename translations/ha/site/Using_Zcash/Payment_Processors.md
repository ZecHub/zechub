<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Masu sarrafa Zcash Payment

Hanyoyi 8 na karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An tantance kowannensu ta amfani da shafin mai samar da sabis da API nasa a **29 ga Yuli, 2026**. Tallafin kuɗaɗen sirrin kudi yana canzawa akai-akai, don haka ku tabbatar a shafin mai samar da sabis kafin ku haɗa shi.

## Wanne za ku zaɓa

Don samun mafi yawan sirrin kudi da iko, ku yi amfani da **BTCPay Server**, **CipherPay** da kuke gudanarwa da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba zuwa shafinku. Dukkansu suna amfani da kariya ta sirri, buɗaɗɗen tushe ne, kuma ba sa riƙe kuɗi a madadinku.

Don karɓar biyan kuɗi a shago maimakon a intanet, ku yi amfani da **Flexa**.

Don hanyar karɓar biyan kuɗi ta yanar gizo da kuke sarrafawa, inda biyan kuɗin bayyane ga jama'a zai yi, ku yi amfani da **NOWPayments**. **Plisio** ya dakatar da karɓar biyan kuɗi (ku duba sanarwar da ke ɗauke da kwanan wata a bayaninsa a ƙasa), don haka kada ku zaɓe shi a yanzu.

Ga muhimmin bayani da ya dace a maimaita: na'urar sarrafa biyan kuɗi da ke amfani da adireshoshin bayyane kawai tana wallafa kowane adadin biyan kuɗi da adireshi a sarkar tubalan (blockchain). Haka kuma, idan kuna amfani da kowace na'urar sarrafa biyan kuɗi da ba ta riƙe kuɗi kuma kuke sarrafawa ta yanar gizo, kuna ba ta viewing key (viewing key) ɗinku, don haka kamfanin zai iya ganin biyan kuɗinku duk da cewa ba zai iya kashe su ba. Gudanarwa da kanku ce kaɗai hanyar guje wa hakan.

**Gargadin aiki na ZGo, 29 ga Yuli, 2026.** Backend na ZGo a api.zgo.cash ya mayar da HTTP 503 a dukkan wuraren API yayin da ake duba wannan shafi. Ba a yi watsi da aikin ba, kuma mai kula da shi ya kasance mai aiki a cikin al'umma a wannan watan, amma ku tabbatar sabis ɗin yana aiki kafin ku dogara da shi.

## Kwatanta zaɓuɓɓukan

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Yadda ake karanta katunan

- **Riƙe kuɗi** yana nuna ko mai sarrafa biyan kuɗin yana riƙe da ZEC ɗinku. Rashin riƙe kuɗi yana nufin ana tura su zuwa wallet ɗin da kuke sarrafawa.
- **ZEC masu kariya ta sirri** yana nuna ko za a iya biyan kuɗi zuwa pool mai kariya ta sirri. Bayyane kawai yana nufin adadin kuɗin da adireshoshin suna bayyane ga jama'a a sarkar tubalan.
- **Gudanarwa da kanku** yana nuna ko za ku iya sarrafa manhajar da kanku, ba tare da wani kamfani a tsakaninku ba.
- **Kudin sarrafa mu'amalar ɗan kasuwa** ba ya haɗa da kudin sarrafa mu'amalar Zcash na cibiyar sadarwa, waɗanda wani ke biya a kowane hali.

Idan mai samar da sabis bai wallafa wani bayani ba, bayaninsa zai ce …ba a bayyana ba… ko …ba a rubuta ba… maimakon yin zato. Wannan ba daidai yake da …babu… ba.

## [CipherPay](https://www.cipherpay.app)

*Karɓi Zcash cikin mintuna, Ba ya riƙe kuɗi, Babu bayanan mai siye, Babu mai shiga tsakani.*

Kuna ba CipherPay maɓallin kallo kawai, don haka biyan kuɗi yana zuwa kai tsaye zuwa wallet ɗinku kuma ba ya riƙe kuɗi ko kaɗan. Yana amfani da sabon adireshi ga kowane daftarin biyan kuɗi.

Orchard kawai. Babu tallafin Sapling ko na bayyane ga jama'a, duk da cewa README na ma'ajiyar lamba ya ambaci Sapling.

Kudinsa 1% ne ga kowane biyan kuɗi, kuma babu kuɗi ko kaɗan idan kuna gudanar da shi da kanku. Dukkan manhajar buɗaɗɗen tushe ce, a matsayin fayil ɗin Rust binary mai SQLite ko kuma hoton Docker. Babu buƙatar KYC, kuma masu siye ba sa buƙatar asusu.

Haɗin manhajar ya haɗa da Shopify, WooCommerce, REST API, shafin karɓar biyan kuɗi, hanyoyin haɗin biyan kuɗi, da QR na biyan kuɗi kai tsaye.

Akwai abubuwa biyu da za ku yi la'akari da su. An ƙaddamar da shi a Fabrairu 2026, kuma ba a wallafa wani binciken tsaron sa ba. A matakin sabis ɗin da ake sarrafawa ta yanar gizo, mai gudanarwa yana riƙe da viewing key ɗinku, don haka yana iya ganin biyan kuɗinku. Gudanar da shi da kanku yana kawar da hakan. Biyan kuɗi mai kariya ta sirri ba ya juyawa, don haka don mayar da kuɗi sai mai siye ya ba ku adireshi.

**An tantance ta ƙarshe:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server na'urar sarrafa biyan kuɗi ce ta kuɗaɗen intanet mai buɗaɗɗen tushe da ake sarrafawa da kanku.*

Mafi kyawun zaɓi wajen riƙe kuɗi. Backend ɗin wallet ɗinta na kallo kawai ne kuma ba ya riƙe seed ko maɓallin sirri, don haka ko da an kutsa cikin uwar garken ba za a iya kashe kuɗinku ba.

Kariya ta sirri kawai, tana tallafa wa Sapling, Orchard da Unified Addresses. Babu madadin adireshi bayyane ga jama'a, don haka kada ku shirya amfani da shi.

Don girka shi kuna buƙatar cokali mai yatsu na btcpay-zcash Docker a reshen feat/zec, da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. Ta tsohuwa yana haɗuwa da lightwalletd na nesa, ko kuma kuna iya gudanar da Zebra da lightwalletd da kanku.

Akwai iyaka guda da ya kamata ku sani: plugin ɗin yana amfani da wallet guda ɗaya na Zcash ga duk shagunan da ke kan misali ɗaya, don haka kada ku gudanar da shi a uwar garken da aka raba. Ana aiki kan ƙara wallet na kowane shago.

Babu kuɗin amfani da manhajar kanta. Kuna biyan kudin sarrafa mu'amalar Zcash na cibiyar sadarwa da kuɗin masaukin yanar gizo.

**An tantance ta ƙarshe:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Na'urar sarrafa Zcash payment kyauta ce da ake sarrafawa da kanku ga 'yan kasuwar intanet, ana gudanar da ita a matsayin akwati na Docker ko a saka ta a cikin manhaja a matsayin kunshin Rust.*

Na'urar sarrafa biyan kuɗi ce kyauta kuma mai buɗaɗɗen tushe (MIT), Andrew Arnott ne ya gina ta, kuma yana amfani da ita don karɓar biyan kuɗi na gaske a manhajarsa.

Tana riƙe da maɓallin kallon kuɗin shigowa kawai (UIVK). Tana iya ganin biyan kuɗi suna shigowa amma ba za ta iya kashe su ba, don haka ko da an kutsa cikin uwar garken ba za a iya tura kuɗinku ba. Maɓallin yana nan a uwar garkenku, don haka babu kamfani da zai ga biyan kuɗinku.

Kowane lokacin biyan kuɗi yana samun sabon unified address mai karɓa ta Sapling da Orchard, ba tare da adireshi bayyane ga jama'a ba. Biyan kuɗi yana zuwa kai tsaye zuwa wallet ɗinku.

Babu kuɗin amfani, asusu ko ma'aunin yawan amfani. Kuna biyan kudin sarrafa mu'amalar Zcash na cibiyar sadarwa da na masaukin yanar gizo.

Ana sarrafa ta da kanku kawai: akwati ɗaya na Docker, ko kunshin Rust a cikin manhajar da kuke gudanarwa. Tana karanta chain daga uwar garken lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita ta yana buƙatar lamba, ba plugin ba. Shafinku yana neman adireshin biyan kuɗi da lambar QR daga sabis ɗin lokacin biyan kuɗi, kuma sabis ɗin yana sanar da shafinku lokacin da kuɗi suka shigo ta amfani da saƙonnin webhook da aka sa hannu. Akwai npm client don backend na JavaScript da TypeScript, da shagon misali na [demo store](https://github.com/nerdcash/zcash-payment-demo-store) mai buɗaɗɗen tushe da za ku iya kwaikwaya. Babu plugin na Shopify ko WooCommerce, don haka kuna buƙatar ikon sarrafa lambar shafinku, ko mai habbaka manhaja da ke da shi.

Abubuwan da za ku yi la'akari da su. Sabon aiki ne: an fara ma'ajiyar lambar a Yuni 2026, npm client yana kan sigar 0.1, har yanzu babu wani sabon sakin sigar da aka yi wa alama, kuma ba a wallafa wani binciken tsaro ba. API ɗinsa ba shi da nasa tsarin shiga, don haka ku ajiye shi a kan hanyar sadarwa mai zaman kanta kuma kada ku buɗe shi ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi sai mai siye ya ba ku adireshi.

**An tantance ta ƙarshe:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo dandali ne na biyan kuɗi ta na'ura mai amfani da lantarki wanda ke tura kuɗi kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wasu kamfanoni ba.*

Na'urar karɓar biyan kuɗi ce da kuke gudanarwa a burauza, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya ta zama wurin karɓar biyan kuɗi. Akwai kuma plugin na WooCommerce da REST API. Vergara Technologies ne ya gina ta, kuma Zcash Community Grants ne ya ba da kuɗin, har da sauyawa daga zcashd zuwa Zebra.

Kuɗi suna tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinku, ba tare da kowa a tsakaninku ba.

Tana amfani da kariya ta sirri, tana tallafa wa Sapling da Orchard ta Unified Addresses, kuma tana bin ZIP 321. Babu wata majiya ta yanzu da ta ce tana sarrafa adireshoshin bayyane ga jama'a, don haka wannan shafi ba ya ƙara da'awar haka.

Ba za ku iya sarrafa ta da kanku da gaske ba. ZGo ne ke gudanar da ababen more rayuwa na Zcash a madadinku, kuma ba a wallafa jagorar turawa zuwa aiki ba. Lambar tana ga jama'a a Git server na mai kula da ita, duk da cewa kwafin GitLab da mutane kan samu yawanci madubi ne na 2022 da ya tsufa.

Ba kyauta ba ce ma. ZGo na sayar da zaman amfani da aka biya tun farko, kuma ana buƙatar zaman Pro don WooCommerce, amma a halin yanzu ba a iya shiga shafin farashi, don haka ba a kawo adadi a nan ba.

**An tantance ta ƙarshe:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa cibiyar sadarwa ce ta biyan kuɗi da ke ba abokan ciniki damar kashe kadarorin dijital, ciki har da Zcash, a shagunan sayarwa ta amfani da wallet ɗin da suke riƙe da kansu.*

Flexa ba hanyar karɓar biyan kuɗi ta yanar gizo ba ce, don haka ba za ta maye gurbin sauran da ke nan ba. Abokin ciniki yana buɗe wallet mai tallafin Flexa kamar Zodl, ya nuna lambar amfani sau ɗaya, sai shagon ya duba ta. Babu daftarin biyan kuɗi na ZEC ko plugin na kasuwancin intanet.

Abokin ciniki yana riƙe da kuɗaɗensa har zuwa lokacin biya. Ku a matsayinku na ɗan kasuwa ba ku taɓa karɓar ZEC ba. Flexa yana biyan ku a kuɗin da kuka zaɓa, don haka su ne ke kula da ɓangaren kuɗin intanet.

Sanarwar Flexa da kansa ta bayyana haɗin Zcash a matsayin biyan kuɗi da ZEC masu kariya ta sirri. Ba a wallafa irin adireshin da Flexa ke biya zuwa gare shi a ko'ina ba.

Kudin sarrafa mu'amalar 1% ne ga kowane biyan kuɗi, tare da canza kuɗi da riƙe kadarori ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka, kuma tun daga Yuli 2026 a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko ana iya kashe ZEC musamman a Turai ba.

**An tantance ta ƙarshe:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments hanyar karɓar biyan kuɗin kuɗaɗen intanet ce da ke ba 'yan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.*

Babu tallafin kariya ta sirri. Takardunsu na koyarwa sun ce a saita adireshi bayyane ga jama'a don Zcash, kuma ZEC ne kaɗai kuɗin da suka ware ta wannan hanyar. Kowane biyan kuɗin da kuka karɓa bayyane yake ga jama'a a sarkar tubalan.

Ba sa riƙe kuɗi ta tsohuwa. FAQ ɗinsu ya ce ba sa adana kuɗi kuma ba sa riƙe maɓallan sirri. Akwai zaɓin ma'aunin kuɗi na ajiya, don haka ku duba saitunan asusunku idan kuna son tabbatarwa.

Kudin sarrafa mu'amalar 0.5% ne idan an biya kai tsaye, ko 1% idan an biya kuɗaɗe da yawa, ƙayyadadden farashi, ko …mai amfani ya biya kuɗin sarrafa mu'amalar…, ban da kudin sarrafa mu'amalar cibiyar sadarwa.

Ana samunsa a duniya sai dai inda doka ta hana. Ba kwa buƙatar KYC don fara karɓar kuɗin intanet; ana buƙatarsa ne kawai don cire kuɗin gargajiya.

**An tantance ta ƙarshe:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio hanyar karɓar biyan kuɗin kuɗaɗen intanet ce da ta lissafa tallafin Zcash. An dakatar da sarrafa biyan kuɗi a halin yanzu; ku duba sanarwar da ke ɗauke da kwanan wata a sama.*

> **An dakatar da biyan kuɗi — an duba 12 ga Nuwamba, 2026.** Shafin Plisio na [homepage](https://plisio.net/) ya ce an dakatar da biyan kuɗin shigowa da fita na ɗan lokaci yayin da ake aikin dawo da sabis. Ku tuntubi mai samar da sabis kafin aika kuɗi. Shafinsa na musamman kan Zcash a halin yanzu yana mayar da 404; wannan ba ya tabbatar da cewa an cire ZEC daga jerin kuɗaɗen da ake tallafawa. An sake duba bayanan kuɗi, riƙe kuɗi da tallafin adireshi da ke ƙasa a ƙarshe a 29 ga Yuli, 2026, kuma ba a sake tantance su ba.

Ku ɗauke shi a matsayin mai riƙe kuɗi. Tallan Plisio ya kira shi mai zaman kansa wajen riƙe kuɗi, amma shafukan taimakonsa sun bayyana ma'aunin kuɗi da ake riƙewa a dandali, ajiya mai tsaro da tsarin cire kuɗi. Ba a iya tabbatar da ikirarin cewa ba ya riƙe kuɗi ba.

Plisio bai taɓa bayyana irin adireshin Zcash da yake amfani da shi ba, don haka ku ɗauka cewa adireshi bayyane ga jama'a ne har sai an tabbatar da akasin haka.

Wallet ɗin kyauta ne, hanyar karɓar biyan kuɗi da API suna cin 0.5%, White Label kuma 1.5%. White Label sake sanya suna ne ga sabis ɗinsu da suke sarrafawa, ba gudanarwa da kanku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka hana ba.

**An tantance ta ƙarshe:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay dandali ne na biyan kuɗin kuɗaɗen intanet wanda ke tallafa wa Zcash payments.*

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin masu kariya ta sirri. Wannan ƙin karɓar ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana riƙe da kuɗi gaba ɗaya. Ana tura biyan kuɗi tsakanin wallet ɗin Binance Pay a wajen blockchain, kuma kuna buƙatar asusun Binance da aka tantance.

Canja kuɗi daga wallet zuwa wallet kyauta ne, biyan kuɗi daga ɗan kasuwa yana cin 0.8% har zuwa iyakar 5 USD, kuma 'yan kasuwar Mini Program suna biyan 1%.

Ku duba samuwarsa a inda kuke kafin ku dogara da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu ba, an cire ZEC daga jerin da masu amfani a Faransa, Spain, Italiya da Poland za su iya amfani da shi tun 2023, kuma an samu tangarda ga sabis a EEA ƙarƙashin MiCA.

**An tantance ta ƙarshe:** 2026-07-29

## Ba a ƙara karɓar ZEC

An taɓa saka waɗannan biyun a nan. An duba jerin kuɗaɗen da kowane mai samar da sabis ya wallafa a shafinsa kai tsaye a 29 ga Yuli, 2026, kuma Zcash ba ya cikin jerin duka biyun.

**CoinPayments** bai saka ZEC a jerin kuɗaɗen v2, tsohon jerin ko API ɗin kuɗaɗen da ake tallafawa a yanzu ba, kuma labarinsa na Zcash yanzu yana tura mutane zuwa shafin farko.

**CoinGate** bai saka ZEC a shafinsa na kuɗaɗen da ake tallafawa ko API na jama'a ba. Ba a sanar da cire shi daga jerin ba, saboda haka ba a san dalili ko kwanan watan ba.

Idan ɗayansu ya sake ƙara Zcash, ku sake saka shi tare da sabon kwanan wata da aka tantance.

## Kula da daidaiton wannan shafi

Tallafin kuɗaɗen sirrin kudi yana canzawa, don haka daidaiton wannan shafi ya danganta da lokacin da aka duba shi na ƙarshe. Idan kuna sake duba shi:

1. Ku duba jerin kuɗaɗe ko API na mai samar da sabis ɗin kai tsaye. Jerin wasu kamfanoni ya tsufa ga duka na'urorin sarrafa biyan kuɗi da aka cire a sama.
2. Ku duba irin adireshin Zcash da ake tallafawa. …Yana tallafa wa Zcash… yawanci yana nufin adireshoshin bayyane ga jama'a kawai.
3. Ku sabunta ranar tantancewa a teburin da kuma a sashen mai samar da sabis ɗin.
