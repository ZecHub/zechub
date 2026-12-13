<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Payment Masu sarrafa biyan kuɗi

Hanyoyi 8 na karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An tantance kowannensu ta amfani da shafin mai samar da sabis da API ɗinsa a **29 Yuli 2026**. Tallafin kuɗaɗen sirri yana canzawa akai-akai, don haka ku tabbatar a shafin mai samar da sabis kafin haɗawa.

## Wanne za a zaɓa

Domin samun sirrin kudi da iko mafi yawa, ku yi amfani da **BTCPay Server**, **CipherPay** da kuke gudanarwa da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba a shafinku. Dukkansu masu kariya ta sirri ne, buɗaɗɗen tushe ne, kuma ba sa riƙe muku kuɗi.

Domin karɓar biyan kuɗi a shago maimakon kan layi, ku yi amfani da **Flexa**.

Domin hanyar karɓar kuɗi ta yanar gizo da ake karɓar biyan kuɗi na bayyane ga jama'a, ku yi amfani da **NOWPayments**. **Plisio** ya dakatar da biyan kuɗi (duba sanarwar mai kwanan wata a sashen da ke ƙasa), don haka kada ku zaɓe shi a yanzu.

Abu ɗaya da ya kamata a maimaita: Mai sarrafa biyan kuɗi da ke aiki da bayyane kawai yana wallafa duk adadin biyan kuɗi da adireshoshin karɓar kuɗi a sarkar tubalan. Kuma da kowane mai sarrafa biyan kuɗi na yanar gizo marar kula da kadarori, kuna ba da viewing key ɗinku, don haka kamfanin zai iya ganin biyan kuɗinku ko da yake ba zai iya kashe su ba. Gudanar da sabar da kanku ita ce hanya guda tilo ta guje wa hakan.

**Gargadin sabis na ZGo, 29 Yuli 2026.** Tsarin baya na ZGo a api.zgo.cash ya mayar da HTTP 503 a duk wuraren API yayin tantance wannan shafi. Ba a yi watsi da aikin ba, kuma mai kula da shi ya kasance mai aiki a cikin al'umma a wannan watan, amma ku tabbatar sabis ɗin yana aiki kafin dogaro da shi.

## Kwatanta zaɓuɓɓukan

[[

### Yadda ake karanta katunan

- **Riƙe kuɗi** yana nufin ko mai sarrafa biyan kuɗi yana riƙe da ZEC ɗinku. Marar kula da kadarori na nufin kuɗin yana zuwa wallet da kuke sarrafawa.
- **ZEC mai kariya ta sirri** yana nuna ko za a iya biyan kuɗi zuwa rukunin kariya ta sirri. Bayyane kawai yana nufin cewa adadin da adireshoshin karɓar kuɗi a bayyane suke ga jama'a a sarkar tubalan.
- **Gudanar da sabar da kanku** yana nuna ko za ku iya gudanar da manhajar da kanku, ba tare da kamfani a tsakani ba.
- **Kudin ɗan kasuwa** ba ya haɗa da kudin sarrafa mu'amalar hanyar sadarwar Zcash, wanda wani ke biya a kowane hali.

Idan mai samar da sabis bai wallafa wani bayani ba, shigarwar za ta ce “ba a bayyana ba” ko “ba a rubuta ba” maimakon yin zato. Wannan ba daidai yake da “babu” ba.

## [CipherPay](https://www.cipherpay.app)

*Karɓi Zcash cikin mintuna, ba tare da kula da kadarori ba, babu bayanan mai siye, babu mai shiga tsakani.*

Kuna ba CipherPay viewing key mai damar kallo kawai, don haka biyan kuɗi yana tafiya kai tsaye zuwa wallet ɗinku, kuma shi ba ya riƙe kuɗi. Yana amfani da sabon adireshin karɓar kuɗi ga kowace takardar neman biyan kuɗi.

Orchard kawai. Babu tallafin Sapling ko na bayyane ga jama'a, duk da cewa fayil ɗin README na ma'ajiyar lamba ya ambaci Sapling.

Kudin sa shi ne 1% na kowane biyan kuɗi, kuma babu kuɗin komai idan kun gudanar da shi da kanku. Dukkan manhajar buɗaɗɗen tushe ce, ko a matsayin fayil ɗin Rust binary tare da SQLite ko kuma hoton Docker. Babu buƙatar KYC, kuma masu siye ba sa buƙatar asusu.

Haɗaɗɗun tsarin sun haɗa da Shopify, WooCommerce, REST API, shafin biyan kuɗi da aka shirya, hanyoyin haɗin biyan kuɗi, da QR na biyan kuɗi a zahiri.

Akwai abubuwa biyu da ya kamata a yi la'akari da su. An ƙaddamar da shi a Fabrairu 2026, kuma ba a wallafa wani binciken tsaron sa ba. A matakin sabis ɗin da aka shirya, mai gudanarwa yana riƙe da viewing key ɗinku, saboda haka zai iya ganin biyan kuɗinku. Gudanar da sabar da kanku yana kawar da hakan. Biyan kuɗi masu kariya ta sirri su ma na ƙarshe ne, don haka don mayar da kuɗi sai mai siye ya ba ku adireshin karɓar kuɗi.

**An tantance na ƙarshe:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server manhajar sarrafa biyan kuɗi ce ta kuɗaɗen dijital mai buɗaɗɗen tushe da ake gudanarwa a sabar da kanku.*

Ita ce mafi ƙarfi wajen tabbatar da cewa ku ne ke riƙe da iko kan kuɗinku. Tsarin wallet ɗinta na kallo kawai ne kuma ba ya riƙe seed ko maɓallin sirri, don haka ko da an kutsa cikin sabar ba za a iya kashe kuɗinku ba.

Mai kariya ta sirri kawai, tana tallafa wa Sapling, Orchard da Unified Addresses. Babu madadin bayyane ga jama'a, don haka kada ku dogara da hakan.

Don girka ta, kuna buƙatar cokali mai yatsu na Docker btcpay-zcash a reshen feat/zec, da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. Ta tsohuwa tana magana da lightwalletd mai nisa, ko kuma ku iya gudanar da Zebra da lightwalletd da kanku.

Akwai iyaka guda da ya kamata ku sani: Filogin ɗin yana amfani da wallet guda na Zcash ga kowane shago a kan misali guda, saboda haka kada ku gudanar da shi a sabar da aka raba. Ana aiki kan ƙara wallet daban-daban ga kowane shago.

Manhajar kanta ba ta da kudin sarrafa mu'amala. Kuna biyan kudin sarrafa mu'amalar hanyar sadarwar Zcash da kuɗin masaukin da kuka zaɓa.

**An tantance na ƙarshe:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Manhajar sarrafa biyan kuɗi ta Zcash payment ce ta kyauta, da ake gudanarwa a sabar da kanku ga ’yan kasuwar kan layi, a matsayin kwantenar Docker ko kuma a saka ta a matsayin kunshin Rust.*

Manhajar sarrafa biyan kuɗi ce ta kyauta, buɗaɗɗen tushe (MIT), wadda Andrew Arnott ya gina, kuma ya riga yana amfani da ita wajen karɓar ainihin biyan kuɗi a manhajarsa.

Abin da take riƙewa kawai shi ne maɓallin kallon kuɗin da ke shigowa (UIVK). Tana iya ganin kuɗi suna shigowa amma ba za ta iya kashe su ba, don haka ko da an kutsa cikin sabar ba za a iya motsa kuɗinku ba. Maɓallin yana nan a kan sabar ku, saboda haka babu kamfani da zai ga biyan kuɗinku.

Kowane shafin biyan kuɗi yana samun sabon unified address mai masu karɓa na Sapling da Orchard, ba tare da mai karɓa na bayyane ga jama'a ba. Biyan kuɗi yana tafiya kai tsaye zuwa wallet ɗinku.

Babu kudin sarrafa mu'amala, babu asusu, kuma babu ma'aunin amfani. Kuna biyan kudin sarrafa mu'amalar hanyar sadarwar Zcash da kuɗin masaukin da kuka zaɓa.

Ana iya gudanar da ita a sabar ku kawai: kwantenar Docker guda ɗaya, ko kunshin Rust a cikin manhajar da kuke gudanarwa tuni. Tana karanta chain daga sabar lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita ta na buƙatar lamba, ba filogin ba. Shafinku yana neman adireshin karɓar biyan kuɗi da lambar QR daga sabis ɗin a lokacin biyan kuɗi, sannan sabis ɗin yana sanar da shafinku lokacin da kuɗin ya shigo ta amfani da saƙonnin webhook da aka sa hannu. Akwai abokin aikin npm don tsarin baya na JavaScript da TypeScript, da [shagon gwaji](https://github.com/nerdcash/zcash-payment-demo-store) mai buɗaɗɗen tushe da za ku iya kwafa. Babu filogin Shopify ko WooCommerce, don haka kuna buƙatar ikon sarrafa lambar shafinku, ko kuma mai habbaka manhaja mai wannan ikon.

Abubuwan da ya kamata a yi la'akari da su. Sabuwar manhaja ce: ma'ajiyar lambar ta fara ne a Yuni 2026, abokin aikin npm yana kan sigar 0.1, babu sakin manhaja da aka yi wa alama tukuna, kuma ba a wallafa binciken tsaro ba. API ɗinta ba ta da nata tsarin shiga, saboda haka ku ajiye ta a kan hanyar sadarwa mai zaman kanta, kuma kada ku taɓa buɗe ta ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi sai mai siye ya ba ku adireshin karɓar kuɗi.

**An tantance na ƙarshe:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo dandali ne na biyan kuɗi ta lantarki da ke aika kuɗi kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wani ɓangare na uku ba.*

Na'urar karɓar kuɗi ce da kuke gudanarwa a burauza, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya ta zama wurin karɓar biyan kuɗi. Akwai kuma filogin WooCommerce da REST API. Vergara Technologies ne ya gina ta, kuma Zcash Community Grants ne ya ba ta tallafin kudi, har da sauyawa daga zcashd zuwa Zebra.

Kuɗi suna tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinku, ba tare da wani a tsakani ba.

Mai kariya ta sirri ce, tana tallafa wa Sapling da Orchard ta Unified Addresses, kuma tana bin ZIP 321. Babu wata majiyar yanzu da ke cewa tana sarrafa adireshoshin karɓar kuɗi na bayyane, don haka wannan shafi ba ya sake iƙirarin hakan.

Ba za ku iya gudanar da ita a sabar ku da gaske ba. ZGo ne ke tafiyar da tsarin Zcash a madadinku, kuma bai wallafa jagorar girkawa ba. Lambar tushe a bayyane take a sabar Git ta mai kula da aikin, ko da yake kwafin GitLab da mutane kan samu yawanci tsohon madubin 2022 ne.

Ba kyauta ba ce. ZGo yana sayar da lokutan amfani da aka riga aka biya, kuma ana buƙatar zaman Pro don WooCommerce, amma a yanzu ba a iya shiga shafin farashi, don haka ba a ambaci wani adadi a nan ba.

**An tantance na ƙarshe:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa hanyar sadarwa ce ta biyan kuɗi da ke ba abokan ciniki damar kashe kadarorin dijital, har da Zcash, a shagunan sayar da kaya ta amfani da wallet da suke riƙe da iko da kansu.*

Flexa ba hanyar karɓar kuɗi ta shafin biyan kuɗi ba ce, don haka ba za ta maye gurbin sauran zaɓuɓɓukan nan ba. Abokin ciniki yana buɗe wallet mai tallafin Flexa kamar Zodl, ya nuna lambar amfani sau ɗaya, sannan shagon ya karanta ta. Babu takardar neman biyan kuɗi ta ZEC kuma babu filogin kasuwancin yanar gizo.

Abokin ciniki yana riƙe da kuɗinsa har lokacin biyan kuɗi. Kai a matsayin ɗan kasuwa ba ka taɓa karɓar ZEC. Flexa yana biyan ka da kuɗin da ka zaɓa, don haka su ke kula da ɓangaren kuɗaɗen dijital.

Sanarwar Flexa da kanta ta bayyana haɗin Zcash a matsayin biyan kuɗi da ZEC mai kariya ta sirri. Ba a wallafa irin adireshin karɓar kuɗi da Flexa ke amfani da shi a ko'ina ba.

Kudin sarrafa mu'amalar shi ne 1% na kowane biyan kuɗi, tare da canza kuɗi da riƙe kadarori a ciki ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka, kuma tun Yuli 2026, a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko ana iya kashe ZEC musamman a Turai ba.

**An tantance na ƙarshe:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments hanyar karɓar biyan kuɗi ta kuɗaɗen dijital ce da ke ba 'yan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.*

Babu tallafin kariya ta sirri. Takardun bayanansu sun ce a saita adireshin karɓar kuɗi na bayyane don Zcash, kuma ZEC ita ce kawai kuɗin da suka ware ta wannan hanyar. Duk biyan kuɗin da kuka karɓa a bayyane yake ga jama'a a sarkar tubalan.

Ba sa kula da kadarori ta tsohuwa. FAQ ɗinsu ta ce ba sa adana kuɗi kuma ba sa riƙe maɓallan sirri. Akwai zaɓin ma'aunin kuɗi da suke kula da shi, don haka ku duba saitunan asusunku idan kuna son tabbatarwa.

Kudin sarrafa mu'amala shi ne 0.5% ga biyan kuɗi kai tsaye, ko 1% ga biyan kuɗi da ya haɗa da kuɗaɗe da dama, ƙayyadadden farashi, ko “mai amfani ne ke biyan kudin sarrafa mu'amalar”, tare da ƙarin kudin sarrafa mu'amalar hanyar sadarwa.

Akwai shi a duk faɗin duniya sai inda doka ta hana. Ba kwa buƙatar KYC don fara karɓar kuɗin dijital, sai dai idan za ku cire kuɗi na fiat.

**An tantance na ƙarshe:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio wata hanyar karɓar biyan kuɗi ce ta kuɗaɗen dijital da ta lissafa tallafin Zcash. A halin yanzu an dakatar da sarrafa biyan kuɗi; duba sanarwar mai kwanan wata da ke sama.*

> **An dakatar da biyan kuɗi — an duba 12 Nuwamba 2026.** Shafin Plisio na [gida](https://plisio.net/) ya ce an dakatar da karɓa da aika biyan kuɗi na ɗan lokaci yayin da ake aikin dawo da sabis. Ku tuntuɓi mai samar da sabis kafin aika kuɗi. Shafinsa na musamman kan Zcash a halin yanzu yana mayar da 404; wannan ba ya tabbatar da cewa an cire ZEC daga jerin kuɗaɗen da ake karɓa. An sake duba bayanin kudin sarrafa mu'amala, kula da kadarori da tallafin adireshoshin karɓar kuɗi da ke ƙasa a ƙarshe a 29 Yuli 2026, kuma ba a sake tantance su ba.

Ku ɗauke shi a matsayin mai kula da kadarori. Tallan Plisio yana kiransa marar kula da kadarori, amma shafukan taimakonsa da kansa sun bayyana ma'aunin kuɗi da ake riƙe a dandali, ajiyar sanyi, da tsarin cire kuɗi. Ba a iya tabbatar da iƙirarin cewa ba ya kula da kadarori ba.

Plisio bai taɓa bayyana irin adireshoshin Zcash da yake amfani da su ba, saboda haka ku ɗauka na bayyane ga jama'a ne har sai wani ya tabbatar da akasin haka.

Wallet ɗin kyauta ne, hanyar karɓar biyan kuɗi da API suna cin 0.5%, sannan White Label yana cin 1.5%. White Label sake yi wa sabis ɗinsu na yanar gizo suna ne, ba gudanarwa a sabar ku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka takaita ba.

**An tantance na ƙarshe:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay dandali ne na biyan kuɗi na kuɗaɗen dijital da ke tallafa wa Zcash payments.*

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin kariya ta sirri. Wannan ƙin karɓa ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana kula da kadarori gaba ɗaya. Biyan kuɗi yana motsawa daga wallet ɗin Binance Pay zuwa wani a wajen sarkar tubalan, kuma kuna buƙatar asusun Binance da aka tabbatar.

Canja kuɗi daga wallet zuwa wallet kyauta ne, biyan kuɗin ɗan kasuwa yana cin 0.8% tare da iyakar 5 USD, sannan 'yan kasuwar Mini Program suna biyan 1%.

Ku duba ko ana samunsa a inda kuke kafin dogaro da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu ba, an cire ZEC daga jerin masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma an samu tangarda ga sabis a EEA ƙarƙashin MiCA.

**An tantance na ƙarshe:** 2026-07-29

## Ba a sake karɓar ZEC

An taɓa lissafa waɗannan biyun a nan. An duba jerin kuɗaɗen da kowane mai samar da sabis ya wallafa a shafinsa kai tsaye a 29 Yuli 2026, kuma Zcash ba ya cikin jerin dukkansu.

**CoinPayments** bai lissafa ZEC a jerin kuɗaɗen v2, tsohon jerinsa, ko API ɗin kuɗaɗen da ake karɓa a yanzu ba, kuma yanzu labarin Zcash yana tura mai karatu zuwa shafin gida.

**CoinGate** bai lissafa ZEC a shafin kuɗaɗen da yake tallafawa ko a API ɗinsa na jama'a ba. Ba a sanar da cire shi daga jerin ba, don haka ba a san dalili da kwanan wata ba.

Idan ɗayansu ya dawo da Zcash, ku sake saka shi tare da sabon kwanan wata na tantancewa.

## Kula da ingancin wannan shafi

Tallafin kuɗaɗen sirri yana canzawa, saboda haka ingancin wannan shafi ya danganta da lokacin tantancewa na ƙarshe. Lokacin da kuke sake duba shi:

1. Ku duba jerin kuɗaɗen mai samar da sabis ko API ɗinsa. Jerin wasu ɓangarori ya tsufa ga duka masu sarrafa biyan kuɗin da aka cire a sama.
2. Ku duba irin adireshoshin Zcash da ake tallafawa. “Yana tallafa wa Zcash” yawanci yana nufin adireshoshin karɓar kuɗi na bayyane kawai.
3. Ku sabunta ranar tantancewa a teburin da kuma a sashen mai samar da sabis ɗin.
