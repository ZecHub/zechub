# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="lock icon"/> Masuk dengan Zcash

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>Menengah - 7 menit</span>

Login dengan membuktikan bahwa kamu mengendalikan alamat Zcash, bukan dengan menggunakan kata sandi. Karena alamat terlindungi menyembunyikan saldo dan riwayat, membuktikan kendali tidak mengungkapkan keuanganmu. Saat ini ada dua desain yang digunakan: menandatangani challenge atau mengirim pembayaran terlindungi dengan kode di dalam memo. Pola ini masih baru, belum memiliki standar yang disahkan, dan implementasinya tidak saling kompatibel.

Panduan ini ditujukan bagi developer yang menginginkan login tanpa kata sandi dan tanpa mengumpulkan data pribadi, serta bagi pengguna yang tidak ingin memberikan alamat email kepada setiap situs.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Masalahnya

Sebagian besar opsi login membocorkan sesuatu:

- **Kata sandi dan email** membuat akun yang terkait dengan identitasmu, dan keduanya bisa berakhir dalam kumpulan data hasil kebocoran
- **Login dengan media sosial** memberi tahu penyedia identitas setiap tempat kamu login dan kapan kamu melakukannya
- **Login dengan dompet di blockchain transparan** dampaknya lebih buruk daripada yang terlihat. Menghubungkan dompet dapat memberikan seluruh saldo dan riwayat transaksimu kepada situs secara permanen

Biasanya kamu harus memilih antara kemudahan dan pengungkapan informasi.

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="spark icon"/> Mengapa Zcash?

Zcash memisahkan *pembuktian kendali* dari *pengungkapan keuangan*:

- **Alamat terlindungi** menjaga privasi saldo dan riwayat transaksi, sehingga membuktikan bahwa kamu memilikinya tidak mengungkapkan apa yang kamu miliki
- **Memo terenkripsi** dapat memuat kode login sekali pakai secara privat di dalam transaksi
- **Viewing key** memungkinkan pengungkapan selektif, sehingga aplikasi bisa diberi akses baca hanya untuk hal yang dibutuhkan, tanpa akses lainnya

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Cara Kerjanya

Ada dua pendekatan yang mulai digunakan. Keduanya membuat aplikasi memiliki pengenal stabil untukmu tanpa kata sandi.

### Pendekatan 1: Tanda tangani challenge

1. Aplikasi membuat challenge acak yang hanya bisa digunakan sekali
2. Dompetmu menandatangani challenge tersebut dengan kunci di balik alamatmu
3. Aplikasi memverifikasi tanda tangan dan memasukkanmu ke akun

Tidak ada yang disiarkan, jadi tidak ada biaya dan kamu tidak perlu menunggu blok. Spesifikasi terkait adalah [ZIP 304, Sapling Tanda Tangan Alamat](https://zips.z.cash/zip-0304), yang masih berupa draf. Karena itu, dukungan dompet untuk penandatanganan pesan berbeda-beda.

### Pendekatan 2: Buktikan dengan pembayaran terlindungi

1. Aplikasi membuat kode sekali pakai dan menampilkan permintaan pembayaran
2. Kamu mengirim transaksi terlindungi dalam jumlah kecil dengan kode tersebut di dalam memo
3. Aplikasi memantau memo, mencocokkan kode, lalu memasukkanmu ke akun

Cara ini berfungsi dengan dompet yang sudah mendukung memo, dan sebagian besar dompet sudah mendukungnya. Kekurangannya, kamu harus membayar biaya jaringan dan menunggu konfirmasi.

### Menjaga privasi alamat

Aplikasi tidak perlu menyimpan alamatmu untuk mengenalimu. Beberapa implementasi melakukan hashing pada alamat bersama nilai khusus untuk aplikasi, sehingga setiap situs melihat pengenal stabil yang berbeda untuk pengguna yang sama. Dengan begitu, situs tidak bisa membandingkan catatan untuk menghubungkan akun-akunmu.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Trade-off

Hal-hal yang perlu dipahami sebelum kamu membangun di atasnya atau mengandalkannya.

| | Challenge bertanda tangan | Pembayaran terlindungi |
|---|---|---|
| Biaya | Gratis | Biaya jaringan untuk setiap login |
| Kecepatan | Instan | Menunggu konfirmasi |
| Dukungan dompet | Terbatas, ZIP 304 masih berupa draf | Luas, hanya memerlukan dukungan memo |
| Meninggalkan catatan di blockchain | Tidak | Ya, ada transaksi |

Keterbatasan yang sama-sama berlaku:

- **Secara default, tidak ada pemulihan akun.** Jika kamu kehilangan kunci, kamu kehilangan akun, kecuali aplikasi merancang mekanisme pemulihan
- **Penggunaan ulang alamat dapat menghubungkan akunmu.** Menggunakan alamat yang sama di banyak situs menciptakan kembali masalah pelacakan. Karena itu, pengenal khusus aplikasi penting
- **Belum ada standar yang disahkan.** Setiap proyek memiliki skemanya sendiri, sehingga login yang dibuat untuk satu proyek tidak berfungsi dengan proyek lain
- **Tidak otomatis membuatmu anonim.** Cara ini menyembunyikan keuanganmu dari aplikasi, tetapi aplikasi tetap bisa membuat profil aktivitasmu setelah kamu login

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kesalahan Umum yang Perlu Dihindari

- Menggunakan ulang kode challenge. Setiap kode seharusnya hanya bisa digunakan sekali dan cepat kedaluwarsa. Jika tidak, kode yang tertangkap bisa digunakan kembali
- Meminta pengguna mengirim jumlah yang besar untuk login. Pembayaran itu hanya berfungsi sebagai proof, jadi jumlahnya seharusnya sangat kecil
- Menyimpan alamat asli padahal pengenal khusus aplikasi bisa menjalankan fungsi yang sama
- Berasumsi bahwa penandatanganan pesan berfungsi di semua tempat. Periksa dompet yang benar-benar digunakan oleh pengguna
- Menganggap memo tetap rahasia setelah digunakan. Memo membuktikan bahwa pengirim telah melakukan tindakan; memo bukan kata sandi

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="done icon"/> Proyek yang Menjelajahi Hal Ini

Proyek-proyek ini dibuat untuk jalur **Zcash Login** di [ZecHub Hackathon 3.0](https://zechub.wiki/hackathon). Proyek-proyek ini merupakan eksperimen, bukan produk jadi, dan menunjukkan betapa beragamnya cara membangun ide yang sama.

- **ZecAuth** - protokol koneksi dompet untuk Zcash, dengan semangat serupa seperti yang dilakukan WalletConnect di tempat lain. Aplikasi menampilkan kode QR atau tautan `zecauth://` yang memuat challenge serta kapabilitas yang diminta, seperti login, permintaan pembayaran, atau akses viewing. Tidak ada transaksi, biaya, atau interaksi dengan blockchain. Proyek ini menyertakan spesifikasi protokol tertulis bersama kodenya
- **ZShield** - mengubah alamat terlindungi menjadi W3C DID dan identitas OpenID Connect. Browser membuat pasangan kunci, server menerbitkan nonce melalui antarmuka bergaya ZIP 304, dompet menandatanganinya, lalu server mengembalikan JWT. Karena hasilnya kompatibel dengan OIDC, aplikasi yang sudah ada dapat menggunakannya tanpa integrasi khusus
- **ZecPass** - membuktikan kepemilikan melalui memo bertanda tangan, dan dirancang agar aplikasi sama sekali tidak mengetahui alamat pengguna. Proyek ini menghasilkan hash dengan cakupan khusus aplikasi sebagai pengenal stabil, memastikan challenge hanya bisa digunakan sekali dan memiliki batas waktu, serta menyertakan tombol React siap pakai dan pustaka verifikasi Node
- **Portal** - login dengan mengirim transaksi terlindungi yang memuat kode sekali pakai di dalam memo, berjalan di mainnet. Alur yang sama digunakan kembali untuk membuka konten berbayar dan mengirim atau menerima uang melalui tautan
- **ZcashMe** - menggunakan pembayaran terlindungi sebagai proof identitas dan berfokus menjembatani penggunaan desktop dan seluler, sehingga login di laptop tidak memerlukan ekstensi browser
- **ZBooks** - alat akuntansi dan pembayaran yang memperlakukan login dengan Zcash sebagai primitive autentikasi yang dapat digunakan kembali, bukan sebagai produk itu sendiri, serta membaca data treasury melalui Unified Full Viewing Key

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Halaman terkait

- [Memo](/using-zcash/memos) - cara kerja memo terenkripsi dan cara kode login dikirim di dalamnya
- [Viewing Key](/zcash-tech/viewing-keys) - memberikan akses baca saja tanpa menyerahkan kendali untuk membelanjakan dana
- [Menyimpan Catatan dengan ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) Terlindungi - ide pengungkapan selektif yang sama, diterapkan pada akuntansi
- [Mengirim Uang Tanpa Menghubungkan Identitas](/zcash-use-cases/send-money-without-linking-identity) - alasan penggunaan ulang alamat merusak privasi

<br/>
