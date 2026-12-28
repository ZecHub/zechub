<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood aktif di mainnet Zcash pada blok 903.000 (16 Juli 2020 UTC).

> **Catatan historis.** Halaman ini menjelaskan Heartwood sebagaimana keadaannya saat diaktifkan pada 16 Juli 2020. Peningkatan jaringan berikutnya mungkin telah mengubah aturan ini. Untuk mengetahui kondisi terkini, lihat [Peningkatan Jaringan](/start-here/network-upgrades).

Heartwood adalah Zcash [peningkatan jaringan](../start-here/network-upgrades), hard fork aturan konsensus yang penerapannya ditetapkan dalam [ZIP 250](https://zips.z.cash/zip-0250). Peningkatan ini menggabungkan dua perubahan fitur: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase Terlindungi) dan [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood adalah peningkatan jaringan besar keempat Zcash, dan didukung bersama oleh [Electric Coin Company](../zcash-organizations/electric-coin-company) dan [Zcash Foundation](../zcash-organizations/zcash-foundation). Seperti setiap peningkatan Zcash, peningkatan ini menetapkan id cabang konsensus baru, yaitu penanda yang memberikan perlindungan replay dua arah sehingga transaksi yang dibuat berdasarkan aturan baru tidak dapat diputar ulang di chain lama, dan sebaliknya.

Heartwood diaktifkan pada ketinggian blok tertentu (903.000), bukan pada waktu tertentu.

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok mainnet 903.000, 16 Juli 2020 (UTC) |
| **Diterapkan melalui** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **Id cabang konsensus** | f5b9230b |
| **Coinbase terlindungi** | [ZIP 213](https://zips.z.cash/zip-0213): penambang dapat menerima pembayaran ke output Sapling. Alamat dan nilainya bersifat publik. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): header blok berkomitmen pada Mountain Range Merkle agar proof untuk light client lebih kecil |
| **Didukung oleh** | Electric Coin Company dan Zcash Foundation |
| **Coinbase transparan** | Tetap diizinkan, jadi pembayaran terlindungi bersifat opsional |

## Mengapa ini penting

Penambang memperoleh ZEC yang baru dicetak setiap kali mereka menambang sebuah blok. Sebelum Heartwood, penghasilan tersebut harus masuk ke alamat transparan yang bersifat publik. Siapa pun dapat melihat jumlah penghasilan penambang dan ke mana koin itu dikirim selanjutnya. Heartwood memungkinkan imbalan tersebut masuk ke alamat Sapling terlindungi. Imbalannya sendiri tidak disembunyikan: ZIP 213 mewajibkan alamat dan nilainya bersifat publik. Perubahan yang dibawa perlindungan adalah bahwa saat imbalan itu dibelanjakan kemudian, waktu pemindahannya tidak terungkap. Heartwood juga mengubah header blok untuk mendukung FlyClient, yang memberi light client cara untuk memverifikasi proof-of-work dengan proof yang jauh lebih kecil.

## Coinbase terlindungi

Transaksi coinbase adalah transaksi khusus yang membayarkan imbalan blok. Sebelum Heartwood, output-nya harus transparan, sehingga ZEC yang baru dicetak milik penambang selalu bermula di alamat publik. Heartwood mengubah aturan konsensus sehingga, menurut ZIP 213, transaksi coinbase boleh berisi output Sapling. Sederhananya, penambang kini dapat menerima imbalan langsung ke alamat Sapling terlindungi. Output coinbase transparan tetap didukung, jadi ini merupakan pilihan baru, bukan perubahan yang diwajibkan. Namun, output baru ini tidak disembunyikan: ZIP 213 mewajibkan agar output tersebut dapat dipulihkan dengan viewing key keluar tetap, sehingga alamat tujuan dan nilainya bersifat publik, dan penambang dapat memasukkan teks identifikasi di kolom memo. Hanya pembelanjaan imbalan selanjutnya yang tidak dapat ditautkan. Setelah NU5, alamat Orchard juga dapat digunakan untuk coinbase.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## Mengapa Sapling terlebih dahulu

Coinbase terlindungi secara khusus menargetkan output Sapling, dan ada alasannya. ZIP 213 menjelaskan bahwa peningkatan Sapling membawa perubahan arsitektur dan peningkatan performa yang memungkinkan dana dilindungi langsung dalam transaksi coinbase. Coinbase terlindungi sebelumnya tidak diizinkan, sebagian untuk menjaga implementasi tetap sederhana dan karena transaksi terlindungi membutuhkan banyak sumber daya. Peningkatan performa Sapling membuatnya layak dilakukan. Sapling sendiri telah memperluas aturan lama yang melarang output coinbase terlindungi sehingga aturan itu juga mencakup output Sapling, dan Heartwood melonggarkan aturan tersebut untuk mengizinkannya. Ini merupakan contoh bagus tentang bagaimana peningkatan Zcash dibangun di atas satu sama lain: infrastruktur dari satu peningkatan menjadi fondasi bagi peningkatan berikutnya.

## FlyClient

Heartwood juga mengubah komitmen dalam header blok. Kolom header yang sebelumnya bernama hashFinalSaplingRoot dialihfungsikan dan diganti namanya menjadi hashLightClientRoot. Kini kolom itu berkomitmen pada root Mountain Range Merkle (MMR), struktur berkelanjutan yang dibangun dari data header dan metadata blok sejak peningkatan jaringan sebelumnya diaktifkan, seperti stempel waktu, target kesulitan, root Sapling, akumulasi kerja, dan jumlah transaksi. ZIP 221 menyatakan bahwa perubahan ini mengurangi jumlah header yang dibutuhkan light client dari linear menjadi logaritmik terhadap panjang chain, dengan verifikasi yang benar berprobabilitas tinggi. Proposal itu juga mencatat bahwa proof yang lebih kecil dapat memungkinkan proof SPV Zcash di chain lain. NU5 kemudian mengganti nama kolom itu lagi menjadi hashBlockCommitments (ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Posisi Heartwood

Heartwood adalah satu langkah dalam rangkaian peningkatan Zcash, yang masing-masing menambahkan bagian yang dibutuhkan oleh peningkatan berikutnya. Overwinter dan Sapling hadir pada 2018, Blossom pada 2019, dan Heartwood pada 2020 di blok 903.000. Canopy menyusul pada akhir 2020 di blok 1.046.400. Sapling adalah penghubung utama dalam rangkaian ini untuk Heartwood: peningkatan performanya menjadi alasan ZIP 213 menyatakan bahwa coinbase terlindungi dapat dilakukan.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Penjelasan Inti

Sebelum Heartwood, ZEC yang baru dicetak milik penambang harus bermula di alamat transparan, sehingga siapa pun dapat melihat penghasilan penambang dan melacak ke mana dana itu dikirim. ZIP 213 melonggarkan aturan konsensus agar transaksi coinbase boleh membayar output Sapling, sehingga pembayaran kepada penambang tetap privat sejak pertama kali diterima. Peningkatan ini secara khusus menargetkan Sapling karena pembuktian yang efisien dari Sapling menjadikan perlindungan dalam transaksi coinbase praktis; proof yang berat dari Sprout tidak memungkinkan hal itu.

ZIP 221 mengalihfungsikan kolom header hashFinalSaplingRoot menjadi hashLightClientRoot. Kini kolom itu berkomitmen pada Mountain Range Merkle yang dibangun dari data header blok sebelumnya — stempel waktu, target kesulitan, root Sapling, akumulasi kerja, dan jumlah transaksi. Dengan begitu, light client atau chain lain dapat memverifikasi proof-of-work Zcash dengan proof kecil, tanpa harus mengunduh setiap blok.

## Analogi Visual

Sebelumnya: hari gajian setiap penambang diumumkan di papan pengumuman publik — jumlah dan jejaknya dapat dibaca siapa saja. Sesudahnya: gaji dapat diterima dalam amplop tertutup. Selain itu, setiap blok baru kini membawa segel lilin ringkas yang merangkum semua blok sebelumnya, sehingga orang asing dapat mengonfirmasi seluruh rangkaian kerja sekilas saja, tanpa harus membaca setiap halaman.

## Penjelasan Mendalam

Perubahan aturan ini memiliki latar belakang: Sapling telah memperluas larangan awal atas coinbase terlindungi agar juga mencakup output Sapling, lalu Heartwood mencabut pembatasan itu untuk mengizinkannya — contoh nyata bagaimana infrastruktur dari satu peningkatan menjadi fondasi bagi peningkatan berikutnya. Komitmen MMR bermanfaat bagi dompet ringan dan integrasi lintas chain, yang sebelumnya mengharuskan pengunduhan seluruh chain untuk memverifikasi kerja Zcash. Id cabang konsensus yang ditambahkan saat aktivasi memberikan perlindungan replay dua arah: transaksi yang dibuat berdasarkan aturan baru tidak dapat diputar ulang di chain lama, dan sebaliknya.

## Kesalahan Umum

- **Mengira coinbase terlindungi menjadi wajib.** Output coinbase transparan tetap valid; penambang bebas memilih.
- **Menganggap Sprout dapat menerima coinbase terlindungi.** Hanya output Sapling yang diizinkan — pembuktian Sprout membutuhkan terlalu banyak sumber daya.
- **Mengira FlyClient menghilangkan kebutuhan akan full node.** Fitur ini ditujukan untuk light client dan verifikator lintas chain; full node tetap menjadi jangkar jaringan.
- **Mencari waktu aktivasi yang pasti.** Aktivasi ditetapkan pada blok 903.000, sehingga menit pada jam dindingnya berbeda-beda.
- **Mencampuradukkan hashLightClientRoot dengan hashFinalSaplingRoot yang lama.** Kolom yang sama dialihfungsikan dan diganti namanya.


## Glosarium

| Istilah | Makna sederhana |
|---|---|
| Peningkatan jaringan (NU) | Perubahan terkoordinasi pada aturan konsensus Zcash, yang diaktifkan pada ketinggian blok tertentu |
| Transaksi Coinbase | Transaksi khusus di setiap blok yang membayarkan imbalan blok |
| Alamat Sapling terlindungi | Jenis alamat Zcash privat yang diperkenalkan oleh peningkatan Sapling |
| Coinbase terlindungi | Perubahan Heartwood yang memungkinkan imbalan blok dibayarkan ke alamat Sapling terlindungi |
| FlyClient | Metode yang memungkinkan light client memverifikasi proof-of-work dengan proof berukuran kecil |
| Mountain Range Merkle (MMR) | Ringkasan berkelanjutan dari blok-blok sebelumnya yang menjadi komitmen header blok |
| Id cabang konsensus | Penanda yang mengidentifikasi aturan peningkatan yang diikuti suatu transaksi, digunakan untuk perlindungan replay |

## Pertanyaan umum

<FaqItem q="Apakah Heartwood mengubah ZEC saya atau privasi saya?">

Tidak. Heartwood tidak mengubah dana Anda yang sudah ada. Peningkatan ini menambahkan pilihan bagi penambang untuk menerima imbalan ke alamat terlindungi dan meningkatkan dukungan bagi light client. Saldo dan transaksi terlindungi Anda tidak terpengaruh.

</FaqItem>

<FaqItem q="Apa itu coinbase terlindungi?">

Coinbase adalah transaksi yang membayarkan imbalan blok. Heartwood memungkinkan imbalan itu masuk ke alamat Sapling terlindungi, bukan alamat transparan. Alamat dan nilai output tersebut bersifat publik.

</FaqItem>

<FaqItem q="Apakah penambang kini harus menerima imbalan secara terlindungi?">

Tidak. Coinbase terlindungi bersifat opsional. Output coinbase transparan tetap didukung, sehingga penambang dapat memilih salah satunya.

</FaqItem>

<FaqItem q="Mengapa coinbase terlindungi menggunakan Sapling, bukan pool Sprout yang lebih lama?">

Karena peningkatan performa Sapling membuatnya layak dilakukan. Larangan coinbase terlindungi sebelumnya juga telah diperluas hingga mencakup output Sapling, untuk menjaga peningkatan sebelumnya tetap sederhana, dan Heartwood mencabut larangan itu.

</FaqItem>

<FaqItem q="Apa yang berubah bagi light client?">

Kini header blok berkomitmen pada Mountain Range Merkle dari blok-blok sebelumnya melalui kolom hashLightClientRoot. Dengan begitu, light client dan chain lain dapat memverifikasi proof-of-work Zcash menggunakan proof berukuran logaritmik, alih-alih mengunduh setiap header.

</FaqItem>

## Uji pemahaman Anda

**Sebelum Heartwood, mengapa imbalan blok yang dibayarkan kepada penambang terlihat oleh publik, dan apa yang diubah oleh Heartwood?**

Output Coinbase harus transparan, sehingga imbalan yang baru dicetak untuk penambang selalu masuk ke alamat transparan publik yang dapat diperiksa siapa saja. Heartwood mengubah aturan konsensus (ZIP 213) sehingga transaksi coinbase boleh berisi output Sapling, memungkinkan penambang menerima imbalan langsung ke alamat terlindungi.

## Sumber

- [ZIP 250: Penerapan Peningkatan Jaringan Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase Coinbase Terlindungi](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Perubahan pada Lapisan Konsensus](https://zips.z.cash/zip-0221)
- [Heartwood peningkatan jaringan](https://z.cash/upgrade/heartwood/)

## Lihat juga

- [Zcash Peningkatan Jaringan](../start-here/network-upgrades)
- [Pool Terlindungi](../using-zcash/shielded-pools)
- [Dompet](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## Halaman Terkait

- [Sapling](./Sapling.md) — mekanisme efisien yang memungkinkan coinbase terlindungi
- [Canopy](./Canopy.md) — peningkatan berikutnya dalam rangkaian ini
- [Full Node](./Full_Nodes.md) — fungsi yang tetap disediakan oleh verifikasi penuh
- [Yang Dapat Dilihat Penjelajah Blok](./What_a_Block_Explorer_Can_See.md) — informasi yang diungkap coinbase transparan dibandingkan coinbase terlindungi

---

Seri: [Indeks Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [Blossom](../zcash-tech/blossom) · Berikutnya: [Canopy](../zcash-tech/canopy)
