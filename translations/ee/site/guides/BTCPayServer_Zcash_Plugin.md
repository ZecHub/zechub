<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server kple Zcash ƒe kpekpeɖeŋu: Ɖoɖo blibo kple tsitsitsitsi ƒe mɔfiame

BTCPay Server na asitsalawo ŋu wɔa fexexe ƒe agbalẽwo eye wòxɔa ZEC tẽ ɖe gakotoku [wallet] si wòwo ŋutɔ le kpɔm dzi me. Zcash plugin kplɔa asi kple asitsala sia sia ƒe xɔxɔ account vovovo to nukpɔsafui [viewing key] dzi, ale be fexexe server ate ŋu ade dzesi fexexewo ne menye safui siwo wɔa be woate ŋu azã ga o.

Mɔfiame sia ƒo nu tso **Zcash plugin 2.0.0**, si do go le **30 November 2026** kple Docker ƒe ɖoɖo ŋuti. Version 2.0 kplɔ asitsala gakotoku geɖe, Zkool GraphQL backend, kple mempool ƒe nyadzɔdzɔwo vɛ. Eƒe BTCPay Server version si wogblɔ be ele be wòanɔ anyi wu koe nye **2.3.7**. Kpɔ [goɖoɖo ƒe nyatiwo](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) kple [plugin ƒe hiahiãwo](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Èxɔa ZEC xoxo kple plugin tsãa? Xlẽ [Asitsala si le afɔku ƒe yeyeɖoɖo](#upgrading-an-existing-store) hafi nàtrɔ plugin alo gakotoku ƒe dɔwɔƒe. Womatrɔ gakotoku xɔsi si le du blibo la ɖe asitsala gakotoku vovovowo me le eɖokui ŋutɔ o.

<a id="table-of-contents"></a>

## Emenuwo

- [Ɣaɣla kple ga ƒe dzikpɔkpɔ](#privacy-and-control-of-funds)
- [BTCPay Server ƒe ɖoɖo kple Zcash](#installing-btcpay-server-with-zcash)
- [lightwalletd ƒe kadodo ƒe tiam](#choosing-a-lightwalletd-connection)
- [Asitsala gakotoku ƒe kadodo](#connecting-a-store-wallet)
- [Asitsala si le afɔku ƒe yeyeɖoɖo](#upgrading-an-existing-store)
- [Fexexe ƒe dodokpɔ](#testing-a-payment)
- [Wò ƒe website ƒe kadodo](#connecting-your-website)
- [Dɔwɔwɔ le aƒeme](#hosting-at-home)
- [Agbalẽwo](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Ɣaɣla kple ga ƒe dzikpɔkpɔ (Zcash payment)

Zcash ƒe fexexe si nye ɣaɣla [shielded] blibo (Zcash payment) la ɣla ametɔ, ame si xɔe, kple ga si wotrɔ la le dukɔ blibo ƒe gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu [blockchain] ƒe nukpɔlawo gbɔ. Gaɖoɖo [transaction] la gale gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu la dzi, eye nyati siwo abe eƒe adzɔ [fee] ene gale kɔ. Fexexe si wɔ kple gaɖoƒe ƒe dzesi [address] nuwo ƒe ʋuʋuɖi [transparent] aɖe fia nyati le nuwo ƒe ʋuʋuɖi ƒe akpa ma dzi. Kpɔ [Zcash ƒe gaɖoɖo ƒe ŋutilã](https://zodl.com/anatomy-of-zcash/).

Ɣaɣlaɖoɖo mena nyati si asitsalawo tsɔ na fiadu la vanɔ o. Asitsala la ka nya si woda kple fexexe ƒe nyatiwo; checkout server kple dɔwɔƒe bubu siwo kpɔa eƒe web ƒe zɔzɔ hã kpɔa wɔnawo ŋutɔ. Lé asi na asitsala ƒe recordwo abe ale si nèle asi lem na fexexe ƒe data ene.

<a id="how-btcpay-server-works"></a>

Le plugin 2.0 me la, fexexe ƒe mɔe nye:

1. Wò ƒe website bia BTCPay Server be wòawɔ fexexe ƒe agbalẽ.
2. Plugin la bia xɔxɔ gaɖoƒe ƒe dzesi tso asitsala ƒe watch-only Zkool account me.
3. Zkool nɔa Zcash ƒe data si dukɔ blibo alo wò ŋutɔ ƒe `lightwalletd` dɔwɔƒe na la ŋu kpɔm.
4. BTCPay wɔa fexexe la ƒe ŋkuɖodzidzime eye wòtrɔa fexexe ƒe agbalẽ la ɖe eƒe ƒoɖoɖo ƒe ɖoɖowo nu.
5. Wò ƒe website xɔa nyadzɔdzɔ alo wòkpɔa fexexe ƒe agbalẽ la to API la dzi.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Ɖe gazazãsafui [spending key] gakotoku kple eƒe gadzraɖoɖi nya [seed phrase] ɖe vovo tso server la gbɔ. Kplɔ **Unified Full Viewing Key (UFVK)** ko ɖe BTCPay me. Nukpɔsafui fiaa gakotoku ƒe nyatiwo, gake mate ŋu awɔ mɔ na gazaza o. Egale vevie hã: ame si xɔe ate ŋu akpɔ dɔwɔwɔ si wòku ɖe la.

Asitsala sia sia hia Zcash account vovovo. Asitsala geɖe ate ŋu azã host la ƒe Zkool dɔwɔƒe, gake host ƒe dzikpɔla ate ŋu akpɔ wɔnɔwo ƒe fexexe nyatiwo. Esia nye mama le asitsala ƒe accountwo dome le dɔwɔƒe ma ke me, menye be server ƒe dɔwɔla makpɔe o. [plugin README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) ɖe ɖoɖo sia ŋu.

Ne nèɖe gazazãsafuiwo ɖe server la dzi o la, ekpɔ ga si le afɔku la ta be womazãe kple nukpɔsafui si wowɔ fi o. Emenye be checkout si wowɔ fi la male gbegblẽ o: ame vɔ̃ si kpɔ website la dzi ate ŋu atrɔ gaɖoƒe ƒe dzesi si wofia na asitsala yeyewo.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## BTCPay Server ƒe ɖoɖo kple Zcash

### Dzra host la ɖo

Zã Linux host si wòkpe ɖe ŋu, administrative shell ƒe mɔ, domain, kple nudzraƒe si manɔ yiyi o na BTCPay ƒe database kple gakotoku ƒe data. Zã BTCPay ƒe goɖoɖo yeye si sɔ kple plugin la. Na HTTPS ƒe ɖoɖo si le afisia la, na domain la nadze host la ƒe dzi eye nàwɔ BTCPay ƒe port kple firewall ƒe hiahiãwo. Ɖo ɖe [official Docker ƒe ɖoɖo ƒe mɔfiawo](https://docs.btcpayserver.org/Docker/installation/) nu na operating-system ƒe gɔmedzedze hiahiãwo kple Docker ƒe ɖoɖo.

Zcash ƒe ɖoɖo si woɖo da ɖeɖe la zãa dukɔ blibo ƒe `lightwalletd` dɔwɔƒe eye menoa Zcash ɣaɣla dzesi ŋɔŋlɔ blibo [full node] ƒe download o. Wò ŋutɔ ƒe Zebra ɣaɣla dzesi ŋɔŋlɔ ƒe dɔwɔwɔ hia memory kple disk space geɖe ŋutɔ; zã [Zebra ƒe hiahiãwo](https://zebra.zfnd.org/user/requirements.html) siwo le fifia ne nèle host ma ƒe lolome tom.

### Server yeye ƒe ɖoɖo

Wɔ nu si gbɔna le administrative shell si BTCPay Docker ƒe mɔfiawo ɖe fia la me. Trɔ `btcpay.example.com` ɖe wò ƒe domain:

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

Mede ZEC dzi le kpɔɖeŋu sia me. Ne wòdi be nàxɔ Bitcoin hã la, wɔ `export BTCPAYGEN_CRYPTO2="btc"` hafi nàwɔ setup eye nàɖo ga ɖe ɣaɣla dzesi ŋɔŋlɔ bubu la ta. Le ɖoɖo si le afɔku xoxo dzi la, lé eƒe currencies siwo wode dzi kple ɖoɖo bubuwo me; kplɔ ZEC ɖe `BTCPAYGEN_CRYPTO` ƒe slot si wometsɔ o me.

Zã **official `btcpayserver/btcpayserver-docker` repository**. Eƒe fifia ƒe [Zcash ƒe akpa](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) wɔa Zkool GraphQL. Mɔfia tsãa siwo zãa `btcpay-zcash` fork ƒe `feat/zec` branch la ɖe gakotoku backend xoxo la ŋu.

Ʋu wò ƒe HTTPS address eye nàŋlɔ account gbãtɔ la enumake; eyae anya server ƒe dzikpɔla. Wɔ asitsala, eye nàʋu **Plugins → Plugin Directory** me, nàɖo **Zcash**. Ɖo kpe edzi be package si wotia nye **2.0.0**, abe ale si wole [plugin directory ƒe entry](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin) me ene, eye nàgbugbɔ BTCPay ne wobia wò. Kpɔ emegbe le **Plugins → Installed Plugins** te.

### Kpɔ gakotoku ƒe dɔwɔƒe ɖa

Docker ƒe akpa si le fifia na BTCPay ƒe ɖoɖo siawo:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

GraphQL endpoint nye gakotoku-dzikpɔ dɔwɔƒe, menye dukɔ blibo ƒe checkout endpoint o. Akpa si woɖo da ɖeɖe la na mɔ na access si me authentication mele o le Docker network la me eye wometsɔ port 8000 ɖe host la ƒe afɔ o. Lé access la ɖe dɔwɔƒe siwo dzi nèka ɖeɖe ko ŋu. Zã xɔxɔ database si le eɖokui ŋutɔ; megblɔ gakotoku-dɔwɔƒe si zãa ga ɖe eŋu o.

Na Zkool dɔwɔƒe si wodzi wɔa dzikpɔ le eɖokui ŋutɔ kple JWT-authentication la, plugin la tše ŋu `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Lé asi na kadodo la eye nàkpɔ token ƒe ɣeyiɣi ƒe nuvɔvɔ abe ale si wòle [configuration reference](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) me ene.

## lightwalletd ƒe kadodo ƒe tiam

### Zã dukɔ blibo ƒe dɔwɔƒe si woɖo da ɖeɖe la

`zcash` ƒe akpa si wozãna ɣeyiɣi sia me dzea Zkool kple `--lwd-url https://zec.rocks:443` dzi. Akpa bubu ƒe hiahiã aɖeke mele o. Dɔwɔwɔ kple synchronization tsa ɖe dɔwɔƒe ma kple wò ŋutɔ ƒe host ŋu.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Ɖe asi ɖe dɔwɔƒe bubu ŋu

Kɔpi Zcash ƒe akpa si le fifia hafi nàtrɔe:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Le `zcash-external.custom.yml` me la, trɔ URL si le `--lwd-url` megbe tẽ la ɖe wò `lightwalletd` endpoint si nètia. Lé Zkool dɔwɔƒe, volumes, kple BTCPay GraphQL ƒe ɖoɖowo me le file la me. Zã TLS na kadodo si dzea dukɔ blibo ƒe network dzi.

Na ɖoɖo si wometrɔ o ɖe nu bubu ŋu la, tia e kple:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Ne nèzã akpa ƒe tiatia bubuwo xoxo la, lé wo me le list siwo wowɔ kple semicolon la me eye nàɖe Zcash ƒe tiatia siwo ƒo nu kple wo ɖa. `.env` ƒe entry si woyɔ be `ZCASH_LIGHTWALLETD` metrɔa endpoint la le akpa si le fifia me o.

<a id="running-your-own-zcash-full-node"></a>

### Wò ŋutɔ ƒe ɣaɣla dzesi ŋɔŋlɔ ƒe dɔwɔwɔ

Official deployment la hã kplɔ [Zcash ƒe ɣaɣla dzesi ŋɔŋlɔ blibo ƒe akpa](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) si me Zebra, `lightwalletd`, kple Zkool le. Kpɔ eƒe image siwo le fifia, resource ƒe hiahiãwo, kple configuration hafi nàde dzi. Le ɖoɖo si me akpa ƒe tiatia bubuwo mele o la, tia e kple:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Lé fragment ƒe tiatia siwo meɖo kple nya la me le host si le afɔku dzi. Ɖo kpɔ be ɣaɣla dzesi ŋɔŋlɔ la kple gakotoku xɔxɔ la sia woaɖo synchronization hafi nàxɔ fexexewo. Lé node RPC, `lightwalletd`, kple gakotoku-dzikpɔ ƒe interfacewo ɖe ɣla; kadodo si wotsɔ kplɔe le teƒe la me me encryption mele o. Ne nèfia `lightwalletd` tso host network si dzi wòka ɖeɖe ŋu yi ɖe afɔ la, wɔ eƒe [production guidance](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Asitsala gakotoku ƒe kadodo

1. Le wò ƒe gazazãsafui gakotoku me la, wɔ xɔxɔ account vovovo na asitsala sia eye nàwɔ backup eƒe gbugbɔxɔxɔ ƒe nyatiwo. Zã gakotoku si ate ŋu aɖe **UFVK** afia na account ma.
2. Tia asitsala si sɔ le BTCPay me, eye nàʋu **Wallets → ZEC**. Safui ƒe kplɔɖoɖo hia mɔ be nàtrɔ asitsala la.
3. Ɖe UFVK la ɖe eme. Mainnet UFVK ƒe gɔmedzedze nye `uview1`. Mègatsɔ gadzraɖoɖi nya, gazazãsafui, fexexe gaɖoƒe ƒe dzesi tsɔtsɔ, alo Sapling ƒe nukpɔsafui xoxo si le eɖokui ŋutɔ o.
4. Ne nàna **Birth Height** la, zã gaɖoɖowo ƒuƒoƒe [block] ƒe teƒe si le account la ƒe dɔwɔwɔ gbãtɔ nu alo ɖe eŋgɔ. Na account yeye, ŋlɔ ɖoɖonu [chain] ƒe teƒe hafi wòaxɔ eƒe fexexe gbãtɔ. Na account si le afɔku, zã eƒe dziedze gbãtɔ alo teƒe si le eŋgɔ be fexexe siwo do go tsã la nava le scan la me.
5. Zi **Add account** be nàkplɔ safui la ɖe eme. Ne wofia xɔxɔ account la vɔ la, tia **Enabled**, tia ƒoɖoɖo ƒe policy, eye nàzi **Save**. Lala na synchronization hafi nàwɔ asitsala ƒe fexexe agbalẽwo.

Le kpɔɖeŋu me, le Zkool me la, ʋu asitsala ƒe account la, tia **Backup** tso account ƒe menu me, eye nàtia **Full** le **Viewing Keys** axa dzi. Kɔpi unified full viewing key la, menye incoming-only key la o. Kpɔ [Zkool ƒe safui-ɖeɖe ƒe mɔfiawo](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Plugin la kpɔa be xɔxɔ account la nye asitsala sia tɔ eye wògbea xɔxɔ safui siwo kɔkɔ ɖe wo nɔewo ŋu, si woɖe ɖe teƒe bubu xoxo. Zã account vovovowo na asitsala siwo le eɖokuiwo ŋutɔ. Kpɔ [gakotoku ƒe ɖoɖo ƒe implementation](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Version 2.0 ate ŋu ade dzesi fexexewo hafi wokua wo. Eƒe ZEC ɖoɖowo kplɔ **Zero Confirmation** ƒe tiatia, fexexe si wòƒo ƒe tiatiawo, kple ƒoɖoɖo ƒe threshold si wò ŋutɔ nàɖo. Na ɖoɖo si lala na nukuku [mining], tia **At Least One** alo threshold si kɔ wu. Zero-confirmation settlement gɔme nye be wòxɔ fexexe hafi wokplɔe ɖe gaɖoɖowo ƒuƒoƒe me; de dzi na e ko ne esɔ kple wò ƒe dɔwɔwɔ ƒe policy.

## Asitsala si le afɔku ƒe yeyeɖoɖo

[2.0.0 ƒe goɖoɖo ƒe nyatiwo](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) gblɔ na dɔwɔlawo siwo le afɔku be woatsi ZEC ƒe fexexewo, na fexexe ƒe agbalẽwo siwo le afɔku la naɖo ɣeyiɣi, eye woatrɔ yi gakotoku yeye kple nukpɔsafui yeye dzi. [migration ƒe agbalẽwo](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) ma `walletd` ƒe ɖoɖowo siwo nye xoxo tso asitsala siwo zãa Zkool xoxo.

Na ɖoɖo xoxo:

1. Tsi fexexe ƒe agbalẽ ZEC yeye ƒe wɔwɔ. Na fexexe ƒe agbalẽ siwo le afɔku la nawu alo naɖo ɣeyiɣi, eye nàle woƒe fexexewo ƒe akɔnta.
2. Wɔ backup na BTCPay PostgreSQL database kple gakotoku ƒe data si sɔ kple e le ɣeyiɣi ma ke me. Lé gakotoku xoxo la kple eƒe gazazãsafui ƒe backup ɖe asi na fexexe siwo wɔ late. Do yeyeɖoɖo la kpɔ le copy si wogbugbɔxɔ me.
3. Trɔ plugin la ɖe **2.0.0** eye nàwɔ `btcpay-update.sh` le official Docker ƒe ɖoɖo me be nàxɔ gakotoku ƒe akpa yeye. Ne nèzã akpa si wò ŋutɔ nèwɔ la, trɔ configuration ma hã.
4. Wɔ xɔxɔ account yeye. Ne ègatrɔ BTCPay asitsala si le afɔku xoxo la, ɖe eƒe ZEC ƒe ɖoɖo xoxo ɖa abe ale si wòle afisia ene hafi nàkplɔ UFVK yeye la ɖe **Wallets → ZEC** te.
5. Do fexexe ƒe agbalẽ yeye kpɔ, eye nàwɔ fexexe agbalẽ bubu na order siwo womexɔ ga na o, eye nàʋu ZEC checkout gake.

Na asitsala si gale ZEC ƒe ɖoɖo xoxo dzi ƒe gatrɔzã, Greenfield ƒe dɔwɔwɔ si woŋlɔe ɖi nye `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Zãe ne èwu cutover ƒe dzraɖoɖowo vɔ, eye nàkplɔ safui yeye la ɖe eme. Eɖea asitsala ƒe fexexe-mɔ ƒe ɖoɖo ɖa, gake eɖea fexexe agbalẽ ƒe xexlẽme ɖe asi. Esia nye migration ƒe dɔwɔwɔ, menye ɖoɖo tsɔtsɔ ƒe afɔɖeɖe o.

Fexexe si wodo ɖe gaɖoƒe ƒe dzesi xoxo aɖe dzi la ava ɖo gakotoku xoxo la me hã. Lé eƒe akɔnta ɖe afi ma; plugin ƒe yeyeɖoɖo matrɔ address xoxowo alo atrɔ ga o.

Na asitsala siwo zãa Zkool backend prerelease xoxo: wɔ README ƒe mɔfia vovovoawo; lé xɔxɔ database la kple asitsala/account ƒe identity me. Import si woɖo kpe edzi ate ŋu alé woƒe addresswo me, gake account number kple label xoxo ko mesɔ be woaɖo kpe edzi be wokplɔ account la ɖe eme abe watch-only ene o. Gbugbɔxɔ database, gakotoku ƒe data, kple plugin si sɔ la ɖekae ne nègbugbɔ yi megbe.

<a id="test-your-zec-payment-flow"></a>

## Fexexe ƒe dodokpɔ

Wɔ fexexe ƒe agbalẽ sue aɖe le **ZEC** me eye nàxɔe kple gakotoku bubu. Kpɔ ga ƒe home kple gaɖoƒe ƒe dzesi, fexexe si wofia le gakotoku xɔxɔ la me, kple BTCPay ƒe fexexe agbalẽ ƒe nɔnɔ mamlɛtɔ.

Kple fexexe si wòƒo ƒe policy la, fexexe agbalẽ aɖe zaa yi tso **New** me ɖe **Processing** me ne wode dzesi fexexe, eye wòyi ɖe **Settled** me ne ƒoɖoɖo ƒe threshold si wobia la de eme. Checkout ƒe animation si wòme nyuie menye fexexe agbalẽ ƒe nɔnɔ ƒe kpɔkpɔ ƒe teƒe o. Ne zero-confirmation settlement le dzi la, **Settled** menɔ ŋutɔ gblɔm be wokplɔe ɖe gaɖoɖowo ƒuƒoƒe me o.

Hafi nàkplɔ asitsala ƒe orderwo ɖe eme la, kpɔ hã ale si wò ƒe integration la wɔa fexexe agbalẽ si ɣeyiɣi do, fexexe si me ga home menɔ blibo o, kple nyadzɔdzɔ siwo gbugbɔna. Tsɔ order la sɔ kple eƒe fexexe agbalẽ eye nàkpɔ fexexe ƒe vodadawo hafi nàwɔ fulfilment. Kpɔ [BTCPay ƒe fexexe agbalẽ ƒe agbalẽwo](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Wò ƒe website ƒe kadodo

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Wɔ API key si wòme asitsala ko ƒe scope le, si ate ŋu awɔ eye wòakpɔ fexexe ƒe agbalẽwo. Lé e ɖe wò ƒe backend me. Mègatsɔe ɖe browser JavaScript alo axa si le dukɔ blibo ƒe ŋkume o. Kplɔ mɔ bubuwo ɖe eme ko ne integration la hia wo.

<a id="example-creating-an-invoice-via-api"></a>

Ɖo fexexe agbalẽ ƒe biaɖe ɖe:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Le kpɔɖeŋu me:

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

`ZEC-CHAIN` nye plugin ƒe fexexe-mɔ ƒe dzesi. Ŋuɖoɖo la me **`id`** kple **`checkoutLink`** le. Dzra fexexe agbalẽ ƒe ID la ɖe order la ŋu eye nàɖo asitsala la ɖe checkout ƒe link ma dzi. Wɔ fexexe agbalẽ yeye na order yeye sia sia; mègazã fexexe agbalẽ si wowu alo si ɣeyiɣi do la abe fexexe ƒe button si manɔ yiyi ene o. Kpɔ [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Fexexe ƒe nyadzɔdzɔwo

Kplɔ webhook ɖe asitsala ƒe ɖoɖowo me be wò ƒe backend naxɔ fexexe agbalẽ ƒe nudzɔdzɔwo. Polling integration si wòwɔ dɔ nyuie ate ŋu axlẽ fexexe agbalẽ ƒe nɔnɔ hã to API la dzi.

Na webhook integration:

- Ɖo kpe `BTCPay-Sig` header la kple webhook secret kple `HMAC-SHA256` le biaɖe ƒe ŋutilã gɔme.
- Wɔ dɔ kple delivery siwo gbugbɔna ne mèwɔ order aɖe fulfilment zi eve o.
- Zã `InvoiceSettled` eye nàɖo kpe fexexe agbalẽ, order si wòle be woalé, ga home, currency, kple fexexe ƒe vodadawo dzi hafi nàwɔ fulfilment. Detection ƒe nudzɔdzɔ ɖeka ko mesɔ o.
- Ɖe fexexe ƒe wɔwɔ ɖe vovo tso browser ƒe redirect gbɔ; asitsala la ate ŋu atu checkout ƒe axa la.

[Greenfield ƒe integration ƒe mɔfia](https://docs.btcpayserver.org/Developers/api/) ƒo nu tso fexexe agbalẽ ƒe nudzɔdzɔwo kple webhook ƒe dɔwɔwɔ ŋu.

<a id="cms-integration"></a>

### WooCommerce

Zã **BTCPay Server na WooCommerce V2** integration si wole dzɔdzɔm ɖo. Le WordPress me la, ʋu **WooCommerce → Settings → BTCPay Settings** eye nàwɔ eƒe kadodo ƒe wizard. Mɔƒeɖoɖo la wɔa API key kple webhook si integration la hia. Emegbe, de gateway la dzi le **WooCommerce → Settings → Payments** te.

De ZEC dzi le BTCPay asitsala si wokplɔ ɖe eme la me, eye nàda test order eye nàɖo kpe edzi be fexexe la trɔa WooCommerce ƒe order ƒe nɔnɔ abe ale si wòdi ene. Wɔ [official WooCommerce V2 ƒe mɔfia](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Buttons kple fiadɔwɔƒe bɔbɔewo

Na website si tsi ɖe teƒe ɖeka alo na donation ƒe axa, zã BTCPay ƒe **Pay Button** si wogenera alo **Point of Sale** app. Esiawo wɔa fexexe agbalẽwo na fexexewo. Na button, ʋu **Plugins → Pay Button**, de dukɔ blibo ƒe fexexe agbalẽ ƒe wɔwɔ dzi na asitsala la abe ale si wogblɔe ene, eye nàkɔpi form si wogenera la. Do button la alo app ƒe link la kpɔ kple ZEC si wode dzi le asitsala la me.

`/i/{invoiceId}` ƒe link tsɔtsɔ ɖea ɖe fexexe agbalẽ ɖeka ko ŋu. Wòate ŋu aɖoe ɖe asitsala ma ŋu na fexexe ma, gake menye checkout si wogazã na amedzro sia sia o. Kpɔ [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) kple [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Dɔwɔwɔ le aƒeme

BTCPay ate ŋu awɔ dɔ le aƒeme ƒe server dzi ne wònɔ afi ma ɣeyiɣi sia ɣeyiɣi ne asitsalawo le fexexe wɔm. Cloudflare Tunnel ate ŋu ana web interface la nakpɔe ne womewɔ inbound port forwarding o. Wɔ [BTCPay Cloudflare Tunnel ƒe mɔfiawo](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) na ɖoɖo si sɔ kple Docker stack.

Na tunnel si wodzi dzikpɔ le asi me, `cloudflared tunnel login` wɔa account certificate; `cloudflared tunnel create` wɔa tunnel la ƒe `<UUID>.json` credentials file. Zã file ma ƒe mɔ si le eme ŋutɔ le configuration la me eye nàwɔ DNS ƒe mɔ la ɖeɖe. Esiawo nye credentials kple afɔɖeɖe vovovowo; kpɔ Cloudflare ƒe [local tunnel ƒe mɔfia](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare trɔa zu ame si le website la ƒe HTTPS ƒe zɔzɔ dome. Tunnel aɖe ate ŋu aɣla origin ƒe address na amedzro tsɔtsɔwo, gake menana checkout la nana ɣaɣla na Cloudflare o. Ɖe BTCPay ƒe web interface la ɖe afɔ to tunnel la dzi, menye Zkool GraphQL endpoint alo node RPC o.

<a id="conclusion"></a>
<a id="resources"></a>

## Agbalẽwo

- [Zcash plugin 2.0.0 ƒe goɖoɖo](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Plugin ƒe configuration kple migration](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Official BTCPay Docker ƒe ɖoɖo](https://github.com/btcpayserver/btcpayserver-docker)
- [Fifia ƒe Zcash Docker fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield API ƒe reference](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay ƒe backup kple gbugbɔxɔxɔ](https://docs.btcpayserver.org/Docker/backup-restore/)
