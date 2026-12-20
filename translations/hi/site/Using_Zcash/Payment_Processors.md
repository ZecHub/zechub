<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment प्रोसेसर

व्यापारियों के रूप में ZEC स्वीकार करने के 8 तरीके, साथ-साथ तुलना में। हर एक को **29 जुलाई 2026** को प्रदाता की अपनी साइट और API के आधार पर जाँचा गया। गोपनीयता कॉइन के लिए समर्थन अक्सर बदलता है, इसलिए इंटीग्रेट करने से पहले प्रदाता की साइट पर पुष्टि करें।

## किसे चुनें

सबसे अधिक गोपनीयता और नियंत्रण के लिए **BTCPay Server**, स्वयं होस्ट किया गया **CipherPay**, या **Zcash Payment Service** इस्तेमाल करें, यदि आप अपनी साइट में थोड़ा कोड जोड़ सकते हैं। ये तीनों शील्डेड हैं, ओपन सोर्स हैं और आपके लिए कोई धनराशि नहीं रखते।

ऑनलाइन के बजाय दुकान में भुगतान लेने के लिए **Flexa** इस्तेमाल करें।

ऐसे होस्टेड गेटवे के लिए जहाँ ट्रांसपेरेंट भुगतान स्वीकार्य हैं, **NOWPayments** इस्तेमाल करें। **Plisio** ने भुगतान निलंबित कर दिए हैं (नीचे इसकी प्रविष्टि में तारीख़ सहित सूचना देखें), इसलिए अभी इसे न चुनें।

एक सावधानी फिर से ध्यान रखें: केवल ट्रांसपेरेंट भुगतान लेने वाला प्रोसेसर हर भुगतान की राशि और एड्रेस ब्लॉकचेन पर प्रकाशित करता है। और किसी भी होस्टेड गैर-कस्टोडियल प्रोसेसर के साथ आप अपनी व्यूइंग की देते हैं, इसलिए कंपनी आपके भुगतान देख सकती है, हालाँकि वह उन्हें खर्च नहीं कर सकती। इससे बचने का एकमात्र तरीका स्वयं होस्ट करना है।

**ZGo सेवा चेतावनी, 29 जुलाई 2026।** जाँच के दौरान api.zgo.cash पर ZGo बैकएंड के हर एंडपॉइंट ने HTTP 503 लौटाया। प्रोजेक्ट बंद नहीं हुआ है और इसका अनुरक्षक इस महीने समुदाय में सक्रिय था, लेकिन इस पर निर्भर होने से पहले पुष्टि कर लें कि सेवा चल रही है।

## विकल्पों की तुलना

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### कार्ड कैसे पढ़ें

- **कस्टडी** का अर्थ है कि प्रोसेसर आपका ZEC रखता है या नहीं। गैर-कस्टोडियल का अर्थ है कि यह ऐसे वॉलेट में जाता है जिसे आप नियंत्रित करते हैं।
- **शील्डेड ZEC** का अर्थ है कि आपको शील्डेड पूल में भुगतान मिल सकता है या नहीं। केवल ट्रांसपेरेंट का अर्थ है कि राशि और एड्रेस ब्लॉकचेन पर सार्वजनिक हैं।
- **स्वयं होस्ट करना** यह बताता है कि क्या आप बीच में किसी कंपनी के बिना सॉफ़्टवेयर खुद चला सकते हैं।
- **व्यापारी शुल्क** में Zcash नेटवर्क शुल्क शामिल नहीं हैं, जिन्हें हर स्थिति में कोई न कोई चुकाता है।

जहाँ कोई प्रदाता कोई जानकारी प्रकाशित नहीं करता, वहाँ अनुमान लगाने के बजाय प्रविष्टि में “उल्लेख नहीं किया गया” या “दस्तावेज़ीकृत नहीं” लिखा है। इसका अर्थ “नहीं” नहीं है।

## [CipherPay](https://www.cipherpay.app)

*Zcash मिनटों में स्वीकार करें, गैर-कस्टोडियल, खरीदार का कोई डेटा नहीं, कोई बिचौलिया नहीं।*

आप CipherPay को केवल देखने की की देते हैं, इसलिए भुगतान सीधे आपके अपने वॉलेट में जाते हैं और यह कभी धनराशि अपने पास नहीं रखता। हर इनवॉइस के लिए यह नया एड्रेस इस्तेमाल करता है।

केवल Orchard। इसमें Sapling या ट्रांसपेरेंट समर्थन नहीं है, हालाँकि रिपॉज़िटरी की README में Sapling का उल्लेख है।

हर भुगतान पर 1% शुल्क लगता है, और अगर आप इसे खुद चलाते हैं तो कोई शुल्क नहीं। पूरा सॉफ़्टवेयर ओपन सोर्स है: SQLite के साथ Rust बाइनरी के रूप में या Docker इमेज के रूप में। KYC नहीं है और खरीदारों को अकाउंट की ज़रूरत नहीं।

इंटीग्रेशन में Shopify, WooCommerce, REST API, होस्टेड चेकआउट, भुगतान लिंक और आमने-सामने इस्तेमाल के QR शामिल हैं।

ध्यान में रखने लायक 2 बातें। यह फरवरी 2026 में लॉन्च हुआ और इसका कोई प्रकाशित सुरक्षा ऑडिट नहीं है। होस्टेड टियर में ऑपरेटर आपकी व्यूइंग की रखता है, इसलिए वह आपके भुगतान देख सकता है। स्वयं होस्ट करने से यह समस्या दूर हो जाती है। शील्डेड भुगतान अंतिम होते हैं, इसलिए रिफंड के लिए खरीदार को आपको एक एड्रेस देना होगा।

**आख़िरी बार सत्यापित:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server एक ओपन-सोर्स, स्वयं होस्ट किया जाने वाला क्रिप्टोकरेंसी भुगतान प्रोसेसर है।*

कस्टडी के लिहाज़ से सबसे मज़बूत विकल्प। इसका वॉलेट बैकएंड केवल देखने के लिए है और इसमें कोई सीड या सीक्रेट की नहीं रखी जाती, इसलिए सर्वर से छेड़छाड़ होने पर भी कोई आपके पैसे खर्च नहीं कर सकता।

केवल शील्डेड, जिसमें Sapling, Orchard और यूनिफाइड एड्रेस शामिल हैं। इसमें ट्रांसपेरेंट विकल्प नहीं है, इसलिए इसकी योजना न बनाएँ।

इंस्टॉल करने के लिए आपको feat/zec ब्रांच पर btcpay-zcash Docker फ़ोर्क और Zkool या Zingo जैसे वॉलेट से एक्सपोर्ट की गई व्यूइंग की चाहिए। डिफ़ॉल्ट रूप से यह रिमोट lightwalletd से बात करता है, या आप खुद Zebra और lightwalletd चला सकते हैं।

एक सीमा का ध्यान रखें: प्लगइन किसी इंस्टेंस के हर स्टोर के लिए एक ही Zcash वॉलेट इस्तेमाल करता है, इसलिए इसे साझा सर्वर पर न चलाएँ। हर स्टोर के लिए अलग वॉलेट पर काम चल रहा है।

सॉफ़्टवेयर का कोई शुल्क नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग की लागत चुकानी होगी।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*ऑनलाइन व्यापारियों के लिए मुफ़्त, स्वयं होस्ट किया जाने वाला Zcash payment प्रोसेसर, जिसे Docker कंटेनर के रूप में चलाया जा सकता है या Rust क्रेट के रूप में एम्बेड किया जा सकता है।*

Andrew Arnott द्वारा बनाया गया मुफ़्त, ओपन-सोर्स (MIT) प्रोसेसर, जिसे वे अपने ऐप में वास्तविक भुगतान के लिए पहले से इस्तेमाल करते हैं।

यह केवल इनकमिंग व्यूइंग की रखता है (UIVK)। यह भुगतान आते हुए देख सकता है, लेकिन उन्हें खर्च नहीं कर सकता, इसलिए सर्वर से छेड़छाड़ होने पर भी कोई आपकी धनराशि नहीं हटा सकता। की आपके अपने सर्वर पर रहती है, इसलिए कोई कंपनी आपके भुगतान भी नहीं देख सकती।

हर चेकआउट के लिए Sapling और Orchard रिसीवर वाला नया यूनिफाइड एड्रेस मिलता है और कोई ट्रांसपेरेंट एड्रेस नहीं होता। भुगतान सीधे आपके अपने वॉलेट में जाते हैं।

कोई शुल्क, अकाउंट या उपयोग सीमा नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग का खर्च चुकाना होगा।

इसे केवल स्वयं होस्ट किया जा सकता है: एक Docker कंटेनर के रूप में या आपके पहले से चल रहे ऐप के भीतर Rust क्रेट के रूप में। यह आपकी पसंद के lightwalletd सर्वर से चेन पढ़ता है, इसलिए आपको फुल नोड की ज़रूरत नहीं।

इसे सेट करने के लिए प्लगइन नहीं, कोड चाहिए। चेकआउट के समय आपकी साइट सेवा से भुगतान एड्रेस और QR कोड माँगती है, और जब पैसा आता है तो सेवा हस्ताक्षरित वेबहुक के ज़रिए आपकी साइट को बताती है। JavaScript और TypeScript बैकएंड के लिए npm क्लाइंट है, और नकल करने के लिए ओपन-सोर्स [डेमो स्टोर](https://github.com/nerdcash/zcash-payment-demo-store) उपलब्ध है। कोई Shopify या WooCommerce प्लगइन नहीं है, इसलिए आपको अपनी साइट के कोड का नियंत्रण चाहिए, या ऐसा डेवलपर जिसके पास यह नियंत्रण हो।

ध्यान में रखने योग्य बातें। यह नया है: रिपॉज़िटरी जून 2026 में शुरू हुई, npm क्लाइंट का संस्करण 0.1 है, अभी कोई टैग किए गए रिलीज़ नहीं हैं और कोई प्रकाशित सुरक्षा ऑडिट नहीं है। इसके API में अपना लॉगिन नहीं है, इसलिए इसे निजी नेटवर्क पर रखें और कभी इंटरनेट के लिए न खोलें। किसी भी शील्डेड भुगतान की तरह, रिफंड के लिए खरीदार को आपको एक एड्रेस देना होगा।

**आख़िरी बार सत्यापित:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo एक इलेक्ट्रॉनिक भुगतान प्लेटफ़ॉर्म है, जिसमें ग्राहक से भुगतान सीधे आपको मिलता है और कोई तीसरा पक्ष शामिल नहीं होता।*

ब्राउज़र में चलने वाला एक बिक्री काउंटर, जिससे लैपटॉप, टैबलेट या फ़ोन चेकआउट डिवाइस बन जाता है। इसमें WooCommerce प्लगइन और REST API भी है। इसे Vergara Technologies ने बनाया और Zcash Community Grants ने वित्तपोषित किया, जिसमें zcashd से Zebra तक का बदलाव भी शामिल था।

धनराशि ग्राहक से सीधे आपके वॉलेट में जाती है, बीच में कोई नहीं होता।

शील्डेड, जिसमें यूनिफाइड एड्रेस के ज़रिए Sapling और Orchard शामिल हैं, और यह ZIP 321 का पालन करता है। कोई मौजूदा स्रोत यह नहीं कहता कि यह ट्रांसपेरेंट एड्रेस संभालता है, इसलिए अब यह पेज ऐसा दावा नहीं करता।

आप इसे वास्तव में खुद होस्ट नहीं कर सकते। ZGo आपके लिए Zcash इन्फ्रास्ट्रक्चर चलाता है और डिप्लॉयमेंट गाइड प्रकाशित नहीं करता। सोर्स अनुरक्षक के अपने Git सर्वर पर सार्वजनिक है, हालाँकि आम तौर पर मिलने वाली GitLab कॉपी 2022 का पुराना मिरर है।

यह मुफ़्त भी नहीं है। ZGo प्रीपेड सेशन बेचता है और WooCommerce के लिए Pro सेशन चाहिए, लेकिन कीमतों वाला पेज फिलहाल नहीं खुल रहा, इसलिए यहाँ कोई कीमत नहीं दी गई है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa एक भुगतान नेटवर्क है, जो ग्राहकों को सेल्फ-कस्टडी वॉलेट से खुदरा दुकानों पर Zcash समेत डिजिटल परिसंपत्तियाँ खर्च करने देता है।*

Flexa चेकआउट गेटवे नहीं है, इसलिए यह यहाँ दिए गए दूसरे विकल्पों का स्वैप नहीं है। ग्राहक Zodl जैसे Flexa-सक्षम वॉलेट में एक बार इस्तेमाल होने वाला कोड खोलकर दिखाता है और दुकान उसे स्कैन करती है। कोई ZEC इनवॉइस या ई-कॉमर्स प्लगइन नहीं है।

ग्राहक भुगतान के क्षण तक अपने कॉइन अपने पास रखता है। व्यापारी के रूप में आपको कभी ZEC नहीं मिलता। Flexa आपके चुने हुए करेंसी में भुगतान निपटाता है, इसलिए क्रिप्टो का हिस्सा वे संभालते हैं।

Flexa की अपनी घोषणा में Zcash इंटीग्रेशन को शील्डेड ZEC से भुगतान करने के रूप में बताया गया है। Flexa किस तरह के एड्रेस पर भुगतान प्राप्त करता है, यह कहीं प्रकाशित नहीं है।

शुल्क हर भुगतान पर 1% है, जिसमें करेंसी रूपांतरण और कस्टडी बिना अतिरिक्त लागत के शामिल हैं।

यह संयुक्त राज्य अमेरिका में काम करता है और जुलाई 2026 से 37 SEPA देशों और क्षेत्रों में भी उपलब्ध है। यूरोप में खास तौर पर ZEC खर्च किया जा सकता है या नहीं, इसका उल्लेख नहीं है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments एक क्रिप्टो भुगतान गेटवे है, जो व्यापारियों को आसानी से Zcash payments स्वीकार करने और दान लेने देता है।*

शील्डेड समर्थन नहीं है। उनके दस्तावेज़ों में Zcash के लिए ट्रांसपेरेंट एड्रेस सेट करने को कहा गया है और ZEC ही ऐसा एकमात्र कॉइन है जिसे वे इस तरह अलग से बताते हैं। आपको मिलने वाला हर भुगतान ब्लॉकचेन पर सार्वजनिक है।

डिफ़ॉल्ट रूप से गैर-कस्टोडियल। उनके FAQ के मुताबिक वे धनराशि जमा नहीं करते और कभी निजी की अपने पास नहीं रखते। कस्टडी बैलेंस का विकल्प मौजूद है, इसलिए यदि सुनिश्चित होना हो तो अपने अकाउंट की सेटिंग जाँचें।

सीधे भुगतान पर शुल्क 0.5% है, जबकि बहु-करेंसी, तय दर या “शुल्क उपयोगकर्ता चुकाए” वाले भुगतान पर 1% है; इसके ऊपर नेटवर्क शुल्क भी लगता है।

कानून द्वारा प्रतिबंधित स्थानों को छोड़कर दुनिया भर में उपलब्ध। क्रिप्टो स्वीकार करना शुरू करने के लिए KYC की ज़रूरत नहीं, केवल फ़िएट निकालने के लिए चाहिए।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio एक क्रिप्टोकरेंसी भुगतान गेटवे है जिसने Zcash समर्थन सूचीबद्ध किया है। भुगतान प्रोसेसिंग फिलहाल निलंबित है; ऊपर दी गई तारीख़ सहित सूचना देखें।*

> **भुगतान निलंबित — 12 नवंबर 2026 को जाँचा गया।** Plisio के [होमपेज](https://plisio.net/) पर लिखा है कि सेवा बहाल करने का काम जारी रहने तक इनकमिंग और आउटगोइंग भुगतान अस्थायी रूप से निलंबित हैं। धनराशि भेजने से पहले प्रदाता से पुष्टि करें। इसका Zcash-विशिष्ट पेज फिलहाल 404 लौटाता है; इससे यह साबित नहीं होता कि ZEC को सूची से हटा दिया गया है। नीचे दी गई शुल्क, कस्टडी और एड्रेस समर्थन संबंधी जानकारी की आख़िरी समीक्षा 29 जुलाई 2026 को हुई थी और इसे फिर से सत्यापित नहीं किया गया है।

इसे कस्टोडियल मानें। Plisio की मार्केटिंग इसे गैर-कस्टोडियल बताती है, लेकिन इसके अपने सहायता पेज प्लेटफ़ॉर्म पर रखे बैलेंस, कोल्ड स्टोरेज और निकासी की प्रक्रिया का वर्णन करते हैं। गैर-कस्टोडियल होने के दावे की पुष्टि नहीं हो सकी।

Plisio कभी नहीं बताता कि यह कौन-से Zcash एड्रेस प्रकार इस्तेमाल करता है, इसलिए पुष्टि होने तक इसे ट्रांसपेरेंट मानें।

वॉलेट मुफ़्त है, गेटवे और API का शुल्क 0.5% है और व्हाइट लेबल का 1.5%। व्हाइट लेबल उनकी होस्टेड सेवा का रीब्रांड है, स्वयं होस्टिंग नहीं।

भुगतान प्राप्त करने के लिए KYC की ज़रूरत नहीं है और प्रतिबंधित देशों की कोई सूची प्रकाशित नहीं है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay एक क्रिप्टोकरेंसी भुगतान प्लेटफ़ॉर्म है जो Zcash payments का समर्थन करता है।*

Binance शील्डेड एड्रेस से भेजे गए ZEC को अस्वीकार करता है। इसी अस्वीकृति की वजह से TEX एड्रेस बनाए गए थे।

यह पूरी तरह कस्टोडियल है। भुगतान Binance Pay वॉलेट के बीच ऑफ-चेन स्थानांतरित होते हैं और आपको सत्यापित Binance अकाउंट चाहिए।

वॉलेट से वॉलेट ट्रांसफ़र मुफ़्त हैं, व्यापारी भुगतान पर 0.8% शुल्क है जिसकी अधिकतम सीमा 5 USD है, और Mini Program व्यापारियों को 1% शुल्क देना होता है।

इस पर निर्भर होने से पहले अपने स्थान पर उपलब्धता जाँचें। Binance Pay कुछ देशों और उद्योगों में उपलब्ध नहीं है, ZEC को 2023 से फ्रांस, स्पेन, इटली और पोलैंड के उपयोगकर्ताओं के लिए सूची से हटा दिया गया है, और MiCA के तहत EEA में सेवा बाधित हुई है।

**आख़िरी बार सत्यापित:** 2026-07-29

## अब ZEC स्वीकार नहीं करता

ये दोनों पहले यहाँ सूचीबद्ध थे। 29 जुलाई 2026 को हर प्रदाता की अपनी लाइव करेंसी सूची जाँची गई और Zcash दोनों से गायब है।

**CoinPayments** अपनी v2 कॉइन सूची, पुरानी सूची या लाइव करेंसी API में ZEC सूचीबद्ध नहीं करता और इसका Zcash लेख अब होमपेज पर रीडायरेक्ट होता है।

**CoinGate** अपने समर्थित करेंसी वाले पेज या सार्वजनिक API में ZEC सूचीबद्ध नहीं करता। सूची से हटाने की कोई घोषणा नहीं हुई, इसलिए वजह और तारीख़ अज्ञात हैं।

अगर इनमें से कोई भी Zcash फिर से उपलब्ध कराए, तो नई सत्यापन तारीख़ के साथ इसे दोबारा जोड़ें।

## इस पेज को सटीक बनाए रखना

गोपनीयता कॉइन के लिए समर्थन बदलता रहता है, इसलिए इस पेज की सटीकता उसकी आख़िरी जाँच पर निर्भर है। इसकी समीक्षा करते समय:

1. प्रदाता की अपनी करेंसी सूची या API जाँचें। ऊपर हटाए गए दोनों प्रोसेसर के लिए तीसरे पक्ष की सूचियाँ पुरानी थीं।
2. जाँचें कि कौन-से Zcash एड्रेस प्रकार समर्थित हैं। “Zcash का समर्थन” आम तौर पर केवल ट्रांसपेरेंट एड्रेस का मतलब होता है।
3. तालिका और उस प्रदाता के सेक्शन में सत्यापन तारीख़ अपडेट करें।
