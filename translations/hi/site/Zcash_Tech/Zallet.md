<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet एक फुल-नोड Zcash वॉलेट है, जिसे Rust में लिखा गया है। यह उस वॉलेट की जगह लेता है जो पहले `zcashd` में शामिल था। `zcashd` के 18 जुलाई 2026 को ब्लॉक ऊँचाई 3417100 पर End-of-Support पड़ाव पर पहुँचने के बाद, कंसेंसस और वॉलेट की जिम्मेदारियाँ अलग कर दी गईं: **Zebra** या **Zakura** चेन को वैलिडेट करते हैं, और **Zallet** कीज़ रखता है, नोट स्कैन करता है, और वॉलेट JSON-RPC उपलब्ध कराता है।

Zallet अभी **बीटा** में है। इसकी पूरी समीक्षा नहीं हुई है। बदलावों के कारण वॉलेट को मिटाकर फिर से बनाना पड़ सकता है। [The Zallet Book](https://zcash.github.io/zallet/) में सुरक्षा चेतावनियाँ पढ़े बिना, बड़ी मात्रा में ZEC के लिए इसे प्रोडक्शन कस्टडी न मानें।

---

## संक्षेप में

- Zallet एक **फुल-नोड RPC वॉलेट** है, मोबाइल लाइट वॉलेट या कंसेंसस नोड नहीं।
- यह `zcashd` के वॉलेट वाले हिस्से की जगह लेता है। नोड वाला हिस्सा [Zebra](/zcash-tech/zebra-full-node) या [Zakura](/zcash-tech/zakura-node) है।
- **Rust** में लिखा गया है, MIT / Apache-2.0 के तहत दोहरे लाइसेंस वाला है, और [zcash/zallet](https://github.com/zcash/zallet) में मेंटेन किया जाता है।
- नवीनतम प्रकाशित रिलीज़: **v0.1.0-beta.4** (2 नवंबर 2026)। यह [NU7](NU7.md) के अनुसार है और इसके लिए `zebrad` **7.0.0 या बाद का संस्करण** आवश्यक है।
- चेन डेटा एक बैकएंड, **zebra**, से पढ़ता है: उसी होस्ट पर `zebrad` की स्टेट डायरेक्टरी के विरुद्ध `ReadStateService`, साथ में Zebra का JSON-RPC। Zaino बैकएंड को v0.1.0-beta.4 में हटा दिया गया।
- **zcashd-संगत JSON-RPC** का एक उपसमुच्चय उपलब्ध कराता है। कुछ मेथड बदले गए हैं; कुछ जानबूझकर छोड़ दिए गए हैं।
- की मटेरियल हमेशा **age** से एन्क्रिप्टेड होता है। लेनदेन का इतिहास, एड्रेस और व्यूइंग कीज़ `wallet.db` में स्पष्ट रूप में रखे जाते हैं।
- एक ही हस्ताक्षरित आर्काइव में दो बाइनरी शामिल हैं: `zallet` (लॉन्चर) और `zallet-zebra`। वॉलेट सिंक करने के लिए **केवल Linux**: अभी macOS या Windows पर कोई चेन बैकएंड नहीं चलता।
- `zallet backup` (beta.4 में नया) चालू या बंद वॉलेट का एक सुसंगत स्नैपशॉट लेता है।
- आधिकारिक दस्तावेज़: [The Zallet Book](https://zcash.github.io/zallet/)।

---

## Zallet क्यों मौजूद है

`zcashd` ने Bitcoin Core से निकले कंसेंसस नोड और वॉलेट को एक ही प्रोसेस में जोड़ा था। अब वह डिज़ाइन मौजूद नहीं है।

| भूमिका | पुराना स्टैक | मौजूदा स्टैक |
|------|-----------|---------------|
| कंसेंसस / P2P | `zcashd` | Zebra (`zebrad`) या Zakura |
| वॉलेट / कीज़ / बैलेंस | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| लाइट-क्लाइंट इंडेक्सर | `lightwalletd` | Zaino या `lightwalletd` |

वॉलेट को नोड से अलग करने का मतलब है:

- कीज़ को स्थानांतरित किए बिना नोड सॉफ़्टवेयर बदला जा सकता है (Zebra बनाम Zakura)।
- वॉलेट स्कैनिंग और खर्च करने का अधिकार अलग से लॉकडाउन किए जा सकने वाले प्रोसेस में रहते हैं।
- RPC के अर्थ ZIP 32 अकाउंट, यूनिफाइड एड्रेस और PCZT की दिशा में विकसित हो सकते हैं, और `zcashd` की पुरानी विशेषताओं पर जमे नहीं रहते।

Zallet उन ऑपरेटर के लिए बनाया गया वॉलेट है, जो पहले `zcashd` को हॉट वॉलेट, एक्सचेंज बैकएंड, फॉसेट या माइनिंग भुगतान वॉलेट के रूप में चलाते थे।

---

## स्थिति

Zallet **बीटा** में है।

व्यवहार में इसका मतलब:

- किसी भी बीटा में बदलाव आ सकते हैं। आपको डेटा डायरेक्टरी मिटाकर फिर से शुरू करना पड़ सकता है।
- हर `zcashd` वॉलेट RPC को पोर्ट नहीं किया गया है।
- कुछ पोर्ट किए गए मेथड के अर्थ `zcashd` से अलग हैं। इंटीग्रेशन को [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) पढ़ना चाहिए।
- क्रेट अभी विकासाधीन हैं और उनकी पूरी समीक्षा नहीं हुई है।
- Zallet **Rust लाइब्रेरी नहीं** है। अगर आप इस पर लाइब्रेरी के रूप में निर्भर करते हैं, तो कोई गारंटी नहीं है।

फ़ीडबैक [GitHub issues](https://github.com/zcash/zallet/issues/new) या [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) के `#wallet-dev` चैनल पर दें।

योजना है कि वांछित RPC इंटरफ़ेस तैयार होने के बाद स्थिर चरण शुरू किया जाए। इसके बाद कॉलर से अपेक्षा होगी कि वे दस्तावेज़ में बताए गए अर्थों के अंतर सहित, Zallet के मेथड पर माइग्रेट करें।

---

## आर्किटेक्चर

Zallet को Cargo वर्कस्पेस में बाँटा गया है, ताकि हर चेन बैकएंड अपनी निर्भरता ग्राफ़ के अनुसार काम कर सके। v0.1.0-beta.4 से केवल zebra बैकएंड शामिल है।

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

दोनों बाइनरी एक ही `wallet.db` खोलते हैं। v0.1.0-beta.3 तक `zallet-zaino` बैकएंड भी था। अगर आपकी `zallet.toml` में `backend = "zaino"` लिखा है, तो उसे `backend = "zebra"` में बदलें। वॉलेट डेटाबेस को माइग्रेट करने की ज़रूरत नहीं है, और डेटा डायरेक्टरी में पुराना `zaino` फ़ोल्डर हटाया जा सकता है।

zebra बैकएंड, `zebrad` का स्टेट डेटाबेस सीधे पढ़ता है, इसलिए इसे `indexer` फ़ीचर के साथ बनाया गया `zebrad` और उसी होस्ट पर उसकी स्टेट डायरेक्टरी चाहिए। जब तक केवल नेटवर्क वाला बैकएंड नहीं आता ([zallet#900](https://github.com/zcash/zallet/pull/900)), एक कंटेनर में चल रहा Zallet नेटवर्क के ज़रिए दूसरे कंटेनर में चल रहे `zebrad` से बात करने का कोई समर्थित सेटअप नहीं है।

आम डिप्लॉयमेंट:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet एक **फुल-नोड वॉलेट** है: इसे स्थानीय वैलिडेटिंग नोड चाहिए। यह लाइट क्लाइंट नहीं है। लाइट वॉलेट और कॉम्पैक्ट-ब्लॉक सर्वर के लिए [Zaino](/zcash-tech/zaino) और [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) देखें।

Zcash Foundation का [Z3](https://github.com/ZcashFoundation/z3) कंपोज़ स्टैक Zebra + Zallet को साथ चलाता है, और बाहरी लाइट क्लाइंट के लिए वैकल्पिक स्टैंडअलोन Zaino भी उपलब्ध कराता है। इसकी पिन की गई इमेज, NU7 और Zallet beta.4 से पहले की हैं: इसका उपयोग करने से पहले [Z3 Stack](Z3_Stack.md) देखें।

---

## अकाउंट, एड्रेस और कीज़

Zallet को `zcashd` के एक ही इम्प्लिसिट अकाउंट के बजाय ZIP 32 अकाउंट के आधार पर बनाया गया है।

- एक वॉलेट में **कई BIP 39 निमोनिक** हो सकते हैं। हर निमोनिक एक स्वतंत्र स्पेंड रूट है, जिसकी पहचान **सीड फ़िंगरप्रिंट** (`zip32seedfp1…`) से होती है।
- **अकाउंट** सीड से ZIP 32 अकाउंट इंडेक्स के ज़रिए निकाले जाते हैं। एक Zallet इंस्टेंस के भीतर उनकी स्थानीय **UUID** भी होती है। अकाउंट की पोर्टेबल पहचान `(seedfp, account index)` है।
- एड्रेस **ZIP 316 यूनिफाइड एड्रेस** होते हैं, जो `z_getaddressforaccount` से बनाए जाते हैं। एक अकाउंट के कई डायवर्सिफ़ाइड एड्रेस हो सकते हैं; शील्डेड रिसीवर ऑन-चेन लिंक नहीं किए जा सकते।
- इम्पोर्ट की गई स्पेंडिंग कीज़ (`z_importkey`) और केवल देखने वाले एड्रेस (`z_importaddress`) UUID अकाउंट बन जाते हैं, जिनका कोई निमोनिक नहीं होता।
- व्यूइंग कीज़ एक्सपोर्ट और इम्पोर्ट की जा सकती हैं (`z_exportviewingkey`, `z_importviewingkey`), जिनमें यूनिफाइड फुल व्यूइंग कीज़ और इनकमिंग व्यूइंग कीज़ शामिल हैं।

`getnewaddress` लागू नहीं है। `z_getnewaccount` और `z_getaddressforaccount` का उपयोग करें।

अगर `keystore.require_backup` चालू है (यह `zcashd` के `walletrequirebackup` का माइग्रेट किया हुआ रूप है), तो Zallet ऐसे निमोनिक से नया स्पेंडिंग अधिकार निकालने से मना करता है, जिसके बैकअप की पुष्टि नहीं की गई है।

---

## एन्क्रिप्शन और बैकअप

की मटेरियल **हमेशा** एन्क्रिप्टेड होता है। बिना एन्क्रिप्शन वाला कोई मोड नहीं है और न ही कोई `encryptwallet` RPC है — वह `zcashd` मेथड कभी पूरी तरह समर्थित नहीं था।

- सेटअप एक **age** आइडेंटिटी बनाता है; डिफ़ॉल्ट पाथ `{datadir}/encryption-identity.txt` है।
- निमोनिक और इम्पोर्ट की गई स्पेंडिंग कीज़, `wallet.db` में age सिफ़रटेक्स्ट के रूप में रखी जाती हैं।
- डेटाबेस का बाकी हिस्सा **एन्क्रिप्टेड नहीं** है। अगर किसी को फ़ाइल मिल जाए, तो इतिहास, एड्रेस और व्यूइंग कीज़ पढ़े जा सकते हैं।
- आइडेंटिटी को पासफ़्रेज़ से रैप किया जा सकता है (`generate-encryption-identity -p`)। अनलॉक करने के लिए `walletpassphrase` RPC और लॉक करने के लिए `walletlock` का उपयोग करें।
- आइडेंटिटी फ़ाइल या उसका पासफ़्रेज़ खो जाने पर स्पेंडिंग कीज़ वापस नहीं पाई जा सकतीं। आइडेंटिटी, हर निमोनिक और (अलग से, एन्क्रिप्ट करके) अपनी रखी हुई किसी भी `wallet.db` कॉपी का बैकअप लें।

Zallet के चलते समय `wallet.db` को हाथ से कॉपी करना सुरक्षित बैकअप नहीं है: SQLite में गड़बड़ी हो सकती है। v0.1.0-beta.4 से [`backup` कमांड](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) का उपयोग करें:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

यह चालू या बंद वॉलेट का लेनदेन-सुसंगत, इंटेग्रिटी-जाँचा हुआ स्नैपशॉट लिखता है। डायरेक्टरी देने पर यह फ़ाइल का नाम `zallet-wallet-backup-<UTC time>.db` रखता है, और किसी मौजूदा फ़ाइल को कभी ओवरराइट नहीं करता। अगर लगातार वॉलेट राइट (उदाहरण के लिए शुरुआती सिंक के दौरान) कॉपी को बार-बार शुरू करवाते रहें, तो यह 10 मिनट बाद स्पष्ट रूप से छोड़ देता है: बाद में फिर कोशिश करें या पहले वॉलेट बंद करें। बैकअप में age आइडेंटिटी फ़ाइल **शामिल नहीं** होती। उसका एक बार बैकअप लेकर उसे डेटाबेस बैकअप से अलग रखें, क्योंकि दोनों रखने वाला कोई भी व्यक्ति कीज़ को डिक्रिप्ट कर सकता है।

---

## JSON-RPC

Zallet HTTP पर Basic auth के साथ `zcashd` वॉलेट RPC का एक उपसमुच्चय लागू करता है। इसे लूपबैक पर बाइंड करें। रिमोट उपयोग के लिए एन्क्रिप्टेड टनल का इस्तेमाल करें। `rpc.allow_insecure_remote_bind` मौजूद है और असुरक्षित है।

`zcashd` से उल्लेखनीय अंतर:

- `getwalletinfo` के बैलेंस फ़ील्ड खाली हैं। `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` का उपयोग करें।
- शुल्क **ZIP 317** के अनुसार हैं। कोई `settxfee` नहीं है।
- खर्च बनाने का काम **PCZT** (आंशिक रूप से बनाए गए Zcash लेनदेन, ZIP 374) की ओर बढ़ रहा है। बीटा सीरीज़ में PCZT RPC शामिल हुए।
- वॉलेट के सिंक होने या रीऑर्ग से उबरने के दौरान एक वैश्विक **सिंक लॉक**, बैलेंस और खर्च RPC को रोकता है (`ClientInInitialDownload` / `ForbiddenBySafeMode`)।

जानबूझकर छोड़े गए मेथड में `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` और `encryptwallet` शामिल हैं। इनके विकल्प [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) में दिए गए हैं।

---

## आवश्यकताएँ और ज्ञात समस्याएँ

[Zebra की Zallet](https://zebra.zfnd.org/user/zallet.html) पुस्तक-पृष्ठ से:

- **संस्करणों का मेल रखें।** Zallet 0.1.0-beta.4, NU7 के अनुसार है और इसके `zebra` बैकएंड के लिए zebrad 7.0.0 या बाद का संस्करण आवश्यक है ([release notes](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4))। पुराने बीटा (0.1.0-beta.3) डेटाबेस फ़ॉर्मैट 28 पढ़ते हैं, जिसे Zebra 6.x लिखता है, और वे फ़ॉर्मैट 29 वाली स्टेट नहीं पढ़ सकते, जिसे Zebra 7.0.0 लिखता है।
- **एक ही मशीन पर रखें।** Zallet, zebrad की कैश डायरेक्टरी सीधे पढ़ता है, इसलिए इसे zebrad वाली मशीन पर ही चलना चाहिए। रिमोट बैकएंड अभी केवल प्रस्ताव है ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899))।
- **इंडेक्सर बिल्ड।** zebrad को `indexer` फ़ीचर के साथ बनाया जाना चाहिए। रिलीज़ बाइनरी और प्रकाशित Docker इमेज में यह शामिल नहीं है। इसके बिना, Zallet शुरू तो होता है, लेकिन खाली स्पेंडिंग-लेनदेन इंडेक्स पढ़ता है।
- **इंडेक्सर को निजी रखें।** इंडेक्सर gRPC सेवा में ऑथेंटिकेशन नहीं है। इसे लूपबैक पर बाइंड करें (बुक में 127.0.0.1:8230 और JSON-RPC के लिए 127.0.0.1:8232 का उपयोग है)।
- **बैकएंड।** 0.1.0-beta.4 से Zebra, Zallet का एकमात्र चेन बैकएंड है। Zaino बैकएंड हटा दिया गया।

---

## शुरुआत करना

आधिकारिक इंस्टॉल विकल्प (Debian पैकेज, Docker, रिलीज़ बाइनरी) [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) में दिए गए हैं। रिलीज़ आर्काइव के नाम `zallet-v<version>-linux-<amd64|arm64>.tar.gz` हैं और उनमें `zallet` तथा `zallet-zebra` होते हैं। Docker इमेज, `zodlinc/zallet` के रूप में प्रकाशित की जाती हैं।

नया वॉलेट बनाने का न्यूनतम तरीका:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

`[indexer]` को स्थानीय `zebrad` JSON-RPC एंडपॉइंट पर `validator_address` के साथ पॉइंट करें। यह आवश्यक है और डिफ़ॉल्ट रूप से localhost पर सेट नहीं होता। zebra बैकएंड को `[indexer.read_state_service]` और `indexer` फ़ीचर के साथ बनाया गया `zebrad` 7.0.0 या बाद का संस्करण भी चाहिए। उसकी स्टेट डायरेक्टरी उसी होस्ट पर होनी चाहिए, ताकि Zallet सीधे चेन स्टेट पढ़ सके। `indexer.db_path` में केवल हटाए गए Zaino बैकएंड को कॉन्फ़िगर किया गया था: अब चेतावनी के साथ इसे अनदेखा किया जाता है।

दोहरे रूप से बनाए जा सकने वाले इमेज, [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make) से बनाए जा सकते हैं।

---

## zcashd से माइग्रेट करना

पुरानी `zcashd` डेटा डायरेक्टरी तब तक रखें, जब तक बैलेंस की पुष्टि और रिस्टोर का परीक्षण न कर लें।

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` केवल `zcashd-import` फ़ीचर वाले बिल्ड में है। `wallet.dat` पढ़ने के लिए **Berkeley DB 6.2** से `db_dump` चाहिए, जिसका उपयोग `zcashd` करता था।

ऑपरेटर के लिए चरण-दर-चरण नोट: [Migration Guide: zcashd से Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)।

---

## Zallet का दूसरे सॉफ़्टवेयर से संबंध

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| यह क्या है | फुल-नोड RPC वॉलेट | शील्डेड-फर्स्ट वॉलेट सर्वर | अंतिम-उपयोगकर्ता के वॉलेट | कंसेंसस नोड | इंडेक्सर / lightwalletd का विकल्प |
| किसकी जगह लेता है | `zcashd` वॉलेट | सीधे इस्तेमाल किया जा सकने वाला `zcashd` क्लोन नहीं | मोबाइल/डेस्कटॉप ऐप | `zcashd` नोड | `lightwalletd` |
| स्थानीय नोड चाहिए | हाँ | हाँ (डिफ़ॉल्ट रूप से Zebra) | नहीं (लाइट क्लाइंट) | यह खुद नोड है | हाँ |
| zcashd RPC संगतता | संगतता के रास्ते के रूप में डिज़ाइन किया गया | केवल चुना हुआ छोटा उपसमुच्चय | लागू नहीं | आंशिक / Zakura संगतता मोड | अलग API |
| कस्टडी मॉडल | ऑपरेटर `wallet.db` में कीज़ रखता है | सीड से रिकवर किया जा सकने वाला सर्वर | उपयोगकर्ता के डिवाइस कीज़ | कोई वॉलेट नहीं | कोई कीज़ नहीं |

Zallet और **zecd** दोनों, Zebra के सामने रखे जा सकते हैं। Zallet चुनें, जब आपको `z_*` वॉलेट इंटरफ़ेस और `wallet.dat` से माइग्रेशन का रास्ता चाहिए। zecd चुनें, जब आपको ऐसा शील्डेड-फर्स्ट सर्वर चाहिए जो स्पष्ट रूप से `zcashd` क्लोन न हो।

---

## संबंधित पृष्ठ

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura और रिटायर किया गया `zcashd` नोड
- [Zebra Full Node](/zcash-tech/zebra-full-node) — वह नोड जिसकी डिफ़ॉल्ट बैकएंड Zallet पढ़ती है
- [Zakura Node](/zcash-tech/zakura-node) — वैकल्पिक वैलिडेटिंग नोड
- [Zaino](/zcash-tech/zaino) — इंडेक्सर और लाइट-क्लाइंट सर्वर (beta.4 से अब Zallet बैकएंड नहीं)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet कंपोज़ स्टैक
- [zecd](/zcash-tech/zecd) — librustzcash पर आधारित एक और वॉलेट-सर्वर डिज़ाइन
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — शील्डेड वॉलेट चेन को कैसे स्कैन करते हैं
- [Viewing Keys](/zcash-tech/viewing-keys)

## संसाधन

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [रिलीज़](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 बदलाव सूची](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC के बदले हुए अर्थ](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub माइग्रेशन गाइड](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi गाइड (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet कंपोज़ स्टैक)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
