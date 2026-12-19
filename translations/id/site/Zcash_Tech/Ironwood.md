<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood aktif di mainnet Zcash pada blok 3.428.143 pada 28 Juli 2026 UTC, dan telah beroperasi sejak saat itu.

> **Peningkatan saat ini.** Alat migrasi dompet masih terus berubah, jadi ikuti panduan dompet Anda sendiri.

Ironwood adalah [peningkatan jaringan](../start-here/network-upgrades) Zcash, secara resmi NU6.3, yang memperkenalkan pool terlindungi baru dengan nama yang sama. [pool terlindungi](../using-zcash/shielded-pools) adalah kumpulan dana yang jumlah dan pemiliknya disembunyikan oleh [kriptografi zero-knowledge](../zcash-tech/zk-snarks). Ironwood hadir untuk membatasi dan mengaudit bug soundness yang ditemukan pada pool terlindungi Orchard yang sudah ada, serta memberi komunitas cara yang lebih kuat untuk memeriksa bahwa total supply ZEC jujur. Aturan konsensusnya ditetapkan dalam [ZIP 258](https://zips.z.cash/zip-0258).

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok mainnet 3.428.143, 28 Juli 2026 (UTC) |
| **Nama resmi** | NU6.3, ditetapkan dalam [ZIP 258](https://zips.z.cash/zip-0258) |
| **Pool baru** | Ironwood, dengan struktur receiver yang sama seperti Orchard, sehingga alamat yang sudah ada dapat mengarahkan dana ke dalamnya |
| **Orchard** | Hanya dapat dibelanjakan: nilai dapat keluar darinya, tidak ada nilai baru yang dapat masuk |
| **Catatan** | Catatan Ironwood menggunakan format yang dapat dipulihkan secara kuantum ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Alasan** | Bug soundness pada sirkuit Orchard, ditemukan pada akhir Mei 2026 (CVE-2026-54496) dan diperbaiki di NU6.2 |
| **Eksploitasi** | Tidak ada bukti bahwa ini pernah dieksploitasi, dan tidak ada perubahan pada total supply |
| **Pemindahan nilai** | Bertahap. Jumlah yang menyeberang dari Orchard ke Ironwood bersifat publik |

## Mengapa ini penting

Dengan uang transparan seperti Bitcoin, siapa pun dapat memeriksa bahwa tidak ada koin yang dipalsukan dengan membaca ledger publik. Uang terlindungi menyembunyikan jumlahnya, sehingga Anda tidak bisa sekadar melihat. Sebagai gantinya, kriptografi itu sendiri harus menjamin bahwa tidak ada yang dapat menciptakan uang secara rahasia. Ironwood penting karena sebuah bug ditemukan dalam jaminan tersebut untuk pool Orchard. Peningkatan ini menutup celah tersebut dan memberi siapa pun cara untuk memastikan bahwa total supply ZEC masih jujur.

Baru mengenal Zcash? Mulailah dari [Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash) dan [Pool Terlindungi](../using-zcash/shielded-pools), lalu kembali ke sini.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Mengapa Ironwood diperlukan

Pada akhir Mei 2026, peneliti keamanan independen Taylor Hornby, dalam sebuah audit protokol untuk [Shielded Labs](../zcash-organizations/shielded-labs), mengungkapkan secara bertanggung jawab sebuah bug soundness pada pool terlindungi Orchard. Orchard adalah pool terlindungi terbaru Zcash pada saat itu, dan cacat tersebut terletak pada bagian elliptic-curve dari sirkuit zero-knowledge-nya, yang menggunakan sistem pembuktian [Halo](../zcash-tech/halo) 2.

1. Bug soundness berarti matematika yang membuktikan sebuah transaksi valid tidak sepenuhnya menjamin validitasnya.
2. Secara teori, penyerang dapat memanfaatkan cacat tersebut untuk memalsukan nilai yang tidak valid di dalam pool Orchard dan membelanjakan dana yang sebenarnya bukan miliknya, tanpa meninggalkan jejak yang dapat ditangkap node normal.
3. Turnstile Zcash tetap membatasi berapa banyak nilai yang bisa keluar dari Orchard, sehingga total supply tidak dapat digelembungkan, tetapi kriptografi pool itu sendiri tidak lagi menjamin bahwa setiap koin tersembunyi di dalamnya adalah koin nyata.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Angka-angka di atas hanyalah gambaran yang disederhanakan. Cacat sebenarnya terletak pada bagian matematika sirkuit yang spesifik, bukan hitungan literal koin yang masuk dan keluar. Poin yang perlu diambil hanyalah bahwa bug soundness dapat membuat nilai tercipta di dalam pool tanpa terdeteksi.

Yang penting, tidak ada bukti bahwa bug ini pernah dieksploitasi, tidak ada bukti dampak terhadap dana pengguna, dan tidak ada bukti bahwa total supply ZEC berubah. Bug ini ditemukan melalui riset keamanan dan diperbaiki sebelum ada kerugian yang diketahui.

## Tanggapan

Komunitas Zcash merilis perbaikan secara bertahap, bukan sekaligus.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Pada 2 Juni 2026, sebuah soft fork darurat menonaktifkan sementara transaksi Orchard selagi perbaikan menyeluruh disiapkan.
2. Pada 3 Juni, hard fork NU6.2 memperbaiki sirkuit Orchard itu sendiri, sehingga menutup kerentanan soundness yang mendasarinya.
3. Peningkatan NU6.3, Ironwood, memperkenalkan pool terlindungi baru dan checkpoint publik sehingga nilai dapat keluar dari pool Orchard lama dengan audit penuh.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Apa yang dilakukan pool Ironwood

NU6.2 mengamankan sirkuit Orchard untuk semua transaksi baru, tetapi nilai yang tercipta di bawah aturan lama masih berada di pool Orchard. Ironwood memberi nilai tersebut tujuan yang bersih dan cara untuk mengauditnya saat berpindah.

Pool Ironwood adalah pool nilai terlindungi yang dibuat oleh NU6.3 pada blok 3.428.143. Pool ini dibangun di atas sirkuit yang telah diperbaiki dan menggunakan format catatan yang dapat dipulihkan secara kuantum (sebuah langkah kompatibilitas ke depan: jika [komputer kuantum](../zcash-tech/post-quantum-security) suatu saat memecahkan kriptografi elliptic-curve yang digunakan saat ini, hal itu akan memungkinkan jaringan memeriksa bahwa catatan yang dipulihkan cocok dengan catatan asli, bukan catatan palsu. Ini tidak membuat pengeluaran menjadi aman secara pascakuantum, dan proses pemulihannya sendiri belum didefinisikan), yang didefinisikan dalam [ZIP 2005](https://zips.z.cash/zip-2005).

1. Setelah aktivasi, pool Orchard lama menjadi hanya dapat dibelanjakan, sehingga tidak ada nilai baru yang boleh masuk ke dalamnya.
2. Nilai yang baru dilindungi mengalir ke Ironwood sebagai gantinya.
3. Di dalam Ironwood, ZEC terlindungi mempertahankan privasi yang menyembunyikan pengirim, penerima, dan jumlah. Memindahkan ZEC dari Orchard ke Ironwood memperlihatkan jumlah yang dipindahkan.

## Turnstile

Ide kunci dalam Ironwood adalah turnstile, sebuah checkpoint akuntansi yang harus dilalui setiap koin ketika berpindah dari pool Orchard lama ke Ironwood.

> Turnstile berperan bagi uang tersembunyi seperti pintu kaca bagi brankas bank. Anda tetap tidak dapat melihat ke dalam, tetapi Anda dapat menghitung dengan tepat apa yang masuk dan apa yang keluar.

1. Dana yang keluar dari Orchard dihitung pada titik verifikasi publik sebelum masuk ke Ironwood.
2. Ini memungkinkan siapa pun mengaudit berapa banyak ZEC yang bermigrasi, sehingga memperkuat kepercayaan pada supply beredar yang sebenarnya.
3. Jika ada ZEC palsu yang tercipta melalui bug sebelumnya, akuntansi migrasi inilah tempat hal itu akan terlihat.

Turnstile bukan hal baru bagi Zcash. Jaringan ini telah menggunakannya sebelumnya, di batas antara pool Sprout, Sapling, dan Orchard, sehingga nilai yang berpindah antar pool tetap dapat diaudit dan tidak ada pool yang dapat melepaskan lebih banyak daripada yang masuk secara sah ke dalamnya.

Aturan konsensus juga mengharuskan saldo nilai Orchard tidak pernah bisa menjadi negatif, dan itulah yang menghentikan nilai baru masuk ke dalamnya.

## Apa yang perlu dilakukan pengguna

Dompet dan perangkat lunak node menangani sebagian besar hal ini secara otomatis, tetapi perubahan praktisnya sederhana: seiring waktu, pindahkan kepemilikan terlindungi dari pool Orchard lama melalui turnstile ke pool Ironwood. Setiap pemindahan memperlihatkan jumlahnya di blockchain. Beberapa dompet, seperti Cake Wallet, memecah saldo menjadi jumlah bulat dan menyebarkan pemindahan sepanjang waktu agar lebih sulit dikaitkan. Ikuti panduan dari penyedia dompet Anda, dan jaga perangkat lunak Anda pada rilis yang didukung.

## Glosarium

| Istilah | Arti sederhana |
|---|---|
| Pool terlindungi | Kumpulan dana yang jumlah dan pemiliknya disembunyikan oleh kriptografi zero-knowledge |
| Bug soundness | Cacat yang membuat transaksi tidak valid lolos pemeriksaan proof seolah-olah valid |
| Turnstile | Checkpoint publik yang menghitung nilai yang berpindah antar pool sehingga supply tetap dapat diaudit |
| Hanya dapat dibelanjakan | Pool yang dapat Anda belanjakan, tetapi tidak dapat ditambahi nilai baru |
| Peningkatan jaringan (NU) | Perubahan terkoordinasi pada aturan konsensus Zcash, yang diaktifkan pada ketinggian blok tertentu |
| Catatan yang dapat dipulihkan secara kuantum | Format catatan yang memungkinkan jaringan nanti memeriksa catatan yang dipulihkan terhadap catatan asli jika komputer kuantum memecahkan kriptografi saat ini. Proses pemulihannya belum didefinisikan |

## Pertanyaan umum

<FaqItem q="Apakah ZEC saya terpengaruh?">

Tidak. Tidak ada bukti bug ini pernah digunakan, tidak ada dampak terhadap dana pengguna, dan tidak ada perubahan pada total supply.

</FaqItem>

<FaqItem q="Apakah saya perlu melakukan sesuatu?">

Jaga dompet dan perangkat lunak node Anda pada rilis yang didukung. Membelanjakan dana Orchard memindahkannya ke Ironwood, dan jumlah yang menyeberang bersifat publik. Beberapa dompet menawarkan migrasi yang mengirim jumlah standar sepanjang waktu, sehingga saldo Anda lebih sulit dikaitkan. Ikuti panduan penyedia dompet Anda.

</FaqItem>

<FaqItem q="Bisakah saya meninggalkan ZEC saya di Orchard?">

Dana di Orchard tetap milik Anda dan dapat keluar darinya dengan cara dibelanjakan, tetapi tidak ada nilai baru yang dapat masuk ke dalamnya. Sumber yang diperiksa untuk halaman ini tidak menyebutkan tenggat waktu migrasi, jadi periksa panduan dompet Anda.

</FaqItem>

<FaqItem q="Apakah Zcash masih privat?">

Ya. Pembayaran di dalam Ironwood menyembunyikan pengirim, penerima, dan jumlah, seperti yang dilakukan pembayaran Orchard. Jumlah yang berpindah antar pool, misalnya dari Orchard ke Ironwood, bersifat publik. Peningkatan ini berkaitan dengan integritas supply.

</FaqItem>

<FaqItem q="Apakah bug ini pernah dieksploitasi?">

Tidak ada bukti bahwa hal itu terjadi. Bug ini ditemukan melalui riset keamanan, diungkapkan secara bertanggung jawab, dan diperbaiki sebelum ada kerugian yang diketahui.

</FaqItem>

<FaqItem q="Apa yang terjadi pada pool Orchard lama?">

Pool tersebut menjadi hanya dapat dibelanjakan. Tidak ada nilai baru yang dapat masuk ke dalamnya, dan nilai yang ada berpindah ke Ironwood melalui turnstile, tempat migrasinya diaudit secara publik.

</FaqItem>

## Uji pemahaman Anda

**Jika ZEC di dalam pool terlindungi disembunyikan, bagaimana siapa pun dapat memastikan bahwa bug Orchard tidak diam-diam menggelembungkan total supply?**

Melalui turnstile. Setiap koin yang keluar dari pool Orchard lama dihitung pada checkpoint publik saat masuk ke Ironwood. Jika lebih banyak nilai yang mencoba keluar daripada yang masuk secara sah, akuntansinya tidak akan seimbang, sehingga segala pemalsuan yang mungkin diciptakan oleh bug tersebut akan muncul di gerbang itu.

## Sumber daya

- [ZIP 258: Penerapan Peningkatan Jaringan NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Penerapan Mitigasi Kerentanan Sementara Orchard dan Peningkatan Jaringan NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Pemulihan Kuantum Ironwood](https://zips.z.cash/zip-2005)
- [Dokumentasi Ironwood](https://zcash.github.io/ironwood/)
- [ZIP 229: Format Transaksi Versi 6](https://zips.z.cash/zip-0229)
- [Ironwood: Pool Terlindungi Baru untuk Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Lihat juga

- [Zcash Peningkatan Jaringan](../start-here/network-upgrades)
- [Pool Terlindungi](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Keamanan Pascakuantum](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash)

---

Seri: [Indeks Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [NU6.2](../zcash-tech/nu6-2) · Berikutnya: [NU7](../zcash-tech/nu7)
