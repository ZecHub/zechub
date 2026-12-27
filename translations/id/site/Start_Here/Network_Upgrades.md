# Zcash Peningkatan Jaringan

Zcash berkembang melalui peningkatan jaringan: perubahan terkoordinasi pada aturan yang disepakati semua node, yang masing-masing diaktifkan pada ketinggian blok tertentu. Sebagian besar peningkatan di bawah ini memiliki halaman tersendiri yang menjelaskan dengan bahasa sederhana apa yang diubah dan alasannya. Baru mengenal Zcash? Baca secara berurutan, mulai dari Sprout hingga NU8.

Untuk melihat kisah visual tentang perkembangan privasi Zcash melalui berbagai peningkatan ini, lihat [Evolusi Privasi](https://zechub.wiki/zcash-evolution). Halaman ini adalah indeksnya. Halaman tersebut adalah linimasanya.

<div className="hidden md:block">

| Peningkatan | Aktivasi (UTC) | Blok | ID cabang | Perubahan |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28 Oktober 2016 | genesis | 00000000 | Peluncuran: pool terlindungi pertama dan transaksi privat zk-SNARK |
| [Overwinter](../zcash-tech/overwinter) | 26 Juni 2018 | 347,500 | 5ba81b19 | Perlindungan replay, penentuan versi transaksi, dan kedaluwarsa, sehingga peningkatan yang aman menjadi mungkin |
| [Sapling](../zcash-tech/sapling) | 29 Oktober 2018 | 419,200 | 76b809bb | Transaksi terlindungi yang efisien, cukup cepat untuk ponsel dan dompet perangkat keras |
| [Blossom](../zcash-tech/blossom) | 11 Desember 2019 | 653,600 | 2bb40e60 | Blok lebih cepat, sekitar 75 detik, dan kapasitas pemrosesan lebih tinggi |
| [Heartwood](../zcash-tech/heartwood) | 16 Juli 2020 | 903,000 | f5b9230b | Imbalan penambangan terlindungi dan klien yang lebih ringan (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18 November 2020 | 1,046,400 | e9ff75a6 | Dana Pengembangan, halving pertama, dan penghentian bertahap pool Sprout |
| [NU5](../zcash-tech/nu5) | 31 Mei 2022 | 1,687,104 | c2d6d0b4 | Pool Orchard pada Halo 2 (tanpa trusted setup), alamat terpadu, dan transaksi v5 |
| [NU6](../zcash-tech/nu6) | 23 November 2024 | 2,726,400 | c8e71055 | Kotak penyimpanan dana pengembangan tertunda dan pembagian pendanaan pengembangan yang baru |
| [NU6.1](../zcash-tech/nu6-1) | 24 November 2025 | 3,146,400 | 4dec4df0 | Tata kelola pendanaan tersebut oleh komunitas dan pemegang koin |
| [NU6.2](../zcash-tech/nu6-2) | 3 Juni 2026 | 3,364,600 | 5437f330 | Perbaikan darurat yang mengoreksi sirkuit Orchard |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28 Juli 2026 | 3,428,143 | 37a5165b | Pool Ironwood dan turnstile publik yang memungkinkan siapa pun mengaudit suplai |
| [NU7](../zcash-tech/nu7) | 6 November 2026 | 3,543,405 | 77190ad9 | Blok 25 detik (ZIP 218), daur ulang biaya NSM (ZIP 235+237), penghentian Sprout (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | 17 Desember 2026 | 3,685,000 | 42e13092 | Alamat transparan pascakuantum dengan tanda tangan Bonsai (ZIP 273+274), tanpa setoran baru ke Sapling (ZIP 219), transaksi v7 (ZIP 248) |

</div>

<div className="md:hidden">

| Peningkatan | Aktivasi (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />Peluncuran: pool terlindungi pertama dan transaksi privat zk-SNARK | 28 Oktober 2016<br />Blok genesis |
| [Overwinter](../zcash-tech/overwinter)<br />Perlindungan replay, penentuan versi transaksi, dan kedaluwarsa, sehingga peningkatan yang aman menjadi mungkin | 26 Juni 2018<br />Blok 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Transaksi terlindungi yang efisien, cukup cepat untuk ponsel dan dompet perangkat keras | 29 Oktober 2018<br />Blok 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Blok lebih cepat, sekitar 75 detik, dan kapasitas pemrosesan lebih tinggi | 11 Desember 2019<br />Blok 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Imbalan penambangan terlindungi dan klien yang lebih ringan (FlyClient) | 16 Juli 2020<br />Blok 903,000 |
| [Canopy](../zcash-tech/canopy)<br />Dana Pengembangan, halving pertama, dan penghentian bertahap pool Sprout | 18 November 2020<br />Blok 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />Pool Orchard pada Halo 2 (tanpa trusted setup), alamat terpadu, dan transaksi v5 | 31 Mei 2022<br />Blok 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />Kotak penyimpanan dana pengembangan tertunda dan pembagian pendanaan pengembangan yang baru | 23 November 2024<br />Blok 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Tata kelola pendanaan tersebut oleh komunitas dan pemegang koin | 24 November 2025<br />Blok 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Perbaikan darurat yang mengoreksi sirkuit Orchard | 3 Juni 2026<br />Blok 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />Pool Ironwood dan turnstile publik yang memungkinkan siapa pun mengaudit suplai | 28 Juli 2026<br />Blok 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />Blok 25 detik (ZIP 218), daur ulang biaya NSM (ZIP 235+237), penghentian Sprout (ZIP 2003) | 6 November 2026<br />Blok 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />Alamat transparan pascakuantum dengan tanda tangan Bonsai (ZIP 273+274), tanpa setoran baru ke Sapling (ZIP 219), transaksi v7 (ZIP 248) | 17 Desember 2026<br />Blok 3,685,000 |

</div>

Tanggal ditampilkan dalam UTC. Beberapa dashboard menampilkannya dalam waktu lokal, tetapi blok dan momennya tetap sama. Pemicu tetap untuk setiap peningkatan adalah ketinggian blok aktivasi, bukan tanggal kalender.

### Status NU8

NU8 diaktifkan di Mainnet pada ketinggian **3,685,000** ([ZIP 280](https://zips.z.cash/zip-0280), masih berstatus Draft) pada **17 Desember 2026** (03:33 UTC; malam tanggal 16 Desember di zona waktu AS). Peningkatan ini lebih dahulu aktif di Testnet publik, pada ketinggian **4,726,000**. Rilis node tanpa dukungan Mainnet NU8 dihentikan sebelum ketinggian aktivasi; lihat halaman [NU8](../zcash-tech/nu8) untuk mengetahui perubahan dan hal yang perlu kamu tingkatkan. ID cabang konsensus: `0x42E13092`.

## Cara kerja peningkatan jaringan

- **Ketinggian aktivasi.** Setiap peningkatan diaktifkan pada ketinggian blok tertentu, sehingga semua node mengganti aturan pada blok yang sama. Tanggal kalender hanya perkiraan kapan blok tersebut tercapai.
- **ID cabang.** Setiap peningkatan memiliki ID cabang konsensus yang menjadi dasar penandatanganan transaksi, sehingga transaksi yang dibuat untuk satu peningkatan tidak valid pada peningkatan lain ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Operator node harus melakukan peningkatan.** Node yang tidak ditingkatkan sebelum aktivasi akan terus mengikuti aturan lama dan terputus dari jaringan. Lihat [Full Node](/zcash-tech/full-nodes).
- **Kebanyakan pengguna hanya perlu memperbarui dompet.** Aplikasi dompet menangani aturan transaksi yang baru. Dana dan alamatmu tetap sama.
## NU7

NU7 diaktifkan di Mainnet pada blok **3,543,405** pada 6 November 2026 ([ZIP 259](https://zips.z.cash/zip-0259)). ID cabang konsensusnya adalah `0x77190ad9`. Untuk mengikuti blockchain setelah aktivasi, node memerlukan Zebra 7.0.0 atau yang lebih baru, atau Zakura 1.7.0 atau yang lebih baru.

Yang diterapkan NU7 (ZIP 259):

- **Blok 25 detik** ([ZIP 218](https://zips.z.cash/zip-0218)): satu blok setiap 25 detik, bukan 75 detik, dengan sepertiga imbalan per blok. Penerbitan harian tetap kurang lebih sama.
- **Penghapusan biaya dan Mekanisme Keberlanjutan Jaringan** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): 60% biaya transaksi dari setiap blok dikeluarkan dari peredaran dan dicatat dalam saldo yang akan diterbitkan kembali melalui imbalan blok mulai blok 8,939,664.
- **Tidak ada lagi transaksi versi 4** ([ZIP 2003](https://zips.z.cash/zip-2003)). Blok juga berhenti menerima Sprout JoinSplits (ZIP 218).
- **Aliran pendanaan** ([ZIP 214](https://zips.z.cash/zip-0214) revisi 3, [ZIP 2008](https://zips.z.cash/zip-2008)): dua aliran pendanaan pengembangan diperpanjang hingga setelah halving ketiga NU7, dan penerima baru ditambahkan ke aliran Zcash Community Grants.
- Batas tindakan terlindungi per blok dan jendela perataan kesulitan yang lebih lebar (17 menjadi 102 blok).

NU7 tidak mencakup [Zcash Aset Terlindungi](/zcash-tech/zcash-shielded-assets): ZIP 259 tidak mencantumkan ZIP 226 atau ZIP 227. Untuk mengetahui angka di balik jadwal blok yang baru, lihat [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy).
## NU8

NU8 diaktifkan di Mainnet pada blok **3,685,000** pada 17 Desember 2026 ([ZIP 280](https://zips.z.cash/zip-0280)). ID cabang konsensusnya adalah `0x42E13092`. Peningkatan ini lebih dahulu aktif di Testnet publik, pada ketinggian **4,726,000** (11 Desember 2026).

Yang diterapkan NU8 (ZIP 280):

- **Alamat transparan Bonsai** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): koin transparan yang dikirim ke jenis alamat baru dibelanjakan dengan tanda tangan berbasis hash, yang tidak dapat dipatahkan oleh serangan kuantum yang diketahui. Alamat transparan lama tetap berfungsi seperti sekarang.
- **Tidak ada nilai baru yang masuk ke Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)): pool ini hanya dapat digunakan untuk menarik dana keluar. Koin Sapling yang sudah ada tetap dapat dibelanjakan.
- **Format transaksi v7 yang dapat diperluas** ([ZIP 248](https://zips.z.cash/zip-0248)) dengan biaya eksplisit ([ZIP 2002](https://zips.z.cash/zip-2002)); format v5 dan v6 tetap valid.
- **Pendanaan** ([ZIP 1018](https://zips.z.cash/zip-1018)): aliran Zcash Community Grants dipindahkan ke kotak penyimpanan dana pengembangan dan pembelaan hukum di masa mendatang.

Lihat [NU8, Dijelaskan dengan Sederhana](/zcash-tech/nu8) untuk panduan lengkapnya.
Lihat linimasa [Evolusi Privasi](https://zechub.wiki/zcash-evolution) dan [ZIP 259](https://zips.z.cash/zip-0259) untuk detail lengkap. Linimasa forum: [NU7 Linimasa](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Halaman Terkait

- [Zcash Proposal Peningkatan](/guides/zcash-improvement-proposals): ZIP yang menetapkan setiap peningkatan
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy): jadwal blok, penerbitan, dan perubahan NU7
- [Full Node](/zcash-tech/full-nodes): jalankan node dan pastikan node selalu diperbarui
- [Zcash Tata Kelola](/zcash-community/zcash-governance): cara peningkatan diusulkan dan diputuskan
