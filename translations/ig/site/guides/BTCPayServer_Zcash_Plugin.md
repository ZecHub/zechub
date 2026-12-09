<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>

# BTCPay Server nwere nkwado Zcash: Nduzi zuru ezu maka ntinye na njikọta

BTCPay Server na-enye onye ahịa ohere ịmepụta akwụkwọ ọnụahịa ma nabata ZEC ozugbo n'ime e-akpa ego [wallet] ha na-achịkwa. Plugin Zcash na-ejikọta ụlọ ahịa ọ bụla na akaụntụ nnata dị iche site na viewing key, ka sava ịkwụ ụgwọ nwee ike ịchọpụta Kwụọ ụhwọ [payment] na-enweghị ijide igodo ndị a chọrọ iji mefuo ha.

Nduzi a na-ekpuchi **plugin Zcash 2.0.0**, ewepụtara na **30 Nọvemba 2026**, yana ntinye Docker gọọmentị. Ụdị 2.0 na-agbakwunye e-akpa ego ọtụtụ ụlọ ahịa, backend Zkool GraphQL, na ọkwa mempool. Ụdị BTCPay Server kacha nta ekwupụtara ya bụ **2.3.7**. Lee [ndetu mwepụta](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) na [ihe plugin chọrọ](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Ị na-anabatala ZEC site na plugin ochie? Gụọ [Ịkwalite ụlọ ahịa dị adị](#upgrading-an-existing-store) tupu ịgbanwe plugin ma ọ bụ ọrụ e-akpa ego. Agbanweghị e-akpa ego zuru ụwa ọnụ ochie ahụ ozugbo ka ọ bụrụ e-akpa ego ụlọ ahịa nọọrọ onwe ha.

<a id="table-of-contents"></a>

## Ọdịnaya

- [Nzuzo na njikwa ego](#privacy-and-control-of-funds)
- [Ịwụnye BTCPay Server na Zcash](#installing-btcpay-server-with-zcash)
- [Ịhọrọ njikọ lightwalletd](#choosing-a-lightwalletd-connection)
- [Ijikọ e-akpa ego ụlọ ahịa](#connecting-a-store-wallet)
- [Ịkwalite ụlọ ahịa dị adị](#upgrading-an-existing-store)
- [Ịnwale Kwụọ ụhwọ](#testing-a-payment)
- [Ijikọ weebụsaịtị gị](#connecting-your-website)
- [Ịnabata n'ụlọ](#hosting-at-home)
- [Akwụkwọ ntụaka](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Nzuzo na njikwa ego (Zcash payment)

Kwụọ ụhwọ Zcash nke e chebere echebe [shielded] n'ụzọ zuru ezu (Zcash payment) na-ezobe onye zitere, onye nata, na ego ebufere n'aka ndị na-ekiri blockchain [blockchain] ọha. Azụmahia [transaction] ahụ ka dị na blockchain, ma ozi dịka ugwo [fee] ya ka bụ nke ọha. Kwụọ ụhwọ metụtara Adreesị akpa ego Oha [transparent] na-ekpughe ozi n'akụkụ Oha ahụ. Lee [Nhazi Azụmahia Zcash](https://zodl.com/anatomy-of-zcash/).

Ichebe echebe anaghị ewepụ ozi onye ahịa na-enye ụlọ ahịa. Onye ahịa ka maara nkọwa iwu na Kwụọ ụhwọ; sava nkwụghachi na ọrụ ọ bụla na-ahụ maka okporo ụzọ weebụ ya nwekwara ọhụhụ nke ha. Chebe ndekọ ndị ahịa yana data Kwụọ ụhwọ.

<a id="how-btcpay-server-works"></a>

Na plugin 2.0, ụzọ Kwụọ ụhwọ bụ:

1. Weebụsaịtị gị na-arịọ BTCPay Server ka ọ mepụta akwụkwọ ọnụahịa.
2. Plugin ahụ na-arịọ Adreesị akpa ego nnata n'aka akaụntụ Zkool nke ụlọ ahịa nke naanị nlele.
3. Zkool na-enyocha data Zcash nke ọrụ `lightwalletd` ọha ma ọ bụ nke ị nabatara n'onwe gị nyere.
4. BTCPay na-esochi Kwụọ ụhwọ ma na-emelite akwụkwọ ọnụahịa dịka ntọala nkwenye ya si dị.
5. Weebụsaịtị gị na-enweta ọkwa ma ọ bụ na-enyocha akwụkwọ ọnụahịa ahụ site na API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Debe e-akpa ego mmefu na Mkpuru mgbake [seed phrase] ya iche na sava ahụ. Bubata naanị **Unified Full Viewing Key (UFVK)** n'ime BTCPay. Viewing key na-ekpughe ozi e-akpa ego mana ọ pụghị inye ikike mmefu. Ọ ka nwere mmetụta: onye nwetara ya nwere ike inyocha ọrụ ọ kpuchiri.

Ụlọ ahịa ọ bụla chọrọ akaụntụ Zcash pụrụ iche nke ya. Ọtụtụ ụlọ ahịa nwere ike ịkekọrịta ọrụ Zkool nke onye nabatara, mana onye nchịkwa onye nabatara ahụ nwere ike ịhụ ozi Kwụọ ụhwọ ha. Nke a bụ nkewa n'etiti akaụntụ ụlọ ahịa n'ime ọrụ ekekọrịtara, ọ bụghị izo ezo n'aka onye na-arụ sava ahụ. [README plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) na-akọwa nhazi a.

Idebe Igodo ego [spending key] n'èzí sava ahụ na-echebe ego dị adị ka e wee ghara iji viewing key ezuru ezuo mefuo ya. Ọ naghị eme nkwụghachi e mebiri emebi ka ọ ghara imerụ ahụ: onye mwakpo na-achịkwa weebụsaịtị nwere ike dochie Adreesị akpa ego e gosiri ndị ahịa n'ọdịnihu.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Ịwụnye BTCPay Server na Zcash

### Kwadebe onye nabatara

Jiri onye nabatara Linux akwadoro, ohere shell nchịkwa, domain, na nchekwa na-adịgide adịgide maka nchekwa data BTCPay na data e-akpa ego. Jiri mwepụta BTCPay dị ugbu a dakọtara na plugin ahụ. Maka nhazi HTTPS ọha dị n'okpuru, tụọ domain ahụ aka n'ebe onye nabatara nọ ma soro ihe BTCPay chọrọ maka port na firewall. Soro [ntuziaka ntinye Docker gọọmentị](https://docs.btcpayserver.org/Docker/installation/) maka ihe sistemụ arụmọrụ chọrọ tupu oge eruo na ntinye Docker.

Nhazi ndabara Zcash na-eji ọrụ `lightwalletd` ọha, ọ naghị ebudata full node [full node] Zcash. Ịrụ node [node] Zebra nke gị chọrọ ebe nchekwa na ohere diski karịrị akarị; jiri [ihe Zebra chọrọ ugbu a](https://zebra.zfnd.org/user/requirements.html) mgbe ị na-ekpebi oke onye nabatara ahụ.

### Wụnye sava ọhụrụ

Gbaa ihe ndị a n'ime shell nchịkwa akọwara na ntuziaka Docker BTCPay. Dochie `btcpay.example.com` na domain gị:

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

Ihe atụ a na-eme ka ZEC rụọ ọrụ. Iji nabata Bitcoin kwa, gbaa `export BTCPAYGEN_CRYPTO2="btc"` tupu ịgba nhazi ma hazie maka node agbakwunyere. N'ihe nrụnye dị adị, chekwaa ego arụnyere na ntọala ndị ọzọ; gbakwunye ZEC n'oghere `BTCPAYGEN_CRYPTO` anaghị eji.

Jiri **ebe nchekwa `btcpayserver/btcpayserver-docker` gọọmentị**. Iberibe [Zcash ya ugbu a](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) na-agba Zkool GraphQL. Ntuziaka ochie na-eji alaka `feat/zec` nke fork `btcpay-zcash` na-akọwa backend e-akpa ego gara aga.

Mepee Adreesị akpa ego HTTPS gị ma debanye aha akaụntụ mbụ ngwa ngwa; ọ ga-abụ onye nchịkwa sava ahụ. Mepụta ụlọ ahịa, mezie **Plugins → Plugin Directory** ma wụnye **Zcash**. Gosi na ngwugwu ahọpụtara bụ **2.0.0**, dịka edepụtara na [ntinye ndekọ plugin](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), ma malitegharịa BTCPay mgbe a gwara gị. Lelee nsonaazụ n'okpuru **Plugins → Installed Plugins**.

### Lelee ọrụ e-akpa ego

Iberibe Docker ugbu a na-enye ntọala BTCPay ndị a:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Endpoint GraphQL bụ ọrụ njikwa e-akpa ego, ọ bụghị endpoint nkwụghachi ọha. Iberibe ndabara na-ekwe ohere na-enweghị nyocha n'ime netwọk Docker ma anaghị ebipụta port 8000 n'ebe onye nabatara nọ. Debe ohere naanị n'ọrụ ndị ntụkwasị obi. Jiri nchekwa data nnata raara onwe ya nye; ejikọtala ọrụ e-akpa ego mmefu.

Maka ọrụ Zkool a na-achịkwa iche, nke JWT na-enyocha, plugin ahụ na-akwado `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Chebe njikọ ahụ ma jikwaa njedebe token dịka akọwara na [ntụaka nhazi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Ịhọrọ njikọ lightwalletd

### Jiri ọrụ ọha ndabara

Iberibe `zcash` ọkọlọtọ na-amalite Zkool na `--lwd-url https://zec.rocks:443`. Ọ dịghị iberibe ọzọ achọrọ. Ịdị na mmekọrịta oge dabere n'ọrụ ahụ yana onye nabatara gị.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Jikọọ na ọrụ ọzọ

Detuo iberibe Zcash ugbu a tupu ịhazi ya:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Na `zcash-external.custom.yml`, gbanwee URL ozugbo na-esote `--lwd-url` ka ọ bụrụ endpoint `lightwalletd` ị họpụtara. Debe ọrụ Zkool, volumes, na ntọala BTCPay GraphQL n'ime faịlụ ahụ. Jiri TLS maka njikọ n'elu netwọk ọha.

Maka ntinye na-enweghị nhazi ọzọ, họrọ ya site na:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Ọ bụrụ na ị jilarị iberibe nhọrọ ndị ọzọ, jigide ha n'ime ndepụta semicolon-kewara wee wepụ nhọrọ Zcash na-emegide ibe ha. Ntinye `.env` akpọrọ `ZCASH_LIGHTWALLETD` anaghị agbanwe endpoint n'iberibe ugbu a.

<a id="running-your-own-zcash-full-node"></a>

### Gbaa node nke gị

Ntinye gọọmentị nwekwara iberibe full node [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) nke nwere Zebra, `lightwalletd`, na Zkool. Nyochaa onyonyo ya dị ugbu a, ihe akụrụngwa chọrọ, na nhazi tupu ime ka ọ rụọ ọrụ. N'ime nhazi na-enweghị iberibe nhọrọ ndị ọzọ, họrọ ya site na:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Jigide nhọrọ iberibe na-enweghị njikọ n'ebe onye nabatara dị adị. Chere ka node na e-akpa ego nnata mekọrịta tupu ịnakwere Kwụọ ụhwọ. Debe node RPC, `lightwalletd`, na interface njikwa e-akpa ego ka ha bụrụ nke nzuzo; njikọ mpaghara ejikọtara anaghị ezoro ezo. Ọ bụrụ na i kpughee `lightwalletd` gafee netwọk onye nabatara a tụkwasịrị obi, soro [ntuziaka mmepụta](https://github.com/zcash/lightwalletd#production-usage) ya.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Ijikọ e-akpa ego ụlọ ahịa

1. N'ime e-akpa ego mmefu gị, mepụta akaụntụ nnata pụrụ iche maka ụlọ ahịa a ma kwadoo ozi mgbake ya. Jiri e-akpa ego nwere ike ibupụ **UFVK** maka akaụntụ ahụ.
2. Họrọ ụlọ ahịa ziri ezi na BTCPay, mezie **Wallets → ZEC**. Ibubata igodo chọrọ ikikere ịgbanwe ụlọ ahịa ahụ.
3. Tapawa UFVK. UFVK mainnet na-amalite na `uview1`. Etinyela Mkpuru mgbake, Igodo ego, Adreesị akpa ego Kwụọ ụhwọ nkịtị, ma ọ bụ viewing key Sapling kwụụrụ onwe ya ochie.
4. Ọ bụrụ na ịnye **Birth Height**, jiri ogo block dị na ma ọ bụ tupu ọrụ mbụ akaụntụ ahụ. Maka akaụntụ emepụtara ọhụrụ, detuo ogo chain [chain] tupu ịnata Kwụọ ụhwọ mbụ ya. Maka akaụntụ dị adị, jiri ụbọchị ọmụmụ mbụ ya ma ọ bụ ogo mbụ ka e wee tinye Kwụọ ụhwọ ndị gara aga na nyocha ahụ.
5. Pịa **Add account** iji bubata igodo ahụ. Ozugbo egosiri akaụntụ nnata, họrọ **Enabled**, họrọ iwu nkwenye, ma pịa **Save**. Chere maka mmekọrịta tupu iwepụta akwụkwọ ọnụahịa ndị ahịa.

Dịka ọmụmaatụ, na Zkool, mepee akaụntụ ụlọ ahịa, họrọ **Backup** n'ime menu akaụntụ, ma họrọ **Full** n'ibe **Viewing Keys**. Detuo unified full viewing key, ọ bụghị igodo naanị-nbata. Lee [ntuziaka mbupụ igodo Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Plugin ahụ na-enyocha na akaụntụ nnata bụ nke ụlọ ahịa a ma jụ igodo nnata ndị yitere nke ekenyelarị ebe ọzọ. Jiri akaụntụ dị iche maka ụlọ ahịa nọọrọ onwe ha. Lee [mmejuputa nhazi e-akpa ego](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Ụdị 2.0 nwere ike ịchọpụta Kwụọ ụhwọ tupu a gwuputa ha. Ntọala ZEC ya gụnyere nhọrọ **Zero Confirmation**, nhọrọ Kwụọ ụhwọ ekwenyere, na oke nkwenye omenala. Maka nhazi na-eche ịgwụputa [mining], họrọ **At Least One** ma ọ bụ oke dị elu. Idozi na-enweghị nkwenye pụtara ịnakwere Kwụọ ụhwọ tupu etinye ya na block [block]; mee ya ka ọ rụọ ọrụ naanị mgbe nke ahụ dabara na iwu mmezu gị.

## Ịkwalite ụlọ ahịa dị adị

[ndetu mwepụta 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) na-agwa ndị na-arụ ọrụ dị adị ka ha kwụsị Kwụọ ụhwọ ZEC, hapụ akwụkwọ ọnụahịa dị adị ka ha kubie ume, wee gbanwee gaa na e-akpa ego ọhụrụ na viewing key ọhụrụ. [akwụkwọ mbugharị](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) na-ekewa nrụnye `walletd` ochie na ụlọ ahịa jirila Zkool.

Maka nrụnye ochie:

1. Kwụsị ịmepụta akwụkwọ ọnụahịa ZEC ọhụrụ. Hapụ akwụkwọ ọnụahịa na-eche ka ha mechaa ma ọ bụ kubie ume, ma mezie Kwụọ ụhwọ ha.
2. Kwadoo nchekwa data PostgreSQL BTCPay na data e-akpa ego dakọtara ọnụ. Debe e-akpa ego ochie na nkwado Igodo ego ya maka Kwụọ ụhwọ oge gara aga. Nwale nkwalite ahụ n'elu mbipụta eweghachiri.
3. Melite plugin ahụ ka ọ bụrụ **2.0.0** ma gbaa `btcpay-update.sh` n'ime ntinye Docker gọọmentị iji nweta iberibe e-akpa ego ọhụrụ. Ọ bụrụ na ị na-eji iberibe omenala, melite nhazi ahụkwa.
4. Mepụta akaụntụ nnata ọhụrụ. Ọ bụrụ na i ji ụlọ ahịa BTCPay dị adị ọzọ, hichapụ nhazi ZEC ochie ya dịka akọwara n'okpuru tupu ibubata UFVK ọhụrụ n'okpuru **Wallets → ZEC**.
5. Nwale akwụkwọ ọnụahịa ọhụrụ, wee wepụta akwụkwọ ọnụahịa dochie maka iwu a na-akwụghị ụgwọ ma meghee nkwụghachi ZEC ọzọ.

Iji jiri ụlọ ahịa ka nwere nhazi ZEC ochie mee ihe ọzọ, ọrụ Greenfield edepụtara bụ `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Jiri ya mgbe i mechara nkwadebe mgbanwe, wee bubata igodo ọhụrụ. Ọ na-ewepụ ntọala usoro Kwụọ ụhwọ nke ụlọ ahịa ahụ ma chekwaa akụkọ akwụkwọ ọnụahịa. Nke a bụ omume mbugharị, ọ bụghị nzọụkwụ nrụnye nkịtị.

Kwụọ ụhgwọ ezigara na Adreesị akpa ego ochie ka na-eru e-akpa ego gara aga. Mezie ya ebe ahụ; ịkwalite plugin anaghị atụgharị Adreesị akpa ego ochie ma ọ bụ nyefee ego.

Maka ụlọ ahịa jirila backend Zkool nke tupu mwepụta, soro ntuziaka README pụrụ iche: chekwaa nchekwa data nnata na njirimara ụlọ ahịa/akaụntụ. Mbubata ekwenyesiri ike nwere ike ijigide Adreesị akpa ego ha, ebe nọmba akaụntụ ochie na label naanị ezughị iji gosi na ebubatara akaụntụ ahụ dịka nke naanị nlele. Weghachite nchekwa data, data e-akpa ego, na plugin dakọtara ọnụ ma ọ bụrụ na ị laghachi azụ.

<a id="test-your-zec-payment-flow"></a>

## Ịnwale Kwụọ ụhgwọ

Mepụta obere akwụkwọ ọnụahịa na **ZEC** ma kwụọ ya site na e-akpa ego ọzọ. Lelee ego na Adreesị akpa ego, Kwụọ ụhgwọ egosiri n'ime e-akpa ego nnata, na ọnọdụ akwụkwọ ọnụahịa BTCPay ikpeazụ.

Site n'iwu Kwụọ ụhgwọ ekwenyere, akwụkwọ ọnụahịa na-esikarị na **New** gaa **Processing** mgbe achọpụtara Kwụọ ụhgwọ, wee gaa **Settled** mgbe e ruru oke nkwenye a chọrọ. Ihe ngosi mmegharị nkwụghachi anaghị anọchi anya ịlele ọnọdụ akwụkwọ ọnụahịa. Ọ bụrụ na agbanyere idozi na-enweghị nkwenye, **Settled** n'onwe ya anaghị egosi na etinyela ya na block.

Tupu ijikọ iwu ndị ahịa, leleekwa ka njikọta gị si ejikwa akwụkwọ ọnụahịa kubiri ume, Kwụọ ụhgwọ akụkụ, na ọkwa ugboro ugboro. Jikọta iwu ahụ na akwụkwọ ọnụahịa ya ma lelee ihe pụrụ iche Kwụọ ụhgwọ tupu mmezu. Lee [akwụkwọ BTCPay banyere akwụkwọ ọnụahịa](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Ijikọ weebụsaịtị gị

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Mepụta igodo API nke ụlọ ahịa kpọmkwem nke nwere ike ịmepụta ma hụ akwụkwọ ọnụahịa. Debe ya na backend gị. Etinyela ya n'ime JavaScript ihe nchọgharị ma ọ bụ ibe ọha. Tinye ikikere ndị ọzọ naanị mgbe njikọta ahụ chọrọ ha.

<a id="example-creating-an-invoice-via-api"></a>

Ziga arịrịọ akwụkwọ ọnụahịa gaa na:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Dịka ọmụmaatụ:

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

`ZEC-CHAIN` bụ njirimara usoro Kwụọ ụhgwọ plugin ahụ. Nzaghachi ahụ gụnyere **`id`** na **`checkoutLink`**. Chekwaa ID akwụkwọ ọnụahịa megide iwu ahụ ma zigara onye ahịa njikọ nkwụghachi ahụ. Mepụta akwụkwọ ọnụahịa ọhụrụ maka iwu ọhụrụ ọ bụla; ejila otu akwụkwọ ọnụahịa emechara ma ọ bụ kubiri ume dịka bọtịnụ Kwụọ ụhgwọ na-adịgide adịgide. Lee [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Ọkwa Kwụọ ụhgwọ

Tinye webhook n'ime ntọala ụlọ ahịa ka backend gị nata ihe omume akwụkwọ ọnụahịa. Njikọta polling a pụrụ ịdabere na ya nwekwara ike ịgụ ọnọdụ akwụkwọ ọnụahịa site na API.

Maka njikọta webhook:

- Nyochaa header `BTCPay-Sig` site na iji nzuzo webhook na `HMAC-SHA256` nke ahụ arịrịọ mbụ.
- Jikwaa nnyefe ugboro ugboro n'emezughị iwu ugboro abụọ.
- Jiri `InvoiceSettled` ma nyochaa akwụkwọ ọnụahịa, iwu a tụrụ anya ya, ego, ụdị ego, na ihe pụrụ iche Kwụọ ụhgwọ tupu mmezu. Ihe omume nchọpụta naanị ezughị.
- Debe nhazi Kwụọ ụhgwọ n'adabereghị na ntụgharị ihe nchọgharị; onye ahịa nwere ike imechi ibe nkwụghachi.

[ntuziaka njikọta Greenfield](https://docs.btcpayserver.org/Developers/api/) na-ekpuchi ihe omume akwụkwọ ọnụahịa na njikwa webhook.

<a id="cms-integration"></a>

### WooCommerce

Jiri njikọta **BTCPay Server maka WooCommerce V2** a na-elekọta. Na WordPress, mepee **WooCommerce → Settings → BTCPay Settings** ma soro ọkachamara njikọ ya. Usoro ikike na-emepụta igodo API na webhook njikọta ahụ chọrọ. Mgbe ahụ mee gateway ahụ ka ọ rụọ ọrụ n'okpuru **WooCommerce → Settings → Payments**.

Mee ZEC ka ọ rụọ ọrụ n'ime ụlọ ahịa BTCPay ejikọrọ, wee nye iwu nnwale ma nyochaa na Kwụọ ụhgwọ na-agbanwe ọnọdụ iwu WooCommerce dịka i bu n'obi. Soro [ntuziaka WooCommerce V2 gọọmentị](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Bọtịnụ na ụlọ ahịa dị mfe

Maka weebụsaịtị kwụ ọtọ ma ọ bụ ibe onyinye, jiri **Pay Button** BTCPay mepụtara ma ọ bụ ngwa **Point of Sale**. Ndị a na-emepụta akwụkwọ ọnụahịa maka Kwụọ ụhgwọ. Maka bọtịnụ, mepee **Plugins → Pay Button**, mee ka imepụta akwụkwọ ọnụahịa ọha maka ụlọ ahịa rụọ ọrụ dịka enyere ntụziaka, ma detuo fọm emepụtara. Jiri ZEC arụnyere n'ime ụlọ ahịa nwalee bọtịnụ ma ọ bụ njikọ ngwa.

Njikọ `/i/{invoiceId}` nkịtị bụ nke otu akwụkwọ ọnụahịa. Enwere ike iziga ya onye ahịa ahụ maka Kwụọ ụhgwọ ahụ, mana ọ bụghị nkwụghachi a pụrụ iji ọzọ maka onye ọbịa ọ bụla. Lee [Bọtịnụ Kwụọ ụhgwọ](https://docs.btcpayserver.org/Apps/#payment-button) na [Ebe ire ahịa](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Ịnabata n'ụlọ

BTCPay nwere ike ịrụ ọrụ na sava ụlọ ma ọ bụrụ na ọ na-adị mgbe ndị ahịa na-akwụ ụgwọ. Tunnel Cloudflare nwere ike ime ka interface weebụ ruo mmadụ n'enweghị mbufe port nbata. Soro [ntuziaka Tunnel Cloudflare BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) maka ntinye dabara na stack Docker.

Maka tunnel ejiri aka na-achịkwa, `cloudflared tunnel login` na-emepụta asambodo akaụntụ; `cloudflared tunnel create` na-emepụta faịlụ nzere `<UUID>.json` tunnel. Jiri ụzọ faịlụ ahụ n'ezie n'ime nhazi ahụ ma mepụta ụzọ DNS n'ụzọ doro anya. Ndị a bụ nzere na nzọụkwụ dị iche; lee Cloudflarentuziaka tunnel mpaghara [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare na-aghọ onye etiti maka okporo ụzọ HTTPS weebụsaịtị. Tunnel nwere ike izochi Adreesị akpa ego mbido n'aka ndị ọbịa nkịtị, mana ọ naghị eme ka nkwụghachi bụrụ nke amaghị aha nye Cloudflare. Kpughee interface weebụ BTCPay site na tunnel, ọ bụghị endpoint Zkool GraphQL ma ọ bụ node RPC.

<a id="conclusion"></a>
<a id="resources"></a>

## Akwụkwọ ntụaka

- [Mwepụta plugin Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Nhazi na mbugharị plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Ntinye Docker BTCPay gọọmentị](https://github.com/btcpayserver/btcpayserver-docker)
- [Iberibe Zcash Docker dị ugbu a](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Ntụaka Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Nkwado na iweghachite BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
