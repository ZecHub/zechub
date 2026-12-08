<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Node

Zakura adalah implementasi full node yang gratis dan open-source untuk Zcash, dibangun untuk skala besar. Di-fork dari [Zebra](/zcash-tech/zebra-full-node) dan dikembangkan melalui kolaborasi antara **Valar Group** dan **Project Tachyon**, Zakura menghadirkan sinkronisasi yang jauh lebih cepat, block pruning native, dan lapisan kompatibilitas untuk peralatan `zcashd` lama. Versi 1.0.0 dirilis pada 15 Juli 2026, dan versi 1.7.0 (22 Oktober 2026) menambahkan dukungan NU7. Rilis baru sering muncul, jadi periksa [Zakura rilis](https://github.com/zakura-core/zakura/releases) untuk versi terkini. Rilis telah datang dengan cepat sejak itu: 1.7.0 (22 Oktober 2026) mengaktifkan NU7 di Mainnet, dan seri 1.8 menyusul pada November.

---

## TL;DR

- Zakura adalah full node Zcash yang ditulis dalam Rust, di-fork dari Zebra dan kompatibel secara konsensus dengannya.
- NU7 diaktifkan pada 6 November 2026. Node Mainnet memerlukan Zakura 1.7.0 atau lebih baru, atau Zebra 7.0.0 atau lebih baru.
- Block pruning native dan snapshot yang dipublikasikan memangkas penggunaan disk dan waktu sinkronisasi, menurut angka proyek sendiri.
- Mode kompatibilitas opsional mereproduksi antarmuka RPC zcashd lama.
- Transport P2P eksperimental nonaktif secara default dan belum diperkuat untuk produksi.

---

## Apa itu Zakura?

Zakura adalah full node Zcash yang dirancang dari awal agar siap produksi pada skala besar. Meskipun memiliki kompatibilitas konsensus dengan Zebra — artinya ia memvalidasi dan mengikuti aturan protokol Zcash yang sama — Zakura memperkenalkan peningkatan rekayasa yang signifikan yang bertujuan menurunkan hambatan untuk menjalankan full node Zcash.

Proyek ini adalah upaya bersama antara **Project Tachyon** (dipimpin oleh Sean Bowe, salah satu insinyur kriptografi awal Zcash) dan **Valar Group** (dipimpin oleh Dev Ojha). Bersama-sama mereka berfokus pada peningkatan protokol Zcash generasi berikutnya, dan Zakura berfungsi sebagai node referensi untuk pekerjaan itu.

---

## Fitur Utama

### Sinkronisasi Rantai 5× Lebih Cepat

Zakura mencapai sinkronisasi blockchain sekitar 5× lebih cepat dibandingkan Zebra. Hal ini membuatnya jauh lebih praktis bagi operator yang perlu menjalankan node dengan cepat atau pulih dari downtime.

### Bootstrap Snapshot

Zakura mempublikasikan snapshot rantai yang sudah dibuat sebelumnya yang mengurangi waktu sinkronisasi awal. Waktu di bawah ini adalah angka dari proyek sendiri:

| Metode Bootstrap | Waktu |
|-----------------|------|
| Snapshot arsip | ~37 menit |
| Snapshot pruned | **Di bawah 2 menit** |
| Zebra (full sync) | ~20 jam |

Snapshot pruned berukuran sekitar **11 GB**, memungkinkan bootstrap node **680× lebih cepat** dibandingkan sinkronisasi dari genesis.

### Block Pruning Native

Zakura mendukung block pruning yang dapat dikonfigurasi, memungkinkan operator node menentukan berapa banyak riwayat rantai yang disimpan. Hal ini membuatnya praktis untuk menjalankan full node pada perangkat keras dengan penyimpanan terbatas — berguna bagi validator, developer, dan penyedia infrastruktur yang tidak memerlukan seluruh riwayat rantai.

### Mode Kompatibilitas RPC zcashd

Zakura menyertakan mode kompatibilitas yang mereproduksi antarmuka JSON-RPC `zcashd` lama. Dompet, exchange, dan integrasi yang ada yang bergantung pada RPC `zcashd` dapat beralih ke Zakura tanpa memerlukan perubahan kode.

### Lapisan Transport P2P Eksperimental

Zakura hadir dengan lapisan transport peer-to-peer generasi berikutnya, saat ini **dinonaktifkan secara default**. Saat diaktifkan, ia menargetkan:

- Propagasi block kasus terburuk di bawah 500 ms di seluruh jaringan
- Agregasi mempool untuk relay transaksi yang lebih efisien

README memperingatkan bahwa lapisan ini memiliki risiko denial-of-service yang diketahui dan belum diperkuat untuk produksi. Pada versi 1.7.0, ia beralih ke transport QUIC yang dimiliki Zakura (`zakura-quic`), dan rilis sebelumnya hanya terhubung dengannya melalui protokol Zcash lama.

Lapisan ini merupakan pratinjau peningkatan tingkat jaringan Zcash di masa depan yang sedang dikembangkan di bawah Project Tachyon.

### NU7 dan Ironwood

Zakura kompatibel dengan Ironwood (NU6.3), yang diaktifkan di mainnet pada 28 Juli 2026. Versi 1.7.0, yang dirilis pada 22 Oktober 2026, mengaktifkan NU7 di mainnet pada block 3.543.405. Menurut catatan rilis, rilis lama sengaja berhenti sebelum NU7, dan sidecar yang kompatibel dengan zcashd lama berhenti mengikuti rantai saat NU7 aktif. Akhir dukungan Mainnet untuk lini rilis sebelumnya adalah block 3.640.098, yang diperkirakan pada 4 Desember 2026 (UTC).

#### Upgrade ke 1.7.0

Catatan rilis mencantumkan perubahan yang dapat menghentikan node saat memulai. Periksa sebelum melakukan upgrade:

- `nat_traversal = true` dan `qlog_dir` di bawah `[network.zakura]` kini gagal saat startup. Atur `nat_traversal` ke false atau hapus.
- `tracing.endpoint_addr` dihapus. Atur `tracing.filter` sebelum startup sebagai gantinya.
- Durasi dalam minggu, bulan atau tahun ditolak. Tulis dalam hari atau satuan yang lebih kecil.
- Array TOML yang digunakan sebagai bagian konfigurasi, seperti `rpc = []`, ditolak.
- Target log berubah dari `iroh` menjadi `zakura_quic`, jadi perbarui filter tracing.
- Basis data pruned tidak lagi menyimpan indeks alamat transparan dan spender. Kueri saldo alamat, UTXO, dan riwayat kemudian mengembalikan error tidak tersedia yang eksplisit. Upgrade basis data berjalan di tempat, dan binary lama tidak dapat membuka state yang telah di-upgrade.

Sumber: [Zakura catatan rilis v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: Kriptografi Dompet yang Lebih Cepat

Pada Agustus 2026, tim Zakura merilis Zakura Common, serangkaian fork yang dipercepat dari pustaka kriptografi yang diandalkan oleh dompet dan node Zcash. Zakura beralih ke stack baru pada versi 1.3.0, dan Vizor Wallet termasuk di antara dompet pertama yang mengintegrasikannya.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Menurut benchmark Zakura sendiri:

| Operasi | Percepatan |
|--|--|
| Pembuatan proof di perangkat seluler | lebih dari 14× (desktop: lebih dari 5×) |
| Hashing Sinsemilla | lebih dari 21× |
| Verifikasi zk-SNARK | 4–8× |
| Dekripsi uji coba | lebih dari 1,5× |

Bagi pengguna, perubahan yang paling terlihat adalah waktu tunggu. Membangun transaksi privat dulunya memakan waktu lebih dari tiga detik bagi dompet. Dengan Zakura Common, ini bisa memakan waktu di bawah 200 ms dalam banyak kasus. Ini adalah waktu yang dihabiskan perangkat Anda untuk menyiapkan transaksi, bukan waktu yang dibutuhkan jaringan untuk mengonfirmasinya.

---

## Bagaimana Zakura Berhubungan dengan Node Zcash Lainnya

Perbandingan di bawah ini mengikuti deskripsi proyek Zakura sendiri tentang node-node tersebut.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Bahasa | C++ (di-fork dari Bitcoin) | Rust | Rust (di-fork dari Zebra) |
| Status | Usang | Aktif | Aktif (v1.0.0 Jul 2026; v1.8.8 Nov 2026) |
| Kecepatan sinkronisasi | Dasar | Referensi | Hampir 5× lebih cepat (angka proyek) |
| Block pruning | Tidak | Tidak | Ya |
| Bootstrap snapshot | Tidak | Tidak | Ya (kurang dari 2 menit) |
| P2P eksperimental | Tidak | Tidak | Ya (opt-in) |

---

## Memulai

Opsi unduhan, snapshot, dan dokumentasi konfigurasi tersedia di:

- **Panduan unduh & penyiapan:** [zakura.com/download](https://zakura.com/download/)
- **Snapshot rantai:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Kode sumber:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Catatan rilis:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Melayani Dompet Ringan

Zakura bukan server dompet ringan. Ia tidak mengimplementasikan `CompactTxStreamer`, protokol gRPC yang digunakan dompet ringan seperti Zodl (sebelumnya Zashi), sehingga dompet tidak dapat terhubung langsung ke `zakurad`. Untuk melayani dompet ringan, jalankan salah satu dari ini di depannya:

- [Zaino](/zcash-tech/zaino) (lebih disukai)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), indexer dan server dompet ringan milik Zcash Labs, yang membaca rantai dari node Zakura, baik yang disematkan dalam prosesnya sendiri maupun yang remote melalui JSON-RPC

gRPC indexer milik Zakura sendiri (`indexer_listen_addr` di bagian `[rpc]`, nonaktif secara default) adalah antarmuka terpisah: stream block, mempool, dan chain-tip untuk perangkat lunak tepercaya yang Anda jalankan sendiri, bukan protokol dompet ringan. Plaintext hanya diizinkan pada loopback, dan alamat lain apa pun memerlukan mutual TLS ([referensi konfigurasi](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Sebelum Anda Menjalankannya

Beberapa hal dari catatan rilis 1.8 yang sering menjebak operator:

- **Rilis kedaluwarsa.** Setiap rilis Zakura memiliki ketinggian akhir dukungan, dan node Mainnet yang menjalankannya berhenti pada block tersebut. Rilis 1.8.x "Didukung di Mainnet hingga block 3.643.309, sekitar 3 Desember 2026", dengan peringatan upgrade sekitar tiga hari sebelumnya ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Periksa rilis terbaru sebelum tanggal itu, dan jangan mematok versi lama di skrip atau template deployment tanpa rencana untuk memperbaruinya.
- **Persyaratan CPU x86-64 sejak 1.8.0.** Binary rilis dan image Docker menggunakan instruksi BMI2/ADX, yang berarti Intel Broadwell, AMD Zen atau lebih baru. Pada CPU lama, `zakurad` keluar saat startup dengan error yang menyebutkan ekstensi yang hilang. Bangun dari sumber dengan `--features portable` untuk menjalankannya di mesin tersebut ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Config yang dihasilkan lama dan P2P native.** `zakurad generate` dulunya menulis `peer_memory_budget_bytes = 8589934592` (8 GiB). Sejak 1.8.3, itu hanya mengizinkan sekitar setengah jumlah koneksi P2P native, dan 4 GiB atau kurang tidak akan memulai node yang menjalankan P2P native. Naikkan `[network.zakura] peer_memory_budget_bytes` menjadi setidaknya 15 GiB, atau hapus baris tersebut untuk menggunakan default 15 GiB yang baru ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Alat state dipindahkan ke `zakurad`.** Sejak 1.8.3, binary `zakura-prune-state` dan `zakura-rollback-state` yang berdiri sendiri tidak lagi disertakan, termasuk di Docker. Gunakan `zakurad prune-state` dan `zakurad rollback-state` sebagai gantinya. Keduanya menerima argumen yang sama tetapi memuat `zakura.toml`, jadi berikan `--cache-dir` untuk menunjuk ke direktori state tertentu.

---

## Halaman Terkait

- [Zebra Full Node](Zebra_Full_Node.md) — full node Zcash upstream yang menjadi asal fork Zakura
- [Zaino Indexer](Zaino.md) — indexer berbasis Rust yang membaca data rantai dari validator Zebra
- [Full Node](/zcash-tech/full-nodes) — ikhtisar opsi full node Zcash
- [Node Lightwallet](Lightwallet_Nodes.md) — alternatif klien ringan

## Sumber Daya

- [Memperkenalkan Zakura — pengumuman](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura Situs Web](https://zakura.com/)
- [Zakura di X/Twitter](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Pengumuman Common](https://zakura.com/announcements/zakura-common/)
