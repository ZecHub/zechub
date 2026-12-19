<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transaksi

ZEC adalah aset digital yang banyak digunakan untuk pembayaran, dengan fitur privasi kuat yang membuatnya cocok untuk berbagai transaksi, seperti membayar teman, berbelanja, atau berdonasi. Untuk memaksimalkan privasi dan keamanan, penting untuk memahami cara kerja berbagai jenis transaksi di Zcash.

## Singkatnya

- Zcash mendukung dua jenis transaksi: **terlindungi**, yang menjaga detail tetap privat, dan **transparan**, yang mencatatnya secara publik.
- Alamat terlindungi diawali dengan `u` atau `z`. Alamat transparan diawali dengan `t` dan berfungsi mirip alamat Bitcoin.
- Kamu yang menentukan pilihan untuk setiap pembayaran. Privasi adalah opsi yang diberikan Zcash kepadamu, bukan pengaturan yang ditentukan orang lain.
- Penarikan dari exchange adalah situasi paling umum yang membuat orang kehilangan privasi. Jika exchange hanya mendukung penarikan transparan, lindungi dana itu sendiri setelah diterima.
- Biaya mengikuti [ZIP 317](https://zips.z.cash/zip-0317) dan bertambah seiring ukuran transaksi. Transaksi dari wallet yang masih mengirim biaya tetap lama bisa tertunda.
- Sebagian besar transaksi Zcash memiliki tinggi kedaluwarsa di bawah [ZIP 203](https://zips.z.cash/zip-0203). Jika transaksi kedaluwarsa sebelum ditambang, transaksi itu tidak dapat dikonfirmasi setelah tinggi kedaluwarsanya dan mungkin perlu dikirim ulang.

## Empat Jenis Pembayaran

Setiap Zcash payment termasuk dalam salah satu dari empat jenis. Jenis transaksi yang kamu kirim menentukan hal-hal yang dapat dilihat siapa pun yang mengamati chain.

| Jenis | Rute | Terlihat di chain |
| --- | --- | --- |
| Terlindungi | Terlindungi ke terlindungi | Tidak ada informasi tentang pengirim, penerima, atau jumlah |
| Melindungi | Transparan ke terlindungi | Pengirim dan jumlah |
| Membuka perlindungan | Terlindungi ke transparan | Penerima dan jumlah |
| Transparan | Transparan ke transparan | Pengirim, penerima, dan jumlah |

Jumlah terlihat setiap kali dana berpindah antara sisi transparan dan terlindungi, karena jaringan harus menghitung nilai yang masuk atau keluar dari pool terlindungi. Memo hanya ada pada pembayaran yang mencapai alamat terlindungi, dan memo tersebut dienkripsi.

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

Transaksi terlindungi memindahkan ZEC antara alamat terlindungi. Alamat terlindungi diawali dengan `u` (unified) atau `z` (Sapling). Saat mengirim transaksi terlindungi, kamu dan orang yang bertransaksi denganmu dapat menjaga tingkat privasi yang tidak mungkin didapatkan di jaringan pembayaran yang secara default bersifat publik.

Cara termudah untuk mengirim transaksi terlindungi adalah menggunakan wallet yang mendukung pool terlindungi yang ingin kamu gunakan. Sebelum mengandalkan wallet untuk menjaga privasi, periksa apakah wallet tersebut mendukung pengiriman terlindungi, penerimaan terlindungi, dan pool yang ingin kamu gunakan. Saat menarik ZEC dari exchange, periksa apakah exchange tersebut mendukung penarikan terlindungi atau transparan. Jika hanya mendukung penarikan transparan, pindahkan dana ke wallet yang mendukung fitur terlindungi setelah dana diterima.

Menggunakan transaksi terlindungi untuk mengirim dan menerima dana adalah cara terbaik untuk menjaga privasi dan mengurangi risiko bocornya data pembayaran.

## Transaksi Transparan

Transaksi transparan bekerja mirip dengan transaksi Bitcoin. Detail transaksi terlihat secara publik di blockchain, termasuk alamat dan nilai transparan. Sebaiknya hindari transaksi transparan saat privasi menjadi prioritas.

Alamat transparan tetap berguna dalam beberapa situasi, terutama ketika exchange atau layanan tidak mendukung alamat terlindungi. Jika kamu menerima ZEC ke alamat transparan, pertimbangkan untuk melindunginya sebelum melakukan pembayaran berikutnya.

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

## Cara Sederhana Membayangkannya

Transaksi transparan seperti kartu pos. Tukang pos mengantarkannya, tetapi siapa pun yang menanganinya di sepanjang perjalanan dapat membaca pesannya, melihat siapa yang mengirim dan siapa yang menerima.

Transaksi terlindungi seperti amplop tersegel. Layanan pos tetap mengonfirmasi bahwa surat sungguhan dengan ongkos kirim yang sesuai telah melewati sistem, dan tidak ada yang bisa memalsukan surat atau mengirim surat yang sama dua kali. Isi amplop tetap menjadi rahasia antara pengirim dan penerima.

Hal pentingnya adalah Zcash membebaskanmu untuk menentukan jenis transaksi yang akan dikirim untuk setiap pembayaran.

## Mengirim Pembayaran Terlindungi

Tampilan layar berbeda-beda bergantung pada wallet, tetapi langkah-langkahnya sama:

1. **Pastikan wallet-mu sudah disinkronkan** dan mutakhir.
2. **Tempel atau pindai alamat penerima.** Alamat unified atau terlindungi menjaga privasi pembayaran. Alamat transparan menjadikannya pembayaran yang membuka perlindungan.
3. **Masukkan jumlahnya** dan, jika mau, memo terenkripsi.
4. **Periksa biayanya.** Wallet akan menentukan biaya untukmu.
5. **Kirim**, lalu pantau statusnya hingga transaksi dikonfirmasi.

Untuk pembayaran pertama, kirim jumlah kecil dan pastikan dana sudah diterima sebelum mengirim lebih banyak.

## Biaya Zcash

Biarkan wallet menghitung biaya jaringan, lalu periksa sebelum mengirim. Biaya dibayar dalam ZEC: **1 ZEC = 100.000.000 zatoshi**. Nilai biaya dalam dolar AS juga bergantung pada nilai tukar ZEC.

### Mengapa biaya dua pembayaran bisa berbeda

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) menghitung biaya konvensional berdasarkan **aksi logis**, bukan persentase dari jumlah yang dikirim:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Aksi logis mengukur komponen transaksi. Misalnya, transaksi yang hanya menggunakan Orchard menghitung jumlah aksi Orchard; transaksi yang hanya menggunakan Sapling menghitung jumlah yang lebih besar antara pengeluaran dan output. Kontribusi dari pool yang berbeda dijumlahkan. Komponen transparan dihitung berdasarkan ukuran. Lihat ZIP 317 untuk rumus lengkap, termasuk Ironwood dan Sprout lama.

Karena itu, membelanjakan banyak note kecil yang diterima atau menggunakan beberapa pool bisa lebih mahal daripada pembayaran yang lebih sederhana dengan nilai sama. Jumlah penerima saja tidak cukup untuk menghitung biaya: kembalian dan padding juga berpengaruh.

Contoh berikut dimulai dengan jumlah aksi logis yang sudah dihitung:

| Aksi logis | Dengan 5.000 zatoshi per aksi | Dengan 1.000 zatoshi per aksi |
| --- | --- | --- |
| 2 | 10.000 zatoshi / 0.0001 ZEC | 2.000 zatoshi / 0.00002 ZEC |
| 3 | 15.000 zatoshi / 0.00015 ZEC | 3.000 zatoshi / 0.00003 ZEC |
| 10 | 50.000 zatoshi / 0.0005 ZEC | 10.000 zatoshi / 0.0001 ZEC |

### Biaya marginal yang berlaku

**Diperiksa pada 19 November 2026:** di Mainnet, revisi 2 ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) berlaku sejak blok **3.590.000**, yang ditambang pada 19 November 2026. Biaya marginal sekarang **1.000 zatoshi** per aksi logis, jadi transaksi minimal membayar 2.000 zatoshi (0.00002 ZEC), bukan 10.000 (0.0001 ZEC). Di Testnet, aturan ini berlaku sejak blok 4.465.026, tinggi NU7 Testnet.

Bagi wallet, tinggi yang diperhitungkan adalah blok tempat transaksi diperkirakan akan ditambang; node menggunakan tinggi blok berikutnya. Node lebih dahulu menerapkan kebijakan relay baru, sesuai persyaratan ZIP 2009: mempool Zebra menerima 1.000 zatoshi per aksi sejak [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0), dan sejak [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0), RPC `getstandardfee`-nya melaporkan 1.000 ketika tinggi blok berikutnya mencapai 3.590.000. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1 Desember 2026) menurunkan batas bawah mempool Zebra lebih jauh, menjadi 400 zatoshi per aksi logis dengan minimal 800 per transaksi, tetapi `getstandardfee`-nya tetap merekomendasikan 1.000, jadi wallet sebaiknya tetap membayar 1.000. Zakura `getstandardfee`-nya merekomendasikan minimal 1.000 sejak [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4). lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) meneruskan nilai dari backend ke light wallet melalui pemanggilan `GetStandardFee` baru.

Wallet beralih mengikuti jadwal rilis masing-masing. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) mengikuti ZIP 2009, dengan opsi untuk mengganti biaya di pengaturan. Wallet yang masih membayar 5.000 zatoshi per aksi membayar terlalu mahal, tetapi transaksinya tetap diteruskan. Sampai semua wallet beralih, biaya dapat memberi petunjuk tentang software wallet yang membuat transaksi. Karena itu, perbarui wallet alih-alih mengatur biaya secara manual.

### Jika estimasinya tampak keliru

Pastikan wallet-mu mutakhir dan sudah disinkronkan. Bandingkan biaya jaringan dengan biaya penarikan dari layanan pengirim secara terpisah: kutipan biaya dari layanan bukan rumus ZIP 317. Untuk pembayaran yang masih menunggu, ikuti [langkah pemecahan masalah di bawah](#troubleshooting-stuck-transactions) sebelum mengirim ulang.

ZIP 317 adalah kebijakan wallet dan node, bukan aturan konsensus yang mewajibkan biaya persis ini. Membayar biaya konvensional meningkatkan kompatibilitas relay, tetapi tidak menjamin waktu konfirmasi.

## Mengatasi Transaksi yang Tertahan

Transaksi Zcash belum final hanya karena muncul di wallet-mu. Transaksi menjadi final untuk penggunaan biasa setelah ditambang ke dalam blok dan mendapatkan jumlah konfirmasi yang memadai untuk situasimu. Exchange dan layanan mungkin memerlukan lebih banyak konfirmasi daripada yang ditampilkan wallet secara default.

Kedaluwarsa ditentukan berdasarkan **tinggi blok**, bukan hitung mundur dengan waktu tetap. Untuk pembayaran biasa dengan tinggi kedaluwarsa bukan nol, tinggi tersebut adalah blok terakhir tempat transaksi bisa ditambang. Contohnya, pembayaran yang kedaluwarsa pada tinggi 3539 dapat dimasukkan ke blok 3539; blok 3540 sudah terlambat. Tinggi kedaluwarsa 0 berarti pembayaran biasa tidak kedaluwarsa. Lihat [ZIP 203](https://zips.z.cash/zip-0203).

Nilai default bukan tenggat universal. ZIP 203 menetapkan 40 blok setelah Blossom, atau sekitar 50 menit dengan target jarak antarblok 75 detik. Sejak NU7 diaktifkan pada 6 November 2026 (blok 3.543.405), target jarak antarblok adalah 25 detik dan ZIP 218 merekomendasikan nilai default 120 blok, yang masih setara sekitar 50 menit ([ZIP 218](https://zips.z.cash/zip-0218)). Pengaturan dan implementasi wallet dapat berbeda, dan jarak antarblok sebenarnya bervariasi. Periksa tinggi kedaluwarsa transaksi tertentu alih-alih mengandalkan waktu sebelum mengirim ulang.

Kedaluwarsa tidak membatalkan pembayaran yang sudah ditambang atau membuat transaksi pengembalian dana. Jika transaksi awal kedaluwarsa tanpa ditambang, transaksi itu tidak pernah diselesaikan di chain. Wallet-mu mungkin perlu disinkronkan sebelum dana terkait ditampilkan sebagai dapat dibelanjakan kembali.

Ikuti pohon keputusan ini sebelum mengirim ulang:

1. **Apakah wallet-mu menampilkan ID transaksi?**
   - Jika tidak, wallet mungkin belum membuat atau menyiarkan transaksi. Periksa status sinkronisasi, koneksi internet, versi wallet, dan pesan kesalahan dari wallet.
   - Jika ya, salin ID transaksi dan lanjutkan.
2. **Apakah transaksi sudah dikonfirmasi dalam sebuah blok?**
   - Jika ya, tunggu jumlah konfirmasi yang diwajibkan wallet, exchange, merchant, atau layanan.
   - Jika tidak, lanjutkan.
3. **Apakah transaksi yang belum ditambang sudah melewati tinggi kedaluwarsanya yang bukan nol?**
   - Jika belum, jangan kirim ulang pembayaran yang sama secara manual. Transaksi awal masih bisa dikonfirmasi.
   - Jika sudah, sinkronkan wallet dan pastikan transaksi awal tidak ditambang pada atau sebelum tinggi tersebut. Lalu ikuti petunjuk wallet untuk membuat transaksi pengganti jika diperlukan.
4. **Apakah transaksi muncul di satu server atau explorer, tetapi tidak di server atau explorer lain?**
   - Anggap ini sebagai masalah visibilitas jaringan, bukan bukti bahwa transaksi gagal. Tampilan mempool dapat berbeda di setiap node.
   - Tunggu, sinkronkan ulang wallet, atau beralih ke server tepercaya lain jika wallet-mu mendukungnya.
5. **Apakah transaksi menghilang setelah sempat terlihat dikonfirmasi?**
   - Reorganisasi chain yang singkat dapat menghapus transaksi dari chain terbaik untuk sementara.
   - Tunggu beberapa blok lagi. Jika transaksi muncul kembali, terus tunggu konfirmasi. Jika tidak muncul kembali dan kemudian kedaluwarsa, buat transaksi baru.
6. **Apakah wallet memintamu untuk mengirim ulang?**
   - Ikuti petunjuk wallet terkini hanya setelah memastikan transaksi sebelumnya telah kedaluwarsa, gagal, atau tidak lagi valid.
   - Jika kamu tidak yakin, hubungi dukungan sebelum mengirim ulang.

## Tertunda, Kedaluwarsa, Dihapus, dan Direorganisasi

- **Tertunda** berarti transaksi sudah dibuat atau disiarkan, tetapi belum ditambang ke dalam blok.
- **Kedaluwarsa** berarti tinggi kedaluwarsa transaksi telah terlewati. Menurut ZIP 203, transaksi dengan tinggi kedaluwarsa tidak dapat ditambang setelah tinggi tersebut.
- **Dihapus** berarti satu node atau lebih tidak lagi menyimpan transaksi di mempool-nya. Hal ini dapat terjadi karena kedaluwarsa, biaya rendah, kebijakan mempool, perilaku saat dimulai ulang, atau perbedaan relay.
- **Direorganisasi** berarti blok yang sebelumnya berisi transaksi tersebut tidak lagi menjadi bagian dari chain terbaik. Transaksi mungkin ditambang lagi nanti, atau kembali tertunda jika masih valid.

## Kapan Sebaiknya Tidak Mengirim Ulang

Jangan langsung mengirim ulang hanya karena transaksi tertunda, lambat, atau tidak muncul di salah satu explorer. Mengirim ulang terlalu cepat dapat membingungkan dan, bergantung pada cara wallet menyusun pembayaran baru, berisiko membuatmu membayar dua kali.

Tunggu atau hubungi dukungan terlebih dahulu jika:

- Transaksi memiliki ID dan belum kedaluwarsa.
- Transaksi terlihat di satu server, tetapi tidak di server lain.
- Transaksi baru saja ditambang, tetapi kehilangan konfirmasi setelah kemungkinan reorganisasi.
- Layanan penerima belum selesai menghitung konfirmasi.
- Wallet-mu masih disinkronkan.

Biasanya, lebih aman untuk mengirim ulang hanya setelah wallet dengan jelas menandai transaksi sebagai kedaluwarsa atau gagal, atau setelah dukungan memastikan bahwa transaksi awal tidak dapat dikonfirmasi.

## Pemeriksaan yang Menjaga Privasi

Kamu dapat memeriksa status dasar transaksi tanpa mengungkapkan lebih banyak informasi daripada yang diperlukan:

- Periksa apakah wallet-mu sudah sepenuhnya disinkronkan.
- Periksa apakah aplikasi wallet sudah mutakhir.
- Periksa apakah transaksi memiliki ID transaksi.
- Periksa apakah transaksi berstatus dikonfirmasi, tertunda, kedaluwarsa, atau gagal.
- Periksa tinggi blok saat ini dan bandingkan dengan tinggi kedaluwarsa transaksi jika wallet menampilkannya.
- Untuk transaksi transparan, block explorer dapat menampilkan transaksi publik, alamat, nilai, dan konfirmasi.
- Untuk transaksi terlindungi, block explorer dapat menunjukkan bahwa transaksi ada, tetapi tidak dapat menampilkan detail pengirim, penerima, jumlah, atau memo terlindungi.

## Informasi yang Jangan Dibagikan Secara Publik

Jangan pernah mengunggah hal-hal berikut ke chat publik, media sosial, atau pelacak masalah:

- Frasa pemulihan atau frasa pemulihan akun
- Spending key, private key, atau cadangan wallet
- Full Viewing Key
- Tangkapan layar yang menampilkan saldo, alamat lengkap, memo, kode QR, atau detail akun exchange
- Dokumen identitas pribadi atau catatan pemulihan akun

ID transaksi bersifat publik di chain, tetapi tetap dapat menghubungkan pertanyaan dukunganmu dengan identitasmu. Jika privasi penting bagimu, bagikan ID transaksi hanya melalui saluran dukungan tepercaya.

## Informasi yang Dibutuhkan Tim Dukungan

Saat meminta bantuan dari dukungan wallet, exchange, atau layanan, bagikan hanya informasi minimum yang berguna:

- Nama wallet atau layanan
- Versi aplikasi dan sistem operasi
- Apakah transaksi terlindungi, transparan, atau antara alamat terlindungi dan transparan
- ID transaksi, jika kamu nyaman membagikannya
- Perkiraan waktu pengiriman
- Apakah wallet sudah sepenuhnya disinkronkan
- Status yang ditampilkan wallet saat ini
- Pesan kesalahan yang persis, setelah menghapus data pribadi
- Tangkapan layar dengan saldo, alamat, memo, dan detail akun disembunyikan

Tim dukungan tidak memerlukan frasa pemulihan, spending key, private key, atau full viewing key-mu.

## Kesalahan Umum

- **Menganggap semua wallet yang mencantumkan ZEC dapat mengirimkannya secara privat.** Sejumlah wallet multi-koin hanya mendukung sisi transparan Zcash. Periksa pool yang didukung wallet sebelum mengandalkannya untuk menjaga privasi. Halaman [Wallets](https://zechub.wiki/using-zcash/wallets) mencantumkan informasi ini untuk setiap opsi.
- **Menarik dana ke alamat transparan lalu membiarkannya di sana.** Penarikan itu sendiri bersifat publik, begitu pula setiap perpindahan berikutnya dari alamat tersebut. Lindungi dana setelah diterima.
- **Menganggap privasi sebagai sesuatu yang cukup diaktifkan sekali.** Setiap transaksi adalah pilihan tersendiri. Mengirim transaksi terlindungi hari ini tidak membatalkan pembayaran transparan yang kamu lakukan minggu lalu.
- **Menggunakan kembali satu alamat transparan untuk semua keperluan.** Karena aktivitas transparan terlihat secara permanen, penggunaan ulang satu alamat secara bertahap menghubungkan pembayaran yang seharusnya tidak terkait.
- **Mengirim dengan biaya default yang sudah usang.** Wallet yang belum menerapkan ZIP 317 mungkin masih mengirim biaya tetap yang lama sehingga transaksi tertahan tanpa konfirmasi.
- **Mengirim ulang sebelum kedaluwarsa.** Transaksi yang tertunda masih dapat dikonfirmasi sampai kedaluwarsa. Periksa status kedaluwarsa sebelum membuat pembayaran lain.

## Catatan

Perlu diketahui bahwa cara paling aman menggunakan ZEC adalah dengan menggunakan transaksi terlindungi setiap kali pengirim, penerima, wallet, dan layanan semuanya mendukungnya. Beberapa wallet dan exchange mendukung [alamat unified](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), yang dapat menggabungkan beberapa jenis penerima Zcash ke dalam satu alamat.

## Sumber

- [ZIP 203: Kedaluwarsa Transaksi](https://zips.z.cash/zip-0203)
- [ZIP 317: Mekanisme Biaya Transfer Proporsional](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Halaman Terkait

- [Wallets](/using-zcash/wallets) - wallet mana yang mendukung pengiriman terlindungi dan mana yang hanya transparan
- [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) - cara pengirim membuktikan detail tertentu dari satu pembayaran terlindungi
- [Pool Terlindungi](/using-zcash/shielded-pools) - Sapling dan Orchard, pool tempat dana terlindungi kamu berada
- [Memo](/using-zcash/memos) - pesan terenkripsi yang dapat disertakan dalam transaksi terlindungi
- [Alamat Exchange Transparan](/using-zcash/transparent-exchange-addresses) - alamat TEX dan alasan exchange menggunakannya
- [Exchange Kustodial](/using-zcash/custodial-exchanges) - exchange mana yang mendukung penarikan terlindungi

## Konverter ZEC ke ZAT
