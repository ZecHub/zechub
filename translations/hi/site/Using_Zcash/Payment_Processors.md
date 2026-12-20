<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="पेज संपादित करें"/>
</a>

# Zcash Payment प्रोसेसर

व्यापारी के रूप में ZEC स्वीकार करने के 8 तरीके, अगल-बगल तुलना में। हर विकल्प को **29 जुलाई 2026** को प्रदाता की अपनी साइट और API पर जाँचा गया। गोपनीयता कॉइन का समर्थन अक्सर बदलता है, इसलिए इंटीग्रेशन करने से पहले प्रदाता की साइट पर पुष्टि कर लें।

## किसे चुनें

ज़्यादा से ज़्यादा गोपनीयता और नियंत्रण के लिए **BTCPay Server**, स्वयं होस्ट किया गया **CipherPay**, या **Zcash Payment Service** चुनें, अगर आप अपनी साइट में थोड़ा कोड जोड़ सकते हैं। ये तीनों शील्डेड और ओपन सोर्स हैं, और आपके लिए कोई फ़ंड नहीं रखते।

ऑनलाइन के बजाय दुकान में भुगतान लेने के लिए **Flexa** चुनें।

होस्टेड गेटवे चाहिए और ट्रांसपेरेंट भुगतान स्वीकार्य हैं, तो **NOWPayments** चुनें। **Plisio** ने भुगतान निलंबित कर दिए हैं (नीचे उसकी प्रविष्टि में दिनांकित सूचना देखें), इसलिए अभी उसे न चुनें।

एक अहम बात फिर से: केवल ट्रांसपेरेंट भुगतान लेने वाला प्रोसेसर भुगतान की हर राशि और एड्रेस ब्लॉकचेन पर प्रकाशित करता है। और किसी भी होस्टेड नॉन-कस्टोडियल प्रोसेसर को आप अपनी व्यूइंग की देते हैं, इसलिए कंपनी आपके भुगतान देख सकती है, भले ही वह उन्हें खर्च न कर सके। इससे बचने का एकमात्र तरीका खुद होस्ट करना है।

**ZGo सेवा संबंधी चेतावनी, 29 जुलाई 2026।** जाँच के दौरान api.zgo.cash पर ZGo बैकएंड ने हर एंडपॉइंट पर HTTP 503 लौटाया। प्रोजेक्ट बंद नहीं हुआ है और इसका मेंटेनर इस महीने समुदाय में सक्रिय था, लेकिन इस पर निर्भर होने से पहले पुष्टि कर लें कि सेवा चल रही है।

## विकल्पों की तुलना

[[प्रोसेसर:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### कार्ड कैसे पढ़ें

- **कस्टडी** का अर्थ है कि प्रोसेसर आपका ZEC रखता है या नहीं। नॉन-कस्टोडियल का मतलब है कि वह ऐसे वॉलेट में जाता है जिसे आप नियंत्रित करते हैं।
- **शील्डेड ZEC** का अर्थ है कि आपको शील्डेड पूल में भुगतान मिल सकता है या नहीं। केवल ट्रांसपेरेंट का मतलब है कि राशि और एड्रेस ब्लॉकचेन पर सार्वजनिक हैं।
- **खुद होस्ट करना** यह बताता है कि आप बीच में किसी कंपनी के बिना सॉफ़्टवेयर खुद चला सकते हैं या नहीं।
- **व्यापारी शुल्क** में Zcash नेटवर्क शुल्क शामिल नहीं हैं; हर स्थिति में कोई न कोई उन्हें चुकाता है।

जहाँ प्रदाता कोई जानकारी प्रकाशित नहीं करता, वहाँ अनुमान लगाने के बजाय प्रविष्टि में “बताया नहीं गया” या “दस्तावेज़ित नहीं” लिखा है। इसका अर्थ “नहीं” नहीं है।

## [CipherPay](https://www.cipherpay.app)

*Zcash मिनटों में स्वीकार करें, नॉन-कस्टोडियल, खरीदार का कोई डेटा नहीं, कोई बिचौलिया नहीं।*

आप CipherPay को केवल देखने की अनुमति वाली की देते हैं, इसलिए भुगतान सीधे आपके अपने वॉलेट में जाते हैं और यह कभी फ़ंड नहीं रखता। हर इनवॉइस के लिए यह नया एड्रेस इस्तेमाल करता है।

केवल Orchard। इसमें Sapling या ट्रांसपेरेंट समर्थन नहीं है, हालाँकि रिपॉज़िटरी की README में Sapling का ज़िक्र है।

हर भुगतान पर 1% शुल्क लगता है, और खुद चलाने पर कोई शुल्क नहीं। यह पूरा ओपन सोर्स है; इसे SQLite के साथ Rust बाइनरी के रूप में या Docker इमेज के रूप में चला सकते हैं। KYC नहीं है और खरीदारों को अकाउंट की ज़रूरत नहीं।

इंटीग्रेशन में Shopify, WooCommerce, REST API, होस्टेड चेकआउट, भुगतान लिंक और आमने-सामने भुगतान के लिए QR शामिल हैं।

ध्यान रखने लायक दो बातें। यह फरवरी 2026 में लॉन्च हुआ और इसका कोई प्रकाशित सुरक्षा ऑडिट नहीं है। होस्टेड प्लान में ऑपरेटर आपकी व्यूइंग की रखता है, इसलिए वह आपके भुगतान देख सकता है। खुद होस्ट करने से यह समस्या दूर होती है। शील्डेड भुगतान अंतिम होते हैं, इसलिए रिफंड के लिए खरीदार को आपको एक एड्रेस देना होगा।

**आखिरी बार सत्यापित:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server एक ओपन-सोर्स, खुद होस्ट किया जाने वाला क्रिप्टोकरेंसी भुगतान प्रोसेसर है।*

कस्टडी के मामले में यह सबसे मज़बूत विकल्प है। इसका वॉलेट बैकएंड केवल देखने की अनुमति वाला है और इसमें कोई सीड या गुप्त की नहीं रखी जाती, इसलिए सर्वर के हैक होने पर भी आपके पैसे खर्च नहीं किए जा सकते।

केवल शील्डेड समर्थन, जिसमें Sapling, Orchard और यूनिफाइड एड्रेस शामिल हैं। कोई ट्रांसपेरेंट विकल्प नहीं है, इसलिए उस पर भरोसा करके योजना न बनाएँ।

इंस्टॉल करने के लिए आपको feat/zec ब्रांच में btcpay-zcash Docker फ़ोर्क और Zkool या Zingo जैसे वॉलेट से एक्सपोर्ट की गई व्यूइंग की चाहिए। डिफ़ॉल्ट रूप से यह रिमोट lightwalletd से जुड़ता है, या आप Zebra और lightwalletd खुद चला सकते हैं।

एक सीमा ध्यान में रखें: प्लगइन किसी इंस्टेंस के हर स्टोर के लिए एक ही Zcash वॉलेट इस्तेमाल करता है, इसलिए इसे साझा सर्वर पर न चलाएँ। हर स्टोर के लिए अलग वॉलेट बनाने पर काम चल रहा है।

सॉफ़्टवेयर का कोई शुल्क नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग की लागत चुकानी होगी।

**आखिरी बार सत्यापित:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*ऑनलाइन व्यापारियों के लिए एक मुफ़्त, खुद होस्ट किया जाने वाला Zcash payment प्रोसेसर, जिसे Docker कंटेनर के रूप में चलाया जा सकता है या Rust क्रेट के रूप में एम्बेड किया जा सकता है।*

Andrew Arnott का बनाया मुफ़्त, ओपन-सोर्स (MIT) प्रोसेसर, जिसे वे अपने ऐप में असली भुगतान लेने के लिए पहले से इस्तेमाल करते हैं।

यह केवल आने वाली व्यूइंग की (UIVK) रखता है। यह भुगतान आते हुए देख सकता है, लेकिन उन्हें खर्च नहीं कर सकता, इसलिए सर्वर के हैक होने पर भी आपके फ़ंड कहीं और नहीं भेजे जा सकते। की आपके अपने सर्वर पर रहती है, इसलिए कोई कंपनी आपके भुगतान नहीं देखती।

हर चेकआउट के लिए Sapling और Orchard रिसीवर वाला नया यूनिफाइड एड्रेस मिलता है, जिसमें कोई ट्रांसपेरेंट रिसीवर नहीं होता। भुगतान सीधे आपके अपने वॉलेट में जाते हैं।

कोई शुल्क, अकाउंट या उपयोग मीटर नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग की लागत चुकानी होगी।

इसे केवल खुद होस्ट किया जा सकता है: एक Docker कंटेनर के रूप में, या आपके पहले से चल रहे ऐप के अंदर Rust क्रेट के रूप में। यह आपके चुने हुए lightwalletd सर्वर से चेन का डेटा पढ़ता है, इसलिए आपको फुल नोड की ज़रूरत नहीं।

इसे सेट अप करने के लिए प्लगइन के बजाय कोड लिखना पड़ता है। चेकआउट के समय आपकी साइट सेवा से भुगतान एड्रेस और QR कोड माँगती है, और सेवा हस्ताक्षरित वेबहुक के ज़रिए साइट को बताती है कि भुगतान आ गया है। JavaScript और TypeScript बैकएंड के लिए npm क्लाइंट है, और नकल करने के लिए ओपन-सोर्स [डेमो स्टोर](https://github.com/nerdcash/zcash-payment-demo-store) भी है। कोई Shopify या WooCommerce प्लगइन नहीं है, इसलिए आपको अपनी साइट के कोड का नियंत्रण चाहिए या ऐसा डेवलपर चाहिए जिसके पास यह नियंत्रण हो।

ध्यान रखने लायक बातें। यह नया है: रिपॉज़िटरी जून 2026 में शुरू हुई, npm क्लाइंट का संस्करण 0.1 है, अभी तक कोई टैग की गई रिलीज़ नहीं है और कोई प्रकाशित सुरक्षा ऑडिट भी नहीं। इसके API में अपना लॉगिन नहीं है, इसलिए इसे निजी नेटवर्क पर रखें और इंटरनेट के लिए कभी न खोलें। और हर शील्डेड भुगतान की तरह, रिफंड के लिए खरीदार को आपको एक एड्रेस देना होगा।

**आखिरी बार सत्यापित:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo एक इलेक्ट्रॉनिक भुगतान प्लेटफ़ॉर्म है, जो बिना किसी तीसरे पक्ष के आपके ग्राहक से सीधे आपको भुगतान पहुँचाता है।*

ब्राउज़र में चलने वाला कैश रजिस्टर, जिससे लैपटॉप, टैबलेट या फ़ोन चेकआउट टर्मिनल बन जाता है। इसमें WooCommerce प्लगइन और REST API भी है। इसे Vergara Technologies ने बनाया और Zcash Community Grants से फ़ंडिंग मिली, जिसमें zcashd से Zebra पर जाना भी शामिल था।

फ़ंड ग्राहक से सीधे आपके वॉलेट में जाते हैं, बीच में कोई नहीं होता।

शील्डेड समर्थन, जिसमें यूनिफाइड एड्रेस के ज़रिए Sapling और Orchard शामिल हैं, और यह ZIP 321 का पालन करता है। कोई मौजूदा स्रोत यह नहीं बताता कि यह ट्रांसपेरेंट एड्रेस संभालता है; इसलिए अब यह पेज ऐसा दावा नहीं करता।

आप इसे सचमुच खुद होस्ट नहीं कर सकते। ZGo आपके लिए Zcash इन्फ्रास्ट्रक्चर चलाता है और तैनाती की कोई गाइड प्रकाशित नहीं करता। स्रोत मेंटेनर के अपने Git सर्वर पर सार्वजनिक है, हालाँकि आम तौर पर मिलने वाली GitLab कॉपी 2022 का पुराना मिरर है।

यह मुफ़्त भी नहीं है। ZGo प्रीपेड सेशन बेचता है और WooCommerce के लिए Pro सेशन चाहिए, लेकिन कीमतों वाला पेज अभी पहुँच से बाहर है, इसलिए यहाँ कोई राशि नहीं दी गई है।

**आखिरी बार सत्यापित:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa एक भुगतान नेटवर्क है, जो ग्राहकों को खुद की कस्टडी वाले वॉलेट से खुदरा दुकानों में Zcash समेत डिजिटल एसेट खर्च करने देता है।*

Flexa चेकआउट गेटवे नहीं है, इसलिए यह यहाँ दिए गए दूसरे विकल्पों का विकल्प नहीं है। ग्राहक Flexa-सक्षम वॉलेट, जैसे Zodl, खोलकर एक बार इस्तेमाल होने वाला कोड दिखाता है और दुकान उसे स्कैन करती है। इसमें ZEC इनवॉइस या ई-कॉमर्स प्लगइन नहीं है।

ग्राहक भुगतान करने के क्षण तक अपने कॉइन अपने पास रखता है। व्यापारी के रूप में आपको कभी ZEC नहीं मिलता। Flexa आपको आपकी चुनी हुई मुद्रा में भुगतान करता है, इसलिए क्रिप्टो वाला हिस्सा वही संभालता है।

Flexa की अपनी घोषणा में Zcash इंटीग्रेशन के ज़रिए शील्डेड ZEC से भुगतान करने का वर्णन है। Flexa किस तरह के एड्रेस पर भुगतान प्राप्त करता है, यह कहीं प्रकाशित नहीं है।

प्रति भुगतान शुल्क 1% है, जिसमें मुद्रा परिवर्तन और कस्टडी बिना अतिरिक्त शुल्क के शामिल हैं।

यह संयुक्त राज्य अमेरिका में और जुलाई 2026 से 37 SEPA देशों और क्षेत्रों में काम करता है। यूरोप में खास तौर पर ZEC खर्च किया जा सकता है या नहीं, यह बताया नहीं गया है।

**आखिरी बार सत्यापित:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments एक क्रिप्टो भुगतान गेटवे है, जो व्यापारियों को आसानी से Zcash payments और दान स्वीकार करने देता है।*

शील्डेड समर्थन नहीं है। इनके दस्तावेज़ों में Zcash के लिए ट्रांसपेरेंट एड्रेस सेट करने को कहा गया है, और ZEC ही वह एकमात्र कॉइन है जिसे वे इस तरह अलग से बताते हैं। आपको मिलने वाला हर भुगतान ब्लॉकचेन पर सार्वजनिक होता है।

डिफ़ॉल्ट रूप से नॉन-कस्टोडियल। इनके FAQ के मुताबिक वे फ़ंड स्टोर नहीं करते और निजी की कभी अपने पास नहीं रखते। कस्टडी बैलेंस का विकल्प है, इसलिए अगर पक्का करना हो तो अपने अकाउंट की सेटिंग देखें।

सीधे भुगतान पर शुल्क 0.5% है, या मल्टी-करेंसी, निश्चित दर वाले या “उपयोगकर्ता द्वारा शुल्क भुगतान” वाले भुगतान पर 1%, साथ में नेटवर्क शुल्क।

जहाँ कानून इसकी मनाही नहीं करता, वहाँ यह दुनिया भर में उपलब्ध है। क्रिप्टो स्वीकार करना शुरू करने के लिए KYC की ज़रूरत नहीं, लेकिन फ़िएट निकालने के लिए चाहिए।

**आखिरी बार सत्यापित:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio एक क्रिप्टोकरेंसी भुगतान गेटवे है, जिसने Zcash समर्थन सूचीबद्ध किया है। भुगतान प्रोसेसिंग अभी निलंबित है; ऊपर दिनांकित सूचना देखें।*

> **भुगतान निलंबित — 12 नवंबर 2026 को जाँच की गई।** Plisio के [होमपेज](https://plisio.net/) पर लिखा है कि बहाली का काम चलने तक आने वाले और बाहर जाने वाले भुगतान अस्थायी रूप से निलंबित हैं। फ़ंड भेजने से पहले प्रदाता से पुष्टि करें। इसका Zcash-विशिष्ट पेज अभी 404 देता है; इससे यह साबित नहीं होता कि ZEC को सूची से हटा दिया गया है। नीचे शुल्क, कस्टडी और एड्रेस समर्थन का विवरण आखिरी बार 29 जुलाई 2026 को देखा गया था और दोबारा सत्यापित नहीं किया गया है।

इसे कस्टोडियल मानें। Plisio की मार्केटिंग इसे नॉन-कस्टोडियल कहती है, लेकिन इसके अपने सहायता पेज प्लेटफ़ॉर्म पर रखे बैलेंस, कोल्ड स्टोरेज और निकासी की प्रक्रिया बताते हैं। नॉन-कस्टोडियल होने के दावे की पुष्टि नहीं हो सकी।

Plisio यह कभी नहीं बताता कि वह कौन से Zcash एड्रेस प्रकार इस्तेमाल करता है, इसलिए जब तक कोई और पुष्टि न करे, इसे ट्रांसपेरेंट मानें।

वॉलेट मुफ़्त है, गेटवे और API का शुल्क 0.5% है, और White Label का 1.5%। White Label उनकी होस्टेड सेवा को नए ब्रांड नाम से पेश करता है, यह खुद होस्ट करने का विकल्प नहीं है।

भुगतान प्राप्त करने के लिए KYC की ज़रूरत नहीं है और प्रतिबंधित देशों की कोई सूची प्रकाशित नहीं है।

**आखिरी बार सत्यापित:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay एक क्रिप्टोकरेंसी भुगतान प्लेटफ़ॉर्म है, जो Zcash payments का समर्थन करता है।*

Binance शील्डेड एड्रेस से भेजे गए ZEC स्वीकार नहीं करता। इसी वजह से TEX एड्रेस बनाए गए थे।

यह पूरी तरह कस्टोडियल है। भुगतान Binance Pay वॉलेट के बीच ऑफ-चेन जाते हैं और आपको सत्यापित Binance अकाउंट चाहिए।

वॉलेट से वॉलेट ट्रांसफ़र मुफ़्त हैं, व्यापारी को भुगतान निकालने पर अधिकतम 5 USD तक 0.8% शुल्क लगता है, और Mini Program व्यापारी 1% शुल्क देते हैं।

इस पर निर्भर होने से पहले अपने क्षेत्र में उपलब्धता जाँच लें। Binance Pay कुछ देशों और उद्योगों में उपलब्ध नहीं है, ZEC को 2023 से फ्रांस, स्पेन, इटली और पोलैंड के उपयोगकर्ताओं के लिए सूची से हटा दिया गया है, और MiCA के तहत EEA में सेवा बाधित हुई है।

**आखिरी बार सत्यापित:** 2026-07-29

## अब ZEC स्वीकार नहीं करता

ये दोनों पहले यहाँ सूचीबद्ध थे। 29 जुलाई 2026 को हर प्रदाता की अपनी लाइव करेंसी सूची जाँची गई और Zcash दोनों से हट चुका है।

**CoinPayments** अपनी v2 कॉइन सूची, पुरानी सूची या लाइव करेंसी API में ZEC नहीं दिखाता, और इसका Zcash लेख अब होमपेज पर रीडायरेक्ट होता है।

**CoinGate** अपने समर्थित करेंसी पेज या सार्वजनिक API में ZEC नहीं दिखाता। हटाने की घोषणा नहीं हुई, इसलिए इसकी वजह और तारीख अज्ञात हैं।

अगर इनमें से कोई Zcash दोबारा जोड़ता है, तो इसे नई सत्यापन तारीख के साथ फिर से जोड़ें।

## इस पेज को सटीक रखना

गोपनीयता कॉइन का समर्थन बदलता रहता है, इसलिए यह पेज अपनी आखिरी जाँच जितना ही भरोसेमंद है। इसकी समीक्षा करते समय:

1. प्रदाता की अपनी करेंसी सूची या API जाँचें। ऊपर हटाए गए दोनों प्रोसेसर के लिए तीसरे पक्ष की सूचियाँ पुरानी थीं।
2. जाँचें कि कौन से Zcash एड्रेस प्रकार समर्थित हैं। “Zcash का समर्थन” का आम तौर पर मतलब केवल ट्रांसपेरेंट एड्रेस होता है।
3. तालिका और उस प्रदाता के सेक्शन में सत्यापन तारीख अपडेट करें।
