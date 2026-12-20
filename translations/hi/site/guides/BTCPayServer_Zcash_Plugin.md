<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="पृष्ठ संपादित करें"/>
</a>

# BTCPay Server के साथ Zcash समर्थन: पूर्ण इंस्टॉलेशन और एकीकरण गाइड

BTCPay Server किसी व्यापारी को इनवॉइस बनाने और ZEC को सीधे उनके नियंत्रित वॉलेट (wallet) में स्वीकार करने देता है। Zcash प्लगइन प्रत्येक स्टोर को व्यूइंग की (viewing key) के माध्यम से अलग प्राप्ति खाते से जोड़ता है, इसलिए भुगतान सर्वर भुगतान को खर्च करने के लिए आवश्यक की रखे बिना उनका पता लगा सकता है।

यह गाइड **Zcash प्लगइन 2.0.0**, जो **30 November 2026** को जारी हुआ था, और आधिकारिक Docker डिप्लॉयमेंट को कवर करती है। संस्करण 2.0 में अनेक स्टोर वॉलेट, एक Zkool GraphQL बैकएंड और मेमपूल सूचनाएँ जोड़ी गई हैं। इसका घोषित न्यूनतम BTCPay Server संस्करण **2.3.7** है। [रिलीज़ नोट्स](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) और [प्लगइन आवश्यकताएँ](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs) देखें।

> क्या आप पहले से पुराने प्लगइन के साथ ZEC स्वीकार कर रहे हैं? प्लगइन या वॉलेट सेवा बदलने से पहले [मौजूदा स्टोर को अपग्रेड करना](#upgrading-an-existing-store) पढ़ें। पुराना वैश्विक वॉलेट स्वतः स्वतंत्र स्टोर वॉलेट में परिवर्तित नहीं होता।

<a id="table-of-contents"></a>

## विषय-सूची

- [गोपनीयता और धन पर नियंत्रण](#privacy-and-control-of-funds)
- [BTCPay Server को Zcash के साथ इंस्टॉल करना](#installing-btcpay-server-with-zcash)
- [lightwalletd कनेक्शन चुनना](#choosing-a-lightwalletd-connection)
- [स्टोर वॉलेट कनेक्ट करना](#connecting-a-store-wallet)
- [मौजूदा स्टोर को अपग्रेड करना](#upgrading-an-existing-store)
- [भुगतान का परीक्षण](#testing-a-payment)
- [अपनी वेबसाइट कनेक्ट करना](#connecting-your-website)
- [घर पर होस्टिंग](#hosting-at-home)
- [दस्तावेज़ीकरण](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## गोपनीयता और धन पर नियंत्रण (Zcash payment)

पूर्णतः शील्डेड (shielded) Zcash भुगतान (Zcash payment) प्रेषक, प्राप्तकर्ता और हस्तांतरित राशि को सार्वजनिक ब्लॉकचेन (blockchain) पर्यवेक्षकों से छिपाता है। लेनदेन (transaction) फिर भी ब्लॉकचेन पर मौजूद रहता है, और उसके शुल्क (fee) जैसी जानकारी सार्वजनिक रहती है। ट्रांसपेरेंट (transparent) एड्रेस (address) वाला भुगतान उस ट्रांसपेरेंट पक्ष की जानकारी उजागर करता है। [Zcash लेनदेन की संरचना](https://zodl.com/anatomy-of-zcash/) देखें।

शील्डिंग उस जानकारी को नहीं हटाती जो ग्राहक किसी दुकान को देता है। व्यापारी को अभी भी ऑर्डर और भुगतान विवरण पता होते हैं; चेकआउट सर्वर और उसके वेब ट्रैफ़िक को संभालने वाली सेवाओं की भी अपनी दृश्यता होती है। भुगतान डेटा के साथ-साथ ग्राहक रिकॉर्ड की भी सुरक्षा करें।

<a id="how-btcpay-server-works"></a>

प्लगइन 2.0 में भुगतान पथ यह है:

1. आपकी वेबसाइट इनवॉइस बनाने के लिए BTCPay Server से अनुरोध करती है।
2. प्लगइन स्टोर के केवल-निगरानी Zkool खाते से प्राप्ति एड्रेस का अनुरोध करता है।
3. Zkool सार्वजनिक या स्व-होस्टेड `lightwalletd` सेवा द्वारा प्रदान किए गए Zcash डेटा को स्कैन करता है।
4. BTCPay भुगतान को ट्रैक करता है और अपनी कन्फर्मेशन सेटिंग के अनुसार इनवॉइस अपडेट करता है।
5. आपकी वेबसाइट सूचना प्राप्त करती है या API के माध्यम से इनवॉइस जाँचती है।

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

स्पेंडिंग वॉलेट और उसकी सीड फ्रेज़ (seed phrase) को सर्वर से अलग रखें। BTCPay में केवल **Unified Full Viewing Key (UFVK)** आयात करें। व्यूइंग की वॉलेट जानकारी प्रकट करती है, लेकिन खर्च को अधिकृत नहीं कर सकती। यह फिर भी संवेदनशील है: जो व्यक्ति इसे प्राप्त करता है, वह इसके अंतर्गत आने वाली गतिविधि देख सकता है।

हर स्टोर को अपना अलग Zcash खाता चाहिए। अनेक स्टोर होस्ट की Zkool सेवा साझा कर सकते हैं, लेकिन होस्ट प्रशासक उनकी भुगतान जानकारी देख सकता है। यह साझा सेवा के भीतर स्टोर खातों के बीच अलगाव है, सर्वर ऑपरेटर से गोपनीयता नहीं। [प्लगइन README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) इस व्यवस्था का वर्णन करता है।

स्पेंडिंग की को सर्वर से दूर रखने से चोरी हुई व्यूइंग की के माध्यम से मौजूदा धन खर्च होने से बचता है। इससे समझौता किया गया चेकआउट हानिरहित नहीं बनता: वेबसाइट नियंत्रित करने वाला हमलावर भविष्य के ग्राहकों को दिखाया गया एड्रेस बदल सकता है।

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## BTCPay Server को Zcash के साथ इंस्टॉल करना

### होस्ट तैयार करें

समर्थित Linux होस्ट, प्रशासनिक शेल एक्सेस, एक डोमेन और BTCPay के डेटाबेस तथा वॉलेट डेटा के लिए स्थायी स्टोरेज का उपयोग करें। प्लगइन के अनुकूल वर्तमान BTCPay रिलीज़ का उपयोग करें। नीचे दिए गए सार्वजनिक HTTPS सेटअप के लिए, डोमेन को होस्ट की ओर इंगित करें और BTCPay की पोर्ट तथा फ़ायरवॉल आवश्यकताओं का पालन करें। ऑपरेटिंग-सिस्टम पूर्वापेक्षाओं और Docker के इंस्टॉलेशन के लिए [आधिकारिक Docker डिप्लॉयमेंट निर्देश](https://docs.btcpayserver.org/Docker/installation/) का पालन करें।

डिफ़ॉल्ट Zcash कॉन्फ़िगरेशन एक सार्वजनिक `lightwalletd` सेवा का उपयोग करता है और Zcash का फुल नोड डाउनलोड नहीं करता है। अपना Zebra नोड चलाने के लिए काफी अधिक मेमोरी और डिस्क स्थान चाहिए; उस होस्ट का आकार निर्धारित करते समय वर्तमान [Zebra आवश्यकताओं](https://zebra.zfnd.org/user/requirements.html) का उपयोग करें।

### नया सर्वर इंस्टॉल करें

BTCPay Docker निर्देशों में वर्णित प्रशासनिक शेल में निम्न चलाएँ। `btcpay.example.com` को अपने डोमेन से बदलें:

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

यह उदाहरण ZEC सक्षम करता है। Bitcoin भी स्वीकार करने के लिए, सेटअप चलाने से पहले `export BTCPAYGEN_CRYPTO2="btc"` चलाएँ और अतिरिक्त नोड के लिए संसाधन आवंटित करें। मौजूदा इंस्टॉलेशन पर, इसकी सक्षम मुद्राओं और अन्य सेटिंग को बनाए रखें; ZEC को अप्रयुक्त `BTCPAYGEN_CRYPTO` स्लॉट में जोड़ें।

**आधिकारिक `btcpayserver/btcpayserver-docker` रिपॉज़िटरी** का उपयोग करें। इसका वर्तमान [Zcash खंड](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) Zkool GraphQL चलाता है। `btcpay-zcash` फोर्क की `feat/zec` शाखा का उपयोग करने वाले पुराने निर्देश पिछले वॉलेट बैकएंड का वर्णन करते हैं।

अपना HTTPS एड्रेस खोलें और तुरंत पहला खाता पंजीकृत करें; वह सर्वर प्रशासक बन जाता है। एक स्टोर बनाएँ, फिर **Plugins → Plugin Directory** खोलें और **Zcash** इंस्टॉल करें। पुष्टि करें कि चुना गया पैकेज **2.0.0** है, जैसा कि [प्लगइन डायरेक्टरी प्रविष्टि](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin) में सूचीबद्ध है, और संकेत मिलने पर BTCPay पुनः प्रारंभ करें। परिणाम को **Plugins → Installed Plugins** में जाँचें।

### वॉलेट सेवा जाँचें

वर्तमान Docker खंड ये BTCPay सेटिंग प्रदान करता है:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

GraphQL एंडपॉइंट वॉलेट-प्रबंधन सेवा है, सार्वजनिक चेकआउट एंडपॉइंट नहीं। डिफ़ॉल्ट खंड Docker नेटवर्क के भीतर बिना प्रमाणीकरण एक्सेस की अनुमति देता है और पोर्ट 8000 को होस्ट पर प्रकाशित नहीं करता। एक्सेस को विश्वसनीय सेवाओं तक सीमित रखें। समर्पित प्राप्ति डेटाबेस का उपयोग करें; स्पेंडिंग-वॉलेट सेवा संलग्न न करें।

अलग से प्रबंधित, JWT-प्रमाणित Zkool सेवा के लिए, प्लगइन `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN` का समर्थन करता है। [कॉन्फ़िगरेशन संदर्भ](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) में वर्णित अनुसार कनेक्शन की सुरक्षा करें और टोकन समाप्ति प्रबंधित करें।

## lightwalletd कनेक्शन चुनना

### डिफ़ॉल्ट सार्वजनिक सेवा का उपयोग करें

मानक `zcash` खंड Zkool को `--lwd-url https://zec.rocks:443` के साथ शुरू करता है। किसी अतिरिक्त खंड की आवश्यकता नहीं है। उपलब्धता और सिंक्रनाइज़ेशन उस सेवा के साथ-साथ आपके अपने होस्ट पर निर्भर करते हैं।

<a id="connecting-to-an-external-lightwalletd-node"></a>

### किसी अन्य सेवा से कनेक्ट करें

कस्टमाइज़ करने से पहले वर्तमान Zcash खंड कॉपी करें:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

`zcash-external.custom.yml` में, `--lwd-url` के तुरंत बाद वाले URL को अपने चुने हुए `lightwalletd` एंडपॉइंट में बदलें। फ़ाइल में Zkool सेवा, वॉल्यूम और BTCPay GraphQL सेटिंग बनाए रखें। सार्वजनिक नेटवर्क पर कनेक्शन के लिए TLS का उपयोग करें।

अन्यथा बिना कस्टमाइज़ किए डिप्लॉयमेंट के लिए, इसे इस प्रकार चुनें:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

यदि आप पहले से अन्य वैकल्पिक खंड उपयोग करते हैं, तो उन्हें सेमीकोलन से अलग की गई सूचियों में बनाए रखें और विरोधी Zcash चयन हटाएँ। `.env` नाम की `ZCASH_LIGHTWALLETD` प्रविष्टि वर्तमान खंड में एंडपॉइंट नहीं बदलती।

<a id="running-your-own-zcash-full-node"></a>

### अपना नोड चलाएँ

आधिकारिक डिप्लॉयमेंट में [Zcash फुल-नोड खंड](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) भी शामिल है, जिसमें Zebra, `lightwalletd` और Zkool हैं। इसे सक्षम करने से पहले इसके वर्तमान इमेज, संसाधन आवश्यकताओं और कॉन्फ़िगरेशन की समीक्षा करें। अन्य वैकल्पिक खंडों के बिना कॉन्फ़िगरेशन में, इसे इस प्रकार चुनें:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

मौजूदा होस्ट पर असंबंधित खंड चयन बनाए रखें। भुगतान स्वीकार करने से पहले नोड और प्राप्ति वॉलेट, दोनों के सिंक्रनाइज़ होने की प्रतीक्षा करें। नोड RPC, `lightwalletd` और वॉलेट-प्रबंधन इंटरफेस को निजी रखें; बंडल किया गया स्थानीय कनेक्शन एन्क्रिप्टेड नहीं है। यदि आप `lightwalletd` को विश्वसनीय होस्ट नेटवर्क से बाहर एक्सपोज़ करते हैं, तो उसके [उत्पादन मार्गदर्शन](https://github.com/zcash/lightwalletd#production-usage) का पालन करें।

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## स्टोर वॉलेट कनेक्ट करना

1. अपने स्पेंडिंग वॉलेट में, इस स्टोर के लिए अलग प्राप्ति खाता बनाएँ और इसकी पुनर्प्राप्ति जानकारी का बैकअप लें। ऐसे वॉलेट का उपयोग करें जो उस खाते के लिए **UFVK** निर्यात कर सके।
2. BTCPay में सही स्टोर चुनें, फिर **Wallets → ZEC** खोलें। की आयात करने के लिए स्टोर संशोधित करने की अनुमति आवश्यक है।
3. UFVK पेस्ट करें। मेननेट UFVK `uview1` से शुरू होता है। सीड फ्रेज़, स्पेंडिंग की, सामान्य भुगतान एड्रेस या पुरानी स्वतंत्र Sapling व्यूइंग की दर्ज न करें।
4. यदि आप **Birth Height** प्रदान करते हैं, तो खाते की पहली गतिविधि पर या उससे पहले की ब्लॉक ऊँचाई उपयोग करें। नए बनाए गए खाते के लिए, पहला भुगतान प्राप्त करने से पहले चेन (chain) ऊँचाई रिकॉर्ड करें। मौजूदा खाते के लिए, उसका मूल जन्मदिन या पहले की ऊँचाई उपयोग करें, ताकि पहले के भुगतान स्कैन में शामिल हों।
5. की आयात करने के लिए **Add account** क्लिक करें। प्राप्ति खाता दिखने पर **Enabled** चुनें, कन्फर्मेशन नीति चुनें और **Save** क्लिक करें। ग्राहक इनवॉइस जारी करने से पहले सिंक्रनाइज़ेशन की प्रतीक्षा करें।

उदाहरण के लिए, Zkool में स्टोर का खाता खोलें, खाता मेनू से **Backup** चुनें, और **Viewing Keys** पृष्ठ पर **Full** चुनें। यूनिफ़ाइड फुल व्यूइंग की कॉपी करें, केवल-इनकमिंग की नहीं। [Zkool के की निर्यात निर्देश](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys) देखें।

प्लगइन जाँचता है कि प्राप्ति खाता इसी स्टोर का है और पहले से कहीं और निर्दिष्ट ओवरलैपिंग प्राप्ति की को अस्वीकार करता है। स्वतंत्र स्टोर के लिए अलग खाते उपयोग करें। [वॉलेट सेटअप कार्यान्वयन](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs) देखें।

संस्करण 2.0 भुगतान को माइन होने से पहले पहचान सकता है। इसकी ZEC सेटिंग में **Zero Confirmation** विकल्प, पुष्ट-भुगतान विकल्प और कस्टम कन्फर्मेशन सीमा शामिल है। माइनिंग की प्रतीक्षा करने वाले सेटअप के लिए **At Least One** या अधिक सीमा चुनें। शून्य-कन्फर्मेशन सेटलमेंट का अर्थ ब्लॉक में शामिल होने से पहले भुगतान स्वीकार करना है; इसे केवल तभी सक्षम करें जब यह आपकी पूर्ति नीति से मेल खाता हो।

## मौजूदा स्टोर को अपग्रेड करना

[2.0.0 रिलीज़ नोट्स](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) मौजूदा ऑपरेटर को ZEC भुगतान अक्षम करने, मौजूदा इनवॉइस समाप्त होने देने और नए वॉलेट तथा व्यूइंग की पर स्विच करने का निर्देश देते हैं। [माइग्रेशन दस्तावेज़ीकरण](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) पुराने `walletd` इंस्टॉलेशन को पहले से Zkool उपयोग कर रहे स्टोर से अलग बताता है।

पुराने इंस्टॉलेशन के लिए:

1. नए ZEC इनवॉइस बनाना बंद करें। बकाया इनवॉइस को पूरा या समाप्त होने दें और उनके भुगतान का मिलान करें।
2. BTCPay PostgreSQL डेटाबेस और मिलान वाले वॉलेट डेटा का एक साथ बैकअप लें। देर से आने वाले भुगतान के लिए पुराना वॉलेट और उसका स्पेंडिंग-की बैकअप उपलब्ध रखें। पुनर्स्थापित कॉपी पर अपग्रेड का परीक्षण करें।
3. प्लगइन को **2.0.0** पर अपडेट करें और नया वॉलेट खंड प्राप्त करने के लिए आधिकारिक Docker डिप्लॉयमेंट में `btcpay-update.sh` चलाएँ। यदि आप कस्टम खंड उपयोग करते हैं, तो उस कॉन्फ़िगरेशन को भी अपडेट करें।
4. नया प्राप्ति खाता बनाएँ। यदि मौजूदा BTCPay स्टोर पुन: उपयोग कर रहे हैं, तो **Wallets → ZEC** में नया UFVK आयात करने से पहले नीचे वर्णित अनुसार उसका पुराना ZEC कॉन्फ़िगरेशन साफ़ करें।
5. नए इनवॉइस का परीक्षण करें, फिर अवैतनिक ऑर्डर के लिए प्रतिस्थापन इनवॉइस जारी करें और ZEC चेकआउट पुनः खोलें।

जिस स्टोर में अभी भी पुराना ZEC कॉन्फ़िगरेशन है, उसे पुन: उपयोग करने के लिए दस्तावेज़ित Greenfield ऑपरेशन `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN` है। कटओवर तैयारी पूरी करने के बाद इसका उपयोग करें, फिर नई की आयात करें। यह इनवॉइस इतिहास बनाए रखते हुए स्टोर की भुगतान-विधि सेटिंग हटाता है। यह माइग्रेशन कार्रवाई है, सामान्य इंस्टॉलेशन चरण नहीं।

पुराने एड्रेस पर भेजा गया भुगतान फिर भी पिछले वॉलेट तक पहुँचता है। उसका वहाँ मिलान करें; प्लगइन अपग्रेड करने से पुराने एड्रेस रीडायरेक्ट नहीं होते या धन स्थानांतरित नहीं होता।

पहले से प्री-रिलीज़ Zkool बैकएंड उपयोग कर रहे स्टोर के लिए, README के अलग निर्देशों का पालन करें: प्राप्ति डेटाबेस और स्टोर/खाता पहचान बनाए रखें। सत्यापित आयात अपने एड्रेस बनाए रख सकते हैं, जबकि केवल पुराना खाता नंबर और लेबल यह सिद्ध करने के लिए पर्याप्त नहीं हैं कि खाता केवल-निगरानी के रूप में आयात किया गया था। यदि आप रोल बैक करते हैं, तो मिलान डेटाबेस, वॉलेट डेटा और प्लगइन को एक साथ पुनर्स्थापित करें।

<a id="test-your-zec-payment-flow"></a>

## भुगतान का परीक्षण

**ZEC** में एक छोटा इनवॉइस बनाएँ और किसी अलग वॉलेट से उसका भुगतान करें। राशि और एड्रेस, प्राप्ति वॉलेट में दिखाया गया भुगतान तथा अंतिम BTCPay इनवॉइस स्थिति जाँचें।

पुष्ट-भुगतान नीति के साथ, भुगतान पहचाने जाने पर इनवॉइस सामान्यतः **New** से **Processing** में जाता है, फिर आवश्यक कन्फर्मेशन सीमा पूरी होने पर **Settled** में जाता है। दृश्य चेकआउट एनीमेशन इनवॉइस स्थिति जाँचने का विकल्प नहीं है। यदि शून्य-कन्फर्मेशन सेटलमेंट सक्षम है, तो **Settled** अपने-आप ब्लॉक में शामिल होना सिद्ध नहीं करता।

ग्राहक ऑर्डर कनेक्ट करने से पहले, यह भी जाँचें कि आपका एकीकरण समाप्त इनवॉइस, आंशिक भुगतान और डुप्लिकेट सूचनाओं को कैसे संभालता है। पूर्ति से पहले ऑर्डर को उसके इनवॉइस से मिलाएँ और भुगतान अपवाद जाँचें। [BTCPay इनवॉइस दस्तावेज़ीकरण](https://docs.btcpayserver.org/Users/invoices/) देखें।

<a id="integrating-btcpay-server-with-your-website"></a>

## अपनी वेबसाइट कनेक्ट करना

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

स्टोर-स्कोप्ड API की बनाएँ जो इनवॉइस बना और देख सके। इसे अपने बैकएंड पर रखें। इसे ब्राउज़र JavaScript या सार्वजनिक पृष्ठ में न रखें। अन्य अनुमतियाँ केवल तभी जोड़ें जब एकीकरण को उनकी आवश्यकता हो।

<a id="example-creating-an-invoice-via-api"></a>

इनवॉइस अनुरोध यहाँ भेजें:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

उदाहरण के लिए:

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

`ZEC-CHAIN` प्लगइन का भुगतान-विधि पहचानकर्ता है। प्रतिक्रिया में **`id`** और **`checkoutLink`** शामिल होते हैं। इनवॉइस ID को ऑर्डर के साथ सहेजें और ग्राहक को उस चेकआउट लिंक पर भेजें। प्रत्येक नए ऑर्डर के लिए नया इनवॉइस बनाएँ; पूर्ण या समाप्त इनवॉइस को स्थायी भुगतान बटन के रूप में उपयोग न करें। [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice) देखें।

<a id="setting-up-a-webhook-optional"></a>

### भुगतान सूचनाएँ

स्टोर सेटिंग में वेबहुक जोड़ें, ताकि आपका बैकएंड इनवॉइस इवेंट प्राप्त करे। विश्वसनीय पोलिंग एकीकरण API के माध्यम से इनवॉइस स्थिति भी पढ़ सकता है।

वेबहुक एकीकरण के लिए:

- वेबहुक सीक्रेट और मूल अनुरोध बॉडी के `HMAC-SHA256` का उपयोग करके `BTCPay-Sig` हेडर सत्यापित करें।
- ऑर्डर को दो बार पूरा किए बिना दोहराई गई डिलीवरी संभालें।
- `InvoiceSettled` का उपयोग करें और पूर्ति से पहले इनवॉइस, अपेक्षित ऑर्डर, राशि, मुद्रा और भुगतान अपवाद सत्यापित करें। केवल पहचान इवेंट पर्याप्त नहीं है।
- भुगतान प्रसंस्करण को ब्राउज़र रीडायरेक्ट से स्वतंत्र रखें; ग्राहक चेकआउट पृष्ठ बंद कर सकता है।

[Greenfield एकीकरण गाइड](https://docs.btcpayserver.org/Developers/api/) इनवॉइस इवेंट और वेबहुक हैंडलिंग को कवर करती है।

<a id="cms-integration"></a>

### WooCommerce

अनुरक्षित (maintained) **BTCPay Server for WooCommerce V2** इंटीग्रेशन (integration) का उपयोग करें। WordPress में, **WooCommerce → सेटिंग्स → BTCPay सेटिंग्स** खोलें और इसके कनेक्शन विज़ार्ड का पालन करें। प्राधिकरण प्रवाह इंटीग्रेशन के लिए आवश्यक API की और वेबहुक बनाता है। फिर **WooCommerce → सेटिंग्स → भुगतान** के अंतर्गत गेटवे सक्षम करें।

कनेक्ट किए गए BTCPay स्टोर में ZEC सक्षम करें, फिर परीक्षण ऑर्डर दें और सत्यापित करें कि भुगतान WooCommerce ऑर्डर स्थिति को इच्छानुसार बदलता है। [आधिकारिक WooCommerce V2 गाइड](https://docs.btcpayserver.org/WooCommerce/) का पालन करें।

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### बटन और सरल दुकानें

स्थिर वेबसाइट या दान पृष्ठ के लिए, BTCPay के जनरेट किए गए **Pay Button** या **Point of Sale** ऐप का उपयोग करें। ये भुगतान के लिए इनवॉइस बनाते हैं। बटन के लिए **Plugins → Pay Button** खोलें, निर्देशानुसार स्टोर के लिए सार्वजनिक इनवॉइस निर्माण सक्षम करें और जनरेट किया गया फ़ॉर्म कॉपी करें। स्टोर में ZEC सक्षम करके बटन या ऐप लिंक का परीक्षण करें।

सामान्य `/i/{invoiceId}` लिंक एक इनवॉइस के लिए होता है। उसे उस भुगतान के लिए उस ग्राहक को भेजा जा सकता है, लेकिन वह प्रत्येक आगंतुक के लिए पुन: उपयोग योग्य चेकआउट नहीं है। [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) और [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app) देखें।

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## घर पर होस्टिंग

यदि ग्राहक भुगतान करते समय BTCPay उपलब्ध रहता है, तो यह घरेलू सर्वर पर चल सकता है। Cloudflare Tunnel बिना इनबाउंड पोर्ट फ़ॉरवर्डिंग के वेब इंटरफेस को पहुँच योग्य बना सकता है। [BTCPay Cloudflare Tunnel निर्देश](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) का अनुसरण करें, ताकि डिप्लॉयमेंट Docker स्टैक से मेल खाए।

मैन्युअली प्रबंधित टनल के लिए, `cloudflared tunnel login` खाता प्रमाणपत्र बनाता है; `cloudflared tunnel create` टनल की `<UUID>.json` क्रेडेंशियल फ़ाइल बनाता है। कॉन्फ़िगरेशन में उसी वास्तविक फ़ाइल पथ का उपयोग करें और DNS रूट स्पष्ट रूप से बनाएँ। ये अलग क्रेडेंशियल और चरण हैं; Cloudflare की [स्थानीय टनल गाइड](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/) देखें।

Cloudflare वेबसाइट के HTTPS ट्रैफ़िक के लिए मध्यस्थ बन जाता है। टनल सामान्य आगंतुकों से मूल एड्रेस छिपा सकती है, लेकिन यह चेकआउट को Cloudflare से अनाम नहीं बनाती। BTCPay वेब इंटरफेस को टनल के माध्यम से एक्सपोज़ करें, Zkool GraphQL एंडपॉइंट या नोड RPC को नहीं।

<a id="conclusion"></a>
<a id="resources"></a>

## दस्तावेज़ीकरण

- [Zcash प्लगइन 2.0.0 रिलीज़](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [प्लगइन कॉन्फ़िगरेशन और माइग्रेशन](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [आधिकारिक BTCPay Docker डिप्लॉयमेंट](https://github.com/btcpayserver/btcpayserver-docker)
- [वर्तमान Zcash Docker खंड](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield API संदर्भ](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay बैकअप और पुनर्स्थापना](https://docs.btcpayserver.org/Docker/backup-restore/)
