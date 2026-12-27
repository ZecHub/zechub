<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Halaman"/>
</a>

# Overwinter

> Overwinter diluncurkan pada mainnet Zcash di blok 347.500 (26 Juni 2018 UTC).

## Ringkasan Singkat

* Overwinter adalah peningkatan jaringan Zcash pertama, yang diaktifkan pada blok 347.500 pada 26 Juni 2018 (UTC).
* Peningkatan ini tidak menambahkan fitur terlindungi. Tugasnya adalah memastikan setiap peningkatan selanjutnya dapat dirilis dengan aman.
* Mekanisme Peningkatan Jaringan (ZIP 200) memberikan setiap peningkatan ID cabang konsensus dan ketinggian aktivasi.
* Perlindungan replay dua arah (ZIP 143) mengikat setiap tanda tangan ke satu cabang, sehingga transaksi tidak dapat digunakan kembali pada cabang lain.
* Kedaluwarsa transaksi (ZIP 203) menghapus transaksi dari mempool jika tidak ditambang pada ketinggian yang ditetapkan.

## Penjelasan Inti

Apa yang akan Anda pelajari: bagaimana Zcash belajar untuk mengubah aturannya sendiri secara aman, dan mengapa landasan tersebut memungkinkan setiap peningkatan selanjutnya, dimulai dengan Sapling, dapat dilakukan.

Overwinter adalah sebuah Zcash [peningkatan jaringan](../start-here/network-upgrades), yang pertama setelah jaringan diluncurkan. Peningkatan ini didefinisikan dalam beberapa Proposal Peningkatan Zcash: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203), dan [ZIP 143](https://zips.z.cash/zip-0143). Overwinter tidak menambahkan fitur terlindungi baru. Sebagai gantinya, peningkatan ini memperkuat protokol agar peningkatan di masa mendatang dapat dirilis dengan aman. Peningkatan ini didokumentasikan oleh [Electric Coin Company](../zcash-organizations/electric-coin-company) di halaman peningkatan resmi Zcash.

Mengapa ini penting. Mengubah aturan blockchain yang sedang berjalan berbahaya. Jika keliru, dua versi jaringan dapat tidak selaras, atau transaksi yang dimaksudkan untuk satu chain dapat disalin ke chain lain. Sebelum Overwinter, Zcash tidak memiliki cara standar yang aman dari replay untuk mengoordinasikan perubahan aturan. Overwinter memperbaikinya. Ini memberi Zcash proses formal untuk peningkatan dan, yang sama pentingnya, perlindungan replay dua arah, sehingga transaksi yang valid menurut satu set aturan tidak dapat di-replay menurut set aturan lain. Landasan tersebut memungkinkan Sapling, serta setiap peningkatan setelahnya, diaktifkan dengan lancar.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Mekanisme peningkatan jaringan

Overwinter memperkenalkan Mekanisme Peningkatan Jaringan, yang didefinisikan dalam [ZIP 200](https://zips.z.cash/zip-0200). Setiap peningkatan kini menetapkan dua hal: ID cabang konsensus yang menamai kumpulan aturan saat ini, dan ketinggian aktivasi, yaitu blok tempat aturan baru mulai berlaku. Ini memberi setiap orang yang menjalankan perangkat lunak Zcash waktu yang jelas untuk memperbarui sebelum peralihan.

Overwinter sendiri diaktifkan pada mainnet di blok 347.500.

[ZIP 201](https://zips.z.cash/zip-0201) menangani bagaimana node memperlakukan satu sama lain di sekitar sebuah peningkatan jaringan. Sebelum aktivasi, node lebih memilih untuk terhubung ke peer yang menjalankan versi yang sama. Pada saat aktivasi, sebuah node akan memutuskan koneksi dari peer yang berada pada cabang konsensus yang berbeda, sehingga jaringan terpisah secara bersih mengikuti aturan baru alih-alih menjadi bingung.

### Perlindungan replay

Replay adalah ketika seseorang mengambil transaksi yang valid pada satu chain dan menyiarkannya kembali pada chain lain. Overwinter menutup celah tersebut dengan skema tanda tangan baru, yang didefinisikan dalam [ZIP 143](https://zips.z.cash/zip-0143). Ketika dompet menandatangani transaksi, tanda tangan tersebut kini terikat pada ID cabang konsensus chain saat ini. Transaksi yang ditandatangani untuk satu cabang sama sekali tidak valid pada cabang lain, ke arah mana pun. Itulah yang dimaksud dengan perlindungan replay dua arah.

Ini berjalan seiring dengan format transaksi versi 3 baru dari [ZIP 202](https://zips.z.cash/zip-0202), yang terkadang disebut format Overwintered. Format ini menambahkan flag fOverwintered dan ID grup versi yang memperjelas kumpulan aturan konsensus tempat sebuah transaksi berada. Sebagai manfaat tambahan, skema tanda tangan baru juga meningkatkan kecepatan validasi transaksi transparan.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Kedaluwarsa transaksi

[ZIP 203](https://zips.z.cash/zip-0203) menambahkan kedaluwarsa transaksi. Sebuah transaksi kini dapat menetapkan tinggi blok kedaluwarsa. Jika transaksi tersebut belum ditambang pada tinggi tersebut, node akan menghapusnya dari mempool, ruang tunggu untuk transaksi yang belum dikonfirmasi. Sebelum ini, sebuah transaksi dapat tertahan tanpa konfirmasi dalam waktu yang lama. Kedaluwarsa berarti transaksi yang tersendat pada akhirnya akan terhapus dengan sendirinya, yang mengurangi ketidakpastian bagi Anda dan menjaga agar mempool tidak penuh dengan transaksi lama yang belum ditambang.

### Posisi dalam konteks

Overwinter adalah Zcash peningkatan jaringan pertama setelah peluncuran mainnet Oktober 2016, dan dirilis secara sengaja sebelum Sapling. Tugasnya adalah infrastruktur, bukan fitur. Dengan memasang mekanisme peningkatan dan mesin perlindungan-replay terlebih dahulu, hal ini memberikan jalur yang aman bagi setiap peningkatan berikutnya (Sapling, Blossom, Heartwood, Canopy, NU5, dan yang setelahnya) untuk diaktifkan.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Visual / Analogi

Overwinter bekerja seperti jalur kereta api yang beralih ke jadwal baru. Semua orang mengetahui tanggal peralihan tersebut sebelumnya (ketinggian aktivasi) dan nama jadwal baru tersebut (ID cabang konsensus).

Setiap tiket dicap dengan jadwal saat tiket tersebut dibeli. Tiket untuk jadwal lama tidak berguna pada jadwal baru, dan tiket untuk jadwal baru tidak berguna pada jadwal lama (perlindungan replay dua arah). Setiap tiket juga memiliki hari terakhir masa berlaku, sehingga tiket yang tidak digunakan tidak berlaku selamanya (kedaluwarsa transaksi).

## Kesalahan Umum

- **Mengira bahwa Overwinter menambahkan Sapling atau alamat terlindungi.** Tidak ada fitur terlindungi yang ditambahkannya. Sapling hadir empat bulan kemudian di atasnya.
- **Mengira perlindungan replay hanya bekerja dalam satu arah.** Sebuah tanda tangan berkomitmen pada ID cabang konsensus saat ini, sehingga tidak valid pada cabang lain mana pun di kedua arah.
- **Menganggap 25 Juni dan 26 Juni sebagai dua peristiwa berbeda.** Aktivasi terjadi pada pukul 01.37 UTC tanggal 26 Juni 2018, yang merupakan tanggal 25 Juni menurut waktu setempat di banyak zona waktu Barat.
- **Mengharapkan transaksi yang tertahan menunggu di mempool selamanya.** Setelah tinggi blok kedaluwarsanya, node akan menghapusnya.
- **Mengira Anda perlu melakukan sesuatu terkait Overwinter hari ini.** Setiap dompet dan node Zcash saat ini sudah mengikuti aturannya.

## Glosarium

| Istilah | Makna dalam Bahasa Indonesia |
|---|---|
| Peningkatan jaringan (NU) | Perubahan terkoordinasi pada aturan konsensus Zcash, yang diaktifkan pada ketinggian blok tertentu |
| ID cabang konsensus | Pengidentifikasi singkat yang menamai set aturan konsensus saat ini |
| Ketinggian aktivasi | Blok di mana aturan baru dari peningkatan jaringan mulai berlaku |
| Perlindungan replay | Aturan yang menghentikan transaksi valid pada satu chain agar tidak digunakan kembali pada chain lain |
| Mempool | Pool transaksi yang telah disiarkan tetapi belum ditambang ke dalam sebuah blok |
| Kedaluwarsa transaksi | Ketinggian blok kedaluwarsa di mana transaksi yang belum ditambang akan dihapus |

## FAQ

Apakah Overwinter mengubah ZEC atau privasi Anda? Tidak. Overwinter tidak menambahkan fitur baru dan tidak menyentuh transaksi terlindungi. Ini adalah infrastruktur untuk peningkatan jaringan yang aman di masa mendatang. Dana dan privasi Anda tidak terpengaruh.

Apakah Overwinter menambahkan Sapling atau alamat terlindungi? Tidak. Overwinter tidak menambahkan fitur terlindungi apa pun. Ini mempersiapkan landasan agar Sapling dapat diaktifkan dengan aman di kemudian hari.

Apa itu ID cabang konsensus? Ini adalah label singkat yang menamai kumpulan aturan saat ini. Transaksi berkomitmen padanya saat ditandatangani, yang memberikan Zcash perlindungan terhadap pemutaran ulang.

Mengapa beberapa sumber menyebutkan 25 Juni dan yang lainnya 26 Juni? Overwinter diaktifkan pada pukul 01:37 UTC pada 26 Juni 2018. Itu adalah waktu tepat setelah tengah malam UTC, sehingga di banyak zona waktu Barat, jam lokal masih menunjukkan tanggal 25 Juni. Ini adalah blok yang sama dan momen yang sama.

Apa kegunaan dari kedaluwarsa transaksi? Ini berarti transaksi yang tidak pernah ditambang tidak akan tertahan selamanya. Setelah tinggi blok kedaluwarsanya, node akan menghapusnya, sehingga Anda tidak perlu menebak-nebak tentang pembayaran yang tertahan.

Apakah Saya perlu melakukan sesuatu? Tidak. Overwinter diaktifkan pada tahun 2018. Setiap dompet atau node Zcash saat ini sudah mengikuti aturan ini.

## Uji pemahaman Anda

Overwinter tidak menambahkan fitur terlindungi baru. Jadi mengapa ini dianggap sebagai salah satu peningkatan paling penting dalam sejarah Zcash?

<details>
<summary>Jawaban</summary>

Karena hal tersebut membangun mekanisme yang menjadi dasar bagi setiap peningkatan selanjutnya. Overwinter memperkenalkan Mekanisme Peningkatan Jaringan dan perlindungan replay dua arah, memberikan Zcash cara standar dan aman untuk mengubah aturan konsensusnya. Tanpa landasan tersebut, Sapling dan peningkatan setelahnya tidak akan dapat diaktifkan dengan lancar.
</details>

### Sumber Daya

[ZIP 200: Mekanisme Peningkatan Jaringan](https://zips.z.cash/zip-0200)

[ZIP 201: Manajemen Peer Jaringan untuk Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Format Transaksi Versi 3 untuk Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Kedaluwarsa Transaksi](https://zips.z.cash/zip-0203)

[ZIP 143: Validasi Tanda Tangan Transaksi untuk Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Peningkatan Jaringan](https://z.cash/upgrade/overwinter/)

### Lihat juga

[Zcash Peningkatan Jaringan](../start-here/network-upgrades)

[Pool terlindungi](../using-zcash/shielded-pools)

[Full Node](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash)

## Halaman Terkait

- [Sprout](/zcash-tech/sprout): peluncuran awal yang menjadi dasar pengembangan Overwinter.
- [Sapling](/zcash-tech/sapling): peningkatan pertama yang menggunakan jalur yang dibuka oleh Overwinter.
- [ZcashPeningkatan Jaringan](/start-here/network-upgrades): daftar lengkap peningkatan secara berurutan.
- [Transaksi](/using-zcash/transactions): cara kerja transaksi Zcash bagi pengguna.
- [Full Node](/zcash-tech/full-nodes): perangkat lunak yang menegakkan aturan peningkatan.

---

Seri: Indeks Peningkatan Jaringan [](../start-here/network-upgrades) · Sebelumnya: [Sprout](../zcash-tech/sprout) · Berikutnya: [Sapling](../zcash-tech/sapling)