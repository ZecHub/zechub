<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protokol

Crosslink adalah rancangan yang diusulkan untuk tahap berikutnya dalam konsensus Zcash: perpaduan Proof-of-Work (PoW) dan Proof-of-Stake (PoS). Penambang terus menghasilkan blok, sementara sekelompok validator yang melakukan staking menambahkan lapisan kedua yang membuat blok menjadi final. Rancangan ini dikembangkan oleh Shielded Labs.

> **Status:** Crosslink adalah sebuah proposal. Rancangan ini belum aktif di mainnet Zcash dan harus terlebih dahulu melalui proses tata kelola standar Zcash. Saat ini, rancangan tersebut berjalan di Shielded Labs' Feature Net, sebuah jaringan uji publik.

## Sekilas

| | |
|---|---|
| **Apa itu** | Rancangan hibrida PoW/PoS yang menggabungkan PoW dengan protokol Byzantine Fault Tolerance (BFT) |
| **Jaminan utama** | Finalitas terjamin selama PoW atau PoS tetap aman |
| **Dua buku besar** | Buku besar yang difinalisasi (`LOG_fin`) dan buku besar dengan latensi lebih rendah (`LOG_ba`) |
| **Mode pengaman** | Safety Mode menghentikan aktivitas ekonomi jika finalitas tertinggal terlalu jauh |
| **Pihak yang mengembangkannya** | Shielded Labs, bersama mitra seperti ZODL |
| **Tempat berjalannya** | Crosslink Feature Net (jaringan uji) |

## Alasan menggunakan rancangan hibrida

- **Mengurangi ketergantungan pada perangkat keras penambangan.** Staking memungkinkan lebih banyak pemilik koin membantu mengamankan jaringan, bukan hanya operator ASIC khusus.
- **Keamanan lebih kuat.** Validator yang melakukan staking menambahkan perlindungan terhadap reorganisasi chain dan serangan 51%.
- **Konsumsi energi lebih rendah.** Sebagian keamanan beralih dari komputasi ke stake.
- **Jalur transisi bertahap.** Rancangan hibrida merupakan langkah pertama menuju PoS murni. Rancangan ini memungkinkan penambangan dan staking berjalan berdampingan, sekaligus membatasi risiko saat stake dan kepercayaan terhadap validator bertumbuh. Ethereum telah menerapkan pendekatan serupa dalam produksi.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Cara kerjanya

Crosslink menyediakan Zcash dua tampilan dari chain yang sama:

- **Buku besar yang difinalisasi (`LOG_fin`).** Setelah sebuah blok masuk ke dalamnya, blok tersebut tidak akan dibatalkan selama protokol BFT atau chain PoW tetap aman. Buku besar ini tetap beroperasi bahkan saat terjadi partisi jaringan, dengan latensi sedikit lebih dari dua kali lipat blockchain Zcash saat ini untuk jumlah konfirmasi yang setara.
- **Buku besar dengan latensi lebih rendah (`LOG_ba`).** Tampilan yang cepat. Buku besar ini memperpanjang buku besar yang difinalisasi hingga tidak lebih dari *L* blok, dan keamanan serta latensinya tidak lebih buruk daripada Zcash saat ini. Dalam rancangan sederhana Crosslink 2*, buku besar ini merupakan chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Validator yang disebut finalizer menyetujui blok berdasarkan ZEC yang di-stake. Peserta staking mendelegasikan koin kepada finalizer, dan finalizer dengan stake terbanyak memberikan suara untuk memfinalisasi blok. Dokumen terdahulu menyebut mereka notary. Pada tahap awal, jumlahnya ditetapkan, sedangkan pada tahap berikutnya mereka dipilih berdasarkan stake.

**Crosslink 2.** Rancangan sederhana ini menyatukan pengusul BFT dengan penambang. Artinya, perubahan struktural yang diperlukan lebih sedikit dan lapisan BFT “dummy” dapat digunakan, sehingga pembuatan prototipe dan penerapannya lebih mudah.

### Safety Mode

Jika buku besar yang difinalisasi tertinggal lebih dari *L* blok dari buku besar dengan latensi lebih rendah, Crosslink memasuki **Safety Mode**. Produksi blok PoW tetap berlanjut sehingga keamanan dasar tetap terjaga, tetapi aktivitas ekonomi dihentikan hingga finalitas menyusul. Mode ini mencegah buku besar cepat melaju terlalu jauh di depan status final, sekaligus mendukung pemulihan dari kejadian luar biasa seperti serangan besar.

## Analogi

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Layanan pengiriman paket menerbitkan dua dokumen untuk satu pengiriman. **Pemindaian pelacakan** muncul dengan cepat dan sesekali dikoreksi. **Bukti pengiriman bertanda tangan** tiba belakangan, tetapi setelah tersedia, tidak ada yang akan membantahnya. Buku besar dengan latensi lebih rendah ibarat pemindaian, sedangkan buku besar yang difinalisasi ibarat bukti pengiriman. Safety Mode ibarat depo yang menolak melakukan pembayaran hanya berdasarkan hasil pemindaian saat bukti pengiriman bertanda tangan tidak lagi diterima.

## Status Crosslink

Crosslink masih berupa proposal. FAQ Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) menyatakan bahwa rancangan tersebut “perlu melalui proses tata kelola standar Zcash” sebelum dapat diaktifkan di mainnet.

Yang tersedia saat ini adalah **Feature Net**: jaringan uji yang dijalankan oleh Shielded Labs, dengan koin uji sendiri bernama cTAZ, tempat siapa pun dapat menambang, melakukan staking, dan menjalankan finalizer. Jaringan ini dibuat dari [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), dan rilis bernomor baru diterbitkan setiap beberapa minggu. Versi 16 adalah rilis stabil terbaru pada 2 November 2026, sedangkan Versi 17 masih dalam tahap prarilis pada 5 November dengan peningkatan jaringan Feature Net yang dijadwalkan.

Setiap rilis dimulai sebagai proof-of-work biasa, lalu mengaktifkan Crosslink secara bertahap: pertama staking, kemudian kelompok finalizer pertama, lalu finalitas BFT. Ketinggian blok yang tepat berubah dari satu rilis ke rilis berikutnya, jadi bacalah catatan rilis sebelum bergabung.

Mengaktifkan Crosslink di mainnet juga akan memerlukan perubahan konsensus (menentukan distribusi stake dan memperbarui aturan jaringan untuk konsensus hibrida), struktur reward yang dirancang ulang, dan peluncuran bertahap. Prototipe sebelumnya ada di repositori [zebra-crosslink](https://github.com/ShieldedLabs/zebra-crosslink) dan [bukunya](https://shieldedlabs.github.io/zebra-crosslink/). Rancangan saat ini ada di buku [Crosslink](https://shieldedlabs.github.io/crosslink_book/).

Untuk mencobanya, ikuti panduan [Crosslink Feature Net](/guides/crosslink-feature-net). Untuk memantau jaringan tanpa menjalankan apa pun, buka tab Crosslink di [ZecHub Alat](https://zechub.wiki/tools?tool=crosslink).

## Dampaknya bagi penambang

Seiring waktu, bagian reward blok yang diberikan kepada peserta staking akan meningkat, sehingga pendapatan penambang PoW akan berkurang. Rancangan ini menerapkan perubahan tersebut secara bertahap agar penambang memiliki waktu untuk beradaptasi, misalnya dengan melakukan staking atau mengambil peran jaringan lainnya. PoW sendiri tidak dihapus: penambangan tetap berlanjut bahkan dalam Safety Mode.

## Kesalahpahaman umum

- **Menganggapnya sudah aktif.** Ini adalah proposal dengan jaringan uji, bukan aturan mainnet.
- **Menganggap PoS menggantikan penambangan.** Ini adalah rancangan hibrida. Produksi blok PoW terus berjalan bersama validasi berbasis stake.
- **Mengira finalitas berarti konfirmasi lebih cepat.** Finalitas menambah perlindungan dari pembatalan, bukan kecepatan. Buku besar dengan latensi lebih rendah adalah tampilan yang cepat.
- **Mencampuradukkan kedua buku besar.** `LOG_ba` bukan chain terpisah: buku besar ini memperpanjang buku besar yang difinalisasi hingga paling banyak *L* blok.

## Halaman terkait

- [Crosslink Feature Net](/guides/crosslink-feature-net): instal aplikasi desktop, lakukan staking kepada finalizer, dan periksa posisi Anda.
- [Zebra Full Node](/zcash-tech/zebra-full-node): client yang Crosslink 2* rencananya akan diintegrasikan ke dalamnya.
- [Full Nodes](/zcash-tech/full-nodes): cara node memvalidasi aturan konsensus saat ini.
- [Network Upgrades](/start-here/network-upgrades): cara perubahan aturan konsensus diterapkan di jaringan.
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy): struktur reward blok yang akan didistribusikan ulang oleh Crosslink.

## Sumber

- [Crosslink: Feature Net Berinsentif (Zcash Forum Komunitas)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink di Shielded Labs](https://shieldedlabs.net/crosslink/) dan rilis [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Buku Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
