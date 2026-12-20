# Zcash Testnet

## Ringkasan

- **Testnet** adalah Zcash blockchain terpisah dengan aturan yang sama seperti Mainnet, yang digunakan untuk mencoba perangkat lunak dan peningkatan jaringan tanpa mempertaruhkan uang.
- Koinnya adalah **TAZ**. Koin ini tidak bernilai dan tidak dapat ditukar dengan ZEC.
- Peningkatan jaringan diuji di Testnet sebelum diaktifkan di Mainnet.
- Kamu memerlukan dompet atau node Testnet dan faucet untuk mendapatkan TAZ. [Zkool](/using-zcash/wallets) dan Zingo! mencantumkan dukungan Testnet di halaman Wallets.
- Jangan kirim ZEC asli ke alamat Testnet. Kedua jaringan ini terpisah.

## Apa Itu Testnet Zcash?

**Testnet Zcash** adalah blockchain paralel dari jaringan utama Zcash yang sebenarnya (Mainnet), yang meniru protokol, aturan, dan logika transaksi secara persis — tetapi memiliki dua perbedaan utama:

1. **Koin tidak memiliki nilai moneter nyata** — koin ini disebut **TAZ**, bukan ZEC, dan hanya digunakan untuk pengujian.  
2. **Peningkatan jaringan, alat, dan perangkat lunak diuji di sini terlebih dahulu** sebelum diterapkan di blockchain Zcash yang sebenarnya.  

Dengan kata lain, Testnet seperti **lingkungan sandbox atau eksperimen** tempat developer, auditor, dan pembuat dapat mencoba berbagai ide tanpa mempertaruhkan uang sungguhan.


## Mengapa Testnet Ada?

Testnet sangat penting untuk pengembangan blockchain karena **blockchain sungguhan seperti Zcash bersifat immutable** — setelah transaksi dikonfirmasi di jaringan utama, transaksi itu tidak dapat dibatalkan. Testnet menyediakan **replika yang aman** untuk bereksperimen, menguji, dan men-debug fitur sebelum menerapkannya di Mainnet.

### Kegunaan Testnet

#### 1. Pengembangan dan Integrasi Perangkat Lunak

Developer yang membuat dompet, exchange, perangkat lunak penambangan, atau alat privasi dapat mengujinya dengan aman di Testnet. Kemampuannya mencakup:

- Mengirim dan menerima transaksi  
- Menambang blok baru dengan koin TAZ bernilai nol  
- Membuat antarmuka pengguna dan API  
- Menguji fitur privasi transaksi (transparan vs terlindungi)  

**Contoh:**  
Alat seperti [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) menggunakan Testnet untuk membuat transaksi dan menguji fungsionalitas aset terlindungi Zcash.  

**Skenario nyata:**  
Developer dompet dapat menghubungkan perangkat lunaknya ke endpoint RPC Testnet dan menyimulasikan seluruh siklus — membuat alamat, mengirim transaksi terlindungi, dan memvalidasi saldo — sebelum meluncurkannya di Mainnet.

#### 2. Menguji Peningkatan Jaringan

Zcash meningkatkan protokol intinya secara berkala (misalnya NU6.3, Ironwood, dan NU7). Testnet mengaktifkan peningkatan baru **sebelum Mainnet**, sehingga developer dan komunitas dapat menemukan dan memperbaiki bug.

**Contoh:**  
Aturan konsensus atau jenis transaksi baru pertama kali diterapkan di Testnet. Setelah berhasil diuji, fitur itu diaktifkan di Mainnet pada ketinggian blok yang telah ditentukan.

#### 3. Menguji Implementasi Node

Node Zcash yang dipelihara adalah **Zebra** (node berbasis Rust yang dipelihara oleh Zcash Foundation) dan dompet yang dipelihara adalah [Zallet](https://github.com/zcash/zallet). `zcashd`, implementasi node yang asli, mencapai penghentian dukungan otomatisnya pada 18 Juli 2026 dan tidak lagi dipelihara — lihat panduan migrasi [zcashd ke Zebra dan Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet memungkinkan pengujian node dalam kondisi nyata tanpa risiko finansial.

Developer node dapat:

- Memvalidasi propagasi blok  
- Menguji antarmuka RPC  
- Mengamati perilaku node saat beban tinggi  
- Menguji interaksi perangkat lunak penambangan  

#### 4. Pembelajaran dan Edukasi

Pemula dapat mempelajari fitur Zcash seperti penambangan, membuat transaksi terlindungi, dan menggunakan Unified Addresses.  
Tutorial komunitas dan dokumentasi menyediakan akses ke **faucet, explorer, dan panduan Testnet**.


## Use Case Testnet di Dunia Nyata

### 1. Pengujian Developer (Dompet / Aplikasi)

- Hubungkan ke Testnet Zcash  
- Minta TAZ dari faucet  
- Kirim transaksi terlindungi  
- Verifikasi privasi dan kestabilan UI  

Tidak ada ZEC sungguhan yang hilang meskipun terjadi kesalahan.

### 2. Pengujian Integrasi Exchange

- Jalankan node Testnet  
- Gunakan endpoint JSON-RPC Zebrad untuk memproses transaksi  
- Uji logika deposit/penarikan otomatis  

Ini memastikan kode produksi aman dan mencegah kerugian finansial.

### 3. Uji Coba Penyiapan Penambangan

- Gunakan templat penambangan  
- Uji validasi blok  
- Amati imbalan penambangan (hanya TAZ)  
- Sesuaikan kinerja penambangan  

Ini mencegah waktu henti atau hilangnya pendapatan saat beralih ke Mainnet.

### 4. Riset Akademis / Protokol

Peneliti dapat menguji inovasi seperti **verifikasi stateless**, **optimasi proof zero-knowledge**, atau eksperimen protokol lainnya menggunakan Testnet.  
Pengguna tingkat lanjut juga dapat menjalankan **Testnet khusus atau lingkungan regtest** untuk eksperimen tertentu.


## Perbedaan Utama antara Mainnet dan Testnet

| Fitur               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Nilai koin        | ZEC sungguhan         | TAZ (tidak bernilai moneter)  |
| Risiko                  | Risiko finansial   | Aman untuk pengujian         |
| Peningkatan protokol     | Produksi       | Aktivasi lebih awal         |
| Imbalan penambangan        | Penerbitan sungguhan    | Hanya imbalan pengujian         |
| Kegunaan jaringan       | Transaksi aktif| Pengujian dan pengembangan  |

## Kesalahpahaman Umum

- **Koin Testnet bernilai** -> Salah, TAZ tidak bernilai.  
- **Kehilangan koin Testnet berdampak** -> Salah, tidak ada nilai sungguhan yang hilang.  
- **Testnet dan Mainnet identik** -> Salah. Testnet dapat diatur ulang dan tidak diamankan secara ekonomi seperti Mainnet.

---

## Apa Itu TAZ?

**TAZ** adalah versi Testnet dari koin Zcash:  

- Bukan uang sungguhan; tidak dapat ditukar dengan ZEC atau mata uang fiat  
- Digunakan untuk pengujian, pengembangan, dan pembelajaran  
- Mengikuti semua aturan Zcash: dapat dikirim, ditambang, dan digunakan di alamat terlindungi  

**Contoh:**  
Developer dapat mengirim 100 TAZ dari satu alamat Testnet ke alamat lainnya untuk menguji fitur dompet tanpa mempertaruhkan ZEC sungguhan.  

Anggap TAZ sebagai **"uang mainan" untuk Testnet Zcash**.


## Apa Itu Faucet?

**Faucet** adalah layanan yang memberikan koin TAZ gratis untuk pengujian:

- Biasanya berupa situs web atau API  
- Pengguna memberikan alamat Testnet; faucet mengirim sejumlah kecil TAZ  
- Tidak perlu menambang TAZ secara manual  

**Contoh:**  
1. Kunjungi faucet Testnet (misalnya [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Masukkan alamat Testnet kamu  
3. Minta TAZ  
4. Terima TAZ setelah transaksi dikonfirmasi, lalu mulai pengujian  

Faucet bisa muncul dan menghilang. Halaman [Faucets](/using-zcash/faucets) mencantumkan faucet yang diketahui wiki.

**Mengapa ini penting:**  
- Pengujian aman tanpa mempertaruhkan ZEC  
- Memudahkan pemula dan developer untuk mengaksesnya  
- Pembuatan prototipe cepat untuk dompet, exchange, dan aplikasi



## Dompet Zkool dan Zingo!

### Zkool

- Dompet multi-akun untuk pengguna Zcash tingkat lanjut  
- Mendukung frasa pemulihan, viewing key, serta alamat transparan dan terlindungi  
- Dapat terhubung ke Mainnet, Testnet, atau Regtest melalui full node atau server lightwallet

### Zingo!

- Dompet seluler yang berfokus pada privasi dan kesederhanaan  
- Mendukung alamat terlindungi dan terpadu  
- Mencantumkan dukungan Testnet di halaman [Wallets](/using-zcash/wallets)

## Mengaktifkan Testnet di Dompet

### Dompet Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Tips:**  
- Dompet mungkin dimulai ulang saat berpindah jaringan  
- Akun ZEC Mainnet tidak terpengaruh  
- Gunakan server lightwallet Testnet jika diminta

### Dompet Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Setelah diaktifkan, dompet dapat mengirim dan menerima TAZ, menguji transaksi terlindungi, dan bereksperimen dengan aman.


## Setelah Mengaktifkan Testnet

- Transaksi berperilaku seperti di Mainnet, tetapi dengan **TAZ bernilai nol**  
- Transaksi terlindungi, banyak alamat, dan fitur privasi dapat diuji  
- Developer dapat men-debug dan menguji fitur tanpa mempertaruhkan ZEC sungguhan


## Ringkasan Singkat

- **Testnet Zcash** adalah lingkungan sandbox yang aman untuk membuat, menguji, dan bereksperimen  
- Use case: pengujian developer, pengujian node, integrasi exchange, riset, dan edukasi  
- **Koin TAZ** digunakan sebagai pengganti ZEC dan tidak memiliki nilai sungguhan  
- Testnet sangat penting sebelum fitur diterapkan secara langsung di Mainnet

## Halaman terkait

- [Faucets](/using-zcash/faucets): tempat mendapatkan TAZ
- [Wallets](/using-zcash/wallets): dompet yang mendukung Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): node yang dijalankan untuk Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): hal yang diuji sebelum Mainnet
