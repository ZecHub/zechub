<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — स्थानीय रेजटेस्ट (Regtest) डेवलपमेंट

Thus Spoke Zakura (`ths`) एक अस्थायी Zcash **रेजटेस्ट** परिवेश है, जो Zakura, lightwalletd और वॉलेट-आधारित डैशबोर्ड चलाता है। यह अपने कंप्यूटर पर वॉलेट, ऐप्लिकेशन और प्रोटोकॉल के व्यवहार (NU7 सहित) को परखने का सबसे तेज़ तरीका है।

**v0.5.0** (25 नवंबर 2026) में नेटिव रनटाइम डिफ़ॉल्ट बन गया है और इसमें माइनिंग पर लचीला नियंत्रण, कॉन्फ़िगर किया जा सकने वाला NU7 सक्रियण ब्लॉक ऊँचाई, नए CLI उपकरण और Node.js परीक्षण एकीकरण शामिल हैं।

> **चेतावनी**: केवल रेजटेस्ट के लिए। परीक्षण कॉइन का कोई मूल्य नहीं है और डेवलपमेंट कुंजियाँ सार्वजनिक हैं। इस परिवेश से बने किसी एड्रेस पर कभी भी असली फ़ंड न भेजें।

---

## जल्दी शुरू करें

macOS 12+ या Linux पर glibc 2.35+ (Intel या ARM) के साथ:

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

शुरू होने में कुछ मिनट लग सकते हैं। जब `ths` बताए कि इंस्टेंस तैयार है, तो डैशबोर्ड खुल जाएगा। इसका उपयोग करते समय टर्मिनल खुला रखें।

खाता 1 में शुरुआत में 5 Ironwood ZEC होते हैं। अन्य खातों में फ़ंड डालने और भुगतान भेजने के लिए डैशबोर्ड या CLI का उपयोग करें।

---

## माइनिंग नियंत्रण

v0.5.0 में ब्लॉक बनने की प्रक्रिया को नियंत्रित करने के कई तरीके जोड़े गए हैं:

| मोड | कमांड | उपयोग का मामला |
|------|---------|----------|
| मैन्युअल | डिफ़ॉल्ट या `--no-auto-mine` | ब्लॉक कब बनें, इस पर सटीक नियंत्रण |
| तय अंतराल | `ths start --block-time <SECONDS>` | ब्लॉक बनने के नियमित समय का अनुकरण |
| मेमपूल से शुरू | `ths start --mine-on-mempool` | लेनदेन दिखाई देते ही माइनिंग |
| ऑटो-माइनिंग बंद करें | `--no-auto-mine` | पूरा मैन्युअल नियंत्रण |

10 सेकंड के ब्लॉक अंतराल का उदाहरण:

```bash
ths start --block-time 10
```

---

## कॉन्फ़िगर किया जा सकने वाला NU7 सक्रियण

आप वह ब्लॉक ऊँचाई चुन सकते हैं जहाँ NU7 सक्रिय हो:

```bash
ths start --nu7-height 100
```

चुनी गई ऊँचाई डैशबोर्ड के नेटवर्क पेज पर दिखाई देती है। निजी चेन पर NU7 सक्रियण से पहले और बाद में वॉलेट तथा प्रोटोकॉल के व्यवहार को परखने के लिए यह उपयोगी है।

---

## RPC क्वेरी करना

Zakura नोड से सीधे क्वेरी करें:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

चल रहे इंस्टेंस के लिए स्थानीय API, Zakura RPC और lightwalletd एड्रेस देखने हेतु `ths endpoints --json` (या `--env`) चलाएँ।

---

## अन्य उपयोगी CLI कमांड

- `ths completions` — शेल कम्प्लीशन जनरेट करें
- `ths wallet send --to-address <ADDRESS>` — बाहरी एड्रेस पर भेजें
- `ths wallet quote` — भुगतान का कोटेशन पाएँ
- `ths reorg --depth 3` / `ths rollback --depth 3` — चेन के पुनर्गठन का परीक्षण करें

---

## Node.js परीक्षण

`@zcashlabs/thsjs` पैकेज (सोर्स से उपलब्ध) आपको Node.js परीक्षणों से अलग-थलग THS नेटवर्क शुरू और बंद करने देता है। साफ़ रेजटेस्ट चेन की ज़रूरत वाले स्वचालित एकीकरण परीक्षणों के लिए यह उपयोगी है।

इस्तेमाल के विवरण के लिए रिपॉज़िटरी देखें: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)।

---

## Docker विकल्प

v0.5.0 में नेटिव रनटाइम डिफ़ॉल्ट है। इसके बजाय Docker का उपयोग करने के लिए:

```bash
ths start --docker
```

---

## संबंधित

- [Zakura नोड](/zcash-tech/zakura-node)
- [Thus Spoke Zakura को Akash](/guides/thus-spoke-zakura-akash) पर (क्लाउड डिप्लॉयमेंट)
- [Zcash नोड RPC और इंडेक्सिंग](/guides/zcash-node-rpc-and-indexing)
- आधिकारिक पुस्तक और दस्तावेज़: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- वेबसाइट: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
