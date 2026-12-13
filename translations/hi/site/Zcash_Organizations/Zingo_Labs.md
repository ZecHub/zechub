# Zingo Labs

**Zingo Labs** एक ओपन-सोर्स टीम है जो वॉलेट और इन्फ्रास्ट्रक्चर के लिए Zcash सॉफ़्टवेयर बनाती है। यह मोबाइल और डेस्कटॉप के लिए **Zingo** वॉलेट, **Zingolib** वॉलेट लाइब्रेरी, और **Zaino**, एक इंडेक्सर बनाती है, जो Zebra नोड से वॉलेट और ब्लॉक एक्सप्लोरर को सेवाएँ देता है।

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## एक नज़र में

| | |
|---|---|
| **उत्पाद** | Zingo वॉलेट (मोबाइल और डेस्कटॉप), Zingolib, Zaino, zingo-cli |
| **अन्य प्रोजेक्ट** | Z3 स्टैक पर काम, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **फ़ंडिंग** | Zcash Community Grants और इकोसिस्टम से अन्य फ़ंडिंग |
| **साथ काम करता है** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Zingo वॉलेट

Zingo, Android, iOS और डेस्कटॉप के लिए एक Zcash वॉलेट है। यह Zingolib पर बनाया गया है और इसमें एड्रेस (address) बुक, शील्डेड (shielded) मेमो (memo) और कई भाषाएँ हैं। डाउनलोड [zingolabs.org](https://zingolabs.org/) पर उपलब्ध हैं।

- **Ironwood।** Zingo ने 28 जुलाई 2026 को नेटवर्क अपग्रेड सक्रिय होने पर Ironwood सपोर्ट जारी किया। आपके भेजे हुए फ़ंड Ironwood में जाते हैं और बाकी राशि Orchard में रहती है। Apple की समीक्षा प्रक्रिया में iOS रिलीज़ में देरी हुई। Zingo ने कहा कि उस रिलीज़ में अभी Nym मिक्सनेट गोपनीयता शामिल नहीं थी।
- **Zingo 3.0 (31 अक्टूबर)।** मोबाइल ऐप में NU7 के लिए सपोर्ट और कोटेशन, डिपॉज़िट, लाइव ट्रैकिंग और इतिहास वाला स्वैप (swap) टैब जोड़ा गया, जो SwapKit एक्सप्लोरर से जुड़ा है। मुख्य स्क्रीन को भी नया रूप दिया गया।

दूसरे वॉलेट से इसकी तुलना के लिए [वॉलेट की सूची](/wallets) देखें। ऐप हमेशा आधिकारिक साइट या स्टोर पेज से ही डाउनलोड करें और अपडेट करने से पहले रिलीज़ नोट पढ़ें।

## Zingolib और zingo-cli

**Zingolib** Zingo के पीछे की Rust लाइब्रेरी है। यह दूसरे ऐप को वॉलेट के फ़ंक्शन उपलब्ध कराती है, और **zingo-cli** एक कमांड-लाइन लाइट वॉलेट है, जो Zaino जैसे इंडेक्सर से संचार करता है। [Zingolib और Zaino ट्यूटोरियल](/guides/zingolib-and-zaino-tutorial) देखें।

## Zaino

**Zaino** Zcash ब्लॉकचेन (blockchain) के लिए एक Rust इंडेक्सर है। यह [Zebra](/zcash-tech/zebra-full-node) वैलिडेटर से चेन (chain) का डेटा पढ़ता है और फ़ाइनल की गई चेन तथा मेमपूल सहित वॉलेट, एक्सप्लोरर और अन्य क्लाइंट को डेटा उपलब्ध कराता है। यह [Z3 स्टैक](/zcash-tech/z3-stack) का हिस्सा है और lightwalletd का विकल्प है, क्योंकि zcashd का सपोर्ट 18 जुलाई 2026 को समाप्त हो गया। [Zaino](/zcash-tech/zaino) देखें।

Zaino को Zcash Community Grants के ज़रिए फ़ंडिंग मिली है। मई 2026 में प्रस्तावित एक साल के रखरखाव ग्रांट (grant) को जून 2026 में तब तक के लिए टाल दिया गया, जब तक Zaino उत्पादन में उपयोग के लिए तैयार नहीं हो जाता। इसकी मौजूदा स्थिति जानने के लिए प्रोजेक्ट के रिलीज़ नोट देखें।

## अन्य प्रोजेक्ट

| प्रोजेक्ट | यह क्या है |
|---|---|
| Z3 | zcashd को Zebra, Zaino और Zallet से बदलने का प्रयास। Zingo टीम का कहना है कि उसके Rust डेवलपमेंट समय का अधिकांश हिस्सा इसी पर खर्च होता है |
| ZeWIF | वॉलेट इंटरचेंज फ़ॉर्मैट, जिसे Blockchain Commons के साथ विकसित किया गया |
| ZExCavator | पुराने वॉलेट फ़ाइलों को रिकवर करने का प्रोजेक्ट, जिसे James Katz ने Zcash Brasil समुदाय के साथ शुरू किया। इस पर काम जारी है। रिकवरी के लिए [फ़ंड रिकवर करना](/using-zcash/recovering-funds) देखें |
| Chasqui | Zcash आँकड़ों को संकलित और बेहतर करने वाला प्रोजेक्ट |
| zcash-local-net | इंटीग्रेशन टेस्टिंग के लिए Zcash नोड, इंडेक्सर और लाइट क्लाइंट शुरू करने और प्रबंधित करने के उपकरण (tools) |

## रोम में हैकफ़ेस्ट

फ़रवरी 2026 में स्वीकृत Zcash Community Grants पुरस्कार से मई में रोम में दो सप्ताह का Zingo Labs हैकफ़ेस्ट आयोजित किया गया। फ़ॉलो-अप पोस्ट के अनुसार, प्रतिभागियों ने Nym मिक्सनेट को Zingolib में इंटीग्रेट किया, ताकि Zingolib-आधारित वॉलेट Nym के ज़रिए नेटवर्क पर लेनदेन (transaction) भेज सकें। उन्होंने Zcash Dev Summit, ZKProof और Eurocrypt में भी हिस्सा लिया।

## संबंधित पेज

- [Zaino](/zcash-tech/zaino): इंडेक्सर की विस्तृत जानकारी
- [Z3 स्टैक](/zcash-tech/z3-stack): Zebra, Zaino और Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): Zebra का रखरखाव करता है और Zingo Labs के साथ Zaino पर काम करता है
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): Zingo Labs प्रोजेक्ट को फ़ंड करता है
- [फ़ंड रिकवर करना](/using-zcash/recovering-funds): पुराने वॉलेट के लिए उपकरण

## स्रोत

- [Ironwood, Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833) में, Zcash समुदाय फ़ोरम, 28 जुलाई 2026
- [Zingo 3.0.0 रिलीज़](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash सबके लिए, सबके द्वारा](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash समुदाय फ़ोरम
- [Zingo Labs हैकफ़ेस्ट, ग्रांट प्रस्ताव](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) और [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash समुदाय फ़ोरम
