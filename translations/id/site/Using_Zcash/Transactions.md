<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transaksi

ZEC adalah aset digital yang banyak digunakan untuk pembayaran, dengan fitur privasi kuat yang membuatnya cocok untuk berbagai transaksi, seperti membayar teman, berbelanja, atau berdonasi. Untuk memaksimalkan privasi dan keamanan, kamu perlu memahami cara kerja berbagai jenis transaksi di Zcash.

## Ringkasan

- Zcash mendukung dua jenis transaksi: **terlindungi**, yang menjaga detail tetap privat, dan **transparan**, yang mencatatnya secara publik.
- Alamat terlindungi diawali dengan `u` atau `z`. Alamat transparan diawali dengan `t` dan cara kerjanya mirip dengan alamat Bitcoin.
- Kamu yang menentukan pilihan untuk setiap pembayaran. Privasi adalah opsi yang diberikan Zcash kepadamu, bukan pengaturan yang ditentukan orang lain.
- Penarikan dari exchange adalah hal yang paling sering membuat orang kehilangan privasi. Jika exchange hanya mendukung penarikan transparan, lindungi sendiri dana tersebut setelah diterima.
- Biaya mengikuti [ZIP 317](https://zips.z.cash/zip-0317) dan meningkat seiring ukuran transaksi. Transaksi dari wallet yang masih menggunakan biaya tetap lama bisa tertunda.
- Sebagian besar transaksi Zcash memiliki tinggi kedaluwarsa di bawah [ZIP 203](https://zips.z.cash/zip-0203). Jika transaksi kedaluwarsa sebelum ditambang, transaksi itu tidak bisa dikonfirmasi setelah tinggi kedaluwarsanya dan mungkin perlu dikirim ulang.

## Empat Jenis Pembayaran

Setiap Zcash payment termasuk salah satu dari empat jenis. Hal yang dapat dilihat oleh siapa pun yang mengamati chain bergantung pada jenis transaksi yang kamu kirim.

| Jenis | Rute | Yang terlihat di chain |
| --- | --- | --- |
| Terlindungi | Terlindungi ke terlindungi | Tidak ada informasi tentang pengirim, penerima, atau jumlah |
| Perlindungan | Transparan ke terlindungi | Pengirim dan jumlah |
| Pelepasan perlindungan | Terlindungi ke transparan | Penerima dan jumlah |
| Transparan | Transparan ke transparan | Pengirim, penerima, dan jumlah |

Jumlahnya terlihat setiap kali dana berpindah antara sisi transparan dan terlindungi, karena jaringan harus memperhitungkan nilai yang masuk ke atau keluar dari pool terlindungi. Memo hanya tersedia dalam pembayaran yang sampai ke alamat terlindungi, dan isinya dienkripsi.

## Transaksi Terlindungi

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Transaksi terlindungi memindahkan ZEC antaralamat terlindungi. Alamat terlindungi diawali dengan `u` (unified) atau `z` (Sapling). Dengan mengirim transaksi terlindungi, kamu dan orang yang bertransaksi denganmu dapat menjaga tingkat privasi yang tidak mungkin didapatkan di jaringan pembayaran yang secara default bersifat publik.

Cara termudah untuk mengirim transaksi terlindungi adalah menggunakan wallet yang mendukung pool terlindungi yang ingin kamu gunakan. Sebelum mengandalkan sebuah wallet untuk menjaga privasi, periksa apakah wallet tersebut mendukung pengiriman dan penerimaan terlindungi serta pool yang ingin kamu gunakan. Saat menarik ZEC dari exchange, periksa apakah exchange tersebut mendukung penarikan terlindungi atau transparan. Jika hanya mendukung penarikan transparan, pindahkan dana ke wallet yang mendukung transaksi terlindungi setelah dana diterima.

Menggunakan transaksi terlindungi untuk mengirim dan menerima dana adalah cara terbaik untuk menjaga privasi dan mengurangi risiko bocornya data pembayaran.

## Transaksi Transparan

Transaksi transparan bekerja mirip dengan transaksi Bitcoin. Detail transaksi terlihat secara publik di blockchain, termasuk alamat dan nilai transparan. Sebaiknya hindari transaksi transparan jika privasi menjadi prioritas.

Alamat transparan tetap berguna dalam situasi tertentu, terutama ketika exchange atau layanan tidak mendukung alamat terlindungi. Jika kamu menerima ZEC ke alamat transparan, pertimbangkan untuk melindunginya sebelum melakukan pembayaran berikutnya.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Gambaran Sederhana

Transaksi transparan seperti kartu pos. Tukang pos mengantarkannya, tetapi siapa pun yang menanganinya dalam perjalanan dapat membaca pesannya, melihat siapa yang mengirim, dan melihat siapa yang menerima.

Transaksi terlindungi seperti amplop bersegel. Layanan pos tetap memastikan bahwa surat sungguhan dengan ongkos kirim yang sah telah melewati sistem, dan tidak ada yang bisa memalsukannya atau mengirim surat yang sama dua kali. Isi amplop hanya diketahui oleh pengirim dan penerima.

Yang penting, Zcash memberimu pilihan untuk menentukan jenis transaksi yang akan dikirim pada setiap pembayaran.

## Mengirim Pembayaran Terlindungi

Tampilan persisnya berbeda-beda di setiap wallet, tetapi langkah-langkahnya sama:

1. **Pastikan wallet-mu sudah disinkronkan** dan diperbarui.
2. **Tempel atau pindai alamat penerima.** Alamat terpadu atau terlindungi menjaga privasi pembayaran. Alamat transparan membuatnya menjadi pembayaran pelepasan perlindungan.
3. **Masukkan jumlahnya** dan, jika mau, memo terenkripsi.
4. **Periksa biayanya.** Wallet akan memilihkannya untukmu.
5. **Kirim**, lalu pantau statusnya sampai transaksi dikonfirmasi.

Untuk pembayaran pertama, kirim jumlah kecil dan pastikan dana sudah diterima sebelum mengirim lebih banyak.

## Biaya Zcash

Biarkan wallet menghitung biaya jaringan, lalu periksa sebelum mengirim. Biaya dibayarkan dalam ZEC: **1 ZEC = 100,000,000 zatoshi**. Biaya dalam dolar AS juga bergantung pada nilai tukar ZEC.

### Mengapa biaya dua pembayaran bisa berbeda

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) menghitung biaya konvensional berdasarkan **aksi logis**, bukan persentase dari jumlah yang dikirim:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Aksi logis mengukur komponen transaksi. Misalnya, transaksi yang hanya menggunakan Orchard dihitung berdasarkan jumlah aksi Orchard; transaksi yang hanya menggunakan Sapling dihitung berdasarkan jumlah yang lebih besar antara aksi pengeluaran dan output-nya. Kontribusi dari pool yang berbeda dijumlahkan. Komponen transparan dihitung berdasarkan ukuran. Lihat ZIP 317 untuk rumus lengkap, termasuk Ironwood dan Sprout lama.

Karena itu, membelanjakan banyak note kecil yang diterima atau menggunakan beberapa pool bisa lebih mahal daripada pembayaran yang lebih sederhana dengan nilai yang sama. Jumlah penerima saja tidak cukup untuk menghitung biaya: kembalian dan padding juga berpengaruh.

Contoh berikut dimulai dengan jumlah aksi logis yang sudah dihitung:

| Aksi logis | Dengan 5,000 zatoshi per aksi | Dengan 1,000 zatoshi per aksi |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Biaya marginal yang berlaku

**Diperiksa pada 11 November 2026:** ZIP 317 mencantumkan revisi 2 dan [ZIP 2009](https://zips.z.cash/zip-2009) sebagai proposal. Sebelum revisi 2, biaya marginalnya adalah 5,000 zatoshi. Revisi 2 menetapkan biaya 1,000 zatoshi, sehingga biaya minimum menjadi 2,000 zatoshi, bukan 10,000.

Proposal tersebut menetapkan tinggi Mainnet **3,590,000**, yang diperkirakan tercapai sekitar 19 November 2026, serta tinggi Testnet **4,465,026**. Perkiraan tanggal kalender bukanlah syarat aktivasi. Untuk wallet, tinggi yang relevan adalah blok tempat transaksi diperkirakan akan ditambang; node menggunakan tinggi blok berikutnya. Periksa kembali spesifikasi yang ditautkan dan panduan rilis wallet-mu seiring perubahan penerapan.

Jangan memaksakan biaya yang lebih rendah secara manual hanya karena proposal atau rilis perangkat lunak menyebutkannya. ZIP 2009 mengharuskan node menerapkan kebijakan relay baru sebelum wallet menggunakan biaya tersebut; node yang masih memakai parameter lama bisa menolak meneruskan transaksi dengan biaya lebih rendah. Testnet dan Mainnet juga memiliki tinggi aktivasi yang berbeda.

### Jika perkiraannya tampak keliru

Pastikan wallet-mu sudah diperbarui dan disinkronkan. Bandingkan biaya jaringan wallet dengan biaya penarikan dari layanan pengirim secara terpisah: penawaran biaya dari layanan bukanlah rumus ZIP 317. Untuk pembayaran yang masih tertunda, ikuti [langkah pemecahan masalah di bawah](#troubleshooting-stuck-transactions) sebelum mengirim ulang.

ZIP 317 adalah kebijakan wallet dan node, bukan aturan konsensus yang mewajibkan biaya persis ini. Membayar biaya konvensional meningkatkan kompatibilitas relay, tetapi tidak menjamin waktu konfirmasi.

## Mengatasi Transaksi yang Tertahan

Transaksi Zcash belum final hanya karena muncul di wallet-mu. Transaksi menjadi final untuk penggunaan biasa setelah ditambang ke dalam blok dan memperoleh cukup konfirmasi sesuai kebutuhanmu. Exchange dan layanan mungkin memerlukan lebih banyak konfirmasi daripada yang ditampilkan wallet secara default.

Kedaluwarsa ditentukan oleh **tinggi blok**, bukan hitung mundur dengan durasi tetap. Untuk pembayaran biasa dengan tinggi kedaluwarsa bukan nol, tinggi tersebut adalah blok terakhir tempat transaksi bisa ditambang. Misalnya, pembayaran yang kedaluwarsa pada tinggi 3539 dapat dimasukkan ke blok 3539; blok 3540 sudah terlambat. Tinggi kedaluwarsa 0 berarti pembayaran biasa tidak memiliki waktu kedaluwarsa. Lihat [ZIP 203](https://zips.z.cash/zip-0203).

Batas waktu default bukan tenggat universal. ZIP 203 menetapkan 40 blok setelah Blossom, atau sekitar 50 menit dengan interval target 75 detik. Sejak NU7 diaktifkan pada 6 November 2026 (blok 3,543,405), interval targetnya adalah 25 detik dan ZIP 218 merekomendasikan default 120 blok, yang juga sekitar 50 menit ([ZIP 218](https://zips.z.cash/zip-0218)). Pengaturan dan implementasi wallet bisa berbeda, dan interval blok sebenarnya bervariasi. Periksa tinggi kedaluwarsa transaksi tertentu, alih-alih mengandalkan penghitungan waktu sebelum mengirim ulang.

Kedaluwarsa tidak membatalkan pembayaran yang sudah ditambang atau membuat transaksi pengembalian dana. Jika transaksi awal kedaluwarsa tanpa ditambang, transaksi itu tidak pernah diselesaikan di chain. Wallet-mu mungkin perlu disinkronkan sebelum dana terkait kembali ditampilkan sebagai dana yang dapat dibelanjakan.

Gunakan pohon keputusan ini sebelum mengirim ulang:

1. **Apakah wallet-mu menampilkan ID transaksi?**
   - Jika tidak, wallet mungkin belum membuat atau menyiarkan transaksi. Periksa status sinkronisasi, koneksi internet, versi wallet, dan pesan kesalahan dari wallet.
   - Jika ya, salin ID transaksi dan lanjutkan.
2. **Apakah transaksi sudah dikonfirmasi dalam sebuah blok?**
   - Jika ya, tunggu jumlah konfirmasi yang diwajibkan oleh wallet, exchange, pedagang, atau layanan yang kamu gunakan.
   - Jika tidak, lanjutkan.
3. **Apakah transaksi yang belum ditambang sudah melewati tinggi kedaluwarsa bukan nolnya?**
   - Jika belum, jangan kirim ulang pembayaran yang sama secara manual. Transaksi awal masih bisa dikonfirmasi.
   - Jika sudah, biarkan wallet disinkronkan dan pastikan transaksi awal tidak ditambang pada atau sebelum tinggi tersebut. Jika perlu, ikuti panduan wallet untuk membuat transaksi pengganti.
4. **Apakah transaksi muncul di satu server atau penjelajah blockchain, tetapi tidak di yang lain?**
   - Anggap ini sebagai masalah visibilitas jaringan, bukan bukti bahwa transaksi gagal. Tampilan mempool bisa berbeda di setiap node.
   - Tunggu, sinkronkan ulang wallet-mu, atau beralih ke server tepercaya lain jika wallet-mu mendukungnya.
5. **Apakah transaksi menghilang setelah sempat dikonfirmasi?**
   - Reorganisasi chain yang singkat dapat sementara menghapus transaksi dari chain terbaik.
   - Tunggu beberapa blok lagi. Jika transaksi muncul kembali, lanjutkan menunggu konfirmasi. Jika tidak muncul kembali dan kemudian kedaluwarsa, buat transaksi baru.
6. **Apakah wallet meminta kamu mengirim ulang?**
   - Ikuti panduan terbaru dari wallet hanya setelah memastikan bahwa transaksi sebelumnya sudah kedaluwarsa, gagal, atau tidak lagi valid.
   - Jika ragu, hubungi dukungan sebelum mengirim lagi.

## Tertunda, Kedaluwarsa, Dihapus, dan Direorganisasi

- **Tertunda** berarti transaksi sudah dibuat atau disiarkan, tetapi belum ditambang ke dalam blok.
- **Kedaluwarsa** berarti tinggi kedaluwarsa transaksi sudah terlewati. Menurut ZIP 203, transaksi dengan tinggi kedaluwarsa tidak bisa ditambang setelah tinggi tersebut.
- **Dihapus** berarti satu atau beberapa node tidak lagi menyimpan transaksi di mempool-nya. Hal ini bisa terjadi karena kedaluwarsa, biaya rendah, kebijakan mempool, perilaku saat dimulai ulang, atau perbedaan relay.
- **Direorganisasi** berarti blok yang sebelumnya memuat transaksi sudah tidak menjadi bagian dari chain terbaik. Transaksi mungkin ditambang kembali nanti, atau kembali berstatus tertunda jika masih valid.

## Kapan Sebaiknya Tidak Mengirim Ulang

Jangan langsung mengirim ulang hanya karena transaksi tertunda, lambat, atau tidak muncul di salah satu penjelajah blockchain. Mengirim ulang terlalu cepat bisa membingungkan dan, bergantung pada cara wallet membuat pembayaran baru, berisiko menyebabkan pembayaran ganda.

Tunggu atau hubungi dukungan terlebih dahulu jika:

- Transaksi memiliki ID transaksi dan belum kedaluwarsa.
- Transaksi terlihat di satu server, tetapi tidak di server lain.
- Transaksi baru saja ditambang, tetapi kehilangan konfirmasi setelah kemungkinan reorganisasi.
- Layanan penerima belum selesai menghitung konfirmasi.
- Wallet-mu masih disinkronkan.

Biasanya, mengirim ulang lebih aman setelah wallet dengan jelas menandai transaksi sebagai kedaluwarsa atau gagal, atau setelah dukungan memastikan bahwa transaksi awal tidak bisa dikonfirmasi.

## Pemeriksaan yang Menjaga Privasi

Kamu bisa memeriksa status dasar transaksi tanpa mengungkapkan lebih banyak informasi daripada yang diperlukan:

- Periksa apakah wallet-mu sudah sepenuhnya disinkronkan.
- Periksa apakah aplikasi wallet sudah diperbarui.
- Periksa apakah transaksi memiliki ID transaksi.
- Periksa apakah transaksi berstatus dikonfirmasi, tertunda, kedaluwarsa, atau gagal.
- Periksa tinggi blok saat ini dan bandingkan dengan tinggi kedaluwarsa transaksi jika wallet-mu menampilkannya.
- Untuk transaksi transparan, penjelajah blockchain dapat menampilkan transaksi publik, alamat, nilai, dan konfirmasi.
- Untuk transaksi terlindungi, penjelajah blockchain dapat menunjukkan bahwa transaksi ada, tetapi tidak dapat menampilkan detail pengirim, penerima, jumlah, atau memo terlindungi.

## Hal yang Tidak Boleh Dibagikan Secara Publik

Jangan pernah mengunggah hal-hal berikut ke chat publik, media sosial, atau pelacak masalah:

- Frasa pemulihan atau frasa pemulihan wallet
- Spending key, kunci privat, atau cadangan wallet
- Full Viewing Key
- Tangkapan layar yang menampilkan saldo, alamat lengkap, memo, kode QR, atau detail akun exchange
- Dokumen identitas pribadi atau catatan pemulihan akun

ID transaksi bersifat publik di chain, tetapi tetap bisa menghubungkan pertanyaan dukunganmu dengan identitasmu. Jika privasi penting bagimu, bagikan ID tersebut hanya melalui kanal dukungan tepercaya.

## Informasi yang Dibutuhkan Tim Dukungan

Saat meminta bantuan dari dukungan wallet, exchange, atau layanan, bagikan hanya informasi minimum yang diperlukan:

- Nama wallet atau layanan
- Versi aplikasi dan sistem operasi
- Apakah transaksi terlindungi, transparan, atau antara alamat terlindungi dan transparan
- ID transaksi, jika kamu bersedia membagikannya
- Perkiraan waktu pengiriman
- Apakah wallet sudah sepenuhnya disinkronkan
- Status terkini yang ditampilkan wallet
- Pesan kesalahan yang persis, setelah menghapus data pribadi
- Tangkapan layar dengan saldo, alamat, memo, dan detail akun disembunyikan

Tim dukungan tidak memerlukan frasa pemulihan, spending key, kunci privat, atau Full Viewing Key-mu.

## Kesalahan Umum

- **Mengira setiap wallet yang mencantumkan ZEC bisa mengirim secara privat.** Sejumlah wallet multi-koin hanya mendukung sisi transparan Zcash. Periksa pool yang didukung wallet sebelum mengandalkannya untuk menjaga privasi. Halaman [Wallet](https://zechub.wiki/using-zcash/wallets) mencantumkan informasi ini untuk setiap opsi.
- **Menarik dana ke alamat transparan lalu membiarkannya di sana.** Penarikan itu sendiri bersifat publik, begitu pula setiap pergerakan berikutnya dari alamat tersebut. Lindungi dana setelah diterima.
- **Menganggap privasi sebagai sesuatu yang cukup diaktifkan sekali.** Setiap transaksi adalah pilihan tersendiri. Mengirim secara terlindungi hari ini tidak membatalkan pembayaran transparan yang kamu lakukan minggu lalu.
- **Menggunakan kembali satu alamat transparan untuk semuanya.** Karena aktivitas transparan terlihat secara permanen, penggunaan ulang satu alamat secara bertahap menghubungkan pembayaran yang sebenarnya tidak perlu dikaitkan.
- **Mengirim dengan biaya default yang sudah usang.** Wallet yang belum menggunakan ZIP 317 mungkin masih mengirim biaya tetap lama, sehingga transaksi bisa tertahan tanpa konfirmasi.
- **Mengirim ulang sebelum kedaluwarsa.** Transaksi tertunda masih bisa dikonfirmasi sampai kedaluwarsa. Periksa status kedaluwarsa sebelum membuat pembayaran lain.

## Catatan

Perlu diketahui bahwa cara teraman untuk menggunakan ZEC adalah memakai transaksi terlindungi kapan pun pengirim, penerima, wallet, dan layanan semuanya mendukungnya. Beberapa wallet dan exchange mendukung [alamat terpadu](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), yang dapat menggabungkan beberapa jenis receiver Zcash dalam satu alamat.

## Sumber

- [ZIP 203: Kedaluwarsa Transaksi](https://zips.z.cash/zip-0203)
- [ZIP 317: Mekanisme Biaya Transfer Proporsional](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Halaman Terkait

- [Wallet](/using-zcash/wallets) - wallet mana yang mendukung pengiriman terlindungi dan mana yang hanya mendukung transaksi transparan
- [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) - cara pengirim membuktikan detail tertentu dari satu pembayaran terlindungi
- [Pool Terlindungi](/using-zcash/shielded-pools) - Sapling dan Orchard, pool tempat dana terlindungimu berada
- [Memo](/using-zcash/memos) - pesan terenkripsi yang dapat disertakan bersama transaksi terlindungi
- [Alamat Exchange Transparan](/using-zcash/transparent-exchange-addresses) - alamat TEX dan alasan exchange menggunakannya
- [Exchange Kustodial](/using-zcash/custodial-exchanges) - exchange mana yang mendukung penarikan terlindungi

## Konverter ZEC ke ZAT
