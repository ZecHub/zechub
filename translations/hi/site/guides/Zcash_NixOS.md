<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS पर Zcash सेवाओं का संचालन (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix), Zcash नोड (node) स्टैक के लिए Nix पैकेज और NixOS मॉड्यूल का एक संग्रह है, जिसे [Cypherpunk](https://cypherpunk.com/) ने MIT लाइसेंस के अंतर्गत प्रकाशित किया है। प्रत्येक पैकेज को पिन किए गए अपस्ट्रीम टैग या कमिट से बनाया जाता है, और प्रत्येक सेवा सैंडबॉक्स किए गए systemd यूनिट के रूप में चलती है। NixOS पर, उसके साथ एक इंडेक्सर वाला फुल नोड (full node), मैन्युअल बिल्ड, यूज़र अकाउंट और हाथ से लिखी सर्विस फ़ाइल के बजाय, कॉन्फ़िगरेशन की कुछ पंक्तियों से तैयार हो जाता है।

## संक्षेप में

* एक फ्लेक आपको `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer और zpay देता है, जो `x86_64-linux`, `aarch64-linux` और `aarch64-darwin` के लिए पिन किए गए स्रोत से बनाए गए हैं।
* NixOS पर, `services.zcash.<service>.<name>` एक इंस्टेंस घोषित करता है: उसका अपना systemd यूनिट `<service>-<name>`, उसकी अपनी स्टेट डायरेक्टरी `/var/lib/<service>-<name>`, और उसका अपना यूज़र। एक Mainnet और एक Testnet नोड साथ-साथ चल सकते हैं।
* यूनिट में [Hardened Zebra Full Node](/guides/hardened-zebrad) गाइड जैसा ही systemd सैंडबॉक्सिंग है, जिसे हर सेवा के लिए एक बार लिखा गया है। RPC, कुकी ऑथेंटिकेशन के साथ localhost पर रहता है, और `openFirewall` केवल पीयर-टू-पीयर पोर्ट खोलता है।
* एक इंडेक्सर उसी होस्ट पर नोड का अनुसरण कर सकता है: नोड के RPC के जवाब देने के बाद यह शुरू होता है और systemd के माध्यम से नोड की कुकी पढ़ता है, इसलिए दोनों अलग-अलग यूज़र बनाए रखते हैं।
* एक वैकल्पिक बाइनरी कैश कई घंटों की कंपाइलिंग बचाता है। इसका उपयोग करने का अर्थ है प्रोजेक्ट के CI पर भरोसा करना। इसके बिना, सब कुछ स्रोत से बनता है।

## इसमें शामिल पैकेज

18 नवंबर 2026 तक के संस्करण `main` पर पिन किए गए हैं। अपस्ट्रीम रिलीज़ आते ही प्रोजेक्ट उन्हें अपडेट करता है (केवल 17 नवंबर को: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), इसलिए वर्तमान पिन के लिए [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) देखें।

| पैकेज | यह क्या है | पिन किया गया | बाइनरी |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) फुल नोड | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation का [Zebra](/zcash-tech/zebra-full-node) नोड | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs का इंडेक्सर और लाइट-वॉलेट सर्वर ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation का अल्फा इंडेक्सर ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | एम्बेडेड Zakura नोड वाला लाइट-वॉलेट सर्वर | अस्थिर स्नैपशॉट (17 नवंबर 2026) | `ztreamerd` |
| `lightwalletd` | Go लाइट-क्लाइंट सर्वर ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | एक Rust लाइट-क्लाइंट सर्वर | 0.2.0 | `lightwalletd-rs` |
| `zallet` | RPC वॉलेट (wallet), जो zcashd के वॉलेट का स्थान लेता है | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 और MPP के लिए भुगतान (payment) सुविधा प्रदाता | अस्थिर स्नैपशॉट (21 जुलाई 2026) | `zpay-runtime`, `zspend-runtime` |

कोई zcashd पैकेज नहीं है: zcashd सेवानिवृत्त हो चुका है ([Full Nodes](/zcash-tech/full-nodes) देखें)।

## इंस्टॉल किए बिना बाइनरी आज़माएँ

Nix इंस्टॉल होने पर (flakes सक्षम हों), कोई भी पैकेज सीधे रिपॉज़िटरी से चलाया जा सकता है:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS पर नोड चलाएँ

अपने सिस्टम फ्लेक में फ्लेक को इनपुट के रूप में जोड़ें और उसका मॉड्यूल इंपोर्ट करें:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

localhost पर RPC वाले Zebra Mainnet नोड के लिए:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

इससे `zebra-mainnet` यूनिट बनता है, जिसकी स्टेट `/var/lib/zebra-mainnet` में होती है। `settings` को नोड की अपनी TOML फ़ाइल के रूप में लिखा जाता है, इसलिए [Zebra बुक](https://zebra.zfnd.org) का हर विकल्प यहाँ काम करता है। Zakura, `services.zcash.zakura.<name>` के अंतर्गत इसी तरह काम करता है। इसके साथ Testnet नोड के लिए, `settings.network.network = "Testnet"` और अलग RPC पोर्ट के साथ दूसरा इंस्टेंस जोड़ें।

`sudo systemctl status zebra-mainnet` और `journalctl -u zebra-mainnet -f` से आप देख सकते हैं कि यह क्या कर रहा है।

## लाइट वॉलेट के लिए इंडेक्सर जोड़ें

अकेला नोड लाइट वॉलेट को सेवा नहीं देता ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes) देखें)। Zaino ऊपर दिए गए नोड का अनुसरण कर सकता है:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

`node` सेट होने पर, Zaino यूनिट नोड के RPC के जवाब देने पर शुरू होती है, नोड रीस्टार्ट होने पर रीस्टार्ट होती है, और नोड की RPC कुकी से ऑथेंटिकेट करती है, जिसे systemd क्रेडेंशियल के रूप में सौंपता है। lightwalletd और lightwalletd-rs के अपने मॉड्यूल हैं (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`)। वे TLS सर्टिफ़िकेट और की के बिना बिल्ड नहीं होंगे (`tls.certFile`, `tls.keyFile`)। `insecureNoTLS` स्विच मौजूद है, लेकिन उसके अपने दस्तावेज़ चेतावनी देते हैं कि वॉलेट उस कनेक्शन पर अपनी व्यूइंग की (viewing key) क्वेरी पैटर्न भेजते हैं, इसलिए इसका उपयोग केवल उसी होस्ट पर TLS समाप्त करने वाले रिवर्स प्रॉक्सी के पीछे या टेस्ट में करें।

विकल्पों की पूरी सूची [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md) में है।

## जानने योग्य विकल्प

* **`services.zcash.binaryCache.enable`** `cypherpunktech.cachix.org` को सब्स्टिट्यूटर के रूप में जोड़ता है। इसके बिना, केवल Zebra को कंपाइल करने में आधा घंटा या उससे अधिक लग सकता है। मॉड्यूल इसे `nix.settings` के माध्यम से जोड़ता है, क्योंकि फ्लेक का अपना `nixConfig` उन यूज़र के लिए चुपचाप अनदेखा कर दिया जाता है जिन पर Nix भरोसा नहीं करता। यह डिफ़ॉल्ट रूप से बंद है, इसलिए मॉड्यूल इंपोर्ट करने से अपने आप कोई ट्रस्ट रूट नहीं जुड़ता।
* **`zakura.<name>.snapshot.enable`** जेनेसिस से सिंक करने के बजाय प्रकाशित चेन (chain)-स्टेट स्नैपशॉट पुनर्स्थापित करता है। इस तरह पुनर्स्थापित नोड उसमें मौजूद इतिहास के लिए स्नैपशॉट के प्रकाशक पर भरोसा करता है; नेटवर्क से सिंक होने वाला नोड इसकी जाँच करता है। डाउनलोड अनपैक होने से पहले स्टेट के पास रखा जाता है, इसलिए डिस्क में दोनों के लिए एक साथ जगह होनी चाहिए।
* **`zakura.<name>.watchdog.enable`** चल रहे लेकिन चेन का अनुसरण बंद कर चुके नोड को रीस्टार्ट करता है। यह `/ready` हेल्थ एंडपॉइंट को पोल करता है, इसलिए `settings.health.listen_addr` सेट होना चाहिए, और यह केवल नोड के एक बार तैयार होने के बाद काम करता है, इसलिए जेनेसिस से सिंक हो रहा नोड लूप में रीस्टार्ट नहीं होता। `watchdog.stallAfter` (डिफ़ॉल्ट 1800 सेकंड) तय करता है कि `/ready` को पहले कितनी देर विफल होना चाहिए।
* **`services.zcash.zallet.acceptBetaRisk`** को `true` पर सेट करना आवश्यक है, तभी Zallet मॉड्यूल बिल्ड होगा। Zallet बीटा सॉफ़्टवेयर है जो स्पेंडिंग की (spending key) रखता है, और अपस्ट्रीम इसके उपयोग को महत्वपूर्ण धनराशि के लिए अनुशंसित नहीं करता।
* **`user`**: डिफ़ॉल्ट रूप से प्रत्येक इंस्टेंस systemd `DynamicUser` के रूप में चलता है। केवल तब एक स्थिर यूज़र सेट करें जब किसी अन्य सेवा को इंस्टेंस की फ़ाइलें पढ़नी हों।
* यदि RPC गैर-लूपबैक एड्रेस पर सुनते समय आप कुकी ऑथेंटिकेशन बंद करते हैं, तो बिल्ड चेतावनी देता है कि RPC ऑथेंटिकेशन-रहित है और नेटवर्क से पहुँच योग्य है।

## हार्डनिंग में क्या शामिल है

प्रत्येक सेवा एक हार्डनिंग ब्लॉक साझा करती है ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), जिसमें प्रत्येक पंक्ति समझाने वाली टिप्पणी है। संक्षेप में: सेवा केवल अपनी स्टेट डायरेक्टरी में लिख सकती है, `/home` और `/root` अदृश्य होते हैं, यह बिना किसी क्षमता के शुरू होती है और कोई क्षमता प्राप्त नहीं कर सकती, कर्नेल ट्यूनेबल, मॉड्यूल और लॉग इसकी पहुँच से बाहर हैं, और यह केवल IPv4 तथा IPv6 सॉकेट खोल सकती है। प्रत्येक मॉड्यूल को CI में VM टेस्ट में भी बूट किया जाता है।

## आप किस पर भरोसा कर रहे हैं

प्रोजेक्ट का [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) इस विषय में असाधारण रूप से स्पष्ट है, और इससे नोड चलाने से पहले इसे पढ़ना उपयोगी है:

* **पिन किया गया है, ऑडिट नहीं किया गया।** प्रत्येक पैकेज किसी टैग या कमिट और उसके स्रोत ट्री के हैश, साथ ही उसकी वेंडर्ड डिपेंडेंसी के हैश को पिन करता है, ताकि बदला हुआ टैग या परिवर्तित टारबॉल किसी और चीज़ को बिल्ड करने के बजाय बिल्ड विफल कर दे। पैकेजिंग अपस्ट्रीम कोड की समीक्षा नहीं करती।
* **जहाँ मौजूद हों, हस्ताक्षरित अपस्ट्रीम टैग की जाँच होती है।** आज ये Zinder और lightwalletd-rs हैं; अन्य अपस्ट्रीम बाइनरी पर हस्ताक्षर करते हैं या कुछ भी नहीं करते, इसलिए उनके लिए पिनिंग यह सिद्ध करती है कि पिन किए जाने के बाद स्रोत नहीं बदला, न कि यह कि वह मेंटेनर से आया था।
* **ज्ञात असुरक्षित डिपेंडेंसी सूचीबद्ध हैं, पैच नहीं की गई हैं।** प्रतिदिन के `cargo-audit` और `govulncheck` रन प्रत्येक अपस्ट्रीम की अपनी लॉकफ़ाइल में एडवाइजरी रिपोर्ट करते हैं। कारणों और समीक्षा तिथियों सहित स्वीकृत वाले [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt) में हैं।
* **अपस्ट्रीम टेस्ट सूट नहीं चलते** (उन्हें लाइव पीयर और चेन स्टेट चाहिए)। प्रत्येक बाइनरी को एक बार चलाया जाता है और प्रत्येक मॉड्यूल को VM में बूट किया जाता है।
* **बाइनरी कैश वही परोसता है जो CI ने बनाया।** केवल `main` पर पुश होने वाला CI इसमें लिख सकता है; पुल रिक्वेस्ट और फोर्क नहीं। कैश की गई बाइनरी ने आवश्यक रूप से अपना स्मोक टेस्ट पास नहीं किया होता। कैश पर भरोसा किए बिना किसी की जाँच करने के लिए, उसे स्थानीय रूप से फिर से बिल्ड करें (`nix build --rebuild`) और तुलना करें।
* **रिपोर्ट कहाँ करें।** पैकेजिंग समस्या को zcash.nix रिपॉज़िटरी पर सुरक्षा एडवाइजरी में भेजें। Zebra, Zallet, Zaino या किसी अन्य पैकेज किए गए प्रोजेक्ट की कमज़ोरी को zcash.nix को नहीं, अपस्ट्रीम को भेजें।

## सामान्य गलतियाँ

* **कैश सक्षम करने के लिए `nixConfig` की अपेक्षा करना।** अविश्वसनीय Nix यूज़र के लिए, `--accept-flake-config` को चुपचाप अनदेखा कर दिया जाता है, और इसका पहला संकेत बहुत लंबी कंपाइल है। इसके बजाय `services.zcash.binaryCache.enable` (या अपना `nix.settings`) उपयोग करें।
* **केवल नोड चलाना और लाइट वॉलेट के कनेक्ट होने की अपेक्षा करना।** इसके साथ Zaino, Zinder का lightwalletd एडाप्टर, या lightwalletd जोड़ें।
* **कनेक्शन समस्या ठीक करने के लिए RPC को एक्सपोज़ करना।** RPC को `127.0.0.1` पर रखें और `node` सेट करके उसी होस्ट पर इंडेक्सर चलाएँ। `openFirewall` जानबूझकर कभी RPC पोर्ट नहीं खोलता।
* **हेल्थ एड्रेस के बिना वॉचडॉग चालू करना।** `settings.health.listen_addr` सेट होने तक मॉड्यूल त्रुटि के साथ रुक जाता है।
* **पिन किए गए संस्करण को अनुशंसा मानना।** Zinder अल्फा है, Zallet बीटा है और Ztreamer अप्रकाशित स्नैपशॉट है। पिनिंग उन्हें पुनरुत्पाद्य बनाती है, स्थिर नहीं।

## संबंधित पृष्ठ

* [Full Nodes](/zcash-tech/full-nodes) - फुल नोड क्या करता है, और कौन-से कार्यान्वयन मौजूद हैं
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - उसी प्रकार का systemd सैंडबॉक्स, जो Ubuntu पर हाथ से सेट किया गया है
* [Zakura Node](/zcash-tech/zakura-node) - दूसरा नोड कार्यान्वयन, जो Zebra से फोर्क किया गया है
* [Zaino](/zcash-tech/zaino) और [Zinder](/zcash-tech/zinder) - वे इंडेक्सर जिन्हें zcash.nix नोड के साथ चला सकता है
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - वे सर्वर जिनसे लाइट वॉलेट क्वेरी करते हैं
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - सेवानिवृत्त zcashd से माइग्रेट करना

## मैं और कहाँ सीख सकता हूँ?

* [zcash.nix on GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING और SECURITY
* [सभी NixOS विकल्प](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS मैनुअल: फ्लेक और मॉड्यूल](https://nixos.org/manual/nixos/stable/)
