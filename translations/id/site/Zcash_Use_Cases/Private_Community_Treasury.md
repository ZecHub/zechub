# Jalankan Treasury Privat Komunitas dengan Zcash

<span>Menengah - 7 menit</span>

Simpan dan belanjakan dana bersama tanpa memublikasikan saldo, riwayat pengeluaran, atau siapa saja anggota tim. Panduan ini ditujukan untuk DAO, program hibah, tim open-source, dan kelompok lain yang mengelola uang bersama.

## Mengapa treasury publik berisiko

Di blockchain transparan, siapa pun bisa melihat saldo treasury, setiap pembayaran yang dilakukan, dan sering kali orang-orang di baliknya. Hal ini membuat dana rentan menjadi sasaran, menekan keputusan yang seharusnya dibuat secara internal, dan membocorkan strategi kelompok kepada siapa pun yang mengawasi.

Treasury terlindungi menjaga saldo, pembayaran, dan pihak-pihak yang bertransaksi tetap privat. Anggota tetap bisa meminta pertanggungjawaban kelompok melalui catatan yang kamu pilih untuk dibagikan.

## Yang Kamu Butuhkan

- Dompet yang mendukung penggunaan Zcash secara terlindungi, idealnya dengan penandatanganan threshold atau multisig agar tidak ada satu orang pun yang mengendalikan dana sendirian. Lihat direktori [dompet](/wallets).
- Aturan internal yang jelas tentang siapa yang bisa mengajukan, menyetujui, dan mengirim pembayaran.
- Tempat bersama untuk menyimpan catatan treasury, seperti spreadsheet yang dikelola kelompok.

## Cara menyiapkannya

### Langkah 1: Tentukan siapa yang mengendalikan dana

Jika hanya satu orang yang memegang satu-satunya kunci, orang tersebut menjadi satu titik kegagalan, baik karena kehilangan maupun tekanan. Untuk dana bersama, pilih dompet yang memungkinkan beberapa orang menyetujui pembayaran, seperti dompet dengan dukungan multisig FROST. Jika kamu memulai dengan satu bendahara, catat hal itu dan rencanakan untuk beralih ke kendali bersama.

### Langkah 2: Buat alamat treasury

Buat dompet khusus dan hasilkan alamat terpadu dengan receiver terlindungi. Simpan frasa pemulihan secara offline, dan pastikan setidaknya dua anggota tepercaya tahu tempat menyimpannya.

### Langkah 3: Tetapkan peran

Pisahkan tanggung jawab:

- **Bendahara:** mengendalikan dana dan mengirim pembayaran yang telah disetujui
- **Kontributor:** mengajukan pengeluaran
- **Peninjau:** menyetujui permintaan di dalam kelompok

Kaitkan peran-peran ini dengan nama samaran atau nama internal, bukan identitas publik.

### Langkah 4: Terima dana secara privat

Publikasikan alamat terlindungi dan minta kontributor mengirim dana dari dompet terlindungi. Kontributor yang mengirim dari alamat transparan akan mengekspos sisi transaksi mereka sendiri.

### Langkah 5: Catat setiap pergerakan dana secara internal

Gunakan memo dan catatan off-chain secara bersamaan. Memo seperti Hibah #12 - Pembayaran developer mengaitkan setiap pembayaran dengan suatu keputusan. Cocokkan saldo dompet dengan catatanmu setiap bulan.

### Langkah 6: Bayar secara privat

Setelah pembayaran disetujui, kirim dari saldo terlindungi ke alamat terlindungi penerima. Jangan umumkan jumlah atau penerima di kanal publik.

### Langkah 7: Laporkan kepada anggota tanpa mengekspos treasury

Bagikan ringkasan pemasukan dan pengeluaran secara berkala. Jika anggota atau auditor perlu memverifikasi angka-angkanya, berikan [viewing key](/zcash-tech/viewing-keys) kepada mereka. Kunci ini menampilkan aktivitas, tetapi tidak bisa digunakan untuk membelanjakan dana.

## Kesalahan Umum yang Perlu Dihindari

- **Menggunakan alamat transparan untuk treasury.** Saldo dan riwayatnya menjadi publik.
- **Memublikasikan saldo atau alamat beserta nama anggota tim.** Hal ini mengaitkan treasury dengan individu.
- **Memberikan satu-satunya kunci kepada satu orang.** Kehilangan, tekanan, atau perselisihan dapat membuat dana tidak bisa diakses.
- **Melewatkan pencatatan internal.** Privat bukan berarti tidak terlacak.

## Terkait

- [Siapa yang bisa melihat Zcash payment](/start-here/who-can-see-your-zcash-payment)
- [Kirim Uang Tanpa Mengaitkannya dengan Identitas](/zcash-use-cases/send-money-without-linking-identity)
- [Menyimpan catatan dengan ZEC terlindungi](/zcash-use-cases/keeping-records-with-shielded-zec)

## Progres

**Langkah 5 dari 8**

Kamu memahami cara mengelola dana bersama secara privat.

## Langkah Berikutnya

- [Terima Donasi Privat sebagai Organisasi Nirlaba AS](/zcash-use-cases/accept-private-donations-as-a-us-nonprofit)
