# Zcash Perpustakaan

Glosarium lengkap berisi istilah, konsep, dan sumber daya penting yang berkaitan dengan Zcash. Ini adalah perpustakaan terpadu untuk mencari istilah dari catatan rilis, utas forum, atau catatan perubahan dompet.

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| Istilah | Definisi |
|------|-----------|
| Aksi | Alih-alih membuat beberapa proof terpisah untuk setiap Spend dan Output, protokol Orchard menggabungkannya menjadi satu Aksi. |
| Alamat | Zcash memiliki alamat Terlindungi (zaddr) dan Transparan (taddr). Alamat terpadu (UA) menggabungkan beberapa jenis penerima agar dompet pengirim dapat memilih jenis yang paling sesuai dan didukung oleh kedua belah pihak. Ditentukan dalam [ZIP 316](https://zips.z.cash/zip-0316). [Alamat terpadu](/zcash-tech/unified-addresses) |
| Panggilan Arborist | Panggilan dua mingguan yang membahas pembaruan pengembangan protokol dan riset Zcash. Diselenggarakan di Forum Komunitas Zcash dan Discord. [Catatan Rapat](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Pengumuman Forum](https://forum.zcashcommunity.com) |
| Pelindungan otomatis | Memungkinkan pengguna (lebih tepatnya, dompet mereka) memindahkan dana secara otomatis dari alamat transparan ke pool ZEC terlindungi terbaru. |

## B

| Istilah | Definisi |
|------|-----------|
| Benchmarking | Penambang dapat mengirimkan metrik efisiensi berbagai perangkat keras yang digunakan untuk menambang Zcash. [Lihat di sini](https://zcashbenchmarks.info) |
| Blok | Blok adalah catatan dalam blockchain Zcash yang berisi sekumpulan transaksi yang dikirim melalui jaringan. Rata-rata, blok baru ditambahkan ke blockchain kira-kira setiap 25 detik (75 detik sebelum NU7 diaktifkan pada November 2026). |
| Penjelajah Blok | Alat daring untuk melihat semua transaksi terdahulu maupun terkini di blockchain. [Zcash Penjelajah Blok](https://zcashexplorer.app/) |
| Blog | [ZODL Blog (sebelumnya Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation Blog](https://zfnd.org/blog/) / [ZecHub Newsletter](https://zechub.substack.com/) |
| Blossom | Peningkatan Jaringan Besar ke-3 untuk Zcash. [Info selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| Istilah | Definisi |
|------|-----------|
| Canopy | Peningkatan Jaringan Besar ke-5 untuk Zcash. [Info selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Skema Komitmen | Memungkinkan pihak yang membuat komitmen untuk berkomitmen pada polinomial dengan string pendek yang dapat digunakan verifier untuk mengonfirmasi evaluasi yang diklaim atas polinomial tersebut. Berguna untuk mengurangi biaya komunikasi dalam protokol Zcash. |
| Komunitas | [Forum Komunitas Resmi Zcash](https://forum.zcashcommunity.com) / [Zcash Komunitas Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash R&D Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Rancangan konsensus hibrida yang diusulkan, yang akan menjalankan proof of stake bersama proof of work Zcash yang sudah ada. Shielded Labs memimpin pekerjaan ini dan menjalankan jaringan uji, yaitu Feature Net, dari repositori `crosslink_monolith`. Repositori prototipe `zebra-crosslink` sebelumnya dihentikan pada November 2026. Saat ini, Crosslink bukan bagian dari Zcash. Protokol [Crosslink](/zcash-tech/crosslink-protocol) |
| CrossPay | Fitur di dompet ZODL yang memungkinkan Anda membelanjakan ZEC terlindungi, sementara penerima dibayar menggunakan aset dan chain yang mereka pilih. Transaksi ini dirutekan melalui NEAR Intents, bukan melalui exchange terpusat. |
| Cypherpunk Zero | Semesta kreatif dan kolaborasi antara ECC, ilustrator Stranger Wolf, Mighty Jaxx, dan sejumlah mitra ekosistem terpilih. [Cypherpunk Zero Social](https://x.com/cypherpunkZero) / [OpenSea Koleksi](https://opensea.io/collection/cypherpunk-zero) |

## D

| Istilah | Definisi |
|------|-----------|
| DeFi | Proyek yang mengintegrasikan ZEC dengan DeFi: [Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| Membuka pelindungan | Merujuk pada transaksi yang dikirim dari zaddr (alamat terlindungi) ke taddr (alamat transparan). Asal transaksi tidak terlihat, tetapi dananya masuk ke pool nilai yang dapat dilihat publik. |
| Sumber Daya Developer | [Sumber Daya Developer](https://www.zcashcommunity.com/developers/) |
| Dokumentasi | [Dokumentasi Resmi](https://zcash.readthedocs.io/en/latest/) |

## E

| Istilah | Definisi |
|------|-----------|
| ECC | Electric Coin Company, tim yang meluncurkan protokol Zcash, sebelumnya dikenal sebagai Zcash Company. Seluruh tim engineering-nya mengundurkan diri pada Januari 2026 setelah sengketa tata kelola dengan dewan Bootstrap, lalu membentuk ZODL. |
| ECDSA | Elliptic Curve Digital Signature Algorithm adalah skema tanda tangan digital yang aman secara kriptografis. Algoritme penandatanganan/verifikasi ECDSA bergantung pada perkalian titik kurva eliptik. |
| Edukasi | Video berorientasi pembelajaran yang menjelaskan Zcash [di sini](https://www.zcashcommunity.com/zcash-education/) |
| Memo Terenkripsi | Kolom tambahan untuk transaksi yang dikirim ke alamat terlindungi dan dapat dilihat oleh penerima pembayaran. Memo terenkripsi hanya dapat dilihat oleh pengirim dan penerima. |
| Equihash | Algoritme penambangan proof-of-work yang berorientasi pada memori dan digunakan di Zcash. |
| Acara | Kalender acara terkait Zcash dapat dilihat di [Luma](https://luma.com/zcash) dan [Zcash Foundation](https://zfnd.org/zf-events/) |
| Exchange | [Daftar Exchange yang Mendukung Zcash](https://z.cash/exchanges/) |

## F

| Istilah | Definisi |
|------|-----------|
| Fiat-Shamir | Teknik untuk mengambil proof pengetahuan interaktif dan membuat tanda tangan digital berdasarkan proof tersebut. Dengan cara ini, fakta tertentu (misalnya, pengetahuan tentang suatu rahasia) dapat dibuktikan secara publik tanpa mengungkapkan informasi yang mendasarinya. |
| Verifikasi Formal | Membuktikan secara matematis bahwa suatu sistem berperilaku persis seperti yang ditentukan, bukan hanya mengandalkan pengujian. Sirkuit Action Ironwood diverifikasi dengan cara ini oleh kontributor dari zkSecurity dan ZODL menggunakan pembukti teorema Lean, untuk menunjukkan tidak adanya bug soundness. |
| Imbalan Pendiri | Bagian awal sebesar 20 persen dari setiap imbalan blok yang diberikan kepada para pendiri, ECC dan Zcash Foundation. Imbalan ini berakhir saat halving pertama pada November 2020 dan digantikan oleh Dana Developer, yang saat ini terdiri dari bagian Zcash Community Grants dan Deferred Dev Fund Lockbox (lihat NU6). |
| Free2Z | Alat untuk konten anonim dan donasi privat yang didukung oleh Zcash. [Free2Z](https://free2z.com) |
| FROST | Skema tanda tangan ambang Schnorr yang dioptimalkan untuk putaran fleksibel. [Makalah Riset](https://eprint.iacr.org/2020/852) |

## G

| Istilah | Definisi |
|------|-----------|
| Tata Kelola | Keputusan dari proses ZIP dicatat dalam spesifikasi Zcash, serta dalam perangkat lunak yang menjalankan jaringan. Perubahan diratifikasi secara on-chain ketika mayoritas jaringan mengadopsi peningkatan tersebut dan konsensus tetap terjaga. [Riwayat Protokol Lengkap](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Istilah | Definisi |
|------|-----------|
| Halo | Memungkinkan peningkatan sirkuit tanpa memerlukan trusted setup, sehingga protokol terlindungi Zcash lebih tangkas untuk peningkatan dan perluasan di masa mendatang. [Penjelasan Teknis](https://z.cash/learn/what-is-halo-for-zcash/) |
| Dompet HD | Dompet deterministik hierarkis menghasilkan serangkaian pasangan kunci dari satu seed, sehingga memberikan kemudahan dan kemudahan pengelolaan, serta keamanan tingkat tinggi. |
| Heartwood | Peningkatan Jaringan Besar ke-4 untuk Zcash. [Info selengkapnya](https://z.cash/upgrade/heartwood/) |

## I

| Istilah | Definisi |
|------|-----------|
| Indeks | Indeks ZCX milik CoinDesk menunjukkan kurs spot real-time yang setara dengan USD untuk Zcash. [Indeks Harga](https://www.coindesk.com/indices/zcx/) |
| Integrasi | Anda dapat menerima Zcash payments melalui sejumlah penyedia pihak ketiga. [Pemroses Pembayaran](/using-zcash/payment-processors) |
| Sistem Proof Interaktif | Mesin abstrak yang memodelkan komputasi sebagai pertukaran pesan antara dua pihak: Prover dan Verifier. |
| Investasi | Tersedia sejumlah pilihan finansial bagi investor institusional atau family office yang ingin memperoleh eksposur terhadap Zcash. [Daftar lengkap](https://z.cash/investors/) |
| Ironwood | Peningkatan jaringan NU6.3, aktif di mainnet sejak blok 3.428.143 pada 28 Juli 2026. Ironwood menambahkan pool terlindungi baru yang dibangun di atas sirkuit Orchard yang telah diperbaiki, serta menutup pool Orchard asli, sehingga siapa pun dapat memeriksa bahwa jumlah suplai yang beredar sesuai dengan catatan. Aturan konsensusnya ditentukan dalam [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Istilah | Definisi |
|------|-----------|
| JubJub | Kurva eliptik yang dirancang agar dapat diimplementasikan secara efisien dalam sirkuit zk-SNARK. |

## K

| Istilah | Definisi |
|------|-----------|
| Dompet Keystone | Dompet perangkat keras air-gapped dengan dukungan native Zcash (terlindungi Orchard), kompatibel dengan ZODL untuk penandatanganan offline. [Keystone](https://keyst.one) |

## L

| Istilah | Definisi |
|------|-----------|
| Layer-1 | Merujuk pada jaringan dasar beserta infrastruktur yang mendasarinya. Blockchain Layer-1 dapat memvalidasi dan memfinalisasi transaksi tanpa memerlukan jaringan lain. Zcash adalah blockchain L1. |
| librustzcash | Workspace Rust yang berisi semua crate dan dependensi untuk bekerja dengan Zcash. [repositori](https://github.com/zcash/librustzcash) |
| lightwalletd | Server stateless yang menyediakan informasi blockchain kepada light client. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| Istilah | Definisi |
|------|-----------|
| Metrik | Metrik jaringan tersedia [di sini](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadata | Data yang dihasilkan bersama transaksi Zcash milik pengguna. Data ini dapat mencakup tinggi blok, versi transaksi, atau tinggi kedaluwarsa, dan sebagainya. |
| SDK Seluler | SDK ringan yang menghubungkan Android ke Zcash, sehingga aplikasi Android pihak ketiga dapat mengirim dan menerima transaksi terlindungi. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Penambangan | Proses ketika node dalam jaringan Zcash bersaing di setiap blok dengan melakukan perhitungan matematis yang rumit untuk menemukan solusi berdasarkan tingkat kesulitan yang menyesuaikan secara otomatis. [Panduan](https://z.cash/mining-zcash/) |
| Tanda Tangan Multisignature | Alamat yang memerlukan tanda tangan dari beberapa kunci privat untuk membelanjakan dana. Skrip multisig native hanya berfungsi dengan alamat transparan. Penandatanganan ambang terlindungi sedang dikembangkan bersama FROST. |

## N

| Istilah | Definisi |
|------|-----------|
| Mekanisme Keberlanjutan Jaringan (NSM) | Proposal dari Shielded Labs untuk membakar sebagian biaya transaksi agar anggaran keamanan jangka panjang protokol tidak sepenuhnya bergantung pada penerbitan. Ditentukan dalam ZIP 234, sedang ditinjau pada 2026. |
| Nighthawk | Dompet seluler Zcash terdahulu dari Nighthawk Apps. Dompet Zcash-nya tidak lagi dipelihara, dan Nighthawk Wallet 3.0 dibuat untuk DarkFi. Untuk memindahkan dana dari seed Nighthawk lama, lihat [Memulihkan Dana](/using-zcash/recovering-funds). |
| Dompet Noir | Dompet ekstensi browser Zcash yang didukung oleh Zcash Community Grants, dibuat untuk menghubungkan ZEC terlindungi secara langsung ke aplikasi browser, tanpa perlu mengandalkan kode QR dan transfer manual. [zknoir.com](https://www.zknoir.com/) |
| NU5 | Peningkatan Jaringan Besar ke-6 untuk Zcash, yang memperkenalkan pool terlindungi Orchard dan Alamat Terpadu. [Info selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Peningkatan Jaringan Besar ke-7 untuk Zcash, yang menyesuaikan subsidi blok untuk mendanai program Zcash Community Grants dan Deferred Dev Fund Lockbox. Diaktifkan pada akhir 2024. [Info selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Peningkatan jaringan setelah Ironwood, diaktifkan di mainnet pada tinggi 3.543.405 tanggal 6 November 2026 (UTC). Berdasarkan [ZIP 259](https://zips.z.cash/zip-0259), peningkatan ini menghadirkan blok 25 detik (ZIP 218), Mekanisme Keberlanjutan Jaringan dengan daur ulang biaya (ZIP 235 dan 237), serta mengakhiri transaksi versi 4, sehingga dana Sprout tidak dapat dibelanjakan (ZIP 2003). Peningkatan ini tidak menambahkan format transaksi baru; Tachyon dan Aset Terlindungi Zcash bukan bagian darinya. |

## O

| Istilah | Definisi |
|------|-----------|
| Sinkronisasi Oblivious | Metode yang sedang dikembangkan dalam Project Tachyon, yang memungkinkan dompet meminta data yang dibutuhkan dari server yang tidak tepercaya tanpa mengungkapkan note mana yang ditanyakan. Server tidak pernah mengetahui nullifier Anda karena protokol membuatnya berubah dengan cara yang tidak dapat ditautkan. [Uraian](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | Pool terlindungi yang diperkenalkan di NU5. Ironwood menutupnya setelah bug soundness ditemukan, sehingga Anda tidak dapat lagi mengirim atau menerima di dalam Orchard. Dana hanya dapat keluar melalui turnstile. [Pool terlindungi](/using-zcash/shielded-pools) |
| Overwinter | Peningkatan Jaringan pertama untuk Zcash. [Info selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Istilah | Definisi |
|------|-----------|
| Pembayaran | Zcash dapat digunakan untuk pembelian sehari-hari melalui berbagai penyedia pembayaran. [Aplikasi Pembayaran](https://z.cash/pay-with-zcash/) |
| PCD (Data Pembawa Proof) | Primitif yang memungkinkan data dibawa bersama proof kebenarannya sendiri, sehingga penggabungan data juga menggabungkan proof-nya. Project Tachyon membangun ulang protokol terlindungi berdasarkan PCD, sehingga setiap dompet membawa proof rekursif bahwa saldonya sendiri benar, alih-alih memindai ulang chain. Implementasi Zcash adalah [Ragu](https://github.com/tachyon-zcash/ragu), yang mengikuti Halo dan tidak memerlukan trusted setup. |
| Jaringan Peer-to-Peer | Jaringan P2P didasarkan pada konsep desentralisasi. Jaringan ini merupakan arsitektur dasar teknologi blockchain. |
| PIR (Pengambilan Informasi Privat) | Teknik yang memungkinkan Anda mengambil data dari server tanpa membuat server mengetahui data mana yang Anda minta. Teknik ini sedang aktif diteliti untuk Zcash sebagai cara bagi dompet ringan untuk mengambil data yang dibutuhkan tanpa membocorkan apa yang dicari. |
| Podcast | [Radiolab (Zcash Ceremony)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast en Español](https://www.youtube.com/@ZcastEsp) |

## Q

| Istilah | Definisi |
|------|-----------|
| Kode QR | Kode yang dapat dibaca mesin dan digunakan untuk mengodekan alamat Zcash agar mudah dipindai. Unified Address (UA) biasanya dibagikan melalui kode QR di dompet Zcash modern. |
| Kemampuan Pemulihan Kuantum | Sifat catatan Ironwood, yang ditetapkan dalam [ZIP 2005](https://zips.z.cash/zip-2005), yang menjaga agar catatan on-chain suatu koin tetap dapat dipulihkan jika komputer kuantum di masa depan memecahkan kriptografi yang melindunginya saat ini. Ini merupakan jalur pemulihan, bukan ketahanan terhadap kuantum, dan berlaku untuk catatan Ironwood, bukan dana Sprout, Sapling, atau Orchard yang sudah ada. |

## R

| Istilah | Definisi |
|------|-----------|
| Frasa Pemulihan | Rangkaian 12 atau 24 kata yang digunakan untuk mencadangkan dan memulihkan dompet. Di Zcash, frasa ini menghasilkan kembali spending key dan viewing key, sehingga sangat penting untuk pemulihan dana dan keamanan. |

## S

| Istilah | Definisi |
|------|-----------|
| Sapling | Peningkatan jaringan besar yang memperkenalkan peningkatan efisiensi signifikan untuk transaksi terlindungi dan membuka jalan bagi adopsi seluler. Diaktifkan pada blok 419200. |
| Pengungkapan Selektif | Memungkinkan pemilik alamat terlindungi membagikan viewing key atau pengungkapan pembayaran secara selektif kepada pihak ketiga, sekaligus menjaga data tetap privat dari semua pihak lainnya. |
| Alamat Terlindungi | Disebut juga zaddr. Diawali dengan z. Menyembunyikan pengirim, penerima, jumlah, dan memo menggunakan zk-SNARKs. |
| Shielded Labs | Organisasi independen yang mengerjakan ekonomi protokol Zcash dan konsensus. Saat ini memimpin Crosslink dan Mekanisme Keberlanjutan Jaringan. [GitHub](https://github.com/ShieldedLabs) |
| Transaksi Terlindungi | Transaksi yang hanya berlangsung antara alamat terlindungi. Sepenuhnya privat di blockchain. |
| Sol/s | Solusi per detik — mengukur kinerja penambangan Equihash. |
| Spending Key | Kunci privat yang memungkinkan pengeluaran dari alamat terlindungi (juga memungkinkan Anda melihat saldo dan riwayat). |
| Sprout | Versi protokol terlindungi yang asli dari Zcash (diluncurkan pada 2016). |

## T

| Istilah | Definisi |
|------|-----------|
| Tachyon | Program penskalaan Zcash. Ini bukan bagian dari NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) dan tidak memiliki tanggal aktivasi. Program ini mengalihkan dompet dari pemindaian setiap blok menuju status dompet yang membawa proof, sinkronisasi oblivious, dan status node yang dapat dipangkas, dengan sasaran throughput terlindungi hingga ribuan transaksi per detik. [Situs proyek](https://tachyon.z.cash/overview/) |
| TAZ | Zcash testnet (mata uang uji tanpa nilai). |
| Testnet | Blockchain terpisah untuk menguji peningkatan dan fitur sebelum diterapkan di mainnet. |
| Lapisan Finalitas Tambahan (TFL) | Riset untuk menambahkan lapisan finalitas di belakang rantai proof-of-work Zcash agar blok terbaru dapat difinalisasi tanpa menggantikan penambangan. Crosslink adalah rancangan yang dihasilkan dari riset tersebut. |
| Transaksi | Pembayaran antar pengguna yang dikirimkan ke jaringan dan pada akhirnya dikonfirmasi dalam sebuah blok. |
| Kedaluwarsa Transaksi | Batas tinggi blok yang menentukan kapan pembayaran yang belum ditambang dapat dimasukkan. Pembayaran biasa dengan tinggi kedaluwarsa bukan nol N dapat ditambang di blok N atau sebelumnya, tetapi tidak di N+1. Tinggi 0 menonaktifkan kedaluwarsa. Ini bukan pengatur waktu pengembalian dana otomatis. [ZIP 203](https://zips.z.cash/zip-0203) |
| Biaya Transaksi | Biaya default adalah 0.0001 ZEC. Biaya yang lebih tinggi mendapat prioritas; biaya yang sangat rendah dapat menyebabkan keterlambatan atau kedaluwarsa. |
| Alamat Transparan | Disebut juga taddr. Diawali dengan t. Sepenuhnya publik (seperti Bitcoin). |
| Transaksi Transparan | Transaksi yang hanya berlangsung antara alamat transparan — semuanya terlihat oleh publik. |
| Turnstile | Aturan akuntansi yang melacak jumlah nilai yang masuk dan keluar dari setiap pool terlindungi, sehingga tidak ada pool yang dapat mengeluarkan lebih banyak daripada jumlah yang masuk ke dalamnya. Digunakan pada setiap peralihan pool dalam riwayat Zcash, dan saat ini melindungi migrasi dari Orchard ke Ironwood. [Info selengkapnya](/zcash-tech/the-turnstile) |

## U

| Istilah | Definisi |
|------|-----------|
| Unified Address | Format alamat modern (diperkenalkan dalam NU5) yang mendukung pembayaran transparan dan terlindungi dalam satu string. |
| Aktivasi Peningkatan | Tinggi blok tertentu saat suatu peningkatan jaringan (misalnya NU5, NU6) diaktifkan secara otomatis. |

## V

| Istilah | Definisi |
|------|-----------|
| Viewing Key | Kunci privat yang memungkinkan Anda melihat saldo dan riwayat transaksi suatu alamat terlindungi tanpa dapat membelanjakan dananya. |

## W

| Istilah | Definisi |
|------|-----------|
| Dompet | Perangkat lunak atau perangkat keras yang menyimpan kunci privat dan memungkinkan Anda mengirim/menerima ZEC. Dompet aktif mencakup ZODL (iOS/Android), Zingo! (seluler/desktop), Zkool (seluler/desktop), Zallet (dompet full node, dalam versi beta), dan Keystone (perangkat keras). Untuk daftar lengkap, lihat [Zcash Dompet Ekosistem](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | SDK JavaScript pertama untuk Zcash, dibuat oleh ChainSafe untuk lingkungan browser. SDK ini menjadi dasar bagi snap Shielded Wallet Zcash yang menghadirkan ZEC terlindungi ke MetaMask. |

## X

| Istilah | Definisi |
|------|-----------|

## Y

| Istilah | Definisi |
|------|-----------|
| YWallet | Dompet Zcash yang berfokus pada privasi dan mendukung Orchard, Sapling, serta alamat transparan, dan dikenal karena sinkronisasinya yang cepat. Tidak lagi dipelihara: developernya telah mengonfirmasi bahwa dompet ini tidak akan diperbarui untuk Ironwood, sehingga tidak lagi dapat mengikuti jaringan. Zkool, yang dibuat oleh developer yang sama, adalah penerusnya yang masih dipelihara. |

## Z

| Istilah | Definisi |
|------|-----------|
| Zcash | Mata uang kripto yang berfokus pada privasi dan menggunakan zk-SNARKs. Mendukung pembayaran transparan (bergaya Bitcoin) dan pembayaran yang sepenuhnya terlindungi. |
| Zcash Foundation | Organisasi nirlaba independen yang mendukung ekosistem Zcash, mendanai pengembangan, dan mempromosikan privasi. |
| Jaringan Zcash | Jaringan peer-to-peer yang terdiri atas node yang memvalidasi transaksi dan memelihara blockchain. |
| ZEC | Kode mata uang resmi untuk Zcash. |
| Stack Z3 | Tiga program yang bersama-sama menggantikan zcashd: Zebra untuk node, Zaino untuk pengindeksan, Zallet untuk dompet. [Stack Z3](/zcash-tech/z3-stack) |
| Zerocash | Protokol akademis (2014) yang menjadi dasar Zcash. |
| Zaino | Pengindeks yang menyajikan data dompet dari node Zebra, ditulis dalam Rust oleh Zingo Labs. Pengindeks ini mengambil alih pekerjaan pengindeksan yang sebelumnya dilakukan zcashd untuk dompet light. [Zaino](/zcash-tech/zaino) |
| Zakura | Full node Zcash terpisah yang dibuat untuk skala besar, dipimpin oleh Sean Bowe dan Dev Ojha. Node ini melakukan sinkronisasi lebih cepat, memangkas blok secara native, dan dapat menjalankan zcashd di atasnya untuk perangkat lunak yang masih bergantung padanya. [Zakura node](/zcash-tech/zakura-node) |
| Zallet | Dompet yang menggantikan dompet zcashd. Pindahkan `wallet.dat` yang sudah ada, alih-alih memulai dari awal. [Zallet](/zcash-tech/zallet) dan referensi cepat [Zallet](/using-zcash/zallet-quick-reference-guide) |
| Zebra | Full node yang menggantikan zcashd, dipelihara oleh Zcash Foundation. Jalankan node ini jika Anda memerlukan node validator. [Zebra full node](/zcash-tech/zebra-full-node) |
| zcashd | Full node dan dompet Zcash yang asli, kini sudah dihentikan. Versi 6.20.0 menonaktifkan dirinya sendiri pada blok 3417100 tanggal 18 Juli 2026 dan tidak pernah mendukung NU6.3. Jalankan stack Z3 atau Zakura sebagai gantinya. [Panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Usulan Peningkatan Zcash — proses tata kelola komunitas yang digunakan untuk mengusulkan dan meratifikasi perubahan protokol. [ZIP Repositori](https://github.com/zcash/zips) |
| ZODL | Laboratorium Pengembangan Terbuka Zcash. Organisasi independen yang didirikan pada awal 2026 oleh Josh Swihart dan mantan tim engineering Electric Coin Company setelah mereka mengundurkan diri akibat perselisihan tata kelola dengan Bootstrap. Organisasi ini menggalang pendanaan awal lebih dari $25 juta pada Maret 2026 dan memelihara dompet ZODL, yang berganti nama dari Zashi pada Februari 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge — kriptografi yang mendukung transaksi terlindungi Zcash. Memungkinkan pembuktian suatu pernyataan (misalnya, pengeluaran yang valid) tanpa mengungkapkan informasi rahasia apa pun. |
| ZSA (Aset Terlindungi Zcash) | Token yang diterbitkan pengguna dan mewarisi privasi terlindungi Zcash, sehingga aset selain ZEC dapat berpindah secara privat di jaringan. Ditetapkan dalam [ZIP 226](https://zips.z.cash/zip-0226). Ini bukan bagian dari NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) dan tidak memiliki tanggal aktivasi. |

---

**Terakhir diperbarui:** Oktober 2026  
**Ingin berkontribusi?** [Edit halaman ini di GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
