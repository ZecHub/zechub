<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protokol

Crosslink adalah rancangan yang diusulkan untuk tahap berikutnya dari konsensus Zcash: gabungan Proof-of-Work (PoW) dan Proof-of-Stake (PoS). Penambang tetap menghasilkan blok, dan sekelompok validator dengan stake menambahkan lapisan kedua yang menjadikan blok final. Ini dikembangkan oleh Shielded Labs.

> **Status:** Crosslink adalah sebuah proposal. Ini tidak aktif di mainnet Zcash dan harus terlebih dahulu melalui proses tata kelola standar Zcash. Saat ini, ini berjalan di Feature Net milik Shielded Labs, sebuah jaringan pengujian publik.

## Sekilas

| | |
|---|---|
| **Apa itu** | Rancangan hibrida PoW/PoS yang menggabungkan PoW dengan protokol Byzantine Fault Tolerance (BFT) |
| **Jaminan utama** | Finalitas terjamin selama PoW atau PoS tetap aman |
| **Dua buku besar** | Buku besar yang telah difinalisasi (`LOG_fin`) dan buku besar dengan latensi lebih rendah (`LOG_ba`) |
| **Fail-safe** | Mode Keamanan menjeda aktivitas ekonomi jika finalitas terlalu jauh tertinggal |
| **Pembagian imbalan (proposal saat ini)** | 40% penambang / 40% PoS (36% staker, 4% finalizer) / 20% Dev Fund |
| **Siapa yang membangunnya** | Shielded Labs, bersama mitra seperti ZODL |
| **Tempat menjalankannya** | Feature Net Crosslink (jaringan pengujian) |

## Mengapa rancangan hibrida

- **Ketergantungan yang lebih rendah pada perangkat keras penambangan.** Staking memungkinkan lebih banyak pemegang koin membantu mengamankan jaringan, bukan hanya operator ASIC khusus.
- **Keamanan yang lebih kuat.** Validator dengan stake menambahkan perlindungan terhadap reorganisasi chain dan serangan 51%.
- **Penggunaan energi yang lebih rendah.** Sebagian keamanan berpindah dari komputasi ke stake.
- **Jalur bertahap.** Hibrida adalah langkah pertama menuju PoS murni. Ini memungkinkan penambangan dan staking berjalan berdampingan, serta membatasi risiko seiring stake validator dan kepercayaan bertumbuh. Ethereum telah menjalankan pendekatan serupa dalam produksi.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Cara kerjanya

Crosslink memberikan Zcash dua tampilan dari chain yang sama:

- **Buku besar yang telah difinalisasi (`LOG_fin`).** Setelah sebuah blok masuk ke dalamnya, blok tersebut tidak akan di-rollback, selama protokol BFT atau chain PoW tetap aman. Buku besar ini tetap aktif bahkan saat terjadi partisi jaringan, dengan latensi sedikit lebih dari dua kali blockchain Zcash saat ini untuk konfirmasi yang setara.
- **Buku besar dengan latensi lebih rendah (`LOG_ba`).** Tampilan cepat. Buku besar ini memperluas buku besar yang telah difinalisasi tidak lebih dari *L* blok, serta keamanan dan latensinya tidak lebih buruk daripada Zcash saat ini. Dalam rancangan Crosslink 2* yang disederhanakan, ini adalah chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Validator yang disebut finalizer menandatangani blok berdasarkan ZEC yang di-stake. Staker mendelegasikan koin kepada finalizer, dan finalizer dengan stake terbesar memberikan suara untuk memfinalisasi blok. Dokumen lama menyebut mereka notaris. Fase awal menggunakan kumpulan tetap, dan fase selanjutnya memilih mereka berdasarkan stake.

**Crosslink 2.** Rancangan yang disederhanakan ini menyatukan pengusul BFT dengan penambang. Artinya, perubahan struktural lebih sedikit dan memungkinkan lapisan BFT "dummy", sehingga lebih mudah dibuat sebagai prototipe dan diterapkan.

### Mode Keamanan

Jika buku besar yang telah difinalisasi tertinggal dari buku besar dengan latensi lebih rendah lebih dari *L* blok, Crosslink memasuki **Mode Keamanan**. Produksi blok PoW berlanjut, sehingga keamanan dasar tetap terjaga, tetapi aktivitas ekonomi dijeda hingga finalitas menyusul. Ini melindungi dari buku besar cepat yang berjalan jauh mendahului apa yang final, serta mendukung pemulihan dari peristiwa luar biasa seperti serangan besar.

## Sebuah analogi

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Layanan pengiriman paket menerbitkan dua dokumen untuk satu pengiriman. **Pemindaian pelacakan** muncul dengan cepat dan terkadang dikoreksi. **Tanda terima pengiriman yang ditandatangani** tiba kemudian, tetapi setelah ada, tidak ada yang membantahnya. Buku besar dengan latensi lebih rendah adalah pemindaian tersebut dan buku besar yang telah difinalisasi adalah tanda terimanya. Mode Keamanan adalah depot yang menolak melakukan pembayaran hanya berdasarkan pemindaian ketika tanda terima yang ditandatangani berhenti tiba.

## Posisi Crosslink saat ini

Crosslink masih merupakan proposal. FAQ [Crosslink milik Shielded Labs](https://shieldedlabs.net/crosslink-faq/) menyatakan bahwa ini "perlu melalui proses tata kelola standar Zcash" sebelum dapat diaktifkan di mainnet.

Yang ada saat ini adalah **Feature Net**: jaringan pengujian yang dijalankan oleh Shielded Labs, dengan koin uji sendiri, cTAZ, tempat siapa pun dapat menambang, melakukan staking, dan menjalankan finalizer. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), yang dirilis pada 1 Oktober 2026, dimulai sebagai proof-of-work biasa dan mengaktifkan Crosslink secara bertahap: staking mulai blok 20.736, daftar pertama finalizer diambil pada blok 34.560, dan finalitas BFT mulai blok 36.288. Rilis berikutnya meningkatkan jaringan yang sama: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) pada tinggi PoW 55.296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 November 2026) pada tinggi 165.000, dan [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 November 2026) pada blok 189.000. Versi [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 November), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Desember), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Desember), dan [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Desember 2026) menyusul pada jaringan yang sama tanpa tinggi peningkatan baru, masing-masing dapat berkomunikasi dengan node pada versi sebelumnya. Version 22 meningkatkan database node saat pertama kali dimulai, jadi buat cadangan sebelum memperbarui. Ini berhenti pada blok 342.376, sekitar 7 Januari 2027. Mulai dari [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), setiap versi berhenti berjalan dua minggu setelah dirilis, jadi selalu jalankan [rilis terbaru](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Beberapa hal di halaman ini telah berubah sejak ditulis:

- **Peran yang disebut notaris di sini disebut finalizer** dalam perangkat lunak dan catatan rilis Shielded Labs. Staker mendelegasikan koin kepada finalizer, dan finalizer dengan stake terbesar memberikan suara untuk memfinalisasi blok.
- **Kode telah berpindah.** Repositori zebra-crosslink dihentikan pada 12 November 2026. Rilis Feature Net berasal dari [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), dan rancangannya ditulis dalam buku [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Staking menggunakan pool Ironwood.** FAQ [Crosslink](https://shieldedlabs.net/crosslink-faq/) masih menyatakan bahwa pemegang melakukan staking dari Orchard, tetapi Orchard hanya dapat digunakan untuk membelanjakan sejak [Ironwood](/zcash-tech/ironwood) diaktifkan, dan Shielded Labs telah mengonfirmasi bahwa staking kini dilakukan dari Ironwood. Staker hanya mengungkapkan ukuran stake mereka, yang dibulatkan ke pangkat 10.
- **Pembagian imbalan ditetapkan dalam proposal saat ini,** bukan diterapkan secara bertahap seiring waktu: 40% untuk penambang, 40% untuk imbalan proof-of-stake (dibagi 90/10 antara staker dan finalizer, sehingga 36% dan 4%), serta 20% untuk Dev Fund. Tidak ada koin baru yang dibuat.
- **Waktu finalitas belum diputuskan.** Sesuatu seperti 10 blok adalah contoh yang masuk akal, tetapi Shielded Labs belum menetapkan angka. Crosslink pertama-tama dibangun sebagai mekanisme keamanan; finalitas yang lebih cepat diharapkan tetapi bersifat sekunder.
- **Finalizer yang berperilaku tidak semestinya ditangani oleh pengguna.** Rancangan ini mengandalkan slashing yang diaktifkan pengguna: pengguna dapat mengoordinasikan hard fork yang membakar semua stake yang didelegasikan kepada finalizer yang berperilaku tidak semestinya, sehingga staker berbagi tanggung jawab atas finalizer yang mereka pilih. Shielded Labs telah menyusun fitur dalam perangkat lunaknya untuk memudahkan koordinasi tersebut.

Poin-poin ini diperiksa bersama Shielded Labs pada Desember 2026 dan juga dibahas dalam [penjelasan forum yang ditinjau oleh Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Untuk mencobanya, ikuti panduan [Crosslink Feature Net](/guides/crosslink-feature-net). Untuk memantau jaringan tanpa menjalankan apa pun, buka tab Crosslink di [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Artinya bagi penambang

Dalam proposal saat ini, penambang akan menerima 40% dari setiap imbalan blok, dengan 40% lainnya diberikan kepada imbalan proof-of-stake (36% kepada staker, 4% kepada finalizer) dan 20% kepada Dev Fund. Imbalan berasal dari penerbitan yang sudah ada, sehingga batas 21 juta tidak berubah. Penambang tetap menghasilkan blok. Siapa pun, termasuk penambang, juga dapat melakukan staking ZEC atau menjalankan finalizer. PoW sendiri tidak hilang: bahkan dalam Mode Keamanan, penambangan berlanjut.

## Kesalahan umum

- **Menganggapnya aktif.** Ini adalah proposal dengan jaringan pengujian, bukan aturan mainnet.
- **Mengasumsikan PoS menggantikan penambangan.** Ini adalah hibrida. Produksi blok PoW berlanjut berdampingan dengan validasi berbasis stake.
- **Memahami finalitas sebagai konfirmasi yang lebih cepat.** Finalitas menambahkan keamanan terhadap rollback, bukan kecepatan. Buku besar dengan latensi lebih rendah adalah tampilan cepat.
- **Mencampuradukkan kedua buku besar.** `LOG_ba` bukan chain terpisah: ini memperluas buku besar yang telah difinalisasi hingga paling banyak *L* blok.

## Halaman terkait

- [Crosslink Feature Net](/guides/crosslink-feature-net): instal aplikasi desktop, lakukan staking kepada finalizer, dan periksa posisi Anda.
- [Zebra Full Node](/zcash-tech/zebra-full-node): klien yang direncanakan untuk mengintegrasikan Crosslink 2*.
- [Full Nodes](/zcash-tech/full-nodes): cara node memvalidasi aturan konsensus saat ini.
- [Peningkatan Jaringan](/start-here/network-upgrades): cara perubahan aturan konsensus mencapai jaringan.
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy): struktur imbalan blok yang akan didistribusikan ulang oleh Crosslink.

## Sumber daya

- [Crosslink: Feature Net yang Diberi Insentif (Forum Komunitas Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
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
