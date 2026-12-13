<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling aktif di mainnet Zcash pada blok 419.200 (29 Oktober 2018, 02.15 UTC).

> **Catatan historis.** Halaman ini menjelaskan Sapling sebagaimana adanya saat diaktifkan pada 29 Oktober 2018. Peningkatan jaringan setelahnya mungkin telah mengubah aturan ini. Untuk melihat kondisi terkini, baca [Peningkatan Jaringan](/start-here/network-upgrades).

Sapling adalah peningkatan jaringan besar kedua untuk jaringan Zcash, yang diaktifkan pada ulang tahun kedua Zcash. Ini adalah hard fork konsensus yang membangun ulang cara transaksi terlindungi (pribadi) disusun. Penerapannya ditetapkan oleh ZIP 205, aturan tanda tangan transaksi baru oleh ZIP 243, dan keduanya dibangun berdasarkan ZIP 200, mekanisme peningkatan jaringan. Detail lengkapnya tersedia di Zcash Spesifikasi Protokol. Electric Coin Company mengembangkan peningkatan ini dan merilis versi pertama yang mendukungnya, zcashd 2.0.0, pada Agustus 2018. Di blockchain, jaringan mengidentifikasi aturan Sapling melalui ID cabang konsensusnya.

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok mainnet 419.200, 29 Oktober 2018, 02.15 UTC |
| **Disebut juga** | Peningkatan Jaringan 2, peningkatan jaringan kedua Zcash |
| **Diterapkan oleh** | [ZIP 205](https://zips.z.cash/zip-0205), dengan [ZIP 243](https://zips.z.cash/zip-0243) untuk tanda tangan transaksi; dirilis dalam zcashd 2.0.0 (Agustus 2018) |
| **ID cabang konsensus** | 76b809bb |
| **Perubahan utama** | Circuit Spend dan Output, alamat terdiversifikasi, viewing key, pembuktian dipisahkan dari penandatanganan |
| **Biaya per transaksi terlindungi** | Beberapa detik dan sekitar 40 MB memori, menurut Electric Coin Company |
| **Trusted setup** | Upacara multi-pihak dua fase (Powers of Tau, lalu MPC Sapling) |

## Mengapa ini penting

Sebelum Sapling, melakukan pembayaran yang benar-benar privat berarti menunggu beberapa menit sementara komputer Anda bekerja keras menggunakan gigabita memori untuk membuat proof. Proses ini terlalu lambat dan berat bagi kebanyakan orang, sehingga banyak pengguna, exchange, dan toko melewatkan transaksi terlindungi dan mengirim ZEC secara terbuka. Sapling memangkas proses tersebut menjadi beberapa detik dan sekitar 40 megabita memori. Perubahan tunggal inilah yang membuat penggunaan ZEC terlindungi praktis dalam kehidupan sehari-hari, baik di ponsel biasa maupun di hardware wallet.

## Analogi visual

Sprout adalah kurir privat yang berjalan kaki mengantarkan setiap surat melintasi negeri — sangat privat, tetapi lambat dan melelahkan. Sapling mengubah kurir yang sama menjadi pesepeda dengan ransel ringan: tetap privat, tetapi cukup cepat untuk pengiriman sehari-hari. Viewing key yang baru ibarat memberi auditor jendela bening untuk melihat buku catatan kurir tanpa pernah menyerahkan kunci untuk membuka muatan.


## Perubahan

Inti Sapling adalah cara yang lebih cepat untuk membuat zero-knowledge proof yang menjaga privasi transaksi terlindungi. Desain Sprout yang asli menggunakan satu circuit pembuktian (circuit JoinSplit) yang lambat dan membutuhkan banyak memori. Sapling menggantinya dengan dua circuit khusus, circuit Spend dan circuit Output, yang dijelaskan dalam Spesifikasi Protokol Zcash. Hasilnya adalah penurunan biaya yang besar. Menurut Electric Coin Company, transaksi terlindungi dapat dibuat hanya dalam beberapa detik dengan sekitar 40 megabita memori. Angka dasar Sprout sebelum Sapling jauh lebih tinggi, yakni sekitar beberapa menit dan beberapa gigabita memori (angka dari sisi Sprout hanya perkiraan, dan halaman ini tidak mencantumkan sumber pasti untuk angka tersebut).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Key baru

Sapling juga memperkenalkan serangkaian alamat dan key terlindungi yang baru. Satu key dapat menghasilkan banyak alamat terdiversifikasi, yaitu alamat pembayaran terpisah yang tidak dapat dikaitkan satu sama lain oleh pengamat luar. Sapling juga menambahkan viewing key: full viewing key atau incoming viewing key memungkinkan Anda berbagi kemampuan untuk melihat detail transaksi sebuah dompet tanpa menyerahkan kemampuan untuk membelanjakan dananya. Ini berguna untuk audit, akuntansi, atau sekadar membuktikan bahwa pembayaran telah dilakukan.

Perubahan terkait lainnya adalah Sapling memisahkan tugas membuat proof dari tugas menandatangani transaksi. Perangkat yang membuat zero-knowledge proof tidak lagi harus menjadi perangkat yang menyimpan kewenangan untuk membelanjakan dana. Pemisahan ini memungkinkan hardware wallet menjaga spending key Anda tetap terisolasi, sementara perangkat terpisah menangani proses pembuktian yang lebih berat.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Trusted setup

Circuit Sapling bergantung pada serangkaian parameter publik yang harus dibuat dengan cermat. Jika satu pihak membuatnya sendiri dan menyimpan data rahasia yang tersisa ("limbah beracun"), pihak tersebut dapat memalsukan proof. Untuk menghindari hal ini, parameter dibuat melalui upacara multi-pihak dua fase. Fase 1, yang disebut Powers of Tau, tidak bergantung pada circuit tertentu, artinya tidak terikat pada circuit khusus milik Sapling. Fase 2, MPC Sapling, dikhususkan untuk circuit tertentu. Keamanan setiap fase terjaga selama setidaknya satu peserta bersikap jujur dan memusnahkan limbah beracunnya, sehingga upacara ini hanya gagal jika semua peserta berkolusi.

## Cara aktivasi

Sapling menyusul Overwinter, peningkatan Juni 2018 yang menyiapkan mekanisme peningkatan jaringan. Electric Coin Company menetapkan ketinggian aktivasi mainnet dalam zcashd 2.0.0, yang dirilis pada Agustus 2018, dan jaringan beralih ke aturan Sapling saat blok 419.200 ditambang. Di blockchain, momen tersebut ditandai oleh ID cabang konsensus Sapling.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Kesalahan Umum

- **Menganggap pembayaran terlindungi selalu dapat digunakan.** Sebelum Sapling, pembuatan proof memerlukan waktu beberapa menit dan gigabita memori, sehingga sebagian besar pengguna, exchange, dan toko sama sekali melewatkan transaksi terlindungi.
- **Menganggap alamat Sapling sama dengan alamat Sprout.** Sapling memperkenalkan jenis alamat dan key tersendiri (serta alamat terdiversifikasi dan viewing key); key Sprout tidak kompatibel dengan alamat Sapling.
- **Mengira trusted setup adalah "rahasia satu perusahaan".** Proses ini merupakan upacara multi-pihak: proof hanya dapat dipalsukan jika semua peserta berkolusi.
- **Mengira Sapling mengubah penerbitan atau saldo.** Peningkatan ini mengubah cara transaksi terlindungi dibuat — tidak ada jumlah ZEC yang terpengaruh.
- **Menganggap pembuktian dan penandatanganan harus dilakukan pada perangkat yang sama.** Pemisahan oleh Sapling justru memungkinkan hardware wallet menjaga spending key tetap terisolasi, sementara perangkat lain membuat proof.


## Perkembangan selanjutnya

Dua peningkatan berikutnya mengubah pool terlindungi di sekitar Sapling:

- **Canopy (18 November 2020)** menghentikan masuknya nilai baru ke pool Sprout yang lebih lama. Baca [Canopy](/zcash-tech/canopy).
- **NU5 (31 Mei 2022)** menambahkan pool Orchard, yang tidak memerlukan trusted setup, serta Unified Address yang dapat memuat receiver Sapling dan Orchard secara bersamaan. Baca [NU5](/zcash-tech/nu5).

Halaman [Halo](/zcash-tech/halo) menjelaskan sistem proof di balik Orchard.

## Glosarium

| Istilah | Arti dalam bahasa sederhana |
|---|---|
| Transaksi terlindungi | Transaksi Zcash privat yang menyembunyikan pengirim, penerima, dan jumlah. |
| Sprout | Protokol terlindungi asli yang diluncurkan bersama Zcash, lebih lambat dan lebih berat daripada Sapling. |
| Circuit Spend dan Output | Dua circuit pembuktian Sapling baru yang menggantikan satu circuit JoinSplit milik Sprout. |
| Alamat terdiversifikasi | Salah satu dari banyak alamat pembayaran yang tidak dapat dikaitkan satu sama lain dan dapat Anda turunkan dari satu key. |
| Viewing Key | Key yang memungkinkan seseorang melihat transaksi dompet tanpa dapat membelanjakan dananya. |
| ID cabang konsensus | Kode singkat yang memberi tahu jaringan aturan peningkatan mana yang diikuti oleh sebuah transaksi. |

## Pertanyaan umum

<FaqItem q="Apakah Sapling mengubah jumlah ZEC yang saya miliki?">

Tidak. Sapling mengubah cara transaksi terlindungi dibuat, bukan jumlah ZEC yang dimiliki siapa pun atau total pasokannya. Saldo Anda tidak terpengaruh.

</FaqItem>

<FaqItem q="Apakah ZEC saya tetap privat setelah Sapling?">

Ya, dan lebih mudah digunakan. Sapling mempertahankan privasi kuat dari transaksi terlindungi dan membuatnya cukup cepat serta murah untuk benar-benar digunakan. Dana terlindungi tetap tersembunyi dengan cara yang sama.

</FaqItem>

<FaqItem q="Apakah saya perlu melakukan sesuatu?">

Anda tidak perlu melakukan apa pun sebagai pemegang. Sapling adalah peningkatan jaringan yang diadopsi oleh perangkat lunak dompet dan node. Dompet modern sudah mendukung alamat Sapling.

</FaqItem>

<FaqItem q="Apa perbedaan antara Sprout dan Sapling?">

Sprout adalah protokol terlindungi pertama dan menggunakan satu circuit pembuktian yang lambat serta membutuhkan banyak memori. Sapling menggantinya dengan circuit Spend dan Output yang lebih cepat, menambahkan viewing key dan alamat terdiversifikasi, serta membuat transaksi terlindungi cukup ringan untuk ponsel dan hardware wallet.

</FaqItem>

<FaqItem q="Mengapa beberapa sumber menyebut 28 Oktober, sementara yang lain menyebut 29 Oktober?">

Ketinggian aktivasi ditetapkan sebelumnya dengan target 28 Oktober 2018. Blok yang benar-benar memicu perubahan, yaitu blok 419.200, ditambang pada dini hari 29 Oktober UTC. Di banyak zona waktu setempat, tanggalnya masih 28 Oktober. Apa pun tanggal yang digunakan, blok dan momennya tetap sama.

</FaqItem>

<FaqItem q="Apa itu viewing key?">

Viewing key memungkinkan Anda berbagi akses baca ke dompet terlindungi. Seseorang yang memiliki full viewing key atau incoming viewing key dapat melihat detail transaksi dompet, tetapi tidak dapat membelanjakan dananya. Baca [Viewing Key](/zcash-tech/viewing-keys) untuk informasi lebih lanjut.

</FaqItem>

## Uji pemahaman Anda

**Menurut Sprout, mengapa begitu banyak orang menghindari transaksi terlindungi, dan bagaimana Sapling mengatasinya?**

Menurut Sprout, pembuatan transaksi terlindungi memerlukan waktu beberapa menit dan menggunakan gigabita memori, sehingga terlalu lambat dan berat bagi sebagian besar pengguna, exchange, dan toko. Sapling memperkenalkan circuit Spend dan Output yang lebih cepat, memangkas prosesnya menjadi beberapa detik dan sekitar 40 megabita, sehingga transaksi terlindungi praktis digunakan di ponsel sehari-hari dan hardware wallet.

## Sumber

- - [ZIP 205: Penerapan Peningkatan Jaringan Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243: Validasi Tanda Tangan Transaksi untuk Sapling](https://zips.z.cash/zip-0243)
- - [Zcash halaman peningkatan Sapling](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: pengumuman Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Pengumuman MPC Sapling](https://electriccoin.co/blog/sapling-mpc/)

## Lihat juga

- - [Pool Terlindungi](/using-zcash/shielded-pools)
- - [Viewing Key](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Peningkatan Jaringan](/start-here/network-upgrades)
- - [Dompet](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Halaman Terkait

- [Viewing Key](./Viewing_Keys.md) — fitur berbagi untuk audit yang diperkenalkan oleh Sapling
- [Sprout](./Sprout.md) — protokol terlindungi asli yang digantikan oleh Sapling
- [Blossom](./Blossom.md) — peningkatan berikutnya dalam rangkaian ini (waktu blok, bukan kriptografi)
- [zk_SNARKS](./zk_SNARKS.md) — teknologi zero-knowledge di balik circuit

---

Seri: [Indeks Peningkatan Jaringan](/start-here/network-upgrades) · Sebelumnya: [Overwinter](/zcash-tech/overwinter) · Berikutnya: [Blossom](/zcash-tech/blossom)
