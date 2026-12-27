# Terima Pembayaran sebagai Pedagang dengan Zcash

<span>Pemula - 5 menit</span>

Terima ZEC di tokomu tanpa memublikasikan pendapatan, pembelian pelanggan, atau riwayat pesananmu. Di blockchain transparan, siapa pun dapat membaca ketiganya. Zcash payment terlindungi tidak menunjukkan siapa yang membayar, siapa yang menerima, atau berapa jumlahnya, sehingga pembukuanmu tetap menjadi urusanmu sendiri.

Panduan ini ditujukan bagi toko online, penyedia layanan, dan usaha kecil yang ingin menerima kripto tanpa membeberkan urusan bisnis mereka kepada publik.

## Mengapa pembayaran terlindungi cocok untuk pedagang

Blockchain publik menjadikan setiap penjualan sebagai informasi publik. Siapa pun yang mengetahui alamat pembayaranmu dapat melacak pendapatan, hari tersibuk, dan pelanggan tetapmu, serta menghubungkan pembelian pelanggan dengan riwayat dompet mereka yang lain.

Zcash payments terlindungi mengenkripsi pengirim, penerima, dan jumlah transaksi. Pelanggan dapat menjaga kerahasiaan pembelian mereka, dan pesaing tidak dapat membaca pendapatanmu dari blockchain.

## Yang Kamu Butuhkan

- Dompet yang mendukung Zcash terlindungi dan alamat terpadu. Lihat [direktori dompet](/wallets).
- Cara untuk menampilkan detail pembayaran: proses manual untuk beberapa pesanan, atau pemroses pembayaran untuk toko yang ramai.
- Cara sederhana untuk mencocokkan setiap pembayaran dengan pesanan.

## Cara menerima pembayaran

### Langkah 1: Pilih alur pembayaran

Untuk beberapa pesanan per minggu, dompet saja sudah cukup. Untuk toko online, gunakan pemroses yang membuat invoice dan memeriksa pembayaran untukmu. Plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) dan [pemroses pembayaran](/payment-processors) yang tercantum di wiki sama-sama mendukung pembayaran terlindungi.

### Langkah 2: Buat alamat penerima terlindungi

Buat alamat terpadu yang mencakup penerima terlindungi, lalu pisahkan dari alamat transparan. Jika dompetmu dapat membuat alamat baru untuk setiap pesanan, gunakan fitur itu. Dengan begitu, setiap pesanan memiliki alamat sendiri, dan kamu dapat membedakan pembayaran tanpa alat tambahan.

### Langkah 3: Tampilkan petunjuk pembayaran yang jelas

Untuk setiap pesanan, berikan kepada pelanggan:

- Alamatnya, dalam bentuk teks dan kode QR
- Jumlah persisnya dalam ZEC, beserta keterangan tentang berapa lama harga yang dikutip berlaku
- Referensi pesanan, jika kamu ingin mereka menambahkan memo

### Langkah 4: Cocokkan pembayaran dengan pesanan

Gunakan salah satu metode berikut, berdasarkan tingkat keandalannya:

- Alamat terpisah untuk setiap pesanan
- Jumlah unik untuk setiap pesanan
- Memo yang memuat ID pesanan, misalnya Pesanan #4821

Pengirim tidak diwajibkan menambahkan memo, jadi jangan hanya mengandalkan memo.

### Langkah 5: Konfirmasi pembayaran

Pantau dompet atau pemroses pembayaranmu untuk mengetahui pembayaran terlindungi yang masuk, lalu cocokkan dengan pesanannya. Zcash menghasilkan satu blok kira-kira setiap 75 detik. Tentukan berapa banyak konfirmasi yang kamu perlukan sebelum mengirim barang, dan minta lebih banyak konfirmasi untuk pesanan bernilai tinggi.

### Langkah 6: Kelola pembukuan

Kamu tidak perlu membeberkan buku besar untuk mengelola akunmu. Viewing key memberikan akses hanya-baca kepada akuntan untuk melihat pembayaran masuk dan tidak dapat digunakan untuk membelanjakan danamu. [panduan pencatatan](/zcash-use-cases/keeping-records-with-shielded-zec) menjelaskan cara menyiapkannya.

## Kesalahan Umum yang Perlu Dihindari

- **Menerima pembayaran di alamat transparan.** Jumlah dan riwayat transaksi menjadi publik.
- **Membagikan ID transaksi atau proof pembayaran kepada publik.** Proof yang dibagikan dapat mengaitkan pelanggan dengan pembayaran tertentu.
- **Menghubungkan identitas pelanggan dengan data on-chain.** Simpan detail pesanan di sistemmu sendiri, bukan dalam unggahan publik.
- **Hanya mengandalkan memo.** Pelanggan bisa lupa, jadi gunakan juga alamat atau jumlah khusus untuk setiap pesanan.
- **Mengirim pendapatan terlindungi ke alamat transparan.** Jumlahnya akan terekspos saat dana dipindahkan.

## Terkait

- [Dompet](/wallets)
- [Pemroses pembayaran](/payment-processors)
- [Siapa yang dapat melihat Zcash payment](/start-here/who-can-see-your-zcash-payment)

## Progres

**Langkah 4 dari 8**

Sekarang kamu dapat menjalankan alur pembayaran privat untuk bisnismu.

## Langkah Berikutnya

- [Jalankan Treasury Privat Komunitas](/zcash-use-cases/private-community-treasury)
