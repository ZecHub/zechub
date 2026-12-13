<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash diluncurkan pada 28 Oktober 2016, dengan pool terlindungi Sprout.

> **Peringatan:** NU7 diaktifkan di mainnet pada ketinggian 3.543.405 pada 6 November 2026 (UTC; lihat [ZIP 259](https://zips.z.cash/zip-0259)). Sejak saat itu, ZEC di pool Sprout tidak dapat dibelanjakan karena transaksi versi 4 tidak lagi valid (ZIP 2003). Untuk mengetahui latar belakang opsi pemulihan, baca [Memulihkan dana](/using-zcash/recovering-funds).

## Ringkasan

* Sprout diluncurkan sebagai Zcash, aktif sejak blok genesis pada 28 Oktober 2016.
* Teknologi ini menghadirkan transaksi terlindungi praktis pertama zk-SNARK: pengirim, penerima, dan jumlah tetap tersembunyi, sementara jaringan dapat memverifikasi transaksi.
* Parameter publiknya berasal dari Ceremony, sebuah pengaturan yang melibatkan enam orang dan tetap aman jika salah satu peserta menghancurkan bagian rahasianya.
* Sprout menjadi dasar bagi setiap peningkatan berikutnya. ZIP 200 menetapkan aturannya sebagai ID cabang konsensus 0.
* Sejak NU7, ZEC yang tersisa di pool Sprout tidak dapat dibelanjakan. Koin tersebut tidak dibakar. Lihat [Memulihkan dana](/using-zcash/recovering-funds).

## Penjelasan Inti

Hal yang akan Anda pahami: Sprout adalah awal dari Zcash, pertama kalinya uang privat yang dapat diverifikasi berjalan di blockchain aktif.

Sprout adalah peluncuran awal jaringan Zcash, bukan [peningkatan jaringan](/start-here/network-upgrades) yang terjadi kemudian. Jaringan ini aktif pada blok genesis pada 28 Oktober 2016. Tidak ada ZIP bernomor yang menetapkan Sprout: proses ZIP dimulai belakangan dengan Overwinter, sehingga Sprout dijelaskan dalam Spesifikasi Protokol Zcash awal dan konstruksi Zerocash yang menjadi dasarnya. [Electric Coin Company](/zcash-organizations/electric-coin-company) (saat itu bernama Electric Coin Company Zerocoin), dipimpin oleh Zooko Wilcox, membangun dan meluncurkannya. Sprout memperkenalkan transaksi terlindungi praktis zk-SNARK pertama dan pool terlindungi awal, sehingga orang dapat mengirim ZEC dengan menyembunyikan pengirim, penerima, dan jumlah, sementara jaringan tetap memeriksa bahwa saldo transaksi tetap seimbang. Nama tersebut menggambarkan blockchain muda yang sedang tumbuh dan diharapkan tim akan berkembang.

Mengapa hal ini penting. Sebelum Sprout, semua blockchain publik menampilkan pembayaran Anda: siapa pun dapat melihat siapa membayar siapa dan berapa jumlahnya. Sprout adalah jaringan aktif tanpa izin pertama yang menyembunyikan detail tersebut sekaligus membuktikan bahwa tidak ada yang berbuat curang. Hal ini penting bagi privasi keuangan sehari-hari, seperti yang Anda harapkan dari uang tunai atau rekening koran yang tidak dapat dibaca orang lain. Hal ini juga membuktikan bahwa privasi on-chain yang kuat dapat diterapkan, bukan sekadar rancangan di atas kertas. Ceremony pengaturan tepercaya yang memungkinkan hal ini menjadi acuan bagi pekerjaan kriptografi berikutnya, dan sistem pembuktian yang lambat serta membutuhkan banyak memori yang disertakan dalam Sprout mendorong tim untuk membangun Sapling dua tahun kemudian.

### Pool terlindungi pertama

Sprout menciptakan dua jenis alamat. Alamat transparan (alamat-t) berfungsi seperti Bitcoin, dengan detail yang terlihat di buku besar publik. Alamat terlindungi (alamat-z) mengirim dana ke Sprout [pool terlindungi](/using-zcash/shielded-pools), tempat pengirim, penerima, dan jumlah tetap tersembunyi. Kuncinya adalah [zk-SNARKs](/zcash-tech/zk-snarks), yaitu proof zero-knowledge yang memungkinkan transaksi menunjukkan bahwa transaksi tersebut valid, tidak terjadi pembelanjaan ganda, dan saldonya seimbang, tanpa mengungkapkan detail apa pun. Sprout adalah kali pertama teknologi ini dijalankan dalam lingkungan produksi pada mata uang kripto aktif.

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Ceremony

zk-SNARKs dalam Sprout membutuhkan sekumpulan parameter publik, dan pembuatannya secara aman memerlukan pengaturan satu kali yang disebut Ceremony. Enam peserta di lokasi terpisah dan berjauhan masing-masing membuat satu bagian rahasia yang disebut limbah beracun. Jika suatu saat seseorang menyatukan kembali semua bagian tersebut, mereka dapat memalsukan ZEC dari ketiadaan. Rancangan ini mengubah risiko tersebut menjadi aturan sederhana: selama setidaknya satu peserta menghancurkan bagiannya, rahasia lengkap tidak akan pernah dapat disusun kembali, sehingga pemalsuan tetap mustahil. Peserta yang namanya diketahui publik antara lain Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd, dan Derek Hinch dari NCC Group. Satu peserta memilih untuk tetap anonim.

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### Asal-usul

Sprout adalah dasar bagi setiap perubahan berikutnya. Ketika mekanisme peningkatan jaringan hadir bersama Overwinter, aturan awal diberi label ID cabang konsensus 0, yang berarti belum ada peningkatan yang diterapkan. Semua hal sejak itu (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6, dan seterusnya) dibangun di atas blockchain yang dimulai oleh Sprout. Peluncurannya diumumkan pada Agustus 2016, dengan blok genesis dijadwalkan pada 28 Oktober; Ceremony berlangsung pada beberapa minggu sebelumnya, dan stempel waktu yang ditetapkan secara hardcode pada blok genesis menunjukkan 28 Oktober 2016 pukul 07.56 UTC.

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## Visual / Analogi

Sprout berfungsi seperti kantor pos pertama yang dindingnya terbuat dari kaca. Semua orang dapat menyaksikan surat masuk dan keluar, dan semua orang dapat memeriksa bahwa setiap perangko telah dibayar. Namun, tidak ada yang dapat membaca nama pada amplop atau melihat isinya.

Ceremony ibarat cetakan perangko utama yang dipotong menjadi enam bagian lalu dibagikan kepada enam orang di kota berbeda. Setiap orang melebur bagiannya setelah pekerjaan selesai. Jika satu saja bagian hilang, tidak ada yang dapat menyusun kembali cetakan itu dan mencetak perangko palsu.

## Kesalahan Umum

- **Menganggap Sprout sebagai peningkatan jaringan.** Sprout adalah peluncurannya. Teknologi ini aktif sejak blok 0, jadi tidak memiliki ketinggian aktivasi.
- **Mencari Sprout ZIP.** Proses ZIP dimulai belakangan dengan Overwinter. Sprout dijelaskan dalam Spesifikasi Protokol Zcash dan konstruksi Zerocash.
- **Mengira Anda harus memercayai keenam peserta Ceremony.** Satu peserta jujur yang menghancurkan bagiannya sudah cukup untuk memastikan ZEC tidak dapat dipalsukan.
- **Mengira dompet Anda menggunakan pool Sprout saat ini.** Sebagian besar dompet menggunakan pool terlindungi yang lebih baru, mulai dari Sapling.
- **Berharap dapat memindahkan ZEC dari Sprout setelah NU7.** Transaksi versi 4 tidak lagi valid, sehingga dana Sprout tidak dapat dibelanjakan di jaringan saat ini.

## Apa yang terjadi pada Sprout pada 2026

Sprout berhenti menerima nilai baru ketika [Canopy](/zcash-tech/canopy) diaktifkan pada 2020. NU7 kemudian menutup cara terakhir untuk membelanjakan sisa dana.

1. **September 2026:** Dalam jajak pendapat pemegang koin NU7, para pemilih mendukung penonaktifan transaksi Sprout. Lihat [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting).
2. **6 November 2026:** NU7 diaktifkan pada blok 3.543.405. Peningkatan ini menolak transaksi versi 4, satu-satunya format transaksi yang dapat membelanjakan dana Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Setelahnya:** Sekitar 12.224 ZEC masih berada di dalam pool, menurut ZecStats yang dikutip oleh [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze). Seminggu sebelumnya, jumlahnya sekitar 22.263 ZEC, berdasarkan [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Koin-koin tersebut tidak dapat dibelanjakan menurut aturan saat ini, bahkan oleh orang yang memiliki kunci yang tepat. Koin tersebut tidak dibakar dan tetap termasuk dalam suplai yang telah diterbitkan. ZIP 2003 membuka kemungkinan pemulihan akses melalui peningkatan di masa depan, tetapi memperingatkan bahwa pembelanjaan mungkin tidak akan pernah diaktifkan kembali. Sean Bowe telah mengusulkan sistem pemulihan yang memungkinkan pemilik membuktikan kepemilikan dan memindahkan dana ke pool yang didukung, tetapi belum ada mekanisme pemulihan yang disetujui. Alamat Sprout diawali dengan "zc", yang membantu saat memeriksa catatan dompet lama.

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| zk-SNARK | Proof zero-knowledge yang menunjukkan bahwa transaksi valid tanpa mengungkapkan pengirim, penerima, atau jumlah |
| Pool terlindungi | Sisi privat Zcash, tempat jumlah dan pihak-pihak terkait disembunyikan. Pool Sprout adalah pool yang pertama |
| Alamat-z dan alamat-t | Alamat-z terlindungi dan menjaga detail tetap privat. Alamat-t transparan dan menampilkan detail di buku besar publik |
| Ceremony | Pengaturan multipihak pada 2016 yang menghasilkan parameter publik Sprout, lalu membuang limbah beracun |
| Limbah beracun | Bagian-bagian kunci rahasia dari Ceremony yang harus dihancurkan agar ZEC tidak dapat dipalsukan |
| ID cabang konsensus 0 | Label untuk aturan Sprout, yang berarti aturan dasar sebelum peningkatan jaringan apa pun |

## FAQ

Apakah Sprout mengubah ZEC atau privasi saya saat ini? Hanya jika Anda masih menyimpan ZEC di pool Sprout. NU7 membuat ZEC tersebut tidak dapat dibelanjakan pada 6 November 2026. ZEC di pool yang lebih baru tidak terpengaruh, dan privasi Anda di sana bergantung pada dompet dan pool yang Anda gunakan sekarang.

Apakah saya masih dapat memulihkan ZEC yang tersisa di Sprout? Belum saat ini. Belum ada mekanisme pemulihan yang disetujui. ZIP 2003 membuka kemungkinan pemulihan akses melalui peningkatan di masa depan, tetapi memperingatkan bahwa hal itu mungkin tidak akan pernah terjadi, dan Sean Bowe telah mengusulkan sistem pemulihan. Koin tersebut tidak dibakar.

Mengapa tidak ada nomor ZIP untuk Sprout? Proses ZIP dimulai belakangan, melalui peningkatan Overwinter. Sprout adalah peluncuran awal, yang dijelaskan dalam Spesifikasi Protokol Zcash dan konstruksi Zerocash yang menjadi dasarnya. ZIP 200 hanya menyebut Sprout secara retrospektif sebagai ID cabang konsensus 0, yaitu aturan dasar sebelum peningkatan apa pun.

Apakah saya perlu memercayai keenam orang dalam Ceremony? Pengaturan ini dirancang agar Anda hanya perlu satu orang yang jujur. Setiap peserta memegang satu bagian rahasia, dan selama satu peserta saja menghancurkan bagiannya, rahasia lengkap tidak akan pernah dapat disusun kembali, sehingga tidak ada yang dapat memalsukan ZEC. Lima peserta telah disebutkan secara publik, dan satu peserta tetap anonim.

Apakah pool Sprout yang digunakan dompet saya sekarang? Kemungkinan besar tidak. Sprout adalah pool terlindungi pertama, tetapi peningkatan berikutnya seperti Sapling memperkenalkan rancangan terlindungi yang lebih cepat, dan sebagian besar dompet kini menggunakan pool yang lebih baru. Sprout tetap penting sebagai karya yang membuktikan bahwa transaksi privat dan dapat diverifikasi dapat berjalan di jaringan aktif.

Apa yang membedakan Sprout dari Bitcoin? Bitcoin mencatat setiap pembayaran di buku besar publik, sehingga jumlah dan alamatnya terlihat. Sprout menambahkan transaksi terlindungi yang menyembunyikan pengirim, penerima, dan jumlah, sekaligus memungkinkan jaringan memastikan bahwa transaksi tersebut valid. Teknologi ini juga mempertahankan alamat transparan, sehingga kedua jenis alamat dapat digunakan di blockchain yang sama.

## Uji pemahaman Anda

Sprout sering disebut sebagai peningkatan jaringan yang memiliki ketinggian aktivasi. Mengapa penyebutan itu kurang tepat?

<details>
<summary>Jawaban</summary>

Sprout adalah peluncuran awal Zcash, bukan peningkatan yang terjadi kemudian. Teknologi ini aktif sejak blok genesis (blok 0) pada 28 Oktober 2016, sehingga tidak ada ketinggian aktivasi yang dapat disebutkan. Mekanisme peningkatan jaringan hadir belakangan dan menetapkan aturan Sprout sebagai ID cabang konsensus 0, yaitu aturan dasar sebelum peningkatan apa pun.
</details>

### Sumber

[ZIP 200: Mekanisme Peningkatan Jaringan](https://zips.z.cash/zip-0200)

[Zcash peningkatan jaringan](https://z.cash/upgrade/)

[Electric Coin Company: Peluncuran Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: Rancangan Ceremony](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash akan membekukan $16 juta di pool privasi tertuanya](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Lihat juga

[Pool Terlindungi](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash Peningkatan Jaringan](/start-here/network-upgrades)

[Apa itu ZEC dan Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Halaman Terkait

- [Overwinter](/zcash-tech/overwinter): peningkatan jaringan pertama setelah Sprout.
- [Sapling](/zcash-tech/sapling): rancangan terlindungi yang lebih cepat dan hadir setelah Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): proof yang membuat transaksi Sprout privat dan dapat diverifikasi.
- [Pool Terlindungi](/using-zcash/shielded-pools): perbandingan pool Sprout dengan pool yang digunakan saat ini.
- [NU7](/zcash-tech/nu7): peningkatan yang mengakhiri pembelanjaan dari pool Sprout.
- [Memulihkan Dana](/using-zcash/recovering-funds): latar belakang opsi untuk saldo lama.

---

Seri: [Indeks Peningkatan Jaringan](/start-here/network-upgrades) · Berikutnya: [Overwinter](/zcash-tech/overwinter)
