<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Penyinkronan Dompet

> Penyinkronan adalah cara dompet menemukan dana terlindunginya sendiri. Proses ini lambat karena Zcash tidak dapat meminta server melakukan pencarian, sehingga setiap dompet harus melakukan sebagian pekerjaan itu sendiri.

## Ringkasan

- Server tidak dapat mencari saldo terlindungi seperti yang dapat dilakukannya untuk Bitcoin, karena transaksi terlindungi menyembunyikan detailnya.
- Dompet ringan mengunduh blok ringkas berukuran kecil dari server seperti lightwalletd, lalu mendekripsi data yang relevan secara lokal menggunakan kuncinya.
- Mendekripsi dan memproses blok tersebut memerlukan waktu, sehingga dompet menggunakan strategi yang lebih cepat agar Anda dapat segera membelanjakan dana.
- Sebagian besar strategi ini menukar tambahan memori atau daya pemrosesan dengan kecepatan.

## Mengapa penyinkronan sulit

Zcash menggunakan zero-knowledge proof untuk menyembunyikan detail transaksi dari pihak luar. Bayangkan blockchain sebagai ruang sortir surat raksasa yang penuh dengan kotak terkunci. Untuk koin transparan, petugas dapat membaca label dan memberi tahu kotak mana yang milik Anda. Dengan Zcash, labelnya tersembunyi, sehingga dompet Anda harus menggunakan kuncinya dan mencoba membuka kotak-kotak itu sendiri secara diam-diam.

Dompet ringan tidak menyimpan seluruh blockchain. Dompet ini mengandalkan server, tetapi server tidak dapat melihat detail transaksi, sehingga tidak dapat menjawab pertanyaan "berapa saldo saya?". Zcash menangani hal ini dengan membagi pekerjaannya:

1. **Blok ringkas.** Server seperti lightwalletd mengambil data dari full node dan hanya menyimpan data yang diperlukan dompet untuk mengidentifikasi transaksinya. Blok ringkas ini jauh lebih kecil daripada blok penuh.
2. **Dekripsi lokal.** Dompet mengunduh blok ringkas dan mencoba mendekripsi setiap output terlindungi menggunakan kuncinya sendiri. Output yang berhasil didekripsi adalah pembayaran untuk dompet tersebut. Proses ini disebut dekripsi percobaan.
3. **Pencatatan lokal.** Untuk membelanjakan sebuah note, dompet juga menyimpan witness, yaitu proof bahwa note tersebut berada di pohon komitmen. Memastikan witness selalu terbaru merupakan bagian dari pekerjaan penyinkronan.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Blok ringkas pun perlu waktu untuk diproses, terutama saat blok memuat banyak transaksi. Setiap metode di bawah ini menawarkan cara berbeda untuk mengurangi waktu tunggu tersebut. Lihat [Node Lightwallet](/zcash-tech/lightwallet-nodes) untuk informasi tentang sisi server.

## Sekilas tentang pendekatan

| Pendekatan | Gagasan utama | Digunakan di | Status |
|---|---|---|---|
| Pemindaian nonlinier dan pembelanjaan sebelum penyinkronan | Pindai rentang yang paling mungkin memuat note yang dapat dibelanjakan terlebih dahulu | Zcash Android SDK (fitur eksperimental), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync telah dirilis; fitur SDK masih dalam pengembangan menurut README-nya |
| Slipstream | Pengambilan blok secara paralel, pohon komitmen jarang, dan persistensi write-behind | Dirilis oleh Znewco, perusahaan di balik Zodl (AGPL-3.0) | Telah dirilis; tolok ukur dilaporkan sendiri |
| Warp Sync | Dekripsi percobaan yang diimplementasikan ulang, pembaruan witness yang lebih hemat, dan filter spam di sisi server | Ywallet, dan Zkool ("Warp Sync 2") | Ywallet tidak lagi dipelihara; klaim Zkool berasal dari pihaknya sendiri |
| Blaze Sync | Pindai mundur dari blok terbaru dan jalankan tahap penyinkronan secara paralel | Zecwallet | Historis: pemeliharanya mundur pada 2022 |
| DAGSync | Ikuti rantai pembelanjaan dari note yang diketahui menuju note terkini yang belum dibelanjakan | Proposal oleh Jack Grigg (str4d), Juli 2022 | Proposal; belum dipastikan telah dirilis |
| Pengambilan data oblivious | Ambil hanya data Anda sendiri sambil menyembunyikan apa yang Anda minta | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Riset |

## Pembelanjaan sebelum penyinkronan dan pemindaian nonlinier

Pembelanjaan sebelum penyinkronan memungkinkan Anda membelanjakan dana segera setelah membuka dompet, tanpa menunggu penyinkronan penuh. Cara kerjanya adalah dengan memindai blok dalam urutan nonlinier. Alih-alih memproses blockchain dari yang paling lama ke yang terbaru, dompet memindai beberapa rentang, biasanya mencari transaksi terbaru sementara blok yang lebih lama masih diunduh. Jika menemukan note terbaru yang belum dibelanjakan, note tersebut dapat langsung dibelanjakan. Konsekuensinya adalah penggunaan memori dan daya pemrosesan yang sedikit lebih besar.

README Zcash Android SDK mencantumkan algoritme "Spend-before-Sync" sebagai salah satu fitur eksperimentalnya, menyatakan bahwa pemroses blok ringkasnya menangani blok dari server lightwalletd dalam urutan nonlinier, dan menyebutkan bahwa fitur tersebut masih dalam pengembangan. README yang sama juga memuat pemberitahuan akhir dukungan yang menyebut versi 4.0.0 sebagai rilis terakhir SDK tersebut, jadi periksa SDK mana yang digunakan dompet Anda.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) adalah implementasi gagasan tersebut yang telah dirilis. Crate-nya memberikan prioritas pada rentang blok dan memindai rentang dengan prioritas tertinggi terlebih dahulu, serta dapat dijeda dan dilanjutkan.

## Slipstream

Slipstream adalah mesin penyinkronan sumber terbuka untuk dompet ringan Zcash, ditulis dalam Rust dan dipelihara oleh Znewco, Inc. (Zcash Open Development Lab) di bawah organisasi zodl-inc pada GitHub. Mesin ini menyerahkan kriptografi dan logika dompet kepada crate librustzcash yang tidak dimodifikasi, sementara menangani orkestrasi: pengambilan blok secara paralel, pohon komitmen jarang, persistensi write-behind, mengikuti tip, dan kebijakan transportasi Tor. README-nya menyatakan bahwa mesin ini menghasilkan basis data dompet yang sama dengan jalur referensi.

README tersebut menyertakan tolok ukur dari satu dompet pada empat perangkat. Untuk MacBook Pro dengan chip M4, waktu penyinkronan yang dilaporkan sekitar 20 detik, dibandingkan dengan 22 menit 30 detik menggunakan SDK referensi. Pada iPad 2016, waktunya 4 menit 43 detik, dibandingkan dengan 1 jam 4 menit. Angka-angka ini merupakan pengukuran dari proyek itu sendiri, bukan pengujian independen, dan bergantung pada dompet serta perangkat yang digunakan. Lisensi proyek ini adalah AGPL-3.0-only, dengan lisensi komersial yang tersedia.

Secara terpisah, newsletter ZecHub tertanggal 25 Juni 2026 melaporkan bahwa Zodl 3.6.0 menyinkronkan dompet baru dari tip blockchain terkini dan melewatkan pemindaian yang tidak diperlukan.

## Warp Sync

Warp adalah mesin penyinkronan dari developer Ywallet, Hanh, yang diumumkan dalam akses awal di Zcash Community Forum pada 6 September 2024 untuk menggantikan mesin di Ywallet. Menurut unggahan tersebut, Warp mengimplementasikan ulang dekripsi percobaan, berhenti mengirim dan melakukan hashing pada komitmen note spam hanya untuk memperbarui witness, serta menggunakan filter spam di sisi server yang membuang transaksi dengan lebih dari 32 output. Warp juga membagi rentang blok yang berat menjadi bagian-bagian lebih kecil.

Dalam pengujian penulis sendiri, dompet disinkronkan sejak aktivasi Sapling dalam waktu sekitar 5 menit pada Mac Air M1 dengan server lokal, dibandingkan dengan 1 jam 26 menit tanpa filter spam. Seorang pengguna forum melaporkan waktu sekitar 8 menit pada Intel i7 dengan server jarak jauh. Dalam pengujian tersebut, filter juga keliru membuang 7 transaksi, yang menunjukkan kompromi dari penggunaan pemfilteran. Angka-angka ini berasal dari developer dan seorang pengguna, bukan dari tolok ukur independen. Lihat [utas forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) dan [Warp Sync](https://ywallet.app/warp/).

> Ywallet tidak lagi dipelihara dan tidak akan diperbarui untuk Ironwood, jadi aplikasi ini bukan dompet yang sebaiknya Anda pasang saat ini. Penerusnya adalah Zkool, yang menyebut dirinya sebagai penerus Ywallet dan menyatakan bahwa aplikasi ini menggunakan "Warp Sync 2" untuk menyinkronkan data. Klaim kecepatan tersebut berasal dari developernya sendiri.

## Blaze Sync

Dikembangkan oleh tim Zecwallet, Blaze Sync memindai blockchain secara mundur, dimulai dari blok terbaru. Dengan begitu, dompet dapat menemukan note yang sudah dibelanjakan sebelum note yang diterima, serta menyediakan note yang belum dibelanjakan tanpa menunggu penyinkronan penuh. Blaze Sync juga memisahkan tahap-tahap penyinkronan (mengunduh blok, dekripsi percobaan, dan memperbarui witness) lalu menjalankannya secara paralel. Cara ini menggunakan lebih banyak memori dan CPU demi kecepatan. Pendekatan ini bersifat historis: pada Mei 2022, pemelihara Zecwallet mengumumkan bahwa ia akan mundur dan menyatakan bahwa dompet tersebut akan dihentikan dalam enam bulan berikutnya jika tidak ada tim baru ([utas forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Fork komunitas muncul di bawah organisasi zingolabs pada Juni 2022.

## DAGSync

DAGSync adalah algoritme penyinkronan dompet yang diusulkan oleh Jack Grigg (str4d) pada 20 Juli 2022. Transaksi dompet membentuk graf asiklik berarah (DAG): dana mengalir dari transaksi sumber melalui pembelanjaan menuju note yang belum dibelanjakan. Alih-alih memindai blockchain secara linier, DAGSync mengikuti rantai pembelanjaan tersebut dari note yang diketahui menuju note dompet terkini yang belum dibelanjakan, menggunakan dekripsi terarah. Tujuannya adalah memberikan batas bawah saldo yang dapat dibelanjakan lebih cepat, lalu memastikan saldo penuh setelahnya. Saat dipublikasikan, unggahan tersebut menyatakan bahwa tim inti ECC sedang mengerjakan implementasinya dalam crate Zcash Rust. Unggahan tersebut tidak menyebutkan apakah algoritme ini telah dirilis, dan halaman ini tidak dapat memastikannya. Lihat [unggahan asli](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Apakah blok 25 detik memperlambat penyinkronan?

NU7 mengurangi waktu blok target dari 75 menjadi 25 detik, sehingga dompet melihat blok tiga kali lebih banyak. Tolok ukur komunitas yang dipublikasikan untuk proposal 25 detik mengukur waktu pemindaian di Swift SDK Zodl (v0.18.1-beta) pada simulator iPhone 17, menggunakan lightwalletd tiruan dengan transaksi mainnet sungguhan. Dengan jumlah tindakan Orchard yang sama, peningkatan jumlah blok tiga kali lipat menambah sekitar 18 milidetik (sekitar 2%) pada waktu pemindaian. Penulis menyimpulkan bahwa biaya pemindaian mengikuti jumlah tindakan, bukan jumlah blok. Penulis turut menulis proposal tersebut, melakukan pengujian pada simulator dan bukan perangkat keras sungguhan, serta tidak mengukur waktu pengunduhan, jadi anggap hasil ini terbatas ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Selain pemindaian yang lebih cepat

Pemindaian yang lebih cepat tetap berarti dompet memproses banyak data. Dua bidang penelitian berupaya menghindari hal tersebut.

- **Pengambilan data oblivious.** Zcash Foundation telah meneliti [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) untuk mengetahui apakah metode ini dapat mengatasi masalah performa terbaru yang dialami pengguna dompet. [Pengambilan informasi privat](/zcash-tech/private-information-retrieval) memungkinkan dompet mengambil suatu item tanpa memberi tahu server item mana yang diminta.
- **Memindahkan detail pembayaran ke luar blockchain.** [Project Tachyon](/zcash-tech/project-tachyon) adalah proposal untuk berhenti menggunakan blockchain guna mengirimkan rahasia pembayaran, sehingga dompet tidak perlu melakukan dekripsi percobaan. Proposal ini belum aktif.

Unggahan Zcash Security tentang [pesan privat yang skalabel](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) membahas masalah yang sama. Beberapa dompet juga mengunduh semua data memo, kecuali data yang terkait dengan suatu alamat, sehingga privasi meningkat dengan konsekuensi penggunaan sumber daya tambahan.

## Kesalahan umum

- **Mengira server mengetahui saldo Anda.** Server hanya mengirimkan blok ringkas. Dompet Anda mendekripsi dan menafsirkannya secara lokal menggunakan kunci Anda sendiri.
- **Menghentikan penyinkronan terlalu dini.** Beberapa metode menyediakan dana terbaru yang dapat dibelanjakan sebelum penyinkronan selesai, tetapi riwayat lama dan note mungkin masih dalam proses.
- **Membandingkan penyinkronan Zcash dengan penyinkronan blockchain transparan.** Jalur yang lebih lambat bisa menjadi konsekuensi dari mempertahankan privasi. Dompet melakukan pekerjaan yang akan dilakukan server koin publik dengan membaca akun Anda secara terbuka.

## Pertanyaan umum

<FaqItem q="Why does my wallet take so long to sync?">

Dompet harus mencoba mendekripsi output terlindungi itu sendiri, dan banyaknya pekerjaan bergantung pada ukuran blockchain, bukan jumlah pembayaran yang Anda terima. Dompet yang sudah lama tidak dibuka memiliki lebih banyak data yang harus dikejar.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Tidak. Server mengirimkan blok ringkas dan tidak melihat output mana yang berhasil didekripsi untuk Anda. Informasi yang masih dapat diamati server dompet ringan dibahas di halaman [Node Lightwallet](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Pada dompet yang memindai secara nonlinier, ya, untuk note yang sudah ditemukan oleh dompet. Riwayat yang lebih lama mungkin masih dimuat.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Beberapa tim sedang mengerjakannya, dan beberapa di antaranya menerbitkan tolok ukur, tetapi angka-angka tersebut berasal dari proyek masing-masing. Pendekatan yang sama sekali menghindari pemindaian, seperti pengambilan data oblivious dan Tachyon, masih berupa riset atau proposal dan belum aktif.

</FaqItem>

## Halaman terkait

- [Node Lightwallet](/zcash-tech/lightwallet-nodes) - infrastruktur lightwalletd yang diandalkan dompet ringan
- [Viewing Keys](/zcash-tech/viewing-keys) - kunci yang digunakan dompet untuk mendeteksi dan mendekripsi note miliknya
- [Pepper Sync](/zcash-tech/pepper-sync) - mesin penyinkronan Zingo yang menggunakan pemindaian nonlinier
- [Pengambilan Informasi Privat](/zcash-tech/private-information-retrieval) - mengambil data tanpa mengungkapkan apa yang Anda minta
- [Project Tachyon](/zcash-tech/project-tachyon) - proposal untuk menghapus dekripsi percobaan
- [FROST](/zcash-tech/frost) - otoritas penandatanganan terdistribusi untuk ZEC terlindungi

## Sumber

- [Slipstream di GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Dompet Zcash yang memahami graf](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Uang privat yang skalabel membutuhkan pesan privat yang skalabel](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
