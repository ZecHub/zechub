# MetaMask Zcash Snap इंटीग्रेशन गाइड

अपने भीतर से निजी (private), शील्डेड (shielded) ZEC का उपयोग करें MetaMask। Zcash Snap, जिसे ChainSafe ने बनाया है, Hacken द्वारा ऑडिट किया गया है और आधिकारिक MetaMask स्नैप्स निर्देशिका में सूचीबद्ध है, आपके मौजूदा वॉलेट (wallet) में Zcash खाते जोड़ता है। आपको अलग से किसी Zcash सॉफ़्टवेयर (software) की ज़रूरत नहीं है।

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## शुरू करने से पहले

- **डेस्कटॉप पर MetaMask।** Chrome, Edge या Firefox के लिए एक्सटेंशन का [latest version](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) होना चाहिए, ताकि Snaps समर्थित हों।
- **बैकअप किया हुआ रिकवरी फ्रेज़।** Snap आपके MetaMask अकाउंट से आपकी Zcash कीज़ बनाता है।
- **स्थिर कनेक्शन।** वॉलेट को Zcash नेटवर्क के साथ सिंक होना चाहिए।
- **फ़ंड।** ZEC के लिए स्वैप करने को ETH, या एक्सचेंज से निकाले गए ZEC।

> **अपने रिकवरी फ्रेज़ को सुरक्षित रखें।** इससे आपका ETH और आपका ZEC, दोनों नियंत्रित होते हैं।

## 1. Zcash Snap इंस्टॉल करें

1. [MetaMask Snaps डायरेक्टरी](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/) खोलें।
2. ChainSafe द्वारा प्रकाशित **Zcash शील्डेड वॉलेट** (जिसे **WebZjs Zcash Snap** के नाम से भी सूचीबद्ध किया गया है) ढूँढ़ें।
3. **MetaMask में जोड़ें** पर क्लिक करें।
4. अनुमतियों की समीक्षा करें और उन्हें मंज़ूरी दें: **Zcash अकाउंट प्रबंधित करें** और **अपने डिवाइस पर डेटा स्टोर करें**।

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. नेटवर्क जोड़ें (वैकल्पिक)

नेटवर्क जोड़ना वैकल्पिक है। इससे MetaMask नेटवर्क की जानकारी और एक्सप्लोरर लिंक मिलते हैं। MetaMask में **नेटवर्क जोड़ें** चुनें और नीचे दिए गए मान दर्ज करें।

**BNB Smart Chain**

| फ़ील्ड | मान |
| --- | --- |
| नाम | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| चेन ID | 56 |
| सिंबल | BNB |
| ब्लॉक एक्सप्लोरर | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash मेननेट**

| फ़ील्ड | मान |
| --- | --- |
| नाम | Zcash मेननेट |
| RPC URL | `https://zjs.zec.rocks` |
| सिंबल | ZEC |

`https://zjs.zec.rocks`, WebZjs-कम्पैटिबल (gRPC-web) lightwalletd सर्वर है, जिसे zec.rocks (@emersonian) चलाता है। टेस्टनेट के लिए `https://zjs.zec.rocks/testnet` का उपयोग करें। यदि आप WebZjs वेब वॉलेट को खुद होस्ट करते हैं, तो इस मान को `LIGHTWALLETD_PROXY` के रूप में सेट करें।

## 3. WebZjs वॉलेट से कनेक्ट करें

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev) पर जाएँ।
2. **MetaMask Snap से कनेक्ट करें** पर क्लिक करें।

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMask में कनेक्शन को मंज़ूरी दें।
4. अपने अकाउंट की जानकारी देखें, जिसमें आपका यूनिफाइड एड्रेस [Unified Address] और आपका ट्रांसपेरेंट [transparent] एड्रेस [address] दिखता है।
5. वॉलेट का उपयोग करने से पहले सिंक्रनाइज़ेशन पूरा होने की प्रतीक्षा करें।

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. अपने वॉलेट में फ़ंड डालें

- **ETH को ZEC के लिए स्वैप करें।** LeoDex जैसी सेवा का उपयोग करें और ZEC को अपने शील्डेड एड्रेस पर भेजें।
- **एक्सचेंज से निकालें।** खरीदे गए ZEC को अपने WebZjs शील्डेड एड्रेस पर भेजें।

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **शील्डेड बने रहें।** पूरी गोपनीयता [privacy] के लिए अपने शील्डेड एड्रेस का उपयोग करें।

## 5. ZEC भेजें और प्राप्त करें

1. WebZjs में **बैलेंस ट्रांसफ़र करें** खोलें।
2. **शील्डेड प्राप्तकर्ता एड्रेस** और **राशि** दर्ज करें।

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMask में हस्ताक्षर करके लेनदेन की पुष्टि करें।

लेनदेन की पुष्टि होने के बाद प्राप्त फ़ंड WebZjs में दिखाई देंगे।

## 6. पुष्टि करें और समस्या का निवारण करें

MetaMask में ZEC सीधे सूचीबद्ध नहीं होते, इसलिए अपना अपडेट किया हुआ बैलेंस देखने के लिए **WebZjs** देखें। अगर कुछ गलत हो जाए:

- पुष्टि करें कि आपने आधिकारिक ChainSafe Snap इंस्टॉल किया है।
- जाँचें कि आपकी नेटवर्क सेटिंग सही हैं।
- जाँचें कि एड्रेस का फ़ॉर्मैट सही है।
- ज़रूरत पड़ने पर **Snap से कनेक्ट करें** का उपयोग करके फिर से कनेक्ट करें।

> **सुरक्षा सुझाव।** केवल ऑडिट किया हुआ ChainSafe Snap इंस्टॉल करें और मंज़ूरी देने से पहले उसकी अनुमतियों की समीक्षा करें।

## 7. अपने एड्रेस के घटक देखें

1. **प्राप्त करें** सेक्शन खोलें। आपका यूनिफाइड एड्रेस डिफ़ॉल्ट रूप से दिखाया जाता है।
2. इसे कॉपी करें और [ZecBlock](https://zecblock.com) के सर्च बार में पेस्ट करें।
3. एक्सप्लोरर यूनिफाइड एड्रेस के हर घटक की सूची दिखाता है: **Orchard**, **Sapling** और **ट्रांसपेरेंट** एड्रेस।

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## जानने योग्य बातें

- शील्डेड प्रूफ [proof] तैयार होने में थोड़ा समय लग सकता है। WebAssembly यह गणना आपके ब्राउज़र में करता है।
- रिकवरी आसान है: MetaMask और Snap इंस्टॉल करें, फिर अपना मौजूदा सीड फ्रेज़ [seed phrase] इंपोर्ट करें।
- Snap में डिफ़ॉल्ट रूप से शील्डेड ZEC का उपयोग होता है। इसका मुख्य फ़ोकस ट्रांसपेरेंट एड्रेस नहीं हैं।
- लेनदेन की पुष्टि करने के लिए [zecblock.com](https://zecblock.com) का उपयोग करें।
