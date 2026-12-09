[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Perangkat Keras 2FA

Keamanan data dan privasi merupakan hal penting bagi individu maupun bisnis. Serangan siber dan kebocoran data semakin sering terjadi, sehingga penting untuk mengambil langkah proaktif guna melindungi data sensitif dan menjaga privasimu. Salah satu langkah yang bisa dilakukan adalah menggunakan kunci keamanan perangkat keras, yang memberikan lapisan perlindungan tambahan untuk melindungi perangkat dan datamu.

## Apa itu kunci perangkat keras

Kunci keamanan perangkat keras adalah perangkat fisik yang digunakan untuk autentikasi dua faktor (2FA) guna melindungi akun dan perangkatmu. Kunci ini bekerja bersama nama pengguna dan kata sandimu untuk memastikan hanya pengguna yang berwenang yang dapat mengakses akun dan datamu.

Kunci ini tersedia dalam berbagai bentuk, seperti flash drive, kartu NFC, atau perangkat Bluetooth.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Cara kerjanya

Kamu harus mengaktifkan 2FA dengan kunci keamanan perangkat keras di situs web atau platform yang mendukung teknologi ini, misalnya di Binance dan exchange Coinbase.

Dengan kunci keamanan perangkat keras seperti YubiKey, kamu cukup mencolokkan kunci ke port USB atau Type-C di komputer desktop/laptop atau smartphone, lalu kunci tersebut akan menyelesaikan verifikasi untukmu.

## Alasan menggunakannya

Jika digunakan dengan U2F FIDO atau FIDO2/WebAuthn, kunci keamanan perangkat keras melakukan autentikasi dengan menandatangani tantangan baru, bukan menghasilkan kode untuk kamu ketik. Layanan menyimpan kunci publik, sedangkan kunci privat tetap berada di perangkat autentikator. Kredensial dibatasi untuk layanan tertentu, dan browser memeriksa identitas pihak yang mengandalkan autentikasi untuk mencegah phishing. Manfaat ini berlaku untuk autentikasi FIDO, bukan untuk setiap metode yang mungkin didukung kunci multi-protokol. Pastikan layanan, browser, perangkat, dan jenis koneksimu mendukung metode yang ingin kamu gunakan. Lihat pengantar [Yubico WebAuthn](https://developers.yubico.com/WebAuthn/) dan panduan developer [FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Sebelum membeli

### Kompatibilitas

Tidak, kunci keamanan perangkat keras tersedia dalam berbagai format dan mungkin tidak kompatibel dengan semua perangkat dan sistem operasi. Sebelum membeli kunci, pastikan kunci tersebut kompatibel dengan perangkat dan sistem operasimu.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Satu kunci untuk banyak akun

Ya, satu kunci keamanan perangkat keras dapat digunakan untuk melindungi beberapa akun di berbagai situs web dan layanan.

### Jika kuncimu hilang

Jika kunci keamanan perangkat kerasmu hilang, akunmu berisiko terkunci. Sebaiknya kamu memiliki kunci cadangan atau metode autentikasi alternatif untuk menghindari hal ini.

## Perbandingan tiga kunci

Berikut beberapa contoh perangkat keras 2FA yang tersedia di pasaran.

| Kunci | Koneksi | Standar | Hal yang perlu diketahui |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C dengan adaptor) atau NFC | U2F FIDO dan banyak layanan | Ringkas, tahan lama, dan kedap air |
| Thetis Fido U2F | USB, desain lipat | Hanya U2F FIDO | Pilihan paling ekonomis; tanpa Bluetooth, UAF, atau OTP |
| CryptoTrust OnlyKey | USB dengan keypad bawaan | U2F FIDO2, OTP Yubico, TOTP | Menyimpan 24 akun OTP, kata sandi, dan nama pengguna; antarmukanya kurang praktis |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Diproduksi oleh Yubico, salah satu developer standar autentikasi terbuka U2F FIDO yang digunakan banyak kunci keamanan, YubiKey 5 NFC dapat diandalkan untuk melindungi perangkatmu. Sesuai namanya, kunci ini berfungsi melalui USB A (atau USB C dengan adaptor) atau NFC.

Kunci ini langsung kompatibel dengan banyak layanan, termasuk Google Chrome, Facebook, Dropbox, LastPass, 1Password, dan lainnya. YubiKey 5 berukuran ringkas, tahan lama, dan ringan—bahkan kedap air.

Kamu dapat mengonfigurasi YubiKey sebagai faktor U2F kedua dengan mudah. Ikuti petunjuk layanan, lalu masukkan kunci ke slot USB saat diminta. Mengetuk atau menekan lingkaran emas pada kunci akan mendaftarkannya. Jadi, saat masuk berikutnya, kamu hanya perlu memasukkan kata sandi, mencolokkan kunci, lalu mengetuknya.

### Kunci Keamanan Thetis Fido U2F

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Jika kamu mencari kunci keamanan dengan harga yang sepadan dengan kualitasnya, model dari Thetis ini patut dipertimbangkan. Kunci ini tidak memiliki Bluetooth bawaan (fitur ini tersedia pada model yang lebih mahal) dan hanya mendukung standar U2F FIDO, sehingga tidak kompatibel dengan UAF atau OTP. Namun, kunci ini dapat memberikan akses aman ke situs web jika kamu menggunakan Chrome atau Opera sebagai browser di Windows, macOS, atau Linux.

Kunci keamanan dengan harga terjangkau ini memiliki desain lipat yang ringkas dan casing aluminium berputar, sehingga konektornya tidak terpapar risiko kerusakan saat dibawa. Kunci ini tersedia dalam tiga warna menarik: hitam, emas, dan perak.

Casing plastiknya terasa kokoh dan cukup tahan lama, tetapi sebaiknya jangan menyimpannya bersama benda berat di dalam tas. Lubang pada kunci ini tidak cukup besar, sehingga pilihan untuk memasang gantungan kunci atau tali menjadi terbatas.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Sesuai namanya, OnlyKey memiliki beberapa fitur praktis yang tidak dimiliki pesaingnya. Berkat keypad bawaan yang dapat menghindari keylogger yang menyusup ke komputer, kunci ini dapat menjaga keamanan akun online jika komputer atau situs web diretas. Kunci ini mendukung berbagai metode 2FA, termasuk U2F FIDO 2, OTP Yubico, dan TOTP.

Meski bukan pengelola kata sandi terbaik untuk penggunaan umum, OnlyKey dapat menyimpan 24 akun OTP, 24 kata sandi, dan 24 nama pengguna/URL dalam satu kunci. Fitur ini sangat berguna jika kamu tidak ingin menghafal banyak kata sandi dan ingin kunci ini mengelolanya untukmu.

Kunci ini menawarkan fitur seperti pencadangan terenkripsi, penghancuran otomatis (yang menghapus perangkat setelah sejumlah upaya yang salah), serta kemampuan memperbarui firmware untuk mengakses fitur baru. Kekurangannya, antarmuka penggunanya jauh dari ideal.

## Tambahkan kunci ke akun Google

Setelah mengetahui apa itu kunci perangkat keras 2FA dan cara kerjanya, berikut cara menghubungkan kunci ke akun Google.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Google Account - Manage Account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Google Security Settings](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![2-Step Verification Screen](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Show More Options](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>
