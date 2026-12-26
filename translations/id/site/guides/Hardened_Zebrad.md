# Hardened Zebra Full Node

- Menggunakan pengguna khusus tanpa hak istimewa + sandboxing systemd di tingkat kernel (isolasi yang sama dengan Docker).  
- RPC hanya dapat diakses dari localhost dengan autentikasi cookie aman (default dan direkomendasikan).  
- Di NixOS, [zcash.nix](/guides/zcash-nixos) menyiapkan layanan `zebrad` dengan sandbox serupa hanya dengan beberapa baris konfigurasi.  

---

## Prasyarat

- distro berbasis Ubuntu apa pun
- toolchain Rust terpasang (`rustup` + `cargo`)
- Ruang disk kosong setidaknya 300 GB (partisi `/var`)

---

## Penyiapan Satu Kali (Jalankan sebagai pengguna biasa)

### 1. Perbarui sistem & pasang dependensi build

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Perbarui Rust dan pasang zebrad terbaru

NU8 diaktifkan di Mainnet pada blok 3.685.000 pada 17 Desember 2026. Hanya Zebra 8.0.0 dan versi lebih baru yang mengikuti chain setelah ketinggian tersebut; `zebrad` versi 7.x atau lebih lama akan tertahan pada aturan lama. Build memerlukan Rust 1.91 atau lebih baru, yang dipasang oleh `rustup update`.

Jika kamu meningkatkan node yang sudah ada dari Zebra 7.x, hentikan `zebrad` dan apa pun yang membaca statusnya secara langsung (seperti Zaino atau Zallet), lalu cadangkan `/var/lib/zebrad/state/v29`. Zebra 8 mengubahnya ke format database v30 saat pertama kali dijalankan (tanpa sinkronisasi ulang), dan 7.x tidak dapat membacanya setelah itu. Peningkatan langsung dari 6.x memerlukan sinkronisasi ulang penuh.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` selalu mengambil rilis terbaru yang dipublikasikan dari crates.io (tanpa mengunci versi). Jalankan kembali perintah yang sama nanti untuk meningkatkan versi.

### Buat pengguna zebra khusus tanpa hak istimewa

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Buat direktori data yang aman

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` menyimpan cookie autentikasi RPC. Layanan di bawah ini hanya dapat menulis ke dua direktori tersebut, dan systemd menolak untuk memulainya jika salah satunya tidak ada.

### Buat konfigurasi aman (`/etc/zebrad/zebrad.toml`)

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

### Buat layanan systemd yang diperkuat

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

Zebra menulis cookie baru setiap kali dimulai, yang hanya dapat dibaca oleh pengguna `zebra` (mode 600), lalu menghapusnya saat berhenti. Baca cookie dengan `sudo` seperti di bawah ini. Jangan tambahkan baris `ExecStartPost=` yang mengubah mode cookie: perintah itu dapat berjalan sebelum zebrad menulis cookie, dan perintah `ExecStartPost=` yang gagal akan menghentikan layanan.

---

## Penggunaan Harian - Alur Kerja Satu Perintah

| Tindakan                  | Perintah                                      | Catatan |
|-------------------------|----------------------------------------------|-------|
| **Mulai**               | `sudo systemctl start zebrad`                | Satu perintah |
| **Hentikan**                | `sudo systemctl stop zebrad`                 | Satu perintah |
| **Status**              | `sudo systemctl status zebrad`               | Menampilkan apakah layanan berjalan |
| **Log langsung**           | `journalctl -u zebrad -f -o short-precise`  | Menggantikan `screen -r` |
| **Ambil cookie RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Hanya saat layanan berjalan |

**Alias praktis** (tambahkan ke `~/.bashrc` atau `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
