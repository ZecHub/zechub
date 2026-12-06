<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — Pengembangan Regtest Lokal

Thus Spoke Zakura (`ths`) adalah lingkungan **Regtest** sementara berbasis Zcash yang menjalankan Zakura, lightwalletd, dan dashboard yang terhubung ke dompet. Ini cara tercepat untuk menguji dompet, aplikasi, dan perilaku protokol (termasuk NU7) di mesinmu sendiri.

**v0.5.0** (25 November 2026) menjadikan runtime native sebagai default dan menambahkan kontrol penambangan yang fleksibel, ketinggian aktivasi NU7 yang dapat dikonfigurasi, alat CLI baru, serta integrasi pengujian Node.js.

> **Peringatan**: Hanya untuk Regtest. Koin uji tidak bernilai dan kunci pengembangan bersifat publik. Jangan pernah mengirim dana sungguhan ke alamat yang dihasilkan oleh lingkungan ini.

---

## Mulai cepat

Di macOS 12+ atau Linux dengan glibc 2.35+ (Intel atau ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Proses startup mungkin memerlukan beberapa menit. Saat `ths` menampilkan bahwa instance siap, dashboard akan terbuka. Biarkan terminal tetap terbuka selama kamu menggunakannya.

Akun 1 dimulai dengan 5 Ironwood ZEC. Gunakan dashboard atau CLI untuk mendanai akun lain dan mengirim pembayaran.

---

## Kontrol penambangan

v0.5.0 menambahkan beberapa cara untuk mengontrol produksi blok:

| Mode | Perintah | Use case |
|------|---------|----------|
| Manual | Default atau `--no-auto-mine` | Mengontrol secara presisi kapan blok diproduksi |
| Interval tetap | `ths start --block-time <SECONDS>` | Menyimulasikan waktu blok yang stabil |
| Dipicu mempool | `ths start --mine-on-mempool` | Menambang segera setelah transaksi muncul |
| Nonaktifkan penambangan otomatis | `--no-auto-mine` | Kontrol manual penuh |

Contoh untuk interval blok 10 detik:

```bash
ths start --block-time 10
```

---

## Aktivasi NU7 yang dapat dikonfigurasi

Kamu dapat memilih ketinggian blok saat NU7 diaktifkan:

```bash
ths start --nu7-height 100
```

Ketinggian yang dipilih ditampilkan di halaman Network pada dashboard. Ini berguna untuk menguji perilaku dompet dan protokol sebelum maupun sesudah aktivasi NU7 di chain privat.

---

## Kueri RPC

Kueri langsung ke node Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (atau `--env`) menampilkan alamat API lokal, RPC Zakura, dan lightwalletd untuk instance yang berjalan.

---

## Perintah CLI lain yang berguna

- `ths completions` — membuat penyelesaian perintah shell
- `ths wallet send --to-address <ADDRESS>` — mengirim ke alamat eksternal
- `ths wallet quote` — mendapatkan kuotasi pembayaran
- `ths reorg --depth 3` / `ths rollback --depth 3` — menguji reorganisasi chain

---

## Pengujian Node.js

Paket `@zcashlabs/thsjs` (tersedia dari kode sumber) memungkinkanmu memulai dan menghentikan jaringan THS terisolasi dari pengujian Node.js. Ini berguna untuk pengujian integrasi otomatis yang memerlukan chain Regtest yang bersih.

Lihat repositori untuk detail penggunaan: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Alternatif Docker

Runtime native menjadi default di v0.5.0. Untuk menggunakan Docker:

```bash
ths start --docker
```

---

## Terkait

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura di Akash](/guides/thus-spoke-zakura-akash) (deployment cloud)
- [Zcash RPC dan Pengindeksan Node](/guides/zcash-node-rpc-and-indexing)
- Buku dan dokumentasi resmi: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Situs web: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
