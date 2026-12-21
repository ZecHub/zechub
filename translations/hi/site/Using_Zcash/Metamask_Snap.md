# MetaMask Zcash Snap इंटीग्रेशन गाइड

MetaMask के भीतर से निजी, शील्डेड ZEC का उपयोग करें। ChainSafe द्वारा बनाया गया और Hacken द्वारा ऑडिट किया गया Zcash Snap, जो आधिकारिक MetaMask Snaps Directory में सूचीबद्ध है, आपके मौजूदा वॉलेट में Zcash खाते जोड़ता है। आपको किसी अलग Zcash सॉफ़्टवेयर की आवश्यकता नहीं है।

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="MetaMask पर ZEC का उपयोग कैसे करें"></iframe>
</div>

## शुरू करने से पहले

- **डेस्कटॉप पर MetaMask।** Chrome, Edge या Firefox के लिए एक्सटेंशन का [नवीनतम संस्करण](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) इस्तेमाल करें, ताकि Snaps समर्थित हों।
- **बैकअप किया हुआ रिकवरी फ्रेज़।** Snap आपके MetaMask खाते से आपकी Zcash कुंजियाँ प्राप्त करता है।
- **स्थिर कनेक्शन।** वॉलेट को Zcash नेटवर्क के साथ सिंक होना होगा।
- **फंड।** ZEC के लिए स्वैप करने हेतु ETH, या एक्सचेंज से निकाला गया ZEC।

> **अपने रिकवरी फ्रेज़ को सुरक्षित रखें।** इससे आपका ETH और आपका ZEC, दोनों नियंत्रित होते हैं।

## 1. Zcash Snap इंस्टॉल करें

1. [MetaMask Snaps Directory](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/) खोलें।
2. ChainSafe द्वारा प्रकाशित **Zcash Shielded Wallet** (जिसे **WebZjs Zcash Snap** के नाम से भी सूचीबद्ध किया गया है) खोजें।
3. **MetaMask में जोड़ें** पर क्लिक करें।
4. अनुमतियों की समीक्षा करें और उन्हें मंज़ूरी दें: **Zcash खाते प्रबंधित करें** और **अपने डिवाइस पर डेटा संग्रहीत करें**।

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. नेटवर्क जोड़ें (वैकल्पिक)

नेटवर्क जोड़ना वैकल्पिक है। इससे MetaMask नेटवर्क की जानकारी और एक्सप्लोरर लिंक मिलते हैं। MetaMask में **नेटवर्क जोड़ें** चुनें और नीचे दिए गए मान दर्ज करें।

**BNB Smart Chain**

| Field | Value |
| --- | --- |
| Name | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| Chain ID | 56 |
| Symbol | BNB |
| Block explorer | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash मेननेट**

| Field | Value |
| --- | --- |
| Name | Zcash मेननेट |
| RPC URL | `https://zjs.zec.rocks` |
| Symbol | ZEC |

`https://zjs.zec.rocks`, zec.rocks (@emersonian) द्वारा चलाया जाने वाला WebZjs-संगत (gRPC-web) lightwalletd सर्वर है। टेस्टनेट के लिए `https://zjs.zec.rocks/testnet` का उपयोग करें। अगर आप WebZjs वेब वॉलेट को खुद होस्ट करते हैं, तो इस मान को `LIGHTWALLETD_PROXY` के रूप में सेट करें।

## 3. WebZjs वॉलेट से कनेक्ट करें

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev) पर जाएँ।
2. **MetaMask Snap से कनेक्ट करें** पर क्लिक करें।

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMask में कनेक्शन को मंज़ूरी दें।
4. अपने खाते के सारांश की समीक्षा करें, जिसमें आपका Unified Address और आपका ट्रांसपेरेंट एड्रेस दिखता है।
5. वॉलेट का उपयोग करने से पहले सिंक्रनाइज़ेशन पूरा होने तक प्रतीक्षा करें।

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. अपने वॉलेट में फंड डालें

- **ETH को ZEC के लिए स्वैप करें।** LeoDex जैसी सेवा का उपयोग करें और ZEC को अपने शील्डेड एड्रेस पर भेजें।
- **एक्सचेंज से निकासी करें।** खरीदा हुआ ZEC अपने WebZjs शील्डेड एड्रेस पर भेजें।

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **शील्डेड रहें।** पूरी गोपनीयता के लिए अपने शील्डेड एड्रेस का उपयोग करें।

## 5. ZEC भेजें और प्राप्त करें

1. WebZjs में **बैलेंस ट्रांसफ़र** खोलें।
2. **शील्डेड प्राप्तकर्ता एड्रेस** और **राशि** दर्ज करें।

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMask में हस्ताक्षर करके लेनदेन की पुष्टि करें।

लेनदेन की पुष्टि होने के बाद प्राप्त फंड WebZjs में दिखाई देंगे।

## 6. जाँच करें और समस्या निवारण करें

MetaMask, ZEC को सीधे सूचीबद्ध नहीं करता, इसलिए अपना अपडेट किया हुआ बैलेंस देखने के लिए **WebZjs** जाँचें। अगर कोई समस्या आती है:

- पुष्टि करें कि आपने आधिकारिक ChainSafe Snap इंस्टॉल किया है।
- जाँचें कि आपकी नेटवर्क सेटिंग सही हैं।
- जाँचें कि एड्रेस का फ़ॉर्मेट सही है।
- ज़रूरत पड़ने पर **Snap से कनेक्ट करें** पर क्लिक करके फिर से कनेक्ट करें।

> **सुरक्षा सुझाव।** केवल ऑडिट किया हुआ ChainSafe Snap इंस्टॉल करें और मंज़ूरी देने से पहले उसकी अनुमतियों की समीक्षा करें।

## 7. अपने एड्रेस के घटक जाँचें

1. **प्राप्त करें** सेक्शन खोलें। आपका Unified Address डिफ़ॉल्ट रूप से दिखाया जाता है।
2. इसे कॉपी करें और [ZecBlock](https://zecblock.com) के सर्च बार में पेस्ट करें।
3. एक्सप्लोरर Unified Address के हर घटक को सूचीबद्ध करता है: **Orchard**, **Sapling** और **ट्रांसपेरेंट** एड्रेस।

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## जानने योग्य बातें

- शील्डेड प्रूफ बनने में थोड़ा समय लग सकता है। WebAssembly गणना आपके ब्राउज़र में करता है।
- रिकवरी आसान है: MetaMask और Snap इंस्टॉल करें, फिर अपना मौजूदा सीड फ्रेज़ इम्पोर्ट करें।
- Snap डिफ़ॉल्ट रूप से शील्डेड ZEC का उपयोग करता है। इसका मुख्य ज़ोर ट्रांसपेरेंट एड्रेस पर नहीं है।
- लेनदेन की पुष्टि करने के लिए [zecblock.com](https://zecblock.com) का उपयोग करें।
