<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transaksi

ZEC adalah aset digital yang banyak digunakan untuk pembayaran, dengan fitur privasi kuat yang membuatnya cocok untuk berbagai transaksi, seperti membayar teman, berbelanja, atau berdonasi. Untuk memaksimalkan privasi dan keamanan, penting untuk memahami cara kerja berbagai jenis transaksi di Zcash.

## Ringkasan

- Zcash mendukung dua jenis transaksi: **terlindungi**, yang menjaga detail tetap privat, dan **transparan**, yang mencatatnya secara publik.
- Alamat terlindungi diawali dengan `u` atau `z`. Alamat transparan diawali dengan `t` dan berfungsi mirip alamat Bitcoin.
- Kamu bisa memilih untuk setiap pembayaran. Privasi adalah opsi yang diberikan Zcash kepadamu, bukan pengaturan yang diputuskan orang lain untukmu.
- Penarikan dari exchange adalah situasi yang paling sering membuat orang kehilangan privasi. Jika exchange hanya mendukung penarikan transparan, lindungi sendiri dana tersebut setelah diterima.
- Biaya mengikuti [ZIP 317](https://zips.z.cash/zip-0317) dan bertambah seiring ukuran transaksi. Dompet yang masih mengirim dengan biaya tetap lama dapat mengalami penundaan transaksi.
- Sebagian besar transaksi Zcash memiliki tinggi kedaluwarsa di bawah [ZIP 203](https://zips.z.cash/zip-0203). Jika transaksi kedaluwarsa sebelum ditambang, transaksi tersebut tidak dapat dikonfirmasi setelah tinggi kedaluwarsa itu dan mungkin perlu dikirim ulang.

## Empat Jenis Pembayaran

Setiap Zcash payment termasuk salah satu dari empat jenis. Hal yang dapat dilihat oleh siapa pun yang mengamati chain bergantung pada jenis yang kamu kirim.

| Jenis | Rute | Terlihat di chain |
| --- | --- | --- |
| Terlindungi | Terlindungi ke terlindungi | Tidak ada informasi tentang pengirim, penerima, atau jumlah |
| Perlindungan | Transparan ke terlindungi | Pengirim dan jumlah |
| Membuka perlindungan | Terlindungi ke transparan | Penerima dan jumlah |
| Transparan | Transparan ke transparan | Pengirim, penerima, dan jumlah |

Jumlah terlihat setiap kali dana berpindah antara sisi transparan dan terlindungi karena jaringan harus menghitung nilai yang masuk atau keluar dari pool terlindungi. Memo hanya ada dalam pembayaran yang mencapai alamat terlindungi, dan memo dienkripsi.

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

Transaksi terlindungi memindahkan ZEC antara alamat terlindungi. Alamat terlindungi diawali dengan `u` (unified) atau `z` (Sapling). Saat mengirim transaksi terlindungi, kamu dan orang yang bertransaksi denganmu dapat menjaga tingkat privasi yang tidak mungkin didapatkan pada jaringan pembayaran yang secara bawaan bersifat publik.

Cara termudah untuk mengirim transaksi terlindungi adalah menggunakan dompet yang mendukung pool terlindungi yang ingin kamu gunakan. Sebelum mengandalkan dompet untuk privasi, periksa apakah dompet tersebut mendukung pengiriman terlindungi, penerimaan terlindungi, dan pool yang ingin kamu gunakan. Saat menarik ZEC dari exchange, periksa apakah exchange tersebut mendukung penarikan terlindungi atau transparan. Jika hanya mendukung penarikan transparan, pindahkan dana ke dompet yang mendukung transaksi terlindungi setelah dana diterima.

Menggunakan transaksi terlindungi untuk mengirim dan menerima dana adalah cara terbaik untuk menjaga privasi dan mengurangi risiko bocornya data pembayaran.

## Transaksi Transparan

Transaksi transparan bekerja mirip transaksi Bitcoin. Detail transaksi terlihat secara publik di blockchain, termasuk alamat transparan dan nilai transparan. Transaksi transparan sebaiknya dihindari jika privasi menjadi prioritas.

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

## Gambaran Sederhana

Transaksi transparan ibarat kartu pos. Tukang pos mengantarkannya, tetapi siapa pun yang menanganinya di sepanjang perjalanan dapat membaca pesannya, melihat siapa pengirimnya, dan mengetahui siapa penerimanya.

Transaksi terlindungi ibarat amplop tersegel. Layanan pos tetap memastikan bahwa surat sungguhan dengan prangko yang sah melewati sistem, dan tidak ada yang dapat memalsukannya atau mengirim surat yang sama dua kali. Isi amplop hanya diketahui pengirim dan penerima.

Hal yang penting adalah Zcash membebaskanmu memilih jenis transaksi yang dikirim untuk setiap pembayaran.

## Mengirim Pembayaran Terlindungi

Tampilan tiap dompet berbeda, tetapi langkah-langkahnya sama:

1. **Pastikan dompetmu sudah tersinkron dan mutakhir.**
2. **Tempel atau pindai alamat penerima.** Alamat unified atau terlindungi menjaga privasi pembayaran. Alamat transparan menjadikannya pembayaran yang membuka perlindungan.
3. **Masukkan jumlahnya** dan, jika mau, memo terenkripsi.
4. **Periksa biayanya.** Dompet akan memilihkannya untukmu.
5. **Kirim**, lalu pantau statusnya sampai transaksi dikonfirmasi.

Untuk pembayaran pertama, kirim jumlah kecil dan pastikan dana sudah diterima sebelum mengirim lebih banyak.

## Biaya Zcash

Biarkan dompet menghitung biaya jaringan, lalu periksa sebelum mengirim. Biaya dibayar dalam ZEC: **1 ZEC = 100.000.000 zatoshi**. Biaya dalam dolar AS juga bergantung pada nilai tukar ZEC.

### Mengapa biaya dua pembayaran bisa berbeda

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) menghitung biaya konvensional berdasarkan **aksi logis**, bukan persentase dari jumlah yang dikirim:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Aksi logis mengukur komponen transaksi. Misalnya, transaksi yang hanya menggunakan Orchard menggunakan jumlah aksi Orchard; transaksi yang hanya menggunakan Sapling menggunakan jumlah yang lebih besar antara pengeluaran dan outputnya. Kontribusi dari pool yang berbeda dijumlahkan. Komponen transparan menggunakan perhitungan berdasarkan ukuran. Lihat ZIP 317 untuk rumus lengkap, termasuk Ironwood dan Sprout lama.

Karena itu, membelanjakan banyak nota kecil yang diterima atau menggunakan beberapa pool dapat lebih mahal daripada pembayaran yang lebih sederhana dengan nilai yang sama. Jumlah penerima saja tidak cukup untuk menghitung biaya: kembalian dan padding juga berpengaruh.

Contoh berikut dimulai dengan jumlah aksi logis yang sudah dihitung:

| Aksi logis | Pada 5.000 zatoshi per aksi | Pada 1.000 zatoshi per aksi |
| --- | --- | --- |
| 2 | 10.000 zatoshi / 0,0001 ZEC | 2.000 zatoshi / 0,00002 ZEC |
| 3 | 15.000 zatoshi / 0,00015 ZEC | 3.000 zatoshi / 0,00003 ZEC |
| 10 | 50.000 zatoshi / 0,0005 ZEC | 10.000 zatoshi / 0,0001 ZEC |

### Biaya marginal yang berlaku

**Diperiksa pada 11 November 2026:** ZIP 317 mencantumkan revisi 2 dan [ZIP 2009](https://zips.z.cash/zip-2009) sebagai usulan. Sebelum revisi 2, biaya marginalnya adalah 5.000 zatoshi. Revisi 2 menetapkan 1.000, sehingga biaya minimum menjadi 2.000 zatoshi, bukan 10.000.

Usulan tersebut menetapkan tinggi Mainnet **3.590.000**, yang diperkirakan tercapai sekitar 19 November 2026, dan tinggi Testnet **4.465.026**. Perkiraan tanggal kalender bukan syarat aktivasi. Bagi dompet, tinggi yang relevan adalah blok tempat transaksi diperkirakan akan ditambang; node menggunakan tinggi blok berikutnya. Periksa kembali spesifikasi yang ditautkan dan panduan rilis dompetmu seiring perubahan penerapannya.

Jangan memaksakan biaya yang lebih rendah secara manual hanya karena usulan atau rilis software menyebutkannya. ZIP 2009 mewajibkan node merilis kebijakan relay baru sebelum dompet menggunakan biaya tersebut; node dengan parameter lama dapat menolak meneruskan transaksi berbiaya rendah. Testnet dan Mainnet juga memiliki tinggi aktivasi yang berbeda.

### Jika perkiraannya tampak keliru

Pastikan dompetmu mutakhir dan tersinkron. Bandingkan biaya jaringan dompet dengan biaya penarikan layanan secara terpisah: kutipan biaya layanan bukan rumus ZIP 317. Untuk pembayaran yang tertunda, ikuti [langkah pemecahan masalah di bawah](#troubleshooting-stuck-transactions) sebelum mengirim ulang.

ZIP 317 adalah kebijakan dompet dan node, bukan aturan konsensus yang mewajibkan biaya tertentu ini. Membayar biaya konvensional meningkatkan kompatibilitas relay, tetapi tidak menjamin waktu konfirmasi.

## Mengatasi Transaksi yang Macet

Transaksi Zcash belum final hanya karena muncul di dompetmu. Transaksi menjadi final untuk penggunaan biasa setelah ditambang ke dalam blok dan menerima cukup konfirmasi sesuai kebutuhanmu. Exchange dan layanan mungkin mensyaratkan lebih banyak konfirmasi daripada yang ditampilkan dompet secara bawaan.

Kedaluwarsa ditentukan oleh **tinggi blok**, bukan hitung mundur tetap. Untuk pembayaran biasa dengan tinggi kedaluwarsa bukan nol, tinggi tersebut adalah blok terakhir tempat transaksi dapat ditambang. Misalnya, pembayaran yang kedaluwarsa pada tinggi 3539 dapat dimasukkan ke blok 3539; blok 3540 sudah terlambat. Tinggi kedaluwarsa 0 berarti pembayaran biasa tidak kedaluwarsa. Lihat [ZIP 203](https://zips.z.cash/zip-0203).

Batas bawaan bukan tenggat universal. ZIP 203 menetapkan 40 blok setelah Blossom, kira-kira 50 menit dengan target interval 75 detik. Sejak NU7 diaktifkan pada 6 November 2026 (blok 3.543.405), target intervalnya adalah 25 detik dan ZIP 218 merekomendasikan nilai bawaan 120 blok, yang juga kira-kira 50 menit ([ZIP 218](https://zips.z.cash/zip-0218)). Pengaturan dan implementasi dompet dapat berbeda, dan interval blok aktual bervariasi. Periksa tinggi kedaluwarsa transaksi tertentu alih-alih mengatur waktu untuk mengirim ulang.

Kedaluwarsa tidak membatalkan pembayaran yang sudah ditambang atau membuat transaksi pengembalian dana. Jika transaksi awal kedaluwarsa tanpa ditambang, transaksi itu tidak pernah diselesaikan di chain. Dompetmu mungkin perlu disinkronkan sebelum menampilkan dana terkait sebagai dapat dibelanjakan lagi.

Ikuti pohon keputusan ini sebelum mengirim ulang:

1. **Apakah dompetmu menampilkan ID transaksi?**
   - Jika tidak, dompet mungkin belum membuat atau menyiarkan transaksi. Periksa status sinkronisasi, koneksi internet, versi dompet, dan pesan kesalahan dompet.
   - Jika ya, salin ID transaksi dan lanjutkan.
2. **Apakah transaksi sudah dikonfirmasi dalam sebuah blok?**
   - Jika ya, tunggu jumlah konfirmasi yang disyaratkan oleh dompet, exchange, pedagang, atau layananmu.
   - Jika tidak, lanjutkan.
3. **Apakah transaksi yang belum ditambang sudah melewati tinggi kedaluwarsa bukan nol?**
   - Jika belum, jangan kirim ulang pembayaran yang sama secara manual. Transaksi awal mungkin masih dikonfirmasi.
   - Jika sudah, biarkan dompet tersinkron dan pastikan transaksi awal tidak ditambang pada atau sebelum tinggi tersebut. Lalu ikuti panduan dompet untuk membuat pengganti jika diperlukan.
4. **Apakah transaksi muncul di satu server atau explorer, tetapi tidak di server atau explorer lain?**
   - Anggap ini sebagai masalah visibilitas jaringan, bukan bukti bahwa transaksi gagal. Tiap node dapat memiliki tampilan mempool yang berbeda.
   - Tunggu, sinkronkan ulang dompetmu, atau beralih ke server tepercaya lain jika dompetmu mendukungnya.
5. **Apakah transaksi menghilang setelah muncul sebagai terkonfirmasi?**
   - Reorganisasi chain singkat dapat menghapus sementara transaksi dari chain terbaik.
   - Tunggu beberapa blok lagi. Jika transaksi muncul kembali, terus tunggu konfirmasi. Jika tidak muncul kembali dan kemudian kedaluwarsa, buat transaksi baru.
6. **Apakah dompet memintamu mengirim ulang?**
   - Ikuti panduan terkini dari dompet hanya setelah memastikan transaksi sebelumnya kedaluwarsa, gagal, atau tidak lagi valid.
   - Jika ragu, hubungi dukungan sebelum mengirim lagi.

## Tertunda, Kedaluwarsa, Dihapus, dan Direorganisasi

- **Tertunda** berarti transaksi telah dibuat atau disiarkan, tetapi belum ditambang ke dalam blok.
- **Kedaluwarsa** berarti tinggi kedaluwarsa transaksi telah terlewati. Menurut ZIP 203, transaksi yang memiliki tinggi kedaluwarsa tidak dapat ditambang setelah tinggi tersebut.
- **Dihapus** berarti satu node atau lebih tidak lagi menyimpan transaksi di mempool. Ini dapat terjadi karena kedaluwarsa, biaya rendah, kebijakan mempool, perilaku saat dimulai ulang, atau perbedaan relay.
- **Direorganisasi** berarti blok yang sebelumnya memuat transaksi tidak lagi menjadi bagian dari chain terbaik. Transaksi mungkin ditambang lagi nanti, atau kembali tertunda jika masih valid.

## Kapan Sebaiknya Tidak Mengirim Ulang

Jangan langsung mengirim ulang hanya karena transaksi tertunda, lambat, atau tidak muncul di salah satu explorer. Mengirim ulang terlalu cepat dapat menimbulkan kebingungan dan, bergantung pada cara dompet membuat pembayaran baru, berisiko membuatmu membayar dua kali.

Tunggu atau hubungi dukungan terlebih dahulu jika:

- Transaksi memiliki ID transaksi dan belum kedaluwarsa.
- Satu server menampilkannya, tetapi server lain tidak.
- Transaksi baru saja ditambang, tetapi kehilangan konfirmasi setelah kemungkinan reorganisasi.
- Layanan penerima belum selesai menghitung konfirmasi.
- Dompetmu masih disinkronkan.

Biasanya lebih aman untuk mengirim ulang hanya setelah dompet menandai transaksi dengan jelas sebagai kedaluwarsa atau gagal, atau setelah dukungan mengonfirmasi bahwa transaksi awal tidak dapat dikonfirmasi.

## Pemeriksaan yang Menjaga Privasi

Kamu dapat memeriksa status dasar transaksi tanpa mengungkapkan lebih banyak informasi dari yang diperlukan:

- Periksa apakah dompetmu sudah tersinkron sepenuhnya.
- Periksa apakah aplikasi dompet sudah mutakhir.
- Periksa apakah transaksi memiliki ID transaksi.
- Periksa apakah status transaksi terkonfirmasi, tertunda, kedaluwarsa, atau gagal.
- Periksa tinggi blok saat ini dan bandingkan dengan tinggi kedaluwarsa transaksi jika dompetmu menampilkannya.
- Untuk transaksi transparan, block explorer dapat menampilkan transaksi publik, alamat, nilai, dan konfirmasi.
- Untuk transaksi terlindungi, block explorer dapat menunjukkan bahwa transaksi ada, tetapi tidak dapat menampilkan detail pengirim terlindungi, penerima, jumlah, atau memo.

## Informasi yang Tidak Boleh Dibagikan Secara Publik

Jangan pernah memposting hal-hal berikut di chat publik, media sosial, atau pelacak masalah:

- Frasa pemulihan atau frasa pemulihan akun
- Spending key, private key, atau cadangan dompet
- Full Viewing Key
- Tangkapan layar yang menunjukkan saldo, alamat lengkap, memo, kode QR, atau detail akun exchange
- Dokumen identitas pribadi atau catatan pemulihan akun

ID transaksi bersifat publik di chain, tetapi tetap dapat menghubungkan pertanyaan dukunganmu dengan identitasmu. Jika privasi penting bagimu, bagikan ID tersebut hanya melalui saluran dukungan tepercaya.

## Informasi yang Dibutuhkan Tim Dukungan

Saat meminta bantuan dari dukungan dompet, exchange, atau layanan, bagikan hanya informasi minimum yang berguna:

- Nama dompet atau layanan
- Versi aplikasi dan sistem operasi
- Apakah transaksi terlindungi, transparan, atau antara alamat terlindungi dan transparan
- ID transaksi, jika kamu bersedia membagikannya
- Perkiraan waktu pengiriman
- Apakah dompet sudah tersinkron sepenuhnya
- Status yang ditampilkan dompet
- Pesan kesalahan persisnya, setelah data pribadi dihapus
- Tangkapan layar dengan saldo, alamat, memo, dan detail akun disembunyikan

Tim dukungan tidak memerlukan frasa pemulihan, spending key, private key, atau full viewing key darimu.

## Kesalahan Umum

- **Menganggap semua dompet yang mencantumkan ZEC dapat mengirimkannya secara privat.** Sejumlah dompet multi-koin hanya mendukung sisi transparan Zcash. Periksa pool yang didukung dompet sebelum mengandalkannya untuk privasi. Halaman [Dompet](https://zechub.wiki/using-zcash/wallets) mencantumkan informasi ini untuk setiap opsi.
- **Menarik dana ke alamat transparan lalu membiarkannya di sana.** Penarikan itu sendiri bersifat publik, dan setiap perpindahan berikutnya dari alamat tersebut juga tetap publik. Lindungi dana setelah diterima.
- **Menganggap privasi sebagai sesuatu yang cukup diaktifkan sekali.** Setiap transaksi merupakan pilihan tersendiri. Mengirim secara terlindungi hari ini tidak membatalkan pembayaran transparan yang kamu lakukan minggu lalu.
- **Menggunakan kembali satu alamat transparan untuk segala keperluan.** Karena aktivitas transparan terlihat secara permanen, satu alamat yang digunakan berulang kali secara bertahap menghubungkan pembayaran yang seharusnya tidak berkaitan.
- **Mengirim dengan biaya bawaan yang sudah usang.** Dompet yang belum menerapkan ZIP 317 mungkin masih mengirim biaya tetap yang lama, sehingga transaksi dapat tertahan tanpa konfirmasi.
- **Mengirim ulang sebelum kedaluwarsa.** Transaksi tertunda masih dapat dikonfirmasi sampai kedaluwarsa. Periksa status kedaluwarsa sebelum membuat pembayaran lain.

## Catatan

Harap diingat bahwa cara paling aman untuk menggunakan ZEC adalah dengan memakai transaksi terlindungi setiap kali pengirim, penerima, dompet, dan layanan semuanya mendukungnya. Beberapa dompet dan exchange mendukung [alamat unified](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), yang dapat menggabungkan beberapa jenis penerima Zcash ke dalam satu alamat.

## Sumber

- [ZIP 203: Kedaluwarsa Transaksi](https://zips.z.cash/zip-0203)
- [ZIP 317: Mekanisme Biaya Transfer Proporsional](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Halaman Terkait

- [Dompet](/using-zcash/wallets) - dompet mana yang mendukung pengiriman terlindungi dan mana yang hanya mendukung transaksi transparan
- [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) - cara pengirim membuktikan detail tertentu dari satu pembayaran terlindungi
- [Pool Terlindungi](/using-zcash/shielded-pools) - Sapling dan Orchard, pool tempat dana terlindungimu berada
- [Memo](/using-zcash/memos) - pesan terenkripsi yang dapat disertakan bersama transaksi terlindungi
- [Alamat Exchange Transparan](/using-zcash/transparent-exchange-addresses) - alamat TEX dan alasan exchange menggunakannya
- [Exchange Kustodial](/using-zcash/custodial-exchanges) - exchange mana yang mendukung penarikan terlindungi

## Konverter ZEC ke ZAT
