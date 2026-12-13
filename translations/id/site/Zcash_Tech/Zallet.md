<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet adalah dompet Zcash full node yang ditulis dalam Rust. Dompet ini menggantikan dompet yang sebelumnya disertakan dalam `zcashd`. Setelah `zcashd` mencapai penghentian dukungan pada 18 Juli 2026 di ketinggian blok 3417100, tugas konsensus dan dompet dipisahkan: **Zebra** atau **Zakura** memvalidasi chain, sedangkan **Zallet** menyimpan key, memindai catatan, dan menyediakan JSON-RPC dompet.

Zallet saat ini masih dalam **beta**. Perangkat lunak ini belum ditinjau sepenuhnya. Perubahan yang tidak kompatibel mungkin mengharuskan Anda menghapus dan membuat ulang dompet. Jangan menggunakannya sebagai kustodi produksi untuk ZEC dalam jumlah besar tanpa membaca peringatan keamanan di [Buku Zallet](https://zcash.github.io/zallet/).

---

## TL;DR

- Zallet adalah **dompet RPC full node**, bukan dompet light seluler dan bukan node konsensus.
- Perangkat ini menggantikan bagian dompet dari `zcashd`. Bagian node-nya adalah [Zebra](/zcash-tech/zebra-full-node) atau [Zakura](/zcash-tech/zakura-node).
- Ditulis dalam **Rust**, berlisensi ganda MIT / Apache-2.0, dan dikembangkan di [zcash/zallet](https://github.com/zcash/zallet).
- Rilis terbaru yang diterbitkan: **v0.1.0-beta.4** (2 November 2026). Rilis ini mengikuti [NU7](NU7.md) dan memerlukan `zebrad` **7.0.0 atau yang lebih baru**.
- Membaca data chain melalui satu backend, yaitu **zebra**: `ReadStateService` terhadap direktori state `zebrad` pada host yang sama, serta JSON-RPC milik Zebra. Backend Zaino dihapus pada v0.1.0-beta.4.
- Menyediakan subset **JSON-RPC yang kompatibel dengan zcashd**. Beberapa metode berubah; beberapa lainnya sengaja tidak disertakan.
- Materi key selalu dienkripsi dengan **age**. Riwayat transaksi, alamat, dan viewing key disimpan dalam bentuk teks biasa di `wallet.db`.
- Menyediakan dua binary dalam satu arsip bertanda tangan: `zallet` (peluncur) dan `zallet-zebra`. **Hanya Linux** yang dapat digunakan untuk menyinkronkan dompet: belum ada backend chain yang berjalan di macOS atau Windows.
- `zallet backup` (baru di beta.4) mengambil snapshot konsisten dari dompet yang sedang berjalan atau berhenti.
- Dokumentasi resmi: [Buku Zallet](https://zcash.github.io/zallet/).

---

## Alasan Zallet dibuat

`zcashd` menggabungkan node konsensus turunan Bitcoin Core dan dompet dalam satu proses. Desain tersebut sudah tidak digunakan lagi.

| Peran | Stack lama | Stack saat ini |
|------|-----------|---------------|
| Konsensus / P2P | `zcashd` | Zebra (`zebrad`) atau Zakura |
| Dompet / key / saldo | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Pengindeks light client | `lightwalletd` | Zaino atau `lightwalletd` |

Memisahkan dompet dari node berarti:

- Perangkat lunak node dapat diganti (Zebra atau Zakura) tanpa memindahkan key.
- Pemindaian dompet dan otoritas pembelanjaan berada dalam proses yang dapat diamankan secara terpisah.
- Semantik RPC dapat berkembang ke arah akun ZIP 32, Unified Address, dan PCZT, alih-alih tetap terpaku pada kekhasan `zcashd`.

Zallet adalah dompet yang ditujukan bagi operator yang sebelumnya menjalankan `zcashd` sebagai dompet hot, backend exchange, faucet, atau dompet pembayaran penambangan.

---

## Status

Zallet masih dalam **beta**. Zallet v0.1.0-beta.2 (28 Juli 2026) tercantum sebagai kompatibel dengan Ironwood di pelacak dompet [Zcash Forum Komunitas](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Pelacak tersebut maupun Buku Zallet tidak menyebut NU7.

Artinya dalam praktik:

- Perubahan yang tidak kompatibel dapat muncul dalam beta mana pun. Anda mungkin harus menghapus direktori data dan memulai kembali.
- Belum semua RPC dompet `zcashd` di-porting.
- Semantik beberapa metode yang di-porting berbeda dari `zcashd`. Integrasi harus membaca halaman [semantik yang diubah](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crate masih dalam pengembangan dan belum ditinjau sepenuhnya.
- Zallet **bukan** library Rust. Tidak ada jaminan jika Anda mengandalkannya sebagai library.

Kirim masukan melalui issue [GitHub](https://github.com/zcash/zallet/issues/new) atau kanal `#wallet-dev` di [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Tahap stabil berikutnya direncanakan setelah antarmuka RPC yang dimaksud tersedia. Setelah itu, pemanggil diharapkan bermigrasi ke metode milik Zallet, termasuk perbedaan semantik yang telah didokumentasikan.

---

## Arsitektur

Zallet dibagi ke beberapa workspace Cargo agar setiap backend chain dapat mengikuti graf dependensinya sendiri. Sejak v0.1.0-beta.4, hanya backend zebra yang disertakan.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Kedua binary membuka `wallet.db` yang sama. Hingga v0.1.0-beta.3, tersedia juga backend `zallet-zaino`. Jika `zallet.toml` Anda berisi `backend = "zaino"`, ubah menjadi `backend = "zebra"`. Database dompet tidak perlu dimigrasikan, dan folder `zaino` lama di direktori data dapat dihapus.

Backend zebra membaca database state milik `zebrad` secara langsung, sehingga memerlukan `zebrad` yang dibangun dengan fitur `indexer` serta direktori state-nya **di host yang sama**. Zallet dalam satu container yang terhubung melalui jaringan ke `zebrad` dalam container lain belum memiliki konfigurasi yang didukung sampai backend yang hanya menggunakan jaringan tersedia ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Penerapan yang umum:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet adalah **dompet full node**: perangkat ini mengharapkan node lokal yang memvalidasi. Ini bukan light client. Untuk dompet light dan server compact block, lihat [Zaino](/zcash-tech/zaino) dan [Node Lightwallet](/zcash-tech/lightwallet-nodes).

Stack compose Zcash Foundation[Z3](https://github.com/ZcashFoundation/z3) menjalankan Zebra + Zallet secara bersamaan, dengan Zaino mandiri opsional untuk light client eksternal. Image yang dipatok versinya dibuat sebelum NU7 dan Zallet beta.4: baca [Stack Z3](Z3_Stack.md) sebelum menggunakannya.

---

## Akun, alamat, dan key

Zallet dirancang berdasarkan akun ZIP 32, bukan satu akun implisit milik `zcashd`.

- Dompet dapat menyimpan **beberapa mnemonic BIP 39**. Setiap mnemonic adalah akar pembelanjaan independen yang diidentifikasi dengan **fingerprint seed** (`zip32seedfp1…`).
- **Akun** diturunkan dari seed menggunakan indeks akun ZIP 32. Dalam satu instans Zallet, akun juga memiliki **UUID** lokal. Identitas akun yang portabel adalah `(seedfp, account index)`.
- Alamat merupakan **Unified Address ZIP 316**, yang dibuat dengan `z_getaddressforaccount`. Satu akun dapat memiliki banyak alamat terdiversifikasi; receiver terlindungi tidak dapat ditautkan di chain.
- Spending key yang diimpor (`z_importkey`) dan alamat hanya-pantau (`z_importaddress`) menjadi akun UUID yang tidak tercakup oleh mnemonic mana pun.
- Viewing key dapat diekspor dan diimpor (`z_exportviewingkey`, `z_importviewingkey`), termasuk unified full viewing key dan incoming viewing key.

`getnewaddress` belum diimplementasikan. Gunakan `z_getnewaccount` dan `z_getaddressforaccount`.

Jika `keystore.require_backup` diaktifkan (bentuk migrasi dari `zcashd` milik `walletrequirebackup`), Zallet menolak penurunan otoritas pembelanjaan baru dari mnemonic yang pencadangannya belum dikonfirmasi.

---

## Enkripsi dan pencadangan

Materi key **selalu** dienkripsi. Tidak ada mode tanpa enkripsi dan tidak ada RPC `encryptwallet` — metode `zcashd` tersebut tidak pernah didukung sepenuhnya.

- Penyiapan membuat identitas **age**, dengan jalur default `{datadir}/encryption-identity.txt`.
- Mnemonic dan spending key yang diimpor disimpan sebagai ciphertext age di `wallet.db`.
- Bagian database lainnya **tidak** dienkripsi. Riwayat, alamat, dan viewing key dapat dibaca jika seseorang mendapatkan file tersebut.
- Identitas dapat dilindungi dengan passphrase (`generate-encryption-identity -p`). Buka kunci dengan RPC `walletpassphrase`; kunci dengan `walletlock`.
- Jika file identitas atau passphrase-nya hilang, spending key tidak dapat dipulihkan. Cadangkan identitas dan setiap mnemonic, serta (secara terpisah dalam keadaan terenkripsi) setiap salinan `wallet.db` yang Anda simpan.

Menyalin `wallet.db` secara manual saat Zallet berjalan bukanlah cara pencadangan yang aman: SQLite dapat mengalami kerusakan. Sejak v0.1.0-beta.4, gunakan perintah [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Perintah ini menulis snapshot konsisten terhadap transaksi dan telah diperiksa integritasnya dari dompet yang sedang berjalan atau berhenti. Jika diberi direktori, perintah ini menamai file `zallet-wallet-backup-<UTC time>.db` dan tidak pernah menimpa file yang sudah ada. Perintah ini akan berhenti dengan pesan kesalahan setelah sepuluh menit jika penulisan dompet yang terus berlangsung (misalnya saat sinkronisasi awal) berulang kali memulai ulang proses penyalinan: coba lagi nanti atau hentikan dompet terlebih dahulu. Pencadangan ini **tidak** menyertakan file identitas age. Cadangkan file tersebut satu kali dan simpan terpisah dari pencadangan database, karena siapa pun yang memiliki keduanya dapat mendekripsi key.

---

## JSON-RPC

Zallet mengimplementasikan subset RPC dompet `zcashd` melalui HTTP dengan autentikasi Basic. Ikat ke loopback. Penggunaan jarak jauh sebaiknya dilakukan melalui tunnel terenkripsi. `rpc.allow_insecure_remote_bind` tersedia dan tidak aman.

Perbedaan penting dari `zcashd`:

- Kolom saldo pada `getwalletinfo` kosong. Gunakan `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Biaya mengikuti **ZIP 317**. Tidak ada `settxfee`.
- Pembuatan pembelanjaan beralih menggunakan **PCZT** (Transaksi Zcash yang Dibuat Sebagian, ZIP 374). RPC PCZT hadir dalam rangkaian beta.
- **Kunci sinkronisasi** global memblokir RPC saldo dan pembelanjaan saat dompet mengejar ketertinggalan atau pulih dari reorganisasi (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Metode yang sengaja tidak disertakan mencakup `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, dan `encryptwallet`. Penggantinya tercantum dalam Buku [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Persyaratan dan masalah yang diketahui

Dari halaman buku [Zebra tentang Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Cocokkan versinya.** Zallet 0.1.0-beta.3 membaca format database 28, yang ditulis oleh Zebra 6.x. Zebra 7.0.0 menulis format 29, sehingga backend `zebra` beta.3 tidak dapat membaca state-nya (panduan peningkatan Zebra menyebutkan bahwa backend `zaino` tidak terdampak). NU7 memerlukan Zebra 7.0.0 atau yang lebih baru, jadi periksa catatan rilis Zallet untuk mengetahui versi Zebra yang didukung sebelum meningkatkan salah satunya.
- **Mesin yang sama.** Zallet membaca direktori cache zebrad secara langsung, jadi harus dijalankan di mesin yang sama dengan zebrad. Backend jarak jauh baru sebatas usulan ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Build pengindeks.** zebrad harus dibangun dengan fitur `indexer`. Binary rilis dan image Docker yang diterbitkan tidak menyertakannya. Tanpa fitur tersebut, Zallet akan berjalan, tetapi membaca indeks transaksi pembelanjaan yang kosong.
- **Jaga kerahasiaan pengindeks.** Layanan gRPC pengindeks tidak memiliki autentikasi. Ikat ke loopback (buku menggunakan 127.0.0.1:8230, dengan JSON-RPC di 127.0.0.1:8232).
- **Backend.** Buku menyebutkan bahwa mulai rilis setelah beta.3, Zebra menjadi satu-satunya backend chain Zallet. Backend Zaino yang dijelaskan di bawah berlaku untuk beta.3 dan versi sebelumnya.

---

## Memulai

Cara pemasangan resmi (paket Debian, Docker, binary rilis) tersedia dalam [panduan pemasangan](https://zcash.github.io/zallet/guide/installation/index.html). Arsip rilis diberi nama `zallet-v<version>-linux-<amd64|arm64>.tar.gz` dan berisi `zallet` serta `zallet-zebra`. Image Docker diterbitkan sebagai `zodlinc/zallet`.

Alur minimal untuk membuat dompet baru:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Arahkan `[indexer]` ke endpoint JSON-RPC `zebrad` lokal menggunakan `validator_address`. Opsi ini wajib dan tidak memiliki nilai default localhost. Backend zebra juga memerlukan `[indexer.read_state_service]` dan `zebrad` 7.0.0 atau yang lebih baru, yang dibangun dengan fitur `indexer`, dengan direktori state di host yang sama agar Zallet dapat membaca state chain secara langsung. `indexer.db_path` hanya mengonfigurasi backend Zaino yang telah dihapus: sekarang opsi itu diabaikan dengan peringatan.

Image yang dapat dibuat ulang dapat dibangun dengan [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, penyimpanan image containerd, GNU Make).

---

## Migrasi dari zcashd

Simpan datadir `zcashd` lama sampai Anda memastikan saldo dan menguji pemulihan.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` hanya tersedia pada build dengan fitur `zcashd-import`. Untuk membaca `wallet.dat`, diperlukan `db_dump` dari **Berkeley DB 6.2**, versi yang digunakan oleh `zcashd`.

Catatan operator langkah demi langkah: [Panduan Migrasi: zcashd ke Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Hubungan Zallet dengan perangkat lunak lain

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Fungsinya | Dompet RPC full node | Server yang mengutamakan terlindungi | Dompet pengguna akhir | Node konsensus | Pengindeks / pengganti lightwalletd |
| Menggantikan | Dompet `zcashd` | Bukan klon `zcashd` yang dapat langsung menggantikan | Aplikasi seluler/desktop | Node `zcashd` | `lightwalletd` |
| Memerlukan node lokal | Ya | Ya (Zebra secara default) | Tidak (light client) | Node itu sendiri | Ya |
| Kompatibilitas RPC zcashd | Dirancang sebagai jalur kompatibilitas | Hanya subset kecil yang dipilih | T/A | Kompatibilitas parsial / mode kompatibilitas Zakura | API berbeda |
| Model kustodi | Operator menyimpan key di `wallet.db` | Server yang dapat dipulihkan dengan seed | Key di perangkat pengguna | Tidak ada dompet | Tidak ada key |

Zallet dan **zecd** dapat sama-sama ditempatkan di depan Zebra. Pilih Zallet jika Anda memerlukan antarmuka dompet `z_*` dan jalur migrasi dari `wallet.dat`. Pilih zecd jika Anda menginginkan server yang mengutamakan terlindungi dan secara eksplisit *bukan* klon `zcashd`.

Ada produk konsumen terpisah di [zallet.io](https://www.zallet.io/) yang menggunakan kembali nama tersebut. Aplikasi itu bukan proyek ini.

---

## Halaman terkait

- [Full Node](/zcash-tech/full-nodes) — Zebra, Zakura, dan node `zcashd` yang sudah dihentikan
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node yang direktori backend default-nya dibaca oleh Zallet
- [Zakura Node](/zcash-tech/zakura-node) — node validasi alternatif
- [Zaino](/zcash-tech/zaino) — pengindeks dan server light client (tidak lagi menjadi backend Zallet sejak beta.4)
- [Stack Z3](Z3_Stack.md) — stack compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — desain server dompet lain di librustzcash
- [ZcashPenyinkronan Dompet](/zcash-tech/zcash-wallet-syncing) — cara dompet terlindungi memindai chain
- [Viewing Key](/zcash-tech/viewing-keys)

## Sumber daya

- [Buku Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet di GitHub](https://github.com/zcash/zallet)
- [Rilis](https://github.com/zcash/zallet/releases) · [Catatan perubahan v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantik JSON-RPC yang diubah](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Panduan migrasi ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Panduan ZecHub Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
