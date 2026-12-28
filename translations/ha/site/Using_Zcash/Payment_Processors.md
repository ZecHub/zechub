<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Payment Masu sarrafa biyan kuɗi

Hanyoyin karɓar ZEC a matsayin ɗan kasuwa, an kwatanta su gefe da gefe. An bincika kowace zaɓi a shafin mai samar da sabis da API ɗinsa a **29 Yuli 2026**, ban da Zcash Payment Service, wanda aka ƙara a **1 Nuwamba 2026**, da PetraPay, wanda aka ƙara a **9 Disamba 2026**.

Tallafin kadarorin da ke ba da sirrin kudi yana canzawa akai-akai, don haka kowace jeri na ɗauke da ranar da aka tabbatar da ita. Idan kuna karanta wannan bayan watanni, ku duba shafin mai samar da sabis ɗin kafin ku haɗa shi.

<div class="processor-table">

| Mai sarrafa biyan kuɗi | Kula da kadarori | ZEC mai kariya ta sirri | Gudanarwa da kanku | Kudin ɗan kasuwa | Yankuna / KYC | An tabbatar |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Ba ya kula da kadarori | Eh, Orchard ta Unified Addresses | Eh, lambar tushe a buɗe take | 1% kan kowane biyan kuɗi, kyauta idan kuna gudanar da shi da kanku | Babu KYC, ba a bayyana yankuna ba | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Ba ya kula da kadarori, viewing key kawai | Eh, mai kariya ta sirri kawai (Sapling, Orchard, UA) | Eh, lambar tushe a buɗe take | Babu, kuɗin hanyar sadarwa kawai kuke biya | A duk duniya, babu KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Ba ya kula da kadarori, incoming viewing key kawai | Eh, mai kariya ta sirri kawai (Sapling da Orchard) | Eh, sai kun gudanar da shi da kanku, lambar tushe a buɗe take | Babu, kuɗin hanyar sadarwa kawai kuke biya | Babu asusu, babu KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Ba ya kula da kadarori | Eh, Orchard kawai, sabon adireshi ga kowane biyan kuɗi | Eh, lambar tushe a buɗe take (MIT) | Babu kuɗin ɗan kasuwa, ƙiyasin abokin ciniki ya haɗa da kuɗin swap | Babu asusu, babu KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Ba ya kula da kadarori | Eh, Sapling da Orchard | A'a, sabis ne da ake gudanarwa a wani wuri | Zaman da aka biya tun da farko, ba a wallafa farashi ba | Ba a bayyana ko ana buƙatar KYC ba, ba a bayyana yankuna ba | 2026-07-29 |
| [Flexa](https://flexa.co/) | Abokin ciniki ne ke kula da kadarorinsa, ɗan kasuwa yana karɓar kuɗin fiat | Abokin ciniki yana biya daga rukunin da ke da kariya ta sirri, ba a bayyana ɓangaren karɓa ba | A'a | 1% kan kowane biyan kuɗi | Amurka da ƙasashe 37 na SEPA, ba a tabbatar da ZEC a EU ba | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Ba ya kula da kadarori a yanayin da aka saba | A'a, adireshoshin bayyane ga jama'a kawai | A'a | 0.5%, ko 1% idan aka yi musayar kuɗi | A duk duniya sai inda aka hana, babu KYC don farawa | 2026-07-29 |
| Plisio — an dakatar da biyan kuɗi, ba a iya isa ga shafin | Yana kula da kadarori, duk da abin da tallansa ke iƙirari | Ba a bayyana ba | A'a | 0.5% na API, 1.5% na White Label | Babu KYC don karɓa | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Yana kula da kadarori, a wajen sarkar tubalan | A'a, ana ƙin karɓar kuɗaɗen da aka tura daga rukunin da ke da kariya ta sirri | A'a | Kyauta tsakanin wallet zuwa wallet, 0.8% kan cire kuɗi | An takaita shi bisa ƙasa, an cire ZEC daga FR, ES, IT, PL | 2026-07-29 |

</div>

### Ma'anar ginshiƙan

**Kula da kadarori** na nufin ko mai sarrafa biyan kuɗin yana riƙe da ZEC ɗinku. Idan ba ya kula da kadarori, kuɗin yana zuwa wallet da kuke sarrafawa.

**ZEC mai kariya ta sirri** na nufin ko za a iya biya ku cikin rukunin da ke da kariya ta sirri. Bayyane ga jama'a kawai yana nufin adadin da adireshoshin suna bayyane a sarkar tubalan.

**Gudanarwa da kanku** na nufin ko za ku iya gudanar da manhajar da kanku ba tare da kamfani a tsakani ba.

**Kudin ɗan kasuwa** bai haɗa da kuɗin sarrafa mu'amalar hanyar sadarwar Zcash ba, waɗanda wani ne ke biya a kowane yanayi.

Idan mai samar da sabis bai wallafa wani bayani ba, jeri zai ce “ba a bayyana ba” ko “ba a rubuta ba” maimakon zato. Wannan ba daidai yake da “babu” ba.

### Wanne za a zaɓa

Don samun mafi yawan sirri da iko, ku yi amfani da **BTCPay Server**, **CipherPay** da kuke gudanarwa da kanku, ko **Zcash Payment Service** idan za ku iya ƙara ɗan lamba a shafinku. Dukkansu suna da kariya ta sirri, lambar tushe a buɗe take, kuma ba sa riƙe muku kuɗi.

Don karɓar biyan kuɗi a shago maimakon a yanar gizo, ku yi amfani da **Flexa**.

Don tashar biyan kuɗi da ake gudanarwa a wani wuri wadda za ta iya karɓar biyan kuɗi bayyane ga jama'a, ku yi amfani da **NOWPayments**. An dakatar da biyan kuɗi ta **Plisio**, kuma shafinta ba ya buɗewa yanzu (duba sanarwar da ke da kwanan wata a bayanin da ke ƙasa), don haka kada ku zaɓe ta.

Abu ɗaya mai muhimmanci da ya kamata a maimaita: mai sarrafa biyan kuɗi da ke karɓar bayyane ga jama'a kawai yana wallafa adadin da adireshin kowane biyan kuɗi a sarkar tubalan. Kuma idan kun yi amfani da duk wani mai sarrafa biyan kuɗi da ake gudanarwa a wani wuri kuma ba ya kula da kadarori, kuna ba da viewing key ɗinku, don haka kamfanin zai iya ganin biyan kuɗinku duk da cewa ba zai iya kashe kuɗin ba. Gudanar da shi da kanku ne kawai ke hana hakan.

<div class="processor-note">

**Gargadin sabis na ZGo, 29 Yuli 2026.** Backend na ZGo a api.zgo.cash ya dawo da HTTP 503 a duk wuraren ƙarshe yayin da ake duba wannan shafi. Ba a watsar da aikin ba, kuma mai kula da shi ya yi aiki a cikin al'umma a wannan watan, amma ku tabbatar sabis ɗin yana aiki kafin ku dogara da shi.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="Tambarin CipherPay" class="processor-logo" />
- **Nau'in tallafi**: Mai kariya ta sirri (Orchard, ta Unified Addresses)
- **Bayani**: Karɓi Zcash cikin mintuna, ba ya kula da kadarori, babu bayanan mai saye, babu mai shiga tsakani.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="Tambarin CipherPay" width="200" hidden />

Kuna ba CipherPay maɓalli na kallo kawai, don haka biyan kuɗi suna tafiya kai tsaye zuwa wallet ɗinku kuma ba ya taɓa riƙe kuɗi. Yana amfani da sabon adireshi ga kowane daftarin biyan kuɗi.

Orchard kawai. Babu tallafin Sapling ko na bayyane ga jama'a, duk da cewa README na wurin ajiyar lambar ya ambaci Sapling.

Kudin sa shi ne 1% kan kowane biyan kuɗi, kuma ba ya cin komai idan kuna gudanar da shi da kanku. An buɗe lambar tushe gaba ɗaya, ko a matsayin binary na Rust tare da SQLite ko kuma hoton Docker. Babu KYC, kuma masu saye ba sa buƙatar asusu.

Haɗe-haɗen sun haɗa da Shopify, WooCommerce, REST API, shafin biyan kuɗi da ake gudanarwa a wani wuri, hanyoyin biyan kuɗi, da QR na biyan kuɗi ido-da-ido.

Akwai abubuwa biyu da ya kamata a yi la'akari da su. An ƙaddamar da shi a Fabrairu 2026 kuma ba a wallafa binciken tsaro ba. Kuma a tsarin da ake gudanarwa a wani wuri, mai gudanarwa yana riƙe da viewing key ɗinku, don haka yana iya ganin biyan kuɗinku. Gudanar da shi da kanku yana kawar da wannan. Biyan kuɗin da ke da kariya ta sirri kuma ba za a iya soke su ba, don haka don mayar da kuɗi sai mai saye ya ba ku adireshi.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="Tambarin BTCPay Server" class="processor-logo" />
- **Nau'in tallafi**: Mai kariya ta sirri kawai (Sapling, Orchard, Unified Address)
- **Bayani**: BTCPay Server manhajar sarrafa biyan kuɗin kaddarar dijital ce mai buɗaɗɗen lambar tushe wadda ake gudanarwa da kanku.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="Tambarin BTCPay Server" width="200" hidden />

Wannan ce zaɓi mafi ƙarfi wajen kula da kadarori. Backend na wallet ɗinta na kallo kawai ne, ba ya riƙe seed ko maɓallin sirri, don haka ko da an kutsa cikin sabar ba za a iya kashe kuɗinku ba.

Mai kariya ta sirri kawai, tana tallafa wa Sapling, Orchard da Unified Addresses. Babu madadin bayyane ga jama'a, don haka kada ku yi shirin amfani da shi.

Don girka ta, kuna buƙatar cokali mai yatsu na btcpay-zcash Docker a reshen feat/zec, tare da viewing key da aka fitar daga wallet kamar Zkool ko Zingo. Ta tsohuwa, tana sadarwa da lightwalletd na nesa, ko kuma kuna iya gudanar da Zebra da lightwalletd da kanku.

Akwai iyaka guda da ya kamata ku sani: manhajar tana amfani da wallet Zcash guda ɗaya ga duk shagunan da ke kan wani samfurin sabar, don haka kada ku gudanar da ita a sabar da wasu ke amfani da ita. Ana aiki kan samar da wallet dabam ga kowane shago.

Manhajar kanta ba ta da kuɗin amfani. Kuna biyan kuɗin sarrafa mu'amalar hanyar sadarwar Zcash da duk kuɗin masaukin sabar.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Nau'in tallafi**: Mai kariya ta sirri kawai (Sapling da Orchard)
- **Bayani**: Manhajar sarrafa Zcash payment kyauta ce, ana gudanar da ita da kanku don 'yan kasuwar yanar gizo. Ana iya gudanar da ita a matsayin akwati na Docker ko kuma a saka ta a matsayin crate na Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Manhajar sarrafa biyan kuɗi ce kyauta mai buɗaɗɗen lambar tushe (MIT), Andrew Arnott ne ya gina ta, kuma ya riga ya yi amfani da ita wajen karɓar biyan kuɗi na gaske a manhajarsa.

Abin da take riƙewa kawai shi ne incoming viewing key (UIVK). Tana iya ganin biyan kuɗi suna shigowa amma ba za ta iya kashe su ba, don haka ko da an kutsa cikin sabar ba za a iya tura kuɗinku ba. Maɓallin yana nan a sabar ku, don haka babu kamfani da ke ganin biyan kuɗinku.

Kowane lokacin biyan kuɗi yana samun sabon unified address mai masu karɓar Sapling da Orchard, ba tare da na bayyane ga jama'a ba. Biyan kuɗi suna tafiya kai tsaye zuwa wallet ɗinku.

Babu kudin amfani, babu asusu, babu iyakar amfani da aka ƙayyade. Kuna biyan kuɗin sarrafa mu'amalar hanyar sadarwar Zcash da kuɗin masaukin sabar ku.

Sai an gudanar da ita da kanku: ko akwati ɗaya na Docker, ko crate na Rust a cikin manhajar da kuke gudanarwa yanzu. Tana karanta chain daga sabar lightwalletd da kuka zaɓa, don haka ba kwa buƙatar full node.

Saita ta na buƙatar rubuta lamba, ba manhaja-ƙari ba. Shafinku yana neman adireshin biyan kuɗi da lambar QR daga sabis ɗin lokacin biya, kuma sabis ɗin yana sanar da shafinku lokacin da kuɗin suka iso ta signed webhooks. Akwai abokin npm na backend na JavaScript da TypeScript, da shagon misali mai buɗaɗɗen lambar tushe na [demo store](https://github.com/nerdcash/zcash-payment-demo-store) da za ku iya kwafa. Babu manhaja-ƙarin Shopify ko WooCommerce, don haka kuna buƙatar ikon gyara lambar shafinku ko kuma mai habbaka manhaja da ke da shi.

Abubuwan da ya kamata a yi la'akari da su. Sabo ne: an fara wurin ajiyar lambar a Yuni 2026, abokin npm yana a sigar 0.1, babu wani sigar da aka yi wa alama tukuna, kuma ba a wallafa binciken tsaro ba. API ɗinsa ba shi da nasa hanyar shiga, don haka ku ajiye shi a cibiyar sadarwa mai zaman kanta kuma kada ku taɓa buɗe shi ga intanet. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi sai mai saye ya ba ku adireshi.

**An tabbatar da shi na ƙarshe:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Nau'in tallafi**: Mai kariya ta sirri kawai (Orchard)
- **Bayani**: Tashar biyan kuɗi ce da ba ta kula da kadarori. Abokan ciniki na iya biya da kaddarorin dijital sama da 190, ɗan kasuwa kuma yana karɓar ZEC mai kariya ta sirri.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Abokan ciniki suna biya da USDC, ETH, SOL, BTC ko wata kaddarar dijital, sannan swap na NEAR Intents yana aika ZEC mai kariya ta sirri zuwa wallet ɗinku. Abokan ciniki kuma za su iya biyan ZEC mai kariya ta sirri kai tsaye da QR na ZIP-321. PetraPay ya ce ba ya riƙe kuɗi ko maɓallai, kuma takardunsa da lambar tushe mai buɗaɗɗe (MIT) sun tabbatar da hakan.

Kuna ba shi tarin unified addresses daga wallet ɗinku, kuma kowane daftari ko shafin biyan kuɗi yana amfani da sabon adireshi. Ba ya taɓa neman viewing key. Yana karɓar adireshoshin da ke da mai karɓar Orchard kawai, kuma yana ƙin waɗanda ke da Sapling kawai ko na bayyane ga jama'a.

Kuna iya sayarwa ta daftari, hanyoyin biyan kuɗi da za a sake amfani da su, shafin biyan kuɗi da ake gudanarwa a wani wuri, maɓallin npm na “Biya da PetraPay”, REST API mai signed webhooks, ko manhajar biyan kuɗi ta Android mai buga rasit. Asusu maɓallai ne da aka samo daga jimlar kalmomi 12 da ake ajiyewa a burauza, don haka babu imel, kalmar sirri ko KYC. Haka kuma kuna iya gudanar da samfurinku da kanku.

Ɗan kasuwa yana karɓar ainihin adadin da aka nuna wajen biyan kuɗi. An haɗa kuɗin swap da na hanyar sadarwa a cikin ƙiyasin da abokin ciniki yake gani, kuma samfurin da ake gudanarwa a wani wuri na iya ƙara kuɗin dandali da ake nunawa a cikin ƙiyasin.

Abubuwan da ya kamata a yi la'akari da su. Sabo ne: an fara wurin ajiyar lambar a Satumba 2026, kuma kunshin npm yana a sigar 0.1.0. Ana iya ganin ɓangaren swap a kan chain ɗin mai biya da kuma a masanin NEAR Intents, amma mai karɓa mai kariya ta sirri da ake amfani da shi sau ɗaya yana hana a haɗa biyan kuɗinku da juna. README ɗinsa ya ce an gwada daidaita biyan kuɗi na Orchard da ƙiyasin farashi na ainihi, amma ba a gwada biyan kuɗi daga farko zuwa ƙarshe da kuɗi a ciki ba tukuna. Ba a wallafa binciken tsaro ba. Kuma kamar kowane biyan kuɗi mai kariya ta sirri, don mayar da kuɗi sai mai saye ya ba ku adireshi.

**An tabbatar da shi na ƙarshe:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="Tambarin ZGo" class="processor-logo" />
- **Nau'in tallafi**: Mai kariya ta sirri (Sapling da Orchard)
- **Bayani**: ZGo dandali ne na biyan kuɗi ta na'ura mai lantarki wanda ke aika kuɗi kai tsaye daga abokin cinikinku zuwa gare ku, ba tare da wani ɓangare na uku ba.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="Tambarin ZGo" width="200" hidden />

Wurin karɓar kuɗi ne da kuke gudanarwa a burauza, don haka kwamfutar tafi-da-gidanka, kwamfutar hannu ko waya na zama wurin biya. Haka kuma akwai manhaja-ƙarin WooCommerce da REST API. Vergara Technologies ne suka gina shi, kuma Zcash Community Grants ne ya ba da kuɗin, ciki har da sauyawa daga zcashd zuwa Zebra.

Kuɗi suna tafiya daga abokin ciniki kai tsaye zuwa wallet ɗinku, ba tare da kowa a tsakani ba.

Yana da kariya ta sirri, yana tallafa wa Sapling da Orchard ta Unified Addresses, kuma yana bin ƙa'idar ZIP 321. Babu wata majiya ta yanzu da ta ce yana sarrafa adireshoshin bayyane ga jama'a, don haka wannan shafi ba ya ƙara iƙirarin haka.

Ba za ku iya gudanar da shi da kanku yadda ya kamata ba. ZGo ne ke gudanar da kayayyakin more rayuwa na Zcash a madadinku, kuma bai wallafa jagorar girkawa ba. Lambar tushe a buɗe take a sabar Git ɗin mai kula da shi, duk da cewa kwafin GitLab da mutane suka fi samu tsohon madubi ne na 2022.

Ba kyauta ba ne kuma. ZGo na sayar da zaman da aka riga aka biya, kuma yana buƙatar zaman Pro don WooCommerce, amma ba a iya buɗe shafin farashi a yanzu, don haka ba mu bayar da wani adadi a nan ba.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Tambarin Flexa" class="processor-logo" />
- **Nau'in tallafi**: Abokin ciniki yana biya daga rukunin da ke da kariya ta sirri, ba a bayyana ɓangaren karɓa ba
- **Bayani**: Flexa cibiyar sadarwa ce ta biyan kuɗi da ke ba abokan ciniki damar kashe kadarorin dijital, ciki har da Zcash, a wuraren sayar da kaya ta amfani da wallet da suke kula da kansu.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Tambarin Flexa" width="200" hidden />

Flexa ba tashar biyan kuɗi ba ce, don haka ba madadin sauran waɗanda ke nan ba. Abokin ciniki yana buɗe wallet mai tallafin Flexa kamar Zodl, ya nuna lambar da ake amfani da ita sau ɗaya, shagon kuma ya bincika ta. Babu daftarin biyan kuɗi na ZEC kuma babu manhaja-ƙarin kasuwancin intanet.

Abokin ciniki yana riƙe kuɗinsa har lokacin da ya biya. Ku a matsayin ɗan kasuwa ba kwa karɓar ZEC ko kaɗan. Flexa ne ke daidaita biyan kuɗi da ku a kuɗin da kuka zaɓa, don haka su ne ke kula da ɓangaren kaddarar dijital.

Sanarwar Flexa da kanta ta bayyana haɗin Zcash a matsayin biyan kuɗi da ZEC mai kariya ta sirri. Ba a wallafa ko wane irin adireshi ne Flexa ke karɓar kuɗi zuwa gare shi ba.

Kudin sarrafa mu'amalar shi ne 1% kan kowane biyan kuɗi, an haɗa musayar kuɗi da kula da kadarori ba tare da ƙarin kuɗi ba.

Yana aiki a Amurka, kuma tun Yuli 2026 yana aiki a ƙasashe da yankuna 37 na SEPA. Ba a bayyana ko ana iya kashe ZEC musamman a Turai ba.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="Tambarin NOWPayments" class="processor-logo processor-logo-wide" />
- **Nau'in tallafi**: Bayyane ga jama'a kawai
- **Bayani**: NOWPayments tashar biyan kuɗin kaddarar dijital ce da ke ba 'yan kasuwa damar karɓar Zcash payments da gudummawa cikin sauƙi.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="Tambarin NOWPayments" width="200" hidden />

Babu tallafin masu kariya ta sirri. Takardunsu suna gaya muku ku saita adireshi bayyane ga jama'a don Zcash, kuma ZEC ita ce kuɗin dijital kaɗai da suka ware haka. Kowane biyan kuɗin da kuka karɓa yana bayyane a sarkar tubalan.

Ba ya kula da kadarori ta tsohuwa. FAQ ɗinsu ya ce ba sa adana kuɗi kuma ba sa riƙe maɓallan sirri. Akwai zaɓi na ma'aunin ajiyar kuɗi, don haka ku duba saitunan asusunku idan kuna buƙatar tabbatarwa.

Kudin sarrafa mu'amalar shi ne 0.5% idan biyan kuɗi kai tsaye ne, ko 1% idan kuɗin sun haɗa da musayar kuɗaɗe daban-daban, ƙayyadadden farashi ko “mai amfani ne ke biyan kudin sarrafa mu'amalar”, tare da ƙarin kuɗin hanyar sadarwa.

Akwai shi a duk duniya sai inda doka ta hana. Ba kwa buƙatar KYC don fara karɓar kaddarar dijital, sai dai idan za ku cire kuɗin fiat.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Tambarin Plisio" class="processor-logo processor-logo-wide" />

> **Ba a iya isa ga shafin — an duba shi a 16 Disamba 2026.** Plisio.net ba ya warwarewa a DNS, don haka an cire hanyoyin haɗi zuwa gare shi daga wannan shafi. Lokacin da aka duba shafin a ƙarshe, a 12 Nuwamba 2026, shafinsa na farko ya ce an dakatar da shigowa da fitar da biyan kuɗi na ɗan lokaci yayin da ake aikin dawo da sabis. Kada ku aika kuɗi zuwa Plisio sai idan an sake iya isa ga mai samar da sabis ɗin kuma ya tabbatar an dawo da biyan kuɗi. An sake nazarin bayanan kuɗin sarrafa mu'amala, kula da kadarori da tallafin adireshi da ke ƙasa a 29 Yuli 2026, kuma ba a sake tabbatar da su ba.

- **Nau'in tallafi**: Bayyane ga jama'a (ba a bayyana ba)
- **Bayani**: Plisio tashar biyan kuɗin kaddarar dijital ce da ta jera tallafin Zcash. An dakatar da sarrafa biyan kuɗi kuma ba a iya isa ga shafin a yanzu; duba sanarwar da ke sama mai kwanan wata.
- **URL**: plisio.net (ba a iya isa gare shi a yanzu)
<img src="/content-images/plisio-wordmark.png" alt="Tambarin Plisio" width="200" hidden />

Ku ɗauke shi a matsayin mai kula da kadarori. Tallan Plisio yana kiransa wanda ba ya kula da kadarori, amma shafukan taimakonsa na kansa sun bayyana ma'aunin kuɗi da ake riƙewa a dandali, ajiyar sanyi da tsarin cire kuɗi. Ba a iya tabbatar da iƙirarin cewa ba ya kula da kadarori ba.

Plisio bai taɓa bayyana irin adireshoshin Zcash da yake amfani da su ba, don haka ku ɗauka bayyane ga jama'a ne har sai an tabbatar da akasin haka.

Wallet ɗin kyauta ne, tashar biyan kuɗi da API suna cin 0.5%, White Label kuma 1.5%. White Label sake sanya suna ne ga sabis ɗinsu da ake gudanarwa a wani wuri, ba gudanarwa da kanku ba.

Ba kwa buƙatar KYC don karɓar biyan kuɗi, kuma ba a wallafa jerin ƙasashen da aka takaita ba.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Tambarin Pay na Binance" class="processor-logo" />
- **Nau'in tallafi**: Bayyane ga jama'a kawai, ana ƙin karɓar kuɗaɗen da aka tura daga rukunin da ke da kariya ta sirri
- **Bayani**: Pay na Binance dandali ne na biyan kuɗin kaddarar dijital da ke tallafa wa Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Tambarin Pay na Binance" width="200" hidden />

Binance yana ƙin karɓar ZEC da aka aika daga adireshoshin da ke da kariya ta sirri. Wannan ƙin karɓa ne ya sa aka ƙirƙiri adireshoshin TEX.

Yana kula da kadarori gaba ɗaya. Biyan kuɗi yana tafiya a wajen sarkar tubalan tsakanin wallet ɗin Pay na Binance, kuma kuna buƙatar asusun Binance da aka tantance.

Canja kuɗi daga wallet zuwa wallet kyauta ne, cire kuɗin ɗan kasuwa yana cin 0.8% har zuwa iyakar 5 USD, kuma 'yan kasuwar Mini Program suna biyan 1%.

Ku duba ko yana samuwa a yankinku kafin ku dogara da shi. Ba a bayar da Pay na Binance a wasu ƙasashe da sana'o'i, an cire ZEC daga jerin ga masu amfani a Faransa, Spain, Italiya da Poland tun 2023, kuma MiCA ta kawo tsaiko ga sabis a EEA.

**An tabbatar da shi na ƙarshe:** 2026-07-29

---

### Ba ya karɓar ZEC kuma

An jera waɗannan biyun a nan a baya. An duba jerin kuɗaɗen dijital na yanzu na kowane mai samar da sabis a 29 Yuli 2026, kuma Zcash ba ya cikin jerin kowannensu.

**CoinPayments** bai jera ZEC a jerin kuɗaɗen dijital na v2, jerin tsohuwar sigarsa, ko API ɗin kuɗaɗensa na yanzu ba, kuma yanzu labarinsa na Zcash yana kaiwa shafin farko.

**CoinGate** bai jera ZEC a shafinsa na kuɗaɗen dijital da yake tallafawa ko a API ɗinsa na jama'a ba. Ba a sanar da cire shi daga jerin ba, don haka ba a san dalili ko kwanan wata ba.

Idan ɗayansu ya sake kawo Zcash, ku ƙara shi kuma tare da sabon kwanan wata da aka tabbatar.

### Tsare daidaiton wannan shafi

Tallafin kuɗaɗen dijital masu ba da sirrin kudi yana canzawa, don haka ingancin wannan shafi ya danganta da lokacin da aka bincika shi na ƙarshe. Idan kuna sake duba shi:

1. Ku duba jerin kuɗaɗen dijital ko API na mai samar da sabis ɗin da kansa. Jerin ɓangare na uku ya tsufa ga duka masu sarrafa biyan kuɗin da aka cire a sama.
2. Ku duba irin adireshoshin Zcash da ake tallafawa. “Yana tallafa wa Zcash” yawanci yana nufin adireshoshin bayyane ga jama'a kawai.
3. Ku sabunta ranar tabbatarwa a teburin da kuma sashe na mai samar da sabis ɗin.
