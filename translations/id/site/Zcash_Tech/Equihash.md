<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Equihash

> Equihash adalah teka-teki proof-of-work yang Zcash diselesaikan oleh para penambang untuk menghasilkan blok. Zcash telah menggunakannya dengan parameter n = 200 dan k = 9 sejak blockchain diluncurkan pada Oktober 2016.

Yang akan Anda pelajari: teka-teki apa yang sebenarnya diselesaikan penambang Equihash, mengapa penyelesaiannya membutuhkan banyak memori sementara pemeriksaannya hampir tidak membutuhkan memori, di mana solusinya berada dalam sebuah blok, bagaimana tingkat kesulitan menjaga agar blok terus dihasilkan setiap 25 detik, dan bagaimana perdebatan tentang perangkat keras penambangan pada 2018 berakhir.

Equihash adalah proof of work yang membutuhkan banyak memori, dirancang oleh Alex Biryukov dan Dmitry Khovratovich dari University of Luxembourg dan dipresentasikan di simposium NDSS pada Februari 2016. Algoritme ini didasarkan pada masalah ulang tahun umum: dari daftar panjang string pseudorandom, temukan sekelompok kecil string yang XOR-nya bernilai nol. Developer Zcash menambahkannya ke alpha testnet pada April 2016, menggantikan proof of work SHA-256d yang digunakan Bitcoin. [spesifikasi protokol](https://zips.z.cash/protocol/protocol.pdf) merangkum tujuannya: Zcash "berupaya mengatasi masalah sentralisasi penambangan dengan menggunakan algoritme proof-of-work Equihash yang membutuhkan banyak memori."

Mengapa ini penting. Proof of work membuat penulisan ulang riwayat Zcash menjadi mahal. Setiap blok harus memuat solusi Equihash yang valid, dan node mengikuti chain valid dengan akumulasi work terbanyak. Pemilihan teka-teki juga menentukan perangkat keras apa yang dapat digunakan untuk menambang. Karena itulah Equihash menjadi pusat salah satu perdebatan terbesar di komunitas.

## Ringkasan

- **Apa itu:** proof of work yang membutuhkan banyak memori dan didasarkan pada masalah ulang tahun umum ([Biryukov dan Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Versi Zcash:** n = 200 dan k = 9 di Mainnet dan Testnet. Solusinya terdiri atas 512 posisi dalam daftar berisi 2.097.152 string, masing-masing sepanjang 200 bit, yang dihasilkan dengan BLAKE2b dari header blok.
- **Dirancang asimetris:** solver dari tantangan penambang Zcash tahun 2016 membutuhkan RAM setidaknya 144 MiB untuk menemukan hampir semua solusi. Setiap proses menemukan rata-rata sekitar 1,88 solusi. Node memeriksa solusi dengan menghitung ulang hanya 512 string.
- **Pemeriksaan blok:** solusi sepanjang 1.344 byte dimasukkan ke header blok, dan hash SHA-256d dari keseluruhan header harus sama dengan atau lebih kecil dari target yang dikodekan dalam `nBits`.
- **Tingkat kesulitan:** dihitung ulang setelah setiap blok. Sejak [NU7](./NU7.md), targetnya adalah satu blok setiap 25 detik, dengan rata-rata dari 102 blok terakhir.
- **ASIC:** perangkat keras penambangan Equihash hadir pada 2018. Panel komunitas yang saat itu dijalankan oleh Zcash Foundation kemudian memilih untuk tidak memprioritaskan resistansi ASIC, dan Zcash tidak pernah mengubah proof of work-nya.
- **Ke depannya:** [Crosslink](./Crosslink_Protocol.md), proposal dari Shielded Labs, akan menambahkan finalitas proof-of-stake, tetapi mempertahankan penambangan proof-of-work. Proposal ini belum aktif di Mainnet.

## Analogi visual

Bayangkan Anda dibagikan sekitar dua juta kartu, masing-masing tercetak dengan pola acak sepanjang 200 simbol yang bergantung pada blok yang ingin Anda tambang. Tugas Anda adalah menemukan 512 kartu yang polanya saling meniadakan sepenuhnya saat ditumpuk. Cara praktisnya adalah bekerja dalam beberapa putaran: pasangkan kartu yang 20 simbol pertamanya cocok, lalu pasangkan pasangan tersebut berdasarkan 20 simbol berikutnya, dan seterusnya, hingga total sembilan putaran. Anda membutuhkan meja yang sangat besar untuk membentangkan kartu-kartu itu, dan meja tersebut mewakili memori. Orang yang memeriksa jawaban Anda tidak membutuhkan meja sama sekali: Anda memberikan 512 nomor kartu, lalu ia mencetak ulang kartu-kartu itu saja dan memeriksa apakah polanya saling meniadakan serta apakah pasangan-pasangannya dibentuk dalam urutan yang benar.

## Cara penambang menemukan solusi

Aturannya tercantum di bagian 7.7.1 dan 5.4.1.11 dalam [spesifikasi protokol](https://zips.z.cash/protocol/protocol.pdf).

1. **Ambil header tanpa solusinya.** Inputnya adalah versi blok, hash blok sebelumnya, root Merkle, hash komitmen blok, waktu, `nBits` dan nonce 32 byte.
2. **Hasilkan daftar.** BLAKE2b, dengan personalisasi `ZcashPoW` serta nilai n dan k, diterapkan pada input tersebut ditambah sebuah counter. Setiap pemanggilan menghasilkan 50 byte, yaitu dua string sepanjang 200 bit. Karena itu, 1.048.576 pemanggilan menghasilkan seluruh daftar yang berisi 2.097.152 string.
3. **Cari dalam daftar.** Temukan 512 posisi berbeda dalam daftar yang string-nya menghasilkan XOR nol. Equihash menambahkan aturan yang disebut pengikatan algoritme: di dalam solusi, setiap kelompok sejajar berisi 2, 4, 8, dan seterusnya hingga 256 string harus lebih dulu menghasilkan nilai XOR yang diawali 20, 40, 60, dan seterusnya hingga 160 bit nol, dan kedua bagian setiap kelompok harus berada dalam urutan tetap. Para perancang menambahkan aturan ini agar metode lain tidak dapat menghasilkan banyak solusi tambahan dengan murah dari daftar yang sama dan agar satu kumpulan posisi tidak dapat diajukan ulang dalam urutan berbeda.
4. **Kemas.** Setiap posisi ditulis sebagai angka 21 bit. 512 dikali 21 bit sama dengan 1.344 byte.
5. **Uji tingkat kesulitannya.** Masukkan solusi ke header dan hash seluruh header dengan SHA-256d. Jika hasilnya sama dengan atau lebih kecil dari target, blok lolos pemeriksaan proof-of-work. Jika tidak, ubah nonce dan mulai lagi. Setiap proses menemukan rata-rata sekitar 1,88 solusi valid ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), dan setiap solusi mendapat kesempatan sendiri untuk memenuhi target.

## Letak solusi dalam sebuah blok

Header blok Zcash mengikuti tata letak Bitcoin, dengan sebuah kolom komitmen tambahan, nonce yang lebih besar, dan solusi Equihash (spesifikasi protokol, bagian 7.6).

| Kolom | Byte | Isinya |
|---|---|---|
| `nVersion` | 4 | Versi blok, saat ini 4 |
| `hashPrevBlock` | 32 | Hash SHA-256d dari header blok sebelumnya |
| `hashMerkleRoot` | 32 | Root Merkle transaksi blok |
| `hashBlockCommitments` | 32 | Sejak NU5, hash root riwayat chain dan root data otorisasi transaksi ([ZIP 244](https://zips.z.cash/zip-0244)); peningkatan sebelumnya menggunakan kolom ini untuk root lain |
| `nTime` | 4 | Stempel waktu, dalam waktu Unix |
| `nBits` | 4 | Target dalam format ringkas, sama seperti format Bitcoin |
| `nNonce` | 32 | Kolom bebas yang diubah penambang di antara percobaan (4 byte pada Bitcoin) |
| `solutionSize` | 3 | Selalu 1.344 |
| `solution` | 1.344 | Solusi Equihash |

Totalnya 1.487 byte untuk setiap header. Kolom ukuran harus menggunakan pengodean sesingkat mungkin. Spesifikasi menjelaskan alasannya: jika tidak, penambang dapat menguji beberapa pengodean untuk solusi yang sama terhadap target, alih-alih hanya satu.

## Mengapa penyelesaian membutuhkan memori, tetapi pemeriksaan tidak

- **Penyelesaian.** Metode per putaran (algoritme Wagner) menyimpan seluruh daftar dan kombinasi yang dibentuknya di memori, serta mengurutkannya di setiap putaran. Sebuah [analisis yang diterbitkan oleh Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) pada November 2016, didanai oleh perusahaan Zcash, menemukan bahwa solver yang diajukan untuk [tantangan miner open source](https://zodl.com/open-source-miner-winners/) milik Zcash membutuhkan setidaknya 144 MiB untuk menemukan hampir semua solusi secara efisien. Analisis itu juga menemukan bahwa versi yang dibatasi hingga 128 MiB masih dapat menemukan 97% solusi.
- **Pemeriksaan.** Node menghitung ulang hanya 512 string yang disebutkan dalam solusi, lalu memeriksa aturan XOR dan urutannya. Makalah Equihash menyebut verifikasi "instan", karena hanya membutuhkan satu hash per string dalam solusi: 512 untuk Zcash.
- **Memori lebih banyak tidak berarti lebih cepat.** Di atas batas minimum, memori tambahan hanya sedikit membantu, terutama karena memungkinkan mesin menjalankan beberapa instance solver sekaligus (Openwall).
- **Heuristik, bukan proof.** Para perancang Equihash berpendapat bahwa penggunaan memori yang lebih sedikit membutuhkan komputasi jauh lebih besar. Catatan [2017](https://doi.org/10.1145/3140649.3140652) oleh Leo Alcock dan Ling Ren menunjukkan bahwa batas untuk pertukaran ini belum diketahui, menyatakan bahwa temuannya tidak mengungkap ancaman langsung, dan menyimpulkan bahwa Equihash harus diperlakukan sebagai skema heuristik tanpa jaminan keamanan yang terbukti secara formal.

## Tingkat kesulitan dan waktu antarblok

Tidak seperti Bitcoin, Zcash menghitung ulang target, dan dengan demikian tingkat kesulitan, setelah setiap blok. Aturan ini didasarkan pada DigiShield v3/v4, dengan penyederhanaan (spesifikasi protokol, bagian 7.7.3):

1. Ambil rata-rata target dari 102 blok terakhir (17 sebelum NU7).
2. Ukur waktu yang dibutuhkan untuk menghasilkan blok-blok tersebut. Gunakan median stempel waktu dari 11 blok di setiap ujung rentang, bukan satu stempel waktu saja.
3. Redam selisih dari waktu yang diharapkan: hanya seperempatnya yang diperhitungkan.
4. Batasi hasilnya antara 84% dan 132% dari waktu yang diharapkan. Karena itu, target baru paling banyak dapat berada 16% di bawah atau 32% di atas rata-rata target.
5. Sesuaikan rata-rata target berdasarkan rasio waktu terukur terhadap waktu yang diharapkan, tanpa pernah melampaui target termudah yang diizinkan oleh aturan.

Waktu yang diharapkan antara blok telah berubah dua kali:

| Mulai dari | Jarak target | Rentang rata-rata |
|---|---|---|
| Peluncuran, Oktober 2016 | 150 detik | 17 blok (2.550 detik) |
| [Blossom](./Blossom.md), blok 653.600, Desember 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 detik | 17 blok (1.275 detik) |
| [NU7](./NU7.md), blok 3.543.405, November 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 detik | 102 blok (2.550 detik) |

[ZIP 218](https://zips.z.cash/zip-0218) menaikkan rentang menjadi 102 blok agar tingkat kesulitan kembali dirata-ratakan selama 2.550 detik waktu nyata, seperti saat peluncuran. Ada dua alasannya: agar serangan manipulasi tingkat kesulitan tidak lebih mudah dilakukan dan untuk mengurangi fluktuasi jangka pendek pada waktu antarblok.

Aturan lain yang penting bagi penambang:

- **Stempel waktu:** waktu sebuah blok harus lebih akhir daripada waktu median 11 blok sebelumnya dan tidak boleh lebih dari 90 menit setelahnya. Node juga menolak blok yang waktunya lebih dari dua jam di masa depan menurut jamnya sendiri.
- **Khusus Testnet:** blok Testnet yang waktunya lebih dari 450 detik setelah blok sebelumnya dapat ditambang pada tingkat kesulitan minimum. Mainnet tidak memiliki aturan ini.
- **Chain terbaik:** setiap blok dihitung sebagai work dengan perbandingan terbalik terhadap targetnya, dan node mengikuti chain valid dengan total work terbanyak.

## Penambangan dalam praktik

- **Pool** berkomunikasi dengan penambang menggunakan versi Zcash dari protokol Stratum, [ZIP 301](https://zips.z.cash/zip-0301). Pool menetapkan bagian pertama nonce 32 byte untuk setiap koneksi agar penambang tidak mengulangi pekerjaan satu sama lain, sementara penambang mengubah sisanya. Pool mengirimkan target dengan `mining.set_target`, dan penambang mengirimkan setiap solusi yang memenuhi target dengan `mining.submit`. Pool menghitung pengajuan ini sebagai share ketika membayar penambang.
- **Hashrate** dihitung dalam solusi per detik (Sol/s) dan kelipatannya, seperti kSol/s. Angka ini tidak dapat dibandingkan dengan hash per detik yang digunakan koin SHA-256.
- **Perangkat keras:** GPU dan CPU masih dapat menjalankan solver Equihash, tetapi bersaing dengan ASIC Equihash di jaringan yang sama. [Zcash Panduan Penambangan](/using-zcash/zcash-mining-guide) membahas perangkat keras, pool, dan profitabilitas.

## ASIC dan perdebatan tahun 2018

- **April 2016:** tulisan dari Zcash Company berjudul [Mengapa Equihash?](https://zodl.com/why-equihash/) menyatakan bahwa menurut mereka ASIC yang hemat biaya tidak mungkin hadir "dalam waktu dekat", dan mereka mungkin akan mengubah proof of work lagi jika menemukan kelemahan pada Equihash.
- **November 2016:** analisis [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) mencatat bahwa Equihash membutuhkan banyak memori, tetapi tidak bersifat sekuensial dalam penggunaan memori. Analisis itu memperkirakan perangkat keras penambangan khusus akan muncul "jika/ketika insentif yang dirasakan sudah cukup besar".
- **Mei 2018:** Bitmain [mengumumkan](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) Antminer Z9 mini, ASIC untuk Equihash, yang dijadwalkan dikirim pada Juni. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) menyatakan akan meneliti resistansi ASIC dan menyiapkan ZIP jika dianggap perlu. Zcash Company [menyatakan](https://zodl.com/zcash-company-statement-on-asics/) bahwa mereka tidak mengambil posisi teknis saat mengirimkan Overwinter dan Sapling, tetapi akan mempertimbangkan peningkatan yang melalui proses ZIP.
- **Juni 2018:** di Zcon0, Montreal, sebuah panel tata kelola komunitas yang dijalankan oleh Zcash Foundation memberikan suara 45 banding 19 untuk tidak memprioritaskan resistansi ASIC, dan 38 banding 26 untuk meneliti opsi jangka panjang ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Hasilnya:** tidak ada perubahan. Spesifikasi protokol saat ini tetap menetapkan n = 200 dan k = 9. Koin lain yang menggunakan kembali parameter Zcash memilih langkah mereka sendiri. Misalnya, Bitcoin Gold [mengumumkan pada Juni 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) bahwa mereka akan beralih ke Equihash dengan n = 144 dan k = 5.

## Masa depan Equihash dan Zcash

- **NU7 membiarkan teka-tekinya tetap sama.** Bagi penambang, perubahan ini mengubah jarak antarblok, rentang rata-rata, subsidi blok, dan cara biaya dibagi. Parameter Equihash tetap sama.
- **Crosslink tetap menggunakan penambangan.** FAQ [Crosslink milik Shielded Labs](https://shieldedlabs.net/crosslink-faq/) menyatakan bahwa Zcash "tetap merupakan blockchain Proof-of-Work" sesuai desainnya: penambang masih menghasilkan blok, sementara finalizer yang didukung ZEC yang di-stake menambahkan lapisan finalitas di sampingnya. Crosslink masih berupa proposal. Proposal ini memerlukan ZIP dan dukungan kuat dari komunitas serta pemegang koin sebelum dapat menjadi bagian dari peningkatan jaringan.

## Kesalahan umum

- **"Equihash adalah fungsi hash."** Ini adalah teka-teki proof-of-work. Algoritme ini menggunakan BLAKE2b untuk membangun daftarnya, dan pemeriksaan tingkat kesulitan terakhir menggunakan SHA-256d.
- **"Equihash tidak dapat ditambang dengan ASIC."** Bisa. ASIC Equihash telah dijual sejak 2018.
- **"RAM lebih banyak berarti hashrate lebih tinggi."** Hanya sampai jumlah yang dibutuhkan solver. Setelah itu, memori tambahan biasanya hanya memungkinkan Anda menjalankan lebih banyak instance solver.
- **"Sol/s sama dengan H/s."** Tidak. Sol/s menghitung solusi Equihash, dan satu proses solver menemukan sekitar dua solusi.
- **"NU7 mengubah algoritme penambangan."** Tidak. Penyesuaian tingkat kesulitan mengurangi work per blok agar blok tercapai setiap 25 detik, tetapi penambang tetap menyelesaikan teka-teki yang sama.
- **"Crosslink akan menggantikan penambang."** Menurut para perancangnya, tidak. Ini menambahkan finalitas di atas proof of work.

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| Proof of work (PoW) | Teka-teki yang mahal untuk diselesaikan dan murah untuk diperiksa, digunakan untuk menentukan siapa yang menambahkan blok berikutnya |
| Equihash | Proof of work yang membutuhkan banyak memori dan digunakan Zcash, dengan n = 200 dan k = 9 |
| Masalah ulang tahun umum | Menemukan beberapa string dalam sebuah daftar yang XOR-nya bernilai nol; masalah matematika yang menjadi dasar Equihash |
| Algoritme Wagner | Metode per putaran untuk menyelesaikan masalah ulang tahun umum |
| Pengikatan algoritme | Aturan Equihash tambahan yang hanya menerima solusi dengan bentuk seperti keluaran metode per putaran |
| Nonce | Kolom header sepanjang 32 byte yang diubah penambang di antara percobaan |
| Target | Angka maksimum yang boleh dicapai hash header; target yang lebih rendah berarti tingkat kesulitan lebih tinggi |
| `nBits` | Pengodean ringkas target yang disimpan dalam setiap header blok |
| Jarak target blok | Rata-rata waktu antarblok yang dituju oleh penyesuaian tingkat kesulitan: 25 detik sejak NU7 |
| Sol/s | Solusi per detik, satuan untuk hashrate Equihash |
| Stratum | Protokol yang digunakan pool dan penambang untuk berbagi pekerjaan ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Chip yang dibuat untuk satu tugas tertentu, dalam hal ini untuk menyelesaikan Equihash |

## Tanya jawab

**Apakah Zcash pernah mengubah proof of work-nya?** Tidak. Parameternya tetap n = 200 dan k = 9 sejak peluncuran. Blossom dan NU7 mengubah frekuensi kedatangan blok, bukan teka-tekinya.

**Mengapa header blok Zcash jauh lebih besar daripada milik Bitcoin?** Terutama karena solusi Equihash sepanjang 1.344 byte, ditambah nonce 32 byte, bukan 4 byte.

**Mengapa blok Testnet terkadang ditemukan dengan work yang hampir nol?** Testnet menerima blok dengan tingkat kesulitan minimum jika waktunya lebih dari 450 detik setelah blok sebelumnya. Mainnet tidak.

**Bisakah saya menambang Zcash dengan kartu grafis?** Anda dapat menjalankan solver GPU, tetapi Anda bersaing dengan ASIC di jaringan yang sama. Baca [Zcash Panduan Penambangan](/using-zcash/zcash-mining-guide) dan periksa profitabilitasnya terlebih dahulu.

**Apakah Equihash memengaruhi privasi saya?** Tidak. Proof of work mengamankan produksi blok. Informasi yang diungkapkan suatu transaksi bergantung pada pool terlindungi dan jenis alamat yang digunakannya; lihat [Siapa yang dapat melihat pembayaran Zcash Anda](/start-here/who-can-see-your-zcash-payment). (Zcash payment)

## Uji pemahaman Anda

1. Berapa banyak posisi dalam daftar yang ada di solusi Zcash Equihash, dan mengapa ukurannya 1.344 byte?
2. Dua pemeriksaan apa yang harus dilalui proof of work sebuah blok?
3. Mengapa NU7 menaikkan rentang rata-rata dari 17 menjadi 102 blok?
4. Apa keputusan panel komunitas pada Juni 2018 tentang resistansi ASIC?

Jawaban: (1) 512 posisi yang masing-masing sepanjang 21 bit, dan 512 × 21 bit = 1.344 byte; (2) solusi harus merupakan solusi Equihash yang valid, dan hash SHA-256d dari seluruh header harus sama dengan atau lebih kecil dari target; (3) untuk meratakan tingkat kesulitan selama 2.550 detik waktu nyata dengan jarak antarblok 25 detik, sehingga manipulasi tingkat kesulitan tidak menjadi lebih mudah dan fluktuasi waktu antarblok berkurang; (4) panel memberikan suara 45 banding 19 untuk tidak memprioritaskan resistansi ASIC, dan Zcash mempertahankan Equihash.

### Sumber

[Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), versi lengkap di [Arsip ePrint Kriptologi](https://eprint.iacr.org/2015/946)

[Zcash Spesifikasi Protokol, bagian 7.6 dan 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Zcash Protokol Stratum](https://zips.z.cash/zip-0301)

[ZIP 208: Jarak Target Blok yang Lebih Pendek](https://zips.z.cash/zip-0208)

[ZIP 218: Jarak Target Blok 25 Detik](https://zips.z.cash/zip-0218)

[Rilis Alpha Baru: Equihash dan Imbalan Pendiri (April 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Mengapa Equihash? (April 2016)](https://zodl.com/why-equihash/)

[Analisis penggunaan skema proof-of-work Equihash oleh Zcash (Openwall, November 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Pengumuman Pemenang Tantangan Miner Open Source (Desember 2016)](https://zodl.com/open-source-miner-winners/)

[Catatan tentang Keamanan Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[ASIC Kripto Terbaru Bitmain Dapat Menambang Zcash (CoinDesk, Mei 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Peran Zcash Foundation dalam Perdebatan Resistansi ASIC Zcash (Mei 2018, arsip)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Pernyataan Zcash Company tentang ASIC (Mei 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash Menolak Resistansi ASIC, Menguntungkan Penambang Besar (CoinDesk, Juni 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink FAQ (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Halaman Terkait

| Halaman | Alasan terkait |
|---|---|
| [Zcash Panduan Penambangan](/using-zcash/zcash-mining-guide) | cara mengarahkan perangkat keras penambangan ke sebuah pool |
| [Zcash Pool Penambangan](/using-zcash/zcash-mining-pools) | pool yang menerima penambang Equihash |
| [NU7](./NU7.md) | peningkatan yang mengubah waktu antarblok menjadi 25 detik |
| [Blossom](./Blossom.md) | peningkatan yang mengubah waktu antarblok dari 150 menjadi 75 detik |
| [Apa yang Sebenarnya Berubah dengan Blok 25 Detik](/research/what-25-second-blocks-actually-change) | rentang tingkat kesulitan dan blok usang setelah NU7 |
| [Crosslink Protokol](./Crosslink_Protocol.md) | lapisan finalitas yang diusulkan, yang akan berada di samping proof of work |
| [Fungsi Hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256, dan fungsi hash lain yang mendasari Zcash |
