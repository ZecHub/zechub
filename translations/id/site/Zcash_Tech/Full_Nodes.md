<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Full Node

Full node menyimpan salinan lengkap blockchain Zcash dan memeriksa setiap blok dan transaksi baru berdasarkan aturan konsensus. Dengan menjalankan node sendiri, Anda memverifikasi chain sendiri alih-alih memercayai server milik orang lain.

## Sekilas

<FaqGlance items='[{"label":"Zebra · Direkomendasikan","text":"Zcash Foundation, ditulis dalam Rust. Implementasi independen. Dompet terpisah (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternatif","text":"Valar Group dengan Project Tachyon. Fork yang kompatibel dengan konsensus dari Zebra, dompet terpisah.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Dipensiunkan","text":"Electric Coin Company. Implementasi asli dengan dompet bawaan. Dihentikan pada 18 Juli 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Mana yang sebaiknya digunakan:** instal Zebra (`zebrad`) sekarang. zcashd sudah tidak tersedia: penghentian pada akhir masa dukungan berlaku pada 18 Juli 2026 di ketinggian blok 3417100, dan node tersebut tidak lagi dapat dijalankan. Node dan dompet kini merupakan program terpisah, dan Zallet terhubung ke node serta menyimpan kunci.

## Sinkronisasi dan persyaratan

| | Zebra | Zakura |
|---|---|---|
| **Rilis terbaru** | 7.0.0 (30 Okt 2026) | 1.8.3 (5 Nov 2026) |
| **Sinkronisasi awal** | Dari genesis, sekitar 20 jam menurut perbandingan yang dilakukan oleh Zakura sendiri | Sekitar 5x lebih cepat, menurut Zakura |
| **Mulai cepat** | Tidak ada | Snapshot chain: sekitar 37 menit untuk arsip, kurang dari 2 menit untuk versi yang dipangkas |
| **Penyimpanan (mainnet)** | Sekitar 300 GB dan terus bertambah | Sekitar 11 GB dengan snapshot yang dipangkas |
| **Perangkat keras** | Disarankan 4 core, RAM 16 GB (minimum 2 core, 4 GB) | Lihat [panduan pengunduhan](https://zakura.com/download/) |
| **Port** | 8233 mainnet, 18233 testnet | Port protokol yang sama |
| **Selengkapnya** | [Zebra Full Node](/zcash-tech/zebra-full-node) | [Zakura Node](/zcash-tech/zakura-node) |

Kecepatan sinkronisasi dan waktu snapshot untuk Zakura merupakan angka dari proyek itu sendiri, bukan hasil pengujian independen.

> **Peningkatan NU7:** NU7 diaktifkan di mainnet pada 6 November 2026 di ketinggian blok 3.543.405, dan Zebra 7.0.0 mendukungnya. Node mainnet harus menjalankan versi yang mendukung NU7 agar dapat mengikuti chain konsensus. Zebra 7 juga memindahkan databasenya dari format v28 ke v29 saat pertama kali dijalankan, tanpa sinkronisasi ulang, tetapi Zebra 6.x tidak dapat membaca v29, sehingga penurunan versi mengharuskan sinkronisasi ulang penuh. Cadangkan direktori `state/v28` sebelum melakukan peningkatan. Periksa [Zebra rilis](https://github.com/ZcashFoundation/zebra/releases) untuk mengetahui versi terkini.

## Fungsi full node

Full node menjalankan salinan lengkap blockchain dan memberi Anda akses ke fitur protokol. Node ini menyimpan catatan lengkap setiap transaksi sejak genesis, sehingga dapat memverifikasi keabsahan transaksi dan blok baru saat ditambahkan.

## Implementasi

### Zebra

Zebra adalah full node independen yang siap digunakan di lingkungan produksi, dibuat oleh Zcash Foundation dan ditulis dalam Rust. Node ini memvalidasi blok dan transaksi, berpartisipasi dalam jaringan peer-to-peer, serta menyediakan antarmuka RPC untuk aplikasi.

Dompet merupakan komponen terpisah: [Zallet](https://github.com/zcash/zallet) terhubung ke node Zebra dan menangani kunci serta saldo. Ini menggantikan zcashd, yang menggabungkan node dan dompet dalam satu proses.

Untuk melayani dompet ringan terlindungi, node dijalankan bersama sebuah pengindeks: [lightwalletd](https://github.com/zcash/lightwalletd) yang sudah mapan atau [Zaino](/zcash-tech/zaino) yang lebih baru.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Buku Zebra](https://zebra.zfnd.org), untuk petunjuk penyiapan
- [Zebra Full Node](/zcash-tech/zebra-full-node): langkah instalasi, konfigurasi, dan persyaratan perangkat keras

### Zakura

Zakura adalah full node kedua yang kompatibel dengan konsensus, merupakan fork dari Zebra dan dikembangkan oleh Valar Group bersama Project Tachyon. Node ini mengikuti aturan protokol yang sama serta menambahkan sinkronisasi yang lebih cepat, pemangkasan blok, dan lapisan kompatibilitas RPC zcashd. Lihat [Zakura Node](/zcash-tech/zakura-node).

### zcashd (dipensiunkan)

> **zcashd telah dipensiunkan.** Electric Coin Company [mengumumkan penghentian](https://z.cash/support/zcashd-deprecation/). Penghentian otomatis pada akhir masa dukungan berlaku pada 18 Juli 2026 di ketinggian blok 3417100: setiap node zcashd 6.20.0 yang tidak dimodifikasi berhenti pada ketinggian tersebut dan tidak dapat dijalankan ulang, serta perangkat lunak tersebut tidak mendukung NU6.3. Gunakan Zebra. Jika Anda memiliki zcashd `wallet.dat`, ikuti [Panduan Migrasi: zcashd ke zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd adalah full node asli untuk Zcash, dikembangkan dan dikelola oleh Electric Coin Company, dan menyediakan fungsinya bagi aplikasi melalui antarmuka RPC. [lightwalletd](https://github.com/zcash/lightwalletd) adalah contoh aplikasi yang dibangun di atas full node agar developer dapat menyediakan dompet ringan terlindungi yang ramah perangkat seluler tanpa berkomunikasi langsung dengan node. Referensi: [buku zcashd](https://zcash.github.io/zcash/).

## Alasan menjalankan node sendiri

- **Kesehatan jaringan.** Setiap node mendukung desentralisasi, membantu mencegah kendali oleh pihak yang berniat jahat, dan menjaga ketahanan jaringan terhadap sejumlah bentuk gangguan. DNS seeder menyediakan daftar node tepercaya agar transaksi dapat diteruskan.
- **Verifikasi independen.** Anda memeriksa sendiri setiap transaksi dan blok, sehingga terhindar dari sejumlah risiko privasi saat menggunakan layanan pihak ketiga untuk melakukan verifikasi.
- **Koneksi privat.** Node Anda sendiri dapat terhubung ke jaringan melalui [Tor](https://zcash.github.io/zcash/user/tor.html), dan pengguna lain kemudian dapat mengakses node Anda secara privat melalui alamat .onion-nya.
- **Penambangan.** Penambang memerlukan full node untuk RPC penambangan seperti `getblocktemplate` dan `getmininginfo`. Lihat [Panduan Penambangan](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) atau halaman Forum Komunitas untuk [Zcash Penambang](https://forum.zcashcommunity.com/c/mining/13).
- **Data jaringan.** Contoh platform: [Zcash Block Explorer](https://mainnet.zcashexplorer.app) dan [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Anda juga dapat membantu dengan menjalankan pengujian, mengusulkan perbaikan, dan menyediakan metrik.

## Kesalahan umum

- Membuat atau menginstal zcashd dan berharap node dapat berfungsi. zcashd dihentikan pada ketinggian penghentian dan tidak akan dijalankan ulang.
- Menjalankan node dan berasumsi bahwa dompet seluler Anda kini menggunakannya. Dompet ringan akan terus terhubung ke server yang dikonfigurasikan untuknya sampai Anda mengarahkannya ke node sendiri. Lihat [Node Dompet Ringan](/zcash-tech/lightwallet-nodes).
- Hanya menjalankan `zebrad` dan berharap dompet ringan dapat terhubung. Node memerlukan pengindeks di dekatnya, yaitu lightwalletd atau [Zaino](/zcash-tech/zaino).
- Mencari RPC dompet di node. Kunci dan saldo telah dipindahkan ke Zallet.

## Halaman terkait

- [Zebra Full Node](/zcash-tech/zebra-full-node) - menginstal, mengonfigurasi, dan menjalankan node yang direkomendasikan
- [Zakura Node](/zcash-tech/zakura-node) - implementasi node kedua, yang merupakan fork dari Zebra
- [Node Dompet Ringan](/zcash-tech/lightwallet-nodes) - server yang dimintai data oleh dompet ringan
- [Zaino](/zcash-tech/zaino) - pengindeks Rust yang melayani dompet ringan
- [Zinder](/zcash-tech/zinder) - pengindeks alfa milik Zcash Foundation untuk Zebra dan Zakura
- [Menjalankan Layanan Zcash di NixOS](/guides/zcash-nixos) - Zebra, Zakura, dan pengindeks sebagai layanan NixOS terisolasi dengan zcash.nix
- [Zcash Sinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing) - alasan sinkronisasi bekerja seperti itu

## Bacaan lanjutan

- [Dokumentasi dukungan](https://zcash.readthedocs.io/en/latest/)
- [server Discord](https://discord.gg/zcash), atau hubungi kami melalui [X](https://X.com/ZecHub)
