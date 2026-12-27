<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Panduan Pengguna Keystone Zodl (sebelumnya Zashi)

> Simpan ZEC terlindungi di penyimpanan dingin: pasangkan hardware wallet Keystone dengan aplikasi Zodl (sebelumnya Zashi, berganti nama pada Februari 2026) dan tandatangani transaksi dengan kode QR.

## Ringkasan

* Keystone 3 Pro (atau Keystone 3) dengan firmware Cypherpunk berfungsi sebagai penanda tangan air-gapped untuk Zodl, sehingga ZEC terlindungi dapat tetap berada di penyimpanan dingin.
* Sejak peningkatan NU7 (5 November 2026), Keystone memerlukan firmware **3.2.2 atau yang lebih baru** untuk menandatangani transaksi Zcash. Jika kamu menyiapkannya sebelum tanggal tersebut, perbarui perangkat sebelum mengirim transaksi berikutnya.
* Sebelum mulai: daya baterai di atas 20%, kabel USB (atau kartu MicroSD FAT32) untuk pembaruan firmware, dan aplikasi Zodl di ponselmu.
* Verifikasi perangkat di situs web Keystone terlebih dahulu. Langkah ini memeriksa apakah perangkat telah dirusak selama pengiriman.
* Buat dompet di Keystone dan catat frasa pemulihan 24 kata secara offline. Frasa ini tidak pernah dimasukkan ke Zodl.
* Hubungkan: di Keystone, ketuk "..." > Connect Software Wallet > Zodl, lalu di Zodl ketuk Connect Hardware Wallet dan pindai kode QR.
* Zodl membuat setiap transaksi; kamu menyetujui dan menandatanganinya di layar Keystone dengan memindai kode QR secara bergantian.

## Penjelasan Inti

Hardware wallet menyimpan spending key-mu di perangkat terpisah yang tidak pernah terhubung ke internet. Keystone bersifat air-gapped: perangkat ini berkomunikasi dengan ponselmu hanya melalui kode QR, bukan Bluetooth atau USB.

Dalam pengaturan ini, Zodl berperan sebagai sisi "pemantau". Dompet ini menyinkronkan diri dengan jaringan Zcash, menampilkan saldo terlindungimu, dan menyiapkan transaksi. Keystone menyimpan frasa pemulihan dan menandatangani transaksi. Ponsel yang disusupi dapat melihat saldomu, tetapi tidak dapat memindahkan dana tanpa persetujuan di Keystone.

Memperbarui aplikasi ponsel saja tidak cukup setelah peningkatan jaringan: Keystone juga menandatangani transaksi untuk peningkatan tertentu. Setelah NU7 diaktifkan pada 5 November 2026, pengguna melaporkan bahwa Keystone mereka tidak lagi dapat menandatangani transaksi Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 November 2026, Web3 dan Cypherpunk) memperbaiki masalah ini dengan memindahkan kode Zcash perangkat ke pustaka rilis NU7. Firmware Cypherpunk juga mendukung verifikasi alamat terlindungi Zcash sejak versi 3.1.4 (Oktober 2026): perangkat memeriksa apakah sebuah alamat terpadu milik dompetnya sendiri.

Langkah-langkah di bawah ini mencakup persiapan perangkat, verifikasi perangkat, pembaruan firmware, pembuatan dompet, dan menghubungkannya ke Zodl.

## Ikhtisar

Twitter Panduan:  => [Zodl (sebelumnya Zashi) x Integrasi Hardware Wallet Keystone Twitter Panduan](https://x.com/zashi_app/status/1869793574880973144) 

Integrasi ini menandai perkembangan penting dalam kemudahan penggunaan Zcash dengan memungkinkan penyimpanan dingin ZEC terlindungi. Komunitas Zcash pernah menghadapi kemunduran dengan platform hardware wallet lain, tetapi Keystone muncul sebagai mitra kolaboratif yang bersedia mendorong batas dan berinovasi bersama Electric Coin Company. Tim Keystone menerima hibah ZCG untuk mendukung bagian pekerjaan mereka.

## Tutorial Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Tutorial Keystone X Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Persiapan
[Pesan & Terima Keystone 3 Pro atau Keystone 3](https://keyst.one) 

Level Baterai: Pastikan daya baterai perangkat keystone-mu di atas 20%.

Kabel USB atau Kartu SD:

- Kabel USB untuk pembaruan firmware (disertakan).
- Kartu Micro SD (di bawah 1 TB) untuk peningkatan (beli terpisah).

Akses ke situs web resmi Keystone untuk Verifikasi dan Pembaruan Firmware.

Penyiapan aplikasi Zodl di perangkat selulermu.

## [Panduan Langkah demi Langkah (Perangkat Keystone)](https://keyst.one/get-started) 


**Pilih Bahasa**

- **Verifikasi Perangkat (melalui QR):** Verifikasi Perangkat penting untuk mendeteksi kemungkinan gangguan selama pengiriman, mencegah serangan rantai pasokan, dan memastikan keamanan firmware yang terpasang.
  - Kunjungi halaman Verifikasi Perangkat di situs web Keystone.
  - Klik Scan QR Code di situs web resmi.
  - Gunakan kamera Keystone untuk memindai kode QR yang ditampilkan di situs web.
  - Kode verifikasi akan muncul di layar Keystone.
  - Masukkan kode ini di situs web untuk menyelesaikan proses verifikasi.

- **Pembaruan Firmware:**
  - Untuk Zcash, pasang versi 3.2.2 atau yang lebih baru. Firmware yang lebih lama tidak dapat menandatangani transaksi sejak NU7 (lihat di atas).
  - Perbarui melalui kartu MicroSD
    - Pastikan daya baterai wallet Keystone setidaknya 20%.
    - Masukkan kartu SD ke komputer dan format sebagai FAT32.
    - Unduh versi firmware Cypherpunk terbaru dari halaman Pembaruan Firmware [Keystone](https://keyst.one/firmware) dan simpan file keystone3.bin di direktori root kartu MicroSD.
    - Masukkan kartu SD berisi firmware ke wallet Keystone.
    - Buka opsi "Upgrade" di wallet Keystone, lalu ikuti petunjuk di layar untuk memulai proses pembaruan.
  - **Perbarui melalui Kabel USB**
    - Jika versi firmware-mu di bawah 1.0.4, kamu perlu melakukan pembaruan awal menggunakan kartu MicroSD sebelum melanjutkan pembaruan melalui USB.
    - Pastikan daya baterai wallet Keystone setidaknya 20%.
    - Ketuk via USB dan gunakan kabel USB untuk menghubungkan wallet Keystone ke komputer. Ketuk [Approve] untuk memberi wallet Keystone akses USB, karena jika tidak, perangkat mungkin hanya mengizinkan pengisian daya.
    - Buka browser web di komputer dan buka halaman Pembaruan Firmware [Keystone](https://keyst.one/firmware)
    - Di halaman pembaruan, klik tombol Install Update dan ikuti petunjuk yang diberikan untuk memasang firmware terbaru.
- **Buat Dompet:**
    - Kata Sandi Aman: Pilih PIN atau kata sandi yang kuat untuk melindungi dompetmu.
    - Beri Nama Dompet (Opsional): Jika mau, beri nama pada dompet agar mudah dikenali, atau lewati langkah ini.
    - Pilih Create New Wallet jika kamu menyiapkan dompet untuk pertama kalinya.
    - Perangkatmu akan membuat frasa pemulihan 24 kata.
    - Catat frasa pemulihan ini dan simpan dengan aman.
    - Konfirmasikan frasa pemulihan dengan memeriksa urutan kata yang benar seperti yang ditampilkan di layar.
- **Hubungkan Dompet Zodl + Keystone:**
    - Di perangkat Keystone: Ketuk … di halaman utama
    - Ketuk Connect Software Wallet dan pilih Zodl. Kode QR untuk menghubungkan ke Zodl akan muncul.
    - Di Aplikasi Zodl: Ketuk menu dropdown Zodl (kiri atas layar)
    - Ketuk Connect Hardware Wallet
    - Ketuk Ready to Scan
    - Pindai kode QR yang ditampilkan di Perangkat Keystone
    - Di Aplikasi Zodl: Konfirmasikan Akun Dompet Keystone dengan mengetuk akun yang ditampilkan
    - Ketuk Connect di bagian bawah layar


## Bantuan Tambahan

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Hubungkan Hardware Wallet Keystone ke Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Tandatangani Transaksi Keluar dengan Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
