<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Payment Masu sarrafa biyan kuɗi

Hanyoyi 8 na karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An binciki kowannensu bisa ga shafin mai samar da sabis da API ɗinsa a **29 ga Yuli, 2026**. Tallafin tsabar kuɗin sirrin kudi yana yawan canzawa, don haka ku tabbatar a shafin mai samar da sabis kafin ku haɗa shi.

## Wanne za ku zaɓa

Don samun mafi yawan sirrin kudi da iko, ku yi amfani da **BTCPay Server**, **CipherPay** da kuke gudanarwa da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba a shafinku. Dukkansu suna da kariya ta sirri, lambar tushe a buɗe take, kuma ba sa riƙe muku kuɗi.

Don karɓar biyan kuɗi a shago maimakon a intanet, ku yi amfani da **Flexa**.

Don hanyar karɓar biyan kuɗi ta intanet inda biyan kuɗi na bayyane ga jama'a ya dace, ku yi amfani da **NOWPayments**. **Plisio** ya dakatar da biyan kuɗi (duba sanarwar mai kwanan wata a shigarwarsa da ke ƙasa), don haka kada ku zaɓe shi a yanzu.

Wani muhimmin abu da ya kamata a sake jaddadawa: duk wani mai sarrafa biyan kuɗi da ke nuna bayyane ga jama'a kawai yana wallafa kowane adadin biyan kuɗi da adireshin karɓar kuɗi a kan sarkar tubalan. Kuma idan kun yi amfani da kowane mai sarrafa biyan kuɗi na intanet marar kula da kuɗi, kuna ba shi viewing key, don haka kamfanin zai iya ganin biyan kuɗinku ko da yake ba zai iya kashe su ba. Gudanar da tsarin da kanku ita ce hanya guda tilo ta guje wa hakan.

**Gargadin sabis na ZGo, 29 ga Yuli, 2026.** Backend na ZGo a api.zgo.cash ya dawo da HTTP 503 a kowane endpoint yayin da ake binciken wannan shafi. Ba a watsar da aikin ba kuma mai kula da shi yana aiki a cikin al'umma a wannan watan, amma ku tabbatar sabis ɗin yana aiki kafin ku dogara da shi.

## Kwatanta zaɓuɓɓukan

[[masu sarrafa biyan kuɗi:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJ، 1.5% white label\"],[\"Regions / KYC\",\"No KYC to receive\"]],\"verified\":\"2026-07-29\",\"logo\":\"\",\"initial\":\"P\"},{\"name\":\"Binance Pay\",\"href\":\"https://pay.binance.com/en\",\"anchor\":\"binance-pay\",\"status\":\"transparent\",\"statusLabel\":\"Transparent only\",\"rows\":[[\"Custody\",\"Custodial, off-chain\"],[\"Shielded ZEC\",\"No, shielded deposits rejected\"],[\"Self-host\",\"No\"],[\"Merchant fee\",\"Free wallet to wallet, 0.8% payouts\"],[\"Regions / KYC\",\"Geo-restricted, ZEC delisted in FR, ES, IT, PL\"]],\"verified\":\"2026-07-29\",\"logo\":\"/content-images/binancepay-mark.png\",\"initial\":\"B\"}XQ==]]

### Yadda ake karanta katunan

- **Riƙe kuɗi** yana nufin ko mai sarrafa biyan kuɗi yana riƙe da ZEC ɗinku. Marar kula da kuɗi yana nufin kuɗin yana shiga wallet ɗin da kuke sarrafawa.
- **ZEC mai kariya ta sirri** yana nufin ko za a iya biyan kuɗi zuwa pool mai kariya ta sirri. Bayyane ga jama'a kawai yana nufin adadin da adireshoshin karɓar kuɗi na jama'a ne a kan sarkar tubalan.
- **Gudanarwa da kanku** yana nufin ko za ku iya gudanar da manhajar da kanku, ba tare da kamfani a tsakiya ba.
- **Kudin ɗan kasuwa** bai haɗa da Zcash kudin sarrafa mu'amalar cibiyar sadarwar ba, wanda wani zai biya a kowane hali.

Idan mai samar da sabis bai wallafa wani bayani ba, shigarwar tana cewa “ba a bayyana ba” ko “ba a rubuta ba” maimakon a yi zato. Wannan ba ɗaya yake da “babu” ba.

## [CipherPay](https://www.cipherpay.app)

*Karɓi Zcash cikin mintuna, ba ajiya a hannun wani ba, babu bayanan mai saye, babu matsakanci.*

Kuna ba CipherPay viewing key na kallo kawai, don haka biyan kuɗi yana shiga kai tsaye wallet ɗinku kuma ba ya riƙe kuɗi. Yana amfani da sabon adireshin karɓar kuɗi ga kowane daftarin biyan kuɗi.

Orchard kaɗai. Babu Sapling ko tallafin bayyane ga jama'a, duk da cewa README na wurin ajiyar lambar ya ambaci Sapling.

Kudin sa 1% ne ga kowane biyan kuɗi, kuma babu komai idan kun gudanar da shi da kanku. Dukkan lambar tushe a buɗe take, ko a matsayin fayil ɗin binary na Rust mai SQLite ko a matsayin hoton Docker. Babu KYC, kuma masu saye ba sa buƙatar asusu.

Haɗin kai sun haɗa da Shopify, WooCommerce, REST API, shafin biyan kuɗi da aka shirya, hanyoyin biyan kuɗi, da QR na biyan kuɗi da kai tsaye.

Abubuwa biyu da ya kamata ku yi la'akari da su. An ƙaddamar da shi a watan Fabrairu, 2026 kuma ba a wallafa binciken tsaro ba. Kuma a matakin sabis ɗin da aka shirya, mai gudanarwa yana riƙe da viewing key ɗinku, don haka yana iya ganin biyan kuɗinku. Gudanarwa da kanku tana kawar da wannan. Biyan kuɗi mai kariya ta sirri kuma ba ya juyawa, don haka don mayar da kuɗi mai saye dole ya ba ku adireshin karɓar kuɗi.

**An tabbatar da ƙarshe:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server manhaja ce ta sarrafa biyan kuɗin cryptocurrency mai lambar tushe a buɗe, wadda ake gudanarwa da kanku.*

Zaɓi mafi ƙarfi wajen kula da kuɗi. Backend na wallet ɗinta na kallo kawai ne kuma ba ya riƙe seed ko maɓallin sirri, don haka ko da an kutsa cikin sabar, ba za a iya kashe kuɗinku ba.

Mai kariya ta sirri kawai, tana goyan bayan Sapling, Orchard da Unified Addresses. Babu hanyar komawa ga bayyane ga jama'a, don haka kada ku tsara bisa ga wannan.

Don girka ta kuna buƙatar fork ɗin btcpay-zcash Docker a reshen feat/zec, tare da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. Ta tsohuwa tana magana da lightwalletd na nesa, ko kuma ku iya gudanar da Zebra da lightwalletd da kanku.

Wani ƙuntatawa da ya kamata ku sani: plugin ɗin yana amfani da wallet guda ɗaya mai Zcash ga kowane shago a kan instance, don haka kada ku gudanar da shi a sabar da aka raba. Ana aiki kan wallet na kowane shago.

Manhajar kanta ba ta da kudin sarrafa mu'amalar. Kuna biyan Zcash kudin sarrafa mu'amalar cibiyar sadarwa da kuɗin hosting ɗinku.

**An tabbatar da ƙarshe:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Manhajar sarrafa biyan kuɗin Zcash payment kyauta ce da kuke gudanarwa da kanku ga 'yan kasuwa na intanet, a matsayin akwati na Docker ko kuma a saka ta a matsayin crate na Rust.*

Manhajar sarrafa biyan kuɗi ce kyauta mai lambar tushe a buɗe (MIT), Andrew Arnott ne ya gina ta, kuma yana amfani da ita don biyan kuɗi na gaske a manhajarsa.

Tana riƙe da incoming viewing key (UIVK) kawai. Tana iya ganin biyan kuɗi ya iso amma ba za ta iya kashe su ba, don haka ko da an kutsa cikin sabar ba za a iya motsa kuɗinku ba. Maɓallin yana nan a sabar ku, don haka babu kamfani da zai ga biyan kuɗinku.

Kowane lokacin biyan kuɗi yana samun sabon adireshin haɗin gwiwa mai karɓar Sapling da Orchard, kuma babu mai bayyane ga jama'a. Biyan kuɗi yana shiga kai tsaye wallet ɗinku.

Babu kudin sarrafa mu'amalar, babu asusu kuma babu ma'aunin amfani. Kuna biyan Zcash kudin sarrafa mu'amalar cibiyar sadarwa da hosting ɗinku.

Ana gudanar da ita da kanku kawai: akwati guda na Docker, ko crate na Rust a cikin manhajar da kuka riga kuka gudanar. Tana karanta chain daga sabar lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita ta yana buƙatar rubuta lamba, ba plugin ba. Shafinku yana neman adireshin biyan kuɗi da lambar QR daga sabis ɗin lokacin biyan kuɗi, kuma sabis ɗin yana sanar da shafinku lokacin da kuɗin suka iso ta saƙonnin yanar gizo masu sa hannu. Akwai abokin npm don backend na JavaScript da TypeScript, da [shagon gwaji](https://github.com/nerdcash/zcash-payment-demo-store) mai lambar tushe a buɗe da za ku iya kwaikwaya. Babu plugin na Shopify ko WooCommerce, don haka kuna buƙatar ikon sarrafa lambar shafinku, ko mai habbaka manhaja da ke da wannan ikon.

Abubuwan da za ku yi la'akari da su. Sabon aiki ne: wurin ajiyar lambar ya fara ne a watan Yuni, 2026, abokin npm yana kan sigar 0.1, har yanzu babu fitowar da aka yi wa alama, kuma ba a wallafa binciken tsaro ba. API ɗinsa ba shi da nasa hanyar shiga, don haka ku ajiye shi a cibiyar sadarwa ta sirri kuma kada ku taɓa buɗe shi ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi mai saye dole ya ba ku adireshin karɓar kuɗi.

**An tabbatar da ƙarshe:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo dandali ne na biyan kuɗi na lantarki da ke kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wani ɓangare na uku ba.*

Na'urar karɓar kuɗi ce da kuke gudanarwa a burauza, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya ta zama wurin karɓar kuɗi. Akwai kuma plugin na WooCommerce da REST API. Vergara Technologies ne ya gina shi kuma Zcash Community Grants ne ya ba da kuɗinsa, har da sauyawa daga zcashd zuwa Zebra.

Kuɗi suna tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinku, ba tare da kowa a tsakanin ba.

Mai kariya ta sirri, yana goyan bayan Sapling da Orchard ta Unified Addresses, kuma yana bin ZIP 321. Babu wata majiya ta yanzu da ta ce yana sarrafa adireshoshin bayyane ga jama'a, don haka wannan shafi ba ya ƙara iƙirarin haka.

Ba za ku iya gudanar da shi da kanku da gaske ba. ZGo ne ke gudanar da kayan aikin Zcash a madadinku kuma bai wallafa jagorar tura manhajar ba. Lambar tana fili a sabar Git ta mai kula da aikin, ko da yake kwafin GitLab da mutane suka fi samu tsohon madubi ne na 2022.

Ba kyauta ba ne kuma. ZGo yana sayar da lokutan amfani da aka riga aka biya kuma yana buƙatar zaman Pro don WooCommerce, amma a halin yanzu ba a iya shiga shafin farashin, don haka ba a bayar da adadi a nan.

**An tabbatar da ƙarshe:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa cibiyar sadarwa ce ta biyan kuɗi da ke ba abokan ciniki damar kashe kadarorin dijital, har da Zcash, a wuraren sayarwa ta wallet ɗin da suke kula da kansu.*

Flexa ba hanyar karɓar kuɗi ta lokacin biya ba ce, don haka ba ta zama madadin sauran zaɓuɓɓukan nan ba. Abokin ciniki yana buɗe wallet mai goyan bayan Flexa kamar Zodl, ya nuna lamba ta amfani sau ɗaya, sai shagon ya duba ta. Babu daftarin biyan kuɗi na ZEC kuma babu plugin na kasuwancin intanet.

Abokin ciniki yana riƙe da tsabar kuɗinsa har sai lokacin biya. Ku a matsayin ɗan kasuwa ba ku taɓa karɓar ZEC ba. Flexa tana biyan kuɗinku a kuɗin da kuka zaɓa, don haka su ne ke kula da ɓangaren crypto.

Sanarwar Flexa da kanta ta bayyana haɗin Zcash a matsayin biyan kuɗi da ZEC mai kariya ta sirri. Ba a wallafa nau'in adireshin da Flexa ke karɓa ba.

Kudin sarrafa mu'amalar 1% ne ga kowane biyan kuɗi, tare da musayar kuɗi da kula da su a ciki ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka kuma, tun daga Yuli, 2026, a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko za a iya kashe ZEC musamman a Turai ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments ƙofar biyan kuɗin crypto ce da ke ba 'yan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.*

Babu tallafin kariya ta sirri. Takardunsu suna gaya muku ku sa adireshin bayyane ga jama'a don Zcash, kuma ZEC ita ce tsabar kuɗi kaɗai da suka ware ta haka. Kowane biyan kuɗin da kuka karɓa a fili yake a kan sarkar tubalan.

Ba ajiya a hannun wani ba ta tsohuwa. FAQ ɗinsu ya ce ba sa adana kuɗi kuma ba sa riƙe maɓallan sirri. Akwai zaɓin ma'aunin kuɗi da ake riƙewa, don haka ku duba saitunan asusunku idan kuna buƙatar tabbatarwa.

Kudaden sarrafa mu'amala su ne 0.5% ga biyan kuɗi kai tsaye, ko 1% ga biyan kuɗi na kuɗaɗe da yawa, ƙayyadadden farashi, ko biyan “mai amfani ne ke biyan kudin sarrafa mu'amalar”, ban da kudin sarrafa mu'amalar cibiyar sadarwa.

Ana samunsa a faɗin duniya sai inda doka ta hana. Ba kwa buƙatar KYC don fara karɓar crypto, sai dai don cire kuɗin fiat.

**An tabbatar da ƙarshe:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio ƙofar biyan kuɗin cryptocurrency ce da ta lissafa tallafin Zcash. A halin yanzu an dakatar da sarrafa biyan kuɗi; duba sanarwar mai kwanan wata da ke sama.*

> **An dakatar da biyan kuɗi — an bincika 12 ga Nuwamba, 2026.** Plisio's [shafin farko](https://plisio.net/) ya ce an dakatar da biyan kuɗin shigowa da fita na ɗan lokaci yayin da ake aikin dawo da sabis. Ku tuntuɓi mai samar da sabis kafin aika kuɗi. Shafinsa na musamman kan Zcash a halin yanzu yana dawo da 404; wannan bai tabbatar da cewa an cire ZEC daga jerin ba. An sake duba bayanan kudin sarrafa mu'amala, riƙe kuɗi da tallafin adireshi da ke ƙasa na ƙarshe a 29 ga Yuli, 2026, kuma ba a sake tabbatar da su ba.

Ku ɗauke shi a matsayin mai kula da kuɗi. Tallan Plisio yana kiran sa marar kula da kuɗi, amma shafukan taimakonsa suna bayyana ma'aunin kuɗi da ake riƙewa a dandali, ajiyar sanyi da tsarin cire kuɗi. Ba a iya tabbatar da iƙirarin rashin kula da kuɗi ba.

Plisio bai taɓa bayyana nau'in adireshoshin Zcash da yake amfani da su ba, don haka ku ɗauka bayyane ga jama'a ne har sai an tabbatar da akasin haka.

Wallet ɗin kyauta ne, ƙofar biyan kuɗi da API suna da kudin sarrafa mu'amala na 0.5%, White Label kuma 1.5%. White Label sake sanya sunan sabis ɗinsu ne da suke shirya muku, ba gudanarwa da kanku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka ƙuntata ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay dandali ne na biyan kuɗin cryptocurrency da ke goyan bayan Zcash payments.*

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin masu kariya ta sirri. Wannan ƙin karɓa ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana kula da kuɗi gaba ɗaya. Biyan kuɗi yana motsawa daga wallet na Binance Pay zuwa wani a waje da blockchain, kuma kuna buƙatar asusun Binance da aka tantance.

Canja kuɗi daga wallet zuwa wallet kyauta ne, cire kuɗin ɗan kasuwa yana da kudin sarrafa mu'amala na 0.8% wanda bai wuce 5 USD ba, masu ciniki na Mini Program kuma suna biyan 1%.

Ku duba samuwarsa a inda kuke kafin ku dogara da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu, an cire ZEC daga sabis ga masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma sabis a EEA ya samu cikas ƙarƙashin MiCA.

**An tabbatar da ƙarshe:** 2026-07-29

## Ba a ƙara karɓar ZEC

An taɓa lissafa waɗannan biyun a nan. An binciki jerin kuɗaɗen kowanne mai samar da sabis a shafinsa kai tsaye a 29 ga Yuli, 2026, kuma Zcash ba ya cikin ko ɗaya daga cikinsu.

**CoinPayments** ba ya lissafa ZEC a jerin kuɗaɗen v2, jerin tsohon tsarin ko API ɗin kuɗaɗensa na yanzu, kuma labarinsa na Zcash yanzu yana karkata zuwa shafin farko.

**CoinGate** ba ya lissafa ZEC a shafinsa na kuɗaɗen da yake tallafawa ko a API ɗinsa na jama'a. Ba a sanar da cirewa daga jerin ba, don haka ba a san dalili ko kwanan wata ba.

Idan ɗayansu ya dawo da Zcash, ku sake saka shi tare da sabon kwanan wata da aka tabbatar.

## Kula da daidaiton wannan shafi

Tallafin tsabar kuɗin sirrin kudi yana canzawa, don haka wannan shafi ba zai wuce ingancin bincikensa na ƙarshe ba. Lokacin da kuka sake duba shi:

1. Ku binciki jerin kuɗaɗen mai samar da sabis ko API ɗinsa. Jerin ɓangare na uku ya tsufa ga duka masu sarrafa biyan kuɗin da aka cire a sama.
2. Ku binciki nau'in adireshoshin Zcash da ake tallafawa. “Yana goyan bayan Zcash” yawanci yana nufin adireshoshin bayyane ga jama'a kawai.
3. Ku sabunta kwanan wata da aka tabbatar a teburin da kuma sashen mai samar da sabis ɗin.
