<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# फुल नोड (Full Nodes)

## संक्षेप में (TL;DR)

- फुल नोड (full node), Zcash ब्लॉकचेन (blockchain) की पूरी कॉपी रखता है और हर नए ब्लॉक (block) और लेनदेन (transaction) को कंसेंसस (consensus) नियमों के आधार पर जाँचता है।
- आज इंस्टॉल करने के लिए Zebra (`zebrad`) सही नोड है। Zakura दूसरा इम्प्लीमेंटेशन है, जिसे Zebra से फ़ोर्क किया गया है।
- zcashd अब रिटायर हो चुका है। इसका End-of-Support हॉल्ट 18 जुलाई 2026 को ब्लॉक ऊँचाई 3417100 पर लागू हुआ, और वे नोड अब शुरू नहीं होते।
- नोड और वॉलेट (wallet) अब अलग-अलग प्रोग्राम हैं। [Zallet](https://github.com/zcash/zallet) किसी नोड से जुड़कर चलता है और कुंजियाँ रखता है।
- अपना नोड चलाने पर आप स्वयं सत्यापन कर सकते हैं और आपको किसी और के सर्वर पर भरोसा करने की ज़रूरत नहीं रहती।

## मुख्य व्याख्या

फुल नोड एक सॉफ़्टवेयर है जो किसी क्रिप्टोकरेंसी के ब्लॉकचेन की पूरी कॉपी चलाता है, जिससे आपको प्रोटोकॉल की सुविधाओं तक पहुँच मिलती है।

इसमें जेनेसिस से अब तक हुए हर लेनदेन का पूरा रिकॉर्ड होता है, इसलिए यह ब्लॉकचेन में जोड़े जाने वाले नए लेनदेन और ब्लॉक की वैधता की जाँच कर सकता है।

## नोड इम्प्लीमेंटेशन

### Zebra

Zebra, Zcash प्रोटोकॉल का एक स्वतंत्र और प्रोडक्शन के लिए तैयार फुल नोड इम्प्लीमेंटेशन है, जिसे Zcash Foundation ने बनाया है और Rust में लिखा गया है। चूँकि zcashd रिटायर हो चुका है, इसलिए नए डिप्लॉयमेंट के लिए Zebra (`zebrad`) अनुशंसित फुल नोड है।

Zebra ब्लॉक और लेनदेन को सत्यापित करता है, पीयर-टू-पीयर नेटवर्क में भाग लेता है, और एप्लिकेशन के लिए एक RPC इंटरफ़ेस उपलब्ध कराता है। वॉलेट अब एक अलग घटक है: [Zallet](https://github.com/zcash/zallet) एक Zebra नोड से जुड़कर चलता है और कुंजियाँ व बैलेंस संभालता है। यह zcashd की जगह लेता है, जिसमें नोड और वॉलेट एक ही प्रोसेस में होते थे।

शील्डेड (shielded) लाइट वॉलेट को सेवा देने के लिए नोड एक इंडेक्सर के साथ चलता है, या तो पहले से स्थापित [lightwalletd](https://github.com/zcash/lightwalletd) या नया [Zaino](https://zechub.wiki/zcash-tech/zaino)।

सेटअप निर्देशों के लिए Zebra बुक ज़रूर पढ़ें, और सहायता के लिए R&D Discord सर्वर से जुड़ें।

[GitHub](https://github.com/ZcashFoundation/zebra/)

[Zebra बुक](https://zebra.zfnd.org)

इंस्टॉल करने के चरण, कॉन्फ़िगरेशन और हार्डवेयर आवश्यकताओं के लिए [Zebra फुल नोड](/zcash-tech/zebra-full-node) देखें।

### Zakura

Zakura दूसरा कंसेंसस-संगत फुल नोड है, जिसे Zebra से फ़ोर्क किया गया है और Valar Group ने Project Tachyon के साथ मिलकर विकसित किया है। यह उन्हीं प्रोटोकॉल नियमों का पालन करता है और इसमें तेज़ सिंक्रोनाइज़ेशन, ब्लॉक प्रूनिंग और एक zcashd RPC संगतता परत जोड़ी गई है। [Zakura नोड](/zcash-tech/zakura-node) देखें।

### zcashd (रिटायर)

> **नोट:** zcashd रिटायर हो चुका है। Electric Coin Company ने [इसे बंद करने की घोषणा की](https://z.cash/support/zcashd-deprecation/), और स्वचालित End-of-Support हॉल्ट 18 जुलाई 2026 को ब्लॉक ऊँचाई 3417100 पर लागू हुआ। बिना बदलाव वाला हर zcashd 6.20.0 नोड उस ऊँचाई पर बंद हो गया और दोबारा शुरू नहीं होता, और यह सॉफ़्टवेयर NU6.3 को सपोर्ट नहीं करता। Zebra का उपयोग करें। यदि आपके पास zcashd `wallet.dat` है, तो [माइग्रेशन गाइड: zcashd से zebrad/Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet) का पालन करें।

zcashd, Zcash के लिए मूल फुल नोड इम्प्लीमेंटेशन था, जिसे Electric Coin Company ने विकसित किया और बनाए रखा। नीचे दिए गए बिल्ड निर्देश संदर्भ के लिए और zcashd से माइग्रेट करने वाले ऑपरेटरों के लिए रखे गए हैं।

zcashd अपने RPC इंटरफ़ेस के माध्यम से कई API उपलब्ध कराता है। ये API ऐसे फ़ंक्शन प्रदान करते हैं जिनसे बाहरी एप्लिकेशन नोड के साथ इंटरैक्ट कर सकते हैं।

[lightwalletd](https://github.com/zcash/lightwalletd) एक ऐसे एप्लिकेशन का उदाहरण है जो फुल नोड का उपयोग करता है, ताकि डेवलपर (developer) zcashd के साथ सीधे इंटरैक्ट किए बिना मोबाइल-अनुकूल शील्डेड लाइट वॉलेट बना और बनाए रख सकें।

[समर्थित RPC कमांड की पूरी सूची](https://zcash.github.io/rpc/)

[zcashd बुक](https://zcash.github.io/zcash/)

#### नोड की शुरुआत (Linux)

- डिपेंडेंसी इंस्टॉल करें

      sudo apt update

      sudo apt-get install \
      build-essential pkg-config libc6-dev m4 g++-multilib \
      autoconf libtool ncurses-dev unzip git python3 python3-zmq \
      zlib1g-dev curl bsdmainutils automake libtinfo5

- नवीनतम रिलीज़ क्लोन करें, चेकआउट, सेटअप और बिल्ड करें:

      git clone https://github.com/zcash/zcash.git

      cd zcash/

      git checkout v5.4.1
      ./zcutil/fetch-params.sh
      ./zcutil/clean.sh
      ./zcutil/build.sh -j$(nproc)

- ब्लॉकचेन सिंक करें (इसमें कई घंटे लग सकते हैं)

    नोड शुरू करने के लिए यह चलाएँ:

      ./src/zcashd

- प्राइवेट कुंजियाँ ~/.zcash/wallet.dat में संग्रहीत होती हैं

[Raspberry Pi पर zcashd के लिए गाइड](https://zechub.notion.site/Raspberry-Pi-4-a-zcashd-full-node-guide-6db67f686e8d4b0db6047e169eed51d1)

## व्यावहारिक प्रभाव

### नेटवर्क

फुल नोड चलाकर आप zcash नेटवर्क के डिसेंट्रलाइज़ेशन का समर्थन करते हैं और इस तरह उसे मज़बूत बनाने में मदद करते हैं।

इससे विरोधी नियंत्रण को रोकने और नेटवर्क को कुछ प्रकार की बाधाओं के प्रति लचीला बनाए रखने में मदद मिलती है।

DNS सीडर एक बिल्ट-इन सर्वर के माध्यम से अन्य भरोसेमंद नोड की सूची उपलब्ध कराते हैं। इससे लेनदेन पूरे नेटवर्क में फैल पाते हैं। Zcash Foundation के सीडर [Zeeder](https://github.com/ZcashFoundation/zeeder) चलाते हैं, जो Rust में लिखा गया DNS सीडर है और इसने इसके CoreDNS-आधारित dnsseeder की जगह ली। इसकी इमेज `zfnd/zeeder` के रूप में प्रकाशित की जाती हैं; पुराने `zfnd/dnsseeder` नाम को धीरे-धीरे हटाया जा रहा है।

### नेटवर्क आँकड़े

ये कुछ उदाहरण प्लेटफ़ॉर्म हैं जो Zcash नेटवर्क डेटा तक पहुँच देते हैं:

[Zcash ब्लॉक एक्सप्लोरर](https://mainnet.zcashexplorer.app)

[Coin Metrics नेटवर्क डेटा](https://docs.coinmetrics.io/network-data/network-data-overview) — मेट्रिक दस्तावेज़ और मौजूदा एसेट कवरेज के लिंक।

आप टेस्ट चलाकर, नए सुधार प्रस्तावित करके और मेट्रिक प्रदान करके भी नेटवर्क के विकास में योगदान दे सकते हैं।

### माइनिंग (Mining)

माइनर (miner) को getblocktemplate और getmininginfo जैसे माइनिंग से जुड़े सभी RPC तक पहुँचने के लिए फुल नोड की ज़रूरत होती है।

zcashd शील्डेड coinbase में माइनिंग भी संभव बनाता है। माइनर और माइनिंग पूल (pool) के पास डिफ़ॉल्ट रूप से सीधे z-एड्रेस (address) में शील्डेड ZEC जमा करने के लिए माइनिंग करने का विकल्प होता है।

[माइनिंग गाइड](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) पढ़ें या [Zcash माइनर](https://forum.zcashcommunity.com/c/mining/13) के लिए कम्युनिटी फ़ोरम पेज से जुड़ें।

### गोपनीयता (Privacy)

फुल नोड चलाने से आप Zcash नेटवर्क पर सभी लेनदेन और ब्लॉक को स्वयं सत्यापित कर सकते हैं।

फुल नोड चलाने से उन गोपनीयता जोखिमों से बचा जा सकता है जो आपकी ओर से लेनदेन सत्यापित करने के लिए थर्ड-पार्टी सेवाओं का उपयोग करने से जुड़े होते हैं।

अपने नोड का उपयोग करके आप [Tor](https://zcash.github.io/zcash/user/tor.html) के माध्यम से भी नेटवर्क से जुड़ सकते हैं।
इसका एक अतिरिक्त लाभ यह है कि अन्य उपयोगकर्ता आपके नोड के .onion एड्रेस से निजी रूप से जुड़ सकते हैं।

## आम गलतियाँ

- ऊपर दिए गए निर्देशों से zcashd बिल्ड करना और एक काम करने वाले नोड की उम्मीद करना। वे बाइनरी डिप्रिकेशन ऊँचाई पर रुक जाती हैं।
- नोड चलाना और यह मान लेना कि आपका मोबाइल वॉलेट अब उसका उपयोग करता है। लाइट वॉलेट तब तक उसी सर्वर से जुड़ा रहता है जो उसमें कॉन्फ़िगर किया गया है, जब तक आप उसे अपने सर्वर की ओर नहीं मोड़ते। [लाइटवॉलेट नोड](/zcash-tech/lightwallet-nodes) देखें।
- केवल `zebrad` चलाना और यह उम्मीद करना कि लाइट वॉलेट जुड़ जाएँगे। नोड के साथ एक इंडेक्सर की ज़रूरत होती है, या तो lightwalletd या [Zaino](/zcash-tech/zaino)।
- नोड पर वॉलेट RPC खोजना। कुंजियाँ और बैलेंस Zallet में चले गए हैं।

## संबंधित पेज

- [Zebra फुल नोड](/zcash-tech/zebra-full-node) - अनुशंसित नोड को इंस्टॉल, कॉन्फ़िगर और चलाएँ
- [Zakura नोड](/zcash-tech/zakura-node) - दूसरा नोड इम्प्लीमेंटेशन, जिसे Zebra से फ़ोर्क किया गया है
- [लाइटवॉलेट नोड](/zcash-tech/lightwallet-nodes) - वे सर्वर जिनसे लाइट वॉलेट क्वेरी करते हैं
- [Zaino](/zcash-tech/zaino) - Rust इंडेक्सर जो लाइट वॉलेट को सेवा देता है
- [Zinder](/zcash-tech/zinder) - Zcash Foundation का Zebra और Zakura के लिए अल्फ़ा इंडेक्सर
- [NixOS पर Zcash सेवाओं का संचालन](/guides/zcash-nixos) - zcash.nix के साथ सैंडबॉक्स्ड NixOS सेवाओं के रूप में Zebra, Zakura और इंडेक्सर
- [Zcash वॉलेट सिंकिंग](/zcash-tech/zcash-wallet-syncing) - सिंकिंग इस तरह क्यों काम करती है

## आगे की जानकारी

[सहायता दस्तावेज़](https://zcash.readthedocs.io/en/latest/) पढ़ें

हमारे [Discord सर्वर](https://discord.gg/zcash) से जुड़ें या [X](https://X.com/ZecHub) पर हमसे संपर्क करें
