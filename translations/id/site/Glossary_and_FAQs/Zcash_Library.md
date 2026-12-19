# Zcash Pustaka

Glosarium lengkap berisi istilah utama, konsep, dan sumber daya terkait Zcash. Ini adalah pustaka terpadu untuk mencari istilah dari catatan rilis, utas forum, atau catatan perubahan dompet.

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| Istilah | Definisi |
|------|-----------|
| Actions | Alih-alih membuat beberapa proof terpisah untuk setiap Spend dan Output, protokol Orchard menggabungkannya menjadi satu Action. |
| Alamat | Zcash memiliki alamat Terlindungi (zaddr) dan Transparan (taddr). Unified address (UA) menggabungkan beberapa jenis receiver agar dompet pengirim dapat memilih jenis yang paling sesuai dan didukung oleh kedua belah pihak. Ditentukan dalam [ZIP 316](https://zips.z.cash/zip-0316). [Alamat Terpadu](/zcash-tech/unified-addresses) |
| Panggilan Arborist | Panggilan dua mingguan yang membahas pembaruan pengembangan protokol dan riset Zcash. Diselenggarakan di Forum Komunitas Zcash dan Discord. [Catatan Rapat](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Pengumuman Forum](https://forum.zcashcommunity.com) |
| Shielding otomatis | Memungkinkan pengguna (lebih tepatnya, dompet mereka) memindahkan dana secara otomatis dari alamat transparan ke pool ZEC terlindungi terbaru. |

## B

| Istilah | Definisi |
|------|-----------|
| Benchmarking | Penambang dapat mengirimkan metrik efisiensi berbagai perangkat keras yang digunakan untuk menambang Zcash. [Lihat di sini](https://zcashbenchmarks.info) |
| Block | Block adalah catatan dalam blockchain Zcash yang memuat sekumpulan transaksi yang dikirim di jaringan. Rata-rata, block baru ditambahkan ke blockchain setiap sekitar 25 detik (75 detik sebelum NU7 diaktifkan pada November 2026). |
| Block Explorer | Alat daring untuk melihat semua transaksi di blockchain, baik yang terdahulu maupun terkini. [Zcash Block Explorer](https://zcashexplorer.app/) |
| Blog | [ZODL Blog (sebelumnya Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation Blog](https://zfnd.org/blog/) / [ZecHub Newsletter](https://zechub.substack.com/) |
| Blossom | Peningkatan Jaringan utama ke-3 untuk Zcash. [Info Selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| Istilah | Definisi |
|------|-----------|
| Canopy | Peningkatan Jaringan utama ke-5 untuk Zcash. [Info Selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Skema Komitmen | Memungkinkan pembuat komitmen berkomitmen pada suatu polinomial dengan string pendek yang dapat digunakan verifier untuk mengonfirmasi evaluasi yang diklaim dari polinomial tersebut. Berguna untuk mengurangi biaya komunikasi dalam protokol Zcash. |
| Komunitas | [Forum Komunitas Resmi Zcash](https://forum.zcashcommunity.com) / [Zcash Komunitas Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash R&D Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Rancangan konsensus hibrida yang diusulkan untuk menjalankan proof of stake bersama proof of work Zcash yang sudah ada. Shielded Labs memimpin pengerjaan dan menjalankan jaringan uji, yaitu Feature Net, dari repositori `crosslink_monolith`. Repositori prototipe `zebra-crosslink` yang lebih awal dihentikan pada November 2026. Saat ini, Crosslink bukan bagian dari Zcash. [Protokol Crosslink](/zcash-tech/crosslink-protocol) |
| CrossPay | Fitur di dompet ZODL yang memungkinkan Anda membelanjakan ZEC terlindungi, sementara penerima dibayar dalam aset dan chain pilihannya, melalui NEAR Intents alih-alih exchange terpusat. |
| Cypherpunk Zero | Semesta Kreatif dan upaya kolaboratif antara ECC, ilustrator Stranger Wolf, Mighty Jaxx, dan mitra ekosistem terpilih. [Cypherpunk Zero di Media Sosial](https://x.com/cypherpunkZero) / [OpenSea Koleksi](https://opensea.io/collection/cypherpunk-zero) |

## D

| Istilah | Definisi |
|------|-----------|
| DeFi | Proyek yang mengintegrasikan ZEC dengan DeFi: [Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| Deshielding | Mengacu pada transaksi yang dikirim dari zaddr (alamat terlindungi) ke taddr (alamat transparan). Asal transaksi tidak terlihat, tetapi dana masuk ke pool nilai yang terlihat oleh publik. |
| Sumber Daya Developer | [Sumber Daya Developer](https://www.zcashcommunity.com/developers/) |
| Dokumentasi | [Dokumentasi Resmi](https://zcash.readthedocs.io/en/latest/) |

## E

| Istilah | Definisi |
|------|-----------|
| ECC | Electric Coin Company, tim yang meluncurkan protokol Zcash, sebelumnya dikenal sebagai Zcash Company. Seluruh tim engineering-nya mengundurkan diri pada Januari 2026 setelah terjadi perselisihan tata kelola dengan dewan Bootstrap, lalu membentuk ZODL. |
| ECDSA | Elliptic Curve Digital Signature Algorithm adalah skema tanda tangan digital yang aman secara kriptografis. Algoritma penandatanganan dan verifikasi ECDSA mengandalkan perkalian titik pada kurva eliptik. |
| Edukasi | Video berorientasi pembelajaran yang menjelaskan Zcash [di sini](https://www.zcashcommunity.com/zcash-education/) |
| Memo Terenkripsi | Field tambahan untuk transaksi yang dikirim ke alamat terlindungi dan terlihat oleh penerima pembayaran. Memo terenkripsi hanya terlihat oleh pengirim dan penerima. |
| Equihash | Algoritma penambangan proof-of-work yang berorientasi pada memori dan digunakan di Zcash. |
| Acara | Kalender acara terkait Zcash dapat dilihat di [Luma](https://luma.com/zcash) dan [Zcash Foundation](https://zfnd.org/zf-events/) |
| Exchange | [Daftar Exchange yang Mendukung Zcash](https://z.cash/exchanges/) |

## F

| Istilah | Definisi |
|------|-----------|
| Fiat-Shamir | Teknik untuk mengambil proof pengetahuan interaktif dan membuat tanda tangan digital berdasarkan proof tersebut. Dengan cara ini, suatu fakta (misalnya, mengetahui rahasia) dapat dibuktikan secara publik tanpa mengungkap informasi yang mendasarinya. |
| Verifikasi Formal | Pembuktian secara matematis bahwa suatu sistem berperilaku persis seperti yang ditentukan, alih-alih hanya mengandalkan pengujian. Sirkuit Action Ironwood diverifikasi dengan cara ini oleh kontributor dari zkSecurity dan ZODL menggunakan theorem prover Lean untuk menunjukkan tidak adanya bug soundness. |
| Imbalan Pendiri | Bagian awal sebesar 20 persen dari setiap imbalan block yang diberikan kepada para pendiri, ECC dan Zcash Foundation. Imbalan ini berakhir pada halving pertama di November 2020 dan digantikan oleh Dev Fund, yang kini terdiri dari bagian Zcash Community Grants dan Deferred Dev Fund Lockbox (lihat NU6). |
| Free2Z | Alat untuk konten anonim dan donasi privat yang didukung oleh Zcash. [Free2Z](https://free2z.com) |
| FROST | Skema tanda tangan ambang Schnorr yang dioptimalkan untuk putaran fleksibel. [Makalah Riset](https://eprint.iacr.org/2020/852) |

## G

| Istilah | Definisi |
|------|-----------|
| Tata Kelola | Keputusan dari proses ZIP dicatat dalam spesifikasi Zcash, serta perangkat lunak yang menjalankan jaringan. Perubahan disahkan di chain ketika mayoritas jaringan mengadopsi peningkatan tersebut tanpa merusak konsensus. [Riwayat Protokol Lengkap](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Istilah | Definisi |
|------|-----------|
| Halo | Memungkinkan peningkatan sirkuit tanpa memerlukan trusted setup, sehingga protokol terlindungi Zcash menjadi lebih luwes untuk peningkatan dan perluasan di masa depan. [Penjelasan Teknis](https://z.cash/learn/what-is-halo-for-zcash/) |
| HD Wallet | Dompet deterministik hierarkis menghasilkan serangkaian pasangan kunci dari satu seed, sehingga lebih praktis dan mudah dikelola, sekaligus menawarkan keamanan tingkat tinggi. |
| Heartwood | Peningkatan Jaringan utama ke-4 untuk Zcash. [Info Selengkapnya](https://z.cash/upgrade/heartwood/) |

## I

| Istilah | Definisi |
|------|-----------|
| Indeks | Indeks ZCX milik CoinDesk menampilkan kurs spot Zcash ekuivalen USD secara real time. [Indeks Harga](https://www.coindesk.com/indices/zcx/) |
| Integrasi | Anda dapat menerima Zcash payments melalui sejumlah penyedia pihak ketiga. [Pemroses Pembayaran](/using-zcash/payment-processors) |
| Sistem Proof Interaktif | Mesin abstrak yang memodelkan komputasi sebagai pertukaran pesan antara dua pihak: Prover dan Verifier. |
| Investasi | Tersedia sejumlah pilihan keuangan bagi investor institusional atau family office yang ingin mendapatkan eksposur ke Zcash. [Daftar lengkap](https://z.cash/investors/) |
| Ironwood | Peningkatan jaringan NU6.3, aktif di mainnet sejak block 3.428.143 pada 28 Juli 2026. Ironwood menambahkan pool terlindungi baru yang dibangun di atas sirkuit Orchard yang telah diperbaiki dan menutup pool Orchard yang asli, sehingga siapa pun dapat memeriksa bahwa suplai yang beredar tetap jujur. Aturan konsensusnya ditetapkan dalam [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Istilah | Definisi |
|------|-----------|
| JubJub | Kurva eliptik yang dirancang agar dapat diimplementasikan secara efisien dalam sirkuit zk-SNARK. |

## K

| Istilah | Definisi |
|------|-----------|
| Keystone Wallet | Dompet perangkat keras air-gapped dengan dukungan native Zcash (terlindungi Orchard), kompatibel dengan ZODL untuk penandatanganan offline. [Keystone](https://keyst.one) |

## L

| Istilah | Definisi |
|------|-----------|
| Layer-1 | Mengacu pada jaringan dasar dan infrastruktur yang mendasarinya. Blockchain Layer-1 dapat memvalidasi dan memfinalisasi transaksi tanpa memerlukan jaringan lain. Zcash adalah blockchain L1. |
| librustzcash | Workspace Rust yang berisi semua crate dan dependensi untuk bekerja dengan Zcash. [repositori](https://github.com/zcash/librustzcash) |
| lightwalletd | Server stateless yang menyediakan informasi blockchain kepada light client. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| Istilah | Definisi |
|------|-----------|
| Metrik | Metrik jaringan tersedia [di sini](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadata | Data yang dihasilkan bersama transaksi Zcash milik pengguna. Data ini dapat mencakup tinggi block, versi transaksi, tinggi kedaluwarsa, dan sebagainya. |
| SDK Seluler | SDK ringan yang menghubungkan Android ke Zcash, sehingga aplikasi Android pihak ketiga dapat mengirim dan menerima transaksi terlindungi. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Penambangan | Proses ketika node dalam jaringan Zcash bersaing di setiap block dengan melakukan perhitungan matematis yang rumit untuk menemukan solusi berdasarkan tingkat kesulitan yang menyesuaikan sendiri. [Panduan](https://z.cash/mining-zcash/) |
| Multisignature | Alamat yang memerlukan tanda tangan dari beberapa private key agar dana dapat dibelanjakan. Skrip multisig native hanya berfungsi dengan alamat transparan. Penandatanganan ambang terlindungi sedang dikembangkan bersama FROST. |

## N

| Istilah | Definisi |
|------|-----------|
| Mekanisme Keberlanjutan Jaringan (NSM) | Usulan dari Shielded Labs untuk membakar sebagian biaya transaksi agar anggaran keamanan jangka panjang protokol tidak sepenuhnya bergantung pada penerbitan. Ditentukan dalam ZIP 234, dan sedang ditinjau pada 2026. |
| Nighthawk | Dompet seluler Zcash terdahulu dari Nighthawk Apps. Dompet Zcash miliknya tidak lagi dipelihara, dan Nighthawk Wallet 3.0 dibuat untuk DarkFi. Untuk memindahkan dana dari seed Nighthawk lama, lihat [Memulihkan Dana](/using-zcash/recovering-funds). |
| Dompet Noir | Dompet ekstensi browser Zcash yang didukung oleh Zcash Community Grants, dibuat agar dapat menghubungkan ZEC terlindungi langsung ke aplikasi browser tanpa perlu mengandalkan kode QR dan transfer manual. [zknoir.com](https://www.zknoir.com/) |
| NU5 | Peningkatan Jaringan utama ke-6 untuk Zcash, yang memperkenalkan pool terlindungi Orchard dan Unified Address. [Info Selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Peningkatan Jaringan utama ke-7 untuk Zcash, yang menyesuaikan subsidi block untuk mendanai program Zcash Community Grants dan Deferred Dev Fund Lockbox. Diaktifkan pada akhir 2024. [Info Selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Peningkatan jaringan setelah Ironwood, diaktifkan di mainnet pada tinggi 3.543.405 tanggal 6 November 2026 (UTC). Menurut [ZIP 259](https://zips.z.cash/zip-0259), peningkatan ini menghadirkan block 25 detik (ZIP 218), Mekanisme Keberlanjutan Jaringan dengan daur ulang biaya (ZIP 235 dan 237), serta penghentian transaksi versi 4, yang membuat dana Sprout tidak dapat dibelanjakan (ZIP 2003). Peningkatan ini tidak menambahkan format transaksi baru; Tachyon dan Shielded Asset Zcash bukan bagian darinya. |

## O

| Istilah | Definisi |
|------|-----------|
| Sinkronisasi Oblivious | Metode yang sedang dikembangkan dalam Project Tachyon, yang memungkinkan dompet meminta data yang dibutuhkan dari server tak tepercaya tanpa mengungkap catatan mana yang diminta. Server tidak pernah mengetahui nullifier Anda karena protokol membuatnya berubah dengan cara yang tidak dapat ditautkan. [Uraian](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | Pool terlindungi yang diperkenalkan dalam NU5. Ironwood menutupnya setelah ditemukan bug soundness, sehingga Anda tidak dapat lagi mengirim atau menerima di dalam Orchard. Dana hanya dapat keluar melalui turnstile. [Pool Terlindungi](/using-zcash/shielded-pools) |
| Overwinter | Peningkatan Jaringan pertama untuk Zcash. [Info Selengkapnya](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Istilah | Definisi |
|------|-----------|
| Pembayaran | Zcash dapat digunakan untuk pembelian sehari-hari melalui berbagai penyedia pembayaran. [Aplikasi Pembayaran](https://z.cash/pay-with-zcash/) |
| PCD (Proof-Carrying Data) | Primitif yang membuat data selalu disertai proof kebenarannya sendiri, sehingga penggabungan data juga menggabungkan proof-nya. Project Tachyon membangun ulang protokol terlindungi dengan PCD, sehingga setiap dompet membawa proof rekursif bahwa saldonya sendiri benar, tanpa perlu memindai ulang chain. Implementasi Zcash adalah [Ragu](https://github.com/tachyon-zcash/ragu), yang mengikuti Halo dan tidak memerlukan trusted setup. |
| Jaringan Peer-to-Peer | Jaringan P2P didasarkan pada konsep desentralisasi. Inilah arsitektur dasar teknologi blockchain. |
| PIR (Private Information Retrieval) | Teknik yang memungkinkan Anda mengambil suatu catatan dari server tanpa membuat server mengetahui catatan yang diminta. Teknik ini sedang diteliti secara aktif untuk Zcash agar dompet ringan dapat mengambil data yang dibutuhkan tanpa membocorkan apa yang dicari. |
| Podcast | [Radiolab (Zcash Ceremony)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast dalam Bahasa Spanyol](https://www.youtube.com/@ZcastEsp) |

## Q

| Istilah | Definisi |
|------|-----------|
| QR Code | Kode yang dapat dibaca mesin untuk menyandikan alamat Zcash agar mudah dipindai. Unified Address (UA) biasanya dibagikan melalui kode QR di dompet Zcash modern. |
| Quantum Recoverability | Properti catatan Ironwood, yang ditetapkan dalam [ZIP 2005](https://zips.z.cash/zip-2005), yang menjaga agar catatan on-chain sebuah koin dapat dipulihkan jika komputer kuantum di masa depan memecahkan kriptografi yang melindunginya saat ini. Ini adalah jalur pemulihan, bukan ketahanan terhadap kuantum, dan berlaku untuk catatan Ironwood, bukan dana Sprout, Sapling, atau Orchard yang sudah ada. |

## R

| Istilah | Definisi |
|------|-----------|
| Frasa Pemulihan | Urutan 12 atau 24 kata yang digunakan untuk mencadangkan dan memulihkan dompet. Di Zcash, frasa ini menghasilkan kembali spending key dan viewing key, sehingga sangat penting untuk pemulihan dana dan keamanan. |

## S

| Istilah | Definisi |
|------|-----------|
| Sapling | Peningkatan jaringan besar yang memperkenalkan peningkatan efisiensi signifikan untuk transaksi terlindungi dan membuka jalan bagi adopsi perangkat seluler. Diaktifkan pada blok 419200. |
| Pengungkapan Selektif | Memungkinkan pemilik alamat terlindungi untuk membagikan viewing key atau pengungkapan pembayaran secara selektif kepada pihak ketiga, sambil menjaga data tetap privat bagi semua pihak lain. |
| Alamat Terlindungi | Disebut juga zaddr. Diawali dengan z. Menyembunyikan pengirim, penerima, jumlah, dan memo menggunakan zk-SNARKs. |
| Shielded Labs | Organisasi independen yang menggarap ekonomi protokol Zcash dan konsensus. Saat ini memimpin Crosslink dan Mekanisme Keberlanjutan Jaringan. [GitHub](https://github.com/ShieldedLabs) |
| Transaksi Terlindungi | Transaksi yang hanya terjadi di antara alamat terlindungi. Sepenuhnya privat di blockchain. |
| Sol/s | Solusi per detik — mengukur kinerja penambangan Equihash. |
| Spending Key | Kunci privat yang memungkinkan Anda membelanjakan dana dari alamat terlindungi (juga memungkinkan Anda melihat saldo dan riwayat). |
| Sprout | Versi protokol terlindungi asli dari Zcash (diluncurkan pada 2016). |

## T

| Istilah | Definisi |
|------|-----------|
| Tachyon | Program penskalaan Zcash. Program ini bukan bagian dari NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) dan tidak memiliki tanggal aktivasi. Program ini mengalihkan dompet dari pemindaian setiap blok menuju status dompet yang membawa proof, sinkronisasi oblivious, dan status node yang dapat dipangkas, dengan sasaran throughput terlindungi hingga ribuan transaksi per detik. [Situs proyek](https://tachyon.z.cash/overview/) |
| TAZ | Zcash testnet (mata uang uji tanpa nilai). |
| Testnet | Blockchain terpisah untuk menguji peningkatan dan fitur sebelum diterapkan di mainnet. |
| Trailing Finality Layer (TFL) | Riset untuk menambahkan lapisan finalitas di belakang rantai proof-of-work Zcash agar blok terbaru dapat difinalisasi tanpa mengganti penambangan. Crosslink adalah rancangan yang dihasilkan dari riset ini. |
| Transaksi | Pembayaran antara pengguna yang dikirimkan ke jaringan dan akhirnya dikonfirmasi dalam sebuah blok. |
| Kedaluwarsa Transaksi | Batas ketinggian blok yang menentukan kapan pembayaran yang belum ditambang dapat disertakan. Pembayaran biasa dengan ketinggian kedaluwarsa N yang bukan nol dapat ditambang pada blok N atau sebelumnya, tetapi tidak pada N+1. Ketinggian 0 menonaktifkan kedaluwarsa. Ini bukan penghitung waktu pengembalian dana otomatis. [ZIP 203](https://zips.z.cash/zip-0203) |
| Biaya Transaksi | Dihitung oleh dompet berdasarkan tindakan logis transaksi ([ZIP 317](https://zips.z.cash/zip-0317)). Sejak blok Mainnet 3.590.000 (19 November 2026), biayanya adalah 1.000 zatoshi per tindakan, sehingga minimal 0,00002 ZEC ([ZIP 2009](https://zips.z.cash/zip-2009)); sebelumnya, 5.000 per tindakan dan minimal 0,0001 ZEC. Node dapat menolak untuk meneruskan transaksi yang membayar lebih sedikit. [Info selengkapnya](/using-zcash/transactions#zcash-fees) |
| Alamat Transparan | Disebut juga taddr. Diawali dengan t. Sepenuhnya publik (seperti Bitcoin). |
| Transaksi Transparan | Transaksi yang hanya terjadi di antara alamat transparan — semua hal dapat dilihat oleh publik. |
| Turnstile | Aturan akuntansi yang melacak jumlah nilai yang masuk dan keluar dari setiap pool terlindungi, sehingga tidak ada pool yang dapat mengeluarkan nilai melebihi jumlah yang masuk ke dalamnya. Digunakan pada setiap peralihan pool sepanjang sejarah Zcash, dan saat ini menjaga migrasi dari Orchard ke Ironwood. [Info selengkapnya](/zcash-tech/the-turnstile) |

## U

| Istilah | Definisi |
|------|-----------|
| Unified Address | Format alamat modern (diperkenalkan dalam NU5) yang mendukung pembayaran transparan dan terlindungi dalam satu string. |
| Aktivasi Peningkatan | Ketinggian blok spesifik ketika peningkatan jaringan (misalnya NU5, NU6) diaktifkan secara otomatis. |

## V

| Istilah | Definisi |
|------|-----------|
| Viewing Key | Kunci privat yang memungkinkan Anda melihat saldo dan riwayat transaksi suatu alamat terlindungi tanpa dapat membelanjakan dananya. |

## W

| Istilah | Definisi |
|------|-----------|
| Dompet | Perangkat lunak atau perangkat keras yang menyimpan kunci privat dan memungkinkan Anda mengirim/menerima ZEC. Dompet yang aktif mencakup ZODL (iOS/Android), Zingo! (seluler/desktop), Zkool (seluler/desktop), Zallet (dompet full node, dalam versi beta), dan Keystone (perangkat keras). Untuk daftar lengkap, lihat [Zcash Dompet Ekosistem](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | SDK JavaScript pertama untuk Zcash, dibuat oleh ChainSafe untuk lingkungan browser. SDK ini menjadi fondasi snap Shielded Wallet Zcash yang menghadirkan ZEC terlindungi ke MetaMask. |

## X

| Istilah | Definisi |
|------|-----------|

## Y

| Istilah | Definisi |
|------|-----------|
| YWallet | Dompet Zcash yang berfokus pada privasi dan mendukung Orchard, Sapling, serta alamat transparan, yang dikenal karena sinkronisasinya yang cepat. Tidak lagi dipelihara: developernya telah mengonfirmasi bahwa dompet ini tidak akan diperbarui untuk Ironwood, sehingga tidak lagi dapat mengikuti jaringan. Zkool, dari developer yang sama, adalah penerus yang masih dipelihara. |

## Z

| Istilah | Definisi |
|------|-----------|
| Zcash | Mata uang kripto yang berfokus pada privasi dan menggunakan zk-SNARKs. Menjembatani pembayaran transparan (seperti Bitcoin) dan pembayaran yang sepenuhnya terlindungi. |
| Zcash Foundation | Organisasi nirlaba independen yang mendukung ekosistem Zcash, mendanai pengembangan, dan mempromosikan privasi. |
| Jaringan Zcash | Jaringan peer-to-peer node yang memvalidasi transaksi dan memelihara blockchain. |
| ZEC | Kode mata uang resmi untuk Zcash. |
| Stack Z3 | Tiga program yang bersama-sama menggantikan zcashd: Zebra untuk node, Zaino untuk pengindeksan, Zallet untuk dompet. [Stack Z3](/zcash-tech/z3-stack) |
| Zerocash | Protokol akademis (2014) yang menjadi dasar Zcash. |
| Zaino | Pengindeks yang menyajikan data dompet dari node Zebra, ditulis dalam Rust oleh Zingo Labs. Pengindeks ini mengambil alih tugas pengindeksan yang sebelumnya dilakukan zcashd untuk dompet ringan. [Zaino](/zcash-tech/zaino) |
| Zakura | Full node Zcash terpisah yang dibuat untuk skala besar, dipimpin oleh Sean Bowe dan Dev Ojha. Node ini melakukan sinkronisasi lebih cepat, memangkas blok secara bawaan, dan dapat menjalankan zcashd di atasnya untuk perangkat lunak yang masih bergantung padanya. [Zakura node](/zcash-tech/zakura-node) |
| Zallet | Dompet yang menggantikan dompet zcashd. Pindahkan `wallet.dat` yang sudah ada ke sini alih-alih memulai dari awal. [Zallet](/zcash-tech/zallet) dan referensi ringkas [Zallet](/using-zcash/zallet-quick-reference-guide) |
| Zebra | Full node yang menggantikan zcashd, dipelihara oleh Zcash Foundation. Jalankan node ini jika Anda memerlukan node yang memvalidasi transaksi. [Zebra full node](/zcash-tech/zebra-full-node) |
| zcashd | Full node dan dompet Zcash yang asli, kini sudah dipensiunkan. Versi 6.20.0 menonaktifkan dirinya sendiri pada blok 3417100 tanggal 18 Juli 2026 dan tidak pernah mendukung NU6.3. Sebagai gantinya, jalankan stack Z3 atau Zakura. [Panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Usulan Peningkatan Zcash — proses tata kelola komunitas untuk mengusulkan dan meratifikasi perubahan protokol. [ZIP Repositori](https://github.com/zcash/zips) |
| ZODL | Lab Pengembangan Terbuka Zcash. Organisasi independen yang didirikan pada awal 2026 oleh Josh Swihart dan mantan tim engineering Electric Coin Company setelah mereka mengundurkan diri karena perselisihan tata kelola dengan Bootstrap. Organisasi ini mengumpulkan lebih dari $25 juta dalam pendanaan tahap awal pada Maret 2026 dan memelihara dompet ZODL, yang berganti nama dari Zashi pada Februari 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Argumen Pengetahuan Non-Interaktif Ringkas Zero-Knowledge — kriptografi yang mendukung transaksi terlindungi Zcash. Memungkinkan pembuktian suatu pernyataan (misalnya, pembelanjaan yang valid) tanpa mengungkapkan informasi rahasia apa pun. |
| ZSA (Aset Terlindungi Zcash) | Token yang diterbitkan pengguna dan mewarisi privasi terlindungi Zcash, sehingga aset selain ZEC dapat berpindah secara privat di jaringan. Ditetapkan dalam [ZIP 226](https://zips.z.cash/zip-0226). Ini bukan bagian dari NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) dan tidak memiliki tanggal aktivasi. |

---

**Terakhir diperbarui:** Oktober 2026
**Ingin berkontribusi?** [Edit halaman ini di GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
