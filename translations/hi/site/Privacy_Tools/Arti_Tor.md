# Arti: Rust में Tor क्लाइंट (client)

Arti, Tor Project द्वारा Rust में Tor क्लाइंट का नया रूप है। इसे मॉड्यूलर (modular), अन्य अनुप्रयोगों में एम्बेड किए जा सकने योग्य और उत्पादन के लिए तैयार बनाया गया है। इसमें C इम्प्लीमेंटेशन वाले समान गुमनामी प्रोटोकॉल हैं, और भाषा से मिलने वाली मेमोरी सुरक्षा भी है।

> **स्थिति।** नवीनतम रिलीज़ Arti 2.6.0 (1 सितंबर 2026) है, जैसा कि [Tor Project की घोषणा](https://blog.torproject.org/arti_2_6_0_released/) में बताया गया है। कंजेशन कंट्रोल और काउंटर गेलोइस अनियन एन्क्रिप्शन (Counter Galois Onion encryption) अब हमेशा चालू रहते हैं। Arti को **रिले (relay)** के रूप में चलाने पर अभी भी काम चल रहा है, इसलिए फिलहाल यह केवल क्लाइंट है। **कोई आधिकारिक पहले से बने बाइनरी (binary) उपलब्ध नहीं हैं**: आपको इन्हें नीचे दिए गए तरीके से सोर्स कोड से बनाना होगा।

## SOCKS प्रॉक्सी (proxy) के रूप में Arti को इंस्टॉल करना और चलाना

<PointList>

<PointItem n="1" title="Install Rust">

[Rust वेबसाइट](https://www.rust-lang.org/) से काम करने वाला Rust टूलचेन (toolchain) इंस्टॉल करें (Windows पर, [rustup](https://rustup.rs/) और Visual Studio Build Tools का उपयोग करें), फिर इसकी जाँच करें:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

बाइनरी `target/release/arti` पर बनती है।

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

इससे Arti पोर्ट 9150 पर SOCKS5 प्रॉक्सी के रूप में शुरू होता है। Tor Browser भी इसी पोर्ट का उपयोग करता है।

</PointItem>

<PointItem n="5" title="Point your applications at it">

अपने ब्राउज़र या किसी अन्य अनुप्रयोग की प्रॉक्सी सेटिंग में SOCKS5 प्रॉक्सी को `localhost:9150` पर सेट करें। इसके बाद उस अनुप्रयोग का ट्रैफ़िक Tor नेटवर्क से होकर जाएगा।

</PointItem>

</PointList>

## यह कैसे काम करता है

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

अनुप्रयोग SOCKS5 के ज़रिए Arti से बात करता है, और Arti Tor नेटवर्क से बात करता है, इसलिए बाहर जाते समय आपका ट्रैफ़िक गुमनाम हो जाता है।

## योगदान दें

कोड [Arti GitLab रिपॉज़िटरी](https://gitlab.torproject.org/tpo/core/arti) में है। कोडबेस में अभी भी बदलाव हो रहे हैं, इसलिए सुविधाएँ जुड़ने के साथ रीफ़ैक्टरिंग की अपेक्षा रखें।

1. GitLab पर रिपॉज़िटरी को फ़ोर्क करें (इसके लिए आपको एक खाते की ज़रूरत होगी)।
2. अपने फ़ोर्क को रिमोट के रूप में जोड़ें। `_name_` की जगह अपने GitLab उपयोगकर्ता नाम का उपयोग करें:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. अपने फ़ोर्क से `https://gitlab.torproject.org/_name_/arti/-/merge_requests` पर मर्ज रिक्वेस्ट खोलें।

समीक्षा के दौरान रीबेस और स्क्वैश करने के बजाय नए कमिट जोड़ें। ज़रूरत पड़ने पर `fixup!` या `squash!` कमिट का उपयोग करें, ताकि बाद में उन्हें अपने-आप स्क्वैश किया जा सके।
