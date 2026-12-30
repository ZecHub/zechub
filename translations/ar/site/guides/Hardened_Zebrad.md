# عقدة كاملة محصّنة Zebra

- تستخدم مستخدمًا مخصصًا غير ذي امتيازات + عزلًا على مستوى النواة عبر systemd (العزل نفسه المستخدم في Docker).  
- يقتصر RPC على localhost مع مصادقة آمنة بملف تعريف الارتباط (الإعداد الافتراضي والموصى به).  
- على NixOS، يهيئ [zcash.nix](/guides/zcash-nixos) خدمة `zebrad` مماثلة معزولة، ببضعة أسطر من الإعدادات.  

---

## المتطلبات المسبقة

- أي توزيعة مبنية على Ubuntu
- تثبيت سلسلة أدوات Rust (`rustup` + `cargo`)
- مساحة قرص خالية لا تقل عن 300 GB (قسم `/var`)

---

## الإعداد لمرة واحدة (نفّذه بصفتك المستخدم العادي)

### 1. تحديث النظام وتثبيت تبعيات البناء

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### تحديث Rust وتثبيت أحدث zebrad

NU8 فُعّل على Mainnet عند الكتلة 3,685,000 في 17 December 2026. فقط Zebra 8.0.0 والإصدارات الأحدث تتبع السلسلة بعد هذا الارتفاع؛ أما `zebrad` من الإصدار 7.x أو أقدم فيظل عالقًا على القواعد القديمة. يتطلب البناء Rust 1.91 أو أحدث، ويثبّته `rustup update`.

إذا كنت ترقي عقدة موجودة من Zebra 7.x، فأوقف `zebrad` وأي شيء يقرأ حالته مباشرة (مثل Zaino أو Zallet)، ثم أنشئ نسخة احتياطية من `/var/lib/zebrad/state/v29`. ينقلها Zebra 8 إلى تنسيق قاعدة البيانات v30 عند بدء التشغيل لأول مرة (من دون إعادة المزامنة)، ولن يتمكن الإصدار 7.x من قراءتها بعد ذلك. تتطلب الترقية مباشرة من 6.x إعادة مزامنة كاملة.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` يجلب دائمًا أحدث إصدار منشور من crates.io (من دون تثبيت إصدار محدد). أعد تنفيذ الأوامر نفسها لاحقًا للترقية.

### إنشاء مستخدم zebra مخصص غير ذي امتيازات

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### إنشاء دليل بيانات آمن

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

يحتوي `/var/lib/zebrad-rpc` على ملف تعريف ارتباط مصادقة RPC. لا تستطيع الخدمة أدناه الكتابة إلا في هذين الدليلين، ويرفض systemd تشغيلها إذا كان أي منهما مفقودًا.

### إنشاء إعداد آمن (`/etc/zebrad/zebrad.toml`)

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

### إنشاء خدمة systemd محصّنة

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

ينشئ Zebra ملف تعريف ارتباط جديدًا في كل مرة يبدأ فيها، ولا يستطيع قراءته إلا المستخدم `zebra` (الوضع 600)، ويحذفه عند توقفه. اقرأه باستخدام `sudo` كما هو موضح أدناه. لا تضف سطر `ExecStartPost=` يغيّر وضع ملف تعريف الارتباط؛ فقد يُنفّذ قبل أن يكتب zebrad ملف تعريف الارتباط، ويؤدي فشل الأمر `ExecStartPost=` إلى إيقاف الخدمة.

---

## الاستخدام اليومي - سير عمل بأمر واحد

| الإجراء                  | الأمر                                      | ملاحظات |
|-------------------------|----------------------------------------------|-------|
| **البدء**               | `sudo systemctl start zebrad`                | أمر واحد |
| **الإيقاف**                | `sudo systemctl stop zebrad`                 | أمر واحد |
| **الحالة**              | `sudo systemctl status zebrad`               | يعرض ما إذا كانت تعمل |
| **السجلات المباشرة**           | `journalctl -u zebrad -f -o short-precise`  | يحل محل `screen -r` |
| **الحصول على ملف تعريف ارتباط RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | أثناء التشغيل فقط |

**اختصارات ملائمة** (أضفها إلى `~/.bashrc` أو `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
