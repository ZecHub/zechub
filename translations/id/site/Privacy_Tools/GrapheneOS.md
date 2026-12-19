<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS adalah sistem operasi seluler sumber terbuka nirlaba yang berfokus pada privasi dan keamanan. Sistem ini menjalankan aplikasi Android sehari-hari, tetapi memperkuat bagian-bagian yang menjadi sasaran penyerang: sandbox aplikasi, mitigasi eksploitasi, dan model izin, tanpa membuat ponsel lebih sulit digunakan. Bagi pengguna Zcash, sistem ini merupakan dasar yang kuat untuk self-custody seluler: pasangkan dengan dompet terlindungi yang terus dipelihara dan terapkan kebiasaan operasional yang baik.

> **Perangkat yang didukung.** GrapheneOS hanya dapat diinstal pada ponsel Pixel Google yang didukung. Motorola mengumumkan kemitraan dengan GrapheneOS Foundation di MWC 2026 ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), tetapi belum ada ponsel yang diumumkan. Sebelum membeli perangkat, periksa [halaman instalasi resmi](https://grapheneos.org/install/web) untuk melihat daftar terbaru.

## Fitur yang kamu dapatkan

- **Sandbox aplikasi yang diperkuat.** Aplikasi diisolasi satu sama lain dengan lebih ketat dibandingkan pada Android bawaan, sehingga membatasi akses aplikasi yang disusupi.
- **Mitigasi eksploitasi.** Penguatan keamanan memori dan perlindungan berbasis kompilator mengurangi jenis kerentanan yang umum.
- **Verified boot.** Kunci yang didukung perangkat keras memungkinkan ponsel memeriksa bahwa sistem operasi belum dimanipulasi.
- **Izin terperinci.** Kamu mengontrol akses yang dimiliki setiap aplikasi, termasuk izin Jaringan dan Sensor untuk setiap aplikasi, dan dashboard privasi menunjukkan aplikasi mana yang telah menggunakannya.
- **Perlindungan port USB.** Port USB dibatasi saat ponsel terkunci, sehingga menghalangi jalur yang umum digunakan dalam serangan forensik dan serangan melalui kabel.
- **Enkripsi secara default.** Penyimpanan perangkat dienkripsi sejak awal.
- **Pembaruan keamanan cepat.** Patch dirilis secara berkala agar perlindunganmu selalu mendekati versi terbaru.
- **Browser yang diperkuat dan sedikit aplikasi bawaan.** Browser bawaan, Vanadium, dirancang untuk keamanan dan mencegah pelacakan, sementara sistem ini dilengkapi perangkat lunak seminimal mungkin untuk memperkecil permukaan serangan.

## Instal GrapheneOS

Gunakan panduan instalasi resmi saja. Ada dua metode yang didukung:

| Metode | Paling cocok untuk | Panduan |
| --- | --- | --- |
| WebUSB installer | Kebanyakan orang; dijalankan di browser yang didukung | [Panduan instalasi web](https://grapheneos.org/install/web) |
| Baris perintah | Pengguna teknis yang menginginkan kendali penuh | [Panduan instalasi CLI](https://grapheneos.org/install/cli) |

Kedua metode memerlukan Pixel yang didukung, kabel USB (A atau C), dan ruang penyimpanan kosong yang cukup di komputer. Daftar sistem operasi dan browser yang didukung berubah pada setiap rilis, jadi baca persyaratan di halaman resmi ([web](https://grapheneos.org/install/web#prerequisites), [CLI](https://grapheneos.org/install/cli#prerequisites)), jangan hanya mengandalkan salinan informasi di sini. Metode baris perintah tidak disarankan kecuali kamu sudah terbiasa menggunakannya.

## Kebiasaan baik

**Perangkat**

- Selalu perbarui sistem operasi, dan gunakan PIN atau kata sandi yang kuat dan unik.
- Gunakan layar kunci yang aman, jangan biarkan ponsel terbuka.
- Buat cadangan secara berkala untuk berjaga-jaga jika ponsel hilang atau rusak.
- Jangan melakukan root pada ponsel atau membuka kunci bootloader melebihi yang diperlukan oleh installer; tindakan itu akan melemahkan perlindungan di atas.

**Aplikasi dan akun**

- Berikan hanya izin yang diperlukan kepada setiap aplikasi, dan tinjau izin tersebut sesekali.
- Instal aplikasi dari sumber yang dapat kamu verifikasi, dan hapus aplikasi yang tidak lagi kamu gunakan atau percayai.
- Aktifkan autentikasi dua faktor pada akun online-mu; [kunci keamanan perangkat keras](/privacy-tools/2fa-hardware-devices) adalah pilihan yang paling kuat.
- Tinjau pengaturan default dan sesuaikan dengan preferensi privasimu.

**Jaringan dan lokasi**

- Berhati-hatilah saat menggunakan Wi-Fi publik, dan gunakan VPN jika diperlukan.
- Batasi akses lokasi untuk setiap aplikasi.
- Anggap tautan dan lampiran yang tidak diminta sebagai kemungkinan phishing.

**Komunitas**

- Tim dan forum GrapheneOS adalah tempat terbaik untuk mendapatkan pembaruan dan saran keamanan: [hubungi tim](https://grapheneos.org/contact).

## Halaman terkait

- [Aplikasi pesan aman](/privacy-tools/secure-messengers): komunikasi privat di perangkat yang diperkuat
- [Enkripsi PGP](/privacy-tools/pgp-encryption): email terenkripsi dan pertukaran berkas
- [VPN dan DVPN](/privacy-tools/vpn-and-dvpn): privasi pada lapisan jaringan di perangkat seluler
- [Browser web](/privacy-tools/web-browsers): memilih dan memperkuat browser seluler
