<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="पृष्ठ संपादित करें"/>
</a>

# Zcash Payment प्रोसेसर

व्यापारी के रूप में ZEC स्वीकार करने के 8 तरीकों की आमने-सामने तुलना। हर विकल्प को 29 जुलाई 2026 को प्रदाता की अपनी साइट और API पर जाँचा गया। गोपनीयता वाले कॉइन का समर्थन अक्सर बदलता रहता है, इसलिए इंटीग्रेट करने से पहले प्रदाता की साइट पर पुष्टि करें।

## कौन-सा चुनें

सबसे अधिक गोपनीयता और नियंत्रण के लिए **BTCPay Server**, स्वयं होस्ट किया गया **CipherPay**, या **Zcash Payment Service** इस्तेमाल करें, अगर आप अपनी साइट में थोड़ा कोड जोड़ सकते हैं। ये तीनों शील्डेड और ओपन सोर्स हैं, और आपके लिए कोई फ़ंड नहीं रखते।

ऑनलाइन के बजाय दुकान में भुगतान लेने के लिए **Flexa** इस्तेमाल करें।

ऐसे होस्टेड गेटवे के लिए जहाँ ट्रांसपेरेंट भुगतान स्वीकार्य हों, **NOWPayments** इस्तेमाल करें। **Plisio** ने भुगतान निलंबित कर दिए हैं (नीचे इसकी प्रविष्टि में दिनांकित सूचना देखें), इसलिए अभी इसे न चुनें।

एक बात फिर से ध्यान में रखें: केवल ट्रांसपेरेंट भुगतान लेने वाला प्रोसेसर हर भुगतान की राशि और एड्रेस ब्लॉकचेन पर प्रकाशित करता है। किसी भी होस्टेड नॉन-कस्टोडियल प्रोसेसर को आप अपनी व्यूइंग की देते हैं, इसलिए कंपनी आपके भुगतान देख सकती है, भले ही वह उन्हें खर्च न कर सके। इससे बचने का एकमात्र तरीका स्वयं होस्ट करना है।

**ZGo सेवा चेतावनी, 29 जुलाई 2026।** api.zgo.cash पर ZGo बैकएंड ने इस पृष्ठ की जाँच के दौरान हर एंडपॉइंट पर HTTP 503 लौटाया। प्रोजेक्ट बंद नहीं हुआ है और इसका मेंटेनर इस महीने समुदाय में सक्रिय था, लेकिन इस पर निर्भर होने से पहले पुष्टि कर लें कि सेवा चल रही है।

## विकल्पों की तुलना

[[प्रोसेसर:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### कार्ड कैसे पढ़ें

- **कस्टडी** का अर्थ है कि प्रोसेसर आपके ZEC को अपने पास रखता है या नहीं। नॉन-कस्टोडियल का मतलब है कि यह आपके नियंत्रण वाले वॉलेट में जाता है।
- **शील्डेड ZEC** का अर्थ है कि आपको शील्डेड पूल में भुगतान मिल सकता है या नहीं। केवल ट्रांसपेरेंट का मतलब है कि राशि और एड्रेस ब्लॉकचेन पर सार्वजनिक हैं।
- **स्वयं होस्ट करना** बताता है कि क्या आप बीच में किसी कंपनी के बिना सॉफ़्टवेयर खुद चला सकते हैं।
- **व्यापारी शुल्क** में Zcash नेटवर्क शुल्क शामिल नहीं हैं, जिन्हें हर स्थिति में कोई न कोई चुकाता है।

जब कोई प्रदाता कोई जानकारी प्रकाशित नहीं करता, तो अनुमान लगाने के बजाय प्रविष्टि में “”बताया नहीं गया”” या “”दस्तावेज़ित नहीं”” लिखा होता है। इसका अर्थ “”नहीं”” नहीं है।

## [CipherPay](https://www.cipherpay.app)

*Zcash मिनटों में स्वीकार करें, नॉन-कस्टोडियल, खरीदार का कोई डेटा नहीं, कोई बिचौलिया नहीं।*

आप CipherPay को केवल देखने की अनुमति वाली की देते हैं, इसलिए भुगतान सीधे आपके अपने वॉलेट में जाते हैं और यह कभी फ़ंड अपने पास नहीं रखता। हर इनवॉइस के लिए नया एड्रेस इस्तेमाल होता है।

केवल Orchard। Sapling या ट्रांसपेरेंट समर्थन नहीं है, हालाँकि रिपॉज़िटरी की README में Sapling का उल्लेख है।

हर भुगतान पर 1% शुल्क लगता है, और अगर आप इसे खुद चलाते हैं तो बिल्कुल कोई शुल्क नहीं। पूरा सॉफ़्टवेयर ओपन सोर्स है; इसे SQLite के साथ Rust बाइनरी के रूप में या Docker इमेज के रूप में चलाया जा सकता है। KYC नहीं है और खरीदारों को खाते की ज़रूरत नहीं।

इंटीग्रेशन में Shopify, WooCommerce, REST API, होस्टेड चेकआउट, भुगतान लिंक और आमने-सामने भुगतान के लिए QR शामिल हैं।

दो बातों पर विचार करें। यह फरवरी 2026 में शुरू हुआ और इसका कोई प्रकाशित सुरक्षा ऑडिट नहीं है। होस्टेड टियर में ऑपरेटर आपकी व्यूइंग की अपने पास रखता है, इसलिए वह आपके भुगतान देख सकता है। खुद होस्ट करने से यह समस्या दूर होती है। शील्डेड भुगतान अंतिम होते हैं, इसलिए रिफंड के लिए खरीदार को आपको एड्रेस देना होगा।

**आखिरी बार सत्यापित:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server एक ओपन सोर्स, स्वयं होस्ट किया जाने वाला क्रिप्टोकरेंसी भुगतान प्रोसेसर है।*

कस्टडी के लिहाज़ से यह सबसे मज़बूत विकल्प है। इसका वॉलेट बैकएंड केवल देखने की अनुमति रखता है और इसमें कोई सीड या गुप्त की नहीं होती, इसलिए सर्वर से छेड़छाड़ होने पर भी कोई आपके पैसे खर्च नहीं कर सकता।

यह केवल शील्डेड है और Sapling, Orchard तथा यूनिफाइड एड्रेस को कवर करता है। ट्रांसपेरेंट भुगतान का कोई विकल्प नहीं है, इसलिए इस पर निर्भर रहने की योजना न बनाएँ।

इंस्टॉल करने के लिए आपको feat/zec ब्रांच पर btcpay-zcash Docker फ़ोर्क और Zkool या Zingo जैसे वॉलेट से एक्सपोर्ट की गई व्यूइंग की चाहिए। डिफ़ॉल्ट रूप से यह रिमोट lightwalletd से जुड़ता है, या आप खुद Zebra और lightwalletd चला सकते हैं।

एक सीमा ध्यान में रखें: प्लगइन किसी इंस्टेंस के हर स्टोर के लिए एक ही Zcash वॉलेट इस्तेमाल करता है, इसलिए इसे साझा सर्वर पर न चलाएँ। हर स्टोर के लिए अलग वॉलेट बनाने पर काम चल रहा है।

सॉफ़्टवेयर का कोई शुल्क नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग का खर्च देना होगा।

**आखिरी बार सत्यापित:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*ऑनलाइन व्यापारियों के लिए एक निःशुल्क, स्वयं होस्ट किया जाने वाला Zcash payment प्रोसेसर, जिसे Docker कंटेनर के रूप में चलाया जा सकता है या Rust क्रेट के रूप में एम्बेड किया जा सकता है।*

Andrew Arnott द्वारा बनाया गया एक निःशुल्क, ओपन सोर्स (MIT) प्रोसेसर, जिसका इस्तेमाल वे अपने ऐप में असली भुगतान लेने के लिए पहले से करते हैं।

यह केवल इनकमिंग व्यूइंग की (UIVK) रखता है। यह भुगतान आने पर देख सकता है, लेकिन उन्हें खर्च नहीं कर सकता, इसलिए सर्वर से छेड़छाड़ होने पर भी कोई आपके फ़ंड नहीं हटा सकता। की आपके अपने सर्वर पर रहती है, इसलिए कोई कंपनी आपके भुगतान नहीं देखती।

हर चेकआउट के लिए Sapling और Orchard रिसीवर वाला एक नया यूनिफाइड एड्रेस बनता है, जिसमें ट्रांसपेरेंट रिसीवर नहीं होता। भुगतान सीधे आपके अपने वॉलेट में जाते हैं।

कोई शुल्क, खाता या उपयोग मीटर नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग का खर्च देना होगा।

इसे केवल स्वयं होस्ट किया जा सकता है: एक Docker कंटेनर के रूप में, या आपके पहले से चल रहे ऐप के अंदर Rust क्रेट के रूप में। यह आपकी चुनी हुई lightwalletd सर्वर से चेन पढ़ता है, इसलिए आपको फुल नोड की ज़रूरत नहीं।

इसे सेटअप करने के लिए प्लगइन नहीं, कोड लिखना पड़ता है। चेकआउट के समय आपकी साइट सेवा से भुगतान एड्रेस और QR कोड माँगती है, और हस्ताक्षरित वेबहुक के ज़रिए सेवा आपकी साइट को बताती है कि भुगतान आ गया है। JavaScript और TypeScript बैकएंड के लिए npm क्लाइंट है, और नकल करने के लिए एक ओपन सोर्स [डेमो स्टोर](https://github.com/nerdcash/zcash-payment-demo-store) भी है। Shopify या WooCommerce प्लगइन नहीं है, इसलिए आपको अपनी साइट के कोड का नियंत्रण चाहिए या ऐसा डेवलपर चाहिए जिसके पास यह नियंत्रण हो।

कुछ बातों पर विचार करें। यह नया है: रिपॉज़िटरी जून 2026 में शुरू हुई, npm क्लाइंट का संस्करण 0.1 है, अभी तक कोई टैग किया हुआ रिलीज़ नहीं है और कोई प्रकाशित सुरक्षा ऑडिट भी नहीं। इसके API में अपना लॉगिन नहीं है, इसलिए इसे निजी नेटवर्क पर रखें और कभी इंटरनेट के लिए खुला न छोड़ें। किसी भी शील्डेड भुगतान की तरह, रिफंड के लिए खरीदार को आपको एड्रेस देना होगा।

**आखिरी बार सत्यापित:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo एक इलेक्ट्रॉनिक भुगतान प्लेटफ़ॉर्म है, जो किसी तीसरे पक्ष के बिना आपके ग्राहक से सीधे आपको भुगतान पहुँचाता है।*

यह ब्राउज़र में चलने वाला एक कैश रजिस्टर है, जिससे लैपटॉप, टैबलेट या फ़ोन चेकआउट डिवाइस बन जाता है। इसमें WooCommerce प्लगइन और REST API भी है। इसे Vergara Technologies ने बनाया और Zcash Community Grants से फ़ंड मिला, जिसमें zcashd से Zebra तक का बदलाव भी शामिल था।

फ़ंड ग्राहक से सीधे आपके वॉलेट में जाते हैं, बीच में कोई नहीं होता।

यह शील्डेड है और यूनिफाइड एड्रेस के ज़रिए Sapling तथा Orchard को कवर करता है, और ZIP 321 का पालन करता है। किसी मौजूदा स्रोत में यह नहीं कहा गया है कि यह ट्रांसपेरेंट एड्रेस संभालता है, इसलिए अब यह पृष्ठ ऐसा दावा नहीं करता।

आप वास्तव में इसे खुद होस्ट नहीं कर सकते। ZGo आपके लिए Zcash इन्फ्रास्ट्रक्चर चलाता है और डिप्लॉयमेंट गाइड प्रकाशित नहीं करता। स्रोत मेंटेनर के अपने Git सर्वर पर सार्वजनिक है, हालाँकि आम तौर पर मिलने वाली GitLab कॉपी 2022 का पुराना मिरर है।

यह निःशुल्क भी नहीं है। ZGo प्रीपेड सेशन बेचता है और WooCommerce के लिए Pro सेशन चाहिए, लेकिन मूल्य निर्धारण वाला पृष्ठ अभी उपलब्ध नहीं है, इसलिए यहाँ कोई राशि नहीं दी गई है।

**आखिरी बार सत्यापित:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa एक भुगतान नेटवर्क है, जो ग्राहकों को स्वयं-कस्टडी वॉलेट से खुदरा दुकानों पर Zcash सहित डिजिटल एसेट खर्च करने देता है।*

Flexa चेकआउट गेटवे नहीं है, इसलिए यह यहाँ दिए गए अन्य विकल्पों का स्वैप नहीं है। ग्राहक Zodl जैसे Flexa-सक्षम वॉलेट में एक बार इस्तेमाल होने वाला कोड खोलता है और दुकान उसे स्कैन करती है। कोई ZEC इनवॉइस या ई-कॉमर्स प्लगइन नहीं है।

भुगतान करने के क्षण तक ग्राहक अपने कॉइन अपने पास रखता है। व्यापारी के रूप में आपको कभी ZEC नहीं मिलता। Flexa आपकी चुनी हुई मुद्रा में भुगतान सेटल करता है, इसलिए क्रिप्टो वाला हिस्सा वह संभालता है।

Flexa की अपनी घोषणा में बताया गया है कि Zcash इंटीग्रेशन से शील्डेड ZEC का इस्तेमाल करके भुगतान किया जा सकता है। Flexa किस प्रकार के एड्रेस पर भुगतान प्राप्त करता है, यह कहीं प्रकाशित नहीं है।

हर भुगतान पर 1% शुल्क लगता है; रूपांतरण और कस्टडी बिना अतिरिक्त शुल्क के शामिल हैं।

यह संयुक्त राज्य में और जुलाई 2026 से 37 SEPA देशों तथा क्षेत्रों में काम करता है। यूरोप में खास तौर पर ZEC खर्च किया जा सकता है या नहीं, यह बताया नहीं गया है।

**आखिरी बार सत्यापित:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments एक क्रिप्टो भुगतान गेटवे है, जो व्यापारियों को आसानी से Zcash payments और दान स्वीकार करने देता है।*

शील्डेड भुगतान का समर्थन नहीं है। उनके दस्तावेज़ों में Zcash के लिए ट्रांसपेरेंट एड्रेस सेट करने को कहा गया है, और ZEC ही एकमात्र कॉइन है जिसे वे इस तरह अलग से बताते हैं। आपको मिलने वाला हर भुगतान ब्लॉकचेन पर सार्वजनिक होता है।

डिफ़ॉल्ट रूप से नॉन-कस्टोडियल। उनके FAQ के अनुसार वे फ़ंड जमा नहीं करते और कभी निजी की अपने पास नहीं रखते। कस्टडी बैलेंस का विकल्प मौजूद है, इसलिए पुष्टि के लिए अपने खाते की सेटिंग देखें।

सीधे भुगतान पर शुल्क 0.5% है, और बहु-मुद्रा, निश्चित दर या “”उपयोगकर्ता द्वारा शुल्क भुगतान”” वाले भुगतान पर 1%; इसके अलावा नेटवर्क शुल्क भी लगते हैं।

जहाँ कानून रोकता है, उन जगहों को छोड़कर यह दुनिया भर में उपलब्ध है। क्रिप्टो भुगतान स्वीकारना शुरू करने के लिए KYC की ज़रूरत नहीं, केवल फ़िएट निकालने के लिए है।

**आखिरी बार सत्यापित:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio एक क्रिप्टोकरेंसी भुगतान गेटवे है, जिसने Zcash समर्थन सूचीबद्ध किया है। भुगतान प्रक्रिया फिलहाल निलंबित है; ऊपर दिनांकित सूचना देखें।*

> **भुगतान निलंबित — 12 नवंबर 2026 को जाँचा गया।** Plisio के [होमपेज](https://plisio.net/) के अनुसार, सेवा बहाल करने का काम जारी रहने के दौरान आने वाले और जाने वाले भुगतान अस्थायी रूप से निलंबित हैं। फ़ंड भेजने से पहले प्रदाता से पुष्टि करें। इसका Zcash-विशिष्ट पृष्ठ अभी 404 लौटाता है; इससे यह साबित नहीं होता कि ZEC को सूची से हटा दिया गया है। नीचे दिए गए शुल्क, कस्टडी और एड्रेस समर्थन के विवरण आखिरी बार 29 जुलाई 2026 को देखे गए थे और उनकी दोबारा पुष्टि नहीं हुई है।

इसे कस्टोडियल मानें। Plisio की मार्केटिंग इसे नॉन-कस्टोडियल कहती है, लेकिन उनके अपने सहायता पृष्ठ प्लेटफ़ॉर्म पर रखे बैलेंस, कोल्ड स्टोरेज और निकासी प्रक्रिया का वर्णन करते हैं। नॉन-कस्टोडियल होने के दावे की पुष्टि नहीं हो सकी।

Plisio यह कभी नहीं बताता कि वह किस तरह के Zcash एड्रेस इस्तेमाल करता है, इसलिए पुष्टि होने तक ट्रांसपेरेंट मानें।

वॉलेट निःशुल्क है, गेटवे और API का शुल्क 0.5% है, और व्हाइट लेबल का 1.5%। व्हाइट लेबल उनकी होस्टेड सेवा का रीब्रांड है, स्वयं होस्ट किया गया विकल्प नहीं।

भुगतान पाने के लिए KYC की ज़रूरत नहीं है और प्रतिबंधित देशों की कोई सूची प्रकाशित नहीं की गई है।

**आखिरी बार सत्यापित:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay एक क्रिप्टोकरेंसी भुगतान प्लेटफ़ॉर्म है, जो Zcash payments का समर्थन करता है।*

Binance शील्डेड एड्रेस से भेजे गए ZEC को अस्वीकार करता है। इसी अस्वीकृति के कारण TEX एड्रेस बनाए गए थे।

यह पूरी तरह कस्टोडियल है। भुगतान Binance Pay वॉलेट के बीच ऑफ-चेन चलते हैं और आपको सत्यापित Binance खाते की ज़रूरत होती है।

वॉलेट से वॉलेट ट्रांसफ़र निःशुल्क हैं, व्यापारी को भुगतान निकालने पर अधिकतम 5 USD तक 0.8% शुल्क लगता है, और Mini Program व्यापारी 1% देते हैं।

इस पर निर्भर होने से पहले अपने क्षेत्र में उपलब्धता जाँचें। Binance Pay कुछ देशों और उद्योगों में उपलब्ध नहीं है, ZEC को 2023 से France, Spain, Italy और Poland के उपयोगकर्ताओं के लिए सूची से हटा दिया गया है, और EEA में MiCA के तहत सेवा बाधित हुई है।

**आखिरी बार सत्यापित:** 2026-07-29

## अब ZEC स्वीकार नहीं करता

इन दोनों को पहले यहाँ सूचीबद्ध किया गया था। 29 जुलाई 2026 को दोनों प्रदाताओं की अपनी लाइव मुद्रा सूचियाँ जाँची गईं और दोनों से Zcash हट चुका है।

**CoinPayments** अपनी v2 कॉइन सूची, पुरानी सूची या लाइव मुद्राओं की API में ZEC नहीं दिखाता, और इसका Zcash लेख अब होमपेज पर रीडायरेक्ट होता है।

**CoinGate** अपने समर्थित मुद्राओं वाले पृष्ठ या सार्वजनिक API में ZEC नहीं दिखाता। इसे हटाने की कोई घोषणा नहीं हुई, इसलिए कारण और तारीख अज्ञात हैं।

अगर इनमें से कोई भी Zcash को फिर से जोड़ता है, तो नई सत्यापन तारीख के साथ इसे दोबारा जोड़ें।

## इस पृष्ठ को सटीक बनाए रखना

गोपनीयता वाले कॉइन का समर्थन बदलता रहता है, इसलिए इस पृष्ठ की सटीकता उसकी आखिरी जाँच पर निर्भर करती है। समीक्षा करते समय:

1. प्रदाता की अपनी मुद्रा सूची या API जाँचें। ऊपर हटाए गए दोनों प्रोसेसर के लिए तीसरे पक्ष की सूचियाँ पुरानी थीं।
2. जाँचें कि किन Zcash एड्रेस प्रकारों का समर्थन है। “”Zcash का समर्थन”” का आम तौर पर अर्थ केवल ट्रांसपेरेंट एड्रेस होता है।
3. तालिका और उस प्रदाता के अनुभाग में सत्यापन तारीख अपडेट करें।
