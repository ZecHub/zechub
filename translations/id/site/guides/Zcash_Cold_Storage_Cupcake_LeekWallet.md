# Penyimpanan dingin Zcash dengan Cupcake dan LeekWallet

## Ringkasan

- Gunakan ponsel offline khusus dengan Cupcake dan perangkat kedua dengan Cake Wallet untuk pengaturan yang hanya menggunakan QR.
- Jadikan LeekWallet Zcash proyek testnet. Aplikasi pendamping Android terhubung melalui USB atau Bluetooth dan menyediakan penandatanganan QR eksperimental.
- Cadangkan kata pemulihan secara offline dan berlatih memulihkan dompet sebelum mengandalkan salah satu pengaturan ini.

Penyimpanan dingin menyimpan kunci yang dapat digunakan untuk membelanjakan ZEC kamu di perangkat terpisah. Dompet online memeriksa saldo dan menyiapkan transaksi. Kamu meninjau dan menyetujui setiap pengeluaran di perangkat penanda tangan sebelum dompet online dapat menyiarkannya.

| Perangkat penanda tangan | Aplikasi pendamping online | Pengaturan yang digunakan |
| --- | --- | --- |
| Cupcake di ponsel Android khusus atau iPhone | Cake Wallet di Android, iPhone, atau iPad | Pengaturan yang hanya menggunakan QR dengan ponsel cadangan. Memerlukan Cupcake 1.2.0 dan Cake Wallet 6.5.4 atau yang lebih baru. [Versi yang didukung](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash di papan CAM ESP32-S3 | Fork Android LeekWallet Zcash milik proyek | Build eksperimental untuk belajar dan testnet. Dokumentasi pengaturannya memasangkan perangkat melalui USB atau Bluetooth sebelum mencoba penandatanganan QR. |

Aplikasi pendamping mendapatkan viewing key agar dapat menemukan transaksi dan membuat alamat penerima. Siapa pun yang mendapatkan kunci tersebut dapat mengetahui aktivitas dompet kamu. Bagikan alamat penerima kepada pembayar. Jaga kerahasiaan QR pemasangan dan viewing key. [Zcash unified viewing key](https://zips.z.cash/zip-0316)

## Menyiapkan Cupcake

### Membuat dompet di ponsel offline

1. Instal Cupcake dari situs resmi di ponsel khusus dengan kamera yang berfungsi dan sistem operasi yang didukung. Instal Cake Wallet di perangkat lain. Setelah Cupcake terinstal, keluarkan SIM penanda tangan jika ada, aktifkan mode pesawat, lalu pastikan Wi-Fi dan Bluetooth nonaktif. Mulai saat ini, ponsel harus tetap offline. [Cupcake unduhan](https://cupcakewallet.com/) · [Cake Wallet rilis](https://github.com/cake-tech/cake_wallet/releases)
2. Di Cupcake, pilih **Zcash (ZEC)** lalu pilih **Buat dompet baru**. Tetapkan PIN atau kata sandi, lalu catat 12 kata pemulihan yang ditampilkan sesuai urutannya. Selesaikan pemeriksaan pencadangan aplikasi. Simpan kata-kata tersebut secara offline di tempat yang aman. Foto, catatan cloud, atau salinan obrolan menempatkan kunci pembelanjaan kamu di sistem online. [Cupcake pengaturan](https://docs.cakewallet.com/cupcake/getting-started)
3. Biarkan pengaturan frasa sandi seed nonaktif, kecuali kamu punya rencana untuk mencadangkan dan memulihkannya. Jika diaktifkan, pemulihan memerlukan frasa sandi yang persis sama, termasuk kapitalisasi, selain kata-kata pemulihan. PIN perangkat membuka aplikasi. Catat perkiraan tanggal pembuatan bersama informasi pemulihan agar kamu dapat menetapkan tanggal pemindaian yang sesuai nanti. [Cupcake opsi Zcash](https://docs.cakewallet.com/cupcake/zcash)

### Menghubungkan Cake Wallet dan menerima ZEC

1. Di menu Cupcake, buka **Hubungkan ke Cake Wallet**. Di perangkat online, buka **Dompet → Pulihkan Dompet → Aplikasi Cupcake** lalu pindai QR pemasangan langsung dari ponsel offline. Ini mengimpor viewing key. Masukkan kata pemulihan hanya di perangkat penanda tangan offline. [Cupcake langkah pemasangan](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Tetapkan tanggal pemulihan beberapa hari sebelum tanggal pembuatan dompet. Jika kamu memulihkan dompet yang sudah ada di Cupcake, gunakan tanggal sebelum transaksi pertamanya. Tanggal yang terlalu baru dapat melewatkan dana lama. Membiarkan tinggi blok di angka nol akan memakan waktu jauh lebih lama. Tunggu hingga Cake Wallet selesai disinkronkan. [Cupcake tanggal pemindaian](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Buka **Terima** di akun Cupcake yang telah dipasangkan pada Cake Wallet. Gunakan **Terlindungi** untuk pengirim yang mendukung Ironwood. Gunakan **Terpadu** jika pengirim memerlukan opsi terlindungi yang kompatibel, dan pastikan dompet mereka dapat mengirim ke sana. **Publik** adalah alamat transparan. Sebelum mengirim, cocokkan seluruh alamat tujuan di aplikasi pengirim dengan alamat dari akun yang telah dipasangkan. Mulailah dengan setoran kecil yang sanggup kamu keluarkan untuk pengujian, lalu tunggu konfirmasi. [Cupcake jenis alamat](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Mengirim jumlah uji coba

1. Setelah Cake Wallet selesai disinkronkan, siapkan pengiriman kecil ke alamat yang kamu kendalikan. Periksa alamat, jumlah, dan biaya jaringan. Konfirmasi pengiriman di Cake Wallet membuka QR animasi untuk dipindai oleh Cupcake.
2. Gunakan pemindai Cupcake untuk membaca seluruh animasi. Di layar konfirmasi Cupcake, cocokkan tujuan dengan alamat yang memang ingin kamu bayar. Tinjau jumlah dan biaya sebelum menandatangani. Batalkan jika ada yang berbeda.
3. Di Cake Wallet, gunakan **Pindai Kode QR** untuk membaca animasi bertanda tangan dari Cupcake. Cake Wallet menyiarkannya setelah pemindaian selesai. Periksa konfirmasi di Cake Wallet dan pastikan dana masuk ke dompet penerima. [Cupcake panduan pengiriman](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Jika kamu menerima dana di alamat publik, Cake Wallet akan menampilkan dana tersebut secara terpisah. Buka pemberitahuan dana tanpa perlindungan dan mulai proses perlindungan. Tinjau transfer ke diri sendiri dan biayanya di Cupcake, tanda tangani, lalu pindai responsnya ke Cake Wallet. Tunggu konfirmasi sebelum membelanjakan saldo terlindungi. [Cupcake panduan perlindungan](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Membuat LeekWallet untuk testnet

LeekWallet adalah perangkat penanda tangan DIY yang belum diaudit secara independen. Firmware `v0.1.0` tidak mengaktifkan enkripsi flash dan secure boot. Akses fisik ke papan dapat mengekspos flash-nya, sementara PIN hanya memberi perlindungan terbatas dalam situasi tersebut. Gunakan seed uji coba baru dan jangan simpan tabungan di build ini. Build aplikasi pendamping bulan Oktober dibuat sebelum peningkatan jaringan NU7. Sebelum mencoba pengujian on-chain, periksa catatan kompatibilitas untuk aplikasi pendamping versi terbaru. Jika hanya memiliki aplikasi pendamping bulan Oktober, mulailah dengan simulator. [Status proyek](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 catatan kompatibilitas](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Merakit, memverifikasi, dan menginisialisasi perangkat penanda tangan

1. Untuk build OLED yang asli, gunakan papan CAM ESP32-S3-N16R8 dengan kamera OV5640 dan 1.5 SH1107 berukuran inci, beresolusi 128 × 128, dengan I²C OLED, rotary encoder EC11, dan tombol Batal. Ikuti tabel pin untuk papan yang tepat dan beri daya ke modulnya pada tegangan 3.3 V. Cabut papan sebelum mengubah sambungan kabel. [OLED kabel build](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Verifikasi firmware untuk papan dan layar tersebut. Periksa tanda tangan pada daftar checksum rilis, lalu cocokkan unduhan kamu dengan hash bertanda tangan. Hubungkan papan kosong melalui USB dan ikuti petunjuk flasher proyek. Image provisioning akan menghapus dompet yang tersimpan. Untuk papan yang sudah digunakan, pastikan cadangan pemulihan tersedia dan ikuti petunjuk pembaruan untuk papan yang tepat. [Panduan verifikasi rilis](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Image provisioning dan pembaruan](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Lepaskan sambungan papan dari komputer setelah flashing. Saat menggunakan QR, nyalakan papan dengan sumber daya mandiri. Pilih **Dompet Baru** di papan, buat seed baru, lalu catat secara offline. Tetapkan PIN jika kamu menggunakan opsi dompet tersimpan. Selama latihan ini, pastikan papan dan aplikasi pendamping tetap menggunakan testnet. [Ikhtisar firmware](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Memasangkan aplikasi pendamping testnet dan meninjau pengiriman

1. Gunakan aplikasi Android **LeekWallet Zcash (testnet)** 64 bit dari fork ZODL milik proyek. Prarilis `3.17.0-leek.2` memperbaiki masalah pemasangan di `leek.1`. Verifikasi aplikasi dengan informasi rilis bertanda tangan milik aplikasi pendamping. [Android rilis](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Panduan verifikasi aplikasi](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Tambahkan **LeekWallet** sebagai dompet hardware di aplikasi pendamping. Pilih kabel USB On-The-Go atau Bluetooth untuk pengaturan, pastikan keenam digit cocok di kedua layar, lalu setujui di papan. Aplikasi pendamping mengimpor akun hanya-pantau beserta tinggi blok awal pemindaiannya. [Android petunjuk pemasangan](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Di layar Terima dompet yang terhubung, gunakan **Verifikasi di perangkat** saat terhubung, lalu cocokkan alamat yang ditampilkan di papan dengan alamat di ponsel. Untuk pengujian dengan build yang kompatibel dengan jaringan, gunakan koin testnet (TAZ). Tunggu hingga aplikasi pendamping selesai disinkronkan. [LeekWallet verifikasi penerimaan](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Untuk penandatanganan QR eksperimental, putuskan sambungan data USB dan pastikan Bluetooth nonaktif. Dari akun LeekWallet yang telah dipasangkan, siapkan pengiriman uji coba dan pilih QR di layar penandatanganan. Pegang ponsel dengan stabil agar kamera papan dapat membaca transaksi tanpa tanda tangan yang dianimasikan. Tinjau setiap keluaran di papan sebelum menyetujuinya. Pindai QR balasan dari papan ke ponsel. Aplikasi pendamping menerapkan tanda tangan, membuktikan transaksi, lalu menyiarkannya. Periksa dompet testnet penerima sebelum mencoba pengiriman lain. [LeekWallet alur penandatanganan](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android dukungan QR](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Jika rilis yang tersedia tidak dapat mengirim di testnet, pelajari alurnya menggunakan papan simulasi proyek dengan kunci uji publiknya. Jangan masukkan kata pemulihan asli ke simulator, aplikasi pendamping, atau browser. [LeekWallet simulator](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Periksa pemulihan sebelum mengandalkan penyimpanan dingin

Catat perangkat penanda tangan dan jaringan yang kamu gunakan, tanggal pembuatan dompet atau tinggi bloknya, serta akun yang digunakan jika perangkat penanda tangan memiliki beberapa akun. Di perangkat penanda tangan offline cadangan, berlatihlah memulihkan dompet dari kata-kata pemulihan dan frasa sandi opsional. Pastikan hasilnya adalah akun yang sama sebelum menyimpan dana tambahan di dompet tersebut. Jika hanya perangkat online yang hilang, buat ulang aplikasi pendamping dengan memasangkannya kembali ke perangkat penanda tangan dan memindai ulang dari tanggal awal dompet. Jangan hapus satu-satunya perangkat penanda tangan yang berfungsi untuk menguji pemulihan.

*Prosedur dalam panduan ini didasarkan pada catatan rilis, dokumentasi proyek, dan peninjauan kode sumber.*

## Halaman terkait

- [Zcash dompet](/using-zcash/wallets)
- [Penandatanganan dingin terlindungi](/zcash-tech/shielded-cold-signing)
