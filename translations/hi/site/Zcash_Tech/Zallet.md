<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet एक फुल नोड Zcash वॉलेट है जो Rust में लिखा गया है। यह उस वॉलेट का प्रतिस्थापन है जो पहले `zcashd` में एम्बेडेड था। `zcashd` 18 जुलाई 2026 को ब्लॉक हाइट 3417100 पर अपने एंड-ऑफ-सपोर्ट ठहराव (End-of-Support halt) तक पहुँच गया, इसके बाद कंसेंसस और वॉलेट के कार्य अलग कर दिए गए: **Zebra** या **Zakura** चेन को वैलिडेट करते हैं, और **Zallet** कीज़ रखता है, नोट स्कैन करता है, और वॉलेट JSON-RPC एक्सपोज़ करता है।

Zallet इस समय **बीटा** में है। इसकी पूरी समीक्षा नहीं हुई है। ब्रेकिंग बदलावों के कारण वॉलेट को हटाना और फिर से बनाना पड़ सकता है। [Zallet बुक](https://zcash.github.io/zallet/) में दी गई सुरक्षा चेतावनियाँ पढ़े बिना बड़ी मात्रा में ZEC के लिए इसे प्रोडक्शन कस्टडी न मानें।

---

## संक्षेप में

- Zallet एक **फुल नोड RPC वॉलेट** है, न कि मोबाइल लाइट वॉलेट और न ही कंसेंसस नोड।
- यह `zcashd` के वॉलेट वाले हिस्से का प्रतिस्थापन है। नोड वाला हिस्सा [Zebra](/zcash-tech/zebra-full-node) या [Zakura](/zcash-tech/zakura-node) है।
- **Rust** में लिखा गया, MIT / Apache-2.0 के तहत डुअल-लाइसेंस्ड, [zcash/zallet](https://github.com/zcash/zallet) में मेंटेन किया जाता है।
- नवीनतम प्रकाशित रिलीज़: **v0.1.0-beta.4** (2 नवंबर 2026)। यह [NU7](NU7.md) का पालन करता है और इसके लिए `zebrad` **7.0.0 या बाद का संस्करण** चाहिए।
- चेन डेटा एक ही बैकएंड, **zebra**, के ज़रिए पढ़ता है: उसी होस्ट पर मौजूद `zebrad` की स्टेट डायरेक्टरी के सामने `ReadStateService`, साथ ही Zebra का JSON-RPC। v0.1.0-beta.4 में Zaino बैकएंड हटा दिया गया था।
- एक **zcashd-संगत JSON-RPC** सबसेट एक्सपोज़ करता है। कुछ मेथड बदल गए; कुछ जानबूझकर छोड़ दिए गए।
- की मटेरियल हमेशा **age** से एन्क्रिप्ट किया जाता है। `wallet.db` में लेनदेन इतिहास, एड्रेस और व्यूइंग की बिना एन्क्रिप्शन के पड़े रहते हैं।
- एक ही साइन किए गए आर्काइव में दो बाइनरी भेजता है: `zallet` (लॉन्चर) और `zallet-zebra`। वॉलेट सिंक करने के लिए **केवल Linux**: macOS या Windows पर अभी कोई चेन बैकएंड नहीं चलता।
- `zallet backup` (बीटा.4 में नया) चल रहे या बंद वॉलेट का एक सुसंगत स्नैपशॉट लेता है।
- आधिकारिक डॉक्स: [Zallet बुक](https://zcash.github.io/zallet/)।

---

## Zallet क्यों मौजूद है

`zcashd` ने Bitcoin Core–डेरिव्ड कंसेंसस नोड और वॉलेट को एक ही प्रोसेस में बंडल किया था। वह डिज़ाइन अब खत्म हो चुका है।

| भूमिका | पुराना स्टैक | वर्तमान स्टैक |
|------|-----------|---------------|
| कंसेंसस / P2P | `zcashd` | Zebra (`zebrad`) या Zakura |
| वॉलेट / कीज़ / बैलेंस | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| लाइट-क्लाइंट इंडेक्सर | `lightwalletd` | Zaino या `lightwalletd` |

वॉलेट को नोड से अलग करने का मतलब है:

- नोड सॉफ़्टवेयर को बदला जा सकता है (Zebra बनाम Zakura) बिना कीज़ हटाए।
- वॉलेट स्कैनिंग और स्पेंड अथॉरिटी ऐसी प्रोसेस में रहती हैं जिसे अलग से लॉक किया जा सकता है।
- RPC सिमैंटिक्स `zcashd` की विचित्रताओं पर जमे रहने के बजाय ZIP 32 अकाउंट, Unified Addresses और PCZT की ओर विकसित हो सकते हैं।

Zallet उन ऑपरेटरों के लिए बनाया गया वॉलेट है जो पहले `zcashd` को हॉट वॉलेट, एक्सचेंज बैकएंड, फॉसेट या माइनिंग पेआउट वॉलेट के रूप में चलाते थे।

---

## स्थिति

Zallet **बीटा** में है। Zallet v0.1.0-beta.2 (28 जुलाई 2026) को [Zcash कम्युनिटी फोरम वॉलेट ट्रैकर](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) में Ironwood-सक्षम के रूप में सूचीबद्ध किया गया है। न उस ट्रैकर में और न ही Zallet बुक में NU7 का ज़िक्र है।

व्यवहार में इसका मतलब:

- किसी भी बीटा में ब्रेकिंग बदलाव आ सकते हैं। आपको डेटा डायरेक्टरी हटाकर फिर से शुरू करना पड़ सकता है।
- `zcashd` का हर वॉलेट RPC पोर्ट नहीं किया गया है।
- कुछ पोर्ट किए गए मेथड के सिमैंटिक्स `zcashd` से अलग हैं। इंटीग्रेशन को [बदले हुए सिमैंटिक्स पेज](https://zcash.github.io/zallet/zcashd/json_rpc.html) पढ़ना चाहिए।
- ये क्रेट विकासाधीन हैं और इनकी पूरी समीक्षा नहीं हुई है।
- Zallet **कोई** Rust लाइब्रेरी **नहीं** है। अगर आप इसे लाइब्रेरी मानकर इस पर निर्भर करते हैं तो कोई गारंटी नहीं है।

फ़ीडबैक [GitHub इश्यू](https://github.com/zcash/zallet/issues/new) या [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) पर `#wallet-dev` चैनल में जाता है।

इच्छित RPC सरफ़ेस तैयार होने पर बाद में एक स्थिर चरण की योजना है। तब कॉलर्स से अपेक्षा की जाएगी कि वे दर्ज किए गए सिमैंटिक अंतरों सहित Zallet के मेथड पर माइग्रेट करें।

---

## आर्किटेक्चर

Zallet कई Cargo वर्कस्पेस में बँटा हुआ है ताकि हर चेन बैकएंड अपना डिपेंडेंसी ग्राफ़ ट्रैक कर सके। v0.1.0-beta.4 से केवल zebra बैकएंड भेजा जाता है।

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

दोनों बाइनरी एक ही `wallet.db` खोलते हैं। v0.1.0-beta.3 तक एक `zallet-zaino` बैकएंड भी था। अगर आपकी `zallet.toml` में `backend = "zaino"` लिखा है, तो उसे `backend = "zebra"` में बदल दें। वॉलेट डेटाबेस को किसी माइग्रेशन की ज़रूरत नहीं है, और डेटा डायरेक्टरी में मौजूद पुराना `zaino` फ़ोल्डर हटाया जा सकता है।

zebra बैकएंड `zebrad` की स्टेट डेटाबेस सीधे पढ़ता है, इसलिए इसके लिए `indexer` फ़ीचर के साथ बना `zebrad` चाहिए, और उसकी स्टेट डायरेक्टरी **उसी होस्ट पर** होनी चाहिए। एक कंटेनर में चल रहा Zallet जो नेटवर्क के ज़रिए दूसरे कंटेनर में चल रहे `zebrad` से बात करे, उसके लिए कोई समर्थित सेटअप नहीं है, जब तक कि नेटवर्क-ओनली बैकएंड न आ जाए ([zallet#900](https://github.com/zcash/zallet/pull/900))।

सामान्य डिप्लॉयमेंट:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet एक **फुल नोड वॉलेट** है: यह स्थानीय वैलिडेटिंग नोड की अपेक्षा करता है। यह लाइट क्लाइंट नहीं है। लाइट वॉलेट और कॉम्पैक्ट-ब्लॉक सर्वर के लिए [Zaino](/zcash-tech/zaino) और [लाइटवॉलेट नोड](/zcash-tech/lightwallet-nodes) देखें।

Zcash Foundation का [Z3](https://github.com/ZcashFoundation/z3) कंपोज़ स्टैक Zebra + Zallet को साथ चलाता है, बाहरी लाइट क्लाइंट के लिए वैकल्पिक स्टैंडअलोन Zaino के साथ। इसकी पिन की गई इमेज NU7 और Zallet बीटा.4 से पुरानी हैं: इसका उपयोग करने से पहले [Z3 Stack](Z3_Stack.md) देखें।

---

## अकाउंट, एड्रेस और कीज़

Zallet ZIP 32 अकाउंट के इर्द-गिर्द बनाया गया है, न कि `zcashd` के एकल इम्प्लिसिट अकाउंट के।

- एक वॉलेट **कई BIP 39 निमोनिक** रख सकता है। हर निमोनिक एक स्वतंत्र स्पेंड रूट है, जिसकी पहचान एक **सीड फ़िंगरप्रिंट** (`zip32seedfp1…`) से होती है।
- **अकाउंट** किसी सीड से ZIP 32 अकाउंट इंडेक्स के साथ डिराइव किए जाते हैं। एक Zallet इंस्टेंस के भीतर उनका एक स्थानीय **UUID** भी होता है। किसी अकाउंट की पोर्टेबल पहचान `(seedfp, account index)` होती है।
- एड्रेस **ZIP 316 Unified Addresses** होते हैं, जो `z_getaddressforaccount` के साथ बनाए जाते हैं। एक अकाउंट के कई डाइवर्सिफ़ाइड एड्रेस हो सकते हैं; शील्डेड रिसीवर ऑन-चेन लिंक करने योग्य नहीं होते।
- इम्पोर्ट किए गए स्पेंडिंग की (`z_importkey`) और वॉच-ओनली एड्रेस (`z_importaddress`) ऐसे UUID अकाउंट बन जाते हैं जिन्हें कोई निमोनिक कवर नहीं करता।
- व्यूइंग की को एक्सपोर्ट और इम्पोर्ट किया जा सकता है (`z_exportviewingkey`, `z_importviewingkey`), जिसमें unified full viewing keys और incoming viewing keys शामिल हैं।

`getnewaddress` लागू नहीं किया गया है। `z_getnewaccount` और `z_getaddressforaccount` का उपयोग करें।

अगर `keystore.require_backup` चालू है (`zcashd` के `walletrequirebackup` का माइग्रेट किया गया रूप), तो Zallet ऐसे निमोनिक से नई स्पेंड अथॉरिटी डिराइव करने से इनकार कर देता है जिसका बैकअप कन्फ़र्म नहीं हुआ है।

---

## एन्क्रिप्शन और बैकअप

की मटेरियल **हमेशा** एन्क्रिप्ट किया जाता है। कोई अनएन्क्रिप्टेड मोड नहीं है और कोई `encryptwallet` RPC नहीं है — वह `zcashd` मेथड कभी पूरी तरह समर्थित नहीं था।

- सेटअप एक **age** आइडेंटिटी बनाता है, डिफ़ॉल्ट पाथ `{datadir}/encryption-identity.txt`।
- निमोनिक और इम्पोर्ट किए गए स्पेंडिंग की `wallet.db` में age साइफ़रटेक्स्ट के रूप में संग्रहीत होते हैं।
- डेटाबेस का बाकी हिस्सा **एन्क्रिप्टेड नहीं** है। अगर किसी को फ़ाइल मिल जाए तो इतिहास, एड्रेस और व्यूइंग की पढ़े जा सकते हैं।
- आइडेंटिटी को पासफ़्रेज़ से रैप किया जा सकता है (`generate-encryption-identity -p`)। `walletpassphrase` RPC से अनलॉक करें; `walletlock` से लॉक करें।
- आइडेंटिटी फ़ाइल या उसका पासफ़्रेज़ खो देने पर स्पेंडिंग की रिकवर नहीं किए जा सकते। आइडेंटिटी, हर निमोनिक, और अपनी रखी हुई कोई भी `wallet.db` कॉपी (अलग से, एन्क्रिप्टेड) का बैकअप लें।

Zallet चलते समय `wallet.db` को हाथ से कॉपी करना सुरक्षित बैकअप नहीं है: SQLite टूट सकता है। v0.1.0-beta.4 से [`backup` कमांड](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) का उपयोग करें:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

यह चल रहे या बंद वॉलेट का लेनदेन-कंसिस्टेंट, इंटेग्रिटी-चेक किया गया स्नैपशॉट लिखता है। डायरेक्टरी देने पर यह फ़ाइल को `zallet-wallet-backup-<UTC time>.db` नाम देता है, और यह कभी मौजूदा फ़ाइल को ओवरराइट नहीं करता। अगर वॉलेट में लगातार लिखावट (जैसे शुरुआती सिंक के दौरान) कॉपी को बार-बार फिर से शुरू करती रहे, तो यह दस मिनट बाद ज़ोरदार तरीके से हार मान लेता है: बाद में फिर कोशिश करें या पहले वॉलेट बंद कर दें। बैकअप में age आइडेंटिटी फ़ाइल **शामिल नहीं** होती। उसका एक बार बैकअप लें और डेटाबेस बैकअप से अलग रखें, क्योंकि दोनों के पास मौजूद होने पर कोई भी कीज़ डिक्रिप्ट कर सकता है।

---

## JSON-RPC

Zallet, HTTP पर Basic auth के साथ `zcashd` वॉलेट RPC के एक सबसेट को लागू करता है। इसे लूपबैक पर बाइंड करें। रिमोट उपयोग एन्क्रिप्टेड टनल से होना चाहिए। `rpc.allow_insecure_remote_bind` मौजूद है और असुरक्षित है।

`zcashd` से उल्लेखनीय अंतर:

- `getwalletinfo` पर बैलेंस फ़ील्ड खाली हैं। `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance` का उपयोग करें।
- शुल्क **ZIP 317** का पालन करते हैं। कोई `settxfee` नहीं है।
- स्पेंड कंस्ट्रक्शन **PCZT** (Partially Created Zcash Transactions, ZIP 374) पर शिफ़्ट हो रहा है। PCZT RPC बीटा सीरीज़ में आ गए।
- एक ग्लोबल **सिंक लॉक** बैलेंस और स्पेंड RPC को ब्लॉक कर देता है, जबकि वॉलेट कैच-अप कर रहा हो या रीऑर्ग से रिकवर कर रहा हो (`ClientInInitialDownload` / `ForbiddenBySafeMode`)।

जानबूझकर छोड़े गए मेथड में `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` और `encryptwallet` शामिल हैं। विकल्प [Zallet बुक](https://zcash.github.io/zallet/zcashd/json_rpc.html) में सूचीबद्ध हैं।

---

## आवश्यकताएँ और ज्ञात समस्याएँ

[Zebra बुक के Zallet](https://zebra.zfnd.org/user/zallet.html) पेज से:

- **वर्शन मिलाएँ।** Zallet 0.1.0-beta.3 डेटाबेस फ़ॉर्मैट 28 पढ़ता है, जिसे Zebra 6.x लिखता है। Zebra 7.0.0 फ़ॉर्मैट 29 लिखता है, इसलिए बीटा.3 का `zebra` बैकएंड उसकी स्टेट नहीं पढ़ सकता (Zebra अपग्रेडिंग गाइड कहता है कि `zaino` बैकएंड प्रभावित नहीं है)। NU7 को Zebra 7.0.0 या बाद का संस्करण चाहिए, इसलिए किसी एक को अपग्रेड करने से पहले Zallet के रिलीज़ नोट्स में समर्थित Zebra संस्करण देख लें।
- **एक ही मशीन।** Zallet सीधे zebrad की कैश डायरेक्टरी पढ़ता है, इसलिए इसे zebrad के साथ उसी मशीन पर चलना चाहिए। रिमोट बैकएंड अभी केवल एक प्रस्ताव है ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899))।
- **इंडेक्सर बिल्ड।** zebrad को `indexer` फ़ीचर के साथ बनाया जाना चाहिए। रिलीज़ बाइनरी और प्रकाशित Docker इमेज में यह शामिल नहीं है। इसके बिना Zallet शुरू तो होता है लेकिन खाली स्पेंडिंग-लेनदेन इंडेक्स पढ़ता है।
- **इंडेक्सर को निजी रखें।** इंडेक्सर gRPC सर्विस में कोई ऑथेंटिकेशन नहीं है। इसे लूपबैक पर बाइंड करें (बुक 127.0.0.1:8230 का उपयोग करती है, जबकि JSON-RPC 127.0.0.1:8232 पर है)।
- **बैकएंड।** बुक कहती है कि बीटा.3 के बाद वाली रिलीज़ से Zebra ही Zallet का एकमात्र चेन बैकएंड है। नीचे वर्णित Zaino बैकएंड बीटा.3 और उससे पहले पर लागू होता है।

---

## शुरुआत

आधिकारिक इंस्टॉल पाथ (Debian पैकेज, Docker, रिलीज़ बाइनरी) [इंस्टॉलेशन गाइड](https://zcash.github.io/zallet/guide/installation/index.html) में हैं। रिलीज़ आर्काइव का नाम `zallet-v<version>-linux-<amd64|arm64>.tar.gz` होता है और इनमें `zallet` और `zallet-zebra` होते हैं। Docker इमेज `zodlinc/zallet` के रूप में प्रकाशित की जाती हैं।

न्यूनतम नए-वॉलेट फ़्लो:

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

`validator_address` के साथ `[indexer]` को स्थानीय `zebrad` JSON-RPC एंडपॉइंट की ओर इंगित करें। यह ज़रूरी है और डिफ़ॉल्ट रूप से localhost नहीं लेता। zebra बैकएंड को `[indexer.read_state_service]` और `zebrad` 7.0.0 या बाद के संस्करण की भी ज़रूरत होती है, जो `indexer` फ़ीचर के साथ बना हो और जिसकी स्टेट डायरेक्टरी उसी होस्ट पर हो, ताकि Zallet सीधे चेन स्टेट पढ़ सके। `indexer.db_path` केवल हटाए गए Zaino बैकएंड को कॉन्फ़िगर करता था: अब इसे चेतावनी के साथ अनदेखा कर दिया जाता है।

रिप्रोड्यूसिबल इमेज [StageX](https://codeberg.org/stagex/stagex/) से बनाई जा सकती हैं (Docker 25+, containerd image store, GNU Make)।

---

## zcashd से माइग्रेशन

बैलेंस कन्फ़र्म करने और टेस्ट किया गया रिस्टोर करने तक पुरानी `zcashd` डेटाडायरेक्टरी रखें।

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` केवल `zcashd-import` फ़ीचर वाले बिल्ड में होता है। `wallet.dat` पढ़ने के लिए **Berkeley DB 6.2** का `db_dump` चाहिए, वही संस्करण जिसका उपयोग `zcashd` करता था।

चरण-दर-चरण ऑपरेटर नोट्स: [माइग्रेशन गाइड: zcashd से Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)।

---

## Zallet का अन्य सॉफ़्टवेयर से संबंध

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| यह क्या है | फुल नोड RPC वॉलेट | शील्डेड-फ़र्स्ट वॉलेट सर्वर | एंड-यूज़र वॉलेट | कंसेंसस नोड | इंडेक्सर / lightwalletd प्रतिस्थापन |
| प्रतिस्थापित करता है | `zcashd` वॉलेट | ड्रॉप-इन `zcashd` क्लोन नहीं | मोबाइल/डेस्कटॉप ऐप | `zcashd` नोड | `lightwalletd` |
| स्थानीय नोड चाहिए | हाँ | हाँ (डिफ़ॉल्ट रूप से Zebra) | नहीं (लाइट क्लाइंट) | यह *स्वयं* नोड है | हाँ |
| zcashd RPC संगतता | संगतता पथ के रूप में डिज़ाइन किया गया | केवल छोटा चुना हुआ सबसेट | लागू नहीं | आंशिक / Zakura संगतता मोड | अलग API |
| कस्टडी मॉडल | ऑपरेटर `wallet.db` में कीज़ रखता है | सीड से रिकवर होने वाला सर्वर | उपयोगकर्ता डिवाइस कीज़ | कोई वॉलेट नहीं | कोई कीज़ नहीं |

Zallet और **zecd** दोनों Zebra के सामने बैठ सकते हैं। Zallet चुनें जब आपको `z_*` वॉलेट सरफ़ेस और `wallet.dat` से माइग्रेशन पथ चाहिए। zecd चुनें जब आप ऐसा शील्डेड-फ़र्स्ट सर्वर चाहते हैं जो स्पष्ट रूप से `zcashd` क्लोन *नहीं* है।

[zallet.io](https://www.zallet.io/) पर एक अलग उपभोक्ता उत्पाद है जो यही नाम दोबारा इस्तेमाल करता है। वह ऐप यह प्रोजेक्ट नहीं है।

---

## संबंधित पेज

- [फुल नोड](/zcash-tech/full-nodes) — Zebra, Zakura, और सेवानिवृत्त `zcashd` नोड
- [Zebra फुल नोड](/zcash-tech/zebra-full-node) — वह नोड जिसे Zallet का डिफ़ॉल्ट बैकएंड पढ़ता है
- [Zakura नोड](/zcash-tech/zakura-node) — वैकल्पिक वैलिडेटिंग नोड
- [Zaino](/zcash-tech/zaino) — इंडेक्सर और लाइट-क्लाइंट सर्वर (बीटा.4 से अब Zallet बैकएंड नहीं)
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet कंपोज़ स्टैक
- [zecd](/zcash-tech/zecd) — librustzcash पर आधारित एक और वॉलेट-सर्वर डिज़ाइन
- [Zcash वॉलेट सिंकिंग](/zcash-tech/zcash-wallet-syncing) — शील्डेड वॉलेट चेन को कैसे स्कैन करते हैं
- [व्यूइंग की](/zcash-tech/viewing-keys)

## संसाधन

- [Zallet बुक](https://zcash.github.io/zallet/)
- [GitHub पर zcash/zallet](https://github.com/zcash/zallet)
- [रिलीज़](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 चेंजलॉग](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC बदले हुए सिमैंटिक्स](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub माइग्रेशन गाइड](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi गाइड (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet कंपोज़ स्टैक)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
