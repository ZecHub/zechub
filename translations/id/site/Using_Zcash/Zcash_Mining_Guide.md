<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Panduan Penambangan: Bergabung dengan Pool Penambangan Menggunakan Perangkat Keras Pribadi

Arahkan Equihash ASIC (atau GPU untuk hobi) milikmu ke pool, bagikan pekerjaan dengan penambang lain, dan dapatkan pembayaran ZEC yang stabil alih-alih menunggu bertahun-tahun untuk menemukan satu blok secara mandiri.

> **Bacaan lanjutan**  
> Untuk panduan lapangan pelengkap yang berfokus pada privasi dan membahas penambangan rumahan (termasuk penggunaan daya 240 V dan pemanfaatan kembali panas), pool tanpa akun/tanpa KYC, pembayaran terlindungi, penambangan yang dihosting, dan penyewaan hashrate, lihat [minezec.org](https://minezec.org/). Ini adalah sumber daya komunitas independen.

## TL;DR

* Zcash menggunakan [Equihash](/zcash-tech/equihash) proof of work. ASIC mendominasi jaringan, jadi GPU terutama digunakan oleh penghobi dan untuk pengujian.
* Penambangan mandiri jarang menemukan blok untuk perangkat berskala kecil. Pool menggabungkan hashrate dan membayarmu berupa bagian dari setiap blok yang ditemukan.
* Kamu membutuhkan tiga hal: alamat dompet Zcash untuk menerima pembayaran, perangkat keras penambangan, dan perangkat lunak penambangan (atau dashboard bawaan ASIC).
* Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Segera lindungi pembayaran transparan.
* Pool berbeda-beda dalam hal biaya (biasanya 0–3%), metode pembayaran (PPLNS, PPS+, TIDES, dan sebagainya), pembayaran minimum, dukungan untuk pembayaran terlindungi, dan lokasi server.
* Periksa profitabilitas terlebih dahulu: harga listrik, biaya perangkat keras, dan harga ZEC menentukan apakah penambangan menghasilkan keuntungan.
* Opsi lanjutan: jalankan node Zebra sendiri dan menambang menggunakan RPC `getblocktemplate` miliknya.

## Penjelasan Inti

Penambangan adalah cara membuat blok Zcash baru. Para penambang berlomba memecahkan teka-teki Equihash; solusi valid pertama menambahkan blok berikutnya dan menghasilkan imbalan blok. Semakin besar hashrate yang kamu kontribusikan, semakin sering kamu menang, tetapi dengan kondisi jaringan saat ini, satu perangkat penambangan rumahan hampir tidak akan pernah menang sendiri.

Pool penambangan mengatasi masalah itu. Pool memberikan bagian pekerjaan yang lebih kecil kepada setiap penambang, yang disebut share. Setiap share yang diterima membuktikan bahwa kamu telah berkontribusi hashrate. Saat siapa pun di dalam pool menemukan blok, imbalannya dibagi berdasarkan share, dan kamu akan dibayar secara otomatis setelah saldo mencapai jumlah minimum pool.

Penyiapan ini terdiri dari lima bagian yang dibahas langkah demi langkah di bawah:

1. Alamat dompet untuk menerima pembayaran.
2. Perangkat keras: terutama ASIC Equihash (GPU hanya untuk hobi/pengujian).
3. Pool (tersedia opsi dengan akun maupun tanpa akun).
4. Perangkat lunak penambangan yang diarahkan ke server stratum pool, dengan `YOUR_ADDRESS.WORKER_NAME` sebagai nama pengguna.
5. Pemantauan: share yang diterima, hashrate, suhu, dan saldo yang belum dibayarkan.

## Pendahuluan

Zcash (ZEC) adalah mata uang kripto yang berfokus pada privasi dan menggunakan algoritma proof-of-work Equihash untuk penambangan. Menambang Zcash melibatkan penggunaan daya komputasi untuk memecahkan masalah matematika yang rumit, memvalidasi transaksi, dan mengamankan jaringan sebagai imbalan atas hadiah ZEC. Karena tingkat kesulitan jaringan yang tinggi, penambangan mandiri tidak disarankan bagi kebanyakan pengguna. Bergabung dengan pool penambangan adalah cara terbaik untuk mendapatkan imbalan secara konsisten dengan menggabungkan daya hash milikmu dengan milik orang lain.

Panduan ini berfokus pada penambangan Zcash menggunakan perangkat keras pribadi. ASIC jauh lebih efisien daripada GPU. Periksa profitabilitas dengan alat seperti [WhatToMine](https://whattomine.com/) atau kalkulator [minezec.org](https://minezec.org/calculator/), karena biaya listrik, harga perangkat keras, dan harga ZEC memengaruhi hasilnya. Penambangan mungkin tidak menguntungkan bagi semua orang; cari tahu peraturan dan tarif energi setempat.

### Waktu blok dan imbalan

NU7 mengaktifkan ZIP 218, yang mempersingkat target waktu blok dari 75 detik menjadi 25 detik (3.456 blok per hari) dan menetapkan subsidi blok sebesar 0.52083333 ZEC. Dari setiap subsidi, 80% diberikan kepada penambang (~0.4167 ZEC), 12% kepada dana yang dikendalikan pemegang koin, dan 8% kepada Zcash Community Grants. Penerbitan harian secara keseluruhan tetap kurang lebih sama seperti sebelum NU7 karena blok muncul tiga kali lebih sering. Interval halving adalah 5.040.000 blok. Lihat [Zcash Kebijakan Moneter](/zcash-tech/zcash-monetary-policy) untuk jadwal lengkap.

Bagi penambang, ini berarti blok dan share pool muncul lebih sering, dengan imbalan yang lebih kecil untuk setiap blok. Perkiraan bagianmu dari imbalan harian tetap bergantung pada hashrate milikmu dibandingkan dengan keseluruhan jaringan.

## Persyaratan

### Perangkat keras

**Penambangan ASIC (disarankan):**

- ASIC yang kompatibel dengan Equihash, seperti Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) atau unit seri Z15 yang lebih lama.
- ASIC Equihash ukuran penuh yang tersedia saat ini biasanya memerlukan sirkuit 200–240 V khusus (mirip dengan stopkontak untuk mesin pengering). Rencanakan beban listrik berkelanjutan dan pemasangan listrik yang tepat.
- Mesin ini berisik (~75 dB) dan menghasilkan panas yang signifikan. Cocok ditempatkan di ruang khusus seperti garasi, bengkel, atau area luar ruangan. Panasnya dapat dimanfaatkan kembali untuk menghangatkan ruangan saat cuaca lebih dingin.
- Beli dari sumber tepercaya. Unit rumahan yang lebih kecil dan berdaya rendah sedang dikembangkan; pastikan spesifikasinya sebelum membeli.

**Penambangan GPU (hanya untuk hobi/pengujian):**

- GPU NVIDIA atau AMD dengan VRAM minimal 4 GB VRAM (misalnya RTX 3060 atau yang sejenis).
- Jauh kurang efisien daripada ASIC. Perangkat dengan beberapa GPU dapat mencapai hashrate yang cukup, tetapi tidak kompetitif dari segi profitabilitas.
- Membutuhkan motherboard yang sesuai, PSU yang memadai, dan pendinginan yang baik.

**Umum:** Koneksi internet yang stabil dan komputer untuk penyiapan/pemantauan. ASIC mendominasi jaringan.

### Perangkat lunak

- **Sistem Operasi:** Windows 10/11 atau Linux (Ubuntu disarankan agar stabil).
- **Perangkat Lunak Penambangan:**
  - Untuk ASIC: Gunakan firmware/dashboard bawaan produsen (misalnya antarmuka web Bitmain).
  - Untuk GPU: lolMiner (mendukung AMD/NVIDIA), GMiner, atau miniZ (berfokus pada NVIDIA). Unduh dari repositori GitHub resmi (misalnya github.com/Lolliedieb/lolMiner-releases).
- **Dompet:** Dompet Zcash untuk menerima pembayaran. Rekomendasi:
  - Terlindungi/terpadu: ZODL Wallet, Zingo (seluler/desktop), Zkool (seluler/desktop).
  - Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya.
  - Alamat transparan (`t1…`) lebih sederhana, tetapi kurang privat — segera lindungi dananya.
  - Unduh dari [wallets](/using-zcash/wallets). Cadangkan frasa pemulihan dengan aman.

### Lainnya

- **Listrik:** Hitung biayanya dengan cermat. Z15 Pro menggunakan daya ~2,8 kW secara terus-menerus.
- **Antivirus:** Nonaktifkan selama penyiapan karena mungkin menandai penambang sebagai ancaman.
- **Catatan privasi:** Koin yang baru ditambang tidak memiliki riwayat pembelian di blockchain. Sinyal di luar blockchain (catatan pembelian perangkat keras, tagihan listrik, alamat IP yang terhubung ke pool) mungkin tetap ada. Jika memungkinkan, utamakan pool tanpa akun dan pembayaran terlindungi.

## Panduan Langkah demi Langkah untuk Bergabung dengan Pool Penambangan

### Langkah 1: Siapkan Dompet Zcash

1. Unduh dan pasang dompet dari situs web resmi Zcash [wallets](/using-zcash/wallets).
2. Buat dompet baru dan cadangkan frasa pemulihan dengan aman.
3. Buat alamat penerima. Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Catat alamat tersebut.
4. Jika menggunakan alamat transparan (`t1…`), gunakan hanya untuk penambangan dan segera lindungi dananya.

### Langkah 2: Siapkan Perangkat Keras

**Untuk ASIC:**

1. Sambungkan ASIC ke sirkuit daya 200–240 V yang sesuai dan Ethernet.
2. Cari alamat IP-nya menggunakan pemindai jaringan atau alat dari produsen.
3. Buka dashboard web (kredensial default sering kali root/root — ubah kredensial tersebut).

**Untuk GPU (hanya untuk hobi):**

1. Pasang GPU di PC dan perbarui driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Lakukan overclock jika sudah berpengalaman (gunakan MSI Afterburner agar stabil; targetkan +100-200 core clock dan -500 memory untuk efisiensi).

> **Peringatan:** Pastikan ventilasi memadai. Penambangan menghasilkan panas yang cukup besar. Mulailah dengan skala kecil untuk menguji.

### Langkah 3: Pilih dan Bergabung dengan Pool Penambangan

Pool penambangan membagikan pekerjaan dan membagi imbalan berdasarkan hashrate yang kamu kontribusikan. Pilih pool berdasarkan biaya (biasanya 0–3%), metode pembayaran, pembayaran minimum, dukungan terlindungi/terpadu, lokasi server (latensi rendah), keandalan, dan apakah perlu akun atau KYC.

**Pool yang digunakan komunitas.** Biaya, jumlah minimum pembayaran, dan aturannya bisa berubah — pastikan informasinya di situs setiap pool:

- **2Miners** (zec.2miners.com): biaya ~1%, PPLNS (tersedia opsi solo), tidak perlu registrasi.
- **F2Pool** (zec.f2pool.com): skema PPS+, mendukung banyak koin.
- **ViaBTC** (zec.viabtc.com): opsi PPS+/PPLNS, server global.
- **AntPool** (zec.antpool.com): terkait dengan Bitmain, ramah ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool penambangan Zcash profesional oleh Foundry Digital. Menggunakan pembayaran PPLNS, menyediakan pelacakan imbalan transparan dan dukungan tingkat perusahaan. Paling cocok untuk penambang ASIC institusional dan skala besar; memerlukan verifikasi akun.
- **Luxor**: Pool mapan dengan opsi FPPS.
- **Sovright** (mining.sovright.com): Pool Zcash yang dibangun di atas Stratum V2 dan dijalankan sebagai testnet publik. Belum ada pembayaran ZEC sungguhan, jadi gunakan untuk menguji penyiapanmu, bukan sebagai sumber penghasilan. Lihat bagian khusus di bawah untuk mengetahui detailnya.
- Lainnya: Kryptex Pool, Sluicey, dan opsi skala kecil tanpa akun.

Untuk direktori berorientasi privasi yang mengutamakan pool tanpa akun/tanpa KYC (termasuk opsi dengan coinbase terlindungi atau pembayaran `u1`), lihat [minezec.org/pools](https://minezec.org/pools/). Jika memungkinkan, utamakan pool yang lebih kecil untuk mendukung desentralisasi. Selalu pastikan endpoint stratum, biaya, dan aturan pembayaran terbaru di situs pool itu sendiri.

1. Kunjungi situs web pool (atau catat alamat stratum untuk pool tanpa akun).
2. Buat akun jika diperlukan, atau cukup gunakan alamat dompetmu.
3. Tambahkan alamat dompet Zcash untuk menerima pembayaran.
4. Catat server stratum dan port pool untuk wilayahmu.

### Langkah 4: Pasang dan Konfigurasikan Perangkat Lunak Penambangan

**Untuk ASIC (contoh: Bitmain Antminer):**

1. Masuk ke dashboard web.
2. Buka Miner Configuration.
3. Tambahkan detail pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (atau endpoint yang direkomendasikan pool)
   - Nama pengguna: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kata sandi: `x` (atau sesuai ketentuan pool)
4. Simpan dan nyalakan ulang penambang.

**Untuk GPU (contoh: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ganti `YOUR_WALLET_ADDRESS` dengan alamat ZEC milikmu dan tetapkan nama worker. Jika tersedia, gunakan server regional (misalnya `eu.zec.2miners.com:1010`).

**Untuk perangkat lunak lain (misalnya GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Uji:** Jalankan selama 10–15 menit; periksa konsol untuk melihat share yang diterima dan hashrate.

### Langkah 5: Mulai Menambang dan Pantau

1. Jalankan penambang: perangkat akan terhubung ke pool dan mulai mengirimkan share.
2. Pantau melalui:
   - Dashboard pool (cari berdasarkan alamat dompet untuk pool tanpa akun): hashrate, saldo yang belum dibayarkan, dan statistik.
   - Konsol perangkat lunak atau dashboard ASIC: kesalahan, suhu (pastikan tetap dalam batas yang ditetapkan produsen).
   - Alat: Gunakan HiveOS atau OS SimpleMining untuk mengelola perangkat penambangan dari jarak jauh.
3. Pembayaran: Kebanyakan pool membayar secara otomatis setelah saldomu mencapai jumlah minimum (misalnya 0.05 ZEC). Periksa aturan pool.

### Memantau Pool Foundry Zcash

Bagi pengguna Pool Foundry Zcash:

- Pantau kinerja penambang melalui dashboard pool Foundry.
- Periksa:
  - Worker aktif
  - Hashrate yang dilaporkan
  - Share yang diterima
  - Perkiraan imbalan
  - Status pembayaran

Karena Foundry menggunakan model imbalan PPLNS, imbalan penambangan bergantung pada share yang dikontribusikan selama jendela imbalan pool, bukan hanya pada hashrate saat itu.

Praktik pemantauan yang disarankan:

- Bandingkan hashrate di dashboard ASIC dengan hashrate yang dilaporkan Foundry.
- Selidiki share yang ditolak, share kedaluwarsa, atau koneksi yang tidak stabil.
- Jaga konektivitas jaringan tetap stabil karena waktu henti mengurangi jumlah share yang dikirim dan potensi imbalan.

## Cara Lain untuk Mendapatkan Hashrate

- **Penambangan yang dihosting:** Kamu memiliki mesinnya; fasilitas menangani listrik, pendinginan, dan sering kali perbaikan. Kamu tetap memilih pool dan alamat pembayaran. Lihat [penambangan yang dihosting di minezec.org](https://minezec.org/hosting/).
- **Penyewaan hashrate:** Sewa hashrate Equihash di marketplace dan arahkan ke pool. Kamu tidak perlu menyediakan tempat untuk perangkat keras, tetapi biayanya bisa melebihi penghasilan dan harganya dapat berubah. Lihat [penyewaan hashrate di minezec.org](https://minezec.org/rental/).

## Sovright: Pool Testnet dan Jaringan Relay

Sovright (sovright.com) menjalankan pool penambangan Stratum V2 dan jaringan relay blok yang terpisah. Keduanya memiliki fungsi berbeda, jadi akan dibahas secara terpisah di bawah.

### Pool Penambangan (mining.sovright.com)

Pool milik Sovright berjalan di testnet publik Zcash (NU6, Stratum V2), bukan di mainnet. Testnet tidak membayar ZEC sungguhan. Gunakan untuk menguji konfigurasi penambangmu, bukan untuk mendapatkan penghasilan.

- Kamu tidak perlu membuat akun untuk memulai. Arahkan penambang CPU atau ASIC Equihash ke pool, lalu share milikmu akan muncul di dashboard langsung.
- Sovright juga menyediakan proxy Stratum V2 sumber terbuka bagi penambang yang ingin memilih template blok sendiri, alih-alih hanya menggunakan pekerjaan dari pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Arahkan penambangmu ke proxy, bukan langsung ke pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  dengan nama worker seperti `yourname.rig1`.

- Halaman transparansi Sovright menyatakan kebijakan "sertakan semua" untuk transaksi terlindungi, tidak seperti beberapa pool yang menyaringnya. Setiap blok mendapatkan attestasi bertanda tangan agar kebijakan tersebut dapat diperiksa secara independen.
- Buat akun di mining.sovright.com (Google atau masuk dengan email) untuk melacak worker milikmu sendiri, bukan hanya data contoh di dashboard.

### Jaringan Relay (relay.sovright.com)

Sovright juga menjalankan jaringan relay blok publik di mainnet Zcash. Saat pool menemukan blok, kecepatan blok itu mencapai jaringan lainnya menentukan seberapa sering blok tersebut menjadi yatim, artinya kalah dalam perlombaan propagasi sehingga imbalannya hilang. Relay meneruskan blok ke empat wilayah menggunakan relay blok ringkas dengan koreksi kesalahan maju.

Dashboard publik memperlihatkan dampaknya secara langsung: wilayah yang terhubung ke relay menerima blok baru dalam waktu jauh di bawah setengah waktu yang dibutuhkan gossip peer-to-peer biasa, dan dashboard melacak tingkat blok yatim jaringan secara langsung.

Infrastruktur ini ditujukan bagi operator pool, bukan penambang perorangan. Repositori mining-infra sumber terbuka milik Sovright mendokumentasikan gateway relay submitblock untuk meneruskan blok yang ditemukan ke dalam mesh lebih cepat daripada P2P bawaan. Untuk terhubung, hubungi Sovright langsung (support@sovright.com) untuk mendapatkan alamat peer relay dan kunci autentikasi.

## Menambang dengan Zebra node milikmu sendiri

Semua yang dijelaskan di atas mengarahkan penambangmu ke pool milik orang lain. Cara lainnya adalah menjalankan node sendiri dan meminta software penambanganmu mengambil pekerjaan darinya. Karena zcashd dihentikan pada 18 Juli 2026, artinya kamu perlu menggunakan [Zebra](/zcash-tech/zebra-full-node), node yang dibahas di bagian ini.

Peran Zebra kecil dan spesifik: membuat templat blok dan menerima blok yang telah diselesaikan melalui antarmuka RPC-nya. Proses hashing dilakukan oleh software penambangan, sedangkan pembagian reward di antara beberapa penambang ditangani oleh software pool. Apakah penambangan sendiri akan menemukan blok bergantung pada porsi hash rate jaringan yang kamu miliki. Bagian ini tidak mencoba memperkirakannya. Itulah sebabnya pengantar halaman ini tidak merekomendasikan penambangan sendiri bagi sebagian besar pengguna.

Langkah-langkahnya mengikuti dua halaman Zebra Book, yaitu [Menambang Zcash dengan Zebra](https://zebra.zfnd.org/user/mining.html) dan [Menambang dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html), sebagaimana tercantum pada 8 Oktober 2026. Nama key dan nilai default berubah di antara rilis, jadi periksa Book sebelum mengandalkannya.

### Atur alamat penerima reward

Buat file konfigurasi dengan pengaturan default, lalu edit:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Alamat penambang wajib diisi ([Book: Alamat penambang](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra menerima alamat P2PKH atau P2SH transparan, alamat Sapling, atau Unified Address. Untuk Unified Address dengan lebih dari satu receiver, Book menyatakan bahwa Zebra membayar satu receiver saja, “dengan mengutamakan Orchard, lalu Sapling, kemudian transparan”.

Dua key opsional dapat ditambahkan ke bagian `[mining]` yang sama:

| Key | Fungsinya | Batas |
|---|---|---|
| `extra_coinbase_data` | Menambahkan tag publik, seperti nama pool, ke input coinbase setiap blok yang kamu tambang, setelah penanda milik Zebra sendiri ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Jika melebihi batas itu, “Zebra menolak untuk memulai” |
| `miner_memo` | Menambahkan memo terlindungi ke output reward. Tidak seperti `extra_coinbase_data`, memo ini tidak bersifat publik: hanya orang yang memiliki viewing key untuk alamat penerima yang dapat membacanya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Hanya berfungsi jika reward dikirim ke receiver terlindungi. Jika menggunakan alamat transparan, “tidak berpengaruh dan tidak ada pemberitahuan” |

### Buka port RPC

Software penambangan berkomunikasi dengan Zebra melalui JSON-RPC. Fitur ini tidak aktif sampai kamu memberikan alamat untuk mendengarkan koneksi ([Book: Bagian RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 adalah port RPC standar di Mainnet. `127.0.0.1` memastikan port hanya dapat dijangkau dari mesin yang sama.

Sejak Zebra 2.0.0, cookie melindungi port RPC, mirip dengan metode yang digunakan zcashd. Zebra menulis cookie saat endpoint RPC dimulai dan menghapusnya saat dimatikan. Secara default, file tersebut berada di direktori cache Zebra, misalnya `/home/user/.cache/zebra/.cookie` di Linux, dan berisi satu baris:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` memindahkan file tersebut. `rpc.enable_cookie_auth = false` menonaktifkan pemeriksaan, sekaligus menonaktifkan satu-satunya autentikasi yang tersedia untuk port RPC: setelah itu, apa pun yang dapat menjangkau port tersebut bisa memanggilnya.

### Jalankan Zebra dan biarkan sinkronisasi selesai

```bash
zebrad
```

Zebra membaca konfigurasi dari lokasi default. Gunakan `-c /path/to/zebrad.toml` untuk memakai file lain. Tunggu sampai sinkronisasi selesai. Log akan menampilkan `sync_percent=100.000%` setelah sinkronisasi selesai ([Book: Menjalankan zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) membahas perangkat keras dan ruang disk.

### Uji dengan getblocktemplate

`getblocktemplate` adalah panggilan yang digunakan software penambangan untuk mendapatkan pekerjaan, jadi ini juga merupakan cara tercepat untuk menguji konfigurasi ([Book: Menguji konfigurasi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ganti `__cookie__:PASSWORD` dengan isi file cookie-mu:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Konfigurasi yang berfungsi akan menghasilkan objek `result` dengan field yang dibutuhkan penambang, termasuk `previousblockhash`, `coinbasetxn`, `target`, dan `height`. Jika kamu mengatur `extra_coinbase_data`, Book menjelaskan cara menemukan tag-mu di `coinbasetxn.data`.

### Arahkan software penambanganmu ke sana

Berikan endpoint RPC, `127.0.0.1:8232`, serta nama pengguna dan kata sandi dari cookie kepada software penambangan atau pool-mu. Book menyatakan bahwa Zebra “mendukung metode RPC yang dibutuhkan untuk menjalankan sebagian besar software pool penambangan” ([Book: Menjalankan pool penambangan](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Sebelum memilih software, perhatikan dua catatan dari Book:

- **s-nomp hanya untuk pengujian.** Book menyebut konfigurasi s-nomp sebagai “eksperimental” dan menyatakan bahwa s-nomp “tidak kompatibel dengan NU5, sehingga beberapa fungsi penambangan dinonaktifkan”. Panduan [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) menambahkan bahwa s-nomp “belum diperbarui secara resmi untuk NU5 atau peningkatan jaringan yang lebih baru” dan menyarankan penambang produksi menggunakan software pool yang mendukung peningkatan saat ini.
- **Zebra menyediakan stack siap pakai.** Repositori Zebra memiliki konfigurasi Compose Docker di [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) yang menjalankan Zebra bersama pool penambangan dan, jika kamu memintanya, penambang CPU. Pool yang digunakan adalah s-nomp dan secara default berjalan di Testnet. Anggap saja ini sebagai cara untuk mempelajari komponen-komponennya.

### Cara Docker

Cara tercepat menurut Book adalah menggunakan image `zfnd/zebra` Docker, dengan alamat dan port RPC yang diberikan sebagai variabel lingkungan ([Book: Menambang dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html)). Perintah di bawah ini sama dengan perintah dari Book, dengan satu perubahan: port RPC hanya dipublikasikan di alamat loopback host, sehingga mesin lain tidak dapat menjangkaunya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Perintah ini menjalankan node Mainnet, memublikasikan port P2P (8233) di host Docker, dan membuat port RPC (8232) hanya dapat dijangkau dari host itu sendiri. Tampilkan cookie dengan:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Biarkan `0.0.0.0` di `ZEBRA_RPC__LISTEN_ADDR`.** Itulah alamat yang didengarkan Zebra di dalam container. Docker meneruskan port yang dipublikasikan ke antarmuka jaringan milik container sendiri, jadi Zebra yang mendengarkan di `127.0.0.1` di dalam container tidak akan menerima koneksi, bahkan dari host. `127.0.0.1:` di depan `-p` yang mencegah port tersebut terbuka ke jaringan.
- **Perintah dari Book** memublikasikan port RPC dengan `-p 8232:8232`, yang membukanya di semua antarmuka jaringan host.
- **Untuk berlatih di Testnet**, tambahkan `-e ZEBRA_NETWORK__NETWORK="Testnet"`, atur `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publikasikan `-p 18233:18233` dan `-p 127.0.0.1:18232:18232`, lalu berikan alamat Testnet. Alamat Mainnet akan membuat Zebra gagal memulai di Testnet, begitu pula sebaliknya.

Pembayaran kepada penambang dan pengelolaan dompet berada di luar cakupan bagian ini. Untuk bagian dompet, lihat [Zallet](/zcash-tech/zallet).

## Tips dan Praktik Terbaik

- **Profitabilitas:** Gunakan kalkulator (WhatToMine, kalkulator [minezec.org](https://minezec.org/calculator/)). Angka berubah mengikuti harga ZEC, hash rate jaringan, dan tarif listrik. Z15 Pro adalah mesin acuan saat ini untuk membuat perkiraan.
- **Privasi:** Utamakan alamat terpadu (`u1…`) dan pool tanpa akun. Segera pindahkan pembayaran transparan ke alamat terlindungi. Hindari penggunaan ulang alamat.
- **Keamanan:** Gunakan kata sandi yang kuat; aktifkan 2FA di pool/dompet. Jangan pernah membagikan private key. Ubah kredensial default ASIC.
- **Pemecahan masalah:** Jika tidak ada share, periksa firewall, antivirus, atau konfigurasi yang salah. Bergabunglah dengan forum seperti [forum.zcashcommunity.com](https://forum.zcashcommunity.com) atau Reddit r/zec.
- **Pemantauan:** Bandingkan hash rate di dashboard ASIC dengan hash rate yang dilaporkan pool. Periksa share yang ditolak atau kedaluwarsa. Pastikan konektivitas tetap stabil.
- **Lingkungan:** Penambangan mengonsumsi energi; gunakan sumber energi terbarukan jika memungkinkan. Di iklim yang lebih dingin, pemanfaatan kembali panas dapat mengurangi sebagian biaya.
- **Pembaruan:** Zcash terus berkembang. Periksa sumber resmi untuk mengetahui perubahan jaringan.

## Halaman terkait

- [Zcash Pool Penambangan](/using-zcash/zcash-mining-pools) — daftar dan perbandingan pool
- [Zcash Kebijakan Moneter](/zcash-tech/zcash-monetary-policy) — reward blok dan penerbitan
- [Dompet](/using-zcash/wallets) — pilih dompet untuk menerima pembayaran
- [Zebra Full Node](/zcash-tech/zebra-full-node) — jalankan node milikmu sendiri
- [minezec.org](https://minezec.org/) — panduan lapangan penambangan yang berfokus pada privasi (rumahan, hosting, sewa, pool tanpa akun)
