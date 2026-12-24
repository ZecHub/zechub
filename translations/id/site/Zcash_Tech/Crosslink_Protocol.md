<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Protokol Crosslink

Crosslink adalah rancangan yang diusulkan untuk tahap berikutnya dari konsensus Zcash: gabungan Proof-of-Work (PoW) dan Proof-of-Stake (PoS). Penambang tetap memproduksi blok, dan sekelompok validator yang melakukan staking menambahkan lapisan kedua yang membuat blok menjadi final. Rancangan ini dikembangkan oleh Shielded Labs.

> **Status:** Crosslink adalah sebuah proposal. Ini belum aktif di mainnet Zcash dan harus terlebih dahulu melalui proses tata kelola standar Zcash. Saat ini, ini berjalan di Shielded Labs Feature Net, sebuah jaringan pengujian publik.

## Sekilas

| | |
|---|---|
| **Apa itu** | Rancangan PoW/PoS gabungan yang memadukan PoW dengan protokol Byzantine Fault Tolerance (BFT) |
| **Jaminan utama** | Finalitas terjamin selama PoW atau PoS tetap aman |
| **Dua ledger** | Ledger yang telah final (`LOG_fin`) dan ledger dengan latensi lebih rendah (`LOG_ba`) |
| **Fail-safe** | Safety Mode menjeda aktivitas ekonomi jika finalitas terlalu jauh tertinggal |
| **Pembagian reward (proposal saat ini)** | 40% penambang / 40% PoS (36% staker, 4% finalizer) / 20% Dev Fund |
| **Siapa yang membangunnya** | Shielded Labs, bersama mitra seperti ZODL |
| **Tempat dijalankan** | Crosslink Feature Net (jaringan pengujian) |

## Mengapa rancangan gabungan

- **Ketergantungan yang lebih rendah pada perangkat keras penambangan.** Staking memungkinkan lebih banyak pemegang koin membantu mengamankan jaringan, alih-alih hanya operator ASIC khusus.
- **Keamanan yang lebih kuat.** Validator yang melakukan staking menambahkan perlindungan terhadap reorganisasi chain dan serangan 51%.
- **Penggunaan energi yang lebih rendah.** Sebagian keamanan berpindah dari komputasi ke stake.
- **Jalur bertahap.** Model gabungan adalah langkah pertama menuju PoS murni. Model ini memungkinkan penambangan dan staking berjalan berdampingan, serta membatasi risiko sembari stake validator dan kepercayaan bertumbuh. Ethereum telah menjalankan pendekatan serupa dalam produksi.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Cara kerjanya

Crosslink memberikan Zcash dua pandangan terhadap chain yang sama:

- **Ledger yang telah final (`LOG_fin`).** Setelah sebuah blok berada di dalamnya, blok itu tidak akan dikembalikan, selama protokol BFT atau chain PoW tetap aman. Ledger ini tetap aktif bahkan saat terjadi partisi jaringan, dengan latensi yang sedikit lebih dari dua kali blockchain Zcash saat ini untuk konfirmasi yang setara.
- **Ledger dengan latensi lebih rendah (`LOG_ba`).** Pandangan cepat. Ledger ini memperpanjang ledger yang telah final paling banyak *L* blok, dan keamanan serta latensinya tidak lebih buruk daripada Zcash saat ini. Dalam rancangan Crosslink 2* yang disederhanakan, ini adalah chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** Validator yang disebut finalizer menandatangani blok berdasarkan ZEC yang di-stake. Staker mendelegasikan koin kepada finalizer, dan finalizer dengan stake terbanyak memberikan suara untuk memfinalkan blok. Dokumen lama menyebut mereka notary. Fase awal menggunakan kumpulan tetap, dan fase berikutnya memilih mereka berdasarkan stake.

**Crosslink 2.** Rancangan yang disederhanakan ini menyatukan pengusul BFT dengan para penambang. Ini berarti lebih sedikit perubahan struktural dan memungkinkan lapisan BFT "dummy", yang mempermudah pembuatan prototipe dan penerapan.

### Safety Mode

Jika ledger yang telah final tertinggal dari ledger dengan latensi lebih rendah lebih dari *L* blok, Crosslink memasuki **Safety Mode**. Produksi blok PoW berlanjut, sehingga keamanan dasar tetap terjaga, tetapi aktivitas ekonomi dijeda hingga finalitas menyusul. Ini melindungi dari ledger cepat yang melaju jauh melampaui apa yang telah final, dan mendukung pemulihan dari peristiwa luar biasa seperti serangan besar.

## Analogi

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Sebuah layanan pengiriman menerbitkan dua dokumen untuk satu pengiriman. **Pemindaian pelacakan** muncul dengan cepat dan terkadang dikoreksi. **Tanda terima pengiriman bertanda tangan** tiba belakangan, tetapi setelah ada, tidak ada yang memperdebatkannya. Ledger dengan latensi lebih rendah adalah pemindaian tersebut dan ledger yang telah final adalah tanda terimanya. Safety Mode adalah depo yang menolak melakukan pembayaran hanya berdasarkan pemindaian ketika tanda terima bertanda tangan berhenti tiba.

## Posisi Crosslink saat ini

Crosslink masih merupakan sebuah proposal. FAQ Shielded Labs [Crosslink](https://shieldedlabs.net/crosslink-faq/) menyatakan bahwa ini "perlu melalui proses tata kelola standar Zcash" sebelum dapat diaktifkan di mainnet.

Yang ada saat ini adalah **Feature Net**: jaringan pengujian yang dijalankan oleh Shielded Labs, dengan koin pengujiannya sendiri, cTAZ, tempat siapa pun dapat menambang, melakukan staking, dan menjalankan finalizer. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), yang dirilis pada 1 Oktober 2026, dimulai sebagai proof-of-work biasa dan mengaktifkan Crosslink secara bertahap: staking mulai blok 20.736, daftar finalizer pertama diambil pada blok 34.560, dan finalitas BFT mulai blok 36.288. Rilis berikutnya meningkatkan jaringan yang sama: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) pada tinggi PoW 55.296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 November 2026) pada tinggi 165.000, dan [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 November 2026) pada blok 189.000. Versi [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 November), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Desember), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Desember), dan [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Desember 2026) menyusul pada jaringan yang sama tanpa tinggi peningkatan baru, masing-masing dapat berkomunikasi dengan node pada versi sebelumnya. Version 22 meningkatkan database node saat pertama kali dimulai, jadi buatlah cadangan sebelum memperbarui. Versi ini berhenti pada blok 342.376, sekitar 7 Januari 2027. Mulai dari [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), setiap versi berhenti berjalan dua minggu setelah dirilis, jadi selalu jalankan [rilis terbaru](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Beberapa hal di halaman ini telah berubah sejak ditulis:

- **Peran yang disebut notary di sini disebut finalizer** dalam perangkat lunak dan catatan rilis Shielded Labs. Staker mendelegasikan koin kepada finalizer, dan finalizer dengan stake terbanyak memberikan suara untuk memfinalkan blok.
- **Kode telah berpindah.** Repositori zebra-crosslink dihentikan pada 12 November 2026. Rilis Feature Net berasal dari [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), dan rancangannya dijelaskan dalam buku [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Staking menggunakan pool Ironwood.** FAQ [Crosslink](https://shieldedlabs.net/crosslink-faq/) masih menyatakan bahwa pemegang melakukan staking dari Orchard, tetapi Orchard hanya dapat digunakan untuk membelanjakan sejak [Ironwood](/zcash-tech/ironwood) diaktifkan, dan Shielded Labs telah mengonfirmasi bahwa staking kini dilakukan dari Ironwood. Staker hanya mengungkapkan ukuran stake mereka, yang dibulatkan ke pangkat 10.
- **Pembagian reward ditetapkan dalam proposal saat ini,** bukan diterapkan secara bertahap seiring waktu: 40% untuk penambang, 40% untuk reward proof-of-stake (dibagi 90/10 antara staker dan finalizer, sehingga 36% dan 4%), serta 20% untuk Dev Fund. Tidak ada koin baru yang diciptakan.
- **Waktu finalitas belum diputuskan.** Sesuatu seperti 10 blok adalah contoh yang wajar, tetapi Shielded Labs belum menetapkan angka. Crosslink terutama dibangun sebagai mekanisme keamanan; finalitas yang lebih cepat disambut baik tetapi bersifat sekunder.
- **Finalizer yang berperilaku buruk ditangani oleh pengguna.** Rancangan ini bergantung pada slashing yang diaktifkan pengguna: pengguna dapat mengoordinasikan hard fork yang membakar seluruh stake yang didelegasikan kepada finalizer yang berperilaku buruk, sehingga staker berbagi tanggung jawab atas finalizer yang mereka pilih. Shielded Labs telah menyusun sebuah fitur dalam perangkat lunaknya untuk mempermudah koordinasi tersebut.

Poin-poin ini diperiksa bersama Shielded Labs pada Desember 2026 dan juga dibahas dalam [penjelasan forum yang ditinjau oleh Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Untuk mencobanya, ikuti panduan [Crosslink Feature Net](/guides/crosslink-feature-net). Untuk memantau jaringan tanpa menjalankan apa pun, buka tab Crosslink di [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Artinya bagi penambang

Berdasarkan proposal saat ini, penambang akan menerima 40% dari setiap reward blok, dengan 40% lainnya diberikan kepada reward proof-of-stake (36% untuk staker, 4% untuk finalizer) dan 20% untuk Dev Fund. Reward berasal dari penerbitan yang sudah ada, sehingga batas 21 juta tidak berubah. Penambang tetap memproduksi blok. Siapa pun, termasuk penambang, juga dapat melakukan staking ZEC atau menjalankan finalizer. PoW sendiri tidak dihapus: bahkan dalam Safety Mode, penambangan berlanjut.

## Kesalahan umum

- **Menganggapnya aktif.** Ini adalah proposal dengan jaringan pengujian, bukan aturan mainnet.
- **Menganggap PoS menggantikan penambangan.** Ini adalah gabungan. Produksi blok PoW berlanjut bersamaan dengan validasi berbasis stake.
- **Menganggap finalitas sebagai konfirmasi yang lebih cepat.** Finalitas menambahkan keamanan terhadap pengembalian, bukan kecepatan. Ledger dengan latensi lebih rendah adalah pandangan cepat.
- **Mencampuradukkan kedua ledger.** `LOG_ba` bukan chain terpisah: ini memperpanjang ledger yang telah final paling banyak *L* blok.

## Halaman terkait

- [Crosslink Feature Net](/guides/crosslink-feature-net): instal aplikasi desktop, lakukan staking kepada finalizer, dan periksa posisi Anda.
- [Zebra Full Node](/zcash-tech/zebra-full-node): klien tempat Crosslink 2* direncanakan untuk diintegrasikan.
- [Full Nodes](/zcash-tech/full-nodes): cara node memvalidasi aturan konsensus saat ini.
- [Peningkatan Jaringan](/start-here/network-upgrades): cara perubahan aturan konsensus mencapai jaringan.
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy): struktur reward blok yang akan didistribusikan ulang oleh Crosslink.

## Sumber daya

- [Crosslink: Feature Net yang diberi insentif (Forum Komunitas Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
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
