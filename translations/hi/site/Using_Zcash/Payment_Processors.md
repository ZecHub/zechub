<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment प्रोसेसर

मर्चेंट के रूप में ZEC स्वीकार करने के 8 तरीकों की साथ-साथ तुलना। हर विकल्प को 29 July 2026 को सेवा प्रदाता की अपनी साइट और API पर जाँचा गया। गोपनीयता कॉइन के लिए समर्थन अक्सर बदलता रहता है, इसलिए इंटीग्रेशन करने से पहले सेवा प्रदाता की साइट पर पुष्टि कर लें।

## कौन-सा विकल्प चुनें

ज़्यादा से ज़्यादा गोपनीयता और नियंत्रण के लिए **BTCPay Server**, खुद होस्ट किया गया **CipherPay**, या **Zcash Payment Service** इस्तेमाल करें, अगर आप अपनी साइट में थोड़ा कोड जोड़ सकते हैं। ये तीनों शील्डेड, ओपन-सोर्स हैं और आपके लिए कोई फ़ंड नहीं रखते।

ऑनलाइन के बजाय दुकान में भुगतान लेने के लिए **Flexa** इस्तेमाल करें।

ट्रांसपेरेंट भुगतान स्वीकार्य हों, तो होस्टेड गेटवे के लिए **NOWPayments** इस्तेमाल करें। **Plisio** ने भुगतान निलंबित कर दिए हैं (नीचे इसके विवरण में तारीख़ सहित सूचना देखें), इसलिए अभी इसे न चुनें।

एक अहम बात फिर से: केवल ट्रांसपेरेंट भुगतान वाला प्रोसेसर हर भुगतान की राशि और एड्रेस ब्लॉकचेन पर प्रकाशित करता है। और किसी भी होस्टेड नॉन-कस्टोडियल प्रोसेसर के साथ आप अपनी व्यूइंग की सौंपते हैं, इसलिए कंपनी आपके भुगतान देख सकती है, भले ही वह उन्हें खर्च न कर सके। इससे बचने का एकमात्र तरीका खुद होस्ट करना है।

**ZGo सेवा की चेतावनी, 29 July 2026।** जाँच के दौरान api.zgo.cash पर ZGo बैकएंड ने हर एंडपॉइंट पर HTTP 503 लौटाया। प्रोजेक्ट बंद नहीं हुआ है और इसका मेंटेनर इस महीने समुदाय में सक्रिय था, लेकिन इस पर निर्भर होने से पहले पुष्टि कर लें कि सेवा चल रही है।

## विकल्पों की तुलना

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### कार्ड कैसे पढ़ें

- **कस्टडी** का मतलब है कि प्रोसेसर आपके ZEC को अपने पास रखता है या नहीं। नॉन-कस्टोडियल का मतलब है कि यह आपके नियंत्रण वाले वॉलेट में जाता है।
- **शील्डेड ZEC** का मतलब है कि आपको शील्डेड पूल में भुगतान मिल सकता है या नहीं। केवल ट्रांसपेरेंट का मतलब है कि राशि और एड्रेस ब्लॉकचेन पर सार्वजनिक हैं।
- **खुद होस्ट करना** बताता है कि आप कंपनी को बीच में रखे बिना सॉफ़्टवेयर खुद चला सकते हैं या नहीं।
- **मर्चेंट शुल्क** में Zcash नेटवर्क शुल्क शामिल नहीं हैं, जो हर स्थिति में किसी को चुकाने पड़ते हैं।

जहाँ कोई सेवा प्रदाता जानकारी प्रकाशित नहीं करता, वहाँ अनुमान लगाने के बजाय विवरण में “नहीं बताया गया” या “दस्तावेज़ित नहीं” लिखा है। इसका अर्थ “नहीं” नहीं है।

## [CipherPay](https://www.cipherpay.app)

*कुछ ही मिनटों में Zcash स्वीकार करें, नॉन-कस्टोडियल, खरीदार का कोई डेटा नहीं, कोई बिचौलिया नहीं।*

आप CipherPay को केवल देखने की अनुमति वाली की देते हैं, इसलिए भुगतान सीधे आपके अपने वॉलेट में जाते हैं और यह कभी फ़ंड अपने पास नहीं रखता। हर इनवॉइस के लिए यह नया एड्रेस इस्तेमाल करता है।

केवल Orchard। इसमें Sapling या ट्रांसपेरेंट समर्थन नहीं है, हालाँकि रिपॉज़िटरी की README में Sapling का ज़िक्र है।

इसका शुल्क हर भुगतान पर 1% है, और अगर आप इसे खुद चलाते हैं तो कोई शुल्क नहीं। यह पूरी तरह ओपन-सोर्स है; SQLite के साथ Rust बाइनरी के रूप में या Docker इमेज के रूप में उपलब्ध है। KYC नहीं है और खरीदारों को अकाउंट की ज़रूरत नहीं।

इंटीग्रेशन में Shopify, WooCommerce, REST API, होस्टेड चेकआउट, भुगतान लिंक और आमने-सामने भुगतान के लिए QR शामिल हैं।

ध्यान रखने लायक दो बातें। इसे February 2026 में लॉन्च किया गया था और इसका कोई प्रकाशित सुरक्षा ऑडिट नहीं है। होस्टेड सेवा में ऑपरेटर आपकी व्यूइंग की अपने पास रखता है, इसलिए वह आपके भुगतान देख सकता है। खुद होस्ट करने से यह समस्या दूर हो जाती है। शील्डेड भुगतान अंतिम भी होते हैं, इसलिए रिफ़ंड के लिए खरीदार को आपको एक एड्रेस देना होगा।

**आख़िरी बार सत्यापित:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server एक ओपन-सोर्स, खुद होस्ट किया जाने वाला क्रिप्टोकरेंसी भुगतान प्रोसेसर है।*

कस्टडी के मामले में यह सबसे मज़बूत विकल्प है। इसका वॉलेट बैकएंड केवल देखने की अनुमति वाला है और इसमें कोई सीड या गुप्त की नहीं होती, इसलिए सर्वर से छेड़छाड़ होने पर भी कोई आपके पैसे खर्च नहीं कर सकता।

केवल शील्डेड भुगतान; इसमें Sapling, Orchard और यूनिफ़ाइड एड्रेस शामिल हैं। इसका कोई ट्रांसपेरेंट विकल्प नहीं है, इसलिए उस पर निर्भर न रहें।

इंस्टॉल करने के लिए आपको feat/zec ब्रांच पर btcpay-zcash Docker फ़ोर्क चाहिए, साथ ही Zkool या Zingo जैसे वॉलेट से एक्सपोर्ट की गई व्यूइंग की। डिफ़ॉल्ट रूप से यह रिमोट lightwalletd से जुड़ता है, या आप खुद Zebra और lightwalletd चला सकते हैं।

एक सीमा ध्यान में रखें: प्लगइन किसी इंस्टेंस के हर स्टोर के लिए एक ही Zcash वॉलेट इस्तेमाल करता है, इसलिए इसे साझा सर्वर पर न चलाएँ। हर स्टोर के लिए अलग वॉलेट बनाने पर काम चल रहा है।

सॉफ़्टवेयर का कोई शुल्क नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग का खर्च देना होगा।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*ऑनलाइन मर्चेंट के लिए मुफ़्त, खुद होस्ट किया जाने वाला Zcash payment प्रोसेसर; इसे Docker कंटेनर के रूप में चलाएँ या Rust क्रेट के रूप में एम्बेड करें।*

Andrew Arnott द्वारा बनाया गया मुफ़्त, ओपन-सोर्स (MIT) प्रोसेसर, जिसका इस्तेमाल वे पहले से अपने ऐप में असली भुगतान लेने के लिए करते हैं।

यह केवल इनकमिंग व्यूइंग की (UIVK) रखता है। यह भुगतान आते हुए देख सकता है, लेकिन उन्हें खर्च नहीं कर सकता, इसलिए सर्वर से छेड़छाड़ होने पर भी कोई आपके फ़ंड नहीं हटा सकता। की आपके अपने सर्वर पर रहती है, इसलिए कोई कंपनी आपके भुगतान भी नहीं देख सकती।

हर चेकआउट में Sapling और Orchard रिसीवर वाला नया यूनिफ़ाइड एड्रेस मिलता है, जिसमें कोई ट्रांसपेरेंट रिसीवर नहीं होता। भुगतान सीधे आपके अपने वॉलेट में जाते हैं।

कोई शुल्क, अकाउंट या उपयोग मीटर नहीं है। आपको Zcash नेटवर्क शुल्क और होस्टिंग का खर्च देना होगा।

इसे केवल खुद होस्ट किया जा सकता है: एक Docker कंटेनर के रूप में, या आपके पहले से चल रहे ऐप के भीतर Rust क्रेट के रूप में। यह आपकी पसंद के lightwalletd सर्वर से चेन पढ़ता है, इसलिए आपको फुल नोड की ज़रूरत नहीं।

इसे सेट अप करने के लिए प्लगइन नहीं, कोड चाहिए। चेकआउट के समय आपकी साइट सेवा से भुगतान एड्रेस और QR कोड माँगती है, और हस्ताक्षरित वेबहुक के ज़रिए सेवा आपकी साइट को बताती है कि पैसे कब आते हैं। JavaScript और TypeScript बैकएंड के लिए npm क्लाइंट उपलब्ध है, और नकल करके शुरू करने के लिए ओपन-सोर्स [डेमो स्टोर](https://github.com/nerdcash/zcash-payment-demo-store) भी है। कोई Shopify या WooCommerce प्लगइन नहीं है, इसलिए आपको अपनी साइट के कोड का नियंत्रण चाहिए, या ऐसा डेवलपर जो इसे नियंत्रित कर सके।

ध्यान रखने योग्य बातें। यह नया है: रिपॉज़िटरी June 2026 में शुरू हुई, npm क्लाइंट का संस्करण 0.1 है, अभी कोई टैग की गई रिलीज़ नहीं है और कोई प्रकाशित सुरक्षा ऑडिट भी नहीं। इसके API में अपना लॉगिन नहीं है, इसलिए इसे निजी नेटवर्क पर रखें और कभी इंटरनेट के लिए खुला न छोड़ें। और किसी भी शील्डेड भुगतान की तरह, रिफ़ंड के लिए खरीदार को आपको एक एड्रेस देना होगा।

**आख़िरी बार सत्यापित:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo एक इलेक्ट्रॉनिक भुगतान प्लेटफ़ॉर्म है, जिसके ज़रिए भुगतान बिना किसी तीसरे पक्ष के सीधे आपके ग्राहक से आप तक पहुँचता है।*

ब्राउज़र में चलने वाली एक कैश रजिस्टर प्रणाली, जो लैपटॉप, टैबलेट या फ़ोन को चेकआउट डिवाइस बना देती है। इसमें WooCommerce प्लगइन और REST API भी हैं। इसे Vergara Technologies ने बनाया और Zcash Community Grants ने फ़ंड दिया, जिसमें zcashd से Zebra तक का बदलाव भी शामिल था।

फ़ंड ग्राहक से सीधे आपके वॉलेट में जाते हैं, बीच में कोई नहीं होता।

शील्डेड भुगतान; यूनिफ़ाइड एड्रेस के ज़रिए Sapling और Orchard शामिल हैं, और यह ZIP 321 का पालन करता है। कोई मौजूदा स्रोत यह नहीं बताता कि यह ट्रांसपेरेंट एड्रेस संभालता है, इसलिए इस पेज पर अब ऐसा दावा नहीं किया गया है।

आप इसे वास्तव में खुद होस्ट नहीं कर सकते। ZGo आपके लिए Zcash इन्फ़्रास्ट्रक्चर चलाता है और डिप्लॉयमेंट गाइड प्रकाशित नहीं करता। स्रोत मेंटेनर के अपने Git सर्वर पर सार्वजनिक है, हालाँकि आम तौर पर मिलने वाली GitLab कॉपी 2022 का पुराना मिरर है।

यह मुफ़्त भी नहीं है। ZGo प्रीपेड सेशन बेचता है और WooCommerce के लिए Pro सेशन की ज़रूरत होती है, लेकिन फ़िलहाल मूल्य निर्धारण पेज नहीं खुल रहा है, इसलिए यहाँ कोई कीमत नहीं दी गई है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa एक भुगतान नेटवर्क है, जो ग्राहकों को सेल्फ-कस्टडी वॉलेट से रिटेल दुकानों पर Zcash समेत डिजिटल एसेट खर्च करने देता है।*

Flexa चेकआउट गेटवे नहीं है, इसलिए यहाँ दिए गए दूसरे विकल्पों का विकल्प नहीं है। ग्राहक Flexa-सक्षम वॉलेट, जैसे Zodl, खोलता है, एक बार इस्तेमाल होने वाला कोड दिखाता है और दुकान उसे स्कैन करती है। कोई ZEC इनवॉइस या ई-कॉमर्स प्लगइन नहीं है।

ग्राहक भुगतान करने के क्षण तक अपने कॉइन अपने पास रखता है। मर्चेंट के रूप में आपको कभी ZEC नहीं मिलता। Flexa आपकी पसंद की मुद्रा में भुगतान का निपटान करता है, इसलिए क्रिप्टो वाला हिस्सा वही संभालता है।

Flexa की अपनी घोषणा में Zcash इंटीग्रेशन को शील्डेड ZEC से भुगतान करने का तरीका बताया गया है। Flexa को किस तरह के एड्रेस पर भुगतान मिलता है, यह कहीं प्रकाशित नहीं है।

प्रति भुगतान शुल्क 1% है; इसमें मुद्रा रूपांतरण और कस्टडी बिना किसी अतिरिक्त शुल्क के शामिल हैं।

यह संयुक्त राज्य अमेरिका में काम करता है और July 2026 से 37 SEPA देशों और क्षेत्रों में भी उपलब्ध है। यूरोप में ख़ास तौर पर ZEC खर्च किया जा सकता है या नहीं, यह नहीं बताया गया है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments एक क्रिप्टो भुगतान गेटवे है, जो मर्चेंट को आसानी से Zcash payments और दान स्वीकार करने देता है।*

शील्डेड भुगतान का समर्थन नहीं है। इनके दस्तावेज़ों में Zcash के लिए ट्रांसपेरेंट एड्रेस सेट करने को कहा गया है, और ZEC ही एकमात्र कॉइन है जिसका वहाँ ख़ास तौर पर ज़िक्र है। आपको मिलने वाला हर भुगतान ब्लॉकचेन पर सार्वजनिक होता है।

डिफ़ॉल्ट रूप से नॉन-कस्टोडियल। इनके FAQ के अनुसार, ये फ़ंड स्टोर नहीं करते और कभी निजी की अपने पास नहीं रखते। कस्टडी बैलेंस का विकल्प मौजूद है, इसलिए अगर आपको पक्का करना हो तो अपने अकाउंट की सेटिंग जाँचें।

सीधे भुगतान पर शुल्क 0.5% है, या बहु-मुद्रा, निश्चित दर या “शुल्क उपयोगकर्ता द्वारा चुकाया गया” भुगतान पर 1%; इसके ऊपर नेटवर्क शुल्क भी लगते हैं।

कानून द्वारा निषिद्ध जगहों को छोड़कर यह दुनिया भर में उपलब्ध है। क्रिप्टो स्वीकार करना शुरू करने के लिए KYC की ज़रूरत नहीं, केवल फ़िएट निकालने के लिए है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio एक क्रिप्टोकरेंसी भुगतान गेटवे है, जिसने Zcash समर्थन सूचीबद्ध किया है। भुगतान प्रोसेसिंग फ़िलहाल निलंबित है; ऊपर तारीख़ सहित सूचना देखें।*

> **भुगतान निलंबित — 12 November 2026 को जाँचा गया।** Plisio के [होमपेज](https://plisio.net/) पर लिखा है कि सेवा बहाल करने का काम जारी रहने के दौरान आने वाले और जाने वाले भुगतान अस्थायी रूप से निलंबित हैं। फ़ंड भेजने से पहले सेवा प्रदाता से पुष्टि करें। इसका Zcash-विशिष्ट पेज फ़िलहाल 404 लौटाता है; इससे यह साबित नहीं होता कि ZEC को सूची से हटा दिया गया है। नीचे दिए गए शुल्क, कस्टडी और एड्रेस समर्थन की जानकारी आख़िरी बार 29 July 2026 को देखी गई थी और दोबारा सत्यापित नहीं की गई है।

इसे कस्टोडियल मानें। Plisio की मार्केटिंग इसे नॉन-कस्टोडियल कहती है, लेकिन इसके अपने सहायता पेज प्लेटफ़ॉर्म पर रखे गए बैलेंस, कोल्ड स्टोरेज और निकासी प्रक्रिया का वर्णन करते हैं। नॉन-कस्टोडियल होने के दावे की पुष्टि नहीं हो सकी।

Plisio यह कभी नहीं बताता कि यह किस तरह के Zcash एड्रेस इस्तेमाल करता है, इसलिए पुष्टि मिलने तक इसे ट्रांसपेरेंट मानें।

वॉलेट मुफ़्त है, गेटवे और API का शुल्क 0.5% है और White Label का 1.5%। White Label उनकी होस्टेड सेवा को नए ब्रांड के तहत देना है, खुद होस्ट करना नहीं।

भुगतान पाने के लिए KYC की ज़रूरत नहीं है और प्रतिबंधित देशों की कोई सूची प्रकाशित नहीं है।

**आख़िरी बार सत्यापित:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay एक क्रिप्टोकरेंसी भुगतान प्लेटफ़ॉर्म है, जो Zcash payments का समर्थन करता है।*

Binance शील्डेड एड्रेस से भेजे गए ZEC को अस्वीकार करता है। इसी अस्वीकृति की वजह से TEX एड्रेस बनाए गए थे।

यह पूरी तरह कस्टोडियल है। भुगतान Binance Pay वॉलेट के बीच ऑफ़-चेन होते हैं और आपको सत्यापित Binance अकाउंट चाहिए।

वॉलेट से वॉलेट ट्रांसफ़र मुफ़्त हैं, मर्चेंट को भुगतान भेजने पर 0.8% शुल्क लगता है, जिसकी अधिकतम सीमा 5 USD है, और Mini Program मर्चेंट 1% शुल्क देते हैं।

इस पर निर्भर होने से पहले अपने क्षेत्र में उपलब्धता जाँचें। Binance Pay कुछ देशों और उद्योगों में उपलब्ध नहीं है, ZEC को 2023 से France, Spain, Italy और Poland के उपयोगकर्ताओं के लिए सूची से हटा दिया गया है, और MiCA के तहत EEA में सेवा बाधित हुई है।

**आख़िरी बार सत्यापित:** 2026-07-29

## अब ZEC स्वीकार नहीं करता

ये दोनों पहले यहाँ सूचीबद्ध थे। 29 July 2026 को हर सेवा प्रदाता की अपनी मौजूदा मुद्रा सूची जाँची गई और Zcash अब दोनों में से किसी में भी नहीं है।

**CoinPayments** अपनी v2 कॉइन सूची, पुरानी सूची या लाइव मुद्राओं की API में ZEC को सूचीबद्ध नहीं करता, और इसका Zcash लेख अब होमपेज पर रीडायरेक्ट होता है।

**CoinGate** अपने समर्थित मुद्राओं वाले पेज या सार्वजनिक API में ZEC को सूचीबद्ध नहीं करता। इसे सूची से हटाने की कोई घोषणा नहीं की गई थी, इसलिए वजह और तारीख़ अज्ञात हैं।

अगर इनमें से कोई भी Zcash को फिर से स्वीकार करने लगे, तो नई सत्यापित तारीख़ के साथ उसे दोबारा जोड़ें।

## इस पेज को सटीक बनाए रखना

गोपनीयता कॉइन का समर्थन बदलता रहता है, इसलिए इस पेज की सटीकता इसकी आख़िरी जाँच पर निर्भर करती है। समीक्षा करते समय:

1. सेवा प्रदाता की अपनी मुद्रा सूची या API जाँचें। ऊपर हटाए गए दोनों प्रोसेसर के लिए तीसरे पक्ष की सूचियाँ पुरानी थीं।
2. जाँचें कि कौन-से Zcash एड्रेस प्रकार समर्थित हैं। “Zcash का समर्थन” कहने का आम तौर पर मतलब केवल ट्रांसपेरेंट एड्रेस होता है।
3. तालिका और उस सेवा प्रदाता के सेक्शन में सत्यापन की तारीख़ अपडेट करें।
