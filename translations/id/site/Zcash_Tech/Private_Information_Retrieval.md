# Pengambilan informasi privat

## Ringkasan

- Pengambilan informasi privat, atau PIR, memungkinkan perangkat mengambil satu item dari basis data server tanpa server mengetahui item mana yang diminta
- Zcash memerlukan ini karena dompet privat tidak dapat bertanya kepada server transaksi mana yang menjadi miliknya tanpa mengungkapkan identitasnya
- Saat ini, dompet mengunduh dan memindai jauh lebih banyak data daripada yang diperlukan, yang menjadi salah satu alasan utama proses sinkronisasi berjalan lambat
- PIR memungkinkan dompet mengambil hanya datanya sendiri secara privat, menghilangkan hambatan tersebut sekaligus mempertahankan privasi
- Ini adalah bidang penelitian yang aktif bagi Zcash, yang secara teori sangat andal dan sedang dibuat praktis untuk dompet sungguhan
- Demonstrasi langsung sudah tersedia: [ZecBlock Private](https://private.zecblock.com) adalah penjelajah block Zcash berbasis PIR pertama yang lengkap (transaksi, block, dan alamat)

## Masalah yang diatasi PIR untuk Zcash

Zcash menyembunyikan pihak yang menjadi tujuan suatu transaksi. Privasi ini menimbulkan pertanyaan yang cukup rumit: jika jaringan tidak dapat melihat transaksi mana yang menjadi milik Anda, bagaimana dompet Anda menemukan transaksi tersebut?

Saat ini, jawabannya sederhana. Dompet tidak dapat bertanya kepada server transaksi mana yang menjadi milik saya, karena pertanyaan itu akan mengungkapkan persis hal yang coba disembunyikan oleh Zcash. Jadi, dompet mengunduh banyak data lalu menguji setiap item secara lokal untuk mengetahui mana yang menjadi miliknya. Cara ini berfungsi dan menjaga privasi, tetapi lambat dan berat. Pemindaian ini adalah salah satu alasan utama proses sinkronisasi dompet terasa lamban.

Idealnya, dompet dapat meminta data miliknya secara spesifik kepada server dan menerimanya tanpa server mengetahui apa yang diminta. Itulah yang disediakan oleh pengambilan informasi privat.

## Apa itu PIR

Pengambilan informasi privat adalah metode kriptografi yang memungkinkan klien membaca satu entri dari basis data server tanpa mengungkapkan kepada server entri mana yang dibaca.

Bayangkan sebuah perpustakaan tempat Anda dapat menerima buku yang diinginkan secara persis, tetapi pustakawan tidak pernah mengetahui buku mana yang diberikannya kepada Anda. Anda mendapatkan item yang diminta, sementara minat Anda tetap privat. PIR adalah versi matematis dari gagasan tersebut, yang diterapkan pada basis data apa pun.

Konsep ini telah dipelajari dalam kriptografi selama beberapa dekade. Konsep ini pertama kali diperkenalkan pada 1995 oleh Chor, Goldreich, Kushilevitz, dan Sudan, yang menjelaskan pendekatan dengan beberapa server. Versi server tunggal pertama kemudian diperkenalkan pada 1997 oleh Kushilevitz dan Ostrovsky. Konsep ini bukan sesuatu yang diciptakan oleh Zcash, melainkan bidang yang sudah mapan dan kini diterapkan oleh Zcash untuk mengatasi masalah nyata yang sulit dipecahkan.

## Cara kerja PIR secara umum

Ada dua pendekatan utama untuk membangun PIR, dan perbedaannya penting.

Pendekatan pertama menggunakan beberapa server. Klien mengirimkan sebagian kueri kepada masing-masing dari beberapa server, lalu menggabungkan jawabannya secara lokal. Tidak ada satu server pun yang melihat cukup banyak informasi untuk mengetahui apa yang diminta. Cara ini efisien, tetapi bergantung pada server agar tidak berkolusi satu sama lain, yang sulit dijamin di dunia nyata.

Pendekatan kedua menggunakan satu server dan kriptografi cerdas sebagai pengganti beberapa pihak. Dalam pendekatan ini, klien mengandalkan alat khusus yang disebut enkripsi homomorfik. Pendekatan ini paling berguna untuk penerapan nyata karena tidak memerlukan beberapa server yang tidak berkolusi.

## Mekanismenya: enkripsi homomorfik

Enkripsi homomorfik adalah jenis enkripsi yang memungkinkan server menghitung data saat data tersebut tetap terenkripsi. Server menghasilkan jawaban terenkripsi yang benar tanpa pernah melihat nilai yang mendasarinya.

Berikut gagasan di balik PIR server tunggal yang dibangun dengan cara ini. Klien menginginkan item nomor tiga dari sebuah daftar. Klien membuat kueri yang pada dasarnya berisi jawaban ya terenkripsi untuk posisi tiga dan jawaban tidak terenkripsi untuk setiap posisi lainnya. Bagi server, kueri ini hanyalah derau yang tidak bermakna; server tidak dapat mengetahui posisi mana yang berisi jawaban ya.

Server kemudian menggabungkan basis datanya dengan kueri terenkripsi ini menggunakan sifat khusus enkripsi homomorfik, mengalikan setiap item tersimpan dengan jawaban ya atau tidak terenkripsi yang sesuai, lalu menjumlahkan hasilnya. Hasilnya adalah satu paket terenkripsi yang hanya berisi item yang diinginkan klien, tanpa mengungkapkan item mana yang diminta. Klien mendekripsi paket tersebut dan membaca itemnya. Server telah menjawab pertanyaan tanpa pernah mengetahui pertanyaannya.

Versi yang lebih kuat, yang disebut PIR simetris, menambahkan jaminan kedua: klien hanya mengetahui item yang dimintanya dan tidak mengetahui apa pun tentang entri lain dalam basis data. Hal ini melindungi basis data sekaligus klien.

## Tinjauan lebih mendalam bagi pembaca teknis

Skema server tunggal modern dibangun di atas kriptografi kisi, yang paling umum menggunakan asumsi learning with errors. Kueri klien berupa vektor ciphertext, yaitu enkripsi angka satu pada indeks sasaran dan angka nol di tempat lain. Enkripsinya bersifat homomorfik aditif, sehingga server dapat menjumlahkan ciphertext dan mengalikannya dengan entri basis data plaintext tanpa mendekripsi.

Server memperlakukan basis data sebagai matriks, menerapkan vektor seleksi terenkripsi, lalu mengembalikan satu ciphertext yang dapat didekripsi menjadi baris yang diinginkan. Karena kueri tidak dapat dibedakan dari derau acak, server tidak memperoleh informasi tentang indeks tersebut.

Hambatan historisnya selalu berkaitan dengan biaya. Secara naif, server harus mengakses setiap entri dalam basis data untuk setiap kueri, yang membutuhkan banyak komputasi. Ciphertext-nya juga berukuran besar, sehingga membutuhkan banyak bandwidth. Penelitian terbaru mengatasi masalah ini melalui prapemrosesan. Skema seperti SimplePIR dan FrodoPIR memungkinkan server menyiapkan basis data terlebih dahulu dan memberikan petunjuk kecil kepada setiap klien, sehingga sebagian besar pekerjaan dilakukan dalam fase luring dan kueri langsung menjadi cepat. Manfaat tambahan yang penting adalah konstruksi berbasis kisi juga dianggap tahan terhadap serangan kuantum, sejalan dengan peralihan Zcash yang lebih luas menuju privasi pascakuantum.

## PIR di Zcash

PIR merupakan bagian dari upaya untuk membuat Zcash privat sekaligus cepat dalam skala besar.

Hambatan pemindaian dompet yang dijelaskan sebelumnya adalah sasaran utamanya. Tim di Valar Group sedang mengembangkan teknik pengambilan informasi privat agar dompet dapat mengambil datanya sendiri dari server tanpa server mengetahui entri mana yang diminta. Salah satu penerapan konkretnya adalah memeriksa nullifier secara privat. Nullifier adalah penanda unik yang dipublikasikan saat sebuah note dibelanjakan, yang mencegah dana yang sama dibelanjakan dua kali. Dompet sering kali perlu memeriksa apakah nullifier tertentu sudah muncul, dengan kata lain, apakah sebuah note masih belum dibelanjakan. Saat ini, pemeriksaan melalui server dapat membocorkan note mana yang sedang ditanyakan. Pengambilan informasi privat memungkinkan dompet mengajukan pertanyaan tersebut tanpa mengungkapkan nullifier mana yang ingin diperiksanya. Salah satu hasil publik awal adalah crate [pir-client](https://docs.rs/crate/pir-client/0.1.0) Rust (versi 0.1.0). Crate ini mengambil proof non-keanggotaan nullifier melalui kueri YPIR dua tingkat, sehingga dompet yang berpartisipasi dalam pemungutan suara terlindungi tidak perlu mengunduh seluruh kumpulan nullifier. README-nya mengarahkan pembaca ke proyek vote-nullifier-pir milik Valar Group. Upaya ini berjalan bersama pekerjaan penskalaan lainnya, termasuk Project Tachyon dan perangkat lunak node baru, yang bertujuan menghilangkan batas performa yang saat ini menghambat dompet privat.

Penting untuk menjelaskan tahap pengembangannya secara jujur. Ini adalah penelitian dan rekayasa yang sedang berlangsung, bukan fitur yang sudah selesai dan dirilis. Konsepnya sudah mapan dan arahnya sudah ditetapkan, tetapi membuat PIR cukup efisien agar dapat digunakan pada dompet sehari-hari di perangkat biasa adalah tantangan utama yang sedang dikerjakan.

## Contoh langsung: ZecBlock Private

Pada November 2026, ZecBlock meluncurkan **ZecBlock Private** (private.zecblock.com), versi penjelajahnya yang menggunakan pengambilan informasi privat untuk pencarian transaksi, block, dan alamat.

Ini adalah penjelajah block Zcash lengkap pertama (yang mencakup transaksi, block, dan alamat) yang dibangun menggunakan PIR. Demo penjelajah PIR sebelumnya terbatas pada kueri yang lebih sempit, seperti saldo alamat.

### Cara kerja pencarian privat

- Kueri (ID transaksi, tinggi/hash block, atau alamat) dienkripsi sepenuhnya di browser sebelum dikirim.
- Server memproses seluruh dataset yang dipublikasikan tanpa mengetahui data mana yang diminta.
- Server mengembalikan satu respons terenkripsi yang hanya dapat didekripsi oleh browser.
- Pencarian terhadap data yang ada tidak dapat dibedakan dari pencarian terhadap data yang tidak ada (ukuran dan bentuk permintaannya sama).

Setelah setiap pencarian, situs menampilkan ringkasan singkat tentang persisnya data yang dikirim, sehingga sifat privasinya mudah diperiksa.

### Langkah verifikasi

Setiap publikasi data ditandatangani. Browser memverifikasi tanda tangan pada setiap hasil sebelum menampilkannya, sehingga server berbahaya atau bermasalah tidak dapat mengganti data dengan data lain.

### Kebaruan data

Block baru dipublikasikan setiap beberapa detik. Data di penjelajah privat biasanya tertinggal sekitar 20 detik dari penjelajah ZecBlock biasa.

### Biaya bandwidth

PIR lebih mahal daripada pencarian biasa karena server harus mengakses seluruh dataset:

- Pencarian transaksi: sekitar 1,2 MB diunggah
- Pencarian alamat: sekitar 0,4 MB diunggah

Inilah biaya praktis agar server tidak mengetahui apa pun tentang kueri.

### Implementasi klien

Klien browser adalah pembungkus Rust → WebAssembly (saat ini berada di repositori ZecBlock di bawah `prototype/pir-browser`). Implementasi ini dibangun di atas pustaka PIR open-source dari Valar Group. Pembungkus ini belum diterbitkan sebagai paket npm mandiri, tetapi hal tersebut direncanakan.

### Perbedaan dengan PIR untuk dompet

ZecBlock Private mendemonstrasikan PIR untuk data chain **publik** (mencari transaksi, block, atau alamat yang sudah diketahui tanpa mengungkapkan yang mana). Ini **tidak** mengatasi masalah dompet yang lebih sulit, yaitu menemukan secara privat note mana yang terkait dengan viewing key atau memeriksa secara privat nullifier untuk note yang belum dibelanjakan. Kedua hal tersebut masih menjadi bidang penelitian aktif.

## Kesalahpahaman umum

- PIR menyembunyikan item yang Anda minta, tetapi tidak selalu menyembunyikan fakta bahwa Anda menghubungi server; metadata tingkat jaringan merupakan hal yang berbeda
- PIR bukan hanya milik Zcash, melainkan alat kriptografi umum yang diterapkan oleh Zcash untuk privasi dompet
- Sinkronisasi yang lebih cepat berkat PIR masih menjadi sasaran yang sedang diupayakan, bukan fitur yang sudah tersedia di dompet
- Mengunduh semuanya dan memindainya secara lokal, yaitu pendekatan saat ini, menjaga privasi tetapi lambat; PIR bertujuan mempertahankan privasi sekaligus menghilangkan kelambatan

## Halaman terkait

- [Zcash Sinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing) - alasan sinkronisasi saat ini bekerja dengan cara seperti ini
- [Node Lightwallet](/zcash-tech/lightwallet-nodes) - model light client yang dapat ditingkatkan dengan PIR
- [zk-SNARKs](/zcash-tech/zk-snarks) - alat kriptografi utama lainnya di balik privasi Zcash
- [Keamanan Pascakuantum](/zcash-tech/post-quantum-security) - alasan metode berbasis kisi penting untuk masa depan
- [Zingo 2.0 - Sinkronisasi Pepper](/zcash-tech/pepper-sync) - mesin sinkronisasi yang memindai berdasarkan urutan prioritas
- [ZecBlock](https://zecblock.com) - penjelajah publik utama
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - developer pustaka PIR yang digunakan oleh prototipe penjelajah dan penelitian dompet
