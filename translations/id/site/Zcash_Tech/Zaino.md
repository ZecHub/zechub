<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Pengindeks

## Ringkasan

* **Zebra** memvalidasi chain Zcash.
* **Zaino** mengindeks data chain Zebra dan menyediakan API untuk klien.
* **Zallet** adalah komponen dompet dalam stack Z3. Dalam konfigurasi Z3 default, Zallet berkomunikasi langsung dengan Zebra dan tidak memerlukan layanan Zaino mandiri.
* Layanan Zaino mandiri berguna ketika operator memerlukan endpoint gRPC yang kompatibel dengan lightwalletd, proxy JSON-RPC, atau infrastruktur untuk dompet ringan, penjelajah, faucet, dan layanan serupa.
* Zaino menambahkan dukungan Ironwood (NU6.3) pada versi 0.6.0. NU7 tidak disebutkan dalam catatan rilisnya, jadi periksa rilis terbaru sebelum menjalankannya.

## Penjelasan Inti

Zaino adalah pengindeks Rust untuk blockchain Zcash. Pengindeks ini membaca data chain dari full node Zebra. Pengindeks ini menyediakan data yang dibutuhkan dompet, penjelajah, faucet, dan layanan lainnya, tanpa membebankan tanggung jawab atas setiap indeks yang digunakan klien kepada Zebra.

### Fungsi Zaino

Zaino berada di antara Zebra dan perangkat lunak klien. Zebra adalah node konsensus: node ini mengunduh, memverifikasi, dan mengikuti blockchain Zcash. Zaino menggunakan Zebra sebagai sumber data chain, lalu menyiapkan tampilan terindeks yang dapat dikueri secara efisien oleh aplikasi klien.

Pemisahan ini memperjelas peran setiap komponen:

| Komponen | Peran |
|:--|:--|
| Zebra | Full node dan validator |
| Zaino | Pengindeks dan layanan API untuk klien |
| Zallet | Layanan dompet |
| lightwalletd | Server dompet ringan lama yang dirancang untuk digantikan atau dilengkapi oleh Zaino |

Zaino menyediakan fungsionalitas untuk light client, klien penuh atau dompet, dan penjelajah blok. Layanan ini memberikan akses ke chain final, best chain yang belum final, dan data mempool yang disimpan oleh Zebra.

### Perannya dalam Zcash Stack Saat Ini

Stack Z3 saat ini dibangun dengan Zebra, Zallet, dan Zaino opsional.

Dalam deployment Z3 default, Zebra dan Zallet berjalan bersama. Zallet menyertakan pustaka pengindeks Zaino dan terhubung ke JSON-RPC Zebra, sehingga operator yang hanya menjalankan stack dompet lokal tidak memerlukan layanan Zaino mandiri. Lihat [Stack Z3](/zcash-tech/z3-stack) dan [Zallet](/zcash-tech/zallet).

Zaino ditambahkan ketika operator ingin melayani klien eksternal. Di Z3, layanan ini berjalan di balik profil Compose `indexer` dan menyediakan:

* endpoint gRPC yang kompatibel dengan lightwalletd untuk klien dompet ringan
* proxy JSON-RPC untuk penjelajah, faucet, dan backend layanan
* basis data pengindeks yang terpisah dari status chain Zebra

Karena itu, Zaino sangat relevan bagi backend dompet, operator infrastruktur publik, penjelajah, faucet, dan developer yang menguji layanan yang memerlukan data chain Zcash terindeks.

### Status Rilis

Tim Zaino menerbitkan pengumuman rilis di [Zcash Forum Komunitas](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Rilis yang relevan dengan peningkatan jaringan:

| Versi | Tanggal | Perubahan yang Relevan |
|---|---|---|
| 0.4.0 | 18 Juni 2026 | Dukungan NU6.2, diumumkan telah mencapai paritas penuh dengan lightwalletd |
| 0.6.0 | 13 Juli 2026 | Dukungan penuh Ironwood (NU6.3), dibangun di atas Zebra 6.0.0. Operator harus melakukan peningkatan sebelum blok 3,428,143 |
| 0.8.0 | 14 Agustus 2026 | Peningkatan mempool dengan mitigasi kerentanan |

Tidak satu pun pengumuman menyebutkan NU7. Periksa rilis terbaru di GitHub sebelum menjalankan Zaino saat peningkatan jaringan.

## Zaino dan lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) adalah server dompet ringan yang asli. Zaino adalah jalur penerus berbasis Rust untuk peran ini. Tujuannya adalah menyediakan API yang kompatibel jika memungkinkan, sehingga dompet dan layanan dapat bermigrasi tanpa harus langsung ditulis ulang sepenuhnya.

Namun, bukan berarti setiap deployment lightwalletd sudah beralih ke Zaino. Operator sebaiknya menganggap Zaino sebagai bagian dari stack berbasis Zebra saat ini dan memeriksa dokumentasi proyek, rilis, serta dashboard layanan terbaru sebelum menentukan apa yang akan dijalankan.

## Visual / Analogi

Bayangkan blockchain Zcash sebagai arsip besar yang berisi halaman-halaman buku besar.

Zebra adalah pengarsipnya. Pengarsip menerima setiap halaman baru, memeriksa apakah halaman tersebut mengikuti aturan, lalu menyimpannya di tempat yang tepat.

Zaino adalah meja referensi di depan arsip. Meja ini membaca apa yang telah disimpan oleh Zebra, membuat katalog agar pencarian cepat, dan menjawab pengunjung dengan sigap. Dompet ringan, penjelajah, dan faucet datang ke meja ini untuk mengajukan pertanyaan seperti "apa isi blok ini?" atau "transaksi apa yang sedang menunggu di mempool?". Meja referensi tidak pernah menentukan halaman mana yang asli. Tugas itu dilakukan oleh pengarsip.

Zallet, dalam konfigurasi Z3 default, bekerja di gedung yang sama dan langsung menemui pengarsip. Komponen ini tidak memerlukan meja referensi.

### Beberapa diagram yang menunjukkan cara kerja Zaino

#### Arsitektur Internal Zaino

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Arsitektur Layanan Aktif Zaino

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Arsitektur Sistem Zaino

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Pembahasan Mendalam

### Catatan Operator

Cara deployment resmi yang paling mudah adalah melalui repositori Z3. Z3 menyertakan Zaino sebagai layanan opsional:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Jalankan penyiapan Z3 seperti biasa terlebih dahulu dan tunggu hingga Zebra selesai melakukan sinkronisasi sebelum memulai layanan yang bergantung padanya di mainnet atau testnet.

Zaino menyediakan dua jenis layanan jaringan. Layanan gRPC adalah API untuk lightwallet. Layanan JSON-RPC ditujukan untuk loopback atau jaringan privat tepercaya, kecuali jika lapisan eksternal menyediakan perlindungan. Jangan mengekspos endpoint JSON-RPC yang tidak menggunakan autentikasi atau enkripsi ke internet publik.

## Kesalahan Umum

**Menganggap Zaino sebagai full node.** Zaino bukan validator. Zebra memvalidasi chain; Zaino mengindeks data dari Zebra.

**Menganggap setiap deployment Z3 memerlukan Zaino mandiri.** Zallet dapat terhubung langsung ke Zebra dalam stack Z3 default. Jalankan Zaino jika Anda memerlukan layanan pengindeks mandiri untuk klien eksternal.

**Menyajikan fitur yang direncanakan seolah-olah sudah tersedia.** README Zaino menjelaskan dukungan gRPC dan JSON-RPC sebagai cakupan proyek. Periksa catatan rilis dan dokumentasi terbaru sebelum menyatakan bahwa suatu fitur tersedia.

**Mengekspos JSON-RPC tanpa kehati-hatian.** Antarmuka JSON-RPC Zaino ditujukan untuk loopback atau jaringan privat tepercaya, kecuali jika dilindungi oleh lapisan lain.

## Halaman Terkait

- [Node Dompet Ringan](/zcash-tech/lightwallet-nodes): server yang dihubungi dompet ringan, lightwalletd dan Zaino, serta cara beralih di antara keduanya.
- [Zinder](/zcash-tech/zinder), pengindeks Rust lainnya, dari Zcash Foundation (alfa)
- [Zebra Full Node](/zcash-tech/zebra-full-node): node tempat Zaino mengambil data chain-nya.
- [Zallet](/zcash-tech/zallet): dompet full node dalam stack Z3.
- [Stack Z3](/zcash-tech/z3-stack): Zebra, Zallet, dan pengindeks Zaino opsional yang dikemas bersama.
- [Tolok Ukur Pengindeks: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): perbandingan dua pengindeks lightwallet yang dapat direproduksi.
- [Full Node](/zcash-tech/full-nodes): tinjauan umum perangkat lunak full node Zcash.
- [Zcash Sinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing): alasan dompet terlindungi memerlukan proses sinkronisasi.

### Sumber

* Repositori [Zaino GitHub](https://github.com/zingolabs/zaino)
* Rilis [Zaino](https://github.com/zingolabs/zaino/releases)
* Dokumentasi yang dihasilkan [Zaino](https://zingolabs.github.io/zaino/)
* Repositori deployment Z3 [](https://github.com/ZcashFoundation/z3)
* Dokumentasi [Zebra](https://zebra.zfnd.org/)
* Diskusi hibah dan proyek [Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Terakhir diperbarui:** November 2026
