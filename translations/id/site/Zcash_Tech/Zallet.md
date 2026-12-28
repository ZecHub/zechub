<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet adalah dompet Zcash full node yang ditulis dalam Rust. Dompet ini menggantikan dompet yang sebelumnya terintegrasi di `zcashd`. Setelah `zcashd` mencapai penghentian dukungan pada 18 Juli 2026 di ketinggian blok 3417100, tugas konsensus dan dompet dipisahkan: **Zebra** atau **Zakura** memvalidasi chain, sedangkan **Zallet** menyimpan key, memindai note, dan menyediakan JSON-RPC dompet.

Zallet saat ini berstatus **beta**. Perangkat lunak ini belum ditinjau sepenuhnya. Perubahan yang tidak kompatibel mungkin mengharuskan Anda menghapus dan membuat ulang dompet. Jangan menggunakannya sebagai kustodi produksi untuk ZEC dalam jumlah besar sebelum membaca peringatan keamanan di [The Zallet Book](https://zcash.github.io/zallet/).

---

## Ringkasan

- Zallet adalah **dompet RPC full node**, bukan dompet light client seluler dan bukan node konsensus.
- Perangkat lunak ini menggantikan bagian dompet dari `zcashd`. Bagian node-nya adalah [Zebra](/zcash-tech/zebra-full-node) atau [Zakura](/zcash-tech/zakura-node).
- Ditulis dalam **Rust**, berlisensi ganda MIT / Apache-2.0, dikelola di [zcash/zallet](https://github.com/zcash/zallet).
- Rilis terbaru yang dipublikasikan: **v0.1.0-beta.4** (2 November 2026). Rilis ini mengikuti [NU7](NU7.md) dan memerlukan `zebrad` **7.0.0 atau yang lebih baru**.
- Membaca data chain melalui satu backend, **zebra**: `ReadStateService` terhadap direktori state `zebrad` di host yang sama, serta JSON-RPC milik Zebra. Backend Zaino dihapus pada v0.1.0-beta.4.
- Menyediakan subset **JSON-RPC yang kompatibel dengan zcashd**. Beberapa metode berubah; beberapa lainnya sengaja tidak disertakan.
- Materi key selalu dienkripsi dengan **age**. Riwayat transaksi, alamat, dan viewing key tersimpan dalam bentuk teks biasa di `wallet.db`.
- Menyertakan dua binary dalam satu arsip bertanda tangan: `zallet` (peluncur) dan `zallet-zebra`. Hanya **Linux** untuk menyinkronkan dompet: belum ada backend chain yang berjalan di macOS atau Windows.
- `zallet backup` (baru di beta.4) membuat snapshot konsisten dari dompet yang sedang berjalan atau berhenti.
- Dokumentasi resmi: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Mengapa Zallet dibuat

`zcashd` menggabungkan node konsensus turunan Bitcoin Core dan dompet dalam satu proses. Desain tersebut sudah tidak digunakan lagi.

| Peran | Stack lama | Stack saat ini |
|------|-----------|---------------|
| Konsensus / P2P | `zcashd` | Zebra (`zebrad`) atau Zakura |
| Dompet / key / saldo | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Pengindeks light client | `lightwalletd` | Zaino atau `lightwalletd` |

Memisahkan dompet dari node berarti:

- Perangkat lunak node dapat diganti (Zebra atau Zakura) tanpa memindahkan key.
- Pemindaian dompet dan wewenang membelanjakan dana berada di proses yang dapat diamankan secara terpisah.
- Semantik RPC dapat berkembang menuju akun ZIP 32, Unified Address, dan PCZT, alih-alih tetap terpaku pada keterbatasan `zcashd`.

Zallet adalah dompet yang ditujukan bagi operator yang sebelumnya menjalankan `zcashd` sebagai dompet hot, backend exchange, faucet, atau dompet pembayaran penambangan.

---

## Status

Zallet berstatus **beta**.

Artinya dalam praktik:

- Perubahan yang tidak kompatibel dapat muncul di beta mana pun. Anda mungkin harus menghapus direktori data dan memulai kembali.
- Belum semua RPC dompet `zcashd` di-porting.
- Semantik beberapa metode yang sudah di-porting berbeda dari `zcashd`. Integrasi harus membaca [halaman perubahan semantik](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crate masih dikembangkan dan belum ditinjau sepenuhnya.
- Zallet **bukan** library Rust. Tidak ada jaminan jika Anda menggunakannya sebagai library.

Kirim masukan melalui [GitHub issues](https://github.com/zcash/zallet/issues/new) atau kanal `#wallet-dev` di [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Tahap stabil direncanakan setelah cakupan RPC yang dituju tersedia. Setelah itu, pemanggil diharapkan bermigrasi ke metode milik Zallet, termasuk perbedaan semantik yang telah didokumentasikan.

---

## Arsitektur

Zallet dibagi ke beberapa workspace Cargo agar setiap backend chain dapat mengikuti grafik dependensinya sendiri. Sejak v0.1.0-beta.4, hanya backend zebra yang disertakan.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Kedua binary membuka `wallet.db` yang sama. Hingga v0.1.0-beta.3, backend `zallet-zaino` juga tersedia. Jika `zallet.toml` Anda berisi `backend = "zaino"`, ubah menjadi `backend = "zebra"`. Database dompet tidak perlu dimigrasikan, dan folder `zaino` lama di direktori data dapat dihapus.

Backend zebra membaca database state milik `zebrad` secara langsung, sehingga memerlukan `zebrad` yang dibangun dengan fitur `indexer` serta direktori state-nya **di host yang sama**. Belum ada konfigurasi yang didukung untuk Zallet di satu container yang berkomunikasi melalui jaringan dengan `zebrad` di container lain, hingga backend khusus jaringan tersedia ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Penerapan umum:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet adalah **dompet full node**: perangkat ini mengharapkan node validasi lokal. Ini bukan light client. Untuk dompet light dan server compact block, lihat [Zaino](/zcash-tech/zaino) dan [Node Lightwallet](/zcash-tech/lightwallet-nodes).

Stack compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) menjalankan Zebra + Zallet bersama-sama, dengan Zaino mandiri opsional untuk light client eksternal. Image yang dipatok versinya dibuat sebelum NU7 dan Zallet beta.4: baca [Stack Z3](Z3_Stack.md) sebelum menggunakannya.

---

## Akun, alamat, dan key

Zallet dirancang berdasarkan akun ZIP 32, bukan satu akun implisit milik `zcashd`.

- Dompet dapat menyimpan **beberapa mnemonic BIP 39**. Setiap mnemonic adalah root pembelanjaan independen yang diidentifikasi oleh **fingerprint seed** (`zip32seedfp1…`).
- **Akun** diturunkan dari seed menggunakan indeks akun ZIP 32. Dalam satu instans Zallet, akun juga memiliki **UUID** lokal. Identitas akun yang portabel adalah `(seedfp, account index)`.
- Alamat adalah **Unified Address ZIP 316**, yang dihasilkan menggunakan `z_getaddressforaccount`. Satu akun dapat memiliki banyak alamat terdiferensiasi; penerima terlindungi tidak dapat ditautkan di chain.
- Spending key yang diimpor (`z_importkey`) dan alamat hanya-pantau (`z_importaddress`) menjadi akun UUID yang tidak tercakup oleh mnemonic mana pun.
- Viewing key dapat diekspor dan diimpor (`z_exportviewingkey`, `z_importviewingkey`), termasuk full viewing key terpadu dan incoming viewing key.

`getnewaddress` belum diimplementasikan. Gunakan `z_getnewaccount` dan `z_getaddressforaccount`.

Jika `keystore.require_backup` diaktifkan (bentuk migrasi dari `zcashd` milik `walletrequirebackup`), Zallet menolak menurunkan wewenang pembelanjaan baru dari mnemonic yang pencadangan salinannya belum dikonfirmasi.

---

## Enkripsi dan pencadangan

Materi key **selalu** dienkripsi. Tidak ada mode tanpa enkripsi dan tidak ada RPC `encryptwallet` — metode `zcashd` itu tidak pernah didukung sepenuhnya.

- Penyiapan membuat identitas **age**, dengan jalur default `{datadir}/encryption-identity.txt`.
- Mnemonic dan spending key yang diimpor disimpan sebagai ciphertext age di `wallet.db`.
- Bagian database lainnya **tidak** dienkripsi. Riwayat, alamat, dan viewing key dapat dibaca jika seseorang memperoleh file tersebut.
- Identitas dapat dilindungi dengan passphrase (`generate-encryption-identity -p`). Buka kunci dengan RPC `walletpassphrase`; kunci dengan `walletlock`.
- Jika file identitas atau passphrase-nya hilang, spending key tidak dapat dipulihkan. Cadangkan identitas, setiap mnemonic, dan salinan `wallet.db` apa pun yang Anda simpan secara terpisah dalam keadaan terenkripsi.

Menyalin `wallet.db` secara manual saat Zallet berjalan bukan cara pencadangan yang aman: SQLite dapat rusak. Sejak v0.1.0-beta.4, gunakan perintah [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Perintah ini menulis snapshot yang konsisten dengan transaksi dan telah diperiksa integritasnya dari dompet yang sedang berjalan atau berhenti. Jika diberi direktori, perintah ini memberi nama file `zallet-wallet-backup-<UTC time>.db` dan tidak pernah menimpa file yang sudah ada. Perintah ini akan berhenti dengan pesan kesalahan setelah sepuluh menit jika penulisan dompet terus-menerus (misalnya saat sinkronisasi awal) terus memulai ulang proses penyalinan: coba lagi nanti atau hentikan dompet terlebih dahulu. Pencadangan ini **tidak** menyertakan file identitas age. Cadangkan file itu sekali dan simpan terpisah dari cadangan database, karena siapa pun yang memiliki keduanya dapat mendekripsi key.

---

## JSON-RPC

Zallet menerapkan subset RPC dompet `zcashd` melalui HTTP dengan autentikasi Basic. Ikat ke loopback. Penggunaan jarak jauh sebaiknya melalui tunnel terenkripsi. `rpc.allow_insecure_remote_bind` tersedia dan tidak aman.

Perbedaan penting dari `zcashd`:

- Kolom saldo pada `getwalletinfo` kosong. Gunakan `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Biaya mengikuti **ZIP 317**. Tidak ada `settxfee`.
- Konstruksi pembelanjaan beralih ke **PCZT** (Transaksi Zcash yang Dibuat Sebagian, ZIP 374). RPC PCZT tersedia dalam seri beta.
- **Kunci sinkronisasi** global memblokir RPC saldo dan pembelanjaan saat dompet mengejar ketertinggalan atau pulih dari reorganisasi (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Metode yang sengaja tidak disertakan antara lain `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, dan `encryptwallet`. Penggantinya tercantum di [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Persyaratan dan masalah yang diketahui

Dari halaman buku [Zebra tentang Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Cocokkan versinya.** Zallet 0.1.0-beta.4 mengikuti NU7 dan backend `zebra`-nya memerlukan zebrad 7.0.0 atau yang lebih baru ([catatan rilis](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Beta sebelumnya (0.1.0-beta.3) membaca format database 28, yang ditulis oleh Zebra 6.x, dan tidak dapat membaca state format 29 yang ditulis oleh Zebra 7.0.0.
- **Mesin yang sama.** Zallet membaca direktori cache milik zebrad secara langsung, sehingga harus berjalan di mesin yang sama dengan zebrad. Backend jarak jauh masih sebatas usulan ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Build pengindeks.** zebrad harus dibangun dengan fitur `indexer`. Binary rilis dan image Docker yang dipublikasikan tidak menyertakannya. Tanpa fitur tersebut, Zallet akan berjalan, tetapi membaca indeks transaksi pembelanjaan yang kosong.
- **Jaga agar pengindeks tetap privat.** Layanan gRPC pengindeks tidak memiliki autentikasi. Ikat ke loopback (buku menggunakan 127.0.0.1:8230, dengan JSON-RPC pada 127.0.0.1:8232).
- **Backend.** Sejak 0.1.0-beta.4, Zebra adalah satu-satunya backend chain milik Zallet. Backend Zaino telah dihapus.

---

## Memulai

Jalur instalasi resmi (paket Debian, Docker, binary rilis) tersedia di [panduan instalasi](https://zcash.github.io/zallet/guide/installation/index.html). Arsip rilis bernama `zallet-v<version>-linux-<amd64|arm64>.tar.gz` dan berisi `zallet` serta `zallet-zebra`. Image Docker dipublikasikan sebagai `zodlinc/zallet`.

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

Arahkan `[indexer]` ke endpoint JSON-RPC lokal `zebrad` menggunakan `validator_address`. Opsi ini wajib dan tidak memiliki nilai default localhost. Backend zebra juga memerlukan `[indexer.read_state_service]` dan `zebrad` 7.0.0 atau yang lebih baru, yang dibangun dengan fitur `indexer` dan direktori state-nya berada di host yang sama, agar Zallet dapat membaca state chain secara langsung. `indexer.db_path` hanya mengonfigurasi backend Zaino yang telah dihapus: konfigurasi tersebut kini diabaikan dan disertai peringatan.

Image yang dapat direproduksi dapat dibangun dengan [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, penyimpanan image containerd, GNU Make).

---

## Migrasi dari zcashd

Simpan datadir `zcashd` lama hingga Anda memastikan saldo dan menguji pemulihan.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` hanya tersedia pada build dengan fitur `zcashd-import`. Untuk membaca `wallet.dat` diperlukan `db_dump` dari **Berkeley DB 6.2**, versi yang digunakan oleh `zcashd`.

Catatan operator langkah demi langkah: [Panduan Migrasi: zcashd ke Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Hubungan Zallet dengan perangkat lunak lain

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Jenis | Dompet RPC full node | Server yang mengutamakan transaksi terlindungi | Dompet pengguna akhir | Node konsensus | Pengindeks / pengganti lightwalletd |
| Menggantikan | Dompet `zcashd` | Bukan klona `zcashd` siap pakai | Aplikasi seluler/desktop | Node `zcashd` | `lightwalletd` |
| Memerlukan node lokal | Ya | Ya (Zebra secara default) | Tidak (light client) | Node itu sendiri | Ya |
| Kompatibilitas RPC zcashd | Dirancang sebagai jalur kompatibilitas | Hanya subset pilihan yang kecil | Tidak berlaku | Mode kompatibilitas sebagian / Zakura | API berbeda |
| Model kustodi | Operator memegang key di `wallet.db` | Server yang dapat dipulihkan dengan seed | Key di perangkat pengguna | Tanpa dompet | Tanpa key |

Zallet dan **zecd** sama-sama dapat ditempatkan di depan Zebra. Pilih Zallet jika Anda memerlukan cakupan dompet `z_*` dan jalur migrasi dari `wallet.dat`. Pilih zecd jika Anda menginginkan server yang mengutamakan transaksi terlindungi dan secara eksplisit bukan klona `zcashd`.

---

## Halaman terkait

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, dan node `zcashd` yang sudah dihentikan
- [Zebra Full Node](/zcash-tech/zebra-full-node) — backend default yang dibaca node Zallet
- [Zakura Node](/zcash-tech/zakura-node) — node validasi alternatif
- [Zaino](/zcash-tech/zaino) — pengindeks dan server light client (bukan lagi backend Zallet sejak beta.4)
- [Stack Z3](Z3_Stack.md) — stack compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — desain server dompet lain berbasis librustzcash
- [ZcashSinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing) — cara dompet terlindungi memindai chain
- [Viewing Key](/zcash-tech/viewing-keys)

## Sumber

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet di GitHub](https://github.com/zcash/zallet)
- [Rilis](https://github.com/zcash/zallet/releases) · [catatan perubahan v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Perubahan semantik JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Panduan ZecHub Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
