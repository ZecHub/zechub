<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Panduan Penambangan: Bergabung dengan Pool Penambangan Menggunakan Perangkat Keras Pribadi

Arahkan Equihash ASIC (atau GPU untuk hobi) kamu ke pool, berbagi pekerjaan dengan penambang lain, dan dapatkan ZEC pembayaran rutin alih-alih menunggu bertahun-tahun untuk mendapatkan block sendiri.

> **Bacaan lanjutan**  
> Untuk panduan lapangan pelengkap yang berfokus pada privasi dan membahas penambangan di rumah (termasuk listrik 240 V dan pemanfaatan kembali panas), pool tanpa akun / bebas KYC, pembayaran terlindungi, penambangan yang dihosting, dan penyewaan hashrate, lihat [minezec.org](https://minezec.org/). Ini adalah sumber daya komunitas independen.

## TL;DR

* Zcash menggunakan [Equihash](/zcash-tech/equihash) proof of work. ASIC mendominasi jaringan, jadi GPU terutama digunakan oleh penghobi dan untuk pengujian.
* Penambangan solo jarang menemukan block jika perangkatnya kecil. Pool menggabungkan hashrate dan membayar kamu bagian dari setiap block yang ditemukan.
* Kamu membutuhkan tiga hal: alamat dompet Zcash untuk menerima pembayaran, perangkat keras penambangan, dan software penambangan (atau dashboard bawaan ASIC).
* Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Segera lindungi pembayaran transparan.
* Pool berbeda dalam hal biaya (biasanya 0–3%), metode pembayaran (PPLNS, PPS+, TIDES, dll.), pembayaran minimum, dukungan pembayaran terlindungi, dan lokasi server.
* Periksa profitabilitas terlebih dahulu: harga listrik, biaya perangkat keras, dan harga ZEC menentukan apakah penambangan menghasilkan keuntungan.
* Rute lanjutan: jalankan node Zebra sendiri dan menambang menggunakan RPC `getblocktemplate` miliknya.

## Penjelasan Inti

Penambangan adalah cara membuat block Zcash baru. Para penambang berlomba memecahkan teka-teki Equihash; solusi valid pertama menambahkan block berikutnya dan mendapatkan imbalan block. Semakin besar hashrate yang kamu sumbangkan, semakin sering kamu menang, tetapi dengan kondisi jaringan saat ini, satu perangkat penambangan rumahan hampir tidak akan pernah menang sendirian.

Pool penambangan mengatasi hal itu. Pool membagikan pekerjaan yang lebih kecil kepada setiap penambang, yang disebut share. Setiap share yang diterima membuktikan bahwa kamu telah menyumbangkan hashrate. Saat siapa pun di dalam pool menemukan block, imbalannya dibagi berdasarkan share, dan kamu dibayar secara otomatis setelah saldo melewati jumlah minimum pool.

Penyiapan ini terdiri dari lima bagian yang dijelaskan langkah demi langkah di bawah:

1. Alamat dompet untuk menerima pembayaran.
2. Perangkat keras: terutama ASIC Equihash (GPU hanya untuk hobi/pengujian).
3. Pool (tersedia opsi dengan akun atau tanpa akun).
4. Software penambangan yang diarahkan ke server stratum pool, dengan `YOUR_ADDRESS.WORKER_NAME` sebagai nama pengguna.
5. Pemantauan: share yang diterima, hashrate, suhu, dan saldo yang belum dibayarkan.

## Pengantar

Zcash (ZEC) adalah mata uang kripto yang berfokus pada privasi dan menggunakan algoritma proof-of-work Equihash untuk penambangan. Menambang Zcash melibatkan penggunaan daya komputasi untuk memecahkan masalah matematika yang rumit, memvalidasi transaksi, dan mengamankan jaringan sebagai imbalan atas hadiah ZEC. Karena tingkat kesulitan jaringan yang tinggi, penambangan solo tidak disarankan bagi sebagian besar pengguna. Bergabung dengan pool penambangan adalah cara terbaik untuk mendapatkan imbalan rutin dengan menggabungkan daya hash kamu dengan daya hash penambang lain.

Panduan ini berfokus pada penambangan Zcash menggunakan perangkat keras pribadi. ASIC jauh lebih efisien daripada GPU. Periksa profitabilitas menggunakan alat seperti [WhatToMine](https://whattomine.com/) atau kalkulator [minezec.org](https://minezec.org/calculator/), karena biaya listrik, harga perangkat keras, dan harga ZEC semuanya memengaruhi hasilnya. Penambangan mungkin tidak menguntungkan bagi semua orang; pelajari peraturan setempat dan tarif energi.

### Waktu block dan imbalan

NU7 mengaktifkan ZIP 218, yang mempersingkat target waktu block dari 75 detik menjadi 25 detik (3.456 block per hari) dan menetapkan subsidi block sebesar 0.52083333 ZEC. Dari setiap subsidi, 80% diberikan kepada penambang (~0.4167 ZEC), 12% kepada dana yang dikendalikan pemegang koin, dan 8% kepada Zcash Community Grants. Penerbitan harian tetap kurang lebih sama seperti sebelum NU7 karena block muncul tiga kali lebih sering. Interval halving adalah 5.040.000 block. Lihat [Zcash Kebijakan Moneter](/zcash-tech/zcash-monetary-policy) untuk jadwal lengkapnya.

Bagi penambang, ini berarti block dan share pool muncul lebih sering, dengan imbalan yang lebih kecil setiap kali. Perkiraan bagian kamu dari imbalan harian tetap bergantung pada hashrate kamu dibandingkan dengan keseluruhan jaringan.

## Persyaratan

### Perangkat keras

**Penambangan ASIC (disarankan):**

- ASIC yang kompatibel dengan Equihash seperti Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) atau unit seri Z15 yang lebih lama.
- ASIC Equihash ukuran penuh saat ini biasanya memerlukan sirkuit khusus 200–240 V (mirip stopkontak untuk mesin pengering). Rencanakan penggunaan beban kontinu dan instalasi listrik yang sesuai.
- Mesin ini berisik (~75 dB) dan menghasilkan panas yang signifikan. Cocok digunakan di tempat khusus seperti garasi, bengkel, atau luar ruangan. Pada bulan-bulan yang lebih dingin, panasnya dapat dimanfaatkan kembali untuk menghangatkan ruangan.
- Beli dari sumber tepercaya. Perangkat rumahan yang lebih kecil dan berdaya rendah sedang dikembangkan; pastikan spesifikasinya sebelum membeli.

**Penambangan GPU (hanya untuk hobi/pengujian):**

- GPU NVIDIA atau AMD dengan setidaknya 4 GB VRAM (misalnya RTX 3060 atau yang serupa).
- Jauh kurang efisien daripada ASIC. Rangkaian beberapa GPU dapat mencapai hashrate sedang, tetapi tidak kompetitif dari segi profitabilitas.
- Memerlukan motherboard yang sesuai, PSU yang memadai, dan pendinginan yang baik.

**Umum:** Koneksi internet yang stabil dan komputer untuk penyiapan/pemantauan. ASIC mendominasi jaringan.

### Software

- **Sistem Operasi:** Windows 10/11 atau Linux (Ubuntu disarankan agar stabil).
- **Software Penambangan:**
  - Untuk ASIC: Gunakan firmware/dashboard bawaan dari produsen (misalnya antarmuka web milik Bitmain).
  - Untuk GPU: lolMiner (mendukung AMD/NVIDIA), GMiner, atau miniZ (berfokus pada NVIDIA). Unduh dari repositori GitHub resmi (misalnya github.com/Lolliedieb/lolMiner-releases).
- **Dompet:** Dompet Zcash untuk menerima pembayaran. Rekomendasi:
  - Terlindungi / terpadu: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya.
  - Alamat transparan (`t1…`) lebih sederhana, tetapi kurang menjaga privasi — segera lindungi dananya.
  - Unduh dari [wallets](/using-zcash/wallets). Cadangkan frasa pemulihan dengan aman.

### Lainnya

- **Listrik:** Hitung biayanya dengan cermat. Z15 Pro menggunakan ~2,8 kW secara terus-menerus.
- **Antivirus:** Nonaktifkan selama penyiapan karena antivirus dapat menandai penambang sebagai ancaman.
- **Catatan privasi:** Koin yang baru ditambang tidak memiliki riwayat pembelian di blockchain. Sinyal di luar blockchain (catatan pembelian perangkat keras, tagihan listrik, alamat IP ke pool) tetap dapat muncul. Jika memungkinkan, utamakan pool tanpa akun dan pembayaran terlindungi.

## Panduan Langkah demi Langkah untuk Bergabung dengan Pool Penambangan

### Langkah 1: Siapkan Dompet Zcash Kamu

1. Unduh dan instal dompet dari situs web resmi Zcash [wallets](/using-zcash/wallets).
2. Buat dompet baru dan cadangkan frasa pemulihan dengan aman.
3. Buat alamat penerima. Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Catat alamatnya.
4. Jika menggunakan alamat transparan (`t1…`), gunakan alamat itu hanya untuk penambangan dan segera lindungi dananya.

### Langkah 2: Siapkan Perangkat Keras

**Untuk ASIC:**

1. Sambungkan ASIC ke sirkuit listrik 200–240 V yang sesuai dan ke Ethernet.
2. Temukan alamat IP-nya menggunakan pemindai jaringan atau alat dari produsen.
3. Buka dashboard web (kredensial bawaan sering kali root/root — ganti kredensial tersebut).

**Untuk GPU (hanya untuk hobi):**

1. Pasang GPU di PC dan perbarui driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Lakukan overclock jika berpengalaman (gunakan MSI Afterburner agar stabil; targetkan clock inti +100-200, memori -500 untuk efisiensi).

> **Peringatan:** Pastikan ventilasinya memadai. Penambangan menghasilkan banyak panas. Mulailah dengan skala kecil untuk menguji.

### Langkah 3: Pilih dan Bergabung dengan Pool Penambangan

Pool penambangan membagikan pekerjaan dan membagi imbalan berdasarkan hashrate yang kamu sumbangkan. Pilih pool berdasarkan biaya (biasanya 0–3%), metode pembayaran, pembayaran minimum, dukungan pembayaran terlindungi/terpadu, lokasi server (latensi rendah), keandalan, serta persyaratan akun atau KYC.

**Pool yang digunakan komunitas.** Biaya, jumlah minimum pembayaran, dan aturan dapat berubah — pastikan informasinya di situs setiap pool:

- **2Miners** (zec.2miners.com): biaya ~1%, PPLNS (opsi solo tersedia), tidak perlu registrasi.
- **F2Pool** (zec.f2pool.com): model bergaya PPS+, mendukung banyak koin.
- **ViaBTC** (zec.viabtc.com): opsi PPS+/PPLNS, server global.
- **AntPool** (zec.antpool.com): terkait dengan Bitmain, ramah ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool penambangan Zcash profesional oleh Foundry Digital. Menggunakan pembayaran PPLNS, menyediakan pelacakan imbalan yang transparan dan dukungan kelas perusahaan. Paling sesuai untuk penambang ASIC institusional dan berskala besar; verifikasi akun diperlukan.
- **Luxor**: Pool mapan dengan opsi FPPS.
- **Sovright** (mining.sovright.com): pool Zcash berbasis Stratum V2, saat ini berjalan sebagai testnet publik. Belum ada pembayaran ZEC sungguhan, jadi gunakan untuk menguji penyiapan kamu, bukan sebagai sumber penghasilan. Lihat bagian khusus di bawah untuk detailnya.
- Lainnya: Kryptex Pool, Sluicey, dan pool kecil lainnya yang tidak memerlukan akun.

Untuk direktori berorientasi privasi yang mengutamakan pool tanpa akun / bebas KYC (termasuk opsi dengan coinbase terlindungi atau pembayaran `u1`), lihat [minezec.org/pools](https://minezec.org/pools/). Jika memungkinkan, utamakan pool yang lebih kecil untuk mendukung desentralisasi. Selalu pastikan endpoint stratum, biaya, dan aturan pembayaran terbaru di situs pool itu sendiri.

1. Kunjungi situs web pool (atau catat alamat stratum untuk pool tanpa akun).
2. Buat akun jika diperlukan, atau langsung gunakan alamat dompet kamu.
3. Tambahkan alamat dompet Zcash kamu untuk pembayaran.
4. Catat server stratum dan port pool untuk wilayah kamu.

### Langkah 4: Instal dan Konfigurasikan Software Penambangan

**Untuk ASIC (contoh: Bitmain Antminer):**

1. Masuk ke dashboard web.
2. Buka Miner Configuration.
3. Tambahkan detail pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (atau endpoint yang disarankan pool)
   - Nama pengguna: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kata sandi: `x` (atau sesuai ketentuan pool)
4. Simpan dan mulai ulang penambang.

**Untuk GPU (contoh: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ganti `YOUR_WALLET_ADDRESS` dengan alamat ZEC kamu dan tetapkan nama worker. Gunakan server regional jika tersedia (misalnya `eu.zec.2miners.com:1010`).

**Untuk software lain (misalnya GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Uji:** Jalankan selama 10–15 menit; periksa konsol untuk melihat share yang diterima dan hashrate.

### Langkah 5: Mulai Menambang dan Pantau

1. Jalankan penambang: penambang akan terhubung ke pool dan mulai mengirimkan share.
2. Pantau melalui:
   - Dashboard pool (cari berdasarkan alamat dompet untuk pool tanpa akun): hashrate, saldo yang belum dibayarkan, dan statistik.
   - Konsol software atau dashboard ASIC: kesalahan, suhu (jaga agar tetap dalam batas yang ditentukan produsen).
   - Alat: Gunakan HiveOS atau SimpleMining OS untuk mengelola perangkat penambangan dari jarak jauh.
3. Pembayaran: Sebagian besar pool membayar secara otomatis setelah saldo mencapai batas minimum (misalnya 0.05 ZEC). Periksa aturan pool.

### Memantau Pool Foundry Zcash

Untuk pengguna Pool Foundry Zcash:

- Pantau kinerja penambang melalui dashboard pool Foundry.
- Periksa:
  - Worker aktif
  - Hashrate yang dilaporkan
  - Share yang diterima
  - Perkiraan imbalan
  - Status pembayaran

Karena Foundry menggunakan model imbalan PPLNS, imbalan penambangan bergantung pada share yang disumbangkan selama jendela imbalan pool, bukan hanya pada hashrate saat itu.

Praktik pemantauan yang disarankan:

- Bandingkan hashrate di dashboard ASIC dengan hashrate yang dilaporkan Foundry.
- Selidiki share yang ditolak, share kedaluwarsa, atau ketidakstabilan koneksi.
- Jaga kestabilan koneksi jaringan karena waktu henti mengurangi jumlah share yang dikirim dan potensi imbalan.

## Cara Lain untuk Mendapatkan Hashrate

- **Penambangan yang dihosting:** Kamu memiliki mesinnya; sebuah fasilitas menangani listrik, pendinginan, dan sering kali perbaikan. Kamu tetap memilih pool dan alamat pembayaran. Lihat [penambangan yang dihosting di minezec.org](https://minezec.org/hosting/).
- **Penyewaan hashrate:** Sewa hashrate Equihash di marketplace dan arahkan ke pool. Kamu tidak perlu menyediakan tempat untuk perangkat keras, tetapi biayanya bisa melebihi penghasilan dan harga dapat berubah. Lihat [penyewaan hashrate di minezec.org](https://minezec.org/rental/).

## Sovright: Pool Testnet dan Jaringan Relay

Sovright (sovright.com) menjalankan pool penambangan Stratum V2 dan jaringan relay block yang terpisah. Keduanya memiliki fungsi berbeda, jadi akan dibahas secara terpisah di bawah.

### Pool Penambangan (mining.sovright.com)

Pool milik Sovright berjalan di testnet publik Zcash (NU6, Stratum V2), bukan mainnet. Testnet ini tidak membayar ZEC sungguhan. Gunakan untuk menguji konfigurasi penambang kamu, bukan untuk memperoleh penghasilan.

- Kamu tidak perlu akun untuk memulai. Arahkan penambang CPU atau ASIC Equihash ke pool dan share kamu akan muncul di dashboard langsung.
- Sovright juga menerbitkan proxy Stratum V2 open source bagi penambang yang ingin memilih template block sendiri, alih-alih hanya menggunakan pekerjaan dari pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Arahkan penambang ke proxy, bukan langsung ke pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  dengan nama worker seperti `yourname.rig1`.

- Halaman transparansi Sovright menyatakan kebijakan "sertakan semua" untuk transaksi terlindungi, berbeda dari beberapa pool yang menyaringnya. Setiap block mendapat pengesahan bertanda tangan agar kebijakannya dapat diperiksa secara independen.
- Buat akun di mining.sovright.com (masuk dengan Google atau email) untuk melacak worker kamu sendiri, bukan data contoh di dashboard.

### Jaringan Relay (relay.sovright.com)

Sovright juga menjalankan jaringan relay block publik di mainnet Zcash. Saat pool menemukan block, kecepatan block itu mencapai seluruh jaringan menentukan seberapa sering block tersebut menjadi orphan. Artinya, block itu kalah dalam perlombaan propagasi dan imbalannya hilang. Relay meneruskan block di empat wilayah menggunakan relay block ringkas dengan koreksi kesalahan maju.

Dashboard publik memperlihatkan dampaknya secara langsung: wilayah yang terhubung dengan relay melihat block baru dalam waktu jauh di bawah setengah waktu yang dibutuhkan gossip peer-to-peer biasa, dan dashboard melacak tingkat orphan jaringan secara langsung.

Infrastruktur ini ditujukan bagi operator pool, bukan penambang perorangan. Repositori mining-infra open source milik Sovright mendokumentasikan gateway relay submitblock untuk meneruskan block yang ditemukan ke mesh dengan lebih cepat daripada P2P bawaan. Untuk terhubung, hubungi Sovright langsung (support@sovright.com) untuk mendapatkan alamat peer relay dan kunci autentikasi.

## Menambang menggunakan node Zebra milikmu sendiri

Semua yang dijelaskan di atas mengarahkan miner milikmu ke pool orang lain. Cara lainnya adalah menjalankan node sendiri dan meminta perangkat lunak penambanganmu mengambil pekerjaan dari node itu. Karena zcashd berhenti beroperasi pada 18 Juli 2026, yang dimaksud di sini adalah [Zebra](/zcash-tech/zebra-full-node), node yang dibahas di bagian ini.

Peran Zebra kecil dan spesifik: membuat templat blok dan menerima blok yang sudah diselesaikan melalui antarmuka RPC-nya. Proses hashing dilakukan oleh perangkat lunak penambangan, sedangkan pembagian reward di antara beberapa miner ditangani oleh perangkat lunak pool. Apakah penambangan solo akan menemukan blok bergantung pada porsi hash rate jaringan yang kamu miliki. Bagian ini tidak mencoba memperkirakan hal tersebut. Karena itu, pengantar halaman ini tidak menyarankan penambangan solo untuk sebagian besar pengguna.

Langkah-langkahnya mengikuti dua halaman Book Zebra, [Penambangan Zcash dengan Zebra](https://zebra.zfnd.org/user/mining.html) dan [Penambangan dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html), sebagaimana tercantum pada 8 Oktober 2026. Nama key dan nilai default berubah antarversi, jadi periksa Book sebelum mengandalkannya.

### Atur alamat penerima reward

Buat file konfigurasi dengan pengaturan default, lalu edit:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Alamat miner wajib diisi ([Book: Alamat miner](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra menerima alamat transparan P2PKH atau P2SH, alamat Sapling, atau Unified Address. Untuk Unified Address dengan lebih dari satu receiver, Book menyatakan bahwa Zebra membayar ke satu receiver, “memprioritaskan Orchard, lalu Sapling, kemudian alamat transparan”.

Dua key opsional ditempatkan di bagian `[mining]` yang sama:

| Key | Fungsinya | Batas |
|---|---|---|
| `extra_coinbase_data` | Menambahkan tag publik, seperti nama pool, ke input coinbase setiap blok yang kamu tambang, setelah penanda milik Zebra sendiri ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Jika melebihi batas itu, “Zebra menolak untuk memulai” |
| `miner_memo` | Menyertakan memo terlindungi pada output reward. Tidak seperti `extra_coinbase_data`, memo ini tidak bersifat publik: hanya orang yang memiliki viewing key untuk alamat penerima yang bisa membacanya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Hanya berfungsi jika reward dikirim ke receiver terlindungi. Jika menggunakan alamat transparan, “tidak berpengaruh tanpa pemberitahuan” |

### Buka port RPC

Perangkat lunak penambangan berkomunikasi dengan Zebra melalui JSON-RPC. Fitur ini tidak aktif sampai kamu menentukan alamat untuk mendengarkan koneksi ([Book: Bagian RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 adalah port RPC standar di Mainnet. `127.0.0.1` memastikan port hanya bisa dijangkau dari mesin yang sama.

Sejak Zebra 2.0.0, cookie melindungi port RPC dengan cara yang mirip dengan metode yang digunakan zcashd. Zebra menulis cookie saat endpoint RPC dimulai dan menghapusnya saat dimatikan. Secara default, file ini berada di direktori cache milik Zebra, misalnya `/home/user/.cache/zebra/.cookie` di Linux, dan berisi satu baris:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` memindahkan file tersebut. `rpc.enable_cookie_auth = false` menonaktifkan pemeriksaan ini, sekaligus menonaktifkan satu-satunya autentikasi pada port RPC: setelah itu, siapa pun yang bisa menjangkau port tersebut dapat mengaksesnya.

### Mulai Zebra dan biarkan proses sinkronisasi berjalan

```bash
zebrad
```

Zebra membaca konfigurasi dari lokasi default. Berikan `-c /path/to/zebrad.toml` untuk menggunakan file lain. Tunggu sampai sinkronisasi selesai. Log menampilkan `sync_percent=100.000%` jika prosesnya sudah selesai ([Book: Menjalankan zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) membahas kebutuhan perangkat keras dan ruang disk.

### Uji dengan getblocktemplate

`getblocktemplate` adalah panggilan yang digunakan perangkat lunak penambangan untuk mengambil pekerjaan, jadi ini juga cara tercepat untuk menguji konfigurasi ([Book: Menguji konfigurasi](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ganti `__cookie__:PASSWORD` dengan isi file cookie milikmu:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Konfigurasi yang berfungsi akan mengembalikan objek `result` berisi field yang dibutuhkan miner, termasuk `previousblockhash`, `coinbasetxn`, `target`, dan `height`. Jika kamu mengatur `extra_coinbase_data`, Book menjelaskan cara menemukan tag milikmu di `coinbasetxn.data`.

### Arahkan perangkat lunak penambangan ke node

Berikan endpoint RPC `127.0.0.1:8232` kepada perangkat lunak penambangan atau pool, beserta nama pengguna dan kata sandi dari cookie. Book menyatakan bahwa Zebra “mendukung metode RPC yang dibutuhkan untuk menjalankan sebagian besar perangkat lunak pool penambangan” ([Book: Menjalankan pool penambangan](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Sebelum memilih perangkat lunak, perhatikan dua catatan dari Book:

- **s-nomp hanya untuk pengujian.** Book menyebut konfigurasi s-nomp-nya “eksperimental” dan menyatakan bahwa s-nomp “tidak kompatibel dengan NU5, sehingga beberapa fungsi penambangan dinonaktifkan”. Panduan [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) menambahkan bahwa s-nomp “belum diperbarui secara resmi untuk NU5 atau peningkatan jaringan yang lebih baru” dan menyarankan miner produksi menggunakan perangkat lunak pool yang mendukung peningkatan saat ini.
- **Zebra menyediakan stack siap pakai.** Repositori Zebra memiliki konfigurasi Compose Docker di [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) yang menjalankan Zebra bersama pool penambangan dan, jika kamu memintanya, miner CPU. Pool yang digunakan adalah s-nomp dan secara default berjalan di Testnet. Anggap ini sebagai cara untuk mempelajari komponen-komponennya.

### Cara Docker

Cara tercepat menurut Book adalah menggunakan image `zfnd/zebra` Docker, dengan alamat dan port RPC diberikan sebagai variabel lingkungan ([Book: Menambang dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html)). Perintah di bawah ini berasal dari Book dengan satu perubahan: port RPC hanya dipublikasikan pada alamat loopback host, sehingga mesin lain tidak bisa menjangkaunya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Perintah ini memulai node Mainnet, memublikasikan port P2P (8233) pada host Docker, dan membuat port RPC (8232) hanya bisa dijangkau dari host itu sendiri. Tampilkan cookie dengan:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Biarkan `0.0.0.0` di `ZEBRA_RPC__LISTEN_ADDR`.** Itulah alamat yang digunakan Zebra untuk mendengarkan koneksi di dalam container. Docker meneruskan port yang dipublikasikan ke antarmuka jaringan container itu sendiri, jadi Zebra yang mendengarkan di `127.0.0.1` di dalam container tidak akan menerima koneksi, bahkan dari host. `127.0.0.1:` di depan `-p` menjaga port agar tidak terbuka ke jaringan.
- **Perintah dari Book** memublikasikan port RPC dengan `-p 8232:8232`, yang membukanya di semua antarmuka jaringan host.
- **Untuk berlatih di Testnet**, tambahkan `-e ZEBRA_NETWORK__NETWORK="Testnet"`, atur `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publikasikan `-p 18233:18233` dan `-p 127.0.0.1:18232:18232`, lalu gunakan alamat Testnet. Alamat Mainnet akan membuat Zebra gagal dimulai di Testnet, begitu juga sebaliknya.

Pembayaran kepada miner dan pengelolaan dompet tidak dibahas di bagian ini. Untuk urusan dompet, lihat [Zallet](/zcash-tech/zallet).

## Tips dan Praktik Terbaik

- **Profitabilitas:** Gunakan kalkulator (WhatToMine, [kalkulator minezec.org](https://minezec.org/calculator/)). Angka berubah mengikuti harga ZEC, hash rate jaringan, dan tarif listrik. Z15 Pro adalah mesin acuan saat ini untuk membuat perkiraan.
- **Privasi:** Utamakan alamat unified (`u1…`) dan pool tanpa akun. Segera pindahkan pembayaran transparan ke alamat terlindungi. Hindari penggunaan ulang alamat.
- **Keamanan:** Gunakan kata sandi yang kuat; aktifkan 2FA di pool dan dompet. Jangan pernah membagikan private key. Ganti kredensial default ASIC.
- **Pemecahan masalah:** Jika tidak ada share, periksa firewall, antivirus, atau kesalahan konfigurasi. Bergabunglah dengan forum seperti [forum.zcashcommunity.com](https://forum.zcashcommunity.com) atau Reddit r/zec.
- **Pemantauan:** Bandingkan hash rate di dashboard ASIC dengan hash rate yang dilaporkan pool. Periksa share yang ditolak atau kedaluwarsa. Jaga koneksi tetap stabil.
- **Lingkungan:** Penambangan mengonsumsi energi; jika memungkinkan, gunakan sumber energi terbarukan. Di iklim dingin, penggunaan kembali panas dapat mengurangi sebagian biaya.
- **Pembaruan:** Zcash terus berkembang. Periksa sumber resmi untuk mengetahui perubahan jaringan.

## Halaman Terkait

- [Zcash Pool Penambangan](/using-zcash/zcash-mining-pools) — daftar dan perbandingan pool
- [Zcash Kebijakan Moneter](/zcash-tech/zcash-monetary-policy) — reward blok dan penerbitan
- [Dompet](/using-zcash/wallets) — pilih dompet untuk menerima pembayaran
- [Zebra Full Node](/zcash-tech/zebra-full-node) — jalankan node sendiri
- [minezec.org](https://minezec.org/) — panduan penambangan yang berfokus pada privasi (rumahan, hosting, sewa, pool tanpa akun)
