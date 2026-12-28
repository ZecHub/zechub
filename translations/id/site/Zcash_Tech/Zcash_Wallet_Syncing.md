<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sunting Halaman"/>
</a>

# Zcash Sinkronisasi Dompet

> Sinkronisasi adalah cara dompet menemukan dana terlindungi miliknya. Proses ini lambat karena Zcash tidak dapat meminta server untuk melakukan pencarian, sehingga setiap dompet harus melakukan sebagian pekerjaan itu sendiri.

## Ringkasan

- Server tidak dapat mencari saldo terlindungi seperti pada Bitcoin, karena transaksi terlindungi menyembunyikan detailnya.
- Dompet ringan mengunduh blok ringkas dari server seperti lightwalletd, lalu mendekripsi data yang relevan secara lokal dengan kuncinya.
- Mendekripsi dan memproses blok tersebut membutuhkan waktu, sehingga dompet menggunakan strategi yang lebih cepat agar Anda dapat segera membelanjakan dana.
- Sebagian besar strategi ini menukar penggunaan memori atau daya pemrosesan tambahan dengan kecepatan.

## Mengapa sinkronisasi sulit

Zcash menggunakan zero-knowledge proof untuk menyembunyikan detail transaksi dari pihak luar. Bayangkan blockchain sebagai ruang surat raksasa yang penuh kotak terkunci. Untuk koin transparan, petugas dapat membaca label dan memberi tahu Anda kotak mana yang milik Anda. Dengan Zcash, labelnya tersembunyi, sehingga dompet Anda harus menggunakan kuncinya dan diam-diam mencoba membuka kotak-kotak itu sendiri.

Dompet ringan tidak menyimpan seluruh blockchain. Dompet ini mengandalkan server, tetapi server tidak dapat melihat detail transaksi, sehingga tidak dapat menjawab “berapa saldo saya?”. Zcash menangani hal ini dengan membagi pekerjaan:

1. **Blok ringkas.** Server seperti lightwalletd mengambil data dari full node dan hanya menyimpan hal yang dibutuhkan dompet untuk mengidentifikasi transaksinya. Blok ringkas ini jauh lebih kecil daripada blok penuh.
2. **Dekripsi lokal.** Dompet mengunduh blok ringkas dan mencoba mendekripsi setiap output terlindungi dengan kuncinya sendiri. Output yang berhasil didekripsi adalah pembayaran milik dompet. Proses ini disebut dekripsi coba-coba.
3. **Pencatatan lokal.** Untuk membelanjakan sebuah note, dompet juga menyimpan witness, yaitu proof bahwa note tersebut ada di dalam pohon komitmen. Memperbarui witness adalah bagian dari pekerjaan sinkronisasi.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Pohon Merkle: delapan transaksi di-hash secara terpisah, lalu berpasangan, hingga menghasilkan satu hash akar" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Blok ringkas pun membutuhkan waktu untuk diproses, terutama saat blok memuat banyak transaksi. Setiap metode di bawah ini menawarkan cara berbeda untuk mengurangi waktu tunggu. Lihat [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) untuk sisi server.

## Sekilas tentang pendekatan

| Pendekatan | Gagasan utama | Digunakan di | Status |
|---|---|---|---|
| Pemindaian nonlinier dan pembelanjaan sebelum sinkronisasi | Pindai rentang yang paling mungkin berisi note yang dapat dibelanjakan terlebih dahulu | Zcash Android SDK (fitur eksperimental), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync telah dipublikasikan; fitur SDK masih dalam pengembangan menurut README-nya |
| Slipstream | Pengambilan blok secara paralel, pohon komitmen sparse, dan persistensi write-behind | Dipublikasikan oleh Znewco, perusahaan di balik Zodl (AGPL-3.0) | Telah dipublikasikan, tolok ukur dilaporkan sendiri |
| Warp Sync | Implementasi ulang dekripsi coba-coba, pembaruan witness yang lebih ringan, dan filter spam di sisi server | Ywallet dan Zkool (“Warp Sync 2”) | Ywallet tidak lagi dipelihara; klaim Zkool berasal dari pihaknya sendiri |
| Blaze Sync | Pindai mundur dari blok terbaru dan jalankan tahap sinkronisasi secara paralel | Zecwallet | Historis: pemeliharanya mundur pada 2022 |
| DAGSync | Ikuti rantai pembelanjaan dari note yang diketahui menuju note terkini yang belum dibelanjakan | Proposal oleh Jack Grigg (str4d), Juli 2022 | Proposal; belum dipastikan telah dirilis |
| Pengambilan oblivious | Ambil hanya data milik Anda sambil menyembunyikan apa yang Anda minta | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Riset |

## Pembelanjaan sebelum sinkronisasi dan pemindaian nonlinier

Pembelanjaan sebelum sinkronisasi memungkinkan Anda membelanjakan dana segera setelah membuka dompet, tanpa menunggu sinkronisasi penuh. Caranya adalah dengan memindai blok dalam urutan nonlinier. Alih-alih memproses blockchain dari yang paling lama ke yang terbaru, dompet memindai beberapa rentang, biasanya mencari transaksi terbaru saat blok yang lebih lama masih diunduh. Jika menemukan note terbaru yang belum dibelanjakan, note itu dapat langsung dibelanjakan. Konsekuensinya adalah penggunaan memori dan daya pemrosesan yang sedikit lebih besar.

README Zcash Android SDK mencantumkan algoritme “Pembelanjaan Sebelum Sinkronisasi” sebagai fitur eksperimental, menyebutkan bahwa pemroses blok ringkasnya menangani blok dari server lightwalletd dalam urutan nonlinier, dan menyatakan bahwa fitur tersebut masih dalam pengembangan. README yang sama memuat pemberitahuan akhir dukungan yang menyebut versi 4.0.0 sebagai rilis terakhir SDK, jadi periksa SDK yang digunakan dompet Anda.

Zingo [Pepper Sync](/zcash-tech/pepper-sync) adalah implementasi gagasan ini yang telah dipublikasikan. Crate-nya memberi prioritas pada rentang blok dan memindai rentang dengan prioritas tertinggi terlebih dahulu, serta dapat dijeda dan dilanjutkan.

## Slipstream

Slipstream adalah mesin sinkronisasi open source untuk dompet ringan Zcash, ditulis dalam Rust dan dipelihara oleh Znewco, Inc. (Zcash Open Development Lab) di bawah organisasi zodl-inc pada GitHub. Mesin ini menyerahkan kriptografi dan logika dompet kepada crate librustzcash yang tidak dimodifikasi, lalu menangani orkestrasi: pengambilan blok secara paralel, pohon komitmen sparse, persistensi write-behind, mengikuti tip, serta kebijakan transportasi Tor. README-nya menyatakan bahwa mesin ini menghasilkan basis data dompet yang sama dengan jalur referensi.

README tersebut menyertakan tolok ukur dari satu dompet pada empat perangkat. Untuk MacBook Pro dengan chip M4, dilaporkan bahwa sinkronisasi memakan waktu sekitar 20 detik, dibandingkan 22 menit 30 detik untuk SDK referensi. Pada iPad 2016, waktunya 4 menit 43 detik dibandingkan 1 jam 4 menit. Ini adalah pengukuran dari proyek itu sendiri, bukan pengujian independen, dan hasilnya bergantung pada dompet serta perangkat. Proyek ini berlisensi AGPL-3.0-only, dengan lisensi komersial tersedia.

Secara terpisah, newsletter ZecHub tertanggal 25 Juni 2026 melaporkan bahwa Zodl 3.6.0 menyinkronkan dompet baru dari tip blockchain terkini dan melewati pemindaian yang tidak diperlukan.

## Warp Sync

Warp adalah mesin sinkronisasi dari developer Ywallet, bernama Hanh, yang diumumkan dalam akses awal di Zcash Community Forum pada 6 September 2024 untuk menggantikan mesin di Ywallet. Menurut unggahan tersebut, mesin ini mengimplementasikan ulang dekripsi coba-coba, berhenti mengirim dan melakukan hashing pada komitmen note spam hanya untuk memperbarui witness, serta menggunakan filter spam di sisi server yang membuang transaksi dengan lebih dari 32 output. Mesin ini juga membagi rentang blok yang berat menjadi bagian-bagian yang lebih kecil.

Dalam pengujian penulis sendiri, sinkronisasi dompet dari aktivasi Sapling memakan waktu sekitar 5 menit pada Mac Air M1 dengan server lokal, dibandingkan 1 jam 26 menit tanpa filter spam. Seorang pengguna forum melaporkan waktu sekitar 8 menit pada Intel i7 dengan server jarak jauh. Dalam pengujian itu, filter tersebut juga keliru membuang 7 transaksi, yang menunjukkan konsekuensi dari pemfilteran. Angka-angka ini berasal dari developer dan seorang pengguna, bukan tolok ukur independen. Lihat [utas forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) dan [Warp Sync](https://ywallet.app/warp/).

> Ywallet tidak lagi dipelihara dan tidak akan diperbarui untuk Ironwood, jadi ini bukan dompet yang sebaiknya dipasang hari ini. Penerusnya adalah Zkool, yang menyebut dirinya sebagai penerus Ywallet dan mengatakan bahwa sinkronisasinya menggunakan “Warp Sync 2”. Klaim kecepatannya berasal dari developer-nya sendiri.

## Blaze Sync

Dikembangkan oleh tim Zecwallet, Blaze Sync memindai blockchain secara mundur, dimulai dari blok terbaru. Dengan begitu, dompet dapat menemukan note yang telah dibelanjakan sebelum note yang diterima, serta menyediakan note yang belum dibelanjakan tanpa menunggu sinkronisasi penuh. Blaze Sync juga memisahkan tahap-tahap sinkronisasi (mengunduh blok, dekripsi coba-coba, dan memperbarui witness) lalu menjalankannya secara paralel. Cara ini menggunakan lebih banyak memori dan CPU demi kecepatan. Informasi ini bersifat historis: pada Mei 2022, pemelihara Zecwallet mengumumkan bahwa ia akan mundur dan menyatakan dompet tersebut akan dihentikan dalam enam bulan berikutnya jika tidak ada tim baru ([utas forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Fork komunitas muncul di bawah organisasi zingolabs pada Juni 2022.

## DAGSync

DAGSync adalah algoritme sinkronisasi dompet yang diusulkan Jack Grigg (str4d) pada 20 Juli 2022. Transaksi dompet membentuk graf asiklik berarah (DAG): dana mengalir dari transaksi sumber melalui pembelanjaan hingga menjadi note yang belum dibelanjakan. Alih-alih memindai blockchain secara linear, DAGSync mengikuti rantai pembelanjaan itu dari note yang diketahui menuju note dompet terkini yang belum dibelanjakan, menggunakan dekripsi terarah. Tujuannya adalah memberikan batas bawah saldo yang dapat dibelanjakan lebih cepat, lalu menetapkan saldo penuh belakangan. Saat dipublikasikan, unggahan tersebut menyebutkan bahwa tim inti ECC sedang mengerjakan implementasinya di crate Zcash Rust. Unggahan itu tidak menyebutkan apakah algoritme tersebut telah dirilis, dan halaman ini tidak dapat memastikannya. Lihat [unggahan asli](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Graf asiklik berarah dengan lima node, a hingga e, dengan panah yang hanya mengarah ke depan dan tidak pernah kembali ke sebuah node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Apakah blok 25 detik memperlambat sinkronisasi?

NU7 memangkas waktu blok target dari 75 menjadi 25 detik, sehingga dompet melihat blok tiga kali lebih banyak. Tolok ukur komunitas yang diterbitkan untuk proposal 25 detik mengukur waktu pemindaian di Swift SDK Zodl (v0.18.1-beta) dalam simulator iPhone 17, menggunakan lightwalletd tiruan dengan transaksi mainnet sungguhan. Dengan jumlah tindakan Orchard yang sama, peningkatan jumlah blok tiga kali lipat menambah sekitar 18 milidetik (sekitar 2%) pada waktu pemindaian, dan penulis menyimpulkan bahwa biaya pemindaian mengikuti jumlah tindakan, bukan jumlah blok. Penulis ikut menulis proposal tersebut, menguji pada simulator alih-alih perangkat sungguhan, dan tidak mengukur waktu pengunduhan, jadi anggap hasilnya terbatas ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Di luar pemindaian yang lebih cepat

Pemindaian yang lebih cepat tetap berarti dompet mengolah banyak data. Ada dua bidang kerja yang berupaya menghindari hal itu.

- **Pengambilan oblivious.** Zcash Foundation telah meneliti [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) untuk mengetahui apakah metode ini dapat mengatasi masalah kinerja terbaru yang dialami pengguna dompet. [Pengambilan informasi privat](/zcash-tech/private-information-retrieval) memungkinkan dompet mengambil suatu item tanpa memberi tahu server item mana yang diminta.
- **Memindahkan detail pembayaran ke luar blockchain.** [Project Tachyon](/zcash-tech/project-tachyon) adalah proposal untuk berhenti menggunakan blockchain dalam mengirimkan rahasia pembayaran, sehingga dompet tidak perlu melakukan dekripsi coba-coba. Proyek ini belum aktif.

Unggahan Zcash Security tentang [pesan privat yang dapat diskalakan](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) menjelaskan masalah yang sama. Beberapa dompet juga mengunduh semua data memo kecuali yang terkait dengan suatu alamat, sehingga privasi meningkat dengan konsekuensi penggunaan sumber daya tambahan.

## Kesalahan umum

- **Mengira server mengetahui saldo Anda.** Server hanya mengirimkan blok ringkas. Dompet Anda mendekripsi dan menafsirkannya secara lokal dengan kunci Anda sendiri.
- **Menghentikan sinkronisasi terlalu cepat.** Beberapa metode menyediakan dana terbaru yang dapat dibelanjakan sebelum sinkronisasi selesai, tetapi riwayat dan note yang lebih lama mungkin masih diproses.
- **Membandingkan sinkronisasi Zcash dengan sinkronisasi blockchain transparan.** Jalur yang lebih lambat dapat menjadi konsekuensi dari menjaga privasi. Dompet melakukan pekerjaan yang akan dilakukan server koin publik dengan membaca akun Anda secara terbuka.

## Pertanyaan umum

<FaqItem q="Mengapa dompet saya perlu waktu lama untuk disinkronkan?">

Dompet harus mencoba mendekripsi output terlindungi sendiri, dan upaya yang diperlukan bergantung pada ukuran blockchain, bukan jumlah pembayaran yang Anda terima. Dompet yang sudah lama tidak dibuka memiliki lebih banyak data yang harus diproses.

</FaqItem>

<FaqItem q="Apakah server mengetahui saldo saya saat saya melakukan sinkronisasi?">

Tidak. Server mengirimkan blok ringkas dan tidak melihat output mana yang berhasil Anda dekripsi. Informasi tentang hal yang masih dapat diamati oleh server dompet ringan tersedia di halaman [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Dapatkah saya membelanjakan dana sebelum sinkronisasi selesai?">

Pada dompet yang memindai secara nonlinier, ya, untuk note yang sudah ditemukan dompet. Riwayat yang lebih lama mungkin masih dimuat.

</FaqItem>

<FaqItem q="Apakah sinkronisasi akan menjadi lebih cepat?">

Beberapa tim sedang mengerjakannya, dan sebagian menerbitkan tolok ukur, tetapi angka-angka tersebut berasal dari proyek masing-masing. Pendekatan yang menghindari pemindaian sepenuhnya, seperti pengambilan oblivious dan Tachyon, masih berupa riset atau proposal dan belum aktif.

</FaqItem>

## Halaman terkait

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - infrastruktur lightwalletd yang diandalkan dompet ringan
- [Viewing Keys](/zcash-tech/viewing-keys) - kunci yang digunakan dompet untuk mendeteksi dan mendekripsi note miliknya
- [Pepper Sync](/zcash-tech/pepper-sync) - mesin sinkronisasi Zingo, dengan pemindaian nonlinier
- [Pengambilan Informasi Privat](/zcash-tech/private-information-retrieval) - mengambil data tanpa mengungkapkan apa yang Anda minta
- [Project Tachyon](/zcash-tech/project-tachyon) - proposal untuk menghilangkan dekripsi coba-coba
- [Wallet Birthday Height](/using-zcash/wallet-birthday-height) - blok yang menjadi titik awal pemindaian dompet saat Anda memulihkannya
- [FROST](/zcash-tech/frost) - otoritas penandatanganan terdistribusi untuk ZEC terlindungi

## Sumber

- [Slipstream tentang GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Dompet Zcash yang memahami graf](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Pengambilan Pesan Oblivious](https://zfnd.org/oblivious-message-retrieval/)
- [Uang privat yang dapat diskalakan membutuhkan pesan privat yang dapat diskalakan](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
