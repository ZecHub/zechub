<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

<<<<<<< HEAD
# Panduan Penambangan Zcash: Bergabung dengan Pool Penambangan Menggunakan Perangkat Keras Pribadi

Arahkan Equihash ASIC (atau GPU untuk hobi) kamu ke pool, berbagi pekerjaan dengan penambang lain, dan dapatkan pembayaran ZEC yang stabil alih-alih menunggu bertahun-tahun untuk menemukan blok sendirian.

> **Bacaan lanjutan**  
> Untuk panduan lapangan pelengkap yang berfokus pada privasi dan membahas penambangan di rumah (termasuk daya 240 V dan pemanfaatan kembali panas), pool tanpa akun / bebas KYC, pembayaran terlindungi, penambangan yang dihosting, dan penyewaan hashrate, lihat [minezec.org](https://minezec.org/). Ini adalah sumber daya komunitas independen.

## Ringkasan

* Zcash menggunakan [Equihash](/zcash-tech/equihash) proof of work. ASIC mendominasi jaringan, jadi GPU terutama digunakan oleh penghobi dan untuk pengujian.
* Penambangan solo jarang menemukan blok jika menggunakan perangkat dengan skala kecil. Pool menggabungkan hashrate dan membayarmu berdasarkan bagian dari setiap blok yang ditemukan.
* Kamu memerlukan tiga hal: alamat dompet Zcash untuk menerima pembayaran, perangkat keras penambangan, dan perangkat lunak penambangan (atau dashboard bawaan ASIC).
* Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Segera lindungi pembayaran transparan.
* Pool berbeda dalam hal biaya (biasanya 0–3%), metode pembayaran (PPLNS, PPS+, TIDES, dll.), pembayaran minimum, dukungan terlindungi, dan lokasi server.
* Periksa profitabilitas terlebih dahulu: harga listrik, biaya perangkat keras, dan harga ZEC menentukan apakah penambangan menghasilkan keuntungan.
* Opsi lanjutan: jalankan Zebra atau node [Zakura](/zcash-tech/zakura-node) milikmu sendiri dan menambang melalui RPC-nya `getblocktemplate`.

## Penjelasan Inti

Penambangan adalah cara membuat blok Zcash baru. Para penambang berlomba memecahkan teka-teki Equihash; solusi valid pertama akan menambahkan blok berikutnya dan menghasilkan imbalan blok. Semakin banyak hashrate yang kamu sumbangkan, semakin sering kamu menang, tetapi dengan kondisi jaringan saat ini, satu perangkat penambangan rumahan hampir tidak akan pernah menang sendirian.

Pool penambangan mengatasi hal itu. Pool membagikan pekerjaan dalam bagian-bagian lebih kecil yang disebut share kepada setiap penambang. Setiap share yang diterima membuktikan bahwa kamu telah menyumbangkan hashrate. Saat siapa pun di pool menemukan blok, imbalannya dibagi berdasarkan share, dan kamu dibayar secara otomatis setelah saldo melewati batas minimum pool.

Penyiapan ini terdiri dari lima bagian, yang dijelaskan langkah demi langkah di bawah:

1. Alamat dompet untuk menerima pembayaran.
2. Perangkat keras: terutama ASIC Equihash (GPU hanya untuk hobi/pengujian).
3. Pool (tersedia pilihan dengan atau tanpa akun).
4. Perangkat lunak penambangan yang diarahkan ke server stratum pool, dengan `YOUR_ADDRESS.WORKER_NAME` sebagai nama pengguna.
5. Pemantauan: share yang diterima, hashrate, suhu, dan saldo yang belum dibayarkan.

## Pendahuluan

Zcash (ZEC) adalah cryptocurrency yang berfokus pada privasi dan menggunakan algoritma proof of work Equihash untuk penambangan. Menambang Zcash melibatkan penggunaan daya komputasi untuk memecahkan masalah matematika yang rumit, memvalidasi transaksi, dan mengamankan jaringan sebagai imbalan atas reward ZEC. Karena tingkat kesulitan jaringan yang tinggi, penambangan solo tidak disarankan bagi sebagian besar pengguna. Bergabung dengan pool penambangan adalah cara terbaik untuk memperoleh imbalan secara konsisten dengan menggabungkan hash power kamu dengan milik orang lain.

Panduan ini berfokus pada penambangan Zcash menggunakan perangkat keras pribadi. ASIC jauh lebih efisien daripada GPU. Periksa profitabilitas menggunakan alat seperti [WhatToMine](https://whattomine.com/) atau kalkulator [minezec.org](https://minezec.org/calculator/), karena biaya listrik, harga perangkat keras, dan harga ZEC semuanya memengaruhi hasilnya. Penambangan mungkin tidak menguntungkan bagi semua orang; teliti peraturan setempat dan tarif energi.
=======
# Panduan Mining Zcash: Bergabung dengan Pool Mining Menggunakan Perangkat Keras Pribadi

Arahkan ASIC Equihash milikmu (atau GPU untuk hobi) ke sebuah pool, bagikan pekerjaan dengan penambang lain, dan dapatkan pembayaran ZEC yang stabil alih-alih menunggu bertahun-tahun untuk sebuah blok solo.

> **Bacaan lebih lanjut**  
> Untuk panduan lapangan pelengkap yang berfokus pada privasi dan mencakup mining di rumah (termasuk daya 240 V serta pemanfaatan ulang panas), pool tanpa akun / bebas KYC, pembayaran terlindungi, hosted mining, dan penyewaan hashrate, lihat [minezec.org](https://minezec.org/). Ini adalah sumber daya komunitas independen.

## Ringkasan

* Zcash menggunakan proof of work [Equihash](/zcash-tech/equihash). ASIC mendominasi jaringan, sehingga GPU terutama digunakan untuk penghobi dan pengujian.
* Mining solo jarang menemukan blok untuk pengaturan kecil. Pool menggabungkan hashrate dan membayarkan kepadamu bagian dari setiap blok yang ditemukannya.
* Kamu membutuhkan tiga hal: alamat dompet Zcash untuk pembayaran, perangkat keras mining, dan perangkat lunak mining (atau dashboard bawaan ASIC).
* Pilih alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Lindungi pembayaran transparan sesegera mungkin.
* Pool berbeda dalam biaya (biasanya 0–3%), metode pembayaran (PPLNS, PPS+, TIDES, dan sebagainya), pembayaran minimum, dukungan terlindungi, dan lokasi server.
* Periksa profitabilitas terlebih dahulu: harga listrik, biaya perangkat keras, dan harga ZEC menentukan apakah mining menghasilkan keuntungan atau tidak.
* Jalur lanjutan: jalankan node Zebra atau node [Zakura](/zcash-tech/zakura-node) milikmu sendiri dan lakukan mining melalui RPC `getblocktemplate` miliknya.

## Penjelasan Inti

Mining adalah cara blok Zcash baru dibuat. Para penambang berlomba menyelesaikan teka-teki Equihash; solusi valid pertama menambahkan blok berikutnya dan memperoleh hadiah blok. Semakin banyak hashrate yang kamu sumbangkan, semakin sering kamu menang, tetapi melawan jaringan saat ini, satu rig rumahan hampir tidak pernah menang sendiri.

Pool mining menyelesaikan masalah itu. Pool memberikan setiap penambang bagian pekerjaan yang lebih kecil, yang disebut share. Setiap share yang diterima membuktikan bahwa kamu menyumbangkan hashrate. Ketika siapa pun di pool menemukan blok, hadiah dibagi berdasarkan share, dan kamu dibayar secara otomatis setelah saldo kamu melewati batas minimum pool.

Pengaturannya memiliki lima bagian, yang dibahas langkah demi langkah di bawah ini:

1. Alamat dompet untuk menerima pembayaran.
2. Perangkat keras: terutama ASIC Equihash (GPU hanya untuk hobi/pengujian).
3. Pool (tersedia pilihan dengan akun atau tanpa akun).
4. Perangkat lunak mining yang diarahkan ke server stratum pool, dengan `YOUR_ADDRESS.WORKER_NAME` sebagai nama pengguna.
5. Pemantauan: share yang diterima, hashrate, suhu, dan saldo belum dibayarkan.

## Pendahuluan

Zcash (ZEC) adalah cryptocurrency berfokus pada privasi yang menggunakan algoritma proof-of-work Equihash untuk mining. Mining Zcash melibatkan penggunaan daya komputasi untuk menyelesaikan masalah matematika yang kompleks, memvalidasi transaksi, dan mengamankan jaringan sebagai imbalan atas hadiah ZEC. Karena tingkat kesulitan jaringan yang tinggi, mining solo tidak direkomendasikan bagi sebagian besar pengguna. Bergabung dengan pool mining adalah cara terbaik untuk memperoleh hadiah yang konsisten dengan menggabungkan daya hash milikmu dengan orang lain.

Panduan ini berfokus pada mining Zcash menggunakan perangkat keras pribadi. ASIC jauh lebih efisien daripada GPU. Periksa profitabilitas dengan alat seperti [WhatToMine](https://whattomine.com/) atau kalkulator [minezec.org](https://minezec.org/calculator/), karena biaya listrik, harga perangkat keras, dan harga ZEC semuanya mengubah hasilnya. Mining mungkin tidak menguntungkan bagi semua orang; teliti peraturan lokal dan tarif energi.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Waktu blok dan hadiah

<<<<<<< HEAD
NU7 mengaktifkan ZIP 218, yang mempersingkat target waktu blok dari 75 detik menjadi 25 detik (3.456 blok per hari) dan menetapkan subsidi blok sebesar 0,52083333 ZEC. Dari setiap subsidi, 80% diberikan kepada penambang (~0,4167 ZEC), 12% ke dana yang dikendalikan pemegang koin, dan 8% ke Zcash Community Grants. Penerbitan harian tetap kurang lebih sama seperti sebelum NU7 karena blok muncul tiga kali lebih sering. Interval halving adalah 5.040.000 blok. Lihat [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy) untuk jadwal lengkap.

Bagi penambang, artinya blok dan share pool muncul lebih sering, dengan imbalan yang lebih kecil untuk setiap blok. Perkiraan bagianmu dari imbalan harian tetap bergantung pada hashrate kamu dibandingkan dengan seluruh jaringan.
=======
NU7 mengaktifkan ZIP 218, yang mempersingkat target waktu blok dari 75 detik menjadi 25 detik (3.456 blok per hari) dan menetapkan subsidi blok sebesar 0,52083333 ZEC. Dari setiap subsidi, 80% diberikan kepada penambang (~0,4167 ZEC), 12% kepada dana yang dikendalikan pemegang koin, dan 8% kepada Zcash Community Grants. Penerbitan harian tetap kurang lebih sama seperti sebelum NU7 karena blok tiba tiga kali lebih sering. Interval halving adalah 5.040.000 blok. Lihat [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy) untuk jadwal lengkap.

Bagi penambang, ini berarti blok dan share pool datang lebih sering, dengan hadiah yang lebih kecil untuk masing-masingnya. Bagian yang kamu harapkan dari hadiah harian tetap bergantung pada hashrate kamu dibandingkan dengan seluruh jaringan.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Persyaratan

### Perangkat Keras

**Mining ASIC (direkomendasikan):**

<<<<<<< HEAD
- ASIC yang kompatibel dengan Equihash seperti Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) atau unit seri Z15 yang lebih lama.
- ASIC Equihash ukuran penuh saat ini biasanya memerlukan sirkuit khusus 200–240 V (serupa dengan stopkontak untuk pengering pakaian). Rencanakan beban berkelanjutan dan pemasangan listrik yang tepat.
- Mesin ini berisik (~75 dB) dan menghasilkan panas yang cukup besar. Cocok digunakan di tempat khusus seperti garasi, bengkel, atau luar ruangan. Panasnya dapat dimanfaatkan kembali untuk menghangatkan ruangan pada bulan-bulan yang lebih dingin.
- Beli dari sumber tepercaya. Unit rumahan yang lebih kecil dan berdaya rendah sedang dikembangkan; verifikasi spesifikasinya sebelum membeli.
=======
- ASIC yang kompatibel dengan Equihash seperti Antminer Bitmain Z15 Pro (~840 kSol/s, ~2.780 W) atau unit seri Z15 yang lebih lama.
- ASIC Equihash ukuran penuh saat ini biasanya memerlukan sirkuit 200–240 V khusus (serupa dengan stopkontak pengering pakaian). Rencanakan beban berkelanjutan dan instalasi listrik yang tepat.
- Mesin ini berisik (~75 dB) dan menghasilkan panas yang signifikan. Cocok untuk ruang khusus seperti garasi, bengkel, atau luar ruangan. Panasnya dapat digunakan kembali untuk pemanasan ruangan pada bulan-bulan yang lebih dingin.
- Beli dari sumber tepercaya. Unit rumahan berdaya lebih kecil/rendah yang baru sedang dikembangkan; verifikasi spesifikasinya sebelum membeli.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Mining GPU (hanya hobi / pengujian):**

<<<<<<< HEAD
- GPU NVIDIA atau AMD dengan VRAM minimal 4 GB (misalnya RTX 3060 atau yang serupa).
- Jauh kurang efisien dibandingkan ASIC. Rig dengan beberapa GPU dapat mencapai hashrate sedang, tetapi tidak kompetitif dari segi profitabilitas.
- Memerlukan motherboard yang sesuai, PSU yang memadai, dan pendinginan yang baik.

**Umum:** Koneksi internet stabil dan komputer untuk penyiapan/pemantauan. ASIC mendominasi jaringan.

### Perangkat Lunak

- **Sistem Operasi:** Windows 10/11 atau Linux (Ubuntu disarankan agar stabil).
- **Perangkat Lunak Penambangan:**
  - Untuk ASIC: Gunakan firmware/dashboard bawaan dari produsen (misalnya antarmuka web milik Bitmain).
  - Untuk GPU: lolMiner (mendukung AMD/NVIDIA), GMiner, atau miniZ (berfokus pada NVIDIA). Unduh dari repo resmi GitHub (misalnya github.com/Lolliedieb/lolMiner-releases).
- **Dompet:** Dompet Zcash untuk menerima pembayaran. Rekomendasi:
  - Terlindungi/terpadu: ZODL Wallet, Zingo (seluler/desktop), Zkool (seluler/desktop).
  - Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya.
  - Alamat transparan (`t1…`) lebih sederhana, tetapi privasinya lebih rendah — segera lindungi dananya.
  - Unduh dari [wallets](/using-zcash/wallets). Cadangkan frasa pemulihan dengan aman.

### Lainnya

- **Listrik:** Hitung biaya dengan cermat. Z15 Pro menggunakan daya ~2,8 kW secara terus-menerus.
- **Antivirus:** Nonaktifkan selama penyiapan karena antivirus dapat menandai perangkat lunak penambangan sebagai ancaman.
- **Catatan privasi:** Koin yang baru ditambang tidak memiliki riwayat pembelian on-chain. Sinyal off-chain (catatan pembelian perangkat keras, tagihan listrik, alamat IP yang terhubung ke pool) tetap dapat tercatat. Jika memungkinkan, utamakan pool tanpa akun dan pembayaran terlindungi.

## Panduan Langkah demi Langkah untuk Bergabung dengan Pool Penambangan
=======
- GPU NVIDIA atau AMD dengan setidaknya 4 GB VRAM (misalnya RTX 3060 atau yang serupa).
- Jauh kurang efisien dibandingkan ASIC. Rig multi-GPU dapat mencapai hashrate sederhana, tetapi tidak kompetitif untuk profitabilitas.
- Memerlukan motherboard yang sesuai, PSU yang memadai, dan pendinginan yang baik.

**Umum:** Internet stabil dan komputer untuk pengaturan/pemantauan. ASIC mendominasi jaringan.

### Perangkat Lunak

- **Sistem Operasi:** Windows 10/11 atau Linux (Ubuntu direkomendasikan untuk stabilitas).
- **Perangkat Lunak Mining:**
  - Untuk ASIC: Gunakan firmware/dashboard bawaan produsen (misalnya antarmuka web Bitmain).
  - Untuk GPU: lolMiner (mendukung AMD/NVIDIA), GMiner, atau miniZ (berfokus pada NVIDIA). Unduh dari repositori GitHub resmi (misalnya github.com/Lolliedieb/lolMiner-releases).
- **Dompet:** Dompet Zcash untuk menerima pembayaran. Rekomendasi:
  - Terlindungi / terpadu: Dompet ZODL, Zingo (Seluler/Desktop), Zkool (seluler/desktop).
  - Pilih alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya.
  - Alamat transparan (`t1…`) lebih sederhana tetapi kurang privat — lindungi sesegera mungkin.
  - Unduh dari [wallets](/using-zcash/wallets). Cadangkan frasa pemulihan kamu dengan aman.

### Lainnya

- **Listrik:** Hitung biaya dengan cermat. Sebuah Z15 Pro menarik daya ~2,8 kW secara terus-menerus.
- **Antivirus:** Nonaktifkan selama pengaturan karena mungkin menandai miner sebagai ancaman.
- **Catatan privasi:** Koin yang baru ditambang tidak memiliki riwayat pembelian on-chain. Sinyal off-chain (catatan pembelian perangkat keras, tagihan listrik, alamat IP ke pool) tetap dapat ada. Pilih pool tanpa akun dan pembayaran terlindungi jika memungkinkan.

## Panduan Langkah demi Langkah untuk Bergabung dengan Pool Mining
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Langkah 1: Siapkan Dompet Zcash

<<<<<<< HEAD
1. Unduh dan pasang dompet dari situs web resmi Zcash [wallets](/using-zcash/wallets).
2. Buat dompet baru dan cadangkan frasa pemulihan dengan aman.
3. Buat alamat penerima. Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Catat alamatnya.
4. Jika menggunakan alamat transparan (`t1…`), gunakan alamat tersebut hanya untuk penambangan dan segera lindungi dananya.
=======
1. Unduh dan instal dompet dari situs web resmi Zcash [wallets](/using-zcash/wallets).
2. Buat dompet baru dan cadangkan frasa pemulihan kamu dengan aman.
3. Buat alamat penerima. Pilih alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Catat alamat tersebut.
4. Jika menggunakan alamat transparan (`t1…`), gunakan hanya untuk mining dan lindungi dana sesegera mungkin.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Langkah 2: Siapkan Perangkat Keras Kamu

**Untuk ASIC:**

<<<<<<< HEAD
1. Sambungkan ASIC ke sirkuit listrik 200–240 V yang sesuai dan ke Ethernet.
2. Cari alamat IP-nya menggunakan pemindai jaringan atau alat dari produsen.
3. Buka dashboard web (kredensial bawaan biasanya root/root — ganti kredensial tersebut).
=======
1. Hubungkan ASIC ke sirkuit daya 200–240 V yang sesuai dan Ethernet.
2. Temukan alamat IP-nya menggunakan pemindai jaringan atau alat produsen.
3. Akses dashboard web (kredensial default sering kali root/root — ubah kredensial tersebut).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**Untuk GPU (hanya hobi):**

<<<<<<< HEAD
1. Pasang GPU di PC dan perbarui driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Lakukan overclock jika sudah berpengalaman (gunakan MSI Afterburner untuk stabilitas; targetkan +100-200 pada clock inti, -500 pada memori agar efisien).

> **Peringatan:** Pastikan ventilasi memadai. Penambangan menghasilkan panas yang cukup besar. Mulailah dari skala kecil untuk menguji.

### Langkah 3: Pilih dan Bergabung dengan Pool Penambangan

Pool penambangan membagikan pekerjaan dan membagi imbalan berdasarkan hashrate yang kamu sumbangkan. Pilih pool berdasarkan biaya (biasanya 0–3%), metode pembayaran, pembayaran minimum, dukungan terlindungi/terpadu, lokasi server (latensi rendah), keandalan, serta apakah akun atau KYC diwajibkan.

**Pool yang digunakan komunitas.** Biaya, batas minimum pembayaran, dan aturan dapat berubah — pastikan kembali di situs setiap pool:

- **2Miners** (zec.2miners.com): biaya ~1%, PPLNS (tersedia opsi solo), tidak perlu registrasi.
- **F2Pool** (zec.f2pool.com): bergaya PPS+, mendukung banyak koin.
- **ViaBTC** (zec.viabtc.com): opsi PPS+/PPLNS, server global.
- **AntPool** (zec.antpool.com): terkait dengan Bitmain, ramah untuk ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool penambangan Zcash profesional oleh Foundry Digital. Menggunakan pembayaran PPLNS, menawarkan pelacakan imbalan yang transparan dan dukungan setingkat perusahaan. Paling cocok untuk penambang ASIC institusional dan skala besar; memerlukan verifikasi akun.
- **Luxor**: Pool mapan dengan opsi FPPS.
- **Sovright** (mining.sovright.com): pool Zcash berbasis Stratum V2 yang dijalankan sebagai testnet publik. Belum ada pembayaran ZEC yang sebenarnya, jadi gunakan pool ini untuk menguji penyiapanmu, bukan sebagai sumber penghasilan. Lihat bagian khusus di bawah untuk detailnya.
- Lainnya: Kryptex Pool, Sluicey, dan pilihan lain yang lebih kecil tanpa akun.

Untuk direktori yang berfokus pada privasi dan mengutamakan pool tanpa akun/bebas KYC (termasuk pilihan dengan coinbase terlindungi atau pembayaran `u1`), lihat [minezec.org/pools](https://minezec.org/pools/). Jika memungkinkan, utamakan pool yang lebih kecil untuk mendukung desentralisasi. Selalu verifikasi endpoint stratum, biaya, dan aturan pembayaran terbaru di situs pool itu sendiri.

1. Kunjungi situs web pool (atau catat alamat stratum untuk pool tanpa akun).
2. Buat akun jika diwajibkan, atau langsung gunakan alamat dompetmu.
3. Tambahkan alamat dompet Zcash untuk menerima pembayaran.
4. Catat server stratum dan port pool untuk wilayahmu.
=======
1. Instal GPU di PC kamu dan perbarui driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Lakukan overclock jika berpengalaman (gunakan MSI Afterburner untuk stabilitas; targetkan +100-200 core clock, -500 memori untuk efisiensi).

> **Peringatan:** Pastikan ventilasi yang memadai. Mining menghasilkan panas yang besar. Mulailah dari skala kecil untuk menguji.

### Langkah 3: Pilih dan Bergabung dengan Pool Mining

Pool mining mendistribusikan pekerjaan dan membagi hadiah berdasarkan hashrate yang kamu sumbangkan. Pilih berdasarkan biaya (biasanya 0–3%), metode pembayaran, pembayaran minimum, dukungan terlindungi/terpadu, lokasi server (latensi rendah), keandalan, dan apakah akun atau KYC diperlukan.

**Pool yang digunakan komunitas.** Biaya, minimum pembayaran, dan aturan berubah — konfirmasikan di situs setiap pool:

- **2Miners** (zec.2miners.com): Biaya ~1%, PPLNS (tersedia opsi solo), tidak memerlukan pendaftaran.
- **F2Pool** (zec.f2pool.com): Gaya PPS+, dukungan multi-koin.
- **ViaBTC** (zec.viabtc.com): Opsi PPS+/PPLNS, server global.
- **AntPool** (zec.antpool.com): Terkait Bitmain, ramah ASIC.
- **Pool Foundry Zcash** (foundrydigital.com/foundry-zcash-pool/): Pool mining Zcash profesional oleh Foundry Digital. Menggunakan pembayaran PPLNS, menawarkan pelacakan hadiah transparan dan dukungan tingkat perusahaan. Paling sesuai untuk penambang ASIC institusional dan berskala besar; memerlukan verifikasi akun.
- **Luxor**: Pool mapan dengan opsi FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash yang dibangun pada Stratum V2 dan dijalankan sebagai testnet publik. Belum ada pembayaran ZEC langsung, jadi anggap ini sebagai cara untuk menguji pengaturan kamu, bukan sumber penghasilan. Lihat bagian khusus di bawah untuk detailnya.
- Lainnya: Kryptex Pool, Sluicey, dan opsi tanpa akun yang lebih kecil.

Untuk direktori berorientasi privasi yang mencantumkan pool tanpa akun / bebas KYC terlebih dahulu (termasuk opsi dengan coinbase terlindungi atau pembayaran `u1`), lihat [minezec.org/pools](https://minezec.org/pools/). Pilih pool yang lebih kecil jika memungkinkan untuk mendukung desentralisasi. Selalu verifikasi endpoint stratum, biaya, dan aturan pembayaran terkini di situs pool itu sendiri.

1. Kunjungi situs web pool (atau catat alamat stratum untuk pool tanpa akun).
2. Buat akun jika diperlukan, atau cukup gunakan alamat dompet kamu.
3. Tambahkan alamat dompet Zcash kamu untuk pembayaran.
4. Catat server dan port stratum pool untuk wilayah kamu.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Langkah 4: Instal dan Konfigurasikan Perangkat Lunak Mining

**Untuk ASIC (contoh: Antminer Bitmain):**

1. Masuk ke dashboard web.
2. Buka Konfigurasi Miner.
3. Tambahkan detail pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (atau endpoint yang disarankan pool)
   - Nama pengguna: `YOUR_WALLET_ADDRESS.WORKER_NAME`
<<<<<<< HEAD
   - Kata sandi: `x` (atau sesuai ketentuan pool)
=======
   - Kata sandi: `x` (atau sebagaimana ditentukan oleh pool)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
4. Simpan dan mulai ulang miner.

**Untuk GPU (contoh: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ganti `YOUR_WALLET_ADDRESS` dengan alamat ZEC milikmu dan tetapkan nama worker. Gunakan server regional jika tersedia (misalnya, `eu.zec.2miners.com:1010`).

**Untuk perangkat lunak lain (misalnya, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Uji:** Jalankan selama 10–15 menit; periksa konsol untuk share yang diterima dan hashrate.

### Langkah 5: Mulai Mining dan Pantau

<<<<<<< HEAD
1. Jalankan miner: miner akan tersambung ke pool dan mulai mengirimkan share.
2. Pantau melalui:
   - Dashboard pool (cari berdasarkan alamat dompet untuk pool tanpa akun): hashrate, saldo yang belum dibayarkan, dan statistik.
   - Konsol perangkat lunak atau dashboard ASIC: error, suhu (jaga agar tetap dalam batas yang ditentukan produsen).
   - Alat: Gunakan HiveOS atau OS SimpleMining untuk mengelola rig dari jarak jauh.
3. Pembayaran: Sebagian besar pool membayar secara otomatis saat saldo mencapai batas minimum (misalnya 0,05 ZEC). Periksa aturan pool.
=======
1. Jalankan miner: miner akan terhubung ke pool dan mulai mengirimkan share.
2. Pantau melalui:
   - Dashboard pool (cari berdasarkan alamat dompet untuk pool tanpa akun): hashrate, saldo belum dibayarkan, dan statistik.
   - Konsol perangkat lunak atau dashboard ASIC: galat, suhu (jaga dalam batas produsen).
   - Alat: Gunakan HiveOS atau OS SimpleMining untuk manajemen rig jarak jauh.
3. Pembayaran: Sebagian besar pool membayar secara otomatis ketika kamu mencapai minimum (misalnya 0,05 ZEC). Periksa aturan pool.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Memantau Pool Foundry Zcash

Untuk pengguna Pool Foundry Zcash:

- Pantau kinerja miner melalui dashboard pool Foundry.
- Periksa:
  - Worker aktif
  - Hashrate yang dilaporkan
  - Share yang diterima
  - Estimasi hadiah
  - Status pembayaran

<<<<<<< HEAD
Karena Foundry menggunakan model imbalan PPLNS, imbalan penambangan bergantung pada share yang disumbangkan selama periode perhitungan imbalan pool, bukan hanya pada hashrate saat itu.
=======
Karena Foundry menggunakan model hadiah PPLNS, hadiah mining bergantung pada share yang disumbangkan selama jendela hadiah pool, bukan hanya hashrate instan.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Praktik pemantauan yang direkomendasikan:

<<<<<<< HEAD
- Bandingkan hashrate pada dashboard ASIC dengan hashrate yang dilaporkan Foundry.
- Selidiki share yang ditolak atau kedaluwarsa, maupun koneksi yang tidak stabil.
- Jaga kestabilan koneksi jaringan karena waktu henti mengurangi jumlah share yang dikirimkan dan potensi imbalan.
=======
- Bandingkan hashrate dashboard ASIC dengan hashrate yang dilaporkan Foundry.
- Selidiki share yang ditolak, share stale, atau ketidakstabilan koneksi.
- Pertahankan konektivitas jaringan yang stabil karena waktu henti mengurangi share yang dikirimkan dan potensi hadiah.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## Cara Lain untuk Memperoleh Hashrate

<<<<<<< HEAD
- **Penambangan yang dihosting:** Kamu memiliki mesinnya; fasilitas mengurus daya, pendinginan, dan sering kali perbaikan. Kamu tetap memilih pool dan alamat pembayaran. Lihat [penambangan yang dihosting di minezec.org](https://minezec.org/hosting/).
- **Penyewaan hashrate:** Sewa hashrate Equihash di marketplace dan arahkan ke pool. Kamu tidak perlu menyediakan tempat untuk perangkat keras, tetapi biayanya dapat melebihi penghasilan dan harga bisa berubah. Lihat [penyewaan hashrate di minezec.org](https://minezec.org/rental/).

## Sovright: Pool Testnet dan Jaringan Relay

Sovright (sovright.com) menjalankan pool penambangan Stratum V2 dan jaringan relay blok yang terpisah. Keduanya memiliki fungsi berbeda, jadi penjelasannya dipisahkan di bawah.

### Pool Penambangan (mining.sovright.com)

Pool milik Sovright berjalan di testnet publik Zcash (NU6, Stratum V2), bukan di mainnet. Testnet tidak membayar ZEC sungguhan. Gunakan untuk menguji konfigurasi miner, bukan untuk mendapatkan penghasilan.

- Kamu tidak perlu membuat akun untuk memulai. Arahkan miner CPU atau ASIC Equihash ke pool dan share kamu akan muncul di dashboard langsung.
- Sovright juga menerbitkan proxy Stratum V2 open source bagi penambang yang ingin memilih template blok sendiri, alih-alih hanya menggunakan pekerjaan dari pool:
=======
- **Hosted mining:** Kamu memiliki mesin; sebuah fasilitas menangani daya, pendinginan, dan sering kali perbaikan. Kamu tetap memilih pool dan alamat pembayaran. Lihat [minezec.org hosted mining](https://minezec.org/hosting/).
- **Penyewaan hashrate:** Sewa hashrate Equihash di marketplace dan arahkan ke pool. Tidak ada perangkat keras yang perlu ditempatkan, tetapi biaya dapat melebihi penghasilan dan harga berubah-ubah. Lihat [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool Testnet dan Jaringan Relay

Sovright (sovright.com) menjalankan pool mining Stratum V2 dan jaringan relay blok terpisah. Keduanya menjalankan tugas yang berbeda, sehingga dibahas secara terpisah di bawah ini.

### Pool Mining (mining.sovright.com)

Pool Sovright berjalan pada testnet publik Zcash (NU6, Stratum V2), bukan mainnet. Testnet tidak membayarkan ZEC sungguhan. Gunakan untuk menguji konfigurasi miner kamu, bukan untuk memperoleh penghasilan.

- Tidak diperlukan akun untuk memulai. Arahkan miner Equihash CPU atau ASIC ke pool dan share kamu akan muncul di dashboard langsung.
- Sovright juga menerbitkan proxy Stratum V2 open source bagi penambang yang ingin memilih template blok mereka sendiri alih-alih hanya menerima pekerjaan pool:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

<<<<<<< HEAD
  Arahkan miner ke proxy, bukan langsung ke pool:
=======
  Arahkan miner kamu ke proxy, bukan langsung ke pool:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  menggunakan nama worker seperti `yourname.rig1`.

<<<<<<< HEAD
- Halaman transparansi Sovright menyatakan kebijakan "sertakan semua" untuk transaksi terlindungi, tidak seperti beberapa pool yang menyaringnya. Setiap blok memiliki attestasi bertanda tangan sehingga kebijakan ini dapat diperiksa secara independen.
- Buat akun di mining.sovright.com (Google atau masuk dengan email) untuk melacak worker milikmu sendiri, alih-alih melihat data contoh di dashboard.

### Jaringan Relay (relay.sovright.com)

Sovright juga menjalankan jaringan relay blok publik di mainnet Zcash. Saat sebuah pool menemukan blok, kecepatan blok itu mencapai bagian jaringan lainnya menentukan seberapa sering blok tersebut menjadi orphan. Artinya, blok itu kalah dalam persaingan propagasi sehingga imbalannya hilang. Relay meneruskan blok ke empat wilayah menggunakan relay blok ringkas dengan koreksi kesalahan maju.

Dashboard publik memperlihatkan dampaknya secara langsung: wilayah yang terhubung ke relay menerima blok baru dalam waktu jauh di bawah separuh waktu yang dibutuhkan gossip peer-to-peer biasa, dan dashboard melacak tingkat orphan jaringan secara langsung.

Infrastruktur ini ditujukan untuk operator pool, bukan penambang perorangan. Repo mining-infra open source milik Sovright mendokumentasikan gateway relay submitblock untuk menyebarkan blok yang ditemukan ke jaringan mesh lebih cepat daripada P2P bawaan. Untuk terhubung, hubungi langsung Sovright (support@sovright.com) untuk mendapatkan alamat peer relay dan kunci autentikasi.

## Menambang dengan node Zebra milikmu sendiri

Semua penjelasan di atas mengarahkan penambangmu ke pool milik orang lain. Cara lainnya adalah menjalankan node sendiri dan meminta software penambanganmu mengambil pekerjaan darinya. Karena zcashd dihentikan pada 18 Juli 2026, artinya menggunakan [Zebra](/zcash-tech/zebra-full-node), node yang dibahas di bagian ini.

Peran Zebra kecil dan spesifik: membuat templat blok dan menerima blok yang berhasil diselesaikan melalui antarmuka RPC-nya. Hashing dilakukan oleh software penambangan, sedangkan pembagian reward di antara beberapa penambang ditangani software pool. Apakah penambangan solo bisa menemukan blok bergantung pada porsi hash rate jaringan yang kamu miliki. Bagian ini tidak mencoba memperkirakannya. Karena itu, pengantar halaman ini tidak menyarankan penambangan solo bagi kebanyakan pengguna.

Langkah-langkahnya mengikuti dua halaman Book Zebra, [Penambangan Zcash dengan Zebra](https://zebra.zfnd.org/user/mining.html) dan [Penambangan dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html), sebagaimana tercantum pada 8 Oktober 2026. Nama kunci dan nilai default berubah antar-rilis, jadi periksa Book sebelum mengandalkannya.
=======
- Halaman transparansi Sovright menyatakan kebijakan "include all" untuk transaksi terlindungi, tidak seperti beberapa pool yang menyaringnya. Setiap blok memperoleh atestasi bertanda tangan sehingga kebijakan tersebut dapat diperiksa secara independen.
- Buat akun di mining.sovright.com (masuk dengan Google atau email) untuk melacak worker kamu sendiri alih-alih data dashboard contoh.

### Jaringan Relay (relay.sovright.com)

Sovright secara terpisah menjalankan jaringan relay blok publik pada mainnet Zcash. Ketika sebuah pool menemukan blok, seberapa cepat blok tersebut mencapai seluruh jaringan menentukan seberapa sering blok itu menjadi orphaned, yang berarti blok tersebut kalah dalam perlombaan propagasi dan hadiahnya hilang. Relay meneruskan blok di empat wilayah menggunakan relay blok ringkas dengan forward error correction.

Dashboard publik menunjukkan dampaknya secara langsung: wilayah yang terhubung ke relay melihat blok baru dalam waktu jauh di bawah setengah waktu yang diperlukan gossip peer-to-peer biasa, dan dashboard melacak tingkat orphan jaringan secara langsung.

Ini adalah infrastruktur untuk operator pool, bukan penambang individu. Repositori mining-infra open source Sovright mendokumentasikan gateway relay submitblock untuk menyebarkan blok yang ditemukan ke mesh lebih cepat daripada P2P native. Untuk terhubung, hubungi Sovright secara langsung (support@sovright.com) untuk alamat peer relay dan kunci auth.

## Menambang dengan node Zebra milikmu sendiri

Semua hal di atas mengarahkan miner kamu ke pool milik orang lain. Jalur lainnya adalah menjalankan node sendiri dan membuat software penambanganmu meminta pekerjaan darinya. Karena zcashd berhenti pada 18 Juli 2026, itu berarti [Zebra](/zcash-tech/zebra-full-node), node yang dibahas bagian ini.

Bagian Zebra kecil dan spesifik: ia membuat template blok dan menerima blok yang telah diselesaikan melalui antarmuka RPC-nya. Hashing dilakukan oleh software penambangan, dan pembagian imbalan di antara beberapa miner adalah tugas software pool. Apakah menambang sendiri akan menemukan blok bergantung pada porsi hash rate jaringan yang kamu miliki, yang tidak coba diperkirakan oleh bagian ini. Itulah sebabnya pengantar halaman ini tidak merekomendasikan solo mining bagi sebagian besar pengguna.

Langkah-langkah ini mengikuti dua halaman Buku Zebra, [Menambang Zcash dengan Zebra](https://zebra.zfnd.org/user/mining.html) dan [Menambang dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html), sebagaimana pada 8 Oktober 2026. Nama key dan nilai default berubah antar-rilis, jadi periksa Buku tersebut sebelum kamu mengandalkannya.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Tetapkan alamat yang menerima imbalan

Buat file konfigurasi dengan pengaturan default, lalu edit:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Alamat miner wajib diisi ([Buku: Alamat miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra menerima alamat transparan P2PKH atau P2SH, alamat Sapling, atau Unified Address. Untuk Unified Address dengan lebih dari satu receiver, Book menyebutkan bahwa Zebra membayar satu receiver, "dengan memprioritaskan Orchard, lalu Sapling, kemudian transparan".
=======
Zebra menerima alamat P2PKH atau P2SH transparan, alamat Sapling, atau Alamat Terpadu. Untuk Alamat Terpadu dengan lebih dari satu receiver, Buku tersebut menyatakan bahwa Zebra membayar satu receiver, "memprioritaskan Orchard, lalu Sapling, lalu transparan".
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Dua key opsional dimasukkan ke bagian `[mining]` yang sama:

| Key | Fungsinya | Batas |
|---|---|---|
<<<<<<< HEAD
| `extra_coinbase_data` | Menambahkan tag publik, seperti nama pool, ke input coinbase setiap blok yang kamu tambang, setelah penanda milik Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Jika melebihi batas itu, "Zebra menolak untuk dimulai" |
| `miner_memo` | Menambahkan memo terlindungi ke output reward. Tidak seperti `extra_coinbase_data`, memo ini tidak bersifat publik: hanya orang yang memiliki viewing key untuk alamat penerima yang dapat membacanya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Hanya berfungsi jika reward dikirim ke receiver terlindungi. Pada alamat transparan, "tidak berpengaruh tanpa pemberitahuan" |

### Buka port RPC

Software penambangan berkomunikasi dengan Zebra melalui JSON-RPC, yang tetap nonaktif sampai kamu memberinya alamat untuk menerima koneksi ([Book: Bagian RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):
=======
| `extra_coinbase_data` | Menambahkan tag publik, seperti nama pool, ke input coinbase dari setiap blok yang kamu tambang, setelah penanda milik Zebra sendiri ([Buku](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Di atas batas itu, "Zebra menolak untuk memulai" |
| `miner_memo` | Menambahkan memo terlindungi ke output imbalan. Tidak seperti `extra_coinbase_data`, ini tidak publik: hanya seseorang dengan viewing key untuk alamat penerima yang dapat membacanya ([Buku](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Ini hanya berfungsi saat imbalan dikirim ke receiver terlindungi. Dengan alamat transparan, ini "diam-diam tidak berpengaruh" |

### Buka port RPC

Software penambangan berkomunikasi dengan Zebra melalui JSON-RPC, yang tetap nonaktif hingga kamu memberinya alamat untuk didengarkan ([Buku: Bagian RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

<<<<<<< HEAD
8232 adalah port RPC standar di Mainnet. `127.0.0.1` menjaga agar port hanya dapat dijangkau dari mesin yang sama.

Sejak Zebra 2.0.0, port RPC dilindungi cookie, dengan metode yang serupa dengan yang digunakan zcashd. Zebra menulis cookie saat endpoint RPC dimulai dan menghapusnya saat shutdown. Secara default, file tersebut berada di direktori cache milik Zebra, misalnya `/home/user/.cache/zebra/.cookie` di Linux, dan berisi satu baris:
=======
8232 adalah port RPC standar di Mainnet. `127.0.0.1` menjaga port tersebut agar hanya dapat dijangkau dari mesin yang sama.

Sejak Zebra 2.0.0, cookie melindungi port RPC, metode yang serupa dengan yang digunakan zcashd. Zebra menulis cookie ketika endpoint RPC dimulai dan menghapusnya saat dimatikan. Secara default, file berada di direktori cache Zebra, misalnya `/home/user/.cache/zebra/.cookie` di Linux, dan berisi satu baris:
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
`rpc.cookie_dir` memindahkan file tersebut. `rpc.enable_cookie_auth = false` menonaktifkan pemeriksaan ini, sehingga satu-satunya autentikasi yang dimiliki port RPC ikut dinonaktifkan: apa pun yang dapat menjangkau port itu bisa memanggilnya.

### Mulai Zebra dan biarkan tersinkronisasi
=======
`rpc.cookie_dir` memindahkan file. `rpc.enable_cookie_auth = false` menonaktifkan pemeriksaan tersebut, beserta satu-satunya autentikasi yang dimiliki port RPC: apa pun yang dapat menjangkau port tersebut kemudian dapat memanggilnya.

### Jalankan Zebra dan biarkan melakukan sinkronisasi
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
zebrad
```

<<<<<<< HEAD
Zebra membaca konfigurasi dari lokasi default. Gunakan `-c /path/to/zebrad.toml` untuk memakai file lain. Tunggu sampai sinkronisasi selesai. Log akan menampilkan `sync_percent=100.000%` jika sudah selesai ([Book: Menjalankan zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) membahas kebutuhan hardware dan ruang disk.
=======
Zebra membaca konfigurasi dari lokasi default. Berikan `-c /path/to/zebrad.toml` untuk menggunakan file lain. Tunggu hingga sinkronisasi selesai. Log menampilkan `sync_percent=100.000%` ketika sudah selesai ([Buku: Menjalankan zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) membahas hardware dan ruang disk.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Periksa dengan getblocktemplate

`getblocktemplate` adalah panggilan yang dilakukan software penambangan untuk mendapatkan pekerjaan, sehingga ini juga merupakan pengujian tercepat ([Buku: Menguji pengaturan](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Masukkan isi file cookie kamu sebagai pengganti `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

<<<<<<< HEAD
Konfigurasi yang berfungsi akan mengembalikan objek `result` dengan kolom-kolom yang dibutuhkan penambang, termasuk `previousblockhash`, `coinbasetxn`, `target` dan `height`. Jika kamu mengatur `extra_coinbase_data`, Book menjelaskan cara menemukan tag-mu di `coinbasetxn.data`.

### Arahkan software penambanganmu ke node tersebut

Berikan endpoint RPC, `127.0.0.1:8232`, serta nama pengguna dan kata sandi dari cookie kepada software penambangan atau pool-mu. Menurut Book, Zebra "mendukung metode RPC yang diperlukan untuk menjalankan sebagian besar software pool penambangan" ([Book: Menjalankan pool penambangan](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).
=======
Pengaturan yang berfungsi mengembalikan objek `result` dengan field yang dibutuhkan miner, termasuk `previousblockhash`, `coinbasetxn`, `target`, dan `height`. Jika kamu menetapkan `extra_coinbase_data`, Buku tersebut menjelaskan cara menemukan tag kamu di `coinbasetxn.data`.

### Arahkan software penambanganmu ke sana

Berikan kepada software penambangan atau pool kamu endpoint RPC, `127.0.0.1:8232`, serta nama pengguna dan kata sandi dari cookie. Buku tersebut menyatakan bahwa Zebra "mendukung metode RPC yang diperlukan untuk menjalankan sebagian besar software mining pool" ([Buku: Menjalankan mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

Dua catatan dari Buku sebelum kamu memilih software:

<<<<<<< HEAD
- **s-nomp hanya untuk pengujian.** Book menyebut konfigurasi s-nomp sebagai "eksperimental" dan mengatakan bahwa s-nomp "tidak kompatibel dengan NU5, sehingga beberapa fungsi penambangan dinonaktifkan". Panduan [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) menambahkan bahwa s-nomp "belum diperbarui secara resmi untuk NU5 atau peningkatan jaringan yang lebih baru" dan menyarankan penambang produksi menggunakan software pool yang mendukung peningkatan terbaru.
- **Zebra menyediakan stack siap pakai.** Repositori Zebra memiliki konfigurasi Compose Docker di [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) yang memulai Zebra bersama pool penambangan dan, jika kamu memintanya, penambang CPU. Pool di dalamnya menggunakan s-nomp dan dimulai di Testnet kecuali kamu mengubah pengaturannya, jadi gunakan ini untuk mempelajari cara kerja komponennya.
=======
- **s-nomp hanya untuk pengujian.** Buku tersebut menyebut pengaturan s-nomp-nya "eksperimental" dan menyatakan bahwa s-nomp "tidak kompatibel dengan NU5, sehingga beberapa fungsi penambangan dinonaktifkan". Panduan [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) juga menambahkan bahwa s-nomp "belum diperbarui secara resmi untuk NU5 atau peningkatan jaringan setelahnya" dan mengarahkan miner produksi ke software pool yang mendukung peningkatan saat ini.
- **Zebra menyediakan stack siap pakai.** Repositori Zebra memiliki pengaturan Compose Docker di [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) yang menjalankan Zebra bersama mining pool dan, jika kamu memintanya, miner CPU. Pool di dalamnya adalah s-nomp dan dimulai di Testnet kecuali kamu mengubahnya, jadi anggap ini sebagai cara untuk mempelajari bagian-bagian yang bergerak.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Jalur Docker

<<<<<<< HEAD
Jalur tercepat menurut Book adalah image `zfnd/zebra` Docker, dengan alamat dan port RPC yang diberikan sebagai variabel lingkungan ([Book: Menambang dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html)). Perintah di bawah ini mengikuti perintah Book dengan satu perubahan: port RPC hanya dipublikasikan pada alamat loopback host, sehingga mesin lain tidak dapat menjangkaunya.
=======
Jalur terpendek menurut Buku adalah image `zfnd/zebra` Docker, dengan alamat dan port RPC diberikan sebagai variabel lingkungan ([Buku: Menambang dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html)). Perintah di bawah adalah perintah Buku dengan satu perubahan: perintah ini memublikasikan port RPC hanya pada alamat loopback host, sehingga mesin lain tidak dapat menjangkaunya.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Ini memulai node Mainnet, memublikasikan port P2P (8233) pada host Docker, dan membuat port RPC (8232) hanya dapat dijangkau dari host itu sendiri. Cetak cookie dengan:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
- **Simpan `0.0.0.0` di `ZEBRA_RPC__LISTEN_ADDR`.** Itulah alamat tempat Zebra menerima koneksi di dalam container. Docker meneruskan port yang dipublikasikan ke antarmuka jaringan container itu sendiri, jadi Zebra yang menerima koneksi di `127.0.0.1` di dalam container tidak akan menerima koneksi tersebut, bahkan dari host. `127.0.0.1:` di depan `-p` yang menjaga agar port tidak terbuka ke jaringan.
- **Perintah di Book** memublikasikan port RPC dengan `-p 8232:8232`, sehingga port terbuka pada setiap antarmuka jaringan host.
- **Untuk berlatih di Testnet**, tambahkan `-e ZEBRA_NETWORK__NETWORK="Testnet"`, atur `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publikasikan `-p 18233:18233` dan `-p 127.0.0.1:18232:18232`, lalu berikan alamat Testnet. Alamat Mainnet membuat Zebra gagal dimulai di Testnet, begitu pula sebaliknya.

Pembayaran kepada penambang dan pengelolaan dompet berada di luar cakupan bagian ini. Untuk bagian dompet, lihat [Zallet](/zcash-tech/zallet).

## Tips dan Praktik Terbaik

- **Profitabilitas:** Gunakan kalkulator (WhatToMine, kalkulator [minezec.org](https://minezec.org/calculator/)). Angka berubah mengikuti harga ZEC, hash rate jaringan, dan tarif listrik. Z15 Pro adalah mesin acuan saat ini untuk membuat perkiraan.
- **Privasi:** Utamakan alamat terpadu (`u1…`) dan pool tanpa akun. Segera pindahkan pembayaran transparan ke pool terlindungi. Hindari menggunakan ulang alamat.
- **Keamanan:** Gunakan kata sandi yang kuat; aktifkan 2FA di pool dan dompet. Jangan pernah membagikan private key. Ubah kredensial default ASIC.
- **Pemecahan masalah:** Jika tidak ada share, periksa firewall, antivirus, atau konfigurasi yang salah. Bergabunglah dengan forum seperti [forum.zcashcommunity.com](https://forum.zcashcommunity.com) atau Reddit r/zec.
- **Pemantauan:** Bandingkan hash rate di dashboard ASIC dengan hash rate yang dilaporkan pool. Periksa share yang ditolak atau kedaluwarsa. Jaga koneksi tetap stabil.
- **Lingkungan:** Penambangan mengonsumsi energi; gunakan sumber terbarukan jika memungkinkan. Pemanfaatan kembali panas dapat mengimbangi sebagian biaya di iklim yang lebih dingin.
- **Pembaruan:** Zcash terus berkembang. Periksa sumber resmi untuk mengetahui perubahan jaringan.

## Halaman terkait

- [Zcash Pool Penambangan](/using-zcash/zcash-mining-pools) — daftar dan perbandingan pool
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy) — reward blok dan penerbitan
- [Dompet](/using-zcash/wallets) — pilih dompet untuk menerima pembayaran
- [Zebra Full Node](/zcash-tech/zebra-full-node) — jalankan node sendiri
- [minezec.org](https://minezec.org/) — panduan lapangan penambangan yang berfokus pada privasi (rumahan, hosting, penyewaan, pool tanpa akun)
=======
- **Pertahankan `0.0.0.0` di `ZEBRA_RPC__LISTEN_ADDR`.** Itulah alamat yang didengarkan Zebra di dalam container. Docker meneruskan port yang dipublikasikan ke antarmuka jaringan container sendiri, sehingga Zebra yang mendengarkan di `127.0.0.1` di dalam container tidak akan menerima koneksi tersebut, bahkan dari host. `127.0.0.1:` di depan `-p` itulah yang menjaga port agar tidak terbuka ke jaringan.
- **Perintah Buku** memublikasikan port RPC dengan `-p 8232:8232`, yang membukanya pada setiap antarmuka jaringan host.
- **Untuk berlatih di Testnet**, tambahkan `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tetapkan `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publikasikan `-p 18233:18233` dan `-p 127.0.0.1:18232:18232`, serta berikan alamat Testnet. Alamat Mainnet mencegah Zebra memulai di Testnet, dan sebaliknya.

Membayar miner dan menangani dompet berada di luar cakupan bagian ini. Untuk sisi dompet, lihat [Zallet](/zcash-tech/zallet).

## Tips dan Praktik Terbaik

- **Profitabilitas:** Gunakan kalkulator (WhatToMine, [kalkulator minezec.org](https://minezec.org/calculator/)). Angka berubah mengikuti harga ZEC, hashrate jaringan, dan tarif listrik. Z15 Pro adalah mesin referensi saat ini untuk perkiraan.
- **Privasi:** Pilih alamat terpadu (`u1…`) dan pool tanpa akun. Segera lindungi pembayaran transparan. Hindari penggunaan ulang alamat.
- **Keamanan:** Gunakan kata sandi yang kuat; aktifkan 2FA pada pool/dompet. Jangan pernah membagikan private key. Ubah kredensial ASIC default.
- **Pemecahan masalah:** Jika tidak ada share, periksa firewall, antivirus, atau konfigurasi yang salah. Bergabunglah dengan forum seperti [forum.zcashcommunity.com](https://forum.zcashcommunity.com) atau Reddit r/zec.
- **Pemantauan:** Bandingkan hashrate dashboard ASIC dengan hashrate yang dilaporkan pool. Selidiki share yang ditolak atau stale. Jaga konektivitas tetap stabil.
- **Lingkungan:** Penambangan mengonsumsi energi; gunakan sumber terbarukan jika memungkinkan. Pemanfaatan ulang panas dapat mengimbangi sebagian biaya di iklim yang lebih dingin.
- **Pembaruan:** Zcash terus berkembang. Periksa sumber resmi untuk perubahan jaringan.

## Halaman terkait

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — daftar dan perbandingan pool
- [Zcash Kebijakan Moneter](/start-here/zcash-monetary-policy) — imbalan blok dan penerbitan
- [Dompet](/using-zcash/wallets) — pilih dompet untuk pembayaran
- [Zebra Full Node](/zcash-tech/zebra-full-node) — jalankan node milikmu sendiri
- [minezec.org](https://minezec.org/) — panduan lapangan penambangan yang berfokus pada privasi (rumah, hosted, rental, pool tanpa akun)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
