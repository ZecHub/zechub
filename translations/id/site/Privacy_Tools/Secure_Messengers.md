[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Aplikasi Pesan Aman

Aplikasi pesan aman menjaga agar isi percakapan hanya dapat dibaca oleh orang-orang yang terlibat di dalamnya. Halaman ini menjelaskan manfaat enkripsi end-to-end (E2EE), batas perlindungannya, serta empat cara berkirim pesan secara privat, termasuk mengirim pesan terenkripsi menggunakan Zcash sendiri.

## Fungsi enkripsi end-to-end

Dengan E2EE, pesan dienkripsi di perangkat pengirim dan hanya dapat didekripsi di perangkat penerima. Penyedia aplikasi dan siapa pun yang memantau jaringan dapat meneruskan pesan, tetapi tidak dapat membacanya.

- **Privasi.** Hanya penerima yang dituju yang dapat membaca isinya, bahkan perusahaan yang menjalankan layanan pun tidak bisa.
- **Keamanan.** Data yang disadap tetap tidak dapat dibaca selama dikirim maupun saat berada di server penyedia, kecuali jika seseorang memiliki kuncinya.
- **Kendali.** Kamu menentukan siapa yang menyimpan pesan, file, dan kuncimu.

> **Pahami batasannya.** E2EE melindungi isi pesan, bukan semua hal di sekitarnya. Penyedia mungkin tetap dapat melihat siapa berkomunikasi dengan siapa, kapan, dan dari mana, bergantung pada aplikasinya. E2EE juga tidak melindungi ponsel yang sudah disusupi atau pesan yang tersimpan dalam cadangan yang tidak terlindungi. Pilih aplikasi berdasarkan hal yang disembunyikannya, bukan hanya karena disebut "terenkripsi".

## Perbandingan opsi

| Opsi | Perlu akun | Kegunaan | Hal yang perlu diketahui |
| --- | --- | --- | --- |
| Zcash memo terenkripsi | Dompet Zcash | Catatan privat singkat yang dikirim bersama pembayaran terlindungi | 512 byte per transaksi, biaya kecil, pengiriman membutuhkan setidaknya satu blok |
| Signal | Nomor telepon untuk mendaftar | Obrolan dan panggilan privat sehari-hari | Gratis; nama pengguna memungkinkanmu menghindari berbagi nomor dengan kontak |
| Bison Relay | Tidak ada | Berkirim pesan tanpa akun, dengan metadata minimal | Setiap pesan yang dikirim dibayar melalui Decred Lightning Network |
| Session | Tidak ada (tanpa nomor telepon atau email) | Obrolan dengan metadata minimal dan perutean onion | Kendala pendanaan pada 2026; lihat catatan di bawah |

## Memo terenkripsi Zcash

Dompet desktop dan seluler Zcash dapat mengirim pesan terenkripsi bersama transaksi terlindungi. Memo dapat berukuran hingga 512 byte, dan biayanya kurang dari satu sen AS. Karena cara transaksi terlindungi terdeteksi dan frekuensi pembuatan blok, pesan dapat memerlukan waktu satu menit atau lebih untuk tiba.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Dapatkan dompet di [z.cash/wallets](https://z.cash/wallets).

## Signal

Signal adalah aplikasi pesan gratis yang mudah digunakan dan dilengkapi enkripsi end-to-end. Kamu tidak perlu pengalaman sebelumnya untuk menggunakannya, dan ini pilihan standar yang baik bagi kebanyakan orang yang menginginkan obrolan dan panggilan privat.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Unduh Signal](https://signal.org/download/)

## Bison Relay

Bison Relay diluncurkan pada 2022 dan tidak memerlukan akun. Setiap pesan yang dikirim dan diterima dibayar secara terpisah melalui Decred Lightning Network. Tujuannya adalah menghapus akun, meminimalkan metadata, dan mempersulit penerapan sensor.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Unduh Bison Relay](https://bisonrelay.org/download)

## Session

Session adalah aplikasi pesan terenkripsi end-to-end yang dirancang untuk meminimalkan metadata sensitif. Kamu membuat akun tanpa nomor telepon atau alamat email, dan pesan dikirim melalui jaringan dengan perutean onion, sehingga tidak ada server pusat yang melihat alamat IP-mu bersama pesanmu.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Status.** Pada April 2026, Session Technology Foundation menyatakan bahwa staf berbayarnya telah berhenti bekerja dan donasi hanya cukup untuk menanggung layanan penting hingga 8 Juli 2026, sehingga para sukarelawan harus memelihara aplikasi tersebut ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Pada Oktober 2026, organisasi itu menerbitkan spesifikasi Protocol v2, yang menambahkan forward secrecy dan enkripsi pascakuantum, tetapi v2 belum sepenuhnya dirilis ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Periksa status proyek terkini sebelum mengandalkannya.

[Dapatkan Session](https://getsession.org)
