<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Payment_Disclosures.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Halaman"/>
</a>

# Proof pembayaran terlindungi dan pengungkapan pembayaran

## Ringkasan singkat

- ID transaksi mengidentifikasi sebuah transaksi, tetapi tidak mengungkap penerima terlindungi, jumlah, atau memo di dalamnya.
- Pengungkapan pembayaran dirancang agar pengirim dapat membuktikan detail tertentu dari satu pembayaran tanpa membuka seluruh riwayat dompetnya.
- Viewing key memberi akses baca yang berkelanjutan ke sebuah alamat atau akun. Gunakan untuk audit yang berjalan terus, bukan untuk sengketa satu pembayaran.
- Pengungkapan pembayaran tidak dapat membuktikan barang sudah terkirim, tidak dapat mengidentifikasi seseorang dengan sendirinya, tidak dapat membatalkan pembayaran, dan tidak menggantikan pemeriksaan konfirmasi.
- [ZIP 311](https://zips.z.cash/zip-0311) masih berstatus **Draft**. Teksnya saat ini belum menyelesaikan dukungan Orchard, dukungan input transparan, pengodean, penomoran versi, dan aturan antarmuka pengguna.

## Mengapa ID transaksi saja tidak cukup

Siapa pun dapat memeriksa detail publik dari pembayaran Zcash yang transparan. Block explorer dapat menampilkan alamat, jumlah, dan status konfirmasinya.

Pembayaran terlindungi bekerja dengan cara berbeda. Chain membuktikan bahwa transaksi tersebut mengikuti aturan Zcash, tetapi tidak mempublikasikan pengirim, penerima, jumlah, atau memo yang terlindungi. Membagikan ID transaksi dapat menunjukkan bahwa sebuah transaksi sudah masuk blok, tetapi tidak dapat membuktikan kepada merchant atau pihak ketiga pembayaran privat mana yang ada di dalamnya.

Hal ini menimbulkan masalah praktis. Seorang pelanggan mungkin perlu menyelesaikan sengketa dengan merchant, sebuah exchange mungkin perlu membuktikan bahwa penarikan dana sudah diproses, atau seorang donatur mungkin ingin membuktikan satu kontribusinya. Membagikan full viewing key akan mengungkap jauh lebih banyak daripada yang dibutuhkan dalam kasus-kasus tersebut.

[ZIP 311: Zcash Payment Disclosures](https://zips.z.cash/zip-0311) mengusulkan jawaban yang lebih sempit: mengungkap dan mengautentikasi informasi tertentu dari satu transaksi.

![ID transaksi membuktikan sebuah transaksi ada, tetapi tidak mengungkap detail pembayaran terlindungi. Pengungkapan pembayaran ZIP 311 akan memungkinkan pihak pemeriksa mengautentikasi hanya penerima, jumlah, memo, dan detail pengirim opsional yang dipilih, terhadap transaksi yang sudah masuk blok.](/content-images/payment-disclosure-proof-flow-208c033e06.webp)

## Cara kerja pengungkapan pembayaran

Alur dasarnya adalah:

1. Pihak pemeriksa memberi pengirim tantangan (challenge) atau referensi unik, bila proof interaktif memang sesuai.
2. Pengirim memilih transaksi serta output terlindungi yang akan diungkap.
3. Perangkat lunak dompet yang kompatibel membuat pengungkapan pembayaran yang terikat pada transaksi tersebut dan, bila dipilih, pada tantangan tersebut.
4. Pengirim menyerahkan pengungkapan itu kepada pihak pemeriksa.
5. Pihak pemeriksa mengambil transaksi aslinya dari node Zcash tepercaya, memeriksa bahwa transaksi itu sudah masuk blok, lalu memverifikasi pengungkapan terhadap transaksi tersebut.
6. Hasil yang valid hanya mengonfirmasi klaim yang terkandung dalam pengungkapan tersebut.

Desain Sapling dalam ZIP ini menggunakan outgoing cipher key untuk memulihkan setiap output yang dipilih. Cara ini dapat mengungkap penerima, jumlah, dan memo dari output tersebut. Desain ini juga mensyaratkan proof otoritas belanja (spend authority) untuk setidaknya satu input transaksi, sehingga orang yang hanya melihat transaksi tidak dapat membuat pengungkapan yang valid seolah-olah dialah pengirimnya.

Pengungkapan pembayaran Sapling tidak harus mengungkap alamat pengirim. Satu otoritas belanja dapat mengendalikan banyak alamat terdiversifikasi, jadi membuktikan kendali atas pengeluaran tersebut tidak otomatis mengidentifikasi satu alamat tertentu. ZIP 311 menyediakan address proof opsional untuk kasus di mana proof perlu dikaitkan dengan alamat pengirim yang sudah dikenal.

## Pengungkapan pembayaran atau viewing key?

| Metode | Penggunaan terbaik | Yang diungkap | Akses berkelanjutan? | Terikat secara kriptografis pada pembayaran? |
| --- | --- | --- | --- | --- |
| ID transaksi | Memeriksa bahwa sebuah transaksi sudah masuk blok | Data transaksi publik dan konfirmasinya | Tidak | Ya, tetapi detail pembayaran terlindungi tetap tersembunyi |
| Tangkapan layar atau tanda terima | Pencatatan informal | Apa pun yang dipilih pengirim untuk ditampilkan | Tidak | Tidak; gambar dapat diedit |
| Pengungkapan pembayaran | Membuktikan detail tertentu dari satu pembayaran | Output transaksi yang dipilih dan sender proof atau challenge proof yang disertakan | Tidak, tetapi proof yang dibagikan dapat disalin | Ya |
| Incoming Viewing Key | Memantau pembayaran yang diterima sebuah akun | Aktivitas masuk yang dicakup key tersebut | Ya | Mendekripsi pembayaran masuk yang cocok |
| Full Viewing Key | Akuntansi atau audit sebuah akun | Aktivitas masuk dan keluar, jumlah, memo, dan saldo yang dicakup key tersebut | Ya | Mendekripsi aktivitas akun yang cocok |

Gunakan pengungkapan paling sempit yang menjawab pertanyaan yang ada. Sengketa merchant soal satu pembayaran pada umumnya tidak membenarkan akses ke setiap pembayaran dalam sebuah akun. Sebaliknya, akuntan yang harus meninjau satu periode pelaporan penuh mungkin memang memerlukan viewing key.

Kedua metode tersebut tidak memberi izin untuk membelanjakan dana. Jangan pernah membagikan frasa pemulihan, spending key, private key, atau cadangan dompet sebagai bukti pembayaran.

![Catatan transaksi tersedia hari ini, tetapi tidak memberi proof baru kepada pihak ketiga. Pengungkapan pembayaran akan membuktikan detail tertentu dari satu pembayaran. Viewing key memberi visibilitas yang lebih luas dan berkelanjutan.](/content-images/payment-disclosure-scope-0585cdc075.webp)

## Apa yang bisa Anda gunakan hari ini?

Belum ada dompet saat ini yang diidentifikasi di sini sebagai pengimplementasi pembuatan atau verifikasi pengungkapan pembayaran ZIP 311. ZIP tersebut masih berupa draft dan mencantumkan implementasi referensinya sebagai "TBD". Alat-alat terpelihara berikut tetap dapat membantu pengirim, penerima, atau auditor yang berwenang memeriksa catatan yang tersedia hari ini:

| Aplikasi | Berguna hari ini untuk | Batasan penting |
| --- | --- | --- |
| [Zkool](https://github.com/hhanh00/zkool2) | Melihat metadata transaksi secara terperinci, jumlah, input dan output pool, serta memo; mengimpor viewing key Unified atau Sapling ke akun view-only | Tidak mengiklankan pembuatan atau verifikasi pengungkapan ZIP 311 |
| [Zingo PC](https://github.com/zingolabs/zingo-pc) | Meninjau riwayat transaksi terlindungi dan memo; mengimpor Unified Full Viewing Key dalam mode read-only | Catatan dompet atau akun read-only bukanlah pengungkapan pembayaran dengan cakupan selektif |
| [Zallet](https://zcash.github.io/zallet/) | Alur kerja operator dengan `z_viewtransaction`, `z_exportviewingkey`, dan `z_importviewingkey` | Perangkat lunak beta; RPC viewing key dan transaksinya bersifat lebih luas atau berupa catatan lokal, bukan proof ZIP 311 |

Gunakan terlebih dahulu dompet yang mengirim atau menerima pembayaran tersebut. Periksa detail transaksi, memo, ID transaksi, dan konfirmasinya, lalu minta pihak lain membandingkan detail itu dengan catatannya sendiri. Jangan menginstal dompet baru dan memasukkan frasa pemulihan hanya untuk menghasilkan bukti. Jika auditor memerlukan visibilitas berkelanjutan, pertimbangkan akun view-only yang kompatibel dan pahami cakupan viewing key sebelum membagikannya.

Aplikasi-aplikasi ini adalah alternatif praktis untuk memeriksa catatan, bukan bukti bahwa pengungkapan pembayaran terstandardisasi sudah tersedia. Tangkapan layar dapat membantu orang membandingkan catatan, tetapi dapat diedit dan bukan proof kriptografis.

## Di mana pengungkapan pembayaran berlaku

### Sengketa merchant

Seorang pelanggan dapat membuktikan bahwa jumlah tertentu telah dikirim ke alamat terlindungi merchant. Proof tersebut tidak membuktikan bahwa barang sudah terkirim, bahwa pengembalian dana wajib dilakukan, atau bahwa orang yang menyajikannya memiliki identitas hukum tertentu. Pertanyaan-pertanyaan itu tetap bergantung pada catatan pesanan dan kesepakatan para pihak.

### Penarikan terlindungi

ZIP 311 mencantumkan penarikan terlindungi sebagai use case yang ditargetkan: sebuah exchange akan membuktikan penerima dan jumlahnya tanpa mempublikasikan detail tersebut di chain. Proof untuk input transparannya masih belum selesai, jadi ini belum menjadi alur kerja terstandardisasi yang lengkap. Pelanggan juga harus memeriksa status konfirmasi transaksi secara mandiri.

### Donasi

Seorang donatur atau kampanye dapat membuktikan kontribusi tertentu sambil menjaga pembayaran lain yang tidak terkait tetap privat. Mempublikasikan pengungkapan membuat detail yang dipilih menjadi publik bagi siapa pun yang menerima salinannya, jadi saluran verifikasi privat lebih aman bila proof publik tidak diperlukan.

### Akuntansi

Gunakan pengungkapan pembayaran bila akuntan memerlukan bukti untuk satu transaksi. Gunakan viewing key tersempit yang sesuai bila akuntan memerlukan akses berkelanjutan ke banyak transaksi atau satu periode pelaporan penuh.

## Alur kerja yang aman bagi privasi

ZIP 311 belum menjadi standar dompet yang selesai dan dapat diterapkan secara luas. Bila alat pengirim dan alat pemeriksa yang kompatibel sudah tersedia, gunakan daftar periksa ini:

1. **Pastikan kompatibilitas terlebih dahulu.** Kedua alat harus mendukung format pengungkapan yang sama dan pool terlindungi yang digunakan pembayaran tersebut.
2. **Selesaikan masalah biasa terlebih dahulu.** Periksa sinkronisasi dompet, ID transaksi, jumlah konfirmasi, status kedaluwarsa, dan catatan penerima sebelum mengungkap detail privat.
3. **Minta tantangan.** Untuk sengketa, pihak pemeriksa sebaiknya memberikan nomor pesanan baru atau tantangan acak agar pengungkapan terikat pada permintaan tersebut.
4. **Pilih hanya output yang diperlukan.** Jangan sertakan output lain dari transaksi yang sama yang tidak terkait.
5. **Tinjau setiap field yang akan diungkap.** Periksa penerima, jumlah, memo, proof alamat pengirim, dan tantangan sebelum mengekspor.
6. **Bagikan melalui saluran privat.** Pengungkapan bukanlah spending key rahasia, tetapi siapa pun yang menerimanya dapat menyimpan atau menyebarluaskan kembali informasi yang diungkapnya.
7. **Verifikasi terhadap chain.** Pihak pemeriksa harus mengambil transaksi yang tepat dari node tepercaya, memastikan transaksi itu berada di jaringan dan blok yang dimaksud, lalu memvalidasi pengungkapannya.
8. **Catat hasilnya, bukan rahasia tambahan.** Simpan hanya yang diperlukan proses sengketa, penarikan, donasi, atau akuntansi.

Jika dompet tidak dapat membuat pengungkapan, jangan menggantinya dengan full viewing key tanpa memahami cakupannya yang lebih luas dan permanen. Tanyakan apakah penerima dapat mengonfirmasi pembayaran dari catatan dompetnya sendiri atau menerima catatan lain yang kurang sensitif.

## Yang tidak dibuktikan oleh pengungkapan yang valid

Verifikasi yang berhasil tidak membuktikan:

- Bahwa transaksi memiliki konfirmasi yang cukup menurut kebijakan risiko pihak pemeriksa
- Bahwa reorganisasi chain tidak dapat menghapus transaksi yang masih baru
- Bahwa barang atau jasa sudah terkirim
- Bahwa pengembalian dana atau chargeback wajib dilakukan
- Bahwa pengirim mengendalikan alamat tertentu, kecuali address proof yang sesuai disertakan
- Bahwa orang yang menyajikan pengungkapan memiliki identitas dunia nyata yang diklaimnya
- Bahwa output yang tidak diungkap, transaksi lain, atau saldo dompet memiliki nilai tertentu
- Bahwa pengungkapan tetap privat setelah dibagikan

Pihak pemeriksa harus memeriksa keberadaan transaksi di chain dan status konfirmasinya secara terpisah. Prosedur verifikasi ZIP 311 mengasumsikan pemanggil sudah memperoleh transaksi yang masuk blok beserta tinggi bloknya.

## Batasan saat ini

Perlakukan ZIP 311 sebagai standar yang diusulkan, bukan janji bahwa dompet saat ini memiliki tombol **Prove payment** yang berfungsi.

Draft saat ini menentukan pengeluaran (spend) dan output Sapling, tetapi masih menyisakan hal yang belum selesai untuk Orchard, input transparan, pengodean pengungkapan, penomoran versi, dan cara dompet menampilkan tingkat validitas yang berbeda. Implementasi referensinya juga tercantum sebagai "TBD". Sebagaimana tertulis, draft ini tidak mendefinisikan pengungkapan pembayaran untuk pembayaran Orchard atau Ironwood.

Pengirim juga mungkin tidak dapat mengungkap sebuah output bila transaksi sengaja dibuat tanpa outgoing viewing key untuk output tersebut. ZIP 311 mempertahankan pilihan privasi itu, alih-alih membuat jalur pemulihan baru.

Dokumentasi lama menjelaskan perintah eksperimental `z_getpaymentdisclosure` dan `z_validatepaymentdisclosure` di `zcashd`. Perintah-perintah itu hanya mendukung **output Sprout JoinSplit**, bukan desain Sapling dalam ZIP 311, dan sudah tidak digunakan lagi (deprecated). `zcashd` mencapai penghentian akhir masa dukungannya (End-of-Support) pada Juli 2026. Jangan gunakan panduan lama tersebut sebagai instruksi untuk dana saat ini.

Kekurangan-kekurangan ini tidak membuat idenya tidak berguna. Kekurangan ini menjelaskan mengapa panduan yang cermat harus memisahkan model privasi dan use case-nya dari perangkat lunak yang sudah siap untuk pengguna biasa.

## FAQ

### Bisakah saya membuktikan pembayaran terlindungi hanya dengan ID transaksi?

Tidak. ID tersebut dapat mengidentifikasi transaksi dan status konfirmasinya, tetapi penerima terlindungi, jumlah, dan memo tidak bersifat publik.

### Apakah pengungkapan pembayaran sama dengan viewing key?

Tidak. Pengungkapan hanya mencakup detail tertentu dari satu transaksi. Viewing key dapat mengungkap aktivitas yang cocok untuk sebuah alamat atau akun dari waktu ke waktu.

### Bisakah penerima membuat proof milik pengirim?

Tidak menurut desain ZIP 311. Pengungkapan yang valid harus membuktikan otoritas belanja untuk setidaknya satu input. Penerima dapat mengonfirmasi pembayaran menggunakan catatan dompetnya sendiri, tetapi itu klaim yang berbeda.

### Bisakah saya mencabut pengungkapan setelah membagikannya?

Tidak. Pengungkapan tidak memberi akses akun di masa depan seperti viewing key, tetapi data dan proof yang terungkap dapat disalin. Bagikan dengan kehati-hatian yang sama seperti catatan keuangan privat lainnya.

### Apakah verifikasi memindahkan atau mengunci ZEC?

Tidak. Membuat atau memverifikasi pengungkapan tidak membelanjakan, mengembalikan, membekukan, atau membatalkan dana.

### Apa yang harus saya gunakan hari ini jika dompet saya tidak memiliki fitur pengungkapan?

Mulailah dari catatan dompet penerima, ID transaksi dan status konfirmasinya, referensi faktur dalam memo terenkripsi, atau tanda terima lain yang disepakati bersama. Gunakan viewing key hanya bila cakupannya yang lebih luas benar-benar diperlukan dan dipahami.

## Sumber daya

- [ZIP 311: Zcash Payment Disclosures](https://zips.z.cash/zip-0311) - desain draft, persyaratan, proses verifikasi, dan pertimbangan privasi
- [ZIP 310: Security Properties of Sapling Viewing Keys](https://zips.z.cash/zip-0310) - apa yang diungkap viewing key dan jaminan yang diberikannya
- [ZIP 304: Sapling Address Signatures](https://zips.z.cash/zip-0304) - mekanisme address proof opsional yang dirujuk ZIP 311
- [Spesifikasi protokol Zcash](https://zips.z.cash/protocol/protocol.pdf) - enkripsi note Sapling, outgoing viewing key, dan otorisasi belanja
- [Dokumen pengungkapan pembayaran zcashd yang diarsipkan](https://github.com/zcash/zcash/blob/master/doc/payment-disclosure.md) - implementasi historis khusus Sprout, bukan panduan saat ini
- [Fitur zcashd yang sudah tidak digunakan](https://zcash.github.io/zcash/user/deprecation.html) - status perintah pengungkapan eksperimental lama

## Halaman terkait

- [Transaksi](/using-zcash/transactions) - pembayaran terlindungi, konfirmasi, dan pemecahan masalah transaksi
- [Viewing keys](/zcash-tech/viewing-keys) - akses read-only berkelanjutan dan opsi ekspor saat ini
- [Apa yang dapat dilihat block explorer](/zcash-tech/what-a-block-explorer-can-see) - field transaksi publik dan privat
- [Menyimpan catatan dengan ZEC terlindungi](/zcash-use-cases/keeping-records-with-shielded-zec) - akuntansi tanpa mempublikasikan riwayat dompet
