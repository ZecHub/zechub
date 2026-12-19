<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Full Node

## Ringkasan

- Full node menyimpan salinan lengkap blockchain Zcash dan memeriksa setiap blok dan transaksi baru berdasarkan aturan konsensus.
- Zebra (`zebrad`) adalah node yang harus Anda instal saat ini. Zakura adalah implementasi kedua yang di-fork dari Zebra.
- zcashd sudah dihentikan. Batas akhir dukungannya tercapai pada 18 Juli 2026 di ketinggian blok 3417100, dan node tersebut tidak lagi dapat dijalankan.
- Node dan dompet kini merupakan program terpisah. [Zallet](https://github.com/zcash/zallet) berjalan dengan node dan menyimpan kunci.
- Menjalankan node sendiri memberi Anda verifikasi independen dan menghilangkan kebutuhan untuk memercayai server milik orang lain.


## Versi dan peningkatan jaringan

Selalu instal **rilis terbaru** dari halaman rilis proyek GitHub. Rilis Zebra dan Zakura berhenti berjalan di Mainnet pada ketinggian blok akhir dukungan yang ditetapkan di dalamnya (sering kali hanya beberapa minggu setelah rilis), sehingga nomor versi yang disalin dari panduan akan menjadi kedaluwarsa.

- [Zebra rilis](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura rilis](https://github.com/zakura-core/zakura/releases)

> **Peningkatan NU8**  
> NU8 diaktifkan di Mainnet pada blok **3,685,000** (sekitar pukul 03:22 UTC pada 17 Desember 2026).  
> - Zebra versi 8.0.0 dan yang lebih baru mendukungnya. Node Mainnet harus menjalankan versi yang mendukung NU8 agar dapat mengikuti rantai konsensus setelah ketinggian tersebut.  
> - Zakura versi 1.10.0 dan yang lebih baru mendukungnya.  
>  
> NU8 menambahkan transaksi V7 dan pembayaran transparan pascakuantum (tanda tangan Bonsai). Dana yang sudah berada di Sapling masih dapat dipindahkan keluar, tetapi tidak ada nilai baru yang dapat masuk ke pool Sapling.  
>  
> **Database (Zebra):** Zebra versi 8.0.0 memindahkan database status dari format v29 ke v30 saat pertama kali dijalankan (tidak perlu sinkronisasi ulang). Pemindahan ini hanya satu arah — rilis sebelumnya tidak dapat membaca v30. Cadangkan `state/v29` (di luar direktori cache) sebelum melakukan peningkatan. Peningkatan langsung dari Zebra versi 6.x memerlukan sinkronisasi ulang penuh.  
>  
> Periksa halaman rilis di atas untuk mengetahui versi terkini dan batas akhir dukungan berikutnya.

## Penjelasan Inti

Full node adalah perangkat lunak yang menjalankan salinan lengkap blockchain suatu mata uang kripto, sehingga Anda dapat mengakses fitur protokolnya.

Full node menyimpan catatan lengkap setiap transaksi sejak genesis, sehingga dapat memverifikasi keabsahan transaksi dan blok baru yang ditambahkan ke blockchain.

## Implementasi Node

### Zebra

Zebra adalah implementasi full node independen yang siap digunakan di lingkungan produksi untuk protokol Zcash, dibuat oleh Zcash Foundation dan ditulis dalam Rust. Karena zcashd sudah dihentikan, Zebra (`zebrad`) adalah full node yang direkomendasikan untuk penerapan baru.

Zebra memvalidasi blok dan transaksi, berpartisipasi dalam jaringan peer-to-peer, serta menyediakan antarmuka RPC untuk aplikasi. Dompet merupakan komponen terpisah: [Zallet](https://github.com/zcash/zallet) berjalan dengan node Zebra dan menangani kunci serta saldo. Ini menggantikan zcashd, yang menggabungkan node dan dompet dalam satu proses.

Untuk melayani dompet ringan terlindungi, node berjalan bersama pengindeks, baik [lightwalletd](https://github.com/zcash/lightwalletd) yang sudah mapan maupun [Zaino](/zcash-tech/zaino) yang lebih baru.

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Buku Zebra](https://zebra.zfnd.org)  
[Zebra Full Node](/zcash-tech/zebra-full-node) — langkah instalasi, konfigurasi, dan persyaratan perangkat keras

### Zakura

Zakura adalah full node kedua yang kompatibel dengan konsensus, di-fork dari Zebra dan dikembangkan oleh Valar Group bersama Project Tachyon. Node ini mengikuti aturan protokol yang sama serta menambahkan sinkronisasi lebih cepat, pemangkasan blok, dan lapisan kompatibilitas RPC zcashd. Lihat [Zakura Node](/zcash-tech/zakura-node).

### zcashd (dihentikan)

> **Catatan:** zcashd sudah dihentikan. Electric Coin Company [mengumumkan penghentian dukungan](https://z.cash/support/zcashd-deprecation/), dan batas akhir dukungan otomatis tercapai pada 18 Juli 2026 di ketinggian blok 3417100. Setiap node zcashd versi 6.20.0 yang tidak dimodifikasi berhenti pada ketinggian tersebut dan menolak untuk dijalankan kembali. Perangkat lunak ini tidak mendukung NU6.3. Gunakan Zebra. Jika Anda memiliki zcashd `wallet.dat`, ikuti [Panduan Migrasi: zcashd ke zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd adalah implementasi full node asli untuk Zcash, dikembangkan dan dikelola oleh Electric Coin Company. Implementasi ini tidak lagi dapat digunakan di mainnet.

[Buku zcashd](https://zcash.github.io/zcash/) (historis)  
[Dokumentasi RPC](https://zcash.github.io/rpc/) (historis)

## Implikasi Praktis

### Jaringan

Dengan menjalankan full node, Anda membantu memperkuat jaringan Zcash dengan mendukung desentralisasinya. Hal ini membantu mencegah kendali oleh pihak yang berniat jahat dan menjaga ketahanan jaringan terhadap beberapa bentuk gangguan.

DNS seeder menyediakan daftar node lain yang dapat diandalkan. DNS seeder milik Zcash Foundation menjalankan [Zeeder](https://github.com/ZcashFoundation/zeeder), DNS seeder yang ditulis dalam Rust dan menggantikan dnsseeder berbasis CoreDNS. Image-nya diterbitkan sebagai `zfnd/zeeder`; nama `zfnd/dnsseeder` yang lebih lama sedang dihentikan.

### Statistik Jaringan

Contoh platform yang menyediakan akses ke data jaringan Zcash:

- [ZecHub Dashboard](https://zechub.wiki/dashboard)
- [ZecHub Statistik Chain](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics data jaringan](https://docs.coinmetrics.io/network-data/network-data-overview)

Anda juga dapat berkontribusi dengan menjalankan pengujian, mengusulkan peningkatan, atau menyediakan metrik.

### Penambangan

Penambang memerlukan full node untuk mengakses RPC terkait penambangan seperti `getblocktemplate` dan `getmininginfo`.

Baca [Panduan Penambangan](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) atau bergabunglah di bagian forum [Zcash Penambang](https://forum.zcashcommunity.com/c/mining/13).

### Privasi

Menjalankan full node memungkinkan Anda memverifikasi secara independen semua transaksi dan blok di jaringan Zcash serta menghindari beberapa risiko privasi yang terkait dengan layanan pihak ketiga.

Anda juga dapat terhubung ke jaringan melalui [Tor](https://zcash.github.io/zcash/user/tor.html), yang memungkinkan pengguna lain menjangkau node Anda di alamat `.onion`.

## Kesalahan Umum

- Membangun zcashd dari instruksi lama dan mengharapkan node berfungsi. Berkas binari tersebut berhenti pada ketinggian penghentian dukungan.
- Menjalankan node dan menganggap dompet seluler Anda kini menggunakannya. Dompet ringan akan tetap terhubung ke server yang dikonfigurasikan untuknya sampai Anda mengarahkannya ke node sendiri. Lihat [Node Lightwallet](/zcash-tech/lightwallet-nodes).
- Hanya menjalankan `zebrad` dan mengharapkan dompet ringan dapat terhubung. Node memerlukan pengindeks yang berjalan bersamanya, baik lightwalletd maupun [Zaino](/zcash-tech/zaino).
- Mencari RPC dompet di node. Kunci dan saldo kini ditangani oleh Zallet.

## Panduan Terkait

**Penyiapan & varian**
- [Zebra Full Node](/zcash-tech/zebra-full-node) — instal, konfigurasikan, dan jalankan node yang direkomendasikan
- [Jalankan Full Node di Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Full Node Zebra yang Diperkuat](/guides/hardened-zebrad) — sandboxing systemd
- [Z3 Stack](/zcash-tech/z3-stack) — paket Zebra + Zallet (+ Zaino opsional)
- [Menjalankan Layanan Zcash di NixOS](/guides/zcash-nixos)
- [Zakura Node](/zcash-tech/zakura-node)

**Migrasi & operasi**
- [Panduan Migrasi: zcashd ke zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Panduan Praktis: RPC Node Zcash dan Pengindeksan Blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — penerapan Kubernetes / Docker Compose

**Komponen terkait**
- [Node Lightwallet](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Sinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing)
- [Zcash Panduan Penambangan](/using-zcash/zcash-mining-guide)

## Pembelajaran Lebih Lanjut

- [Dokumentasi Dukungan](https://zcash.readthedocs.io/en/latest/)
- [Discord Server](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
