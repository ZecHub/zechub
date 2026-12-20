<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Panduan Penambangan: Bergabung dengan Mining Pool Menggunakan Perangkat Keras Pribadi

Arahkan Equihash ASIC (atau GPU untuk hobi) milikmu ke sebuah pool, bagikan pekerjaan dengan penambang lain, dan dapatkan ZEC pembayaran rutin tanpa harus menunggu bertahun-tahun untuk menemukan blok sendiri.

> **Bacaan lanjutan**  
> Untuk panduan lapangan pelengkap yang berfokus pada privasi dan membahas penambangan rumahan (termasuk listrik 240 V dan pemanfaatan kembali panas), pool tanpa akun / bebas KYC, pembayaran terlindungi, penambangan yang dihosting, dan penyewaan hashrate, kunjungi [minezec.org](https://minezec.org/). Ini adalah sumber daya komunitas independen.

## Ringkasan

* Zcash menggunakan [Equihash](/zcash-tech/equihash) proof of work. ASIC mendominasi jaringan, jadi GPU terutama digunakan oleh penghobi dan untuk pengujian.
* Penambangan solo jarang menemukan blok jika perangkat yang digunakan berskala kecil. Pool menggabungkan hashrate dan membayarmu berdasarkan bagian dari setiap blok yang ditemukan.
* Kamu memerlukan tiga hal: alamat dompet Zcash untuk menerima pembayaran, perangkat keras penambangan, dan perangkat lunak penambangan (atau dashboard bawaan ASIC).
* Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Segera lindungi pembayaran transparan.
* Pool memiliki perbedaan dalam biaya (biasanya 0–3%), metode pembayaran (PPLNS, PPS+, TIDES, dan lainnya), pembayaran minimum, dukungan untuk pembayaran terlindungi, dan lokasi server.
* Periksa profitabilitas terlebih dahulu: harga listrik, biaya perangkat keras, dan harga ZEC menentukan apakah penambangan akan menghasilkan keuntungan.
* Jalur tingkat lanjut: jalankan node Zebra milikmu sendiri dan lakukan penambangan melalui RPC `getblocktemplate` miliknya.

## Penjelasan Inti

Penambangan adalah cara membuat blok Zcash baru. Para penambang berlomba memecahkan teka-teki Equihash; solusi valid pertama menambahkan blok berikutnya dan memperoleh hadiah blok. Semakin besar hashrate yang kamu sumbangkan, semakin sering kamu menang. Namun, menghadapi jaringan saat ini, satu perangkat penambangan rumahan hampir tidak akan pernah menang sendirian.

Mining pool mengatasi masalah itu. Pool memberikan pekerjaan dalam bagian-bagian lebih kecil yang disebut share kepada setiap penambang. Setiap share yang diterima membuktikan bahwa kamu telah menyumbangkan hashrate. Saat siapa pun di pool menemukan blok, hadiahnya dibagi berdasarkan share, dan kamu dibayar secara otomatis setelah saldo mencapai batas minimum pool.

Penyiapan terdiri dari lima bagian yang dibahas secara bertahap di bawah ini:

1. Alamat dompet untuk menerima pembayaran.
2. Perangkat keras: terutama ASIC Equihash (GPU hanya untuk hobi/pengujian).
3. Pool (tersedia pilihan yang memerlukan akun maupun tanpa akun).
4. Perangkat lunak penambangan yang diarahkan ke server stratum pool, dengan `YOUR_ADDRESS.WORKER_NAME` sebagai nama pengguna.
5. Pemantauan: share yang diterima, hashrate, suhu, dan saldo yang belum dibayar.

## Pendahuluan

Zcash (ZEC) adalah mata uang kripto yang berfokus pada privasi dan menggunakan algoritma proof of work Equihash untuk penambangan. Menambang Zcash berarti menggunakan daya komputasi untuk memecahkan masalah matematika yang rumit, memvalidasi transaksi, dan mengamankan jaringan sebagai imbalan atas hadiah ZEC. Karena tingkat kesulitan jaringan yang tinggi, penambangan solo tidak disarankan bagi sebagian besar pengguna. Bergabung dengan mining pool adalah cara terbaik untuk memperoleh hadiah secara konsisten dengan menggabungkan daya komputasimu dengan penambang lain.

Panduan ini berfokus pada penambangan Zcash menggunakan perangkat keras pribadi. ASIC jauh lebih efisien daripada GPU. Periksa profitabilitas menggunakan alat seperti [WhatToMine](https://whattomine.com/) atau kalkulator [minezec.org](https://minezec.org/calculator/), karena biaya listrik, harga perangkat keras, dan harga ZEC memengaruhi hasilnya. Penambangan mungkin tidak menguntungkan bagi semua orang; cari tahu peraturan dan tarif energi di wilayahmu.

### Waktu blok dan hadiah

NU7 mengaktifkan ZIP 218, yang mempersingkat target waktu blok dari 75 detik menjadi 25 detik (3.456 blok per hari) dan menetapkan subsidi blok sebesar 0.52083333 ZEC. Dari setiap subsidi, 80% diberikan kepada penambang (~0.4167 ZEC), 12% ke dana yang dikendalikan pemegang koin, dan 8% ke Zcash Community Grants. Penerbitan harian tetap kurang lebih sama seperti sebelum NU7 karena blok muncul tiga kali lebih sering. Interval halving adalah 5.040.000 blok. Lihat [Zcash Kebijakan Moneter](/zcash-tech/zcash-monetary-policy) untuk jadwal lengkapnya.

Bagi penambang, ini berarti blok dan share pool muncul lebih sering, dengan hadiah yang lebih kecil setiap kali. Perkiraan bagianmu dari hadiah harian tetap bergantung pada hashrate milikmu dibandingkan dengan keseluruhan jaringan.

## Persyaratan

### Perangkat keras

**Penambangan ASIC (disarankan):**

- ASIC yang kompatibel dengan Equihash, seperti Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) atau unit seri Z15 yang lebih lama.
- ASIC Equihash ukuran penuh yang tersedia saat ini biasanya memerlukan sirkuit khusus 200–240 V (mirip stopkontak untuk mesin pengering). Rencanakan penggunaan beban kontinu dan pemasangan listrik yang sesuai.
- Mesin ini berisik (~75 dB) dan menghasilkan panas yang signifikan. Gunakan di tempat khusus seperti garasi, bengkel, atau luar ruangan. Saat bulan-bulan yang lebih dingin, panasnya dapat dimanfaatkan kembali untuk menghangatkan ruangan.
- Beli dari sumber tepercaya. Unit rumahan baru yang lebih kecil dan berdaya rendah sedang dikembangkan; periksa spesifikasinya sebelum membeli.

**Penambangan GPU (hanya untuk hobi/pengujian):**

- GPU NVIDIA atau AMD dengan VRAM minimal 4 GB VRAM (misalnya RTX 3060 atau yang serupa).
- Jauh kurang efisien dibandingkan ASIC. Perangkat dengan beberapa GPU dapat mencapai hashrate sedang, tetapi tidak mampu bersaing dalam hal profitabilitas.
- Memerlukan motherboard yang sesuai, PSU yang memadai, dan pendinginan yang baik.

**Umum:** Koneksi internet stabil dan komputer untuk penyiapan/pemantauan. ASIC mendominasi jaringan.

### Perangkat lunak

- **Sistem Operasi:** Windows 10/11 atau Linux (Ubuntu disarankan agar lebih stabil).
- **Perangkat Lunak Penambangan:**
  - Untuk ASIC: Gunakan firmware/dashboard bawaan produsen (misalnya antarmuka web milik Bitmain).
  - Untuk GPU: lolMiner (mendukung AMD/NVIDIA), GMiner, atau miniZ (berfokus pada NVIDIA). Unduh dari repositori GitHub resmi (misalnya github.com/Lolliedieb/lolMiner-releases).
- **Dompet:** Dompet Zcash untuk menerima pembayaran. Rekomendasi:
  - Terlindungi / terpadu: ZODL Wallet, Zingo (seluler/desktop), Zkool (seluler/desktop).
  - Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya.
  - Alamat transparan (`t1…`) lebih sederhana, tetapi privasinya lebih rendah — segera lindungi dananya.
  - Unduh dari [wallets](/using-zcash/wallets). Cadangkan frasa pemulihan dengan aman.

### Lainnya

- **Listrik:** Hitung biayanya dengan cermat. Z15 Pro menggunakan daya sekitar 2,8 kW secara terus-menerus.
- **Antivirus:** Nonaktifkan selama penyiapan karena antivirus mungkin menandai penambang sebagai ancaman.
- **Catatan privasi:** Koin yang baru ditambang tidak memiliki riwayat pembelian di blockchain. Sinyal di luar blockchain (catatan pembelian perangkat keras, tagihan listrik, alamat IP ke pool) mungkin tetap ada. Jika memungkinkan, utamakan pool tanpa akun dan pembayaran terlindungi.

## Panduan Langkah demi Langkah untuk Bergabung dengan Mining Pool

### Langkah 1: Siapkan Dompet Zcash Milikmu

1. Unduh dan pasang dompet dari situs web resmi Zcash [wallets](/using-zcash/wallets).
2. Buat dompet baru dan cadangkan frasa pemulihan dengan aman.
3. Buat alamat penerima. Utamakan alamat terpadu (`u1…`) untuk pembayaran terlindungi jika pool mendukungnya. Catat alamatnya.
4. Jika menggunakan alamat transparan (`t1…`), gunakan hanya untuk penambangan dan segera lindungi dananya.

### Langkah 2: Siapkan Perangkat Keras

**Untuk ASIC:**

1. Sambungkan ASIC ke sirkuit listrik 200–240 V yang sesuai dan ke Ethernet.
2. Cari alamat IP-nya menggunakan pemindai jaringan atau alat dari produsen.
3. Buka dashboard web (kredensial bawaan sering kali root/root — ganti kredensial tersebut).

**Untuk GPU (hanya untuk hobi):**

1. Pasang GPU di PC dan perbarui driver (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Lakukan overclock jika sudah berpengalaman (gunakan MSI Afterburner agar stabil; targetkan +100–200 untuk clock core dan -500 untuk memori agar lebih efisien).

> **Peringatan:** Pastikan ventilasi memadai. Penambangan menghasilkan panas yang signifikan. Mulailah dengan skala kecil untuk menguji.

### Langkah 3: Pilih Mining Pool dan Bergabung

Mining pool membagikan pekerjaan dan hadiah berdasarkan hashrate yang kamu sumbangkan. Pilih pool berdasarkan biaya (biasanya 0–3%), metode pembayaran, pembayaran minimum, dukungan untuk pembayaran terlindungi/terpadu, lokasi server (latensi rendah), keandalan, serta apakah pool mewajibkan akun atau KYC.

**Pool yang digunakan komunitas.** Biaya, batas minimum pembayaran, dan aturan dapat berubah — pastikan informasinya di situs masing-masing pool:

- **2Miners** (zec.2miners.com): biaya sekitar 1%, PPLNS (tersedia pilihan solo), tidak perlu registrasi.
- **F2Pool** (zec.f2pool.com): model seperti PPS+, dukungan multi-koin.
- **ViaBTC** (zec.viabtc.com): pilihan PPS+/PPLNS, server global.
- **AntPool** (zec.antpool.com): terkait dengan Bitmain, mendukung ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): mining pool Zcash profesional dari Foundry Digital. Menggunakan pembayaran PPLNS, menyediakan pelacakan hadiah yang transparan dan dukungan kelas perusahaan. Paling cocok untuk penambang ASIC institusional dan berskala besar; memerlukan verifikasi akun.
- **Luxor**: Pool mapan dengan pilihan FPPS.
- **Sovright** (mining.sovright.com): pool Zcash berbasis Stratum V2 yang dijalankan sebagai testnet publik. Belum ada pembayaran ZEC yang sebenarnya, jadi gunakan untuk menguji penyiapanmu, bukan sebagai sumber penghasilan. Lihat bagian khusus di bawah untuk detailnya.
- Lainnya: Kryptex Pool, Sluicey, dan pilihan pool kecil tanpa akun.

Untuk direktori yang berfokus pada privasi dan mengutamakan pool tanpa akun / bebas KYC (termasuk pilihan dengan coinbase terlindungi atau pembayaran `u1`), kunjungi [minezec.org/pools](https://minezec.org/pools/). Jika memungkinkan, utamakan pool yang lebih kecil untuk mendukung desentralisasi. Selalu periksa endpoint stratum, biaya, dan aturan pembayaran terbaru di situs pool tersebut.

1. Kunjungi situs web pool (atau catat alamat stratum untuk pool tanpa akun).
2. Buat akun jika diwajibkan, atau langsung gunakan alamat dompetmu.
3. Tambahkan alamat dompet Zcash milikmu untuk menerima pembayaran.
4. Catat server stratum dan port pool untuk wilayahmu.

### Langkah 4: Pasang dan Konfigurasikan Perangkat Lunak Penambangan

**Untuk ASIC (contoh: Bitmain Antminer):**

1. Masuk ke dashboard web.
2. Buka Miner Configuration.
3. Tambahkan detail pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (atau endpoint yang disarankan pool)
   - Nama pengguna: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Kata sandi: `x` (atau sesuai ketentuan pool)
4. Simpan dan nyalakan ulang penambang.

**Untuk GPU (contoh: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Ganti `YOUR_WALLET_ADDRESS` dengan alamat ZEC milikmu dan tentukan nama worker. Jika tersedia, gunakan server regional (misalnya `eu.zec.2miners.com:1010`).

**Untuk perangkat lunak lain (misalnya GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Uji:** Jalankan selama 10–15 menit; periksa konsol untuk melihat share yang diterima dan hashrate.

### Langkah 5: Mulai Menambang dan Pantau

1. Jalankan penambang: perangkat lunak akan terhubung ke pool dan mulai mengirimkan share.
2. Pantau melalui:
   - Dashboard pool (cari menggunakan alamat dompet untuk pool tanpa akun): hashrate, saldo yang belum dibayar, dan statistik.
   - Konsol perangkat lunak atau dashboard ASIC: kesalahan, suhu (jaga agar tetap dalam batas yang ditetapkan produsen).
   - Alat: Gunakan HiveOS atau OS SimpleMining untuk mengelola perangkat penambangan dari jarak jauh.
3. Pembayaran: Sebagian besar pool membayar secara otomatis setelah saldomu mencapai batas minimum (misalnya 0.05 ZEC). Periksa aturan pool.

### Memantau Pool Foundry Zcash

Untuk pengguna pool Foundry Zcash:

- Pantau kinerja penambang melalui dashboard pool Foundry.
- Periksa:
  - Worker yang aktif
  - Hashrate yang dilaporkan
  - Share yang diterima
  - Perkiraan hadiah
  - Status pembayaran

Karena Foundry menggunakan model hadiah PPLNS, hadiah penambangan bergantung pada share yang disumbangkan selama periode perhitungan hadiah pool, bukan hanya hashrate saat itu.

Praktik pemantauan yang disarankan:

- Bandingkan hashrate di dashboard ASIC dengan hashrate yang dilaporkan Foundry.
- Selidiki share yang ditolak, share kedaluwarsa, atau koneksi yang tidak stabil.
- Jaga kestabilan koneksi jaringan karena waktu henti mengurangi jumlah share yang dikirimkan dan potensi hadiah.

## Cara Lain untuk Mendapatkan Hashrate

- **Penambangan yang dihosting:** Kamu memiliki mesinnya; fasilitas penyedia menangani listrik, pendinginan, dan sering kali perbaikan. Kamu tetap memilih pool dan alamat pembayaran. Lihat [penambangan yang dihosting minezec.org](https://minezec.org/hosting/).
- **Penyewaan hashrate:** Sewa hashrate Equihash di marketplace dan arahkan ke pool. Kamu tidak perlu menyediakan tempat untuk perangkat keras, tetapi biayanya dapat melebihi penghasilan dan harga sewanya berubah-ubah. Lihat [penyewaan hashrate minezec.org](https://minezec.org/rental/).

## Sovright: Pool Testnet dan Jaringan Relay

Sovright (sovright.com) menjalankan mining pool Stratum V2 dan jaringan relay blok yang terpisah. Keduanya memiliki fungsi berbeda, jadi akan dibahas secara terpisah di bawah ini.

### Mining Pool (mining.sovright.com)

Pool milik Sovright berjalan di testnet publik Zcash (NU6, Stratum V2), bukan mainnet. Testnet tidak membayar ZEC sungguhan. Gunakan untuk menguji konfigurasi penambangmu, bukan untuk mendapatkan penghasilan.

- Kamu tidak perlu akun untuk mulai. Arahkan penambang Equihash CPU atau ASIC ke pool, lalu share milikmu akan muncul di dashboard langsung.
- Sovright juga menerbitkan proxy Stratum V2 open source bagi penambang yang ingin memilih template blok sendiri alih-alih hanya menggunakan pekerjaan dari pool:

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

  menggunakan nama worker seperti `yourname.rig1`.

- Halaman transparansi Sovright menyatakan kebijakan “sertakan semua” untuk transaksi terlindungi, berbeda dari beberapa pool yang menyaringnya. Setiap blok memiliki pengesahan bertanda tangan agar kebijakannya dapat diperiksa secara independen.
- Buat akun di mining.sovright.com (Google atau masuk menggunakan email) untuk melacak worker milikmu sendiri, bukan data contoh di dashboard.

### Jaringan Relay (relay.sovright.com)

Sovright juga menjalankan jaringan relay blok publik di mainnet Zcash. Saat sebuah pool menemukan blok, kecepatan blok tersebut mencapai bagian jaringan lainnya menentukan seberapa sering blok itu menjadi orphan. Artinya, blok tersebut kalah dalam perlombaan propagasi sehingga hadiahnya hilang. Relay meneruskan blok melalui empat wilayah menggunakan compact block relay dengan koreksi kesalahan maju.

Dashboard publik menunjukkan dampaknya secara langsung: wilayah yang terhubung ke relay menerima blok baru dalam waktu jauh di bawah separuh waktu yang diperlukan untuk gossip peer to peer biasa, dan dashboard melacak tingkat orphan jaringan secara langsung.

Infrastruktur ini ditujukan bagi operator pool, bukan penambang perorangan. Repositori mining-infra open source milik Sovright mendokumentasikan gateway relay submitblock untuk meneruskan blok yang ditemukan ke jaringan mesh lebih cepat daripada P2P bawaan. Untuk terhubung, hubungi Sovright secara langsung (support@sovright.com) untuk mendapatkan alamat peer relay dan kunci autentikasi.

## Menambang dengan node Zebra milikmu sendiri

Semua yang dijelaskan di atas mengarahkan penambangmu ke pool milik orang lain. Cara lainnya adalah menjalankan node sendiri dan meminta perangkat lunak penambanganmu mengambil pekerjaan darinya. Karena zcashd berhenti beroperasi pada 18 Juli 2026, ini berarti [Zebra](/zcash-tech/zebra-full-node), node yang dibahas di bagian ini.

Peran Zebra kecil dan spesifik: membuat templat blok dan menerima blok yang berhasil diselesaikan melalui antarmuka RPC-nya. Proses hashing dilakukan oleh perangkat lunak penambangan, sedangkan pembagian reward di antara beberapa penambang ditangani oleh perangkat lunak pool. Apakah menambang sendirian akan menemukan blok bergantung pada porsi hash rate jaringan yang kamu miliki. Bagian ini tidak mencoba memperkirakannya. Karena itu, pengantar halaman ini tidak menyarankan sebagian besar pengguna untuk menambang sendirian.

Langkah-langkah ini mengikuti dua halaman Book Zebra, [Mining Zcash dengan Zebra](https://zebra.zfnd.org/user/mining.html) dan [Mining dengan Zebra di Docker](https://zebra.zfnd.org/user/mining-docker.html), sebagaimana tercantum pada 8 Oktober 2026. Nama kunci dan nilai default berubah antar-rilis, jadi periksa Book sebelum mengandalkannya.

### Atur alamat penerima reward

Buat file konfigurasi dengan pengaturan default, lalu edit:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Alamat penambang wajib diisi ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra menerima alamat transparan P2PKH atau P2SH, alamat Sapling, atau Unified Address. Untuk Unified Address dengan lebih dari satu penerima, Book menyebutkan bahwa Zebra membayar satu penerima, “dengan mengutamakan Orchard, lalu Sapling, kemudian transparan”.

Dua kunci opsional dapat ditambahkan ke bagian `[mining]` yang sama:

| Kunci | Fungsinya | Batas |
|---|---|---|
| `extra_coinbase_data` | Menambahkan tag publik, seperti nama pool, ke input coinbase setiap blok yang kamu tambang, setelah penanda milik Zebra sendiri ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 byte. Jika lebih, “Zebra menolak untuk memulai” |
| `miner_memo` | Menyertakan memo terlindungi pada output reward. Tidak seperti `extra_coinbase_data`, memo ini tidak bersifat publik: hanya orang yang memiliki viewing key untuk alamat penerima yang dapat membacanya ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 byte. Hanya berfungsi jika reward dikirim ke penerima terlindungi. Jika menggunakan alamat transparan, “tidak berpengaruh dan tidak ada pemberitahuan” |

### Buka port RPC

Perangkat lunak penambangan berkomunikasi dengan Zebra melalui JSON-RPC. Port ini tetap tertutup sampai kamu menetapkan alamat untuk menerima koneksi ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 adalah port RPC standar di Mainnet. `127.0.0.1` membatasi koneksi ke port tersebut agar hanya dapat dijangkau dari mesin yang sama.

Sejak Zebra 2.0.0, port RPC dilindungi cookie, mirip dengan cara yang digunakan zcashd. Zebra menulis cookie saat endpoint RPC dimulai dan menghapusnya saat dimatikan. Secara default, file ini berada di direktori cache Zebra, misalnya `/home/user/.cache/zebra/.cookie` di Linux, dan berisi satu baris:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` memindahkan file tersebut. `rpc.enable_cookie_auth = false` menonaktifkan pemeriksaan ini, sekaligus menonaktifkan satu-satunya autentikasi pada port RPC: apa pun yang dapat menjangkau port itu kemudian dapat mengaksesnya.

### Mulai jalankan Zebra dan tunggu sinkronisasi

```bash
zebrad
```

Zebra membaca konfigurasi dari lokasi default. Gunakan `-c /path/to/zebrad.toml` untuk memakai file lain. Tunggu hingga sinkronisasi selesai. Log akan menampilkan `sync_percent=100.000%` setelahnya ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) membahas kebutuhan perangkat keras dan ruang disk.

### Uji dengan getblocktemplate

`getblocktemplate` adalah pemanggilan yang digunakan perangkat lunak penambangan untuk mengambil pekerjaan, jadi ini juga cara tercepat untuk menguji konfigurasi ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Ganti `__cookie__:PASSWORD` dengan isi file cookie-mu:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Konfigurasi yang berfungsi akan mengembalikan objek `result` dengan kolom-kolom yang dibutuhkan penambang, termasuk `previousblockhash`, `coinbasetxn`, `target`, dan `height`. Jika kamu menetapkan `extra_coinbase_data`, Book menjelaskan cara menemukan tag-mu di `coinbasetxn.data`.

### Hubungkan perangkat lunak penambanganmu

Berikan endpoint RPC, `127.0.0.1:8232`, serta nama pengguna dan kata sandi dari cookie kepada perangkat lunak penambangan atau pool-mu. Book menyebutkan bahwa Zebra “mendukung metode RPC yang diperlukan untuk menjalankan sebagian besar perangkat lunak pool penambangan” ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Sebelum memilih perangkat lunak, perhatikan dua catatan dari Book:

- **s-nomp hanya untuk pengujian.** Book menyebut konfigurasi s-nomp sebagai “eksperimental” dan menyatakan bahwa s-nomp “tidak kompatibel dengan NU5, sehingga beberapa fungsi penambangan dinonaktifkan”. [Panduan Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) menambahkan bahwa s-nomp “belum diperbarui secara resmi untuk NU5 atau peningkatan jaringan setelahnya” dan menyarankan penambang produksi menggunakan perangkat lunak pool yang mendukung peningkatan jaringan terkini.
- **Zebra menyediakan stack siap pakai.** Repositori Zebra memiliki konfigurasi Compose Docker di [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) yang menjalankan Zebra bersama pool penambangan dan, jika kamu memintanya, penambang CPU. Pool yang disertakan adalah s-nomp dan secara default berjalan di Testnet, jadi gunakan ini untuk mempelajari komponen-komponennya.

### Cara Docker

Cara tercepat menurut Book adalah menggunakan image `zfnd/zebra` Docker, dengan alamat dan port RPC yang diberikan sebagai variabel lingkungan ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Perintah di bawah ini mengikuti perintah Book dengan satu perubahan: port RPC hanya dipublikasikan pada alamat loopback host, sehingga mesin lain tidak dapat menjangkaunya.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Perintah ini memulai node Mainnet, memublikasikan port P2P (8233) pada host Docker, dan membuat port RPC (8232) hanya dapat dijangkau dari host itu sendiri. Tampilkan cookie dengan:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Pertahankan `0.0.0.0` di `ZEBRA_RPC__LISTEN_ADDR`.** Itulah alamat yang digunakan Zebra untuk menerima koneksi di dalam container. Docker meneruskan port yang dipublikasikan ke antarmuka jaringan container itu sendiri. Jadi, Zebra yang mendengarkan di `127.0.0.1` dalam container tidak akan menerima koneksi, bahkan dari host. `127.0.0.1:` di depan `-p` menjaga agar port tidak terbuka ke jaringan.
- **Perintah dalam Book** memublikasikan port RPC dengan `-p 8232:8232`, yang membukanya pada setiap antarmuka jaringan host.
- **Untuk berlatih di Testnet**, tambahkan `-e ZEBRA_NETWORK__NETWORK="Testnet"`, tetapkan `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publikasikan `-p 18233:18233` dan `-p 127.0.0.1:18232:18232`, lalu berikan alamat Testnet. Alamat Mainnet akan membuat Zebra gagal dimulai di Testnet, begitu pula sebaliknya.

Pembayaran kepada penambang dan pengelolaan dompet berada di luar cakupan bagian ini. Untuk pengelolaan dompet, lihat [Zallet](/zcash-tech/zallet).

## Tips dan Praktik Terbaik

- **Profitabilitas:** Gunakan kalkulator (WhatToMine, kalkulator [minezec.org](https://minezec.org/calculator/)). Angka berubah mengikuti harga ZEC, hash rate jaringan, dan tarif listrik. Z15 Pro adalah mesin acuan saat ini untuk membuat perkiraan.
- **Privasi:** Utamakan alamat unified (`u1…`) dan pool tanpa akun. Segera pindahkan pembayaran transparan ke alamat terlindungi. Hindari menggunakan ulang alamat.
- **Keamanan:** Gunakan kata sandi yang kuat; aktifkan 2FA pada pool/dompet. Jangan pernah membagikan private key. Ganti kredensial default ASIC.
- **Pemecahan masalah:** Jika tidak ada share, periksa firewall, antivirus, atau konfigurasi yang salah. Bergabunglah dengan forum seperti [forum.zcashcommunity.com](https://forum.zcashcommunity.com) atau Reddit r/zec.
- **Pemantauan:** Bandingkan hash rate pada dashboard ASIC dengan hash rate yang dilaporkan pool. Selidiki share yang ditolak atau kedaluwarsa. Jaga konektivitas tetap stabil.
- **Lingkungan:** Penambangan mengonsumsi energi; gunakan sumber energi terbarukan jika memungkinkan. Di iklim yang lebih dingin, penggunaan kembali panas dapat mengimbangi sebagian biaya.
- **Pembaruan:** Zcash terus berkembang. Periksa sumber resmi untuk mengetahui perubahan jaringan.

## Halaman Terkait

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — daftar dan perbandingan pool
- [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) — reward blok dan penerbitan
- [Dompet](/using-zcash/wallets) — pilih dompet untuk menerima pembayaran
- [Zebra Full Node](/zcash-tech/zebra-full-node) — jalankan node milikmu sendiri
- [minezec.org](https://minezec.org/) — panduan penambangan yang berfokus pada privasi (di rumah, hosted, sewa, pool tanpa akun)
