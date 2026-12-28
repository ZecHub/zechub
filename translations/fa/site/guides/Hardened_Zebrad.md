# فول‌نود Zebra سخت‌سازی‌شده

- از یک کاربر اختصاصی بدون دسترسی ویژه و محیط ایزوله‌سازی systemd در سطح کرنل استفاده می‌کند (همان جداسازی Docker).
- RPC فقط روی localhost در دسترس است و از احراز هویت با کوکی امن استفاده می‌کند (تنظیم پیش‌فرض و پیشنهادی).
- در NixOS‏، [zcash.nix](/guides/zcash-nixos) با چند خط پیکربندی، سرویس `zebrad` مشابهی را در محیط ایزوله راه‌اندازی می‌کند.

---

## پیش‌نیازها

- هر توزیع مبتنی بر Ubuntu
- زنجیره‌ابزار Rust نصب‌شده (`rustup` + `cargo`)
- دست‌کم 300 GB فضای خالی دیسک (پارتیشن `/var`)

---

## راه‌اندازی یک‌باره (با کاربر عادی خود اجرا کنید)

### 1. به‌روزرسانی سیستم و نصب وابستگی‌های ساخت

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### به‌روزرسانی Rust و نصب جدیدترین zebrad

NU8 در 17 دسامبر 2026 و در بلوک 3,685,000 روی Mainnet فعال شد. پس از آن ارتفاع، فقط Zebra نسخه 8.0.0 و نسخه‌های جدیدتر از زنجیره پیروی می‌کنند؛ یک `zebrad` با نسخه 7.x یا قدیمی‌تر، روی قوانین قدیمی متوقف می‌ماند. ساخت به Rust نسخه 1.91 یا جدیدتر نیاز دارد که `rustup update` آن را نصب می‌کند.

اگر در حال ارتقای نود موجود از Zebra نسخه 7.x هستید، `zebrad` و هر چیزی را که مستقیماً وضعیت آن را می‌خواند (مانند Zaino یا Zallet) متوقف کنید، سپس از `/var/lib/zebrad/state/v29` نسخه پشتیبان بگیرید. Zebra نسخه 8 در نخستین راه‌اندازی، آن را به قالب پایگاه‌داده v30 منتقل می‌کند (بدون همگام‌سازی دوباره) و پس از آن نسخه 7.x دیگر نمی‌تواند آن را بخواند. ارتقای مستقیم از نسخه 6.x به همگام‌سازی کامل دوباره نیاز دارد.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` همیشه جدیدترین نسخه منتشرشده در crates.io را دریافت می‌کند (بدون قفل‌کردن نسخه). برای ارتقا، بعداً همین دستورها را دوباره اجرا کنید.

### ایجاد کاربر اختصاصی zebra بدون دسترسی ویژه

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### ایجاد پوشه امن داده‌ها

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` کوکی احراز هویت RPC را نگه می‌دارد. سرویس زیر فقط می‌تواند در این دو پوشه بنویسد و systemd اگر هرکدام از آن‌ها وجود نداشته باشد، از راه‌اندازی سرویس جلوگیری می‌کند.

### ایجاد پیکربندی امن (`/etc/zebrad/zebrad.toml`)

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

### ایجاد سرویس systemd سخت‌سازی‌شده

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

Zebra هر بار که راه‌اندازی می‌شود، کوکی تازه‌ای می‌نویسد که فقط برای کاربر `zebra` قابل‌خواندن است (حالت 600) و هنگام توقف سرویس آن را حذف می‌کند. مطابق نمونه زیر، آن را با `sudo` بخوانید. خط `ExecStartPost=`ی اضافه نکنید که حالت کوکی را تغییر می‌دهد: ممکن است پیش از آن اجرا شود که zebrad کوکی را نوشته باشد و اگر دستور `ExecStartPost=` ناموفق شود، سرویس متوقف می‌شود.

---

## استفاده روزانه - گردش‌کار با یک دستور

| کار                  | دستور                                      | توضیحات |
|-------------------------|----------------------------------------------|-------|
| **راه‌اندازی**               | `sudo systemctl start zebrad`                | یک دستور |
| **توقف**                | `sudo systemctl stop zebrad`                 | یک دستور |
| **وضعیت**              | `sudo systemctl status zebrad`               | نشان می‌دهد که اجرا می‌شود یا نه |
| **گزارش زنده**           | `journalctl -u zebrad -f -o short-precise`  | جایگزین `screen -r` می‌شود |
| **دریافت کوکی RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | فقط هنگام اجرا |

**نام‌های مستعار برای سهولت** (به `~/.bashrc` یا `~/.zshrc` اضافه کنید):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
