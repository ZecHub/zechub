<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ìwé"/>
</a>

# BTCPay Server pẹ̀lú Ìrànlọ́wọ́ Zcash: Ìtọ́sọ́nà Fífi Sílẹ̀ àti Ìsopọ̀ Pípé

BTCPay Server ń jẹ́ kí oníṣòwò ṣẹ̀dá àwọn risíìtì kí ó sì gba ZEC tààrà sí Àpò Owó tí òun ń ṣàkóso. Pílágììnì Zcash ń so ilé ìtajà kọ̀ọ̀kan pọ̀ mọ́ àkáǹtì ìgbàwọlé ọ̀tọ̀ nípasẹ̀ viewing key, kí olupin ìsanwó lè rí àwọn ìsanwó láìní àwọn kọ́kọ́rọ́ tí a nílò láti ná wọn lọ́wọ́.

Ìtọ́sọ́nà yìí ṣe àlàyé pílágììnì **Zcash 2.0.0**, tí a tú síta ní **30 Oṣù kọkànlá 2026**, àti fífi Docker sí iṣẹ́ lọ́nà òṣìṣẹ́. Ẹ̀dà 2.0 fi Àpò Owó ilé ìtajà púpọ̀ sí i, ẹ̀yìn-ètò Zkool GraphQL, àti àwọn ìfitónilétí mempool kún un. Ẹ̀dà BTCPay Server tó kéré jù tí ó sọ pé ó nílò ni **2.3.7**. Wo [àwọn àkọsílẹ̀ ìtújáde](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) àti [àwọn ohun tí pílágììnì nílò](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Ṣé o ti ń gba ZEC pẹ̀lú pílágììnì àtijọ́? Ka [Gbígbé ilé ìtajà tó ti wà sí ẹ̀dà tuntun](#upgrading-an-existing-store) kí o tó yí pílágììnì tàbí iṣẹ́ Àpò Owó padà. A kì í yí Àpò Owó àgbáyé àtijọ́ padà sí Àpò Owó ilé ìtajà kọ̀ọ̀kan fúnra rẹ̀.

<a id="table-of-contents"></a>

## Àwọn Àkóónú

- [Àṣírí àti ìṣàkóso owó](#privacy-and-control-of-funds)
- [Fífi BTCPay Server pẹ̀lú Zcash](#installing-btcpay-server-with-zcash) sílẹ̀
- [Yíyan ìsopọ̀ lightwalletd](#choosing-a-lightwalletd-connection)
- [Sísopọ̀ Àpò Owó ilé ìtajà](#connecting-a-store-wallet)
- [Gbígbé ilé ìtajà tó ti wà sí ẹ̀dà tuntun](#upgrading-an-existing-store)
- [Dídánwò ìsanwó](#testing-a-payment)
- [Sísopọ̀ ojú-òpó wẹ́ẹ̀bù rẹ](#connecting-your-website)
- [Gbígbàlejò nílé](#hosting-at-home)
- [Àkọsílẹ̀ Ìtọ́kasí](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Àṣírí àti ìṣàkóso owó

Tí a dáàbò bò patapata Zcash payment fi olùránṣẹ́, olùgbà, àti iye owó tí a gbé kúrò pamọ́ fún àwọn olùṣọ́ blockchain gbangba. Ìṣípò Owó náà ṣì wà lórí blockchain, àwọn ìmọ̀ràn bíi Owó Nẹ́tíwọ́ọ̀kì rẹ̀ sì ṣì jẹ́ gbangba. Ìsanwó tó kan Àdírẹ́sì Kírípítò Gbangba máa ń ṣí ìmọ̀ràn ní apá Gbangba yẹn. Wo [Ìṣètò inú ìṣípò Owó Zcash](https://zodl.com/anatomy-of-zcash/).

Dídáàbò bò kò pa ìsọfúnni tí oníbàárà fún ilé ìtajà rẹ́ rẹ́. Oníṣòwò ṣì mọ àwọn kúlẹ̀kúlẹ̀ àṣẹ àti ìsanwó; olupin ibi tí a ti ń sanwó àti gbogbo iṣẹ́ tó ń bójú tó ìrìnàjò wẹ́ẹ̀bù rẹ̀ náà ní ìwòye tirẹ̀. Dáàbò bo àkọsílẹ̀ oníbàárà àti dátà ìsanwó pẹ̀lú.

<a id="how-btcpay-server-works"></a>

Nínú pílágììnì 2.0, ọ̀nà ìsanwó ni:

1. Ojú-òpó wẹ́ẹ̀bù rẹ béèrè lọ́wọ́ BTCPay Server láti ṣẹ̀dá risíìtì.
2. Pílágììnì náà béèrè Àdírẹ́sì ìgbàwọlé lọ́wọ́ àkáǹtì Zkool ti ilé ìtajà náà, èyí tí ó lè wò nìkan.
3. Zkool ń ṣàyẹ̀wò dátà Zcash tí iṣẹ́ `lightwalletd` gbogbogbò tàbí tí o gbàlejò fúnra rẹ̀ pèsè.
4. BTCPay ń tọpinpin ìsanwó náà, ó sì ń ṣe àtúnṣe ipò risíìtì gẹ́gẹ́ bí àwọn ètò ìjẹ́rìí rẹ̀.
5. Ojú-òpó wẹ́ẹ̀bù rẹ gba ìfitónilétí tàbí ó ṣàyẹ̀wò risíìtì náà nípasẹ̀ API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Pa Àpò Owó ìnáwó àti ọ̀rọ̀ ìmúpadàbọ̀ rẹ̀ mọ́ lọ́tọ̀ sí olupin náà. Kó **Full Viewing Key Àpapọ̀ (UFVK)** nìkan wọ inú BTCPay. Viewing key máa ń ṣí ìsọfúnni Àpò Owó payá ṣùgbọ́n kò lè fúnni ní àṣẹ láti ná owó. Ó ṣì jẹ́ ohun ìkọ̀kọ̀: ẹni tó bá rí i lè ṣàyẹ̀wò ìgbòkègbodò tí ó bo.

Ilé ìtajà kọ̀ọ̀kan nílò àkáǹtì Zcash tirẹ̀ tó yàtọ̀. Ọ̀pọ̀ ilé ìtajà lè pín iṣẹ́ Zkool ti olùgbàlejò kan, ṣùgbọ́n alákòóso olùgbàlejò náà lè rí ìsọfúnni ìsanwó wọn. Èyí ya àwọn àkáǹtì ilé ìtajà sọ́tọ̀ láàrín iṣẹ́ tí wọ́n jọ ń lò, kì í ṣe àṣírí kúrò lọ́dọ̀ ẹni tó ń ṣiṣẹ́ olupin náà. [README pílágììnì](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) ṣàlàyé ètò yìí.

Títọ́jú spending key kúrò lórí olupin máa ń dáàbò bo owó tó ti wà kí a má bàa ná án pẹ̀lú viewing key tí olè jí gbà. Èyí kò sọ ibi ìsanwó tí a ti yabo di ohun tí kò léwu: ẹni tó bá ń ṣàkóso ojú-òpó wẹ́ẹ̀bù náà lè rọ́pò Àdírẹ́sì tí a fihàn sí àwọn oníbàárà ọjọ́ iwájú.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Fífi BTCPay Server pẹ̀lú Zcash sílẹ̀

### Ṣíṣe àtúnṣe olùgbàlejò sílẹ̀

Lo olùgbàlejò Linux tí a fọwọ́ sí, àǹfààní sí ikarahun alákòóso, orúkọ domain kan, àti ibi ìpamọ́ tó péye fún dátábéèṣì BTCPay àti dátà Àpò Owó. Lo ìtújáde BTCPay tuntun tó bá pílágììnì mu. Fún ètò HTTPS gbogbogbò tó wà ní ìsàlẹ̀ yìí, tọ́ka domain náà sí olùgbàlejò, kí o sì tẹ̀lé àwọn ohun tí BTCPay béèrè fún nípa àwọn pọ́ọ̀tì àti ògiri iná. Tẹ̀lé [àwọn ìtọ́sọ́nà fífi Docker sílẹ̀ lọ́nà òṣìṣẹ́](https://docs.btcpayserver.org/Docker/installation/) fún àwọn ohun èlò tí ètò iṣẹ́ nílò àti fífi Docker sílẹ̀.

Ètò Zcash àiyipada máa ń lo iṣẹ́ `lightwalletd` gbogbogbò, kò sì máa ń gba nódù Zcash kíkún sílẹ̀. Ṣíṣe nódù Zebra tirẹ̀ nílò ìrántí àti ààyè disiki púpọ̀ sí i; lo àwọn ohun tí [Zebra nílò](https://zebra.zfnd.org/user/requirements.html) lọ́wọ́lọ́wọ́ nígbà tó o bá ń ṣírò agbára olùgbàlejò yẹn.

### Fífi olupin tuntun sílẹ̀

Ṣe àṣẹ tó wà ní ìsàlẹ̀ yìí nínú ikarahun alákòóso tí àwọn ìtọ́sọ́nà BTCPay Docker ṣàlàyé. Rọ́pò `btcpay.example.com` pẹ̀lú domain rẹ:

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

Àpẹẹrẹ yìí ń ṣiṣẹ́ ZEC. Tí o bá fẹ́ gba Bitcoin pẹ̀lú, ṣiṣẹ́ `export BTCPAYGEN_CRYPTO2="btc"` kí o tó bẹ̀rẹ̀ ìṣètò, kí o sì pèsè agbára fún nódù àfikún náà. Fún fifi sori tó ti wà tẹ́lẹ̀, pa àwọn owó ìnáwó tí a ti ṣiṣẹ́ àti àwọn ètò mìíràn mọ́; fi ZEC kún un ní ààyè `BTCPAYGEN_CRYPTO` tí a kò lò.

Lo **ìkópamọ́ `btcpayserver/btcpayserver-docker` òṣìṣẹ́**. Àjákù [Zcash tó wà lọ́wọ́lọ́wọ́](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) ń ṣiṣẹ́ Zkool GraphQL. Àwọn ìtọ́sọ́nà àtijọ́ tó lo ẹ̀ka `feat/zec` ti fork `btcpay-zcash` ń ṣàlàyé ẹ̀yìn-ètò Àpò Owó ti ìgbà àtijọ́.

Ṣí àdírẹ́sì HTTPS rẹ, kí o sì forúkọsílẹ̀ àkáǹtì àkọ́kọ́ kíákíá; yóò di alákòóso olupin náà. Ṣẹ̀dá ilé ìtajà kan, lẹ́yìn náà ṣí **Plugins → Plugin Directory** kí o sì fi **Zcash** sílẹ̀. Jẹ́rìí pé àpò tí o yàn ni **2.0.0**, gẹ́gẹ́ bí a ṣe ṣe àkójọ rẹ̀ nínú [àkọsílẹ̀ ìtọ́sọ́nà pílágììnì](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), kí o sì tún BTCPay bẹ̀rẹ̀ nígbà tí ó bá béèrè. Ṣàyẹ̀wò àbájáde náà lábẹ́ **Plugins → Installed Plugins**.

### Ṣàyẹ̀wò iṣẹ́ Àpò Owó

Àjákù Docker tó wà lọ́wọ́lọ́wọ́ ń pèsè àwọn ètò BTCPay wọ̀nyí:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Ibi ìkànnì GraphQL jẹ́ iṣẹ́ ìṣàkóso Àpò Owó, kì í ṣe ibi ìkànnì ìsanwó gbogbogbò. Àjákù àiyipada náà gba ààyè láti wọlé láìjẹ́rìí láàárín nẹ́tíwọ́ọ̀kì Docker, kò sì tẹ pọ́ọ̀tì 8000 jáde sí olùgbàlejò. Fi ààyè wọlé mọ́ àwọn iṣẹ́ tí a gbẹ́kẹ̀ lé. Lo dátábéèṣì ìgbàwọlé pàtó kan; má so iṣẹ́ Àpò Owó ìnáwó pọ̀ mọ́ ọn.

Fún iṣẹ́ Zkool tí a ń ṣàkóso lọ́tọ̀ tí JWT ń jẹ́rìí sí, pílágììnì náà ṣe àtìlẹ́yìn fún `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Dáàbò bo ìsopọ̀ náà, kí o sì ṣàkóso ìparí àkókò àmì bí a ti ṣàlàyé nínú [ìtọ́kasí ètò](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Yíyan ìsopọ̀ lightwalletd

### Lo iṣẹ́ gbogbogbò àiyipada

Àjákù `zcash` déédé máa ń bẹ̀rẹ̀ Zkool pẹ̀lú `--lwd-url https://zec.rocks:443`. Kò sí àjákù àfikún tí a nílò. Wíwà iṣẹ́ náà àti ìmúṣiṣẹpọ̀ rẹ̀ sinmi lórí iṣẹ́ yẹn àti olùgbàlejò tìrẹ.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Sopọ̀ mọ́ iṣẹ́ mìíràn

Da àjákù Zcash tó wà lọ́wọ́lọ́wọ́ kọ́ kí o tó ṣe àtúnṣe sí i:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Nínú `zcash-external.custom.yml`, yí URL tó tẹ̀lé `--lwd-url` padà sí ibi ìkànnì `lightwalletd` tí o yàn. Pa iṣẹ́ Zkool, àwọn iwọn didun dátà, àti àwọn ètò BTCPay GraphQL mọ́ nínú fáìlì náà. Lo TLS fún ìsopọ̀ lórí nẹ́tíwọ́ọ̀kì gbogbogbò.

Fún fífi sí iṣẹ́ tí a kò ṣe àtúnṣe sí, yan án pẹ̀lú:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Tí o bá ti ń lo àwọn àjákù àṣàyàn mìíràn, pa wọ́n mọ́ nínú àwọn àkójọ tí àmì semicolon yà sọ́tọ̀, kí o sì yọ àwọn àṣàyàn Zcash tó ń tako ara wọn kúrò. Àkọsílẹ̀ `.env` kan tí orúkọ rẹ̀ ń jẹ́ `ZCASH_LIGHTWALLETD` kò yí ibi ìkànnì tó wà nínú àjákù lọ́wọ́lọ́wọ́ padà.

<a id="running-your-own-zcash-full-node"></a>

### Ṣiṣẹ́ nódù tìrẹ

Fífi sílẹ̀ lọ́nà òṣìṣẹ́ tún ní àjákù nódù kíkún [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) kan tí ó ní Zebra, `lightwalletd`, àti Zkool nínú. Ṣàyẹ̀wò àwọn àwòrán rẹ̀, ohun tí ó nílò fún àwọn ohun èlò, àti ètò rẹ̀ tó wà lọ́wọ́lọ́wọ́ kí o tó ṣiṣẹ́ ẹ. Nínú ètò tí kò ní àjákù àṣàyàn mìíràn, yan án pẹ̀lú:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Pa àwọn àjákù tí kò ní í ṣe pẹ̀lú ara wọn mọ́ lórí olùgbàlejò tó ti wà. Dúró de ìmúṣiṣẹpọ̀ nódù àti Àpò Owó ìgbàwọlé kí o tó gba àwọn ìsanwó. Pa RPC nódù, `lightwalletd`, àti àwọn ìkànnì ìṣàkóso Àpò Owó mọ́ ní ìkọ̀kọ̀; ìsopọ̀ agbègbè tí a kó jọ kò ní ìkọ̀kọ̀ rárá. Tí o bá ṣí `lightwalletd` síta kọjá nẹ́tíwọ́ọ̀kì olùgbàlejò tí a gbẹ́kẹ̀ lé, tẹ̀lé [ìtọ́sọ́nà iṣẹ́ gidi](https://github.com/zcash/lightwalletd#production-usage) rẹ̀.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Sísopọ̀ Àpò Owó ilé ìtajà

1. Nínú Àpò Owó ìnáwó rẹ, ṣẹ̀dá àkáǹtì ìgbàwọlé ọ̀tọ̀ fún ilé ìtajà yìí, kí o sì ṣe àfikún ẹ̀dà ìmúpadàbọ̀ rẹ̀. Lo Àpò Owó tó lè kó **UFVK** jáde fún àkáǹtì yẹn.
2. Yan ilé ìtajà tó tọ́ nínú BTCPay, lẹ́yìn náà ṣí **Wallets → ZEC**. Kí o tó lè kó kọ́kọ́rọ́ náà wọlé, o nílò àṣẹ láti ṣe àtúnṣe sí ilé ìtajà náà.
3. Lẹ̀ UFVK náà. UFVK mainnet máa ń bẹ̀rẹ̀ pẹ̀lú `uview1`. Má tẹ ọ̀rọ̀ ìmúpadàbọ̀, spending key, Àdírẹ́sì ìsanwó lásán, tàbí viewing key Sapling aládàáni àtijọ́ sí i.
4. Tí o bá tẹ **Birth Height** sí i, lo gíga Búlọ́ọ̀kù kan tó dọ́gba pẹ̀lú tàbí tó ṣáájú ìgbòkègbodò àkọ́kọ́ àkáǹtì náà. Fún àkáǹtì tuntun tí a ṣẹ̀ṣẹ̀ dá, kọ gíga chain sílẹ̀ kí o tó gba ìsanwó àkọ́kọ́. Fún àkáǹtì tó ti wà tẹ́lẹ̀, lo ọjọ́ ìbí ìpilẹ̀ rẹ̀ tàbí gíga tó ṣáájú rẹ̀ kí àwọn ìsanwó àtijọ́ lè wà nínú àyẹ̀wò náà.
5. Tẹ **Add account** láti kó kọ́kọ́rọ́ náà wọlé. Nígbà tí àkáǹtì ìgbàwọlé bá hàn, yan **Enabled**, yan ìlànà ìjẹ́rìí, kí o sì tẹ **Save**. Dúró de ìmúṣiṣẹpọ̀ kí o tó ṣe àwọn risíìtì fún oníbàárà.

Fún àpẹẹrẹ, nínú Zkool, ṣí àkáǹtì ilé ìtajà náà, yan **Backup** láti inú àkójọ àkáǹtì, kí o sì yan **Full** lórí ojú-ewé **Viewing Keys**. Da kọ́kọ́rọ́ viewing key kíkún àpapọ̀ náà kọ́, kì í ṣe kọ́kọ́rọ́ ìwọlé-nìkan. Wo [àwọn ìtọ́sọ́nà Zkool fún títẹ kọ́kọ́rọ́ jáde](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Pílágììnì náà máa ń ṣàyẹ̀wò pé àkáǹtì ìgbàwọlé jẹ́ ti ilé ìtajà yìí, ó sì kọ àwọn kọ́kọ́rọ́ ìgbàwọlé tó ti wà tí a ti yan sí ibòmíràn. Lo àkáǹtì ọ̀tọ̀ọ̀tọ̀ fún àwọn ilé ìtajà olómìnira. Wo [ìmúṣẹ ìṣètò Àpò Owó](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Ẹ̀dà 2.0 lè rí àwọn ìsanwó kí a tó ṣe mining wọn. Àwọn ètò ZEC rẹ̀ ní àṣàyàn **Zero Confirmation**, àwọn àṣàyàn ìsanwó tí a ti jẹ́rìí, àti ààlà ìjẹ́rìí àdáni kan. Fún ètò tó dúró de mining, yan **At Least One** tàbí ààlà tó ga jù. Gbígbà ìsanwó láìjẹ́rìí túmọ̀ sí gbígba ìsanwó kí a tó fi kún Búlọ́ọ̀kù; ṣiṣẹ́ ẹ́ bí ó bá bá ìlànà ìmúṣẹ àṣẹ rẹ mu nìkan.

## Gbígbé ilé ìtajà tó ti wà sí ẹ̀dà tuntun

Àwọn [àkọsílẹ̀ ìtújáde 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) ń kọ́ àwọn tó ti ń ṣiṣẹ́ ẹ́ pé kí wọ́n dá àwọn ìsanwó ZEC dúró, kí wọ́n jẹ́ kí àwọn risíìtì tó wà tẹ́lẹ̀ parí tàbí dópin, kí wọ́n sì yí sí Àpò Owó àti viewing key tuntun. [Àkọsílẹ̀ ìṣíkiri](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) ya àwọn fifi sori `walletd` àtijọ́ sọ́tọ̀ kúrò lọ́dọ̀ àwọn ilé ìtajà tó ti ń lo Zkool.

Fún fifi sori àtijọ́:

1. Dá ṣíṣẹ̀dá àwọn risíìtì ZEC tuntun dúró. Jẹ́ kí àwọn risíìtì tí wọ́n ṣì ń dúró parí tàbí dópin, kí o sì ṣe àtúnṣe sí àwọn ìsanwó wọn.
2. Ṣe àfikún ẹ̀dà dátábéèṣì BTCPay PostgreSQL àti dátà Àpò Owó tó bá a mu papọ̀. Pa Àpò Owó àtijọ́ àti àfikún ẹ̀dà spending key rẹ̀ mọ́ fún àwọn ìsanwó tó lè dé pẹ́. Dán ìgbéjáde náà wò lórí ẹ̀dà tí a mú padà bọ̀.
3. Ṣe àtúnṣe pílágììnì sí **2.0.0**, kí o sì ṣiṣẹ́ `btcpay-update.sh` nínú fífi Docker sílẹ̀ lọ́nà òṣìṣẹ́ láti rí àjákù Àpò Owó tuntun. Tí o bá ń lo àjákù àdáni, tún ètò yẹn ṣe àtúnṣe.
4. Ṣẹ̀dá àkáǹtì ìgbàwọlé tuntun. Tí o bá tún lo ilé ìtajà BTCPay tó ti wà, pa ètò ZEC àtijọ́ rẹ̀ rẹ́ gẹ́gẹ́ bí a ti ṣàlàyé ní ìsàlẹ̀ kí o tó kó UFVK tuntun wọlé lábẹ́ **Wallets → ZEC**.
5. Dán risíìtì tuntun wò, lẹ́yìn náà ṣe àwọn risíìtì àrọ́pò fún àwọn àṣẹ tí a kò tíì san, kí o sì tún ibi ìsanwó ZEC ṣí.

Láti tún lo ilé ìtajà kan tó ṣì ní ètò ZEC àtijọ́, iṣẹ́ Greenfield tí a kọ sílẹ̀ ni `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Lo ó lẹ́yìn tí o bá parí àwọn ìmúrasílẹ̀ ṣíṣe ìyípadà, lẹ́yìn náà kó kọ́kọ́rọ́ tuntun wọlé. Ó máa ń yọ ètò ọ̀nà ìsanwó ilé ìtajà náà kúrò, ó sì ń pa ìtàn risíìtì mọ́. Èyí jẹ́ ìgbésẹ̀ ìṣíkiri, kì í ṣe ìgbésẹ̀ fífi sori déédé.

Ìsanwó tí a fi ránṣẹ́ sí Àdírẹ́sì àtijọ́ ṣì máa dé Àpò Owó àtijọ́. Ṣe àtúnṣe sí i níbẹ̀; ṣíṣe àtúnṣe pílágììnì kò ní darí àwọn Àdírẹ́sì àtijọ́ sí ibòmíràn tàbí gbé owó lọ.

Fún àwọn ilé ìtajà tó ti ń lo ẹ̀yìn-ètò Zkool tí a tú síta ṣáájú àkókò rẹ̀, tẹ̀lé àwọn ìtọ́sọ́nà ọ̀tọ̀ nínú README: pa dátábéèṣì ìgbàwọlé àti ìdánimọ̀ ilé ìtajà/àkáǹtì mọ́. Àwọn ìgbéwọlé tí a ti jẹ́rìí lè pa àwọn Àdírẹ́sì wọn mọ́, ṣùgbọ́n nọ́ńbà àkáǹtì àti àmì orúkọ àtijọ́ nìkan kò tó láti fi hàn pé a kó àkáǹtì náà wọlé gẹ́gẹ́ bí èyí tí a lè wò nìkan. Tí o bá yí padà sí ẹ̀dà àtijọ́, mú dátábéèṣì, dátà Àpò Owó, àti pílágììnì tó bá a mu padà bọ̀ papọ̀.

<a id="test-your-zec-payment-flow"></a>

## Dídánwò ìsanwó

Ṣẹ̀dá risíìtì kékeré kan nínú **ZEC** kí o sì san án láti inú Àpò Owó mìíràn. Ṣàyẹ̀wò iye àti Àdírẹ́sì náà, ìsanwó tó hàn nínú Àpò Owó ìgbàwọlé, àti ipò risíìtì BTCPay tó parí.

Pẹ̀lú ìlànà ìsanwó tí a ti jẹ́rìí, risíìtì sábà máa ń yí láti **New** sí **Processing** nígbà tí a bá rí ìsanwó náà, lẹ́yìn náà sí **Settled** nígbà tí ààlà ìjẹ́rìí tí a béèrè bá pé. Ìfihàn ìṣípò lórí ojú ìsanwó kì í ṣe àfidípò fún ṣíṣàyẹ̀wò ipò risíìtì náà. Tí a bá ṣiṣẹ́ ìparí ìsanwó láìjẹ́rìí, **Settled** fúnra rẹ̀ kò fi hàn pé a fi ìsanwó náà kún Búlọ́ọ̀kù kan.

Kí o tó so àwọn àṣẹ oníbàárà pọ̀, tún ṣàyẹ̀wò bí ìsopọ̀ rẹ ṣe ń bójú tó risíìtì tó dópin, ìsanwó apá kan, àti ìfitónilétí àdàkọ. So àṣẹ náà mọ́ risíìtì rẹ̀, kí o sì ṣàyẹ̀wò àwọn ìṣòro ìsanwó kí o tó mú àṣẹ ṣẹ. Wo [àkọsílẹ̀ risíìtì BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Sísopọ̀ ojú-òpó wẹ́ẹ̀bù rẹ

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Ṣẹ̀dá kọ́kọ́rọ́ API tó ní àṣẹ fún ilé ìtajà kan láti ṣẹ̀dá àti wo àwọn risíìtì. Pa á mọ́ lórí ẹ̀yìn-ètò rẹ. Má fi í sínú JavaScript aṣàwákiri JavaScript tàbí ojú-ìwé gbogbogbò. Fi àwọn àṣẹ mìíràn kún un nígbà tí ìsopọ̀ náà bá nílò wọn nìkan.

<a id="example-creating-an-invoice-via-api"></a>

Fi ìbéèrè risíìtì ránṣẹ́ sí:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Fún àpẹẹrẹ:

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

`ZEC-CHAIN` ni ìdánimọ̀ ọ̀nà ìsanwó ti pílágììnì náà. Ìdáhùn náà ní **`id`** àti **`checkoutLink`** nínú. Fi ìdánimọ̀ risíìtì pamọ́ mọ́ àṣẹ náà, kí o sì fi oníbàárà ránṣẹ́ sí ọ̀nà ìsanwó risíìtì yẹn. Ṣẹ̀dá risíìtì tuntun fún gbogbo àṣẹ tuntun; má lo risíìtì tí a ti parí tàbí tó ti dópin gẹ́gẹ́ bí bọ́tìnì ìsanwó títí láé. Wo [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Àwọn ìfitónilétí ìsanwó

Fi webhook kún ètò ilé ìtajà náà kí ẹ̀yìn-ètò rẹ lè gba àwọn ìṣẹ̀lẹ̀ risíìtì. Ìsopọ̀ ìwádìí tó ṣeé gbẹ́kẹ̀ lé tún lè ka ipò risíìtì nípasẹ̀ API.

Fún ìsopọ̀ webhook:

- Jẹ́rìí akọlé `BTCPay-Sig` nípa lílo àṣírí webhook àti `HMAC-SHA256` ti àkóónú ìbéèrè ìpilẹ̀.
- Bójú tó àwọn ìfijiṣẹ́ tí a tún ṣe láìmú àṣẹ ṣẹ lẹ́ẹ̀mejì.
- Lo `InvoiceSettled`, kí o sì jẹ́rìí risíìtì, àṣẹ tí a retí, iye, irú owó, àti àwọn ìṣòro ìsanwó kí o tó mú àṣẹ ṣẹ. Ìṣẹ̀lẹ̀ rírí ìsanwó nìkan kò tó.
- Pa ṣíṣe ìsanwó mọ́ lọ́tọ̀ kúrò lọ́dọ̀ ìdarí aṣàwákiri; oníbàárà lè ti ojú-ìwé ìsanwó náà pa.

[Ìtọ́sọ́nà ìsopọ̀ Greenfield](https://docs.btcpayserver.org/Developers/api/) bo àwọn ìṣẹ̀lẹ̀ risíìtì àti bí a ṣe ń bójú tó webhook.

<a id="cms-integration"></a>

### WooCommerce

Lo ìsopọ̀ **BTCPay Server tí a ń tọ́jú déédé fún ẹ̀dà V2 WooCommerce**. Nínú WordPress, ṣí **WooCommerce → Settings → BTCPay Settings** kí o sì tẹ̀lé ìtọ́sọ́nà ìsopọ̀ rẹ̀. Ọ̀nà ìfúnni àṣẹ máa ń ṣẹ̀dá kọ́kọ́rọ́ API àti webhook tí ìsopọ̀ náà nílò. Lẹ́yìn náà, ṣiṣẹ́ ẹnu-ọ̀nà ìsanwó náà lábẹ́ **WooCommerce → Settings → Payments**.

Ṣiṣẹ́ ZEC nínú ilé ìtajà BTCPay tí a so pọ̀, lẹ́yìn náà ṣe àṣẹ ìdánwò, kí o sì jẹ́rìí pé ìsanwó náà yí ipò àṣẹ WooCommerce padà gẹ́gẹ́ bí a ti fẹ́. Tẹ̀lé [ìtọ́sọ́nà WooCommerce V2 òṣìṣẹ́](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Àwọn bọ́tìnì àti àwọn ilé ìtajà rírọrùn

Fún ojú-òpó wẹ́ẹ̀bù tí kò yí padà tàbí ojú-ìwé ẹ̀bùn, lo **Pay Button** tí BTCPay ṣẹ̀dá tàbí ìṣàfilọ́lẹ̀ **Point of Sale**. Àwọn wọ̀nyí máa ń ṣẹ̀dá àwọn risíìtì fún ìsanwó. Fún bọ́tìnì kan, ṣí **Plugins → Pay Button**, ṣiṣẹ́ ṣíṣẹ̀dá risíìtì gbogbogbò fún ilé ìtajà náà gẹ́gẹ́ bí a ti tọ́ ọ́n, kí o sì da fọ́ọ̀mù tí a ṣẹ̀dá kọ́. Dán bọ́tìnì náà tàbí ìjápọ̀ ìṣàfilọ́lẹ̀ wò pẹ̀lú ZEC tí a ti ṣiṣẹ́ nínú ilé ìtajà náà.

Ìjápọ̀ `/i/{invoiceId}` lásán jẹ́ ti risíìtì kan. O lè fi í ránṣẹ́ sí oníbàárà yẹn fún ìsanwó yẹn, ṣùgbọ́n kì í ṣe ibi ìsanwó tí gbogbo àlejò lè tún lò. Wo [Bọ́tìnì Ìsanwó](https://docs.btcpayserver.org/Apps/#payment-button) àti [Ibi Ìsanwó](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Gbígbàlejò nílé

BTCPay lè ṣiṣẹ́ lórí olupin ilé bí ó bá wà lórí ayélujára nígbà tí àwọn oníbàárà bá ń sanwó. Túnàlì Cloudflare lè jẹ́ kí a dé ojú-ìwé wẹ́ẹ̀bù láìsí ìdarí pọ́ọ̀tì ìwọlé. Tẹ̀lé [àwọn ìtọ́sọ́nà Túnàlì Cloudflare BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) fún fífi sílẹ̀ tó bá àkójọpọ̀ Docker mu.

Fún túnàlì tí a ń ṣàkóso fúnra wa, `cloudflared tunnel login` máa ń ṣẹ̀dá ìwé-ẹ̀rí àkáǹtì; `cloudflared tunnel create` máa ń ṣẹ̀dá fáìlì ẹ̀rí `<UUID>.json` ti túnàlì náà. Lo ọ̀nà fáìlì gidi yẹn nínú ètò, kí o sì ṣẹ̀dá ọ̀nà DNS ní kedere. Àwọn wọ̀nyí jẹ́ ẹ̀rí àti ìgbésẹ̀ ọ̀tọ̀ọ̀tọ̀; wo Cloudflare[ìtọ́sọ́nà túnàlì agbègbè](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare di alárinà fún ìrìnàjò HTTPS ojú-òpó wẹ́ẹ̀bù náà. Túnàlì lè fi àdírẹ́sì ìpilẹ̀ pamọ́ fún àwọn àlejò lasán, ṣùgbọ́n kò sọ ibi ìsanwó di àìdánimọ̀ fún Cloudflare. Fi ojú-ìwé wẹ́ẹ̀bù BTCPay hàn nípasẹ̀ túnàlì náà, kì í ṣe ibi ìkànnì Zkool GraphQL tàbí RPC nódù.

<a id="conclusion"></a>
<a id="resources"></a>

## Àkọsílẹ̀ Ìtọ́kasí

- [Pílágììnì Zcash, ìtújáde 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Ètò pílágììnì àti ìṣíkiri](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Fífi BTCPay Docker sílẹ̀ lọ́nà òṣìṣẹ́](https://github.com/btcpayserver/btcpayserver-docker)
- [Àjákù Zcash Docker tó wà lọ́wọ́lọ́wọ́](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Ìtọ́kasí Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Ṣíṣe àfikún ẹ̀dà àti mímú BTCPay padà bọ̀](https://docs.btcpayserver.org/Docker/backup-restore/)
