[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Aplikasi Pesan Aman

## Ringkasan

* Enkripsi ujung ke ujung (E2EE) berarti hanya pengirim dan penerima yang dapat membaca pesan. Penyedia aplikasi tidak dapat membacanya.
* E2EE melindungi privasi, menjaga keamanan data saat dikirim maupun disimpan, dan memberi pengguna kendali atas informasi mereka sendiri.
* Halaman ini membahas memo terenkripsi Zcash, Signal, BisonRelay, dan Session. Masing-masing menyembunyikan metadata dalam kadar yang berbeda.
* Signal dan iMessage telah menambahkan pertukaran kunci pascakuantum untuk melindungi dari serangan "kumpulkan sekarang, dekripsi nanti".
* Memo Zcash dikirim di dalam pembayaran terlindungi: hingga 512 byte untuk setiap output terlindungi, dan diterima setelah transaksi dikonfirmasi serta dompet penerima melakukan sinkronisasi.

## Penjelasan Inti

### Enkripsi ujung ke ujung

Pada aplikasi pesan aman, enkripsi ujung ke ujung merupakan metode keamanan yang menjaga percakapan tetap aman. Saat pesan berpindah dari satu perangkat ke perangkat lain, tidak seorang pun, termasuk penyedia aplikasi komunikasi yang kamu gunakan untuk mengirim pesan maupun pihak ketiga, dapat membaca pesan yang memenuhi syarat. Selain itu, banyak penyedia layanan pesan terkemuka dengan teknologi canggih seperti Facebook, WhatsApp, dan Zoom telah memanfaatkan teknologi enkripsi ujung ke ujung.

### Mengapa E2EE diperlukan?

Enkripsi ujung ke ujung sangat penting untuk memberikan manfaat yang lebih besar dalam situasi yang membutuhkan keamanan data, termasuk industri keuangan, komunikasi, dan layanan kesehatan. Teknologi ini membantu organisasi mematuhi peraturan dan undang-undang tentang privasi serta keamanan data dengan lancar.

**Privasi Data**: Dengan enkripsi ujung ke ujung, hanya penerima yang dituju yang dapat mengakses dan mendekripsi pesan atau data. Artinya, penyedia layanan pesan seperti Facebook dan WhatsApp pun tidak dapat membaca isinya. Tingkat privasi data yang kuat ini penting bagi pengguna dan organisasi yang tidak ingin informasi sensitif terungkap; informasinya dapat berupa transaksi keuangan, komunikasi bisnis, atau percakapan pribadi yang rentan diakses tanpa izin.

**Keamanan Data**: Teknologi yang kuat ini membantu melindungi data dari potensi kebocoran, baik saat data sedang dikirim maupun disimpan.
Saat data berpindah melalui server atau internet, ada banyak faktor yang membuatnya rentan disadap oleh pengguna tanpa izin, seperti peretas. Dengan teknologi enkripsi ujung ke ujung, data yang dikirim memang dapat disadap, tetapi tetap tidak dapat dibaca selama pengirim atau penerima tidak memiliki kunci enkripsi. Hal ini berpotensi mengurangi kebocoran data sekaligus menjaga komunikasi individu dan organisasi tetap aman.

**Kepercayaan dan Kendali Pengguna**: Dengan enkripsi ujung ke ujung, individu dan organisasi dapat berkomunikasi dengan bebas karena tahu bahwa pesan, file, dan informasi sensitif lainnya terlindungi dari akses tanpa izin. Teknologi ini juga membantu melindungi individu dan organisasi dari campur tangan serta pengawasan pemerintah.

### Perlindungan pascakuantum

Komputer kuantum yang cukup kuat dapat memecahkan pertukaran kunci yang digunakan sebagian besar aplikasi pesan saat ini. Penyerang dapat menyimpan pesan terenkripsi sekarang dan menunggu hingga hari itu tiba. Risiko ini disebut "kumpulkan sekarang, dekripsi nanti".

Tim pengembang aplikasi pesan mulai menambahkan kriptografi pascakuantum di atas metode klasik. Signal menambahkan handshake [PQXDH](https://signal.org/blog/pqxdh/) pada 2023. Pada bulan Oktober 2025, Signal menambahkan [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/), yang berjalan berdampingan dengan Double Ratchet yang sudah ada. Keduanya membentuk Triple Ratchet, sehingga pesan tetap terlindungi meskipun salah satu dari dua lapisan berhasil dipecahkan. Apple menambahkan [PQ3](https://security.apple.com/blog/imessage-pq3/) ke iMessage di iOS 17.4.

Memo Zcash menghadapi pertanyaan yang sama. Ciphertext catatan terlindungi bersifat publik di blockchain. Seseorang yang juga mengetahui alamat penerima dapat menyimpannya sekarang dan mencoba mendekripsinya nanti. [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum) menjelaskan apa yang terlindungi saat ini dan apa yang masih dalam proses.

### Beberapa Aplikasi Pesan Aman yang Populer

**Memo Terenkripsi Zcash**

Dompet Zcash yang mendukung memo terlindungi memungkinkan pengguna melampirkan pesan terenkripsi ke pembayaran terlindungi. Setiap output terlindungi memiliki kolom memo sebesar 512 byte; batas ini bukan jatah 512 byte untuk seluruh transaksi. Lihat [Memo](/using-zcash/memos) untuk format teks dan dukungan dompet. Biaya transaksi dibayar dalam ZEC, dan [ZIP 317](https://zips.z.cash/zip-0317) menetapkan biaya konvensional yang bergantung pada kompleksitas transaksi. Biaya dalam dolar AS juga berubah mengikuti nilai tukar ZEC, jadi biaya di bawah 1 sen AS tidak dijamin. Periksa perkiraan biaya dari dompet sebelum mengirim. Pengiriman pesan bergantung pada penyebaran transaksi, kebijakan konfirmasi, dan sinkronisasi dompet penerima; pesan tidak terkirim seketika seperti dalam obrolan.

Coba: https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Aplikasi Signal**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Signal adalah aplikasi pesan pribadi yang menawarkan tingkat privasi data tinggi. Aplikasi pesan pribadi Signal gratis dan mudah digunakan; pengguna tidak memerlukan pengalaman sebelumnya. Aplikasi Signal menggunakan teknologi enkripsi ujung ke ujung yang memastikan komunikasimu sepenuhnya pribadi. Siapa pun yang ingin mengirim pesan pribadi dengan aman sebaiknya mempertimbangkan aplikasi pesan pribadi Signal karena aplikasi ini akan sangat mengurangi kerentanan keamanan siber dan jejak datamu.

Coba: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

Aplikasi Bison Relay diluncurkan pada 2022. Bison Relay tidak bergantung pada akun pengguna—luar biasa! Di sini, setiap pesan yang dikirim dan diterima dibayar satu per satu melalui Decred Lightning Network. Tujuan utama aplikasi ini adalah menghilangkan kebutuhan akan akun sepenuhnya sekaligus meminimalkan metadata. Selain itu, Bison Relay menghentikan cara penyensoran biasanya diterapkan.

Coba: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Aplikasi Session**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Kalau kamu belum tahu apa itu aplikasi Session, jangan khawatir! Berikut sekilas penjelasannya: Session adalah salah satu aplikasi pesan terenkripsi ujung ke ujung yang tersedia. Aplikasi ini dirancang untuk meminimalkan metadata sensitif. Aplikasi Session dibuat untuk orang-orang yang menginginkan privasi mutlak dan kebebasan dari segala bentuk pengawasan. Di aplikasi Session, pengguna dapat membuat akun tanpa nomor telepon atau alamat email, sehingga akun mereka sepenuhnya anonim. Pengguna dapat mengirim pesan dengan aman melalui jaringannya tanpa meninggalkan jejak, jadi tidak ada yang bisa bocor.

Coba: [https://getsession.org](https://getsession.org)

### Ringkasan

Enkripsi ujung ke ujung penting karena memperkuat perlindungan privasi, meningkatkan keamanan data secara menyeluruh, dan memungkinkan pengguna tetap memegang kendali penuh atas informasi mereka saat informasi tersebut berpindah melalui jaringan dan perangkat. Dengan begitu, teknologi ini menjawab berbagai masalah penting di era digital.

## Visual / Analogi

Aplikasi pesan biasa bekerja seperti kartu pos. Setiap kantor pos yang dilewati dapat membacanya. Aplikasi pesan terenkripsi ujung ke ujung bekerja seperti kotak terkunci, dan hanya penerima yang memegang kuncinya. Kantor pos mengantarkan kotak itu, tetapi tidak dapat membukanya.

Perlindungan pascakuantum menambahkan kunci kedua dengan jenis baru. Untuk membuka kotak itu, pencuri harus membobol kedua kunci.

Memo Zcash adalah catatan yang ditempatkan di dalam kotak terkunci berupa pembayaran terlindungi.

## Kesalahan Umum

- **Menganggap E2EE membuat pengguna sepenuhnya anonim.** E2EE menyembunyikan isi pesan. Bergantung pada aplikasinya, metadata seperti siapa yang berbicara dengan siapa dan kapan masih dapat terlihat. Session dan BisonRelay dirancang untuk menguranginya.
- **Menggunakan memo Zcash sebagai obrolan instan.** Memo diterima setelah transaksi tersebar, dikonfirmasi, dan dompet penerima melakukan sinkronisasi.
- **Menghitung satu memo untuk setiap transaksi.** Setiap output terlindungi memiliki kolom memo sebesar 512 byte.
- **Mengharapkan memo tersedia pada pembayaran transparan.** Memo disertakan bersama output terlindungi. Kirim ke alamat terlindungi atau alamat terpadu.
- **Menganggap "pascakuantum" berarti "sudah selesai".** Lapisan pascakuantum Signal melindungi kunci pesan. Ciphertext terlindungi Zcash di blockchain belum pascakuantum. Lihat [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum).

## Halaman Terkait

- [Memo](/using-zcash/memos): format teks dan dukungan dompet untuk memo Zcash.
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum): perlindungan Zcash terhadap serangan kuantum saat ini.
- [Keamanan Pascakuantum](/zcash-tech/post-quantum-security): cara kerja risiko kuantum dan persiapan Zcash menghadapinya.
- [Enkripsi PGP](/privacy-tools/pgp-encryption): email terenkripsi dengan kuncimu sendiri.
- [Tor dan I2P](/privacy-tools/tor-and-i2p): sembunyikan alamat IP dan metadata jaringanmu.
- [Browser Web](/privacy-tools/web-browsers): browser yang berfokus pada privasi dan HTTPS pascakuantum.
