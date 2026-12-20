<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Payment Masu sarrafa biyan kuɗi

Hanyoyi takwas na karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An duba kowannensu ta shafin mai bayar da sabis da API nasa a **29 Yuli 2026**. Tallafin kuɗaɗen sirri yana sauyawa akai-akai, don haka ku tabbatar a shafin mai bayar da sabis kafin ku haɗa shi.

## Wanne za a zaɓa

Don samun mafi girman sirrin kudi da iko, ku yi amfani da **BTCPay Server**, **CipherPay** da kuke gudanarwa da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba a shafinku. Dukkansu masu kariya ta sirri ne, buɗaɗɗen tushe ne, kuma ba sa riƙe muku kuɗi.

Don karɓar biyan kuɗi a shago maimakon kan layi, ku yi amfani da **Flexa**.

Don hanyar biyan kuɗi ta yanar gizo da ake gudanarwa a madadinku, inda biyan kuɗi na bayyane ga jama'a ya dace, ku yi amfani da **NOWPayments**. **Plisio** ya dakatar da biyan kuɗi (duba sanarwar da aka yi wa kwanan wata a shigarwarsa a ƙasa), don haka kada ku zaɓe shi a yanzu.

Abin lura da ya kamata a maimaita: duk wani mai sarrafa biyan kuɗi da ke aiki da bayyane kawai yana wallafa adadin kowane biyan kuɗi da adireshoshin a kan sarkar tubalan. Kuma ga duk wani mai sarrafa biyan kuɗi na yanar gizo wanda ba ya kula da kuɗin, kuna ba da viewing key ɗinku, don haka kamfanin yana iya ganin biyan kuɗinku ko da yake ba zai iya kashe su ba. Gudanar da tsarin da kanku ita ce kaɗai hanyar kauce wa hakan.

**Gargadin sabis na ZGo, 29 Yuli 2026.** Backend ɗin ZGo a api.zgo.cash ya mayar da HTTP 503 a kowane endpoint yayin da ake duba wannan shafi. Ba a watsar da aikin ba, kuma mai kula da shi ya yi aiki a cikin al'umma a wannan watan, amma ku tabbatar sabis ɗin yana aiki kafin ku dogara da shi.

## Kwatanta zaɓuɓɓukan

[[

### Yadda ake karanta katunan

- **Kulawa da kuɗi** yana nuna ko mai sarrafa biyan kuɗi yana riƙe da ZEC ɗinku. Idan ba ya kula da kuɗin, yana zuwa wallet ɗin da kuke iko da shi.
- **ZEC mai kariya ta sirri** yana nuna ko za a iya biya ku cikin pool mai kariya ta sirri. Bayyane kawai yana nufin ana wallafa adadin da adireshoshin ga jama'a a kan sarkar tubalan.
- **Gudanar da kai** yana nuna ko za ku iya gudanar da manhajar da kanku, ba tare da kamfani a tsakani ba.
- **Kudin ɗan kasuwa** bai haɗa da Zcash na sarkar ba, waɗanda wani ke biya a kowane yanayi.

Idan mai bayar da sabis bai wallafa wani bayani ba, shigarwar za ta ce …ba a bayyana ba… ko …ba a rubuta ba… maimakon yin zato. Wannan ba daidai yake da …babu… ba.

## [CipherPay](https://www.cipherpay.app)

*Karɓar Zcash cikin mintuna, ba tare da kula da kuɗi ba, babu bayanan mai saye, babu mai shiga tsakani.*

Kuna ba CipherPay maɓallin duba kawai, don haka biyan kuɗi yana zuwa kai tsaye cikin wallet ɗinku kuma ba ya riƙe kuɗi. Yana amfani da sabon adireshin karbar kudi ga kowane daftarin biyan kuɗi.

Orchard kawai. Babu Sapling ko tallafin bayyane, duk da cewa README na ma'ajiyar lamba ya ambaci Sapling.

Kudin sa shi ne 1% kan kowane biyan kuɗi, kuma babu komai idan kun gudanar da shi da kanku. Dukkan manhajar buɗaɗɗen tushe ce, a matsayin binary na Rust mai amfani da SQLite ko hoton Docker. Babu KYC, kuma masu saye ba sa buƙatar asusu.

Haɗaɗɗu sun haɗa da Shopify, WooCommerce, REST API, shafin biyan kuɗi da ake gudanarwa a madadinku, hanyoyin biyan kuɗi, da QR na biyan kuɗi kai tsaye.

Akwai abubuwa biyu da ya kamata ku yi la'akari da su. An ƙaddamar da shi a Fabrairu 2026 kuma ba a wallafa binciken tsaro ba. A matakin sabis ɗin da ake gudanarwa a madadinku, mai gudanarwa yana riƙe da viewing key ɗinku, don haka yana iya ganin biyan kuɗinku. Gudanar da shi da kanku yana kawar da hakan. Biyan kuɗi masu kariya ta sirri ma ba sa juyawa, don haka don mayar da kuɗi sai mai saye ya ba ku adireshin karbar kudi.

**An tabbatar da ƙarshe:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server manhaja ce mai buɗaɗɗen tushe da ake gudanarwa da kanku don sarrafa biyan kuɗin cryptocurrency.*

Wannan shi ne zaɓi mafi ƙarfi ta fuskar kula da kuɗi. Backend ɗin wallet ɗinta na duba kawai ne, kuma ba ya riƙe seed ko maɓallin sirri, don haka ko da an kutsa cikin uwar garke ba za a iya kashe kuɗinku ba.

Mai kariya ta sirri kawai, yana tallafa wa Sapling, Orchard da Unified Addresses. Babu madadin bayyane, don haka kada ku tsara amfani da shi.

Don girka shi kuna buƙatar cokali mai yatsu na btcpay-zcash Docker a reshen feat/zec, tare da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. A tsarin farko yana haɗuwa da lightwalletd na nesa, ko kuma kuna iya gudanar da Zebra da lightwalletd da kanku.

Ɗaya daga cikin iyakokin da ya kamata ku sani shi ne: plugin ɗin yana amfani da wallet ɗaya na Zcash ga dukkan shagunan da ke kan instance ɗaya, don haka kada ku gudanar da shi a kan sabar da ake rabawa. Ana aiki kan wallet na kowane shago.

Babu kudin manhajar. Kuna biyan Zcash na sarkar da duk kuɗin masaukin yanar gizo.

**An tabbatar da ƙarshe:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Manhajar sarrafa Zcash payment kyauta ce, ana gudanar da ita da kanku don ƴan kasuwar kan layi, a matsayin akwati na Docker ko kuma a saka ta a manhaja a matsayin crate na Rust.*

Manhajar sarrafa biyan kuɗi ce ta buɗaɗɗen tushe (MIT) kyauta, Andrew Arnott ne ya gina ta, kuma tuni yana amfani da ita wajen karɓar biyan kuɗi na gaske a manhajarsa.

Abin da take riƙewa kawai shi ne maɓallin duba kuɗin shiga (UIVK). Tana iya ganin biyan kuɗi sun iso amma ba za ta iya kashe su ba, don haka ko da an kutsa cikin uwar garke ba za a iya motsa kuɗinku ba. Maɓallin yana nan a uwar garkenku, saboda haka babu kamfani da zai ga biyan kuɗinku.

Kowane wurin biyan kuɗi yana samun sabon adireshi na bai ɗaya mai karɓar Sapling da Orchard, ba tare da na bayyane ba. Biyan kuɗi yana zuwa kai tsaye cikin wallet ɗinku.

Babu kuɗi, babu asusu kuma babu ma'aunin amfani. Kuna biyan Zcash na sarkar da kuɗin masaukin yanar gizo.

Ana gudanar da ita da kanku kawai: akwati ɗaya na Docker, ko crate na Rust a cikin manhajar da kuke gudanarwa tuni. Tana karanta chain daga uwar garken lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita ta yana buƙatar lamba, ba kayan haɗi ba. Shafinku yana neman adireshin biyan kuɗi da lambar QR daga sabis ɗin a lokacin biyan kuɗi, sannan sabis ɗin ya sanar da shafinku lokacin da kuɗin ya iso ta saƙonnin webhook masu sa hannu. Akwai abokin ciniki na npm don backend na JavaScript da TypeScript, da kuma [shagon gwaji](https://github.com/nerdcash/zcash-payment-demo-store) mai buɗaɗɗen tushe da za ku iya kwaikwaya. Babu kayan haɗin Shopify ko WooCommerce, saboda haka kuna buƙatar ikon gyara lambar shafinku, ko mai habbaka manhaja da ke da wannan iko.

Abubuwan da ya kamata ku yi la'akari da su. Sabuwar manhaja ce: ma'ajiyar lambar ta fara ne a Yuni 2026, abokin ciniki na npm yana kan sigar 0.1, babu fitowar da aka yi wa alama tukuna, kuma ba a wallafa binciken tsaro ba. API ɗinta ba ta da hanyar shiga, don haka ku ajiye ta a kan hanyar sadarwa mai zaman kanta kuma kada ku buɗe ta ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi sai mai saye ya ba ku adireshin karbar kudi.

**An tabbatar da ƙarshe:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo dandali ne na biyan kuɗi na lantarki da ke aikawa kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wani ɓangare na uku a ciki ba.*

Na'urar karɓar kuɗi ce da kuke sarrafawa a burauza, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya za su zama wurin karɓar kuɗi. Akwai kuma kayan haɗin WooCommerce da REST API. Vergara Technologies ne suka gina ta, kuma Zcash Community Grants ne ya ba da tallafin kudi, har da sauyawa daga zcashd zuwa Zebra.

Kuɗi suna tafiya kai tsaye daga abokin ciniki zuwa wallet ɗinku, ba tare da wani a tsakani ba.

Mai kariya ta sirri ce, tana tallafa wa Sapling da Orchard ta Unified Addresses, kuma tana bin ZIP 321. Babu wani bayani na yanzu da ya ce tana sarrafa adireshoshin bayyane, don haka wannan shafi ba ya ƙara da'awar hakan.

Ba za ku iya gudanar da ita da kanku yadda ya kamata ba. ZGo ne ke gudanar da kayan aikin Zcash a madadinku, kuma bai wallafa jagorar girkawa ba. Tushen lambar yana a fili a uwar garken Git na mai kula da aikin, duk da cewa kwafin GitLab da mutane suka fi samu tsohon madubi ne na 2022.

Ba kyauta ba ce. ZGo na sayar da zaman da aka riga aka biya, kuma ana buƙatar zaman Pro don WooCommerce, amma a halin yanzu ba a iya samun shafin farashi, don haka ba a ambaci adadi a nan ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa cibiyar sadarwar biyan kuɗi ce da ke ba abokan ciniki damar kashe kadarorin dijital, har da Zcash, a shagunan sayarwa ta amfani da wallet ɗin da suke kula da kansu.*

Flexa ba hanyar biyan kuɗi ta yanar gizo ba ce, saboda haka ba swap ce ta sauran zaɓuɓɓukan nan ba. Abokin ciniki yana buɗe wallet mai tallafin Flexa kamar Zodl, ya nuna lambar amfani sau ɗaya, shagon kuma ya duba ta. Babu daftarin biyan kuɗi na ZEC ko kayan haɗin kasuwancin yanar gizo.

Abokin ciniki yana riƙe da kuɗinsa har sai lokacin biya. A matsayinku na ɗan kasuwa, ba ku taɓa karɓar ZEC ba. Flexa na biya ku a kuɗin da kuka zaɓa, don haka su ne ke kula da ɓangaren crypto.

Sanarwar Flexa da kanta ta bayyana haɗin Zcash a matsayin biyan kuɗi da ZEC masu kariya ta sirri. Ba a wallafa irin adireshin da Flexa ke karɓar kuɗi zuwa gare shi a ko'ina ba.

Kudin sa shi ne 1% kan kowane biyan kuɗi, tare da musanya da kula da kuɗi a ciki ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka, kuma tun Yuli 2026, a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko za a iya kashe ZEC musamman a Turai ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments hanyar biyan kuɗin crypto ce da ke bai wa 'yan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.*

Babu tallafin kariya ta sirri. Takardunsu na koyarwa sun ce a sa adireshin bayyane don Zcash, kuma ZEC ne kaɗai kuɗin da suka ambata haka. Ana wallafa kowane biyan kuɗin da kuka karɓa ga jama'a a kan sarkar tubalan.

Ba ya kula da kuɗi a tsarin farko. FAQ ɗinsu ya ce ba sa adana kuɗi kuma ba sa riƙe maɓallan sirri. Akwai zaɓin ma'aunin ajiya da suke kula da shi, don haka ku duba saitunan asusunku idan kuna buƙatar tabbatarwa.

Kudin sarrafawa shi ne 0.5% idan biyan kuɗin kai tsaye ne, ko 1% idan an yi amfani da kuɗaɗe da yawa, ƙayyadadden farashi, ko biyan kuɗin sarrafawa da mai amfani, tare da ƙarin kuɗin sarkar.

Ana samunsa a duniya sai inda doka ta hana. Ba kwa buƙatar KYC don fara karɓar crypto, sai dai don cire kuɗin fiat.

**An tabbatar da ƙarshe:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio hanyar biyan kuɗin cryptocurrency ce da ta taɓa lissafa tallafin Zcash. A halin yanzu an dakatar da sarrafa biyan kuɗi; duba sanarwar da aka yi wa kwanan wata a sama.*

> **An dakatar da biyan kuɗi — an duba 12 Nuwamba 2026.** Shafin Plisio[na farko](https://plisio.net/) ya ce an dakatar da kuɗin shiga da fitarwa na ɗan lokaci yayin da ake aikin maido da sabis. Ku tuntuɓi mai bayar da sabis kafin aika kuɗi. Shafinsa na musamman ga Zcash a halin yanzu yana mayar da 404; wannan ba ya tabbatar da cewa an cire ZEC daga jerin kuɗaɗen da ake tallafawa. An sake duba bayanan kudin sarrafawa, kula da kuɗi da tallafin adireshi a ƙarshe a 29 Yuli 2026, kuma ba a sake tabbatar da su ba.

Ku ɗauke shi a matsayin mai kula da kuɗi. Tallan Plisio ya kira shi mara kula da kuɗi, amma shafukan taimakonsa sun bayyana ma'aunin kuɗi da ake riƙewa a dandali, ajiyar sanyi da tsarin cire kuɗi. Ba a iya tabbatar da ikirarin rashin kula da kuɗi ba.

Plisio bai taɓa bayyana irin adireshin Zcash da yake amfani da shi ba, don haka ku ɗauka bayyane ne har sai an tabbatar da akasin haka.

Wallet ɗin kyauta ne, hanyar biyan kuɗi da API suna cin 0.5%, White Label kuma 1.5%. White Label sake fasalin sabis ɗinsu ne da ake gudanarwa a madadinku, ba gudanar da shi da kanku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka takaita ba.

**An tabbatar da ƙarshe:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay dandali ne na biyan kuɗin cryptocurrency da ke tallafa wa Zcash payments.*

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin masu kariya ta sirri. Wannan ƙin karɓa ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana kula da kuɗi gaba ɗaya. Ana motsa biyan kuɗi tsakanin wallet ɗin Binance Pay a wajen chain, kuma kuna buƙatar asusun Binance da aka tabbatar.

Canja kuɗi tsakanin wallet kyauta ne, fitar da kuɗin ɗan kasuwa yana cin 0.8% tare da iyakar 5 USD, masu ciniki na Mini Program kuma suna biyan 1%.

Ku duba ko ana samunsa a inda kuke kafin ku dogara da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu ba, an cire ZEC daga jerin ga masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma an samu tsaiko ga sabis a EEA saboda MiCA.

**An tabbatar da ƙarshe:** 2026-07-29

## Ba a ƙara karɓar ZEC

An taɓa lissafa waɗannan biyun a nan. An duba jerin kuɗaɗen kowane mai bayar da sabis a shafinsa kai tsaye a 29 Yuli 2026, kuma Zcash ya ɓace daga duka biyun.

**CoinPayments** ba ya lissafa ZEC a jerin kuɗaɗen v2, jerin tsoho, ko API ɗin kuɗaɗensa kai tsaye, kuma labarin Zcash yanzu yana turawa zuwa shafin farko.

**CoinGate** ba ya lissafa ZEC a shafinsa na kuɗaɗen da yake tallafawa ko a API ɗinsa na jama'a. Ba a sanar da cirewar ba, don haka ba a san dalili da kwanan wata ba.

Idan ɗayansu ya dawo da Zcash, ku sake saka shi tare da sabon kwanan tabbatarwa.

## Kula da daidaiton wannan shafi

Tallafin kuɗaɗen sirri yana canzawa, don haka ingancin wannan shafi ya dogara da lokacin da aka sake duba shi. Idan kuna sabunta shi:

1. Ku duba jerin kuɗaɗen mai bayar da sabis ko API ɗinsa. Jerin wasu kamfanoni ya tsufa ga duka masu sarrafa biyan kuɗin da aka cire a sama.
2. Ku duba irin adireshin Zcash da ake tallafawa. …Yana tallafa wa Zcash… yawanci yana nufin adireshoshin bayyane kawai.
3. Ku sabunta kwanan tabbatarwa a tebur da kuma sashen mai bayar da sabis ɗin.
