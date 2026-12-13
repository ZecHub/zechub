# Zero to Zero Knowledge: Protokol CryptoNote

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote adalah protokol untuk uang tunai digital privat. Protokol ini menyembunyikan siapa yang mengirim pembayaran, siapa yang menerimanya, dan, pada versi yang lebih baru, jumlah yang dikirim. Protokol ini menjadi dasar Monero dan beberapa koin privasi lainnya, serta menggunakan pendekatan privasi yang berbeda dari Zcash. Halaman ini membahas gagasan utamanya dan perbandingannya.

## Latar belakang

Whitepaper CryptoNote diterbitkan pada 2013 dengan nama samaran "Nicolas van Saberhagen". Bytecoin adalah mata uang kripto pertama yang diluncurkan dengan protokol ini. Monero (XMR) adalah proyek paling terkenal yang dibangun di atasnya; Aeon dan proyek lainnya juga pernah menggunakannya.

## Apa yang disediakan CryptoNote

| Fitur | Fungsinya |
|---|---|
| Transaksi yang tidak dapat dilacak atau dihubungkan | Ring signature menyembunyikan pengirim; alamat stealth sekali pakai menyembunyikan penerima |
| Proof of work yang egaliter | Algoritme penambangan yang intensif memori dan dirancang agar CPU dan GPU dapat bersaing dengan ASIC |
| Emisi dinamis | Imbalan blok berkurang secara bertahap, bukan dibagi dua dalam beberapa tahap |

## Menyembunyikan pengirim: ring signature

Ring signature membuktikan bahwa transaksi ditandatangani oleh salah satu anggota dari sekelompok kunci, tanpa mengungkapkan anggota yang mana. Saat Anda membelanjakan dana, output asli Anda dicampur dengan beberapa output umpan yang diambil dari blockchain. Pengamat dapat melihat seluruh ring, tetapi tidak dapat mengetahui anggota mana yang asli.

Dua hal penting:

- **Key image.** Setiap output yang dibelanjakan menghasilkan key image unik. Jaringan menolak key image yang digunakan berulang kali, sehingga pengeluaran ganda dapat dicegah tanpa mengidentifikasi pembelanjanya.
- **Ukuran ring.** Jumlah output umpan merupakan parameter protokol. Ring yang lebih besar memberikan lebih banyak kemungkinan pengirim, tetapi membuat setiap transaksi lebih besar. Monero menggunakan ring tetap yang terdiri atas 16 anggota: output asli dan 15 output umpan.

## Menyembunyikan jumlah: Ring CT

Protokol awal menyembunyikan pengirim, tetapi membiarkan jumlahnya terlihat, sehingga output umpan harus memiliki jumlah yang sama. Ring Confidential Transactions (Ring CT) mengatasi kekurangan tersebut:

- Jumlah diganti dengan **komitmen Pedersen**. Komitmen menyembunyikan nilai, tetapi dapat dijumlahkan dan dibandingkan, sehingga jaringan dapat memeriksa apakah jumlah input sama dengan jumlah output.
- **Proof rentang** menunjukkan bahwa setiap jumlah yang dikomitmenkan berada dalam rentang yang valid, sehingga tidak seorang pun dapat menciptakan nilai dengan mengomitmenkan angka negatif. Monero menggunakan proof rentang Bulletproofs+ untuk ini.
- **Alamat stealth** memberikan alamat sekali pakai baru kepada penerima untuk setiap pembayaran, sehingga output tidak dapat dihubungkan dengan alamat publik.

## Proof of work yang egaliter

Algoritme penambangan asli CryptoNote, CryptoNight, intensif memori: algoritme ini mengisi scratchpad berukuran besar dengan data pseudorandom, melakukan banyak operasi baca dan tulis padanya, lalu melakukan hashing terhadap hasilnya. Tujuannya adalah mengurangi keunggulan perangkat keras ASIC khusus. Pada praktiknya, ASIC untuk CryptoNight mulai bermunculan, dan Monero kemudian beralih ke algoritme lain, RandomX (2019).

## Emisi dinamis

Bitcoin membagi dua imbalan blok pada interval tetap. Sebaliknya, CryptoNote mengurangi imbalan secara bertahap, sehingga menghasilkan kurva emisi berkelanjutan, bukan tahapan. Monero kemudian menambahkan **emisi ekor**, yaitu imbalan kecil tetap per blok yang berlanjut tanpa batas agar penambang selalu menerima bayaran. Zcash mengikuti jadwal yang berbeda: batas pasokan tetap sebesar 21 juta ZEC dengan pembagian dua.

## Ke mana arah Monero: FCMP++

Ring signature memiliki batasan yang sudah diketahui: set penyamarannya hanya mencakup ring, dan bergantung pada cara pemilihan output umpan. Peta jalan Monero mencantumkan **FCMP++** (Full-Chain Membership Proofs) sebagai pekerjaan yang sedang berlangsung. FCMP++ akan mengganti ring signature dengan proof zero-knowledge yang membuktikan bahwa output yang dibelanjakan adalah salah satu dari seluruh output di blockchain. Dengan demikian, desain Monero akan lebih mendekati model pool terlindungi yang sudah digunakan Zcash. Ikuti peta jalan [Monero](https://www.getmonero.org/resources/roadmap/) untuk mengetahui statusnya; jaringan uji sudah tersedia, tetapi fitur ini belum menjadi bagian dari protokol yang dijelaskan di atas sampai diaktifkan di mainnet.

## Perbandingannya dengan Zcash

| | CryptoNote (Monero) | Pool terlindungi Zcash |
|---|---|---|
| Privasi pengirim | Ring signature atas sekumpulan output umpan | Proof zero-knowledge; tanpa output umpan |
| Ukuran set penyamaran | Ring berukuran tetap (16) yang dipilih untuk setiap transaksi | Setiap note di pool terlindungi |
| Jumlah | Disembunyikan dengan komitmen Pedersen dan proof rentang | Disembunyikan di dalam note terlindungi |
| Dasar kriptografis | Ring signature, komitmen | zk-SNARKs (Orchard menggunakan Halo 2, tanpa trusted setup) |
| Privasi | Menjadi pengaturan default untuk setiap transaksi | Opsional: transaksi transparan dan terlindungi sama-sama tersedia |

Perbedaan utamanya adalah ukuran set penyamaran. Dalam desain berbasis ring, privasi bergantung pada cara pemilihan output umpan dan ukuran ring. Dalam desain zero-knowledge, transaksi terlindungi tidak dapat dibedakan dari transaksi yang menggunakan note mana pun di dalam pool. Sisi komprominya adalah zk-SNARKs merupakan tumpukan kriptografi yang lebih baru dan kompleks, serta pengguna Zcash harus memilih untuk menggunakan alamat terlindungi.

## Bacaan lebih lanjut

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seri lengkap
- [Pool terlindungi](/using-zcash/shielded-pools): cara kerja pool Zcash
- Spesifikasi teknis [Monero](https://docs.getmonero.org/technical-specs/): sisi Monero dari perbandingan ini

*Berdasarkan utas Zero to Zero Knowledge oleh ZecHub di X: https://x.com/ZecHub/status/1636473585781948416**
