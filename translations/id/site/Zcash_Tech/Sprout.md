<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Halaman"/>
</a>

# Sprout

> Zcash diluncurkan pada 28 Oktober 2016, dengan pool terlindungi Sprout.

> **Peringatan:** NU7 diaktifkan di mainnet pada ketinggian 3.543.405 pada 6 November 2026 (UTC; lihat [ZIP 259](https://zips.z.cash/zip-0259)). Sejak saat itu, ZEC di pool Sprout tetap tidak dapat dibelanjakan karena transaksi versi 4 tidak lagi valid (ZIP 2003). Untuk mengetahui opsi pemulihan, baca [Memulihkan dana](../using-zcash/recovering-funds).

## Ringkasan

* Sprout meluncurkan Zcash, yang aktif sejak blok genesis pada 28 Oktober 2016.
* Versi ini menghadirkan transaksi terlindungi zk-SNARK praktis pertama: pengirim, penerima, dan jumlah tetap tersembunyi, dan jaringan dapat memverifikasi transaksi tersebut.
* Parameter publiknya berasal dari Ceremony, penyiapan enam orang yang tetap aman jika salah satu peserta menghancurkan bagian rahasianya.
* Sprout menjadi dasar bagi setiap peningkatan jaringan berikutnya. ZIP 200 memberi label aturannya sebagai ID cabang konsensus 0.
* Sejak NU7, ZEC yang tersisa di pool Sprout tidak dapat dibelanjakan. Koin tersebut tidak dibakar. Lihat [Memulihkan dana](/using-zcash/recovering-funds).

## Penjelasan Inti

Apa yang akan Anda pelajari: Sprout adalah tempat di mana Zcash dimulai, pertama kalinya uang privat dan dapat diverifikasi berjalan pada blockchain yang aktif.

Sprout adalah peluncuran asli dari jaringan Zcash, bukan [peningkatan jaringan yang terjadi kemudian](../start-here/network-upgrades). Jaringan ini mulai aktif pada blok genesis pada 28 Oktober 2016. Tidak ada ZIP yang mendefinisikan Sprout: proses ZIP dimulai belakangan dengan Overwinter, sehingga Sprout dijelaskan oleh Spesifikasi Protokol Zcash asli dan konstruksi Zerocash yang menjadi dasarnya. [Electric Coin Company](../zcash-organizations/electric-coin-company) (kemudian Electric Coin Company Zerocoin), yang dipimpin oleh Zooko Wilcox, membangun dan meluncurkannya. Sprout memperkenalkan transaksi terlindungi zk-SNARK praktis pertama dan pool terlindungi yang asli, sehingga orang dapat mengirim ZEC dengan pengirim, penerima, dan jumlah yang tersembunyi sementara jaringan tetap memeriksa bahwa saldo tersebut telah sesuai. Nama tersebut menandakan sebuah chain muda yang sedang berkembang, yang diharapkan tim akan terus tumbuh.

Mengapa ini penting. Setiap blockchain publik sebelum Sprout menampilkan pembayaran Anda secara terbuka: siapa pun dapat melihat siapa yang membayar siapa dan berapa jumlahnya. Sprout adalah jaringan permissionless live pertama yang menyembunyikan detail tersebut namun tetap membuktikan bahwa tidak ada yang berbuat curang. Hal ini penting bagi privasi finansial biasa, jenis privasi yang Anda harapkan dari uang tunai atau rekening koran yang tidak dapat dibaca oleh orang lain. Ini juga membuktikan bahwa privasi on-chain yang kuat dapat berfungsi dalam praktiknya, melampaui sekadar desain di atas kertas. Ceremony trusted-setup yang memungkinkan hal tersebut menjadi titik acuan bagi karya kriptografi selanjutnya, dan sistem proving Sprout yang lambat serta berat memori yang disertakan adalah alasan utama yang mendorong tim untuk membangun Sapling dua tahun kemudian.

### Pool terlindungi pertama

Sprout menciptakan dua jenis alamat. Alamat transparan (t-addresses) bekerja seperti Bitcoin, dengan detail yang terlihat pada buku besar publik. Alamat terlindungi (z-addresses) mengirim dana ke dalam Sprout [pool terlindungi](../using-zcash/shielded-pools), di mana pengirim, penerima, dan jumlahnya tetap tersembunyi. Rahasianya adalah [zk-SNARKs](../zcash-tech/zk-snarks), zero-knowledge proofs yang memungkinkan sebuah transaksi menunjukkan bahwa transaksi tersebut valid, tanpa double spend dan dengan saldo yang sesuai, tanpa mengungkapkan detail apa pun. Sprout adalah pertama kalinya hal ini dijalankan dalam produksi pada cryptocurrency yang aktif.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Upacara

zk-SNARKs di Sprout membutuhkan sekumpulan parameter publik, dan pembuatannya secara aman memerlukan pengaturan satu kali yang disebut Ceremony. Enam partisipan di lokasi terpisah yang berjauhan masing-masing menghasilkan sebuah bagian rahasia, yang disebut toxic waste. Jika ada seseorang yang berhasil menyatukan kembali semua bagian tersebut, mereka dapat memalsukan ZEC dari ketiadaan. Desain ini mengubah risiko tersebut menjadi aturan sederhana: selama setidaknya satu partisipan menghancurkan bagian mereka, rahasia lengkap tersebut tidak akan pernah bisa dibangun kembali, sehingga pemalsuan tetap mustahil dilakukan. Partisipan yang telah disebutkan secara publik meliputi Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, dan Derek Hinch dari NCC Group. Satu partisipan memilih untuk tetap anonim.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Asal-usul

Sprout merupakan fondasi yang menjadi dasar bagi setiap perubahan berikutnya. Ketika mekanisme peningkatan jaringan hadir bersama Overwinter, mekanisme tersebut memberi label aturan asli sebagai consensus branch ID 0, yang berarti belum ada peningkatan jaringan yang diterapkan. Segala sesuatu sejak saat itu (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, dan seterusnya) berada pada rantai yang dimulai oleh Sprout. Peluncurannya diumumkan pada Agustus 2016 untuk genesis pada 28 Oktober; The Ceremony berlangsung pada minggu-minggu sebelumnya, dan timestamp yang di-hardcode pada blok genesis tercatat pada 28 Oktober 2016, pukul 07.56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Visual / Analogi

Sprout bekerja seperti kantor pos pertama dengan dinding kaca. Semua orang dapat melihat surat masuk dan keluar, serta memeriksa bahwa setiap prangko telah dibayar. Tidak seorang pun dapat membaca nama pada amplop atau melihat isinya.

Ceremony tersebut bekerja seperti cetakan stempel utama yang dipotong menjadi enam bagian dan diberikan kepada enam orang di berbagai kota. Setiap orang melelehkan bagiannya setelah tugas selesai. Jika bahkan satu bagian hilang, tidak seorang pun dapat membangun kembali cetakan tersebut dan mencetak stempel palsu.

## Kesalahan Umum

- **Menyebut Sprout sebagai peningkatan jaringan.** Sprout adalah peluncuran itu sendiri. Telah aktif sejak blok 0, sehingga tidak memiliki ketinggian aktivasi.
- **Mencari Sprout ZIP.** Proses ZIP dimulai kemudian dengan Overwinter. Sprout dijelaskan oleh Spesifikasi Protokol Zcash dan konstruksi Zerocash.
- **Mengira Anda harus memercayai keenam peserta Ceremony.** Seorang peserta jujur yang memusnahkan bagiannya cukup untuk meniadakan ZEC yang dipalsukan.
- **Menganggap dompet Anda menggunakan pool Sprout saat ini.** Sebagian besar dompet menggunakan pool terlindungi yang lebih baru mulai dari Sapling dan seterusnya.
- **Berharap memindahkan ZEC keluar dari Sprout setelah NU7.** Transaksi versi 4 tidak lagi valid, sehingga dana Sprout tidak dapat dibelanjakan di jaringan saat ini.

## Glosarium

| Istilah | Makna dalam Bahasa Inggris sederhana |
|---|---|
| zk-SNARK | Sebuah zero-knowledge proof yang menunjukkan bahwa suatu transaksi valid tanpa mengungkapkan pengirim, penerima, atau jumlahnya |
| Shielded pool | Sisi privat dari Zcash di mana jumlah dan pihak-pihak terkait disembunyikan. Pool Sprout adalah yang pertama |
| z-address and t-address | z-address bersifat terlindungi dan menjaga detail tetap privat. t-address bersifat transparan dan menampilkan detail pada ledger publik |
| The Ceremony | Setup multi-party tahun 2016 yang menghasilkan parameter publik Sprout dan kemudian membuang toxic waste |
| Toxic waste | Potongan secret key dari The Ceremony yang harus dimusnahkan agar ZEC tidak dapat dipalsukan |
| Consensus branch id 0 | Label untuk aturan Sprout, yang berarti baseline sebelum adanya peningkatan jaringan apa pun |

## FAQ

Apakah Sprout mengubah ZEC atau privasi Anda saat ini? Tidak. Sprout adalah sejarah, peluncuran yang memulai rantai tempat ZEC Anda berada. Koin Anda dan privasi Anda saat ini bergantung pada dompet dan pool terlindungi yang Anda gunakan sekarang, bukan pada apa pun yang perlu Anda lakukan terkait Sprout.

Mengapa tidak ada nomor ZIP untuk Sprout? Proses ZIP dimulai belakangan, dengan peningkatan Overwinter. Sprout adalah peluncuran awal, yang dijelaskan oleh Spesifikasi Protokol Zcash dan konstruksi Zerocash yang menjadi dasarnya. ZIP 200 hanya menyebut Sprout secara retrospektif, sebagai ID cabang konsensus 0, garis dasar sebelum peningkatan apa pun.

Apakah saya perlu memercayai enam orang dalam Ceremony? Penyiapan dirancang agar Anda hanya perlu memercayai satu dari mereka yang jujur. Masing-masing memegang satu bagian rahasia, dan selama satu peserta menghancurkan bagiannya, rahasia lengkap tidak akan pernah dapat dibangun kembali, dan tidak seorang pun dapat memalsukan ZEC. Lima peserta telah disebutkan secara publik, dan satu tetap anonim.

Apakah pool Sprout adalah yang digunakan dompet saya saat ini? Kemungkinan besar tidak. Sprout adalah pool terlindungi pertama, tetapi peningkatan selanjutnya seperti Sapling memperkenalkan desain terlindungi yang lebih cepat, dan sebagian besar dompet menggunakan pool yang lebih baru saat ini. Sprout tetap penting sebagai karya yang membuktikan bahwa transaksi yang privat dan dapat diverifikasi dapat berjalan di jaringan yang aktif.

Apa yang membuat Sprout berbeda dari Bitcoin? Bitcoin menempatkan setiap pembayaran pada buku besar publik di mana jumlah dan alamat dapat terlihat. Sprout menambahkan transaksi terlindungi yang menyembunyikan pengirim, penerima, dan jumlahnya namun tetap memungkinkan jaringan untuk mengonfirmasi bahwa transaksi tersebut valid. Ia juga tetap mempertahankan alamat transparan, sehingga kedua gaya tersebut hidup di chain yang sama.

## Uji pemahaman Anda

Sprout sering disebut sebagai peningkatan jaringan dengan tinggi aktivasi. Mengapa hal tersebut tidak sepenuhnya tepat?

<details>
<summary>Jawaban</summary>

Sprout adalah peluncuran awal Zcash, bukan peningkatan yang lebih baru. Ini telah aktif sejak blok genesis (blok 0) pada 28 Oktober 2016, sehingga tidak ada tinggi aktivasi yang dapat dirujuk. Mekanisme peningkatan jaringan hadir kemudian dan menandai aturan Sprout sebagai ID cabang konsensus 0, dasar sebelum peningkatan apa pun.
</details>

### Sumber Daya

[ZIP 200: Mekanisme Peningkatan Jaringan](https://zips.z.cash/zip-0200)

Peningkatan jaringan [Zcash](https://z.cash/upgrade/)

[Electric Coin Company: Peluncuran Zcash Sprout ](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Desain Upacara](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Lihat juga

[Pool terlindungi](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash Peningkatan Jaringan](../start-here/network-upgrades)

[Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Halaman Terkait

- [Overwinter](/zcash-tech/overwinter): peningkatan jaringan pertama setelah Sprout.
- [Sapling](/zcash-tech/sapling): desain terlindungi yang lebih cepat setelah Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): proof yang membuat transaksi Sprout bersifat privat dan dapat diverifikasi.
- [Pool Terlindungi](/using-zcash/shielded-pools): bagaimana pool Sprout dibandingkan dengan pool yang digunakan saat ini.
- [NU7](/zcash-tech/nu7): peningkatan yang mengakhiri pengeluaran dari pool Sprout.
- [Pemulihan Dana](/using-zcash/recovering-funds): latar belakang mengenai opsi untuk saldo lama.

---

Seri: Indeks Peningkatan Jaringan [](../start-here/network-upgrades) · Berikutnya: [Overwinter](../zcash-tech/overwinter)
