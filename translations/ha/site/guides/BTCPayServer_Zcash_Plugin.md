<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# BTCPay Server tare da Tallafin Zcash: Cikakken Jagorar Shigarwa da Haɗawa

BTCPay Server yana ba ɗan kasuwa damar ƙirƙirar takardun biyan kuɗi da karɓar ZEC kai tsaye zuwa wallet ɗin da yake sarrafawa. Ƙarin Zcash yana haɗa kowane shago da wani asusun karɓar kuɗi na musamman ta hanyar viewing key, don haka uwar garken biyan kuɗi za ta iya gano biyan kuɗi ba tare da riƙe maɓallan da ake buƙata don kashe kuɗin ba.

Wannan jagorar ta shafi **ƙarin Zcash mai sigar 2.0.0**, wanda aka fitar a ranar **30 Nuwamba 2026**, da tsarin tura Docker na hukuma. Sigar 2.0 tana ƙara wallet ɗin shaguna da yawa, tsarin baya na Zkool GraphQL, da sanarwar mempool. Mafi ƙarancin sigar BTCPay Server da aka ayyana ita ce **2.3.7**. Duba [bayanan sakin sigar](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) da [buƙatun ƙarin manhajar](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Kun riga kun karɓi ZEC da tsohon ƙarin manhaja? Ku karanta [Haɓaka shagon da ake da shi](#upgrading-an-existing-store) kafin ku canza ƙarin manhajar ko sabis ɗin wallet. Ba a mayar da tsohon wallet na gama-gari ta atomatik zuwa wallet ɗin shaguna masu zaman kansu.

<a id="table-of-contents"></a>

## Abubuwan da ke ciki

- [Sirrin kudi da ikon sarrafa kuɗi](#privacy-and-control-of-funds)
- [Shigar da BTCPay Server tare da Zcash](#installing-btcpay-server-with-zcash)
- [Zaɓar haɗin lightwalletd](#choosing-a-lightwalletd-connection)
- [Haɗa wallet ɗin shago](#connecting-a-store-wallet)
- [Haɓaka shagon da ake da shi](#upgrading-an-existing-store)
- [Gwada biyan kuɗi](#testing-a-payment)
- [Haɗa gidan yanar gizonku](#connecting-your-website)
- [Amintarwa a gida](#hosting-at-home)
- [Takardu](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Sirrin kudi da ikon sarrafa kuɗi

Cikakkiyar Zcash payment Mai kariya ta sirri (Zcash payment) tana ɓoye wanda ya aika, wanda aka aika wa, da adadin kuɗin da aka tura daga masu sa ido kan blockchain na jama'a. Mu'amalar kudi tana nan a kan blockchain, kuma bayanai kamar kudin sarrafa mu'amalar suna nan a bayyane ga jama'a. Biyan kuɗi da ya ƙunshi adireshin bayyane ga jama'a yana bayyana bayanai a wannan ɓangaren bayyane. Duba [Tsarin mu'amalar kudi ta Zcash](https://zodl.com/anatomy-of-zcash/).

Kare sirri ba ya cire bayanan da abokin ciniki ya ba shago. Dan kasuwa har yanzu ya san bayanan oda da na biyan kuɗi; uwar garken wurin biyan kuɗi da duk wani sabis da ke sarrafa zirga-zirgar yanar gizo ma suna iya ganin nasu bayanai. Ku kare bayanan abokan ciniki tare da bayanan biyan kuɗi.

<a id="how-btcpay-server-works"></a>

A cikin ƙarin manhaja mai sigar 2.0, hanyar biyan kuɗi ita ce:

1. Gidan yanar gizonku yana neman BTCPay Server ya ƙirƙiri takardar biyan kuɗi.
2. Ƙarin manhajar yana neman adireshin karɓar kuɗi daga asusun karɓar kuɗi na shagon mai kallon kuɗi kawai na Zkool.
3. Zkool yana bincika bayanan Zcash da sabis ɗin `lightwalletd` na jama'a ko wanda aka ɗauki nauyinsa da kanku ya bayar.
4. BTCPay yana bin diddigin biyan kuɗin kuma yana sabunta takardar biyan kuɗi bisa saitunan tabbatarwarsa.
5. Gidan yanar gizonku yana karɓar sanarwa ko yana duba takardar biyan kuɗin ta hanyar API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Ku ware wallet ɗin kashe kuɗi da jumlolin dawowa da wallet daga uwar garken. Ku shigo da **Unified Full Viewing Key (UFVK)** kawai zuwa BTCPay. Viewing key yana bayyana bayanan wallet amma ba zai iya ba da izinin kashe kuɗi ba. Duk da haka, yana da muhimmanci a tsare shi: duk wanda ya samo shi zai iya duba ayyukan da yake rufewa.

Kowane shago yana buƙatar nasa asusun Zcash na musamman. Shaguna da yawa na iya amfani da sabis ɗin Zkool na mai masaukin baki tare, amma mai gudanar da mai masaukin baki yana iya ganin bayanan biyan kuɗinsu. Wannan rarrabewa ce tsakanin asusun shaguna a cikin sabis ɗin da aka raba, ba ɓoyewa daga mai gudanar da uwar garken ba. [README na ƙarin manhajar](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) ya bayyana wannan tsarin.

Tsare maɓallan kashe kuɗi daga uwar garken yana kare kuɗin da ake da su daga kashewa ta amfani da viewing key da aka sace. Amma hakan ba ya sa shagon biyan kuɗi da aka kutsa cikinsa ya zama mara illa: maharin da ke sarrafa gidan yanar gizon zai iya sauya adireshin da ake nuna wa abokan ciniki na gaba.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Shigar da BTCPay Server tare da Zcash

### Shirya mai masaukin baki

Ku yi amfani da mai masaukin baki na Linux mai tallafi, damar shiga harsashin umarni na mai gudanarwa, suna na yanki, da ma'ajiya ta dindindin don ma'ajiyar bayanan BTCPay da bayanan wallet. Ku yi amfani da sabon sigar BTCPay da ta dace da ƙarin manhajar. Don saitin HTTPS na jama'a da ke ƙasa, ku nuna sunan yankin zuwa mai masaukin baki kuma ku bi buƙatun tashoshi da katangar kariya ta BTCPay. Ku bi [umarnin tura Dockerna hukuma](https://docs.btcpayserver.org/Docker/installation/) don buƙatun tsarin aiki da shigar da Docker.

Saitin Zcash na asali yana amfani da sabis ɗin `lightwalletd` na jama'a kuma ba ya sauke cikakken node na Zcash. Gudanar da node na Zebra naku yana buƙatar ƙarin ƙwaƙwalwa da sararin faifai sosai; ku yi amfani da buƙatun [Zebra na yanzu](https://zebra.zfnd.org/user/requirements.html) wajen ƙididdige girman wannan mai masaukin baki.

### Shigar da sabuwar uwar garken

Ku gudanar da waɗannan umarni a cikin harsashin gudanarwa da umarnin BTCPay Docker suka bayyana. Ku maye gurbin `btcpay.example.com` da sunan yankinku:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Wannan misalin yana kunna ZEC. Don karɓar Bitcoin ma, ku gudanar da `export BTCPAYGEN_CRYPTO2="btc"` kafin ku gudanar da saitin, kuma ku tanadi albarkatu don ƙarin node ɗin. A shigarwar da ake da ita, ku kiyaye kuɗaden dijital da aka kunna da sauran saituna; ku ƙara ZEC a wani gurbi na `BTCPAYGEN_CRYPTO` da ba a amfani da shi.

Ku yi amfani da **ma'ajiyar lambar `btcpayserver/btcpayserver-docker` ta hukuma**. Fayil ɗin guntu na [Zcash na yanzu](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) yana gudanar da Zkool GraphQL. Tsoffin umarni da ke amfani da reshen `feat/zec` na cokali mai yatsu na `btcpay-zcash` suna bayyana tsohon tsarin bayan wallet.

Ku buɗe adireshin HTTPS ɗinku kuma ku yi rajistar asusu na farko da wuri; zai zama mai gudanar da uwar garken. Ku ƙirƙiri shago, sannan ku buɗe **Plugins → Plugin Directory** ku shigar da **Zcash**. Ku tabbatar cewa kun zaɓi kunshin mai sigar **2.0.0**, kamar yadda aka jera a cikin [shafin ƙarin manhaja a kundin](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), kuma ku sake kunna BTCPay idan aka nema. Ku duba sakamakon a ƙarƙashin **Plugins → Installed Plugins**.

### Duba sabis ɗin wallet

Fayil ɗin guntu na Docker na yanzu yana samar da waɗannan saitunan BTCPay:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Wurin ƙarshen GraphQL sabis ne na sarrafa wallet, ba wurin ƙarshen biyan kuɗi na jama'a ba. Fayil ɗin guntu na asali yana ba da izinin shiga ba tare da tantancewa ba a cikin cibiyar sadarwar Docker, kuma ba ya buɗe tashar 8000 ga mai masaukin baki. Ku takaita damar shiga ga amintattun sabis. Ku yi amfani da keɓaɓɓiyar ma'ajiyar bayanan karɓar kuɗi; kada ku haɗa sabis ɗin wallet na kashe kuɗi.

Don sabis ɗin Zkool da ake gudanarwa dabam kuma aka tabbatar da JWT, ƙarin manhajar yana tallafa wa `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Ku kare haɗin kuma ku kula da lokacin ƙarewar token kamar yadda aka bayyana a cikin [nassin saituna](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Zaɓar haɗin lightwalletd

### Amfani da sabis ɗin jama'a na asali

Fayil ɗin guntu na `zcash` na yau da kullum yana fara Zkool tare da `--lwd-url https://zec.rocks:443`. Ba a buƙatar ƙarin fayil ɗin guntu. Samuwa da daidaitawa suna dogara da wannan sabis ɗin da kuma mai masaukin baki naku.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Haɗa da wani sabis

Ku kwafi fayil ɗin guntu na Zcash na yanzu kafin ku keɓance shi:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

A cikin `zcash-external.custom.yml`, ku canza URL ɗin da ke nan da nan bayan `--lwd-url` zuwa wurin ƙarshen `lightwalletd` ɗin da kuka zaɓa. Ku bar sabis ɗin Zkool, kundin bayanai, da saitunan GraphQL na BTCPay a cikin fayil ɗin. Ku yi amfani da TLS idan haɗin yana bi ta hanyar sadarwar jama'a.

Idan ba a keɓance tsarin tura sabis ɗin ta wata hanya ba, ku zaɓe shi da:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Idan kuna amfani da wasu fayilolin guntu na zaɓi, ku bar su a cikin jerin da aka raba da alamar semicolon kuma ku cire zaɓuɓɓukan Zcash masu karo da juna. Shigarwar `.env` mai suna `ZCASH_LIGHTWALLETD` ba ta sauya wurin ƙarshen da ke cikin fayil ɗin guntu na yanzu.

<a id="running-your-own-zcash-full-node"></a>

### Gudanar da node naku

Tsarin tura sabis na hukuma ya haɗa da fayil ɗin guntu na cikakken node na [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) mai ɗauke da Zebra, `lightwalletd`, da Zkool. Ku duba hotunan tsarin, buƙatun albarkatu, da saitunsa na yanzu kafin kunna shi. A cikin saitin da babu wasu fayilolin guntu na zaɓi, ku zaɓe shi da:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Ku kiyaye zaɓuɓɓukan fayilolin guntu marasa alaƙa a kan mai masaukin baki da ake da shi. Ku jira node da wallet ɗin karɓar kuɗi su daidaita kafin ku fara karɓar biyan kuɗi. Ku kiyaye RPC na node, `lightwalletd`, da wuraren sarrafa wallet a ɓoye; haɗin gida da aka haɗa ba a ɓoye shi ba. Idan kuka fallasa `lightwalletd` fiye da cibiyar sadarwar mai masaukin baki da aka amince da ita, ku bi [jagorar samarwa](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Haɗa wallet ɗin shago

1. A cikin wallet ɗin kashe kuɗinku, ku ƙirƙiri keɓaɓɓen asusun karɓar kuɗi don wannan shago kuma ku yi ajiyar bayanan dawo da shi. Ku yi amfani da wallet da zai iya fitar da **UFVK** na wannan asusu.
2. Ku zaɓi shagon da ya dace a BTCPay, sannan ku buɗe **Wallets → ZEC**. Shigar da maɓalli yana buƙatar izinin gyara shagon.
3. Ku liƙa UFVK. UFVK na mainnet yana farawa da `uview1`. Kada ku shigar da jumlolin dawowa da wallet, maballin kashe kudi, adireshin biyan kuɗi na yau da kullum, ko tsohon viewing key na Sapling na kansa.
4. Idan kun bayar da **Birth Height**, ku yi amfani da tsayin tubalin bayanai da yake daidai da lokacin da asusun ya fara aiki ko kafin haka. Ga sabon asusu, ku rubuta tsayin chain kafin karɓar biyan kuɗinsa na farko. Ga asusun da ake da shi, ku yi amfani da ranar fara aikin asusun ta asali ko tsayi da ya gabace ta domin a haɗa biyan kuɗin da aka yi a baya cikin binciken.
5. Ku danna **Add account** don shigo da maɓallin. Da zarar an nuna asusun karɓar kuɗi, ku zaɓi **Enabled**, ku zaɓi tsarin tabbatarwa, sannan ku danna **Save**. Ku jira daidaitawa kafin ku fitar da takardun biyan kuɗi ga abokan ciniki.

Misali, a cikin Zkool, ku buɗe asusun shagon, ku zaɓi **Backup** daga menu na asusun, sannan ku zaɓi **Full** a shafin **Viewing Keys**. Ku kwafi cikakken unified viewing key, ba maɓallin shigowa-kawai ba. Duba [umarnin fitar da maɓalli na Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Ƙarin manhajar yana tabbatar da cewa asusun karɓar kuɗi na wannan shagon ne kuma yana ƙin maɓallan karɓar kuɗi masu cin karo da juna da aka riga aka ware a wani wuri. Ku yi amfani da asusu daban-daban don shaguna masu zaman kansu. Duba [aiwatar da saitin wallet](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Sigar 2.0 na iya gano biyan kuɗi kafin a haƙa su. Saitunan ZEC sun haɗa da zaɓin **Zero Confirmation**, zaɓuɓɓukan biyan kuɗi da aka tabbatar, da ƙayyadadden matakin tabbatarwa na musamman. Idan kuna son tsarin da ke jira a haƙa kuɗin, ku zaɓi **At Least One** ko mataki mafi girma. Kammala biyan kuɗi ba tare da tabbatarwa ba yana nufin karɓar biyan kuɗi kafin a saka shi cikin tubalin bayanai; ku kunna wannan zaɓi ne kawai idan ya yi daidai da tsarin cika odarku.

## Haɓaka shagon da ake da shi

[bayanan sakin sigar 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) suna umartar masu gudanarwa da suke da tsarin da su kashe biyan kuɗin ZEC, su bar takardun biyan kuɗi na yanzu su ƙare, sannan su koma sabon wallet da viewing key. [takardun ƙaura](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) sun bambanta shigarwar `walletd` ta baya da shagunan da suke amfani da Zkool tuni.

Ga tsohon tsarin shigarwa:

1. Ku daina ƙirƙirar sabbin takardun biyan kuɗi na ZEC. Ku bari takardun biyan kuɗi da ba a kammala ba su kammala ko su ƙare, sannan ku daidaita bayanan biyan kuɗinsu.
2. Ku yi ajiyar ma'ajiyar bayanan BTCPay PostgreSQL da bayanan wallet da suka dace tare. Ku tanadi tsohon wallet da ajiyar maɓallin kashe kuɗinsa don biyan kuɗin da za a iya yi a makare. Ku gwada haɓakawa a kan kwafin da aka dawo da shi.
3. Ku sabunta ƙarin manhajar zuwa **2.0.0** kuma ku gudanar da `btcpay-update.sh` a tsarin tura Docker na hukuma domin samun sabon fayil ɗin guntu na wallet. Idan kuna amfani da fayil ɗin guntu na musamman, ku sabunta wannan saitin ma.
4. Ku ƙirƙiri sabon asusun karɓar kuɗi. Idan kuna sake amfani da shagon BTCPay da kuke da shi, ku share tsohon saitin ZEC kamar yadda aka bayyana a ƙasa kafin ku shigo da sabon UFVK a ƙarƙashin **Wallets → ZEC**.
5. Ku gwada sabuwar takardar biyan kuɗi, sannan ku fitar da sabbin takardun biyan kuɗi don odar da ba a biya ba kuma ku sake buɗe wurin biyan kuɗi na ZEC.

Don sake amfani da shagon da har yanzu yake da tsohon saitin ZEC, aikin Greenfield da aka rubuta shi ne `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Ku yi amfani da shi bayan kammala shirye-shiryen sauyawa, sannan ku shigo da sabon maɓalli. Yana cire saitin hanyar biyan kuɗi na shagon tare da kiyaye tarihin takardun biyan kuɗi. Wannan aikin ƙaura ne, ba matakin shigarwa na yau da kullum ba.

Biyan kuɗin da aka aika zuwa tsohon adireshin har yanzu yana isa tsohon wallet. Ku daidaita shi a can; haɓaka ƙarin manhajar ba ya karkatar da tsoffin adireshi ko tura kuɗi.

Ga shagunan da suke amfani da tsarin bayan Zkool na kafin sakin hukuma, ku bi umarnin daban a cikin README: ku kiyaye ma'ajiyar bayanan karɓar kuɗi da asalin shago/asusu. Shigo da asusu da aka tabbatar na iya riƙe adireshoshinsa, yayin da tsohon lambar asusu da lakabi kaɗai ba su isa su tabbatar da cewa an shigo da asusun a matsayin mai kallon kuɗi kawai ba. Ku dawo da ma'ajiyar bayanan da ta dace, bayanan wallet, da ƙarin manhaja tare idan kuka koma tsohon sigar.

<a id="test-your-zec-payment-flow"></a>

## Gwada biyan kuɗi

Ku ƙirƙiri ƙaramin takardar biyan kuɗi a cikin **ZEC** kuma ku biya ta daga wani wallet daban. Ku duba adadin kuɗi da adireshin, biyan kuɗin da aka nuna a wallet ɗin karɓar kuɗi, da matsayin ƙarshe na takardar biyan kuɗi a BTCPay.

Tare da tsarin biyan kuɗi da aka tabbatar, takardar biyan kuɗi yawanci tana sauyawa daga **New** zuwa **Processing** lokacin da aka gano biyan kuɗi, sannan zuwa **Settled** idan an kai matakin tabbatarwa da ake buƙata. Nishaɗin motsin hoton wurin biyan kuɗi ba ya maye gurbin duba matsayin takardar biyan kuɗi. Idan an kunna kammala biyan kuɗi ba tare da tabbatarwa ba, **Settled** da kansa ba ya tabbatar da cewa an saka biyan kuɗin a cikin tubalin bayanai.

Kafin ku haɗa odar abokan ciniki, ku kuma duba yadda haɗin ku ke sarrafa takardar biyan kuɗi da ta ƙare, biyan wani ɓangare, da maimaita sanarwa. Ku danganta oda da takardar biyan kuɗinsa kuma ku duba keɓantattun matsalolin biyan kuɗi kafin cika oda. Duba [takardun BTCPay kan takardun biyan kuɗi](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Haɗa gidan yanar gizonku

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Ku ƙirƙiri maɓallin API da aka ware wa shago wanda zai iya ƙirƙira da duba takardun biyan kuɗi. Ku ajiye shi a bayan uwar garkenku. Kada ku saka shi cikin JavaScript na burauza ko shafi na jama'a. Ku ƙara wasu izini ne kawai idan haɗin yana buƙatar su.

<a id="example-creating-an-invoice-via-api"></a>

Ku aika buƙatar takardar biyan kuɗi zuwa:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Misali:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` shi ne mai gano hanyar biyan kuɗi na ƙarin manhajar. Amsar tana ƙunshe da **`id`** da **`checkoutLink`**. Ku adana lambar takardar biyan kuɗin tare da odar, kuma ku aika abokin ciniki zuwa hanyar haɗin wurin biyan kuɗin. Ku ƙirƙiri sabuwar takardar biyan kuɗi ga kowane sabon oda; kada ku yi amfani da takardar biyan kuɗi da aka kammala ko ta ƙare a matsayin maɓallin biyan kuɗi na dindindin. Duba [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Sanarwar biyan kuɗi

Ku ƙara webhook a saitunan shago domin bayan uwar garkenku ta karɓi abubuwan da suka faru game da takardun biyan kuɗi. Haɗin da ke yin bincike lokaci-lokaci bisa dogaro ma yana iya karanta matsayin takardun biyan kuɗi ta API.

Ga haɗin webhook:

- Ku tantance taken `BTCPay-Sig` ta amfani da sirrin webhook da `HMAC-SHA256` na ainihin jikin buƙatar.
- Ku sarrafa isarwa da aka maimaita ba tare da cika oda sau biyu ba.
- Ku yi amfani da `InvoiceSettled` kuma ku tabbatar da takardar biyan kuɗi, odar da ake tsammani, adadin kuɗi, kudin dijital, da keɓantattun matsalolin biyan kuɗi kafin cika oda. Sanarwar gano biyan kuɗi kaɗai ba ta isa ba.
- Ku sa sarrafa biyan kuɗi ya kasance mai zaman kansa daga mayar da burauza; abokin ciniki na iya rufe shafin biyan kuɗi.

[Jagorar haɗin Greenfield](https://docs.btcpayserver.org/Developers/api/) ta yi bayani kan abubuwan da suka faru game da takardun biyan kuɗi da sarrafa webhook.

<a id="cms-integration"></a>

### WooCommerce

Ku yi amfani da haɗin **BTCPay Server da aka kula da shi don WooCommerce V2**. A cikin WordPress, ku buɗe **WooCommerce → Settings → BTCPay Settings** kuma ku bi mayen haɗinsa. Tsarin izini yana ƙirƙirar maɓallin API da webhook da haɗin yake buƙata. Sai ku kunna hanyar biyan kuɗi a ƙarƙashin **WooCommerce → Settings → Payments**.

Ku kunna ZEC a shagon BTCPay da aka haɗa, sannan ku yi odar gwaji kuma ku tabbatar cewa biyan kuɗin ya sauya matsayin oda na WooCommerce kamar yadda ake so. Ku bi [jagorar hukuma ta WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Maballan biyan kuɗi da shaguna masu sauƙi

Don gidan yanar gizo na tsaye ko shafin bayar da gudummawa, ku yi amfani da **Pay Button** ko manhajar **Point of Sale** da BTCPay ya ƙirƙira. Waɗannan suna ƙirƙirar takardun biyan kuɗi. Don maɓalli, ku buɗe **Plugins → Pay Button**, ku kunna ƙirƙirar takardun biyan kuɗi na jama'a ga shagon kamar yadda aka umarta, sannan ku kwafi fom ɗin da aka ƙirƙira. Ku gwada hanyar haɗin maɓallin ko manhajar tare da kunna ZEC a shagon.

Hanyar haɗin `/i/{invoiceId}` ta yau da kullum ta takardar biyan kuɗi guda ce. Ana iya aika ta ga wannan abokin ciniki don wannan biyan kuɗin, amma ba wurin biyan kuɗi ne da kowane baƙo zai iya sake amfani da shi ba. Duba [Maɓallin Biyan Kuɗi](https://docs.btcpayserver.org/Apps/#payment-button) da [Wurin Sayarwa](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Amintarwa a gida

BTCPay na iya aiki a kan uwar garken gida idan ya kasance a shirye lokacin da abokan ciniki za su biya. Cloudflare Tunnel na iya sa a iya isa ga shafin yanar gizon ba tare da tura tashoshin shiga ta hanyar sadarwa ba. Ku bi [umarnin Cloudflare Tunnel na BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) don tsarin tura sabis da ya dace da tarin Docker.

Don tunnel da ake sarrafawa da hannu, `cloudflared tunnel login` yana ƙirƙirar takardar shaidar asusu; `cloudflared tunnel create` yana ƙirƙirar fayil ɗin takardun shaidar `<UUID>.json` na tunnel. Ku yi amfani da ainihin hanyar fayil ɗin a cikin saitin kuma ku ƙirƙiri hanyar DNS a sarari. Waɗannan takardun shaidar da matakai daban ne; ku duba Cloudflarejagorar tunnel na gida ta [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare zai zama mai shiga tsakani ga zirga-zirgar HTTPS ta gidan yanar gizon. Tunnel na iya ɓoye adireshin asali daga baƙi na yau da kullum, amma ba ya sanya wurin biyan kuɗin ya zama marar sananne ga Cloudflare. Ku fallasa shafin yanar gizon BTCPay ta hanyar tunnel, ba wurin ƙarshen Zkool GraphQL ko RPC na node ba.

<a id="conclusion"></a>
<a id="resources"></a>

## Takardu

- [Sakin ƙarin manhajar Zcash mai sigar 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Saitin ƙarin manhaja da ƙaura](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Tsarin tura Docker BTCPay na hukuma](https://github.com/btcpayserver/btcpayserver-docker)
- [Fayil ɗin guntu na Zcash Docker na yanzu](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Nassin Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Ajiyewa da maido da BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
