<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Hal yang dapat dilihat penjelajah blok di Zcash

> Penjelajah blok menampilkan bagian chain yang bersifat publik. Di Zcash, bagian itu mencakup aktivitas transparan dan pergerakan masuk dan keluar pool terlindungi, bukan apa yang terjadi di dalamnya.

## Ringkasan

- Di Bitcoin, penjelajah blok menampilkan semuanya: pengirim, penerima, dan jumlah.
- Di Zcash, hal itu hanya berlaku untuk aktivitas transparan.
- Penjelajah dapat melihat nilai masuk dan keluar dari pool terlindungi, tetapi tidak dapat melihat apa yang terjadi di dalamnya.
- Transaksi yang sepenuhnya terlindungi tidak mengungkapkan pengirim, penerima, maupun jumlah.
- Setiap angka "porsi terlindungi" yang dipublikasikan adalah batas minimum, karena aktivitas yang sepenuhnya privat tidak terlihat dari luar.

## Jenis alamat

Zcash memiliki alamat transparan dan terlindungi, dan kini sebagian besar dompet menyediakan satu alamat yang mencakup keduanya.

- **Alamat transparan** diawali dengan `t` dan berfungsi seperti alamat Bitcoin. Saldo dan pembayaran bersifat publik.
- **Alamat terpadu** diawali dengan `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Satu alamat terpadu dapat memuat beberapa penerima, termasuk penerima terlindungi, dan dompet memilih yang paling sesuai. Revisi draf ZIP 316 akan mengubah prefiks tersebut, jadi periksa ZIP jika Anda mengandalkannya.
- **Alamat terlindungi versi lama** diawali dengan `zs` (Sapling) atau `zc` (Sprout). Jaringan dapat mengonfirmasi bahwa pembayaran terlindungi itu valid tanpa mengungkapkan pengirim, penerima, atau jumlahnya.

## Hal yang dapat dilihat penjelajah berdasarkan jenis transaksi

| Transaksi | Pengirim | Penerima | Jumlah |
|---|---|---|---|
| Transparan ke transparan | Terlihat | Terlihat | Terlihat |
| Transparan ke terlindungi (shielding) | Terlihat | Tersembunyi | Terlihat |
| Terlindungi ke transparan (deshielding) | Tersembunyi | Terlihat | Terlihat |
| Terlindungi ke terlindungi | Tersembunyi | Tersembunyi | Tersembunyi |
| Antara dua pool terlindungi | Tersembunyi | Tersembunyi | Terlihat |

Dalam setiap baris, detail lainnya tetap bersifat publik: waktu transaksi ditambang, ukurannya, biayanya, serta jumlah input, output, atau tindakan terlindungi yang dimilikinya.

Jumlah total ZEC yang tersimpan di setiap pool terlindungi juga bersifat publik, sehingga jaringan dapat membuktikan bahwa tidak ada koin yang tercipta begitu saja.

## Beberapa pool, satu batas

Zcash memiliki empat pool terlindungi: Sprout, Sapling, Orchard, dan Ironwood. Ironwood diaktifkan pada 28 Juli 2026, dan Orchard hanya dapat digunakan untuk pengeluaran sejak saat itu, sehingga dana terlindungi yang baru masuk ke Ironwood. Orchard tidak lagi menerima pembayaran, dan dana yang sudah ada akan tetap di sana sampai Anda memindahkannya, tanpa batas waktu. Lihat [Ironwood](/zcash-tech/ironwood).

Memindahkan nilai dari satu pool ke pool lain berarti melewati turnstile, dan jumlah yang melewatinya bersifat publik. Pengirim, penerima, dan alamat tetap tersembunyi. Karena itulah penjelajah dapat menampilkan dana yang keluar dari Orchard menuju Ironwood selama migrasi. Lihat [The Turnstile](/zcash-tech/the-turnstile).

## Hal yang tidak dapat dilihat penjelajah

- Pengirim, penerima, dan jumlah transaksi yang sepenuhnya terlindungi.
- Saldo suatu alamat terlindungi.
- Apa yang terjadi pada dana setelah berada di dalam pool.

Jika Anda meminta data mentah, kolom pengirim dan penerima terlindungi akan kosong. Penjelajah tidak menyembunyikannya atas kehendaknya sendiri: informasi tersebut memang tidak pernah tercatat di chain dalam bentuk yang dapat dibaca. Data dienkripsi, dan hanya orang yang memiliki [viewing key](/zcash-tech/viewing-keys) yang tepat yang dapat membacanya.

Ada satu pengecualian yang perlu diketahui. Penambang dapat menerima reward bloknya di alamat terlindungi, tetapi output coinbase tersebut bersifat publik ([ZIP 213](https://zips.z.cash/zip-0213)): output tersebut menggunakan kunci tetap yang mengungkapkan alamat dan jumlahnya. Alamat terlindungi tidak membuat reward penambangan menjadi privat.

## Alasan hal ini penting

**Privasi Anda berasal dari kriptografi, bukan dari kepercayaan kepada perusahaan.** Penyedia data tidak dapat melihat isi transaksi terlindungi, sekalipun ingin melakukannya.

**Angka porsi terlindungi yang dipublikasikan meremehkan tingkat privasi.** Peneliti hanya dapat mengukur hal yang melintasi batas publik, sehingga mereka tidak dapat menghitung aktivitas yang sepenuhnya terlindungi dari luar.

**Semakin besar pool terlindungi, semakin terlindungi semua orang.** Semakin banyak orang menggunakan alamat terlindungi, semakin besar kerumunan tempat satu pembayaran privat tersembunyi.

## Terapkan

- Gunakan dompet yang secara default menggunakan alamat terlindungi, seperti [ZODL](https://zodl.com) atau [Zingo!](https://www.zingolabs.org/). Lihat [Wallets](/using-zcash/wallets) untuk dukungan terkini.
- Saat menerima ZEC di alamat transparan, pindahkan dana ke alamat terlindungi sebelum membelanjakannya.
- Jika memungkinkan, lakukan pembayaran ke alamat terlindungi. Setiap pembayaran transparan sepenuhnya bersifat publik, sedangkan pembayaran terlindungi tidak.
- Ingat bahwa jumlah dalam transaksi shielding dan deshielding akan terlihat.

## Pertanyaan umum

<FaqItem q="Can a block explorer see my balance?">

Hanya untuk alamat transparan. Untuk dana terlindungi, penjelajah hanya dapat melihat total pool, bukan saldo alamat mana pun.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Ya. Sisi transparan dari transaksi shielding dan jumlahnya bersifat publik. Hal yang terjadi setelahnya di dalam pool tidak bersifat publik.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

Tidak. Alamat hanya memungkinkan orang mengirim dana kepada Anda. Untuk membaca riwayat transaksi, diperlukan viewing key, dan Anda yang menentukan apakah akan membagikannya.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Penjelajah hanya dapat menghitung hal yang melintasi batas publik, sehingga jumlah aktivitas yang sepenuhnya terlindungi akan terhitung lebih sedikit.

</FaqItem>

## Sumber

- [Zcash: rekomendasi privasi dan keamanan](https://z.cash/support/security/privacy-security-recommendations/)
- [Ekosistem terlindungi (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Cara kerja teknologi Zcash](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Halaman terkait

- [Dasar-dasar Zcash](/start-here/what-is-zec-and-zcash)
- [Pool terlindungi](/using-zcash/shielded-pools)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [The Turnstile](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
