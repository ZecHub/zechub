<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy mulai beroperasi di mainnet Zcash pada blok 1.046.400 (18 November 2020 UTC).

> **Catatan historis.** Halaman ini menjelaskan Canopy sebagaimana adanya saat diaktifkan pada 18 November 2020. Peningkatan jaringan berikutnya mungkin telah mengubah aturan ini. Untuk mengetahui kondisi terkini, lihat [Peningkatan Jaringan](/start-here/network-upgrades).

Canopy adalah peningkatan jaringan kelima Zcash, yang juga disebut Network Upgrade 4 (NU4). Peningkatan ini diterapkan melalui [ZIP 251](https://zips.z.cash/zip-0251), dan diaktifkan pada blok mainnet 1.046.400, 18 November 2020 (UTC), bersamaan dengan halving imbalan blok pertama Zcash. Canopy terutama merupakan peningkatan tata kelola dan moneter. Peningkatan ini mengakhiri imbalan pendiri awal dan memulai Zcash Development Fund yang baru, yang mendanai Electric Coin Company, Zcash Foundation, dan penerima hibah independen. Kebijakan di balik dana tersebut dihasilkan melalui proses tata kelola komunitas yang panjang pada 2019.

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok mainnet 1.046.400, 18 November 2020 (UTC) |
| **Disebut juga** | Network Upgrade 4 (NU4), peningkatan jaringan kelima Zcash |
| **Diterapkan melalui** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **Perubahan utama** | Imbalan pendiri digantikan oleh Development Fund |
| **Porsi dana** | 20% dari setiap imbalan blok; penambang memperoleh 80% |
| **Pembagian dana** | 35% Bootstrap (ECC), 25% Zcash Foundation, 40% Hibah Besar |
| **Pool Sprout** | Tidak ada nilai baru yang dapat ditambahkan mulai blok ini. Sejak NU7 (6 November 2026), ZEC yang masih ada di dalamnya tidak dapat dibelanjakan |

## Mengapa ini penting

Zcash mendanai pengembangannya sendiri dari imbalan blok karena tidak ada perusahaan yang mendukungnya. Imbalan pendiri yang mendanai tahun-tahun awalnya dijadwalkan berakhir pada halving pertama. Canopy menjadi penggantinya: peningkatan ini mengalokasikan porsi tetap dari setiap imbalan blok ke Development Fund dan menetapkan pihak yang menerimanya. Model tersebut disempurnakan oleh peningkatan-peningkatan berikutnya, hingga [NU6.1](/zcash-tech/nu6-1).

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## Dana pengembangan

Canopy mengakhiri imbalan pendiri awal dan menggantinya dengan Zcash Development Fund. Perubahan ini berlaku pada blok yang sama dengan halving pertama Zcash, saat imbalan blok turun dari 6,25 ZEC menjadi 3,125 ZEC. Jadi, imbalan penambang berkurang setengah pada hari yang sama ketika bagian baru dari imbalan yang lebih kecil itu mulai dialirkan untuk pengembangan.

Dana ini ditetapkan untuk berjalan selama empat tahun, dari halving pertama pada November 2020 hingga halving kedua pada 2024. Kebijakan yang disepakati dituangkan dalam [ZIP 1014](https://zips.z.cash/zip-1014). Mekanisme konsensus yang benar-benar menyalurkan dana tersebut adalah mekanisme funding stream: [ZIP 207](https://zips.z.cash/zip-0207) memperkenalkan cara umum untuk mengarahkan sebagian subsidi blok kepada penerima yang telah ditentukan, sedangkan [ZIP 214](https://zips.z.cash/zip-0214) menetapkan aturan khusus dan alamat penerima untuk Development Fund.

## Cara dana dibagi

Development Fund menerima 20 persen dari setiap imbalan blok. Penambang memperoleh 80 persen sisanya. Porsi 20 persen tersebut kemudian dibagi menjadi tiga bagian, mengikuti ZIP 1014.

1. 35 persen untuk Project Bootstrap, organisasi induk Electric Coin Company.
2. 25 persen untuk Zcash Foundation.
3. 40 persen untuk Hibah Besar, yang mendanai pekerjaan independen dan dikelola oleh Zcash Foundation. Hibah Besar kemudian menjadi Zcash Community Grants (ZCG).

Jika dihitung berdasarkan keseluruhan imbalan blok, bukan hanya dana tersebut, pembagiannya menjadi 7 persen untuk Electric Coin Company, 5 persen untuk Zcash Foundation, dan 8 persen untuk Hibah Besar. Kedua cara penyebutan itu menunjukkan angka yang sama.

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Perubahan pool Sprout

Canopy juga mulai menghentikan pool terlindungi tertua. Sprout adalah pool terlindungi pertama Zcash, dan Canopy mulai menghentikannya secara bertahap melalui [ZIP 211](https://zips.z.cash/zip-0211).

Sejak Canopy diaktifkan, tidak ada nilai baru yang dapat ditambahkan ke pool Sprout. Secara teknis, kolom vpub_old pada setiap JoinSplit harus bernilai nol. Dana yang sudah ada di Sprout masih dapat ditarik, sehingga tidak ada yang kehilangan akses, tetapi pool ini hanya akan terus menyusut. Ini merupakan langkah pertama menuju penghentian pool Sprout lama demi pool terlindungi yang lebih baru. NU7 kemudian membuat ZEC yang masih berada di Sprout tidak dapat dibelanjakan; lihat [Sprout](/zcash-tech/sprout).

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Tambahan teknis

Selain perubahan pendanaan, Canopy menyertakan dua ZIP teknis yang lebih kecil. [ZIP 212](https://zips.z.cash/zip-0212) mengubah cara penerima memperoleh rahasia ephemeral Sapling, dengan menurunkannya dari plaintext note. [ZIP 215](https://zips.z.cash/zip-0215) menetapkan aturan eksplisit untuk memvalidasi tanda tangan Ed25519, sehingga setiap node menyepakati tanda tangan mana yang dianggap valid.

## Penjelasan Inti

Zcash mendanai pengembangannya sendiri dari imbalan blok karena tidak ada perusahaan yang mendukungnya. Imbalan pendiri mendanai tahun-tahun awal dan dijadwalkan berakhir pada halving pertama, sehingga penggantinya harus tersedia sebelum tenggat tersebut. Canopy menjadi penggantinya: ZIP 207 memperkenalkan mekanisme funding stream umum yang mengarahkan sebagian subsidi blok ke alamat penerima yang telah ditentukan, sedangkan ZIP 214 menetapkan aturan dan alamat khusus untuk Development Fund. Jika dihitung berdasarkan keseluruhan imbalan, bukan hanya dana tersebut, pembagiannya adalah 7% ECC, 5% Zcash Foundation, dan 8% untuk Hibah Besar — angka yang sama, hanya dihitung dengan dua cara berbeda.

Canopy juga mulai menghentikan Sprout, pool terlindungi tertua Zcash: sejak diaktifkan, kolom vpub_old pada setiap JoinSplit harus bernilai nol, sehingga nilai dapat keluar dari Sprout, tetapi tidak dapat masuk kembali.

## Analogi visual

Canopy adalah momen ketika fase gaji pendiri sebuah startup berakhir dan konstitusi mulai berlaku: sejak blok tersebut, 20 sen dari setiap dolar yang dicetak jaringan dialokasikan untuk pemeliharaan dan dibagi 35/25/40 di antara tiga departemen. Pada saat yang sama, gudang lama (Sprout) ditutup untuk penyimpanan baru — siapa pun masih dapat mengambil barangnya, tetapi tidak ada barang baru yang bisa masuk.

## Pembahasan Mendalam

Funding stream diberlakukan melalui konsensus, bukan kepercayaan: node menolak blok yang coinbase-nya tidak membayar bagian yang telah ditentukan kepada penerima yang telah ditentukan. Canopy sengaja diaktifkan pada blok halving, sehingga imbalan penambang berkurang setengah pada saat yang sama ketika bagian baru dari imbalan yang lebih kecil mulai dialirkan untuk pengembangan. ZIP 212 mengubah cara rahasia ephemeral Sapling diturunkan (dari plaintext note), dan ZIP 215 menetapkan aturan penerimaan Ed25519 secara eksplisit agar setiap node memvalidasi tanda tangan dengan cara yang sama — perubahan kecil yang menghilangkan sejumlah besar potensi ambiguitas konsensus.

## Kesalahan Umum

- **Mengira Canopy adalah halving itu sendiri.** Keduanya diaktifkan pada blok yang sama, tetapi merupakan perubahan yang berbeda: ZIP 251 (Canopy) dan jadwal penerbitan.
- **Mengira 20% diambil dari porsi baru milik penambang.** Penambang tetap memperoleh 80%; dana menerima 20% dari imbalan blok.
- **Mengira dana Sprout dibekukan atau dihancurkan.** Penarikan tetap dapat dilakukan — hanya setoran baru yang dihentikan.
- **Menganggap “35/25/40 dari dana” dan “7/5/8 dari imbalan” sebagai pembagian yang berbeda.** Angkanya sama, tetapi dihitung berdasarkan nilai dasar yang berbeda.
- **Menyebut Canopy sebagai peningkatan kriptografi.** Peningkatan ini terutama berkaitan dengan tata kelola dan kebijakan moneter; ZIP teknisnya hanya berupa penyesuaian kecil.

## Glosarium

| Istilah | Makna sederhana |
|---|---|
| Imbalan pendiri | Model pendanaan awal yang mendanai pengembangan Zcash pada tahun-tahun awal dan dijadwalkan berakhir pada halving pertama |
| Development Fund | Porsi 20 persen dari setiap imbalan blok yang dialokasikan Canopy untuk pengembangan hingga halving kedua |
| Imbalan blok (subsidi) | ZEC baru yang dibuat dan dibayarkan setiap kali sebuah blok ditambang |
| Halving | Peristiwa terjadwal ketika imbalan blok dipotong setengah |
| Funding stream | Mekanisme konsensus (ZIP 207) yang mengarahkan sebagian subsidi blok ke alamat penerima yang telah ditentukan |
| Pool Sprout | Pool terlindungi awal Zcash, yang tidak lagi menerima nilai baru sejak Canopy |

## Pertanyaan umum

<FaqItem q="Does Canopy change my ZEC or my privacy?">

Tidak. Canopy berkaitan dengan cara pendanaan pengembangan serta beberapa aturan teknis. Saldo dan transaksi terlindungi Anda tidak terpengaruh.

</FaqItem>

<FaqItem q="Did Canopy cut the block reward?">

Canopy diaktifkan pada blok yang sama dengan halving pertama Zcash, yang menurunkan imbalan dari 6,25 ZEC menjadi 3,125 ZEC. Halving merupakan bagian dari kebijakan moneter Zcash. Tugas Canopy adalah menentukan penggunaan sebagian dari imbalan yang lebih kecil tersebut.

</FaqItem>

<FaqItem q="What is the Development Fund for?">

Dana ini mendanai orang-orang yang membangun Zcash. Dana tersebut disalurkan kepada Electric Coin Company (melalui Project Bootstrap), Zcash Foundation, dan Hibah Besar, yang mendukung pekerjaan independen.

</FaqItem>

<FaqItem q="Can I still use funds in the Sprout pool?">

Tidak lagi. Setelah Canopy, Anda masih dapat menarik dana yang sudah ada di Sprout, tetapi tidak dapat menambahkan nilai baru. NU7 diaktifkan pada 6 November 2026 dan menolak transaksi versi 4, satu-satunya format yang dapat membelanjakan Sprout, sehingga ZEC yang tersisa di pool kini tidak dapat dibelanjakan. Lihat [Sprout](/zcash-tech/sprout).

</FaqItem>

<FaqItem q="Is the Development Fund permanent?">

Tidak. Dana ini ditetapkan untuk berjalan selama empat tahun, dari halving pertama pada November 2020 hingga halving kedua pada 2024, sehingga komunitas memiliki waktu untuk melihat cara kerjanya sebelum meninjaunya kembali.

</FaqItem>

<FaqItem q="How does Canopy relate to NU6 and NU6.1?">

Canopy menetapkan pembagian pendanaan menjadi tiga bagian dan mekanisme funding stream. Peningkatan-peningkatan berikutnya, termasuk NU6 dan NU6.1, meninjau kembali dan membentuk ulang Development Fund yang dibangun di atas dasar tersebut.

</FaqItem>

## Uji pemahaman Anda

**Canopy diaktifkan tepat pada blok yang sama dengan halving pertama Zcash. Mengapa waktu tersebut dipilih, dan apa yang akan terjadi pada pendanaan pengembangan jika tidak ada Canopy?**

Imbalan pendiri awal dijadwalkan berakhir pada halving pertama. Tanpa Canopy, seluruh imbalan blok pascahalving yang lebih kecil akan diberikan kepada penambang, sehingga tidak ada pendanaan tingkat protokol untuk pengembangan. Canopy mengganti imbalan pendiri dengan Development Fund tepat pada blok tersebut, sehingga pendanaan berlanjut tanpa jeda.

## Sumber

- [ZIP 251: Penerapan Canopy Peningkatan Jaringan](https://zips.z.cash/zip-0251)
- [ZIP 1014: Pembentukan Dev Fund untuk ECC, ZF, dan Hibah Besar](https://zips.z.cash/zip-1014)
- [ZIP 207: Funding Streams](https://zips.z.cash/zip-0207)
- [ZIP 214: Aturan konsensus untuk Development Fund Zcash](https://zips.z.cash/zip-0214)
- [ZIP 211: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Chain Sprout](https://zips.z.cash/zip-0211)
- [Canopy Peningkatan Jaringan](https://z.cash/upgrade/canopy/)

## Lihat juga

- [Zcash Peningkatan Jaringan](/start-here/network-upgrades)
- [Development Fund](/start-here/development-fund)
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy)
- [Pool Terlindungi](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Zcash Tata Kelola](/zcash-community/zcash-governance)

## Halaman Terkait

- [Sprout](./Sprout.md) — pool yang Canopy tidak lagi menerima setoran baru
- [Heartwood](./Heartwood.md) — peningkatan sebelumnya dalam rangkaian ini
- [NU5](./NU5.md) — peningkatan berikutnya, yang meluncurkan Orchard
- [NU6.1](./NU6_1.md) — penyempurnaan terbaru dalam pendanaan pengembangan

---

Seri: indeks [Peningkatan Jaringan](/start-here/network-upgrades) · Sebelumnya: [Heartwood](/zcash-tech/heartwood) · Berikutnya: [NU5](/zcash-tech/nu5)
