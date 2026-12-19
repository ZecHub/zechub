[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada प्रोटोकॉल [Protocol]

Namada एक प्रूफ-ऑफ-स्टेक [proof-of-stake] लेयर 1 [Layer 1] ब्लॉकचेन [blockchain] है, जिसे इंटरचेन [interchain] और एसेट-निरपेक्ष गोपनीयता [privacy] के लिए बनाया गया है। Namada तक पहुँचने वाली कोई भी एसेट, चाहे वह फंजिबल [fungible] हो या नहीं, एक साझा शील्डेड [shielded] पूल [pool] के ज़रिए भेजी जा सकती है। यह पूल Zcash के Sapling डिज़ाइन के उन्नत संस्करण का उपयोग करता है।

> **स्थिति।** Namada का मेननेट [mainnet] दिसंबर 2024 में लॉन्च हुआ। नीचे वर्णित Zcash के साथ एलायंस [alliance] की शुरुआत 2023 के एक प्रस्ताव के रूप में हुई थी। ZEC–NAM शील्डेड एयरड्रॉप [airdrop] की विशिष्टताएँ 2025 और 2026 में Zcash कम्युनिटी फ़ोरम की चर्चाओं में तय की जा रही थीं, और Zcash–Namada ब्रिज [bridge] के लाइव होने की पुष्टि नहीं हुई है। इनमें से किसी पर निर्भर रहने से पहले [फ़ोरम](https://forum.zcashcommunity.com) और [namada.net](https://namada.net/blog) देखें।

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## इसकी गोपनीयता कैसे काम करती है

Namada **मल्टी-एसेट शील्डेड पूल (MASP)** का उपयोग करता है। यह Zcash Sapling सर्किट [circuit] का उन्नत संस्करण है। ETH-ब्रिज्ड NFT, ATOM और NAM सहित सभी समर्थित एसेट एक ही शील्डेड सेट [set] साझा करते हैं, इसलिए शील्डेड ट्रांसफ़र [transfer] एक जैसा दिखता है, चाहे उसमें कुछ भी भेजा जा रहा हो।

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **एक साझा सेट।** गोपनीयता एसेट के बीच विभाजित नहीं होती। कम वॉल्यूम वाले टोकन [token] को भी उतनी ही सुरक्षा मिलती है जितनी अधिक गतिविधि वाले टोकन को, और अधिक उपयोगकर्ताओं से सभी के लिए सेट बेहतर होता है।
- **सभी टोकन के लिए zk-SNARKs।** Namada नेटिव और नॉन-नेटिव, फंजिबल और नॉन-फंजिबल टोकन का निजी तौर पर लेनदेन करता है। इसमें zk-SNARKs का उपयोग होता है, ठीक वैसे ही जैसे Zcash ZEC के लिए करता है।
- **शील्डेड सेट के रिवॉर्ड।** अपडेट किए गए MASP सर्किट में एक कन्वर्ट सर्किट [Convert Circuit] शामिल है, जो शील्डेड एसेट रखने वालों को रिवॉर्ड देता है। Namada शील्डेड सेट को एक गैर-अनन्य, प्रतिस्पर्धा-रहित सार्वजनिक संसाधन मानता है और रिवॉर्ड के ज़रिए गोपनीयता के लिए भुगतान करता है।

Namada के [प्रोटोकॉल के परिचय](https://namada.net/blog/what-is-namada) में और पढ़ें।

## अन्य चेन से कनेक्ट करना

- **IBC।** Namada किसी भी ऐसी तेज़-फ़ाइनलिटी चेन से कनेक्ट होता है जो इंटर-ब्लॉकचेन कम्युनिकेशन प्रोटोकॉल का समर्थन करती है।
- **Ethereum ब्रिज।** एक ट्रस्टलेस दो-तरफ़ा ब्रिज किसी अलग सिस्टम के बजाय प्रोटोकॉल का ही हिस्सा है। Namada वैलिडेटर इसे मुख्य सॉफ़्टवेयर के साथ चलाते हैं और Namada में होने वाले ट्रांसफ़र के लिए रिलेयर के रूप में काम करते हैं। Ethereum तक होने वाले ट्रांसफ़र में बाहरी रिलेयर का उपयोग होता है, जिनकी ब्रिज को वैलिडेट या सुरक्षित करने की कोई ज़िम्मेदारी नहीं होती।
- **सुरक्षा।** ब्रिज हर कनेक्शन पर फ़्लो कंट्रोल लागू करता है, और Ethereum से होने वाले दोषपूर्ण ट्रांसफ़र को ऐसा अपराध माना जाता है जिसके कारण स्लैशिंग हो सकती है।

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## गति और शुल्क [fee]

Namada तेज़ प्रूफ़ जनरेशन को आधुनिक बाइज़ेंटाइन फ़ॉल्ट टॉलरेंट (BFT) कंसेंसस [consensus] के साथ जोड़ता है। कम लागत वाले प्रूफ़ से शील्डेड ट्रांसफ़र की पुष्टि तेज़ी से होती है, और BFT कंसेंसस फ़ाइनलिटी देता है: एक बार लेनदेन [transaction] की पुष्टि हो जाने पर उसे पलटा नहीं जा सकता। इससे दोहरा खर्च करने या रोलबैक का जोखिम नहीं रहता। परियोजना के अनुसार, इससे शुल्क कम और पुष्टि तेज़ होती है।

## Namada और Zcash

रणनीतिक एलायंस के लिए अपने [RFC](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash) में, Namada टीम ने दोनों एसेट, चेन और कम्युनिटी के बीच तीन प्रस्ताव रखे:

1. **ग्रांट पूल**—ऐसी परियोजनाओं को फ़ंड देने के लिए जिनसे Zcash और Namada दोनों को लाभ हो।
2. **NAM का एयरड्रॉप**—ZEC होल्डर के लिए।
3. **ट्रस्ट को न्यूनतम करने वाला ब्रिज**—Zcash और Namada के बीच। इसके बाद ZEC होल्डर (Zolders) ZEC का उपयोग Namada पर कर सकते थे और इसके ज़रिए व्यापक Cosmos तथा Ethereum इकोसिस्टम तक पहुँच सकते थे।

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

चर्चा [Zcash कम्युनिटी फ़ोरम](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372) पर जारी है।

## लिंक

- [Namada वेबसाइट](https://namada.net/)
- [Namada ब्लॉग](https://namada.net/blog)
- [Namada दस्तावेज़](https://docs.namada.net/)
- [आधिकारिक वीडियो: Namada–Zcash रणनीतिक एलायंस](https://www.youtube.com/watch?v=Wg_WtPdBig0)
