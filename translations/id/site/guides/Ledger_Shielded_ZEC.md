<a href="https://github.com/zechub/zechub/edit/main/site/guides/Ledger_Shielded_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Panduan Pengguna ZEC Terlindungi di Ledger

> Simpan, terima, dan kirim ZEC privat (terlindungi) dengan dompet hardware Ledger kamu di Ledger Wallet Desktop.

## Ringkasan

* Sejak 23 September 2026, Ledger Wallet Desktop mendukung ZEC terlindungi. Satu akun Zcash memiliki saldo transparan dan saldo privat di pool Ironwood.
* Untuk desktop saja saat ini. Dukungan mobile diumumkan sebagai "segera hadir".
* Kamu memerlukan Nano S Plus, Nano X, Stax atau Flex (bukan Nano S versi asli), Ledger Wallet Desktop terbaru (minimal 4.25.0) dan aplikasi Zcash 3.12.0+. Versi yang lebih lama tidak dapat menandatangani transaksi Zcash sejak NU7 (6 November 2026), dan versi aplikasi sebelum 3.12.0 tidak menerima ID cabang NU8 (NU8 aktif pada blok 3.685.000, 17 Desember 2026).
* Klik **Aktifkan terlindungi** sekali: Ledger kamu mengekspor viewing key agar aplikasi desktop dapat menemukan dana privat kamu. Spending key tidak pernah meninggalkan perangkat.
* Terima ke alamat privat (u1...) saat kamu bisa. Memindahkan ZEC dari saldo transparan ke saldo privat berfungsi, tetapi menghubungkan keduanya.
* Setiap pengiriman ditinjau dan ditandatangani di layar Ledger. Periksa alamat di sana, karakter demi karakter.

## Penjelasan Inti

Zcash memiliki dua jenis saldo. ZEC transparan (alamat t1) berfungsi seperti Bitcoin: jumlah dan alamat bersifat publik. ZEC terlindungi berada di pool terlindungi, tempat pengirim, penerima, dan jumlahnya dienkripsi on-chain.

Ledger menyimpan spending key kamu pada perangkat hardware. Untuk menampilkan saldo privat, Ledger Wallet Desktop memerlukan Unified Full Viewing Key (UFVK). Perangkat tersebut mengekspornya sekali, dan aplikasi desktop menggunakannya untuk memindai blockchain guna mencari catatan terlindungi kamu. Viewing key dapat melihat riwayat terlindungi kamu tetapi tidak dapat digunakan untuk membelanjakan, jadi perlakukan sebagai informasi privat.

Langkah-langkah di bawah mencakup pemasangan aplikasi Zcash, penambahan akun, pengaktifan saldo privat, penerimaan, melindungi ZEC transparan, dan pengiriman dari saldo privat.

## Gambaran umum

Pada 23 September 2026, Ledger menambahkan dukungan terlindungi native untuk ZEC ke Wallet Desktop Ledger. Satu akun Zcash kini menyimpan saldo transparan dan saldo privat di pool Ironwood milik Zcash. Private key kamu tetap berada di Ledger kamu, dan setiap transaksi ditinjau serta ditandatangani di perangkat.

**Hanya desktop.** Pengumuman Ledger menyatakan bahwa ZEC terlindungi "hanya tersedia di Wallet Desktop Ledger. Dukungan seluler belum tersedia saat ini, tetapi akan segera hadir." Aplikasi desktop menampilkan pemberitahuan yang sama. Diperiksa pada 15 Oktober 2026.

## Persiapan

- Perangkat Ledger yang menjalankan aplikasi Zcash: Nano S Plus, Nano X, Stax, atau Flex. Aplikasi Zcash saat ini tidak dibuat untuk Nano S versi asli.
- Ledger Wallet Desktop terbaru, minimal versi 4.25.0, diunduh hanya dari [ledger.com](https://www.ledger.com). ZEC terlindungi hadir di versi 4.21, tetapi versi 4.25.0 adalah rilis pertama yang menandatangani transaksi dengan branch ID konsensus milik NU7 ([ledger-live#23671](https://github.com/LedgerHQ/ledger-live/pull/23671)). NU7 diaktifkan pada blok 3.543.405 tanggal 6 November 2026. Versi 4.33.0 adalah rilis pertama yang signernya Zcash ([device-signer-kit-zcash 0.12.0](https://github.com/LedgerHQ/device-sdk-ts/blob/main/packages/signer/signer-zcash/CHANGELOG.md)) mendukung branch ID NU8. Ledger belum menetapkan versi minimum Desktop untuk NU8, jadi perbarui ke rilis terbaru. Tangkapan layar dalam panduan ini diambil dengan versi 4.24.0.
- Aplikasi Zcash versi 3.12.0 atau yang lebih baru di Ledger kamu. Versi 3.10.0 adalah versi pertama yang menerima branch ID konsensus milik NU7, dan versi 3.12.0 adalah versi pertama yang menerima branch ID milik NU8 ([app changelog](https://github.com/LedgerHQ/app-zcash/blob/main/CHANGELOG.md)). Panduan ini ditulis dengan versi 3.9.4.
- Sejumlah kecil ZEC untuk pengujian. Setiap langkah di bawah dilakukan di mainnet dengan 0.001 ZEC. Setiap transaksi dikenai biaya jaringan kecil (0.00015 ZEC dalam pengujian kami).
- Frasa pemulihan 24 kata kamu tetap tersimpan di kertas. Jangan pernah mengetiknya ke komputer atau membagikannya.

## Panduan Langkah demi Langkah (Wallet Desktop Ledger)

**1. Instal atau perbarui aplikasi Zcash**
- Buka Wallet Ledger, hubungkan dan buka kunci Ledger kamu, lalu buka **Ledger Saya**. Izinkan koneksi pada perangkat.
- Cari **Zcash** di katalog aplikasi, lalu klik **Instal**, atau **Perbarui** jika sudah terinstal.
- Buka aplikasi Zcash di Ledger kamu. Layar menampilkan "Aplikasi Zcash siap". Gulir ke kanan ke **Info aplikasi** untuk memeriksa versinya.

**2. Tambahkan akun Zcash**
- Di Wallet Ledger, pilih **Tambahkan akun**. Di **Pilih aset**, cari Zcash dan pilih **Zcash (ZEC)**, bukan token wrapped seperti Token Zcash-Peg Binance.
- Dengan aplikasi Zcash terbuka di Ledger kamu, Wallet Ledger menemukan akun kamu. Centang di bawah **Pilih akun yang ingin kamu tambahkan** dan klik **Konfirmasi**.
- Halaman akun menampilkan **Saldo tersedia**, **Saldo transparan**, dan **Saldo privat**, serta tombol **Aktifkan terlindungi**.

![Akun Zcash di Ledger Wallet Desktop yang menampilkan pemberitahuan khusus desktop, saldo transparan dan terlindungi, serta tombol “Enable shielded”](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-01-account-desktop-only.png)

**3. Aktifkan saldo privat**
- Klik **Aktifkan terlindungi**. Jendela **Aktifkan saldo privat Zcash** memiliki empat langkah: Birthday, UFVK, Perangkat, dan Konfirmasi.
- **Birthday:** Untuk akun baru, pertahankan tinggi birthday pada tanggal hari ini. Centang "Akun ini menerima ZEC terlindungi di masa lalu" hanya jika kamu tahu bahwa akun tersebut memang menerimanya, karena pemindaian dari blok 0 dapat memakan waktu lama.
- **UFVK dan Perangkat:** Wallet Ledger meminta Ledger kamu untuk mengekspor Unified Full Viewing Key (UFVK). Baca layar pada perangkat dan setujui. Jika kamu melihat "Koneksi perangkat terputus", pastikan aplikasi Zcash terbuka, segera setujui, lalu klik **Coba lagi**.
- Saat kamu melihat **UFVK berhasil diimpor**, klik **Mulai sinkronisasi**. Ketika sinkronisasi selesai, tombol berubah menjadi **Perbarui saldo** dengan waktu "Sinkronisasi terakhir".
- Viewing key tetap berada di komputer kamu. Viewing key dapat menemukan dana terlindungi kamu tetapi tidak dapat membelanjakannya.

![Enable Zcash private balance window showing UFVK successfully imported and the Start sync button](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-02-ufvk-imported.png)

**4. Terima ZEC dan verifikasi kedua alamat di Ledger kamu**
- Klik **Terima** dan pilih akun Zcash kamu. Wallet Ledger menampilkan **Alamat untuk Zcash 1** (transparan, diawali t1) dan **Alamat privat untuk Zcash 1** (diawali u1). Alamat sebelumnya tetap valid.
- Ledger kamu menampilkan "Verifikasi alamat Zcash", **Alamat privat** di dua halaman, lalu **Alamat publik**. Bandingkan setiap karakter dengan layar sebelum kamu membagikan salah satu alamat, lalu konfirmasikan pada perangkat.
- Utamakan alamat privat; gunakan alamat transparan hanya ketika pengirim tidak mendukung pilihan lain.

![Ledger Wallet Receive window showing the transparent address and the private address for Zcash 1](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-03-receive-addresses.png)

![Ledger device screens: Verify Zcash addresses, Private address in two pages, then Public Address](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-04-device-verify-addresses.png)

**5. Pindahkan ZEC transparan ke saldo privat kamu**
- Klik **Kirim**. Di bawah **Transfer sendiri**, pilih **Kirim ke saldo privat**.
- Masukkan jumlah atau gunakan 25%, 50%, 75%, atau **Maks**. Periksa biaya jaringan, lalu klik **Tinjau**.
- Di Ledger kamu, telusuri langkah-langkah berikut: "Tinjau transaksi untuk mengirim ZEC", "Transfer dari alamat publik ke alamat privat", jumlahnya, alamat keluaran di dua halaman, biaya, dan tinggi kedaluwarsa. Periksa bahwa alamat keluaran sesuai dengan alamat privat kamu dari langkah 4, lalu tekan kedua tombol pada **Tandatangani transaksi**.
- Wallet Ledger menampilkan **Transaksi terkirim**. Dalam detail transaksi, jenisnya berbunyi **Privat (Ironwood)**.
- Wallet Ledger mencatat bahwa transfer sendiri menghubungkan dana terlindungi kamu dengan alamat publik kamu. Menerima langsung ke alamat privat kamu membuatnya tidak terhubung.

![Send ZEC window in Ledger Wallet with the Self transfer option Send to private balance](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-05-send-to-private-balance.png)

![Ledger device review screens for moving ZEC from the transparent balance to the private address, ending with Sign transaction and Transaction signed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-06-device-review-shielding.png)

- Setelah transaksi dikonfirmasi, saldo transparan berkurang dan saldo privat bertambah. Dana terlindungi baru ditampilkan sebagai "maturing" hingga memiliki cukup konfirmasi untuk dibelanjakan.

![Akun Zcash setelah perlindungan: saldo transparan berkurang, saldo terlindungi bertambah dan ditampilkan sebagai dalam pematangan](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-07-balances-after-shielding.png)

**6. Kirim ZEC dari saldo privat kamu**
- Setelah saldo privat dapat dibelanjakan, klik **Kirim** dan atur **Transfer dari** ke **Saldo privat**.
- Tempel alamat penerima dan masukkan jumlahnya. Kamu dapat menambahkan **Memo (opsional)** terenkripsi hingga 512 byte, yang hanya dapat dibaca oleh penerima.
- Tinjau penerima, jumlah, dan biaya di Ledger kamu, lalu tekan kedua tombol pada **Tandatangani transaksi**.

![Sent transaction from the private balance in Ledger Wallet transaction details](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-08-private-send.png)

## Hal yang Perlu Diketahui

- ZEC terlindungi di Ledger saat ini hanya tersedia untuk desktop (diperiksa pada 15 Oktober 2026).
- Saldo privat Wallet Ledger menggunakan pool Ironwood.
- Ledger menyatakan bahwa kamu dapat membagikan akses baca-saja ke riwayat transaksi kamu dengan penasihat pajak. Siapa pun yang memiliki viewing key kamu dapat melihat riwayat terlindungi kamu, jadi bagikan hanya dengan sengaja.
- Layar perangkat dalam panduan ini diambil menggunakan emulator Speculos milik Ledger (Nano S Plus) yang menjalankan aplikasi Zcash versi 3.9.4, terhubung ke Wallet Desktop Ledger versi 4.24.0 di mainnet Zcash. Ledger fisik menjalankan aplikasi yang sama dan menampilkan layar yang sama. Kedua versi tersebut lebih lama daripada NU7, jadi instal versi yang tercantum di bagian Persiapan.

## Bantuan Tambahan

- [Baru di Wallet Ledger: Dukungan Zcash Terlindungi Native](https://www.ledger.com/blog-native-shielded-zcash-support) (pengumuman Ledger)
- [Pusat Bantuan Ledger](https://support.ledger.com)
- [Halaman Dompet ZecHub](/using-zcash/wallets)
- [Pool Terlindungi](/using-zcash/shielded-pools) dan [Viewing Key](/zcash-tech/viewing-keys) di ZecHub
- Pilihan dompet hardware lainnya: [Keystone Panduan Pengguna Zashi](/guides/keystone-zashi)
