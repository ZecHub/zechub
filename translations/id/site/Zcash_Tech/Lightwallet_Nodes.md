<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Halaman"/>
</a>


# Node Lightwallet Zcash

## Ringkasan Singkat

* Kebanyakan orang menggunakan Zcash melalui light wallet, yang tidak mengunduh seluruh blockchain. Sebagai gantinya, light wallet berkomunikasi dengan server yang telah melakukan pekerjaan tersebut.
* Beberapa server open source mengimplementasikan protokol light wallet (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (versi asli, Go) — rekam jejak terpanjang; v0.7.0 (Desember 2026) menambahkan dukungan alamat transparan NU8 / pascakuantum.
  - **Zaino** (`zainod`, Rust) — pengindeks yang dibuat untuk era pasca-zcashd; pengganti langsung lightwalletd, kini dikelola oleh Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs) — pengindeks berperforma tinggi yang mendukung jaringan publik [fastz.cash](https://fastz.cash); mendukung Zakura tertanam atau jarak jauh.
  - **zingod** (Zingo Labs) — pengindeks throughput tinggi untuk produksi; endpoint publik di `zec.global`.
  - **Zinder** (Zcash Foundation, alfa) — pengindeks yang dihosting sendiri dengan adapter yang kompatibel dengan lightwalletd dan API-nya sendiri yang lebih kaya.
  - **zero-indexer** (Shielded Labs) — front-end khusus teratestasi yang mengelompokkan dan mengacak transaksi batas pool (turnstile) untuk privasi tambahan.
  - Lainnya (eksperimental atau tahap awal): CompactTxStreamer native milik zebrad, lightwalletd-rs.
* Kunci Anda tidak pernah meninggalkan perangkat, dan server tidak dapat membelanjakan dana Anda atau membaca jumlah dan memo di dalam transaksi yang sepenuhnya terlindungi.
* Informasi yang paling mungkin diketahui server adalah alamat IP dan waktu aktivitas Anda — transaksi terlindungi menjaga informasi yang tercatat di blockchain, bukan koneksi Anda ke server.
* Tor menghilangkan pengenal IP; fitur ini tersedia di dompet yang dibangun di atas `zcash_client_backend`, dan di ZODL tersedia sebagai pengaturan di Advanced Settings.
* ZODL untuk Android (3.20.0 dan versi lebih baru) juga menyembunyikan IP Anda secara default dengan koneksi privat melalui [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): relay melihat IP Anda, tetapi tidak melihat permintaan Anda, sedangkan gateway milik ZODL melihat permintaan Anda, tetapi tidak melihat IP Anda.
* Anda dapat mengubah server yang digunakan dompet atau menjalankan server sendiri. Semua server di atas bersifat open source dan membaca data dari full node (Zebra atau Zakura).

## Penjelasan Inti

Sebagian besar orang menggunakan Zcash melalui light wallet, yang tidak mengunduh seluruh blockchain. Sebaliknya, ia berkomunikasi dengan server yang telah melakukan pekerjaan tersebut. Halaman ini menjelaskan apa itu server-server tersebut, apa yang dapat dan tidak dapat mereka lihat tentang Anda, cara mengarahkan koneksi Anda melalui Tor, dan cara mengubah server yang digunakan oleh dompet Anda.

Beberapa perangkat lunak umum melayani light wallet saat ini. **lightwalletd** adalah layanan pertama, yang ditulis dalam Go. **Zaino** adalah pengindeks yang lebih baru, ditulis dalam Rust dan dibuat sebagai bagian dari pekerjaan penghentian zcashd. **ztreamer** adalah pengindeks Rust berperforma tinggi dari Zcash Labs yang mendukung jaringan fastz.cash publik. **zingod** adalah pengindeks produksi dari Zingo Labs. **Zinder** adalah pengindeks yang di-host sendiri oleh Zcash Foundation (alfa). **zero-indexer** adalah antarmuka privasi khusus dari Shielded Labs untuk transaksi yang terikat pada pool. Opsi eksperimental dan tahap awal juga tersedia (zebrad CompactTxStreamer asli, lightwalletd-rs).

### Apa yang dilakukan oleh server light wallet

Sebuah server dompet light berada di antara dompet Anda dan blockchain Zcash serta memberikan tampilan rantai yang efisien dalam penggunaan bandwidth. Server ini melakukan tiga hal untuk Anda.

Ini menyajikan blok kompak. Alih-alih mengirimkan seluruh blok, ia mengirimkan bentuk kompak yang hanya membawa apa yang dibutuhkan oleh sebuah dompet untuk mendeteksi pembayaran ke alamat terlindung miliknya, mendeteksi pengeluaran dari note miliknya, dan memperbarui witness miliknya.

Ia meneruskan transaksi Anda. Saat Anda mengirim, dompet Anda menyerahkan transaksi yang telah selesai ke server, yang kemudian menyiarkannya ke jaringan.

Ini menjawab kueri chain, seperti tinggi saat ini dan informasi biaya yang diperlukan oleh dompet Anda.

Dompet Anda tetap melakukan pekerjaan privat secara lokal. Dompet tersebut menyimpan kunci Anda, melakukan dekripsi percobaan pada blok untuk menemukan catatan Anda, serta membuat dan menandatangani transaksi di perangkat Anda.

### Apa yang dapat dan tidak dapat dilihat oleh server

Ini adalah bagian yang mudah disalahpahami. Kunci Anda tidak pernah meninggalkan perangkat Anda, tetapi hal itu tidak sama dengan server tidak mempelajari apa pun tentang Anda.

Referensi di sini adalah model ancaman aplikasi dompet [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), yang sangat layak dibaca secara lengkap jika Anda peduli dengan hal ini. Dokumen tersebut menetapkan beberapa jenis lawan. Yang relevan untuk halaman ini adalah lawan yang dapat memantau lalu lintas antara dompet Anda dan internet, serta antara server dan internet. Siapa pun yang menjalankan server tersebut secara inheren merupakan bagian dari posisi tersebut, karena dompet Anda terhubung langsung kepada mereka.

Mulailah dengan apa yang dilindungi. Terhadap setiap lawan dalam model ini, termasuk pihak yang telah mengompromikan server, sistem "tidak dapat mempelajari materi kunci kriptografi pengguna mana pun (spending keys, viewing keys, frasa pemulihan, dll.)", tidak dapat mencuri dana Anda, dan tidak dapat memaksa Anda mengirim dana yang tidak Anda maksudkan untuk dikirim. Jumlah dan memo di dalam transaksi terlindungi sepenuhnya tetap terenkripsi.

Kemudian terdapat hal-hal yang tidak terlindungi. Model ancaman mencantumkan hal-hal ini sebagai kelemahan yang diketahui terhadap lawan yang mengamati lalu lintas data:

| Kelemahan | Cara |
|:--|:--|
| Mengungkapkan siapa Anda | "Lawan mengetahui alamat IP pengguna, yang dapat mengarahkan mereka ke identitas asli pengguna" |
| Mengungkapkan perkiraan lokasi Anda | Mencari IP Anda "dalam database geolokasi untuk memperkirakan lokasi mereka" |
| Mengungkapkan kapan Anda mengirim atau menerima transaksi terlindungi | Pengiriman "menggunakan lebih banyak bandwidth, yang tetap terlihat meskipun koneksi terenkripsi". Model tersebut mencatat bahwa tindakan mengirim dan menerima dapat terlihat oleh server itu sendiri |
| Menghitung berapa banyak transaksi yang telah Anda lakukan dari waktu ke waktu | Pola bandwidth yang sama, diamati selama periode yang lebih lama |
| Mendeteksi pola pembayaran yang berulang | Mengamati kapan aktivitas terjadi |
| Mencari tahu apakah sebuah alamat adalah milik Anda | Seorang lawan yang sudah mengetahui sebuah alamat "dapat mengirim dana ke alamat tersebut dan memantau untuk melihat apakah ada lonjakan bandwidth" saat dompet Anda mengambilnya |

Model tersebut juga mencatat bahwa kasus biasa mengasumsikan "hubungan kepercayaan antara pengguna dan operator server lightwalletd".

Jadi, ringkasan jujurnya adalah sebagai berikut. Sebuah server light wallet tidak dapat membelanjakan uang Anda, dan tidak dapat membaca jumlah atau memo dalam transaksi terlindungi Anda. Hal yang dapat diketahui dengan mudah oleh server tersebut adalah alamat IP Anda dan waktu aktivitas Anda, dan keduanya secara bersama-sama dapat mengungkapkan banyak hal tentang seseorang. Transaksi terlindungi melindungi apa yang terjadi di blockchain. Namun, transaksi tersebut tidak, dengan sendirinya, menyembunyikan koneksi Anda ke server.

## Visual / Analogi

Bayangkan sebuah perpustakaan umum yang menyimpan setiap surat kabar yang pernah dicetak. Sebuah full node adalah seorang pembaca yang membawa pulang seluruh arsip tersebut ke rumah. Sebuah light wallet adalah seorang pembaca yang meminta ringkasan harian kepada pustakawan — selembar kertas tipis yang hanya berisi informasi yang cukup untuk mengetahui apakah ada sesuatu yang berkaitan dengan mereka.

Digest tersebut disegel: pustakawan menyusunnya tanpa dapat membaca item mana yang penting bagi Anda, dan Anda membukanya di rumah dengan kunci Anda sendiri. Itulah blok ringkas, dan proses pembukaannya adalah trial-decryption pada perangkat Anda.

Namun pustakawan tetap dapat melihat pembaca mana yang masuk, pada jam berapa, dan seberapa tebal bundel yang mereka bawa keluar. Hal tersebut adalah alamat IP dan waktu — terlihat dari meja kerja, tidak peduli seberapa rapat amplop tersebut disegel. Tor setara dengan mengirim kurir anonim: pustakawan tetap menyerahkan bundel yang sama, tetapi tidak lagi mengetahui ke rumah siapa bundel tersebut dikirim.

## Pendalaman Materi

### Perutean melalui Tor

Tor memutus hubungan antara alamat IP Anda dan lalu lintas dompet Anda, yang menghilangkan pengidentifikasi terkuat dalam tabel di atas.

Dukungan tersedia dalam pustaka Rust yang menjadi dasar bagi banyak dompet Zcash. zcash_client_backend menyertakan modul Tor yang dibangun di atas [Arti](https://tpo.pages.torproject.net/core/arti/), implementasi Tor dalam Rust, sehingga sebuah dompet dapat mengarahkan sinkronisasi, siaran transaksi, dan pencarian harga melalui Tor tanpa perlu menyertakan klien Tor terpisah.

Para developer Zaino mengajukan argumen yang sama, dengan mengutip model ancaman secara langsung: terdapat "kebutuhan untuk menggunakan protokol transport anonim (seperti Nym atau Tor) guna menyamarkan identitas client dari server pengindeksan Zcash".

Di **ZODL**, Tor adalah sebuah pengaturan dalam Pengaturan Lanjutan. Catatan rilis dompet mengarahkan pengguna ke mode koneksi manual "ditambah dengan mengaktifkan Tor di Pengaturan Lanjutan" jika mereka "lebih memilih untuk mengurangi paparan metadata", dan aplikasi menawarkan untuk menyalakan Tor sebelum Anda memulihkan dompet, yang merupakan saat di mana IP baru akan terhubung dengan seluruh riwayat dompet jika tidak dilakukan demikian.

Dua catatan penting. Tor menyembunyikan IP Anda dari server, tetapi tidak mengubah apa yang dipelajari server dari permintaan yang Anda buat. Dan onion routing menambah latensi, sehingga proses sinkronisasi memakan waktu lebih lama. Menjalankan server Anda sendiri menghindari masalah kepercayaan dengan cara yang berbeda, karena dalam hal ini operatornya adalah Anda.

### Koneksi privat melalui OHTTP

Sejak versi 3.20.0 (November 2026), ZODL untuk Android terhubung ke servernya melalui [Oblivious HTTP](/zcash-tech/oblivious-http) secara default. Dompet menyegel setiap permintaan untuk gateway OHTTP milik ZODL dan mengirimkannya melalui relay yang dijalankan operator independen. Relay dapat melihat alamat IP Anda, tetapi tidak dapat melihat permintaannya; gateway dan lightwalletd di baliknya dapat melihat permintaan, tetapi hanya melihat alamat relay. Perlindungan ini hanya berlaku selama operator relay dan gateway tidak menggabungkan catatan mereka, dan hanya mencakup server milik ZODL, bukan server khusus yang Anda pilih sendiri.

### Server light wallet saat ini

Semua ini mengimplementasikan (atau bertujuan mengimplementasikan) layanan gRPC yang sama seperti yang didefinisikan di repositori [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), atau berada di depannya. Dompet yang berfungsi dengan salah satunya umumnya berfungsi dengan yang lain; perbedaannya terletak pada performa, fitur, tingkat kematangan, fitur privasi tambahan, dan cara memperoleh data chain.

| Server | Status (Des 2026) | Backend | Catatan |
|:--|:--|:--|:--|
| **lightwalletd** | Produksi | JSON-RPC → Zebra / Zakura | Implementasi Go orisinal. v0.7.0 (Desember 2026) menambahkan dukungan NU8 (alamat transparan PQ, parsing v7 ZIP 248). Port default `:9067`. |
| **Zaino** (`zainod`) | Siap untuk produksi | JSON-RPC atau status Zebra pada host yang sama | Pengindeks Rust dari tim Zingo. Rilis terbaru berkisar di sekitar 0.11.0. Dukungan NU7 tersedia pada cabang `feat/nu7`. TLS diwajibkan secara default. Pengganti lightwalletd siap pakai. |
| **ztreamer** | Produksi (fastz.cash) | Zakura tersemat atau jarak jauh | Pengindeks Rust berperforma tinggi dari Zcash Labs. v0.2+ menambahkan mode jarak jauh (sinkronisasi dari snapshot, peer, atau Zakura jarak jauh) dan CompactTxStreamer P2P. Mendukung jaringan [fastz.cash](https://fastz.cash) regional. |
| **zingod** | Produksi | Validator + indeks lokal | Pengindeks Zingo Labs. Throughput tinggi, siap untuk NU7. Endpoint publik `zec.global`. Protokol yang sama dengan lightwalletd. |
| **Zinder** | Tahap awal / alfa | Indeks sendiri + adaptor | Pengindeks Zcash Foundation yang di-host sendiri. Menggunakan CompactTxStreamer melalui adaptor kompatibilitas (dan memiliki API WalletQuery yang lebih kaya). Membaca dari Zebra atau Zakura. Endpoint TLS publik tersedia. |
| **zero-indexer** | Produksi khusus | Shim di depan server light-wallet yang sudah ada | Front-end Shielded Labs yang telah disahkan. Mengelompokkan dan mengacak transaksi batas pool (turnstile) (migrasi Orchard dan Sapling) sehingga operator tidak dapat dengan mudah menghubungkan alamat IP dengan jumlah yang terungkap. Alamat server siap pakai untuk dompet yang mendukungnya. |
| **zebrad native** | Eksperimental | Dalam proses | CompactTxStreamer di dalam Zebra itu sendiri (digabungkan pada pertengahan 2026). Hanya teks biasa, tanpa TLS. Cocok untuk loopback / pengembangan; tidak untuk paparan publik. |
| **lightwalletd-rs** | Beta | JSON-RPC zebrad atau status yang ditempatkan bersama | Penulisan ulang Rust. TLS secara default. Belum diaudit; hosting publik terbatas. |

**NU8 note (diaktifkan pada 17 Desember 2026 di blok 3.685.000):** Server dan dompet memerlukan pembaruan untuk menangani alamat transparan pascakuantum dan format transaksi baru. lightwalletd 0.7.0 adalah peningkatan acuan; server lain sedang mengikutinya.

### Zaino, indexer Rust

[Zaino](/zcash-tech/zaino) adalah pengindeks yang ditulis dalam Rust oleh tim Zingo, dibuat untuk menggantikan lightwalletd sebagai bagian dari pekerjaan penghentian zcashd. Pengindeks ini melayani light client, klien penuh, dan penjelajah block, dengan membaca data chain yang disimpan oleh Zebra atau validator penuh Zakura.

Proyek ini sedang dalam pengembangan aktif. Rilis terbaru (sekitar 0.11.0) meningkatkan konkurensi dan menambahkan fitur seperti `GetStandardFee`. Dukungan NU7 tersedia di cabang `feat/nu7`. Proyek ini bertujuan untuk tetap kompatibel dengan lightwalletd jika memungkinkan, sehingga dompet dapat menggunakannya tanpa perlu ditulis ulang. TLS diwajibkan secara default kecuali dinonaktifkan secara eksplisit.

Zaino memiliki halamannya sendiri dengan diagram arsitektur, sehingga halaman ini hanya mencakup perannya sebagai server dompet light.

### ztreamer dan fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) adalah pengindeks Zcash berperforma tinggi sekaligus server light wallet yang ditulis dalam Rust oleh Zcash Labs. Perangkat lunak ini dirancang untuk latensi rendah dan throughput tinggi, serta mendukung jaringan pengindeks publik [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (diumumkan pada 19 November 2026).

fastz.cash menjalankan server edge regional (saat ini di Frankfurt, London, Virginia, Oregon, São Paulo, Singapura, dan Osaka). Setiap wilayah memiliki full node dan indeks ztreamer lokal. TLS berakhir di node. Median terukur untuk waktu hingga respons pertama pada panggilan GetLatestBlock adalah sekitar 35 ms di seluruh dunia. Sinkronisasi rentang blok dilaporkan hingga ~3× lebih cepat dibandingkan lightwalletd versi terbaru, dengan jejak indeks yang kecil (~18 GB) sehingga lokasi edge tambahan dapat diterapkan dengan praktis.

Status dan endpoint terdekat: [status.fastz.cash](https://status.fastz.cash).

**Catatan privasi:** fastz.cash juga menjalankan layanan wallet-pir milik Valar Group. Pengguna Vizor dapat menggunakannya sekarang untuk kueri sinkronisasi privat yang mengurangi metadata yang dapat diketahui server tentang catatan atau rentang yang diminta. Ini adalah lapisan privasi tambahan di atas model ancaman light wallet yang dijelaskan sebelumnya; fitur ini tidak menggantikan Tor atau pilihan operator.

ztreamer bersifat open source dan dapat dijalankan secara mandiri (mode node Zakura embedded atau remote — sinkronkan dari snapshot, peer ztreamer lain, atau node Zakura remote). Seperti lightwalletd dan Zaino, ztreamer menyediakan protokol light-wallet melalui gRPC. Proyek ini sedang aktif dikembangkan dan diposisikan sebagai infrastruktur produksi sekaligus wadah uji untuk peningkatan protokol light-wallet di masa mendatang. v0.2+ menambahkan mode remote dan dukungan CompactTxStreamer P2P.

### zingod

[zingod](https://zingolabs.org/zingod/) adalah indexer produksi dari Zingo Labs. Layanan ini mengikuti satu atau beberapa validator tepercaya (Zebra atau Zakura), membangun indeksnya sendiri, dan menyediakan layanan gRPC standar CompactTxStreamer. Layanan ini memiliki throughput tinggi dan siap untuk NU7. Endpoint publiknya adalah `zec.global` (status di [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) adalah pengindeks Zcash yang di-host sendiri, ditulis dalam Rust dan diterbitkan oleh Zcash Foundation. Pengindeks ini membaca chain sekali dari Zebra atau full node Zakura, menyimpan tampilan yang konsisten (terikat pada “epoch”), lalu menyajikan tampilan tersebut kepada beberapa dompet, aplikasi, dan penjelajah sekaligus.

Dua cara untuk terhubung:

- Adaptor yang kompatibel dengan lightwalletd dan menggunakan `CompactTxStreamer`, sehingga light wallet yang sudah ada dapat mengarah ke adaptor ini tanpa perubahan kode.
- API gRPC `WalletQuery` yang lebih kaya milik Zinder untuk klien yang membutuhkan lebih banyak kapabilitas.

Saat ini masih dalam tahap alpha. API native, tata letak penyimpanan, dan topologi deployment masih terus berkembang. Foundation menjalankan endpoint TLS publik untuk adapter dan API native. Keys dan pemindaian terlindungi tetap berada di dalam dompet.

Lihat halaman [Zinder khusus](/zcash-tech/zinder) untuk arsitektur, persyaratan (node arsip, versi Zebra/Zakura tertentu), dan penyiapan.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) adalah front-end teratestasi khusus yang dibuat oleh [Shielded Labs](https://shieldedlabs.net). Ini bukan pengganti server light-wallet untuk penggunaan umum. Layanan ini berada di depan server light-wallet yang sudah ada dan dirancang untuk mengatasi masalah privasi spesifik pada transaksi batas pool (“turnstile”).

Saat note terlindungi melintasi batas pool (misalnya, berpindah dari Orchard atau Sapling), jumlahnya menjadi terlihat secara on-chain sesuai desain agar turnstile dapat diverifikasi. Karena itu, operator server light wallet biasa dapat mengaitkan alamat IP yang mengirim transaksi dengan jumlah yang terungkap tersebut. zero-indexer mengurangi keterkaitan itu:

- **Shim** kecil (yang berjalan di enclave teratestasi) berada di depan server light-wallet biasa.
- Shim meneruskan transaksi yang melintasi batas pool ke **hub**.
- Setiap sekitar 60 blok (sekitar 25 menit), hub memverifikasi dan menerbitkan batch yang telah diacak.
- Pencarian transaksi juga dilakukan melalui hub agar operator tidak dapat dengan mudah mengawasi dompet mengambil transaksi yang baru saja dikirimnya.

Shim zero-indexer mengimplementasikan protokol light wallet yang sama (ZIP-307), sehingga bagi dompet yang mendukungnya, perubahannya hanya berupa alamat server yang berbeda. Contoh publik meliputi `zero.zec.rocks:443` dan `shield.fastz.cash:443`. Status attestation dipublikasikan di [ZecBlock](https://zecblock.com/network/attestations).

Ini paling relevan jika Anda memindahkan dana antar-pool dan menginginkan perlindungan tambahan agar operator tidak dapat mengaitkan alamat IP Anda dengan jumlah yang terungkap. Untuk sinkronisasi dan pengiriman terlindungi biasa, fitur ini bersifat opsional.

### Menjalankan milik Anda sendiri

Opsi terkuat adalah mengoperasikan server sendiri, sehingga persoalan kepercayaan sepenuhnya teratasi. Server open-source utama adalah:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Buka)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alfa)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, antarmuka front-end khusus)

Layanan ini membaca data dari full validator, jadi Anda juga memerlukan [Zebra](/zcash-tech/zebra-full-node) atau Zakura. Stack yang umum:

- Zebra atau Zakura + lightwalletd
- Zebra atau Zakura + Zaino
- Zakura (tertanam atau jarak jauh) + ztreamer
- Zebra atau Zakura + zingod
- Zebra atau Zakura + Zinder (dengan adapter lightwalletd)
- Server light-wallet yang sudah ada + shim zero-indexer (untuk privasi turnstile)

Server zec.rocks diterapkan menggunakan [Zcash Stack](/guides/zcash-stack), Helm chart sumber terbuka dan kit Compose Docker yang menjalankan Zebra dan lightwalletd (atau Zaino) secara bersamaan.

## Implikasi Praktis

### Daftar server

Dashboard [hosh.zec.rocks](https://hosh.zec.rocks/zec) memantau server publik dan kondisinya, serta menjadi tempat untuk memeriksa layanan yang benar-benar aktif. [status.zec.rocks](https://status.zec.rocks/) menampilkan status layanan. Untuk jaringan fastz.cash, lihat [status.fastz.cash](https://status.fastz.cash). Untuk zingod, lihat [status.zec.global](https://status.zec.global).

Server yang tercantum di dashboard publik pada saat penulisan:

| Server | Catatan |
|:--|:--|
| zec.rocks:443 | Endpoint regional tercantum bersamanya di na.zec.rocks, eu.zec.rocks, ap.zec.rocks, dan sa.zec.rocks |
| zec-node.cakewallet.com:443 | Di domain Cake Wallet |
| zec.0xrpc.io:443 | Dijalankan oleh 0xRPC, yang menyediakan endpoint publik gratis untuk sejumlah chain dan meminta donasi untuk menutupi kapasitas |
| zaino.unsafe.zec.rocks:443 | Sebuah instance Zaino. Perhatikan nama hostnya dan anggap ini eksperimental |
| testnet.zec.rocks:443 | Testnet, dengan instance testnet Zaino yang tercantum di zaino.testnet.unsafe.zec.rocks |
<<<<<<< Updated upstream
| rpc.fastz.cash | Jaringan ztreamer publik oleh Zcash Labs. Periksa status.fastz.cash untuk endpoint regional dan status kesehatan. |
| zec.global | Endpoint publik zingod oleh Zingo Labs. Periksa status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Lakukan sinkronisasi seperti biasa; transaksi turnstile Orchard/Sapling dikirim ke hub bersama yang menerbitkannya secara berkelompok dan diacak. Status atestasi di [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Server zero-indexer milik Zcash Labs, dengan desain yang sama seperti zero.zec.rocks. |
=======
| rpc.fastz.cash | Jaringan ztreamer publik oleh Zcash Labs. Periksa status.fastz.cash untuk mengetahui endpoint regional dan kondisi layanan. |
| zero.zec.rocks:443 | Menjalankan [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): sinkronisasi berlangsung seperti biasa; transaksi Orchard dikirim ke hub bersama yang memublikasikannya. Status attestasi tersedia di [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Server zero-indexer milik Zcash Labs, dengan desain yang sama seperti zero.zec.rocks |
>>>>>>> Stashed changes

Periksa dashboard alih-alih mengandalkan daftar ini. Operator bisa berhenti atau mulai beroperasi, dan informasi di halaman seperti ini bisa kedaluwarsa.

### Mengubah server di dompet Anda

Layak dilakukan jika Anda ingin memilih operator yang Anda percayai, menyebarkan aktivitas ke berbagai operator, atau menunjuk operator milik Anda sendiri.

Jalur menu di bawah ini sudah benar saat halaman ini diperbarui, namun antarmuka dompet dapat berubah, jadi anggaplah ini sebagai petunjuk dan bukan rute yang pasti. Carilah Pengaturan Lanjutan atau opsi server.

#### ZODL

Sebelumnya bernama Zashi. Klik ikon roda gigi di pojok kanan atas, lalu pilih Pengaturan Lanjutan. Tor berada di layar yang sama. ZODL juga menawarkan pintasan Switch server saat kegagalan sinkronisasi disebabkan oleh server yang sudah kedaluwarsa.

Di Android sejak 3.20.0, layar server memiliki tiga mode koneksi: **Privat** (server milik ZODL melalui OHTTP, mode default), **Publik** (server publik tercepat, beralih secara otomatis), dan **Manual** (server yang Anda pilih, termasuk server kustom). Server kustom yang ditetapkan sebelum pembaruan tetap seperti semula.

#### Zkool

Penerus Ywallet dari developer yang sama (Ywallet sendiri sudah tidak dipelihara dan tidak dapat mengikuti jaringan setelah Ironwood). Ikon roda gigi (Buka Pengaturan) di bagian atas layar akun, lalu kolom Light Node Server. Tombol daftar di sebelahnya memilih server yang dikenal, dan pengalih Direct / Tor / Nym / Proxy di bawahnya mengatur cara dompet terhubung.

#### Zingo

Menu hamburger di pojok kiri atas, lalu Settings, kemudian gulir ke bawah.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Menu hamburger di pojok kiri atas, lalu Settings, kemudian Advanced.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Tangkapan layar tersebut diambil pada Maret 2025, dan aplikasi telah merilis pembaruan sejak saat itu, sehingga letak tombol mungkin telah berubah.

## Kesalahan Umum

**Berpikir bahwa server dapat membaca transaksi Anda**. Server tidak dapat melakukannya. Kunci Anda tetap berada di perangkat Anda, dan jumlah serta memo di dalam transaksi terlindungi sepenuhnya tetap terenkripsi — bahkan terhadap penyerang yang telah mengompromikan server tersebut.

**Membaca "terlindungi" sebagai "koneksi anonim"**. Transaksi terlindungi melindungi apa yang terjadi di dalam blockchain. Alamat IP Anda dan waktu aktivitas Anda adalah lapisan terpisah, dan lapisan itulah tepatnya yang dilihat oleh server.

**Dengan asumsi Tor menghapus setiap jejak**. Tor menyembunyikan IP Anda dari server, tetapi hal ini tidak mengubah apa yang dipelajari server dari permintaan yang Anda buat, dan menambahkan latensi pada proses sinkronisasi.

**Memercayai daftar server di halaman wiki**. Operator bisa berhenti atau mulai beroperasi. Periksa [hosh.zec.rocks](https://hosh.zec.rocks/zec) dan [status.fastz.cash](https://status.fastz.cash) untuk mengetahui server yang benar-benar aktif sebelum menghubungkan dompet Anda ke server mana pun.

## Ringkasan

Dompet light memberikan Anda pool terlindungi tanpa memerlukan ruang disk yang besar, yang merupakan pertukaran yang menguntungkan. Namun, bersikaplah jelas mengenai apa yang Anda pertukarkan. Server tidak dapat mengambil dana Anda atau membaca jumlah transaksi terlindungi Anda, tetapi server tersebut berada dalam posisi yang tepat untuk melihat alamat IP Anda dan kapan Anda melakukan transaksi. Gunakan rute melalui Tor, pilih operator Anda dengan sengaja, atau jalankan node Anda sendiri.

## Halaman Terkait

- [Siapa yang Dapat Melihat Zcash Payment](/start-here/who-can-see-your-zcash-payment) — penjelasan tingkat pemula tentang pertanyaan yang sama.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — bagaimana koneksi privat ZODL menyembunyikan alamat IP Anda dari servernya, dan bagaimana perbandingannya dengan Tor.
- [Hal yang Dapat Dilihat oleh Block Explorer](/zcash-tech/what-a-block-explorer-can-see) — hal yang terlihat di blockchain, bukan di server.
- [Zaino](/zcash-tech/zaino) — diagram arsitektur dan peran indexer Rust yang lebih luas.
- [Zinder](/zcash-tech/zinder) — alpha indexer milik Zcash Foundation, yang melayani dompet ringan melalui adapter yang kompatibel dengan lightwalletd.
- [Zebra Full Node](/zcash-tech/zebra-full-node) — validator yang menjadi sumber data bagi server light wallet.
- [Zakura Node](/zcash-tech/zakura-node) — full node alternatif (di-fork dari Zebra, dengan pemangkasan dan snapshot).
- [Zcash Sinkronisasi Wallet](/zcash-tech/zcash-wallet-syncing) — cara dompet Anda memproses compact block yang dikirim oleh server.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexer Rust berkinerja tinggi yang digunakan oleh jaringan fastz.cash.
- [zingod](https://zingolabs.org/zingod/) — indexer produksi Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — front-end teratestasi Shielded Labs untuk migrasi batas pool privat.

**Terakhir diperbarui:** Desember 2026
