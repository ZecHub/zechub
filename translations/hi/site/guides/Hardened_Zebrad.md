# कठोर सुरक्षा वाला Zebra फुल नोड

- एक समर्पित, अप्रिविलेज्ड उपयोगकर्ता और कर्नेल-स्तर की systemd सैंडबॉक्सिंग का उपयोग करता है (Docker जितना ही आइसोलेशन)।  
- RPC केवल लोकलहोस्ट पर उपलब्ध है और सुरक्षित कुकी ऑथ का उपयोग करता है (डिफ़ॉल्ट और अनुशंसित)।  
- NixOS पर, [zcash.nix](/guides/zcash-nixos) कुछ पंक्तियों के कॉन्फ़िगरेशन से इसी तरह सैंडबॉक्स की गई `zebrad` सेवा सेट अप करता है।  

---

## पूर्वापेक्षाएँ

- Ubuntu-आधारित कोई भी डिस्ट्रो
- Rust टूलचेन इंस्टॉल हो (`rustup` + `cargo`)
- कम से कम 300 GB खाली डिस्क स्थान (`/var` पार्टिशन)

---

## एक बार का सेटअप (अपने सामान्य उपयोगकर्ता के रूप में चलाएँ)

### 1. सिस्टम अपडेट करें और बिल्ड निर्भरताएँ इंस्टॉल करें

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Rust अपडेट करें और नवीनतम zebrad इंस्टॉल करें

NU8 17 दिसंबर 2026 को ब्लॉक 3,685,000 पर Mainnet पर सक्रिय हुआ। उस ऊँचाई के बाद चेन का अनुसरण केवल Zebra 8.0.0 और उसके बाद के संस्करण करते हैं; 7.x या उससे पुराना `zebrad` पुराने नियमों पर अटक जाता है। बिल्ड के लिए Rust 1.91 या नया संस्करण चाहिए, जिसे `rustup update` इंस्टॉल करता है।

अगर आप Zebra 7.x से मौजूदा नोड अपग्रेड कर रहे हैं, तो `zebrad` और उसकी स्थिति को सीधे पढ़ने वाली किसी भी चीज़ (जैसे Zaino या Zallet) को रोकें, फिर `/var/lib/zebrad/state/v29` का बैकअप लें। पहली बार शुरू होने पर Zebra 8 इसे v30 डेटाबेस फ़ॉर्मैट में ले जाता है (रीसिंक नहीं होगा), और इसके बाद 7.x इसे पढ़ नहीं सकता। सीधे 6.x से अपग्रेड करने पर पूरा रीसिंक करना होगा।

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` हमेशा crates.io से नवीनतम प्रकाशित रिलीज़ प्राप्त करता है (कोई संस्करण पिन नहीं)। बाद में अपग्रेड करने के लिए यही कमांड फिर चलाएँ।

### समर्पित अप्रिविलेज्ड zebra उपयोगकर्ता बनाएँ

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### सुरक्षित डेटा डायरेक्टरी बनाएँ

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` RPC ऑथ कुकी रखता है। नीचे दी गई सेवा केवल इन दोनों डायरेक्टरी में लिख सकती है, और इनमें से कोई भी मौजूद न होने पर systemd इसे शुरू करने से मना कर देता है।

### सुरक्षित कॉन्फ़िगरेशन बनाएँ (`/etc/zebrad/zebrad.toml`)

```bash
sudo mkdir -p /etc/zebrad
sudo tee /etc/zebrad/zebrad.toml > /dev/null <<EOF
[network]
network = "Mainnet"
listen_addr = "0.0.0.0:8233"
# Peer cache. The default, ~/.cache/zebra, isn't writable by this service
cache_dir = "/var/lib/zebrad"

[state]
cache_dir = "/var/lib/zebrad"

[rpc]
# Enable RPC on localhost only (never expose to the internet!)
listen_addr = "127.0.0.1:8232"

# Cookie authentication 
enable_cookie_auth = true     # the default, shown to be explicit
# Without this line the cookie goes to ~/.cache/zebra, which this service can't write to,
# and zebrad stops at startup with "Zebra must be able to write the auth cookie to the disk"
cookie_dir = "/var/lib/zebrad-rpc"
EOF

sudo chown zebra:zebra /etc/zebrad/zebrad.toml
sudo chmod 600 /etc/zebrad/zebrad.toml
```

### कठोर सुरक्षा वाली systemd सेवा बनाएँ

```bash
sudo tee /etc/systemd/system/zebrad.service > /dev/null <<EOF
[Unit]
Description=Zebra Zcash Full Node (zebrad)
After=network.target

[Service]
Type=simple
User=zebra
Group=zebra
ExecStart=/usr/local/bin/zebrad --config /etc/zebrad/zebrad.toml start

UMask=0027

# Kernel-level sandboxing (makes native zebrad as isolated as Docker)
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
NoNewPrivileges=yes
RestrictAddressFamilies=AF_INET AF_INET6
RestrictNamespaces=yes
MemoryDenyWriteExecute=yes
ReadWritePaths=/var/lib/zebrad /var/lib/zebrad-rpc

LimitNOFILE=65535
Restart=on-failure
RestartSec=5s
EOF

sudo systemctl daemon-reload
```

Zebra हर बार शुरू होने पर नई कुकी लिखता है, जिसे केवल `zebra` उपयोगकर्ता पढ़ सकता है (मोड 600), और सेवा रुकने पर इसे मिटा देता है। इसे नीचे दिखाए अनुसार `sudo` से पढ़ें। ऐसी `ExecStartPost=` पंक्ति न जोड़ें जो कुकी का मोड बदलती हो: यह zebrad के कुकी लिखने से पहले चल सकती है, और `ExecStartPost=` कमांड विफल होने पर सेवा रुक जाती है।

---

## रोज़मर्रा का उपयोग - एक-कमांड कार्यप्रवाह

| क्रिया                  | कमांड                                      | टिप्पणियाँ |
|-------------------------|----------------------------------------------|-------|
| **शुरू करें**               | `sudo systemctl start zebrad`                | एक कमांड |
| **रोकें**                | `sudo systemctl stop zebrad`                 | एक कमांड |
| **स्थिति**              | `sudo systemctl status zebrad`               | चलता है या नहीं, दिखाता है |
| **लाइव लॉग**           | `journalctl -u zebrad -f -o short-precise`  | `screen -r` की जगह लेता है |
| **RPC कुकी प्राप्त करें**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | केवल चलते समय |

**सुविधाजनक अलायस** (`~/.bashrc` या `~/.zshrc` में जोड़ें):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
