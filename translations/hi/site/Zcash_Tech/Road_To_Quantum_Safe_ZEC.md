<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# क्वांटम-सुरक्षित निजी ZEC की राह, सरल शब्दों में

*नए ताले से नए घर तक*

> **20 दिसंबर तक:** NU8 17 दिसंबर, 2026 को मेननेट पर लाइव हुआ (ब्लॉक 3,685,000)। Ironwood जुलाई 2026 से लाइव है। Tachyon अभी भी एक प्रस्ताव है। पोस्ट-क्वांटम समाधान पर काम जारी है।

## संक्षेप में

- क्वांटम कंप्यूटर एक दिन उस क्रिप्टो को तोड़ सकते हैं जो हमारी डिजिटल संपत्तियों की रक्षा कर रही है। Zcash इस पर पहले से विचार कर रहा है।
- **पूरा हुआ:** NU8 ने ट्रांसपेरेंट ZEC के लिए **Bonsai** (क्वांटम-प्रतिरोधी सिग्नेचर योजना) पेश की है। Sapling अब केवल निकासी के लिए है। Ironwood (नया निजी पूल) क्वांटम सुरक्षा टूटने की स्थिति में धनराशि की वसूली संभव बनाता है।
- **आगे:** शील्डेड भुगतानों में पोस्ट-क्वांटम गोपनीयता जोड़ना और एक नया पोस्ट-क्वांटम शील्डेड पूल शुरू करना। ZODL का रोडमैप इन दोनों चरणों को शामिल करता है और [ZIP 219](https://zips.z.cash/zip-0219) नए पूल का संदर्भ देता है।
- **Tachyon** का पूरा उद्देश्य Zcash को अधिक स्केलेबल बनाना और पूरी पोस्ट-क्वांटम गोपनीयता प्रदान करना है।

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## यह किसके लिए है

यह गाइड उन ZEC धारकों के लिए है जिन्होंने Ironwood, Tachyon, Bonsai और पोस्ट-क्वांटम अपडेट के बारे में सुना है, लेकिन उन्हें यह स्पष्ट नहीं है कि ये सभी आपस में कैसे जुड़े हैं।

<br/>

## एक चित्र में समस्या

इसे समझने के लिए सोचिए कि आपके सिक्के एक ऐसे घर में रखी कीमती चीज़ें हैं जिसे बंद कर रखा गया है (एलिप्टिक कर्व क्रिप्टो)। पर्याप्त शक्तिशाली क्वांटम कंप्यूटर उन तालों को तोड़ सकता है, इसलिए हमें अपग्रेड करना होगा।

मुख्य समस्याएँ चोरी, जालसाज़ी और निजी भुगतानों का उजागर होना हैं। इनमें से हर समस्या का अलग समाधान है और इसके लिए कई अपडेट की ज़रूरत है।

<br/>

## आज की स्थिति

### ट्रांसपेरेंट ZEC: Bonsai (लाइव)

NU8 ने एक नए प्रकार का ट्रांसपेरेंट एड्रेस पेश किया। इन एड्रेस पर भेजे गए सिक्कों की सुरक्षा **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), एक हैश-आधारित सिग्नेचर योजना, करती है। Bonsai का उपयोग वैकल्पिक है। पुराने एड्रेस अब भी काम करते हैं; अगर आप अपने सिक्कों को Bonsai एड्रेस पर भेजते हैं और आपका वॉलेट इसका समर्थन करता है, तो आपको अतिरिक्त सुरक्षा मिलती है। अधिक जानकारी के लिए [Zcash Foundation की घोषणा](https://forum.zcashcommunity.com/t/60258) देखें।

### Sapling: केवल निकासी (लाइव)

NU8 के बाद आप Sapling पूल में नए सिक्के नहीं जोड़ सकते, लेकिन मौजूदा Sapling सिक्के खर्च और निकाल सकते हैं ([ZIP 219](https://zips.z.cash/zip-0219))।

### Ironwood: वसूली योग्य पूल (लाइव)

Ironwood, Zcash का चौथा शील्डेड पूल है और क्वांटम सुरक्षा टूटने की स्थिति में एक रिकवरी प्रोटोकॉल ([ZIP 2005](https://zips.z.cash/zip-2005)) के ज़रिए धनराशि की वसूली संभव बनाता है। यह मूलतः एक सुरक्षित बैकअप है।

ZIP 2005 से दो बातें:
- Ironwood अकेले प्रोटोकॉल को क्वांटम-सुरक्षित नहीं बनाता। यह उस दिशा में बस एक कदम है।
- विनिर्देश अभी भी बहुत व्यापक हैं और डिज़ाइन से जुड़े कई फैसले अभी अंतिम नहीं हुए हैं।

इस तरीके से आप Sprout, Sapling या Orchard में अपनी धनराशि वापस नहीं पा सकते। योजना उन्हें Ironwood में ले जाने की है।

<br/>

## आगे क्या होगा

### तीन चरण

ZODL इस बदलाव को नेटवर्क अपग्रेड की एक श्रृंखला के रूप में बताता है ([Zcash का पोस्ट-क्वांटम सुरक्षा की ओर संक्रमण](https://forum.zcashcommunity.com/t/59915)):

1. **सुरक्षा मज़बूत करना।** ट्रांसपेरेंट लेनदेन में पोस्ट-क्वांटम सिग्नेचर जोड़ना, पुराने शील्डेड पूल को रिटायर करना और आगे के अपग्रेड की तैयारी करना। NU8 इसका हिस्सा है ([ZIP 280](https://zips.z.cash/zip-0280))।
2. **गोपनीयता।** नए शील्डेड लेनदेन के लिए पोस्ट-क्वांटम एन्क्रिप्शन।
3. **एक पोस्ट-क्वांटम शील्डेड प्रोटोकॉल।** एक नया शील्डेड पूल शुरू करना, जिसके केंद्र में सुरक्षा और गोपनीयता हो। [ZIP 219](https://zips.z.cash/zip-0219) में Ironwood और फिर Tachyon का ज़िक्र इस दिशा के चरणों के रूप में है।

विवरण और समय-सीमा पर अभी काम होना बाकी है, इसलिए इस चरण में कोई तारीख उपलब्ध नहीं है।

### Tachyon की भूमिका

Tachyon (Sean Bowe की टीम) का पूरा उद्देश्य Zcash को अधिक स्केलेबल बनाना है। यह लेनदेन के आकार को 100 गुना घटाकर और वैलिडेटर को लगातार बढ़ती स्थिति से निपटने की ज़रूरत से बचाकर ऐसा करता है। पूरी पोस्ट-क्वांटम गोपनीयता इसका एक और लाभ है ([Project Tachyon](https://tachyon.z.cash/))। यह वॉलेट के लिए ब्लॉकचेन के साथ सिंक करने का एक नया तरीका भी पेश करता है (ओब्लिवियस सिंक; [Sean Bowe की पोस्ट](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) देखें)। स्केलिंग के बारे में अधिक जानकारी [Project Tachyon पेज](/zcash-tech/project-tachyon) पर है।

<br/>

## आपको क्या करना है

1. अगर आपके सिक्के Sapling पूल में हैं, तो वॉलेट माइग्रेशन उपकरण का उपयोग करके उन्हें Ironwood में ले जाएँ। समय के साथ छोटी-छोटी मात्रा में ऐसा करना बेहतर है, क्योंकि सब कुछ एक साथ ले जाने से संभावित रूप से अधिक जानकारी उजागर हो सकती है।
2. तब तक प्रतीक्षा करें जब तक आपका वॉलेट ट्रांसपेरेंट सिक्कों के लिए आवश्यक सुविधाओं का समर्थन न करने लगे। कोई भी बदलाव करने से पहले हमेशा जाँच लें कि आपका वॉलेट संगत है।

<br/>

## आम गलतियाँ

- **“NU8 ने सभी निजी ZEC को क्वांटम-सुरक्षित बना दिया है।”** NU8 केवल ट्रांसपेरेंट हिस्से को कवर करता है। शील्डेड हिस्से पर बाद में काम किया जाएगा।
- **“Ironwood और Tachyon एक ही चीज़ हैं।”** Ironwood जुलाई 2026 से चल रहा है। Tachyon स्केलिंग के बारे में एक अलग प्रस्ताव है।
- **“वसूली योग्य होने का मतलब क्वांटम-सुरक्षित होना है।”** इसका मतलब सिर्फ इतना है कि आप अपनी धनराशि वापस पा सकते हैं। ZIP 2005 स्पष्ट करता है कि Ironwood अपने आप में पर्याप्त नहीं है।
- **“मुझे अभी सब कुछ ले जाना होगा।”** आपको जल्दबाज़ी करने या अपनी सारी धनराशि एक साथ ले जाने की ज़रूरत नहीं है। आप अपने पुराने सिक्के खर्च करते रह सकते हैं और वॉलेट उपकरणों का उपयोग करके जब चाहें उन्हें ले जा सकते हैं।

<br/>

## शब्दावली

| शब्द | सरल अर्थ |
|---|---|
| Post-quantum | ऐसा बनाया गया कि क्वांटम कंप्यूटर के सामने भी सुरक्षित रहे |
| Bonsai | एक हैश-आधारित सिग्नेचर जो नए ट्रांसपेरेंट एड्रेस की सुरक्षा करता है (ZIP 274) |
| Ironwood | सबसे नया शील्डेड पूल, जिसके नोट क्वांटम सुरक्षा टूटने के बाद वापस पाए जा सकते हैं (ZIP 2005) |
| Sapling | एक पुराना शील्डेड पूल, जो अब केवल निकासी के लिए है |
| Tachyon | Zcash के लिए प्रस्तावित स्केलिंग डिज़ाइन, जिसका एक अतिरिक्त लाभ पोस्ट-क्वांटम गोपनीयता है |
| Oblivious synchronization | चेन के साथ वॉलेट सिंक करने का नया तरीका, जिसका उपयोग Tachyon करता है |
| Recovery protocol | क्वांटम सुरक्षा टूटने के बाद Ironwood के नोट वापस पाने के लिए भविष्य का प्रोटोकॉल |

<br/>

## संसाधन

- [ZIP 2005: Ironwood क्वांटम वसूली योग्यता](https://zips.z.cash/zip-2005)
- [ZIP 219: Sapling चेन वैल्यू पूल में नया मूल्य जोड़ना बंद करना](https://zips.z.cash/zip-0219)
- [ZIP 280: NU8 नेटवर्क अपग्रेड का परिनियोजन](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, एक पोस्ट-क्वांटम ट्रांसपेरेंट सिग्नेचर योजना](https://zips.z.cash/zip-0274)
- [Zcash सामुदायिक फ़ोरम: Zcash का पोस्ट-क्वांटम सुरक्षा की ओर संक्रमण (ZODL, 4 दिसंबर, 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash सामुदायिक फ़ोरम: NU8 लाइव है (Zcash Foundation, 17 दिसंबर, 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash सामुदायिक फ़ोरम: Ironwood और आगे की इंजीनियरिंग (17 दिसंबर, 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, ओब्लिवियस सिंक्रोनाइज़ेशन के साथ Zcash की स्केलिंग (2 अप्रैल, 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## संबंधित पेज

- [NU8, सरल शब्दों में](/zcash-tech/nu8)
- [Bonsai, सरल शब्दों में](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [क्या Zcash पोस्ट-क्वांटम है?](/zcash-tech/is-zcash-post-quantum)
- [पोस्ट-क्वांटम सुरक्षा](/zcash-tech/post-quantum-security)

_[Olly Okeev](https://x.com/OllyOkeev) ने ZecHub के लिए लिखा।_
