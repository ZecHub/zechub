<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet adalah dompet Zcash full node yang ditulis dalam Rust. Ini merupakan pengganti dompet yang dulu disertakan di dalam `zcashd`. Setelah `zcashd` mencapai penghentian End-of-Support pada 18 Juli 2026 di ketinggian blok 3417100, tugas konsensus dan dompet dipisahkan: **Zebra** atau **Zakura** memvalidasi chain, sedangkan **Zallet** menyimpan key, memindai catatan, dan menyediakan JSON-RPC dompet.

Zallet saat ini masih dalam **beta**. Perangkat lunak ini belum ditinjau sepenuhnya. Perubahan yang merusak kompatibilitas mungkin mengharuskan Anda menghapus dan membuat ulang dompet. Jangan menggunakannya sebagai kustodian produksi untuk ZEC dalam jumlah besar tanpa membaca peringatan keamanan di [The Zallet Book](https://zcash.github.io/zallet/).

---

## Ringkasan

- Zallet adalah **dompet RPC full node**, bukan dompet light client seluler dan bukan node konsensus.
- Perangkat lunak ini menggantikan bagian dompet dari `zcashd`. Bagian node adalah [Zebra](/zcash-tech/zebra-full-node) atau [Zakura](/zcash-tech/zakura-node).
- Ditulis dalam **Rust**, berlisensi ganda MIT / Apache-2.0, dan dikelola di [zcash/zallet](https://github.com/zcash/zallet).
- Rilis terbaru yang dipublikasikan: **v0.1.0-beta.4** (2 November 2026). Rilis ini mengikuti [NU7](NU7.md) dan memerlukan `zebrad` **7.0.0 atau lebih baru**.
- Membaca data chain melalui satu backend, **zebra**: `ReadStateService` terhadap direktori state `zebrad` pada host yang sama, serta JSON-RPC milik Zebra. Backend Zaino dihapus pada v0.1.0-beta.4.
- Menyediakan subset **JSON-RPC yang kompatibel dengan zcashd**. Beberapa metode berubah; beberapa lainnya sengaja tidak disertakan.
- Materi key selalu dienkripsi dengan **age**. Riwayat transaksi, alamat, dan viewing key tersimpan dalam bentuk terbuka di `wallet.db`.
- Menyertakan dua binary dalam satu arsip bertanda tangan: `zallet` (peluncur) dan `zallet-zebra`. Hanya untuk **Linux** untuk menyinkronkan dompet: belum ada backend chain yang berjalan di macOS atau Windows.
- `zallet backup` (baru di beta.4) mengambil snapshot konsisten dari dompet yang sedang berjalan atau berhenti.
- Dokumentasi resmi: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Mengapa Zallet dibuat

`zcashd` menyatukan node konsensus turunan Bitcoin Core dan dompet dalam satu proses. Desain itu sudah tidak digunakan.

| Peran | Tumpukan lama | Tumpukan saat ini |
|------|-----------|---------------|
| Konsensus / P2P | `zcashd` | Zebra (`zebrad`) atau Zakura |
| Dompet / key / saldo | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Pengindeks light client | `lightwalletd` | Zaino atau `lightwalletd` |

Memisahkan dompet dari node berarti:

- Perangkat lunak node dapat diganti (Zebra atau Zakura) tanpa memindahkan key.
- Pemindaian dompet dan kewenangan untuk membelanjakan dana berjalan dalam proses yang dapat diamankan secara terpisah.
- Semantik RPC dapat berkembang menuju akun ZIP 32, Unified Address, dan PCZT, alih-alih tetap terpaku pada keunikan `zcashd`.

Zallet adalah dompet yang ditujukan bagi operator yang sebelumnya menjalankan `zcashd` sebagai dompet hot, backend exchange, faucet, atau dompet pembayaran hasil penambangan.

---

## Status

Zallet masih dalam **beta**. Zallet v0.1.0-beta.2 (28 Juli 2026) tercantum sebagai kompatibel dengan Ironwood di pelacak dompet [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Pelacak tersebut maupun Zallet Book tidak menyebut NU7.

Dampaknya dalam praktik:

- Perubahan yang merusak kompatibilitas dapat muncul dalam beta mana pun. Anda mungkin harus menghapus direktori data dan memulai kembali.
- Belum semua RPC dompet `zcashd` di-port.
- Semantik beberapa metode yang telah di-port berbeda dari `zcashd`. Integrasi harus membaca [halaman perubahan-semantik](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Crate masih dalam pengembangan dan belum ditinjau sepenuhnya.
- Zallet **bukan** library Rust. Tidak ada jaminan jika Anda mengandalkannya sebagai library.

Kirimkan masukan melalui [GitHub issues](https://github.com/zcash/zallet/issues/new) atau kanal `#wallet-dev` di [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Tahap stabil direncanakan setelah cakupan RPC yang dimaksud tersedia. Setelah itu, pemanggil diharapkan bermigrasi ke metode milik Zallet, termasuk perbedaan semantik yang didokumentasikan.

---

## Arsitektur

Zallet dibagi ke beberapa workspace Cargo agar setiap backend chain dapat mengikuti grafik dependensinya sendiri. Sejak v0.1.0-beta.4, hanya backend zebra yang disertakan.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Kedua binary membuka `wallet.db` yang sama. Hingga v0.1.0-beta.3, backend `zallet-zaino` juga tersedia. Jika `zallet.toml` Anda menyatakan `backend = "zaino"`, ubah menjadi `backend = "zebra"`. Database dompet tidak perlu dimigrasikan, dan folder `zaino` lama di direktori data dapat dihapus.

Backend zebra membaca database state milik `zebrad` secara langsung, jadi backend ini memerlukan `zebrad` yang dibangun dengan fitur `indexer` dan direktori state-nya berada **di host yang sama**. Zallet dalam satu container yang berkomunikasi melalui jaringan dengan `zebrad` di container lain belum memiliki konfigurasi yang didukung sampai backend yang hanya menggunakan jaringan tersedia ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet adalah **dompet full node**: perangkat lunak ini mengharapkan node lokal yang memvalidasi chain. Ini bukan light client. Untuk dompet light dan server compact block, lihat [Zaino](/zcash-tech/zaino) dan [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Tumpukan compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) menjalankan Zebra + Zallet secara bersamaan, dengan Zaino mandiri opsional untuk light client eksternal. Image yang dipatok versinya dibuat sebelum NU7 dan Zallet beta.4: lihat [Z3 Stack](Z3_Stack.md) sebelum menggunakannya.

---

## Akun, alamat, dan key

Zallet dirancang berdasarkan akun ZIP 32, bukan akun implisit tunggal milik `zcashd`.

- Sebuah dompet dapat menyimpan **beberapa mnemonic BIP 39**. Setiap mnemonic merupakan akar pembelanjaan independen yang diidentifikasi dengan **sidik jari seed** (`zip32seedfp1…`).
- **Akun** diturunkan dari seed menggunakan indeks akun ZIP 32. Di dalam satu instans Zallet, akun juga memiliki **UUID** lokal. Identitas akun yang portabel adalah `(seedfp, account index)`.
- Alamat adalah **Unified Address ZIP 316**, yang dibuat dengan `z_getaddressforaccount`. Satu akun dapat memiliki banyak alamat terdiversifikasi; receiver terlindungi tidak dapat ditautkan di chain.
- Spending key yang diimpor (`z_importkey`) dan alamat hanya-pantau (`z_importaddress`) menjadi akun UUID yang tidak tercakup oleh mnemonic mana pun.
- Viewing key dapat diekspor dan diimpor (`z_exportviewingkey`, `z_importviewingkey`), termasuk full viewing key terpadu dan incoming viewing key.

`getnewaddress` belum diimplementasikan. Gunakan `z_getnewaccount` dan `z_getaddressforaccount`.

Jika `keystore.require_backup` aktif (bentuk migrasi dari `zcashd` milik `walletrequirebackup`), Zallet menolak untuk menurunkan kewenangan pembelanjaan baru dari mnemonic yang pencadangan-nya belum dikonfirmasi.

---

## Enkripsi dan pencadangan

Materi key **selalu** dienkripsi. Tidak ada mode tanpa enkripsi dan tidak ada RPC `encryptwallet` — metode `zcashd` tersebut tidak pernah didukung sepenuhnya.

- Penyiapan membuat identitas **age**, dengan jalur default `{datadir}/encryption-identity.txt`.
- Mnemonic dan spending key yang diimpor disimpan sebagai ciphertext age di `wallet.db`.
- Bagian database lainnya **tidak** dienkripsi. Riwayat, alamat, dan viewing key dapat dibaca siapa pun yang mendapatkan file tersebut.
- Identitas dapat dibungkus dengan frasa sandi (`generate-encryption-identity -p`). Buka kunci dengan RPC `walletpassphrase`; kunci dengan `walletlock`.
- Jika file identitas atau frasa sandinya hilang, spending key tidak dapat dipulihkan. Cadangkan identitas, setiap mnemonic, dan secara terpisah salinan `wallet.db` apa pun yang Anda simpan dalam keadaan terenkripsi.

Menyalin `wallet.db` secara manual saat Zallet sedang berjalan bukan cara pencadangan yang aman: SQLite dapat rusak. Sejak v0.1.0-beta.4, gunakan perintah [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Perintah ini menulis snapshot yang konsisten dengan transaksi dan telah diperiksa integritasnya dari dompet yang sedang berjalan atau berhenti. Jika diberi direktori, perintah ini memberi nama file `zallet-wallet-backup-<UTC time>.db` dan tidak pernah menimpa file yang sudah ada. Perintah ini akan berhenti dengan pesan kesalahan setelah sepuluh menit jika penulisan dompet terus-menerus (misalnya selama sinkronisasi awal) membuat proses penyalinan terus dimulai ulang: coba lagi nanti atau hentikan dompet terlebih dahulu. Pencadangan ini **tidak** menyertakan file identitas age. Cadangkan file tersebut sekali dan simpan terpisah dari pencadangan database, karena siapa pun yang memegang keduanya dapat mendekripsi key.

---

## JSON-RPC

Zallet mengimplementasikan subset RPC dompet `zcashd` melalui HTTP dengan autentikasi Basic. Ikat ke loopback. Penggunaan jarak jauh sebaiknya melalui tunnel terenkripsi. `rpc.allow_insecure_remote_bind` tersedia dan tidak aman.

Perbedaan penting dari `zcashd`:

- Field saldo pada `getwalletinfo` kosong. Gunakan `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Biaya mengikuti **ZIP 317**. Tidak ada `settxfee`.
- Pembuatan transaksi pembelanjaan beralih ke **PCZT** (Partially Created Zcash Transactions, ZIP 374). RPC PCZT telah hadir dalam seri beta.
- **Kunci sinkronisasi** global memblokir RPC saldo dan pembelanjaan saat dompet sedang mengejar ketertinggalan atau pulih dari reorganisasi chain (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Metode yang sengaja tidak disertakan mencakup `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet`, dan `encryptwallet`. Penggantinya tercantum di [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Persyaratan dan masalah yang diketahui

Dari halaman buku [Zebra tentang Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Sesuaikan versinya.** Zallet 0.1.0-beta.3 membaca format database 28, yang ditulis oleh Zebra 6.x. Zebra 7.0.0 menulis format 29, sehingga backend `zebra` pada beta.3 tidak dapat membaca state-nya (panduan peningkatan Zebra menyatakan bahwa backend `zaino` tidak terdampak). NU7 memerlukan Zebra 7.0.0 atau lebih baru, jadi periksa catatan rilis Zallet untuk mengetahui versi Zebra yang didukung sebelum meningkatkan salah satunya.
- **Gunakan mesin yang sama.** Zallet membaca direktori cache zebrad secara langsung, sehingga harus berjalan di mesin yang sama dengan zebrad. Backend jarak jauh masih berupa proposal ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Build pengindeks.** zebrad harus dibangun dengan fitur `indexer`. Binary rilis dan image Docker yang dipublikasikan tidak menyertakan fitur tersebut. Tanpanya, Zallet dapat dijalankan, tetapi membaca indeks transaksi pembelanjaan yang kosong.
- **Jaga agar pengindeks tetap privat.** Layanan gRPC pengindeks tidak memiliki autentikasi. Ikat layanan tersebut ke loopback (buku menggunakan 127.0.0.1:8230, dengan JSON-RPC di 127.0.0.1:8232).
- **Backend.** Buku menyatakan bahwa mulai rilis setelah beta.3, Zebra menjadi satu-satunya backend chain Zallet. Backend Zaino yang dijelaskan di bawah berlaku untuk beta.3 dan versi sebelumnya.

---

## Memulai

Jalur instalasi resmi (paket Debian, Docker, binary rilis) tersedia di [panduan instalasi](https://zcash.github.io/zallet/guide/installation/index.html). Arsip rilis bernama `zallet-v<version>-linux-<amd64|arm64>.tar.gz` dan berisi `zallet` dan `zallet-zebra`. Image Docker dipublikasikan sebagai `zodlinc/zallet`.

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

Arahkan `[indexer]` ke endpoint JSON-RPC `zebrad` lokal dengan `validator_address`. Parameter ini wajib dan tidak memiliki nilai default localhost. Backend zebra juga memerlukan `[indexer.read_state_service]` dan `zebrad` 7.0.0 atau lebih baru yang dibangun dengan fitur `indexer`, dengan direktori state di host yang sama, agar Zallet dapat membaca state chain secara langsung. `indexer.db_path` hanya mengonfigurasi backend Zaino yang telah dihapus: kini pengaturan tersebut diabaikan dengan peringatan.

Image yang dapat direproduksi dapat dibangun dengan [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd image store, GNU Make).

---

## Bermigrasi dari zcashd

Simpan datadir `zcashd` yang lama sampai Anda memastikan saldo dan menguji pemulihan.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` hanya tersedia pada build dengan fitur `zcashd-import`. Untuk membaca `wallet.dat`, diperlukan `db_dump` dari **Berkeley DB 6.2**, versi yang digunakan oleh `zcashd`.

Catatan operator langkah demi langkah: [Migration Guide: zcashd ke Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Hubungan Zallet dengan perangkat lunak lain

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Jenis | Dompet RPC full node | Server yang mengutamakan alamat terlindungi | Dompet pengguna akhir | Node konsensus | Pengindeks / pengganti lightwalletd |
| Menggantikan | Dompet `zcashd` | Bukan tiruan `zcashd` yang dapat langsung menggantikan | Aplikasi seluler/desktop | Node `zcashd` | `lightwalletd` |
| Memerlukan node lokal | Ya | Ya (Zebra secara default) | Tidak (light client) | Node itu sendiri | Ya |
| Kompatibilitas RPC zcashd | Dirancang sebagai jalur kompatibel | Hanya subset kecil yang dipilih | T/A | Parsial / mode kompatibilitas Zakura | API berbeda |
| Model kustodi | Operator memegang key di `wallet.db` | Server yang dapat dipulihkan dari seed | Key di perangkat pengguna | Tanpa dompet | Tanpa key |

Zallet dan **zecd** sama-sama dapat ditempatkan di depan Zebra. Pilih Zallet saat Anda memerlukan antarmuka dompet `z_*` dan jalur migrasi dari `wallet.dat`. Pilih zecd jika Anda menginginkan server yang mengutamakan alamat terlindungi dan secara tegas bukan tiruan `zcashd`.

Ada produk konsumen terpisah di [zallet.io](https://www.zallet.io/) yang menggunakan kembali nama tersebut. Aplikasi itu bukan proyek ini.

---

## Halaman terkait

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura, dan node `zcashd` yang sudah dihentikan
- [Zebra Full Node](/zcash-tech/zebra-full-node) — node yang dibaca oleh backend default Zallet
- [Zakura Node](/zcash-tech/zakura-node) — node alternatif yang memvalidasi
- [Zaino](/zcash-tech/zaino) — pengindeks dan server light client (tidak lagi menjadi backend Zallet sejak beta.4)
- [Z3 Stack](Z3_Stack.md) — tumpukan compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — desain server dompet lain di librustzcash
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — cara dompet terlindungi memindai chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Sumber daya

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet di GitHub](https://github.com/zcash/zallet)
- [Rilis](https://github.com/zcash/zallet/releases) · [catatan perubahan v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantik JSON-RPC yang diubah](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub panduan Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (tumpukan compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
