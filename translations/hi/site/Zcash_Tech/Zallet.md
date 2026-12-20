<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="पेज संपादित करें"/>
</a>

# Zallet

Zallet Rust में लिखा गया फुल नोड Zcash वॉलेट है। यह उस वॉलेट की जगह लेता है जो पहले `zcashd` में शामिल था। 18 जुलाई 2026 को ब्लॉक ऊँचाई 3417100 पर `zcashd` के समर्थन की अवधि समाप्त होने के बाद, कंसेंसस और वॉलेट की ज़िम्मेदारियाँ अलग कर दी गईं: **Zebra** या **Zakura** चेन को वैलिडेट करते हैं, और **Zallet** कीज़ रखता है, नोट स्कैन करता है और वॉलेट JSON-RPC उपलब्ध कराता है।

Zallet अभी **बीटा** में है। इसकी पूरी समीक्षा नहीं हुई है। बदलावों के कारण वॉलेट हटाकर फिर से बनाना पड़ सकता है। [The Zallet Book](https://zcash.github.io/zallet/) में सुरक्षा चेतावनियाँ पढ़े बिना, बड़ी मात्रा में ZEC रखने के लिए इसे प्रोडक्शन कस्टडी के रूप में न मानें।

---

## संक्षेप में

- Zallet एक **फुल नोड RPC वॉलेट** है, मोबाइल लाइट वॉलेट या कंसेंसस नोड नहीं।
- यह `zcashd` के वॉलेट वाले हिस्से की जगह लेता है। नोड वाला हिस्सा [Zebra](/zcash-tech/zebra-full-node) या [Zakura](/zcash-tech/zakura-node) है।
- **Rust** में लिखा गया है, MIT / Apache-2.0 के दोहरे लाइसेंस के तहत है, और इसका रखरखाव [zcash/zallet](https://github.com/zcash/zallet) में होता है।
- नवीनतम प्रकाशित रिलीज़: **v0.1.0-beta.4** (2 नवंबर 2026)। यह [NU7](NU7.md) के साथ काम करता है और इसके लिए `zebrad` **7.0.0 या बाद का संस्करण** चाहिए।
- यह चेन का डेटा एक बैकएंड, **zebra**, के ज़रिए पढ़ता है: उसी होस्ट पर मौजूद `zebrad` की स्टेट डायरेक्टरी के विरुद्ध `ReadStateService`, साथ ही Zebra का JSON-RPC। Zaino बैकएंड को v0.1.0-beta.4 में हटा दिया गया।
- यह **zcashd-संगत JSON-RPC** का एक सबसेट उपलब्ध कराता है। कुछ मेथड बदल गए हैं; कुछ जानबूझकर शामिल नहीं किए गए।
- की मटीरियल हमेशा **age** से एन्क्रिप्टेड होता है। लेनदेन का इतिहास, एड्रेस और व्यूइंग कीज़ `wallet.db` में खुले रूप में रखे जाते हैं।
- एक हस्ताक्षरित आर्काइव में दो बाइनरी मिलते हैं: `zallet` (लॉन्चर) और `zallet-zebra`। वॉलेट सिंक करने के लिए केवल **Linux**; macOS या Windows पर अभी कोई चेन बैकएंड नहीं चलता।
- `zallet backup` (beta.4 में नया) चलते या रुके हुए वॉलेट का सुसंगत स्नैपशॉट लेता है।
- आधिकारिक दस्तावेज़: [The Zallet Book](https://zcash.github.io/zallet/)।

---

## Zallet क्यों मौजूद है

`zcashd` में Bitcoin Core से निकला कंसेंसस नोड और एक वॉलेट, दोनों एक ही प्रोसेस में बंडल किए गए थे। अब वह डिज़ाइन नहीं है।

| भूमिका | पुराना स्टैक | मौजूदा स्टैक |
|------|-----------|---------------|
| कंसेंसस / P2P | `zcashd` | Zebra (`zebrad`) या Zakura |
| वॉलेट / कीज़ / बैलेंस | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| लाइट-क्लाइंट इंडेक्सर | `lightwalletd` | Zaino या `lightwalletd` |

वॉलेट को नोड से अलग करने का मतलब है:

- कीज़ को इधर-उधर किए बिना नोड सॉफ़्टवेयर बदला जा सकता है (Zebra बनाम Zakura)।
- वॉलेट स्कैनिंग और खर्च करने का अधिकार ऐसे प्रोसेस में रहते हैं जिसे अलग से सुरक्षित किया जा सकता है।
- RPC के तौर-तरीके `zcashd` की पुरानी विशेषताओं पर अटके रहने के बजाय ZIP 32 अकाउंट, यूनिफाइड एड्रेस और PCZT की दिशा में विकसित हो सकते हैं।

Zallet उन ऑपरेटरों के लिए बनाया गया वॉलेट है जो पहले `zcashd` को हॉट वॉलेट, एक्सचेंज बैकएंड, फॉसेट या माइनिंग पेआउट वॉलेट के रूप में चलाते थे।

---

## स्थिति

Zallet **बीटा** में है। [Zcash Community Forum वॉलेट ट्रैकर](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) में Zallet v0.1.0-beta.2 (28 जुलाई 2026) को Ironwood-सक्षम बताया गया है। उस ट्रैकर या Zallet Book में NU7 का ज़िक्र नहीं है।

व्यवहार में इसका मतलब है:

- किसी भी बीटा में ऐसे बदलाव आ सकते हैं जिनसे पुरानी चीज़ें काम करना बंद कर दें। आपको डेटा डायरेक्टरी हटाकर फिर से शुरू करना पड़ सकता है।
- हर `zcashd` वॉलेट RPC को पोर्ट नहीं किया गया है।
- पोर्ट किए गए कुछ मेथड के तौर-तरीके `zcashd` से अलग हैं। इंटीग्रेशन में [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html) पढ़ना ज़रूरी है।
- क्रेट विकास के अधीन हैं और उनकी पूरी समीक्षा नहीं हुई है।
- Zallet **Rust लाइब्रेरी नहीं है**। इसे लाइब्रेरी की तरह इस्तेमाल करने पर कोई गारंटी नहीं है।

फ़ीडबैक [GitHub issues](https://github.com/zcash/zallet/issues/new) या [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) के `#wallet-dev` चैनल पर दें।

वांछित RPC सुविधाएँ उपलब्ध होने के बाद स्थिर चरण की योजना है। तब कॉलर से अपेक्षा की जाएगी कि वे दस्तावेज़ में बताए गए अर्थ संबंधी अंतर सहित, Zallet के मेथड पर माइग्रेट करें।

---

## आर्किटेक्चर

Zallet को Cargo वर्कस्पेस में बाँटा गया है, ताकि हर चेन बैकएंड अपनी निर्भरता ग्राफ़ के अनुसार काम कर सके। v0.1.0-beta.4 से केवल zebra बैकएंड उपलब्ध है।

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

दोनों बाइनरी एक ही `wallet.db` खोलते हैं। v0.1.0-beta.3 तक `zallet-zaino` बैकएंड भी था। अगर आपकी `zallet.toml` में `backend = "zaino"` है, तो उसे `backend = "zebra"` में बदलें। वॉलेट डेटाबेस को माइग्रेट करने की ज़रूरत नहीं है, और डेटा डायरेक्टरी में मौजूद पुराना `zaino` फ़ोल्डर हटाया जा सकता है।

zebra बैकएंड `zebrad` का स्टेट डेटाबेस सीधे पढ़ता है, इसलिए उसे `indexer` फ़ीचर के साथ बनाया गया `zebrad` और उसी होस्ट पर उसकी स्टेट डायरेक्टरी चाहिए। एक कंटेनर में मौजूद Zallet का नेटवर्क पर दूसरे कंटेनर में मौजूद `zebrad` से संपर्क करने का कोई समर्थित सेटअप नहीं है; नेटवर्क-आधारित बैकएंड आने तक ([zallet#900](https://github.com/zcash/zallet/pull/900)) इंतज़ार करें।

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

Zallet एक **फुल नोड वॉलेट** है: इसे स्थानीय वैलिडेटिंग नोड चाहिए। यह लाइट क्लाइंट नहीं है। लाइट वॉलेट और कॉम्पैक्ट-ब्लॉक सर्वर के लिए [Zaino](/zcash-tech/zaino) और [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) देखें।

Zcash Foundation का [Z3](https://github.com/ZcashFoundation/z3) कंपोज़ स्टैक Zebra + Zallet को साथ चलाता है; बाहरी लाइट क्लाइंट के लिए वैकल्पिक स्टैंडअलोन Zaino भी उपलब्ध है। इसकी पिन की गई इमेज NU7 और Zallet beta.4 से पहले की हैं: इसे इस्तेमाल करने से पहले [Z3 Stack](Z3_Stack.md) देखें।

---

## अकाउंट, एड्रेस और कीज़

Zallet, `zcashd` के एकल इम्प्लिसिट अकाउंट के बजाय ZIP 32 अकाउंट पर आधारित है।

- एक वॉलेट में **कई BIP 39 मेमोनिक** रखे जा सकते हैं। हर मेमोनिक खर्च करने का स्वतंत्र मूल है, जिसकी पहचान **सीड फ़िंगरप्रिंट** (`zip32seedfp1…`) से होती है।
- **अकाउंट**, सीड से ZIP 32 अकाउंट इंडेक्स के साथ बनाए जाते हैं। एक Zallet इंस्टेंस के भीतर उनकी एक स्थानीय **UUID** भी होती है। अकाउंट की पोर्टेबल पहचान `(seedfp, account index)` है।
- एड्रेस, `z_getaddressforaccount` के ज़रिए बनाए गए **ZIP 316 यूनिफाइड एड्रेस** हैं। एक अकाउंट के कई विविधीकृत एड्रेस हो सकते हैं; शील्डेड रिसीवर ऑन-चेन लिंक नहीं किए जा सकते।
- इम्पोर्ट की गई स्पेंडिंग कीज़ (`z_importkey`) और केवल देखने के लिए एड्रेस (`z_importaddress`) ऐसी UUID अकाउंट बन जाते हैं जिन पर कोई मेमोनिक लागू नहीं होता।
- व्यूइंग कीज़ एक्सपोर्ट और इम्पोर्ट की जा सकती हैं (`z_exportviewingkey`, `z_importviewingkey`), जिनमें यूनिफाइड फुल व्यूइंग कीज़ और इनकमिंग व्यूइंग कीज़ शामिल हैं।

`getnewaddress` लागू नहीं है। `z_getnewaccount` और `z_getaddressforaccount` इस्तेमाल करें।

अगर `keystore.require_backup` चालू है (जो `zcashd` के `walletrequirebackup` का माइग्रेट किया हुआ रूप है), तो Zallet ऐसे मेमोनिक से नया खर्च करने का अधिकार बनाने से मना करता है जिसके बैकअप की पुष्टि नहीं की गई है।

---

## एन्क्रिप्शन और बैकअप

की मटीरियल **हमेशा** एन्क्रिप्टेड होता है। अनएन्क्रिप्टेड मोड नहीं है और `encryptwallet` RPC भी नहीं है — वह `zcashd` मेथड कभी पूरी तरह समर्थित नहीं था।

- सेटअप में **age** आइडेंटिटी बनाई जाती है; डिफ़ॉल्ट पाथ `{datadir}/encryption-identity.txt` है।
- मेमोनिक और इम्पोर्ट की गई स्पेंडिंग कीज़, `wallet.db` में age सिफ़रटेक्स्ट के रूप में रखी जाती हैं।
- डेटाबेस का बाकी हिस्सा **एन्क्रिप्टेड नहीं** है। किसी को फ़ाइल मिल जाए तो वह इतिहास, एड्रेस और व्यूइंग कीज़ पढ़ सकता है।
- आइडेंटिटी को पासफ़्रेज़ से सुरक्षित किया जा सकता है (`generate-encryption-identity -p`)। `walletpassphrase` RPC से अनलॉक करें; `walletlock` से लॉक करें।
- आइडेंटिटी फ़ाइल या उसका पासफ़्रेज़ खोने पर स्पेंडिंग कीज़ वापस नहीं मिल सकतीं। आइडेंटिटी, हर मेमोनिक और (अलग से, एन्क्रिप्टेड) आपके पास रखी किसी भी `wallet.db` कॉपी का बैकअप लें।

Zallet चलते समय `wallet.db` को हाथ से कॉपी करना सुरक्षित बैकअप नहीं है: SQLite में गड़बड़ी हो सकती है। v0.1.0-beta.4 से [`backup` कमांड](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) इस्तेमाल करें:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

यह चलते या रुके हुए वॉलेट का लेनदेन-संगत, इंटेग्रिटी-जाँचा हुआ स्नैपशॉट लिखता है। डायरेक्टरी देने पर यह फ़ाइल का नाम `zallet-wallet-backup-<UTC time>.db` रखता है और किसी मौजूदा फ़ाइल को कभी ओवरराइट नहीं करता। अगर वॉलेट में लगातार लिखे जा रहे डेटा (उदाहरण के लिए शुरुआती सिंक के दौरान) के कारण कॉपी बार-बार शुरू होती रहे, तो यह 10 मिनट बाद स्पष्ट त्रुटि देकर रुक जाता है: बाद में फिर कोशिश करें या पहले वॉलेट रोक दें। बैकअप में age आइडेंटिटी फ़ाइल **शामिल नहीं** होती। उसका एक बार बैकअप लें और उसे डेटाबेस बैकअप से अलग रखें, क्योंकि दोनों रखने वाला कोई भी व्यक्ति कीज़ डिक्रिप्ट कर सकता है।

---

## JSON-RPC

Zallet HTTP पर Basic auth के साथ `zcashd` वॉलेट RPC का एक सबसेट लागू करता है। इसे लूपबैक पर बाइंड करें। रिमोट इस्तेमाल के लिए एन्क्रिप्टेड टनल का उपयोग करें। `rpc.allow_insecure_remote_bind` मौजूद है और असुरक्षित है।

`zcashd` से उल्लेखनीय अंतर:

- `getwalletinfo` पर बैलेंस फ़ील्ड खाली होते हैं। `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` इस्तेमाल करें।
- शुल्क **ZIP 317** के अनुसार हैं। `settxfee` नहीं है।
- खर्च बनाने की प्रक्रिया **PCZT** (आंशिक रूप से बनाए गए Zcash लेनदेन, ZIP 374) की ओर बढ़ रही है। बीटा सीरीज़ में PCZT RPC शामिल किए गए।
- वॉलेट सिंक कर रहा हो या रीऑर्ग से उबर रहा हो, तो एक ग्लोबल **सिंक लॉक** बैलेंस और खर्च वाले RPC को रोक देता है (`ClientInInitialDownload` / `ForbiddenBySafeMode`)।

जानबूझकर शामिल न किए गए मेथड में `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` और `encryptwallet` शामिल हैं। इनके विकल्प [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) में सूचीबद्ध हैं।

---

## आवश्यकताएँ और ज्ञात समस्याएँ

[Zebra बुक के Zallet](https://zebra.zfnd.org/user/zallet.html) पेज से:

- **वर्ज़न का मिलान करें।** Zallet 0.1.0-beta.3 डेटाबेस फ़ॉर्मैट 28 पढ़ता है, जिसे Zebra 6.x लिखता है। Zebra 7.0.0 फ़ॉर्मैट 29 लिखता है, इसलिए beta.3 का `zebra` बैकएंड उसकी स्थिति नहीं पढ़ सकता (Zebra अपग्रेडिंग गाइड कहती है कि `zaino` बैकएंड प्रभावित नहीं होता)। NU7 के लिए Zebra 7.0.0 या बाद का वर्ज़न चाहिए, इसलिए इनमें से किसी को अपग्रेड करने से पहले समर्थित Zebra वर्ज़न जानने के लिए Zallet के रिलीज़ नोट देखें।
- **एक ही मशीन।** Zallet, zebrad की कैश डायरेक्टरी को सीधे पढ़ता है, इसलिए इसे zebrad वाली मशीन पर ही चलना चाहिए। रिमोट बैकएंड अभी केवल एक प्रस्ताव है ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899))।
- **इंडेक्सर बिल्ड।** zebrad को `indexer` फ़ीचर के साथ बिल्ड करना होगा। रिलीज़ बाइनरी और प्रकाशित Docker इमेज में यह शामिल नहीं है। इसके बिना, Zallet शुरू तो होता है, लेकिन खर्च करने वाले लेनदेन का खाली इंडेक्स पढ़ता है।
- **इंडेक्सर को निजी रखें।** इंडेक्सर gRPC सेवा में प्रमाणीकरण नहीं है। इसे लूपबैक पर बाँधें (बुक में 127.0.0.1:8230 इस्तेमाल किया गया है, और JSON-RPC 127.0.0.1:8232 पर है)।
- **बैकएंड।** बुक के अनुसार, beta.3 के बाद वाले रिलीज़ से Zebra ही Zallet का एकमात्र चेन बैकएंड है। नीचे बताया गया Zaino बैकएंड beta.3 और उससे पुराने वर्ज़न पर लागू होता है।

---

## शुरुआत करें

आधिकारिक इंस्टॉल विकल्प (Debian पैकेज, Docker, रिलीज़ बाइनरी) [installation guide](https://zcash.github.io/zallet/guide/installation/index.html) में दिए गए हैं। रिलीज़ आर्काइव के नाम `zallet-v<version>-linux-<amd64|arm64>.tar.gz` हैं और उनमें `zallet` तथा `zallet-zebra` होते हैं। Docker इमेज `zodlinc/zallet` के रूप में प्रकाशित की जाती हैं।

नए वॉलेट का न्यूनतम सेटअप:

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

`[indexer]` को स्थानीय `zebrad` JSON-RPC एंडपॉइंट से जोड़ने के लिए `validator_address` दें। यह ज़रूरी है और डिफ़ॉल्ट रूप से लोकलहोस्ट पर नहीं जुड़ता। zebra बैकएंड को `[indexer.read_state_service]` और `indexer` फ़ीचर के साथ बना `zebrad` 7.0.0 या बाद का संस्करण भी चाहिए। उसकी स्टेट डायरेक्टरी उसी होस्ट पर होनी चाहिए, ताकि Zallet सीधे चेन स्टेट पढ़ सके। `indexer.db_path` में केवल हटाया गया Zaino बैकएंड कॉन्फ़िगर किया गया था: अब इसे चेतावनी के साथ अनदेखा किया जाता है।

दोबारा बनाए जा सकने वाले इमेज, [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, कंटेनरड इमेज स्टोर, GNU Make) से बनाए जा सकते हैं।

---

## zcashd से माइग्रेट करना

पुरानी `zcashd` डेटा डायरेक्टरी तब तक रखें, जब तक आप बैलेंस की पुष्टि और रीस्टोर की जाँच न कर लें।

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` केवल उन बिल्ड में है जिनमें `zcashd-import` फ़ीचर शामिल है। `wallet.dat` पढ़ने के लिए **Berkeley DB 6.2** का `db_dump` चाहिए, जिसका इस्तेमाल `zcashd` करता था।

ऑपरेटरों के लिए चरण-दर-चरण नोट: [Migration Guide: zcashd से Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)।

---

## Zallet का दूसरे सॉफ़्टवेयर से संबंध

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| यह क्या है | फुल नोड RPC वॉलेट | शील्डेड-प्रथम वॉलेट सर्वर | अंतिम उपयोगकर्ताओं के वॉलेट | कंसेंसस नोड | इंडेक्सर / lightwalletd का विकल्प |
| किसकी जगह लेता है | `zcashd` वॉलेट | सीधे इस्तेमाल करने योग्य `zcashd` क्लोन नहीं | मोबाइल/डेस्कटॉप ऐप | `zcashd` नोड | `lightwalletd` |
| स्थानीय नोड चाहिए | हाँ | हाँ (डिफ़ॉल्ट रूप से Zebra) | नहीं (लाइट क्लाइंट) | यही नोड है | हाँ |
| zcashd RPC संगतता | संगतता के रास्ते के रूप में डिज़ाइन किया गया | केवल चुना हुआ छोटा सबसेट | लागू नहीं | आंशिक / Zakura संगतता मोड | अलग API |
| कस्टडी मॉडल | ऑपरेटर `wallet.db` में कीज़ रखता है | सीड से रिकवर किया जा सकने वाला सर्वर | उपयोगकर्ता के डिवाइस की कीज़ | कोई वॉलेट नहीं | कोई कीज़ नहीं |

Zallet और **zecd**, दोनों Zebra के सामने चल सकते हैं। Zallet चुनें, जब आपको `z_*` वॉलेट सुविधाएँ और `wallet.dat` से माइग्रेट करने का रास्ता चाहिए। zecd चुनें, जब आपको शील्डेड-प्रथम सर्वर चाहिए जिसे साफ़ तौर पर `zcashd` क्लोन के रूप में नहीं बनाया गया है।

[zallet.io](https://www.zallet.io/) पर इसी नाम का एक अलग उपभोक्ता उत्पाद है। वह ऐप यह प्रोजेक्ट नहीं है।

---

## संबंधित पेज

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura और बंद हो चुका `zcashd` नोड
- [Zebra Full Node](/zcash-tech/zebra-full-node) — वह नोड जिसे Zallet का डिफ़ॉल्ट बैकएंड पढ़ता है
- [Zakura Node](/zcash-tech/zakura-node) — वैकल्पिक वैलिडेटिंग नोड
- [Zaino](/zcash-tech/zaino) — इंडेक्सर और लाइट-क्लाइंट सर्वर (beta.4 से अब Zallet बैकएंड नहीं)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet कंपोज़ स्टैक
- [zecd](/zcash-tech/zecd) — librustzcash पर वॉलेट-सर्वर का एक और डिज़ाइन
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — शील्डेड वॉलेट चेन को कैसे स्कैन करते हैं
- [Viewing Keys](/zcash-tech/viewing-keys)

## संसाधन

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC के बदले हुए अर्थ](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub माइग्रेशन गाइड](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi गाइड (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet कंपोज़ स्टैक)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
