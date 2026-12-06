<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Masu sarrafa biyan kuɗi na Zcash Payment

Hanyoyin karɓar ZEC a matsayin ɗan kasuwa, an gwada su gefe da gefe. An tabbatar da kowane zaɓi ta hanyar duba shafin mai samar da sabis da API ɗinsa a **29 Yuli 2026**, ban da Zcash Payment Service, wanda aka ƙara a **1 Nuwamba 2026**.

Tallafin kadarorin sirrin kudi yana canzawa akai-akai, don haka kowace jere tana ɗauke da ranar da aka tabbatar da ita. Idan kuna karanta wannan bayan watanni, ku duba shafin mai samar da sabis kafin ku haɗa shi.

<div class="processor-table">

| Mai sarrafa biyan kuɗi | Riƙe kuɗi | ZEC masu kariya ta sirri | Gudanarwa da kanku | Kudin sarrafa mu'amalar ɗan kasuwa | Yankuna / KYC | An tabbatar |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Ba ya riƙe kuɗi | Eh, Orchard ta Unified Addresses | Eh, buɗaɗɗen tushe | 1% kan kowane biyan kuɗi, kyauta idan kun gudanar da shi da kanku | Babu KYC, ba a bayyana yankuna ba | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Ba ya riƙe kuɗi, viewing key kawai | Eh, masu kariya ta sirri kawai (Sapling, Orchard, UA) | Eh, buɗaɗɗen tushe | Babu, ku ne kawai kuke biyan kuɗin sadarwar | Duniya baki ɗaya, babu KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Ba ya riƙe kuɗi, incoming viewing key kawai | Eh, masu kariya ta sirri kawai (Sapling da Orchard) | Eh, ana iya gudanarwa da kanku kawai, buɗaɗɗen tushe | Babu, ku ne kawai kuke biyan kuɗin sadarwar | Babu buƙatar asusu ko KYC | 2026-11-01 |
| [ZGo](https://zgo.cash/) | Ba ya riƙe kuɗi | Eh, Sapling da Orchard | A'a, sabis ne da ake karɓa daga wajen kamfani | Zaman amfani da aka biya tun farko, ba a wallafa farashi ba | Ba a bayyana batun KYC ko yankuna ba | 2026-07-29 |
| [Flexa](https://flexa.co/) | Abokin ciniki ne ke riƙe kuɗinsa, ɗan kasuwa yana karɓa da kuɗin fiat | Abokin ciniki yana kashe kuɗin masu kariya ta sirri, ba a bayyana ɓangaren karɓa ba | A'a | 1% kan kowane biyan kuɗi | Amurka da ƙasashe 37 na SEPA, ba a tabbatar da ZEC a EU ba | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Ba ya riƙe kuɗi ta tsohuwa | A'a, adireshin bayyane ga jama'a kawai | A'a | 0.5%, ko 1% idan aka yi musayar kuɗi | Duniya baki ɗaya sai inda aka hana, ba a buƙatar KYC don farawa | 2026-07-29 |
| [Plisio — an dakatar da biyan kuɗi](https://plisio.net/) | Yana riƙe kuɗi, duk da tallatawar da yake yi | Ba a bayyana ba | A'a | 0.5% na API, 1.5% na White Label | Babu KYC don karɓa | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Yana riƙe kuɗi, a wajen blockchain | A'a, ana ƙin ajiyar kuɗin masu kariya ta sirri | A'a | Kyauta tsakanin wallet, 0.8% na fitar da kuɗi | An takaita bisa ƙasa, an cire ZEC daga kasuwanni a FR, ES, IT, PL | 2026-07-29 |

</div>

### Ma'anar ginshiƙan

**Riƙe kuɗi** yana nuna ko mai sarrafa biyan kuɗi yana riƙe da ZEC. Rashin riƙe kuɗi yana nufin yana shiga wallet ɗin da kuke sarrafawa.

**ZEC masu kariya ta sirri** yana nuna ko za a iya tura muku kuɗi cikin pool mai kariya ta sirri. Bayyane ga jama'a kawai yana nufin ana iya ganin adadin da adireshoshin a bainar jama'a a kan sarkar tubalan.

**Gudanarwa da kanku** yana nuna ko za ku iya tafiyar da manhajar da kanku ba tare da kamfani a tsakiya ba.

**Kudin sarrafa mu'amalar ɗan kasuwa** bai haɗa da kuɗin sadarwar Zcash ba, wanda wani zai biya a kowane hali.

Idan mai samar da sabis bai wallafa wani bayani ba, za a ce “ba a bayyana ba” ko “ba a rubuta ba” maimakon a yi hasashe. Wannan ba daidai yake da “babu” ba.

### Wanne za ku zaɓa

Don samun sirrin kudi da iko sosai, ku yi amfani da **BTCPay Server**, **CipherPay** da za ku gudanar da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba a shafinku. Dukkansu suna amfani da masu kariya ta sirri, buɗaɗɗen tushe ne, kuma ba sa riƙe muku kuɗi.

Don karɓar biyan kuɗi a shago maimakon yanar gizo, ku yi amfani da **Flexa**.

Don amfani da ƙofar biyan kuɗi ta kamfani da ake karɓa daga wajensa, wadda ke karɓar biyan kuɗin bayyane ga jama'a, ku yi amfani da **NOWPayments**. **Plisio** ya dakatar da biyan kuɗi (duba sanarwar da aka yi wa kwanan wata a sashen bayanin sa), don haka kada ku zaɓe shi a yanzu.

Abu ɗaya da ya dace a sake jaddadawa: mai sarrafa biyan kuɗi da ke karɓar na bayyane ga jama'a kawai yana wallafa adadin da adireshin karɓar kuɗi na kowane biyan kuɗi a kan sarkar tubalan. Kuma da duk wani mai sarrafa biyan kuɗi na kamfani da ba ya riƙe kuɗi, kuna ba shi viewing key ɗinku, saboda haka kamfanin na iya ganin biyan kuɗinku ko da ba zai iya kashe kuɗin ba. Gudanarwa da kanku ita ce kawai hanyar guje wa hakan.

<div class="processor-note">

**Gargadin sabis na ZGo, 29 Yuli 2026.** Backend na ZGo a api.zgo.cash ya mayar da HTTP 503 a kowane endpoint yayin da ake duba wannan shafi. Ba a watsar da aikin ba, kuma mai kula da shi ya kasance mai aiki a cikin al'umma a wannan watan, amma ku tabbatar sabis ɗin yana aiki kafin ku dogara da shi.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="Tambarin CipherPay" class="processor-logo" />
- **Nau'in Tallafi**: Mai kariya ta sirri (Orchard, ta Unified Addresses)
- **Bayani**: Karɓi Zcash cikin mintuna, ba ya riƙe kuɗi, babu bayanan mai saye, babu mai shiga tsakani.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="Tambarin CipherPay" width="200" hidden />

Kuna ba CipherPay viewing key na kallo kawai, don haka biyan kuɗi yana tafiya kai tsaye zuwa wallet ɗinku kuma ba ya taɓa riƙe kuɗi. Yana amfani da sabon adireshin karɓar kudi ga kowane rasit.

Masu kariya ta sirri Orchard kawai. Babu tallafin Sapling ko adireshoshin bayyane ga jama'a, duk da cewa README na ma'ajiyar lamba ya ambaci Sapling.

Kudin sa 1% ne kan kowane biyan kuɗi, kuma babu komai kwata-kwata idan kun gudanar da shi da kanku. Dukkan manhajar buɗaɗɗen tushe ce, a matsayin binary na Rust tare da SQLite ko kuma image na Docker. Babu KYC, kuma masu saye ba sa buƙatar asusu.

Haɗin kai sun haɗa da Shopify, WooCommerce, REST API, checkout da ake karɓa daga wajen kamfani, hanyoyin biyan kuɗi, da QR na biyan kuɗi a mutum.

Akwai abubuwa biyu da ya kamata ku yi la'akari da su. An ƙaddamar da shi a Fabrairu 2026 kuma ba a wallafa binciken tsaro ba. Kuma a matakin sabis ɗin kamfani, mai gudanarwa yana riƙe da viewing key ɗinku, don haka yana iya ganin biyan kuɗinku. Gudanarwa da kanku yana kawar da wannan. Biyan kuɗin masu kariya ta sirri ba za a iya soke su ba, don haka don mayar da kuɗi dole mai saye ya ba ku adireshi.

**An tabbatar da ƙarshe:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="Tambarin BTCPay Server" class="processor-logo" />
- **Nau'in Tallafi**: Masu kariya ta sirri kawai (Sapling, Orchard, Unified Address)
- **Bayani**: BTCPay Server manhajar sarrafa biyan kuɗin cryptocurrency ce mai buɗaɗɗen tushe da ake gudanarwa da kanta.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="Tambarin BTCPay Server" width="200" hidden />

Wannan shi ne zaɓi mafi ƙarfi wajen kula da kuɗi. Backend ɗin wallet ɗinsa yana da damar kallo kawai kuma ba ya riƙe seed ko mabuɗin sirri, don haka ko da an kutsa cikin server ba za a iya kashe kuɗinku ba.

Masu kariya ta sirri kawai, yana tallafa wa Sapling, Orchard da Unified Addresses. Babu madadin adireshin bayyane ga jama'a, don haka kada ku tsara amfani da shi.

Don girka shi kuna buƙatar cokali mai yatsu na btcpay-zcash Docker a reshen feat/zec, tare da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. Ta tsohuwa yana magana da lightwalletd na nesa, ko kuma kuna iya tafiyar da Zebra da lightwalletd da kanku.

Wani ƙuntatawa da ya kamata ku sani: plugin ɗin yana amfani da wallet Zcash guda ɗaya ga duk shagunan da ke kan instance, don haka kada ku gudanar da shi a server ɗin da kuke rabawa da wasu. Ana aiki kan wallet na kowane shago.

Babu kudin amfani da manhajar. Za ku biya kuɗin sadarwar Zcash da duk kuɗin hosting ɗinku.

**An tabbatar da ƙarshe:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Nau'in Tallafi**: Masu kariya ta sirri kawai (Sapling da Orchard)
- **Bayani**: Manhajar sarrafa Zcash payment ce kyauta da ɗan kasuwan yanar gizo zai gudanar da kansa, a matsayin container na Docker ko a saka cikin manhaja a matsayin crate na Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Manhajar sarrafa biyan kuɗi ce kyauta mai buɗaɗɗen tushe (MIT), wadda Andrew Arnott ya ƙirƙira, wanda ya riga ya yi amfani da ita wajen karɓar biyan kuɗi na ainihi a cikin manhajarsa.

Tana riƙe incoming viewing key kawai (UIVK). Tana iya ganin biyan kuɗi ya iso amma ba za ta iya kashe su ba, don haka ko da an kutsa cikin server ba za a iya motsa kuɗinku ba. Mabuɗin yana nan a kan server ɗinku, don haka babu wani kamfani da ke ganin biyan kuɗinku.

Kowane checkout yana samun sabon unified address mai masu karɓar Sapling da Orchard, babu mai bayyane ga jama'a. Biyan kuɗi yana tafiya kai tsaye zuwa wallet ɗinku.

Babu kudin sarrafa mu'amala, babu asusu, kuma babu ma'aunin amfani. Za ku biya kuɗin sadarwar Zcash da na hosting ɗinku.

Ana iya gudanar da shi da kanku kawai: container na Docker guda ɗaya, ko crate na Rust a cikin manhajar da kuke gudanarwa yanzu. Yana karanta chain daga server na lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita shi yana buƙatar lamba, ba plugin ba. Shafinku yana neman adireshin biyan kuɗi da lambar QR daga sabis ɗin a lokacin checkout, sannan sabis ɗin yana sanar da shafinku lokacin da kuɗi suka iso ta saƙonnin webhook da aka sa hannu. Akwai abokin ciniki na npm don backend na JavaScript da TypeScript, da [shagon gwaji](https://github.com/nerdcash/zcash-payment-demo-store) mai buɗaɗɗen tushe da za ku kwaikwaya. Babu plugin na Shopify ko WooCommerce, don haka kuna buƙatar ikon sarrafa lambar shafinku, ko mai habbaka manhaja mai ikon yin hakan.

Abubuwan da ya kamata a yi la'akari da su. Sabon abu ne: an fara ma'ajiyar lambar a Yuni 2026, abokin cinikin npm yana kan sigar 0.1, har yanzu ba a yi wa wani sakin manhajar alama ba, kuma ba a wallafa binciken tsaro ba. API ɗinsa ba shi da tsarin shiga nasa, don haka ku ajiye shi a cibiyar sadarwa mai zaman kanta kuma kada ku buɗe shi ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi dole mai saye ya ba ku adireshi.

**An tabbatar da ƙarshe:** 2026-11-01

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="Tambarin ZGo" class="processor-logo" />
- **Nau'in Tallafi**: Mai kariya ta sirri (Sapling da Orchard)
- **Bayani**: ZGo dandali ne na biyan kuɗi ta lantarki wanda ke tura kuɗi kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wasu ɓangarori na uku ba.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="Tambarin ZGo" width="200" hidden />

Na'urar karɓar biyan kuɗi ce da kuke gudanarwa a browser, don haka laptop, tablet ko waya za ta zama wurin biyan kuɗi. Akwai kuma plugin na WooCommerce da REST API. Vergara Technologies ne ya ƙirƙire shi, kuma Zcash Community Grants ne ya ba shi kuɗi, har da sauyawa daga zcashd zuwa Zebra.

Kuɗi yana tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinku, ba tare da wani a tsakiya ba.

Yana amfani da masu kariya ta sirri, yana tallafa wa Sapling da Orchard ta Unified Addresses, kuma yana bin ƙa'idar ZIP 321. Babu wata majiya ta yanzu da ke cewa yana sarrafa adireshoshin bayyane ga jama'a, don haka wannan shafi ba ya sake da'awar cewa yana yi.

Ba za ku iya gudanar da shi da kanku da gaske ba. ZGo ne ke gudanar muku da kayayyakin more rayuwa na Zcash kuma bai wallafa jagorar turawa ba. Ana samun lambar tushe a Git server na mai kula da aikin, ko da yake kwafin GitLab da mutane suka fi samu tsohon madubi ne na 2022.

Ba kyauta ba ne. ZGo na sayar da zaman amfani da aka biya tun farko kuma yana buƙatar zaman Pro don WooCommerce, amma a halin yanzu ba a iya shiga shafin farashi, don haka ba a ambaci wani adadi a nan ba.

**An tabbatar da ƙarshe:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Tambarin Flexa" class="processor-logo" />
- **Nau'in Tallafi**: Abokin ciniki yana kashe kuɗin masu kariya ta sirri, ba a bayyana ɓangaren karɓa ba
- **Bayani**: Flexa hanyar sadarwar biyan kuɗi ce da ke ba abokan ciniki damar kashe kadarorin dijital, har da Zcash, a shagunan sayarwa daga wallet ɗin da suke sarrafawa.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Tambarin Flexa" width="200" hidden />

Flexa ba ƙofar checkout ba ce, don haka ba madadin sauran zaɓukan nan ba ce. Abokin ciniki yana buɗe wallet mai kunna Flexa kamar Zodl, ya nuna lamba ta amfani sau ɗaya, shagon kuma ya duba ta. Babu rasitin biyan kuɗi na ZEC ko plugin na ciniki ta yanar gizo.

Abokin ciniki yana riƙe da kuɗinsa har zuwa lokacin biya. A matsayinku na ɗan kasuwa, ba za ku taɓa karɓar ZEC ba. Flexa yana biya ku da kuɗin da kuka zaɓa, don haka su ne ke kula da ɓangaren crypto.

Sanarwar Flexa da kanta ta bayyana haɗin Zcash a matsayin biyan kuɗi da masu kariya ta sirri ZEC. Ba a wallafa inda Flexa ke karɓar kuɗi ba.

Kudin sarrafa mu'amalar shi ne 1% kan kowane biyan kuɗi, har da musayar kuɗi da riƙe kuɗi ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka, kuma tun Yuli 2026 a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko za a iya kashe ZEC musamman a Turai ba.

**An tabbatar da ƙarshe:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="Tambarin NOWPayments" class="processor-logo processor-logo-wide" />
- **Nau'in Tallafi**: Bayyane ga jama'a kawai
- **Bayani**: NOWPayments ƙofar biyan kuɗin crypto ce da ke sauƙaƙa wa 'yan kasuwa karɓar Zcash payments da gudummawa.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="Tambarin NOWPayments" width="200" hidden />

Babu tallafin masu kariya ta sirri. Takardunsu suna gaya muku ku saita adireshin bayyane ga jama'a don Zcash, kuma ZEC ne kaɗai kuɗin da suka ware haka. Ana iya ganin kowane biyan kuɗin da kuka karɓa a bainar jama'a a kan sarkar tubalan.

Ba ya riƙe kuɗi ta tsohuwa. Tambayoyinsu da ake yawan yi sun ce ba sa adana kuɗi kuma ba sa riƙe mabuɗan sirri. Akwai zaɓin ma'aunin kuɗin da ake riƙewa, don haka ku duba saitunan asusunku idan kuna son tabbatarwa.

Kudin sarrafa mu'amala shi ne 0.5% na biyan kuɗi kai tsaye, ko 1% na biyan kuɗin kuɗi da yawa, na ƙayyadadden farashi, ko na “mai amfani ya biya kuɗin sarrafa mu'amala”, ban da kuɗin sadarwa.

Ana samunsa a duniya baki ɗaya sai inda doka ta hana. Ba kwa buƙatar KYC don fara karɓar kuɗin crypto, sai dai don cire kuɗin fiat.

**An tabbatar da ƙarshe:** 2026-07-29

---

## [Plisio](https://plisio.net/) <img src="/content-images/plisio-wordmark.png" alt="Tambarin Plisio" class="processor-logo processor-logo-wide" />

> **An dakatar da biyan kuɗi — an duba 12 Nuwamba 2026.** Plisio's [shafin farko](https://plisio.net/) ya ce an dakatar da shigowa da fitar da biyan kuɗi na ɗan lokaci yayin da ake aikin dawo da su. Ku tuntuɓi mai samar da sabis kafin ku aika kuɗi. Shafinsa na musamman game da Zcash a halin yanzu yana mayar da 404; wannan ba ya tabbatar da cewa an cire ZEC daga jerin kuɗin da yake karɓa ba. An sake duba bayanan kuɗin sarrafa mu'amala, riƙe kuɗi da tallafin adireshi a ƙarshe a 29 Yuli 2026, kuma ba a sake tabbatar da su ba.

- **Nau'in Tallafi**: Bayyane ga jama'a (ba a rubuta ba)
- **Bayani**: Plisio ƙofar biyan kuɗi ce ta cryptocurrency da ta lissafa tallafin Zcash. A halin yanzu an dakatar da sarrafa biyan kuɗi; duba sanarwar da aka yi wa kwanan wata a sama.
- **URL**: [Plisio](https://plisio.net/)
<img src="/content-images/plisio-wordmark.png" alt="Tambarin Plisio" width="200" hidden />

Ku ɗauke shi a matsayin mai riƙe kuɗi. Tallan Plisio yana kiransa wanda ba ya riƙe kuɗi, amma shafukan taimakonsa na kansa sun bayyana ma'aunin kuɗin da ake riƙewa a dandalin, ajiyar sanyi da tsarin cire kuɗi. Ba a iya tabbatar da ikirarin cewa ba ya riƙe kuɗi ba.

Plisio bai taɓa bayyana irin adireshoshin Zcash da yake amfani da su ba, don haka ku ɗauka na bayyane ga jama'a ne har sai an tabbatar da akasin haka.

Wallet ɗin kyauta ne, gateway da API suna karɓar 0.5%, White Label kuma 1.5%. White Label sake sanya wa sabis ɗin da ake karɓa daga wajensu suna ne, ba gudanarwa da kanku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka takaita ba.

**An tabbatar da ƙarshe:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Tambarin Binance Pay" class="processor-logo" />
- **Nau'in Tallafi**: Bayyane ga jama'a kawai, ana ƙin ajiyar kuɗin masu kariya ta sirri
- **Bayani**: Binance Pay dandali ne na biyan kuɗin cryptocurrency wanda ke tallafa wa Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Tambarin Binance Pay" width="200" hidden />

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin masu kariya ta sirri. Wannan ƙin karɓar ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana riƙe duk kuɗi. Biyan kuɗi yana tafiya a wajen blockchain tsakanin wallet na Binance Pay, kuma kuna buƙatar asusun Binance da aka tantance.

Canja kuɗi tsakanin wallet kyauta ne, fitar da kuɗin ɗan kasuwa yana karɓar 0.8% har zuwa iyakar 5 USD, kuma 'yan kasuwar Mini Program suna biyan 1%.

Ku duba samuwarsa a wurinku kafin ku dogara da shi. Ba a bayar da Binance Pay a wasu ƙasashe da masana'antu, an cire ZEC daga masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma an samu matsala da sabis a EEA ƙarƙashin MiCA.

**An tabbatar da ƙarshe:** 2026-07-29

---

### Ba a sake karɓar ZEC

An taɓa lissafa waɗannan biyun a nan. An duba jerin kuɗin da kowane mai samar da sabis yake bayarwa kai tsaye a 29 Yuli 2026, kuma Zcash ya ɓace daga duka biyun.

**CoinPayments** ba ya lissafa ZEC a jerin kuɗin v2, jerin tsoho, ko API ɗin kuɗin da yake bayarwa kai tsaye, kuma labarinsa na Zcash yanzu yana tura zuwa shafin farko.

**CoinGate** ba ya lissafa ZEC a shafinsa na kuɗin da yake tallafawa ko a API ɗinsa na jama'a. Ba a sanar da cirewar ba, don haka ba a san dalili ko ranar ba.

Idan ɗayansu ya sake karɓar Zcash, ku sake saka shi tare da sabon ranar tabbatarwa.

### Kiyaye daidaiton wannan shafi

Tallafin kuɗin sirrin kudi yana canzawa, don haka ingancin wannan shafi ya dogara da lokacin bincikensa na ƙarshe. Idan za ku sake duba shi:

1. Ku duba jerin kuɗin ko API na mai samar da sabis kai tsaye. Jerin ɓangare na uku sun tsufa ga duka masu sarrafa biyan kuɗin da aka cire a sama.
2. Ku duba irin adireshoshin Zcash da ake tallafawa. “Yana tallafa wa Zcash” yawanci yana nufin adireshoshin bayyane ga jama'a kawai.
3. Ku sabunta ranar tabbatarwa a teburin da kuma sashen mai samar da sabis ɗin.
