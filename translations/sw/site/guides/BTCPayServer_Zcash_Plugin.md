<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server kwa usaidizi wa Zcash: Mwongozo Kamili wa Usakinishaji na Ujumuishaji

BTCPay Server humruhusu mfanyabiashara kuunda ankara na kupokea ZEC moja kwa moja kwenye pochi wanayodhibiti. Programu-jalizi ya Zcash huunganisha kila duka na akaunti tofauti ya kupokea kupitia ufunguo wa kutazama [viewing key], ili seva ya malipo iweze kutambua malipo bila kushikilia funguo zinazohitajika kuyatumia.

Mwongozo huu unahusu **programu-jalizi ya Zcash 2.0.0**, iliyotolewa **30 Novemba 2026**, na utekelezaji rasmi wa Docker. Toleo la 2.0 linaongeza pochi nyingi za duka, backend ya Zkool GraphQL, na arifa za mempool. Toleo lake la chini lililotangazwa la BTCPay Server ni **2.3.7**. Angalia [maelezo ya toleo](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) na [mahitaji ya programu-jalizi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Je, tayari unapokea ZEC kwa programu-jalizi ya zamani? Soma [Kuboresha duka lililopo](#upgrading-an-existing-store) kabla ya kubadilisha programu-jalizi au huduma ya pochi. Pochi ya zamani ya jumla haibadilishwi kiotomatiki kuwa pochi huru za duka.

<a id="table-of-contents"></a>

## Yaliyomo

- [Faragha na udhibiti wa fedha](#privacy-and-control-of-funds)
- [Kusakinisha BTCPay Server kwa Zcash](#installing-btcpay-server-with-zcash)
- [Kuchagua muunganisho wa lightwalletd](#choosing-a-lightwalletd-connection)
- [Kuunganisha pochi ya duka](#connecting-a-store-wallet)
- [Kuboresha duka lililopo](#upgrading-an-existing-store)
- [Kujaribu malipo](#testing-a-payment)
- [Kuunganisha tovuti yako](#connecting-your-website)
- [Kukaribisha nyumbani](#hosting-at-home)
- [Nyaraka](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Faragha na udhibiti wa fedha (Zcash payment)

Malipo ya Zcash yaliyo ya faragha kikamilifu (Zcash payment) huficha mtumaji, mpokeaji, na kiasi kilichohamishwa dhidi ya waangalizi wa blockchain ya umma. Muamala [transaction] bado upo kwenye blockchain, na taarifa kama ada yake hubaki za umma. Malipo yanayohusisha anwani ya uwazi [transparent] hufichua taarifa upande huo wa uwazi. Angalia [Muundo wa muamala wa Zcash](https://zodl.com/anatomy-of-zcash/).

Kuweka faragha hakufuti taarifa anazotoa mteja kwa duka. Mfanyabiashara bado anajua maelezo ya agizo na malipo; seva ya malipo na huduma zozote zinazoshughulikia trafiki yake ya wavuti pia zina mwonekano wao wenyewe. Linda kumbukumbu za wateja pamoja na data ya malipo.

<a id="how-btcpay-server-works"></a>

Katika programu-jalizi 2.0, njia ya malipo ni:

1. Tovuti yako huomba BTCPay Server kuunda ankara.
2. Programu-jalizi huomba anwani ya kupokea kutoka kwenye akaunti ya Zkool ya duka ya kutazama pekee.
3. Zkool huchanganua data ya Zcash inayotolewa na huduma ya umma au inayokaribishwa mwenyewe ya `lightwalletd`.
4. BTCPay hufuatilia malipo na kusasisha ankara kulingana na mipangilio yake ya uthibitishaji.
5. Tovuti yako hupokea arifa au kukagua ankara kupitia API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Weka pochi ya kutumia pesa na maneno yake ya kurejesha pochi [seed phrase] kando na seva. Ingiza tu **Unified Full Viewing Key (UFVK)** kwenye BTCPay. Ufunguo wa kutazama hufichua taarifa za pochi lakini hauwezi kuidhinisha matumizi ya pesa. Bado ni nyeti: mtu anayeupata anaweza kukagua shughuli unazofunika.

Kila duka linahitaji akaunti yake tofauti ya Zcash. Maduka mengi yanaweza kushiriki huduma ya Zkool ya mwenyeji, lakini msimamizi wa mwenyeji anaweza kuona taarifa zao za malipo. Huu ni utenganishaji kati ya akaunti za duka ndani ya huduma inayoshirikiwa, si usiri dhidi ya mwendeshaji wa seva. [README ya programu-jalizi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) inaeleza mpangilio huu.

Kuweka funguo za kutumia pesa [spending keys] nje ya seva hulinda fedha zilizopo zisitumike kwa ufunguo wa kutazama ulioibiwa. Hii haifanyi mfumo wa malipo ulioathiriwa kuwa salama: mshambulizi anayedhibiti tovuti anaweza kubadilisha anwani inayoonyeshwa kwa wateja wa baadaye.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Kusakinisha BTCPay Server kwa Zcash

### Andaa mwenyeji

Tumia mwenyeji wa Linux unaotumika, ufikiaji wa ganda la kiutawala, kikoa, na hifadhi endelevu kwa hifadhidata ya BTCPay na data ya pochi. Tumia toleo la sasa la BTCPay linalooana na programu-jalizi. Kwa usanidi wa HTTPS wa umma ulio hapa chini, elekeza kikoa kwenye mwenyeji na ufuate mahitaji ya BTCPay ya bandari na ngome. Fuata [maagizo rasmi ya utekelezaji wa Docker](https://docs.btcpayserver.org/Docker/installation/) kwa masharti ya mfumo wa uendeshaji na usakinishaji wa Docker.

Usanidi chaguomsingi wa Zcash hutumia huduma ya umma ya `lightwalletd` na haupakui full node ya Zcash. Kuendesha node yako mwenyewe ya Zebra kunahitaji kumbukumbu na nafasi ya diski zaidi kwa kiasi kikubwa; tumia mahitaji ya sasa ya [Zebra](https://zebra.zfnd.org/user/requirements.html) unapopima uwezo wa mwenyeji huo.

### Sakinisha seva mpya

Endesha yafuatayo katika ganda la kiutawala lililoelezwa na maagizo ya Docker ya BTCPay. Badilisha `btcpay.example.com` kwa kikoa chako:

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

Mfano huu huwezesha ZEC. Ili pia kupokea Bitcoin, endesha `export BTCPAYGEN_CRYPTO2="btc"` kabla ya kuendesha usanidi na tenga rasilimali kwa node ya ziada. Kwenye usakinishaji uliopo, hifadhi sarafu zako zilizowezeshwa na mipangilio mingine; ongeza ZEC katika nafasi ya `BTCPAYGEN_CRYPTO` isiyotumika.

Tumia **hifadhi rasmi ya `btcpayserver/btcpayserver-docker`**. Kipande chake cha sasa cha [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) huendesha Zkool GraphQL. Maagizo ya zamani yanayotumia tawi la `feat/zec` la fork ya `btcpay-zcash` yanaeleza backend ya pochi iliyotangulia.

Fungua anwani yako ya HTTPS na usajili akaunti ya kwanza haraka; inakuwa msimamizi wa seva. Unda duka, kisha fungua **Plugins → Plugin Directory** na usakinishe **Zcash**. Thibitisha kuwa kifurushi kilichochaguliwa ni **2.0.0**, kama kilivyoorodheshwa katika [ingizo la saraka ya programu-jalizi](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), na uanzishe upya BTCPay unapoombwa. Kagua matokeo chini ya **Plugins → Installed Plugins**.

### Kagua huduma ya pochi

Kipande cha sasa cha Docker hutoa mipangilio hii ya BTCPay:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Kikomo cha GraphQL ni huduma ya usimamizi wa pochi, si kikomo cha umma cha malipo. Kipande chaguomsingi huruhusu ufikiaji usiohitaji uthibitishaji ndani ya mtandao wa Docker na hakichapishi bandari 8000 kwa mwenyeji. Weka ufikiaji kwa huduma zinazoaminika pekee. Tumia hifadhidata maalumu ya kupokea; usiunganishe huduma ya pochi ya kutumia pesa.

Kwa huduma ya Zkool inayosimamiwa kando na kuthibitishwa kwa JWT, programu-jalizi inasaidia `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Linda muunganisho na simamia muda wa kuisha kwa tokeni kama ilivyoelezwa katika [marejeleo ya usanidi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Kuchagua muunganisho wa lightwalletd

### Tumia huduma chaguomsingi ya umma

Kipande cha kawaida cha `zcash` huanzisha Zkool kwa `--lwd-url https://zec.rocks:443`. Hakuna kipande cha ziada kinachohitajika. Upatikanaji na usawazishaji hutegemea huduma hiyo pamoja na mwenyeji wako mwenyewe.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Unganisha kwenye huduma nyingine

Nakili kipande cha sasa cha Zcash kabla ya kukibinafsisha:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Katika `zcash-external.custom.yml`, badilisha URL iliyo mara baada ya `--lwd-url` kuwa kikomo chako kilichochaguliwa cha `lightwalletd`. Hifadhi huduma ya Zkool, volumes, na mipangilio ya GraphQL ya BTCPay kwenye faili. Tumia TLS kwa muunganisho kupitia mtandao wa umma.

Kwa utekelezaji ambao haujabinafsishwa vinginevyo, uchague kwa:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Ikiwa tayari unatumia vipande vingine vya hiari, vihifadhi katika orodha zilizotenganishwa kwa semikoli na uondoe chaguo za Zcash zinazokinzana. Ingizo la `.env` linaloitwa `ZCASH_LIGHTWALLETD` halibadilishi kikomo katika kipande cha sasa.

<a id="running-your-own-zcash-full-node"></a>

### Endesha node yako mwenyewe

Utekelezaji rasmi pia unajumuisha [kipande cha full node cha Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) chenye Zebra, `lightwalletd`, na Zkool. Kagua picha zake za sasa, mahitaji ya rasilimali, na usanidi kabla ya kuiwezesha. Katika usanidi usio na vipande vingine vya hiari, uchague kwa:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Hifadhi chaguo za vipande visivyohusiana kwenye mwenyeji uliopo. Subiri node na pochi inayopokea zisawazishwe kabla ya kupokea malipo. Weka RPC ya node, `lightwalletd`, na violesura vya usimamizi wa pochi kuwa vya faragha; muunganisho wa ndani uliojumuishwa haujasimbwa. Ukifichua `lightwalletd` nje ya mtandao wa mwenyeji unaoaminika, fuata [mwongozo wake wa uzalishaji](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Kuunganisha pochi ya duka

1. Katika pochi yako ya kutumia pesa, unda akaunti tofauti ya kupokea kwa duka hili na uhifadhi nakala ya taarifa zake za kurejesha. Tumia pochi inayoweza kuhamisha **UFVK** kwa akaunti hiyo.
2. Chagua duka sahihi katika BTCPay, kisha fungua **Wallets → ZEC**. Kuleta ufunguo kunahitaji ruhusa ya kurekebisha duka.
3. Bandika UFVK. UFVK ya mainnet huanza kwa `uview1`. Usiweke maneno ya kurejesha pochi, ufunguo wa kutumia pesa, anwani ya kawaida ya malipo, au ufunguo wa kutazama wa urithi wa pekee wa Sapling.
4. Ukitoa **Birth Height**, tumia urefu wa block ulio katika au kabla ya shughuli ya kwanza ya akaunti. Kwa akaunti iliyoundwa upya, rekodi urefu wa mnyororo kabla ya kupokea malipo yake ya kwanza. Kwa akaunti iliyopo, tumia birthday yake ya awali au urefu wa mapema zaidi ili malipo ya awali yajumuishwe katika uchanganuzi.
5. Bofya **Add account** ili kuleta ufunguo. Baada ya akaunti ya kupokea kuonyeshwa, chagua **Enabled**, chagua sera ya uthibitishaji, na ubofye **Save**. Subiri usawazishaji kabla ya kutoa ankara za wateja.

Kwa mfano, katika Zkool, fungua akaunti ya duka, chagua **Backup** kutoka kwenye menyu ya akaunti, na uchague **Full** kwenye ukurasa wa **Viewing Keys**. Nakili ufunguo kamili wa kutazama uliounganishwa, si ufunguo wa kupokea pekee. Angalia [maagizo ya kuhamisha ufunguo ya Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Programu-jalizi hukagua kuwa akaunti ya kupokea ni ya duka hili na hukataa funguo za kupokea zinazopishana ambazo tayari zimepewa mahali pengine. Tumia akaunti tofauti kwa maduka huru. Angalia [utekelezaji wa usanidi wa pochi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Toleo la 2.0 linaweza kutambua malipo kabla hayajachimbwa. Mipangilio yake ya ZEC inajumuisha chaguo la **Zero Confirmation**, chaguo za malipo yaliyothibitishwa, na kiwango maalumu cha uthibitishaji. Kwa usanidi unaosubiri uchimbaji, chagua **At Least One** au kiwango cha juu zaidi. Usuluhishaji wa uthibitishaji sifuri unamaanisha kukubali malipo kabla ya kujumuishwa katika block; uwezeshe hili tu pale linapoendana na sera yako ya utimizaji.

## Kuboresha duka lililopo

[Maelezo ya toleo la 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) yanaagiza waendeshaji waliopo kuzima malipo ya ZEC, kuruhusu ankara zilizopo ziishe muda, na kubadilisha kwenda pochi mpya na ufunguo wa kutazama. [Nyaraka za uhamishaji](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) hutofautisha usakinishaji wa urithi wa `walletd` na maduka ambayo tayari yanatumia Zkool.

Kwa usakinishaji wa urithi:

1. Acha kuunda ankara mpya za ZEC. Ruhusu ankara ambazo hazijakamilika zikamilike au ziishe muda na upatanishe malipo yake.
2. Hifadhi nakala ya hifadhidata ya PostgreSQL ya BTCPay na data inayolingana ya pochi pamoja. Weka pochi ya zamani na nakala yake ya ufunguo wa kutumia pesa zikipatikana kwa malipo ya kuchelewa. Jaribu uboreshaji kwenye nakala iliyorejeshwa.
3. Sasisha programu-jalizi hadi **2.0.0** na uendeshe `btcpay-update.sh` katika utekelezaji rasmi wa Docker ili kupata kipande kipya cha pochi. Ikiwa unatumia kipande maalumu, sasisha usanidi huo pia.
4. Unda akaunti mpya ya kupokea. Ukirudia kutumia duka la BTCPay lililopo, futa usanidi wake wa zamani wa ZEC kama ilivyoelezwa hapa chini kabla ya kuleta UFVK mpya chini ya **Wallets → ZEC**.
5. Jaribu ankara mpya, kisha toa ankara mbadala kwa maagizo yasiyolipwa na ufungue tena malipo ya ZEC.

Ili kutumia tena duka ambalo bado lina usanidi wa zamani wa ZEC, operesheni ya Greenfield iliyoandikwa ni `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Itumie baada ya kukamilisha maandalizi ya uhamishaji, kisha leta ufunguo mpya. Huondoa mpangilio wa mbinu ya malipo ya duka huku ikihifadhi historia ya ankara. Hiki ni kitendo cha uhamishaji, si hatua ya kawaida ya usakinishaji.

Malipo yanayotumwa kwenye anwani ya zamani bado hufika kwenye pochi iliyotangulia. Yapatanishe hapo; kuboresha programu-jalizi hakuelekezi upya anwani za zamani wala kuhamisha fedha.

Kwa maduka ambayo tayari yanatumia backend ya kabla ya toleo la mwisho ya Zkool, fuata maagizo tofauti ya README: hifadhi hifadhidata ya kupokea na utambulisho wa duka/akaunti. Uagizaji uliothibitishwa unaweza kuhifadhi anwani zake, ilhali nambari ya akaunti ya zamani na lebo pekee havitoshi kuthibitisha kuwa akaunti iliingizwa kama ya kutazama pekee. Rejesha hifadhidata inayolingana, data ya pochi, na programu-jalizi pamoja ukirudisha nyuma.

<a id="test-your-zec-payment-flow"></a>

## Kujaribu malipo

Unda ankara ndogo katika **ZEC** na uilipe kutoka pochi tofauti. Kagua kiasi na anwani, malipo yanayoonyeshwa kwenye pochi inayopokea, na hali ya mwisho ya ankara ya BTCPay.

Kwa sera ya malipo yaliyothibitishwa, ankara kwa kawaida huhama kutoka **New** hadi **Processing** malipo yanapotambuliwa, kisha hadi **Settled** kiwango kinachohitajika cha uthibitishaji kinapofikiwa. Uhuishaji wa kuona wa malipo si mbadala wa kukagua hali ya ankara. Ikiwa usuluhishaji wa uthibitishaji sifuri umewezeshwa, **Settled** haithibitishi yenyewe ujumuishaji katika block.

Kabla ya kuunganisha maagizo ya wateja, pia kagua jinsi ujumuishaji wako unavyoshughulikia ankara iliyoisha muda, malipo ya sehemu, na arifa rudufu. Linganisha agizo na ankara yake na kagua vighairi vya malipo kabla ya utimizaji. Angalia [nyaraka za ankara za BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Kuunganisha tovuti yako

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Unda ufunguo wa API unaohusu duka ambao unaweza kuunda na kutazama ankara. Uweke kwenye backend yako. Usiiweke katika JavaScript ya kivinjari au ukurasa wa umma. Ongeza ruhusa nyingine pale tu ujumuishaji unapozihitaji.

<a id="example-creating-an-invoice-via-api"></a>

Tuma ombi la ankara kwa:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Kwa mfano:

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

`ZEC-CHAIN` ni kitambulisho cha mbinu ya malipo cha programu-jalizi. Jibu linajumuisha **`id`** na **`checkoutLink`**. Hifadhi kitambulisho cha ankara dhidi ya agizo na umtume mteja kwenye kiungo hicho cha malipo. Unda ankara mpya kwa kila agizo jipya; usitumie ankara moja iliyokamilika au iliyoisha muda kama kitufe cha kudumu cha malipo. Angalia [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Arifa za malipo

Ongeza webhook katika mipangilio ya duka ili backend yako ipokee matukio ya ankara. Ujumuishaji wa kuhoji unaotegemeka pia unaweza kusoma hali ya ankara kupitia API.

Kwa ujumuishaji wa webhook:

- Thibitisha kichwa cha `BTCPay-Sig` kwa kutumia siri ya webhook na `HMAC-SHA256` ya mwili wa ombi asilia.
- Shughulikia uwasilishaji unaorudiwa bila kutimiza agizo mara mbili.
- Tumia `InvoiceSettled` na uthibitishe ankara, agizo linalotarajiwa, kiasi, sarafu, na vighairi vya malipo kabla ya utimizaji. Tukio la utambuzi pekee halitoshi.
- Weka uchakataji wa malipo huru na uelekezaji upya wa kivinjari; mteja anaweza kufunga ukurasa wa malipo.

[Mwongozo wa ujumuishaji wa Greenfield](https://docs.btcpayserver.org/Developers/api/) unashughulikia matukio ya ankara na usimamizi wa webhook.

<a id="cms-integration"></a>

### WooCommerce

Tumia ujumuishaji unaodumishwa wa **BTCPay Server kwa WooCommerce V2**. Katika WordPress, fungua **WooCommerce → Settings → BTCPay Settings** na ufuate kiratibu chake cha muunganisho. Mtiririko wa uidhinishaji huunda ufunguo wa API na webhook zinazohitajika na ujumuishaji. Kisha wezesha gateway chini ya **WooCommerce → Settings → Payments**.

Wezesha ZEC katika duka la BTCPay lililounganishwa, kisha weka agizo la majaribio na uthibitishe kuwa malipo hubadilisha hali ya agizo la WooCommerce kama ilivyokusudiwa. Fuata [mwongozo rasmi wa WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Vitufe na maduka rahisi

Kwa tovuti tuli au ukurasa wa michango, tumia **Pay Button** iliyozalishwa ya BTCPay au programu ya **Point of Sale**. Hizi huunda ankara za malipo. Kwa kitufe, fungua **Plugins → Pay Button**, wezesha uundaji wa ankara za umma kwa duka kama ulivyoelekezwa, na unakili fomu iliyozalishwa. Jaribu kitufe au kiungo cha programu huku ZEC ikiwa imewezeshwa katika duka.

Kiungo cha kawaida cha `/i/{invoiceId}` huhusu ankara moja. Kinaweza kutumwa kwa mteja huyo kwa malipo hayo, lakini si malipo yanayotumika tena kwa kila mgeni. Angalia [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) na [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Kukaribisha nyumbani

BTCPay inaweza kuendeshwa kwenye seva ya nyumbani ikiwa itaendelea kupatikana wateja wanapolipa. Tunnel ya Cloudflare inaweza kufanya kiolesura cha wavuti kifikiwe bila kuelekeza bandari zinazoingia. Fuata [maagizo ya Tunnel ya Cloudflare ya BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) kwa utekelezaji unaolingana na stack ya Docker.

Kwa tunnel inayosimamiwa mwenyewe, `cloudflared tunnel login` huunda cheti cha akaunti; `cloudflared tunnel create` huunda faili ya vitambulisho vya `<UUID>.json` ya tunnel. Tumia njia halisi ya faili hiyo katika usanidi na unda njia ya DNS waziwazi. Hivi ni vitambulisho na hatua tofauti; angalia Cloudflaremwongozo wa tunnel ya ndani wa [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare huwa mpatanishi wa trafiki ya HTTPS ya tovuti. Tunnel inaweza kuficha anwani asili dhidi ya wageni wa kawaida, lakini haifanyi malipo kuwa yasiyojulikana kwa Cloudflare. Fichua kiolesura cha wavuti cha BTCPay kupitia tunnel, si kikomo cha Zkool GraphQL au RPC ya node.

<a id="conclusion"></a>
<a id="resources"></a>

## Nyaraka

- [Toleo la programu-jalizi ya Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Usanidi na uhamishaji wa programu-jalizi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Utekelezaji rasmi wa Docker wa BTCPay](https://github.com/btcpayserver/btcpayserver-docker)
- [Kipande cha sasa cha Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Marejeleo ya Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Kuhifadhi nakala na kurejesha BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
