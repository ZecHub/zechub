<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Sinkronisasi Dompet

> Sinkronisasi adalah cara dompet menemukan dana terlindungi miliknya. Proses ini lambat karena Zcash tidak dapat meminta server melakukan pencarian, sehingga setiap dompet harus melakukan sebagian pekerjaan itu sendiri.

## Ringkasan

- Server tidak dapat mencari saldo terlindungi seperti yang dapat dilakukannya untuk Bitcoin, karena transaksi terlindungi menyembunyikan detailnya.
- Dompet ringan mengunduh compact block berukuran kecil dari server seperti lightwalletd, lalu mendekripsi data yang relevan secara lokal dengan kuncinya.
- Mendekripsi dan memproses block tersebut membutuhkan waktu, jadi dompet menggunakan strategi yang lebih cepat agar Anda dapat membelanjakan dana lebih awal.
- Sebagian besar strategi ini menukar penggunaan memori atau daya pemrosesan tambahan dengan kecepatan.

## Mengapa sinkronisasi sulit

Zcash menggunakan zero-knowledge proof untuk menyembunyikan detail transaksi dari pihak luar. Bayangkan blockchain sebagai ruang surat raksasa yang penuh kotak terkunci. Pada koin transparan, petugas dapat membaca label dan memberi tahu kotak mana yang milik Anda. Pada Zcash, labelnya tersembunyi, sehingga dompet Anda harus menggunakan kuncinya dan mencoba membuka kotak-kotak itu sendiri secara diam-diam.

Dompet ringan tidak menyimpan seluruh blockchain. Dompet ini mengandalkan server, tetapi server tidak dapat melihat detail transaksi, jadi server tidak dapat menjawab "berapa saldo saya?". Zcash menangani hal ini dengan membagi pekerjaan:

1. **Compact block.** Server seperti lightwalletd mengambil data dari full node dan hanya menyimpan data yang diperlukan dompet untuk mengidentifikasi transaksinya. Compact block ini jauh lebih kecil daripada block penuh.
2. **Dekripsi lokal.** Dompet mengunduh compact block dan mencoba mendekripsi setiap output terlindungi dengan kuncinya sendiri. Output yang berhasil didekripsi adalah pembayaran untuk dompet tersebut. Proses ini disebut dekripsi percobaan.
3. **Pencatatan lokal.** Untuk membelanjakan note, dompet juga menyimpan witness, yaitu proof bahwa note tersebut berada dalam pohon komitmen. Memperbarui witness merupakan bagian dari pekerjaan sinkronisasi.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Pohon Merkle: delapan transaksi di-hash satu per satu, lalu berpasangan, hingga menjadi satu hash akar" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Compact block pun membutuhkan waktu untuk diproses, terutama ketika block memuat banyak transaksi. Setiap metode di bawah ini merupakan cara berbeda untuk mengurangi waktu tunggu tersebut. Lihat [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) untuk sisi server.

## Sekilas tentang pendekatan

| Pendekatan | Gagasan utama | Digunakan di | Status |
|---|---|---|---|
| Pemindaian nonlinier dan pembelanjaan sebelum sinkronisasi | Pindai rentang yang paling mungkin berisi note yang dapat dibelanjakan terlebih dahulu | Zcash Android SDK (fitur tidak stabil), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync telah dirilis; fitur SDK masih dalam pengembangan menurut README-nya |
| Slipstream | Pengambilan block paralel, pohon komitmen jarang, dan persistensi tulis-belakangan | Dirilis oleh Znewco, perusahaan di balik Zodl (AGPL-3.0) | Dirilis, tolok ukur dilaporkan sendiri |
| Warp Sync | Dekripsi percobaan yang diimplementasikan ulang, pembaruan witness yang lebih hemat, dan filter spam di sisi server | Ywallet, dan Zkool ("Warp Sync 2") | Ywallet tidak lagi dipelihara; klaim Zkool berasal dari pihaknya sendiri |
| Blaze Sync | Pindai mundur dari block terbaru dan jalankan tahap sinkronisasi secara paralel | Zecwallet | Historis: pemeliharanya mundur pada 2022 |
| DAGSync | Ikuti rantai pembelanjaan dari note yang diketahui menuju note belum dibelanjakan saat ini | Proposal oleh Jack Grigg (str4d), Juli 2022 | Proposal; belum dipastikan dirilis |
| Pengambilan oblivious | Ambil hanya data Anda sendiri sambil menyembunyikan apa yang Anda minta | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Riset |

## Pembelanjaan sebelum sinkronisasi dan pemindaian nonlinier

Pembelanjaan sebelum sinkronisasi memungkinkan Anda membelanjakan dana segera setelah membuka dompet, tanpa menunggu sinkronisasi penuh. Cara kerjanya adalah dengan memindai block dalam urutan nonlinier. Alih-alih memproses blockchain dari yang paling lama ke yang terbaru, dompet memindai beberapa rentang, biasanya mencari transaksi terbaru sementara block yang lebih lama masih diunduh. Jika menemukan note terbaru yang belum dibelanjakan, note tersebut dapat langsung dibelanjakan. Konsekuensinya adalah penggunaan memori dan daya pemrosesan yang sedikit lebih besar.

README Zcash Android SDK mencantumkan algoritma "Spend-before-Sync" sebagai fitur tidak stabil, menyebutkan bahwa pemroses compact block-nya menangani block dari server lightwalletd dalam urutan nonlinier, dan menyatakan bahwa fitur tersebut masih dalam pengembangan. README yang sama memuat pemberitahuan akhir dukungan yang menyebut versi 4.0.0 sebagai rilis terakhir SDK tersebut, jadi periksa SDK mana yang digunakan dompet Anda.

Zingo [Pepper Sync](/zcash-tech/pepper-sync) adalah implementasi gagasan ini yang telah dirilis. Crate-nya memberikan prioritas pada rentang block dan memindai rentang dengan prioritas tertinggi terlebih dahulu, serta dapat dijeda dan dilanjutkan.

## Slipstream

Slipstream adalah mesin sinkronisasi sumber terbuka untuk dompet ringan Zcash, ditulis dalam Rust dan dipelihara oleh Znewco, Inc. (Zcash Open Development Lab) di bawah organisasi zodl-inc di GitHub. Mesin ini menyerahkan kriptografi dan logika dompet kepada crate librustzcash yang tidak dimodifikasi, serta menangani orkestrasi: pengambilan block paralel, pohon komitmen jarang, persistensi tulis-belakangan, mengikuti tip, dan kebijakan transportasi Tor. README-nya menyebutkan bahwa mesin ini menghasilkan basis data dompet yang sama dengan jalur referensi.

README tersebut menyertakan tolok ukur dari satu dompet pada empat perangkat. Untuk MacBook Pro dengan chip M4, dilaporkan sinkronisasi sekitar 20 detik dibandingkan 22 menit 30 detik untuk SDK referensi; pada iPad 2016, 4 menit 43 detik dibandingkan 1 jam 4 menit. Ini adalah pengukuran dari proyek itu sendiri, bukan pengujian independen, dan hasilnya bergantung pada dompet serta perangkat. Proyek ini menggunakan lisensi AGPL-3.0-only, dengan lisensi komersial tersedia.

Secara terpisah, sebuah newsletter ZecHub tertanggal 25 Juni 2026 melaporkan bahwa Zodl 3.6.0 menyinkronkan dompet baru dari tip blockchain saat ini dan melewatkan pemindaian yang tidak diperlukan.

## Warp Sync

Warp adalah mesin sinkronisasi dari developer Ywallet, Hanh, yang diumumkan dalam akses awal di Zcash Community Forum pada 6 September 2024 untuk menggantikan mesin di Ywallet. Menurut unggahan tersebut, mesin ini mengimplementasikan ulang dekripsi percobaan, berhenti mengirim dan melakukan hashing pada komitmen note spam hanya untuk memperbarui witness, serta menggunakan filter spam di sisi server yang membuang transaksi dengan lebih dari 32 output. Mesin ini juga membagi rentang block yang berat menjadi bagian-bagian yang lebih kecil.

Dalam pengujian penulis sendiri, mesin ini menyinkronkan dompet sejak aktivasi Sapling dalam sekitar 5 menit pada Mac Air M1 dengan server lokal, dibandingkan 1 jam 26 menit tanpa filter spam. Seorang pengguna forum melaporkan sekitar 8 menit pada Intel i7 dengan server jarak jauh. Dalam pengujian itu, filter tersebut juga keliru membuang 7 transaksi, yang menunjukkan konsekuensi penggunaan filter. Angka-angka ini berasal dari developer dan seorang pengguna, bukan tolok ukur independen. Lihat [utas forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) dan [Warp Sync](https://ywallet.app/warp/).

> Ywallet tidak lagi dipelihara dan tidak akan diperbarui untuk Ironwood, jadi dompet ini tidak untuk dipasang saat ini. Penerusnya adalah Zkool, yang menyebut dirinya sebagai penerus Ywallet dan menyatakan bahwa dompet ini disinkronkan dengan "Warp Sync 2". Klaim kecepatannya berasal dari developernya sendiri.

## Blaze Sync

Dikembangkan oleh tim Zecwallet, Blaze Sync memindai blockchain secara mundur, dimulai dari block terbaru. Dengan demikian, dompet dapat menemukan note yang telah dibelanjakan sebelum note yang diterima, dan menyediakan note yang belum dibelanjakan tanpa menunggu sinkronisasi penuh. Metode ini juga memisahkan tahap sinkronisasi (mengunduh block, dekripsi percobaan, dan memperbarui witness) lalu menjalankannya secara paralel, dengan penggunaan memori dan CPU lebih besar sebagai imbalan atas kecepatan. Ini bersifat historis: pada Mei 2022, pemelihara Zecwallet mengumumkan bahwa ia akan mundur dan menyatakan dompet tersebut akan dihentikan dalam enam bulan berikutnya jika tidak ada tim baru ([utas forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Fork komunitas muncul di bawah organisasi zingolabs pada Juni 2022.

## DAGSync

DAGSync adalah algoritma sinkronisasi dompet yang diusulkan oleh Jack Grigg (str4d) pada 20 Juli 2022. Transaksi dompet membentuk directed acyclic graph (DAG): dana mengalir dari transaksi sumber melalui pembelanjaan hingga menjadi note yang belum dibelanjakan. Alih-alih memindai blockchain secara linier, DAGSync mengikuti rantai pembelanjaan tersebut dari note yang diketahui menuju note dompet saat ini yang belum dibelanjakan, dengan menggunakan dekripsi terarah. Tujuannya adalah memberikan batas bawah saldo yang dapat dibelanjakan lebih awal, lalu menyelesaikan saldo penuh kemudian. Saat dipublikasikan, unggahan tersebut menyebutkan bahwa tim inti ECC sedang mengerjakan implementasinya dalam crate Zcash Rust. Unggahan tersebut tidak menyatakan apakah algoritma ini sudah dirilis, dan halaman ini tidak dapat memastikannya. Lihat [unggahan asli](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Directed acyclic graph dengan lima node, a hingga e; panah hanya mengarah ke depan dan tidak pernah kembali ke sebuah node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Apakah block 25 detik memperlambat sinkronisasi?

NU7 mengurangi waktu block target dari 75 menjadi 25 detik, sehingga dompet melihat block tiga kali lebih banyak. Tolok ukur komunitas yang dipublikasikan untuk proposal 25 detik mengukur waktu pemindaian di Swift SDK Zodl (v0.18.1-beta) pada simulator iPhone 17, menggunakan lightwalletd tiruan dengan transaksi mainnet sungguhan. Dengan jumlah tindakan Orchard yang sama, peningkatan jumlah block tiga kali lipat menambah sekitar 18 milidetik (sekitar 2%) pada waktu pemindaian, dan penulis menyimpulkan bahwa biaya pemindaian mengikuti jumlah tindakan, bukan jumlah block. Penulis turut menulis proposal tersebut, melakukan pengujian pada simulator dan bukan perangkat nyata, serta tidak mengukur waktu unduh, jadi anggap hasilnya terbatas ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Selain pemindaian yang lebih cepat

Pemindaian yang lebih cepat tetap berarti dompet harus memproses banyak data. Ada dua upaya untuk menghindarinya.

- **Pengambilan oblivious.** Zcash Foundation telah meneliti [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) untuk melihat apakah metode ini dapat mengatasi masalah kinerja terkini yang memengaruhi pengguna dompet. [Private information retrieval](/zcash-tech/private-information-retrieval) memungkinkan dompet mengambil sebuah item tanpa memberi tahu server item mana yang diambil.
- **Memindahkan detail pembayaran ke luar blockchain.** [Project Tachyon](/zcash-tech/project-tachyon) adalah proposal untuk berhenti menggunakan blockchain dalam mengirimkan rahasia pembayaran, sehingga dompet tidak perlu melakukan dekripsi percobaan sama sekali. Proposal ini belum diterapkan.

Tulisan Zcash Security tentang [pesan privat yang dapat diskalakan](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) menguraikan masalah yang sama. Beberapa dompet juga mengunduh semua data memo kecuali data yang terkait dengan suatu alamat, sehingga privasi meningkat dengan konsekuensi penggunaan sumber daya tambahan.

## Kesalahan umum

- **Mengira server mengetahui saldo Anda.** Server hanya mengirimkan compact block. Dompet Anda mendekripsi dan menafsirkannya secara lokal dengan kunci Anda sendiri.
- **Menghentikan sinkronisasi terlalu cepat.** Beberapa metode menyediakan dana terbaru yang dapat dibelanjakan sebelum sinkronisasi selesai, tetapi riwayat dan note yang lebih lama mungkin masih diproses.
- **Membandingkan sinkronisasi Zcash dengan sinkronisasi blockchain transparan.** Jalur yang lebih lambat bisa menjadi konsekuensi dari menjaga privasi. Dompet melakukan pekerjaan yang akan dilakukan server koin publik dengan membaca akun Anda secara terbuka.

## Pertanyaan umum

<FaqItem q="Mengapa dompet saya membutuhkan waktu lama untuk disinkronkan?">

Dompet harus mencoba mendekripsi output terlindungi sendiri, dan upaya yang diperlukan mengikuti ukuran blockchain, bukan jumlah pembayaran yang Anda terima. Dompet yang sudah lama tidak dibuka memiliki lebih banyak data yang harus diproses.

</FaqItem>

<FaqItem q="Apakah server mengetahui saldo saya saat saya melakukan sinkronisasi?">

Tidak. Server mengirimkan compact block dan tidak mengetahui output mana yang berhasil didekripsi untuk Anda. Informasi yang masih dapat diamati oleh server dompet ringan dibahas di halaman [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Dapatkah saya membelanjakan dana sebelum sinkronisasi selesai?">

Ya, pada dompet yang memindai secara nonlinier, untuk note yang sudah ditemukan dompet. Riwayat yang lebih lama mungkin masih dimuat.

</FaqItem>

<FaqItem q="Apakah sinkronisasi akan menjadi lebih cepat?">

Beberapa tim sedang mengerjakannya, dan sebagian menerbitkan tolok ukur, tetapi angka tersebut berasal dari proyek masing-masing. Pendekatan yang sama sekali menghindari pemindaian, seperti pengambilan oblivious dan Tachyon, masih berupa riset atau proposal dan belum diterapkan.

</FaqItem>

## Halaman terkait

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - infrastruktur lightwalletd yang diandalkan dompet ringan
- [Viewing Keys](/zcash-tech/viewing-keys) - kunci yang digunakan dompet untuk mendeteksi dan mendekripsi note miliknya
- [Pepper Sync](/zcash-tech/pepper-sync) - mesin sinkronisasi Zingo, dengan pemindaian nonlinier
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - mengambil data tanpa mengungkapkan apa yang Anda minta
- [Project Tachyon](/zcash-tech/project-tachyon) - proposal untuk menghapus dekripsi percobaan
- [FROST](/zcash-tech/frost) - otoritas penandatanganan terdistribusi untuk ZEC terlindungi

## Sumber

- [Slipstream di GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Dompet Zcash yang memahami graf](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Uang privat yang dapat diskalakan membutuhkan pesan privat yang dapat diskalakan](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
