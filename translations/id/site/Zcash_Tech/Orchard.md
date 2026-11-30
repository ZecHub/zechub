<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Orchard

> Orchard adalah protokol pembayaran terlindungi yang diperkenalkan NU5 pada blok 1.687.104 (31 Mei 2022 UTC). Pool Orchard adalah pool terlindungi utama Zcash hingga NU6.3 (Ironwood) menjadikannya hanya untuk pengeluaran pada 28 Juli 2026.

Yang akan Anda pelajari: bagaimana transaksi Orchard disusun, apa yang berubah dibandingkan dengan Sapling, dan mengapa "Orchard" kini merujuk pada protokol yang masih digunakan sekaligus pool yang dananya hanya bisa keluar.

Orchard adalah protokol terlindungi ketiga Zcash, setelah [Sprout](../zcash-tech/sprout) dan [Sapling](../zcash-tech/sapling). Protokol ini didefinisikan dalam [ZIP 224](https://zips.z.cash/zip-0224) dan dijelaskan secara lengkap dalam [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf). Protokol ini diaktifkan bersama [NU5](../zcash-tech/nu5), beserta format transaksi versi 5 ([ZIP 225](https://zips.z.cash/zip-0225)) dan alamat terpadu ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 mencantumkan Ying Tong Lai sebagai penulis awalnya, dengan Daira-Emma Hopwood, Jack Grigg, Sean Bowe dan Kris Nuttycombe sebagai pemiliknya. Implementasi referensinya adalah crate [`orchard`](https://github.com/zcash/orchard) Rust, dan proof-nya dibuat dengan [Halo](../zcash-tech/halo) 2.

Mengapa ini penting. ZIP 224 menyebutkan dua alasan Zcash memerlukan protokol terlindungi yang baru. Proof Sprout dan Sapling bergantung pada parameter dari upacara trusted setup, dan siapa pun yang mengetahui rahasia di balik parameter tersebut dapat membuat proof palsu dan memalsukan ZEC. Kedua protokol juga tidak dapat menggunakan cara efisien yang sudah diketahui untuk membuat proof rekursif, yang diinginkan Zcash untuk penskalaan di kemudian hari. Orchard mengatasi keduanya: Halo 2 tidak memerlukan trusted setup, dan kurva Orchard dipilih agar rekursi dapat dilakukan dalam peningkatan di masa mendatang. Selain itu, transaksi Orchard mengungkapkan lebih sedikit informasi tentang bentuknya sendiri dibandingkan transaksi Sapling. Pool Orchard tidak lagi menerima deposit baru, tetapi protokolnya tetap berjalan: pool [Ironwood](../zcash-tech/ironwood) menggunakannya dengan circuit yang telah diperbaiki.

## Ringkasan

- Orchard diaktifkan bersama NU5 pada blok 1.687.104 (31 Mei 2022 UTC). ZIP 224 merinci perubahannya dibandingkan dengan Sapling.
- Transaksi Orchard memuat sekumpulan **aksi**. Setiap aksi menggunakan satu note dan membuat satu note, dan salah satunya dapat berupa dummy bernilai nol. Satu proof Halo 2 mencakup seluruh kumpulan tersebut.
- Protokol ini mengganti proof Groth16 dan kurva BLS12-381/Jubjub milik Sapling dengan Halo 2 dan siklus kurva Pallas/Vesta, sehingga tidak memerlukan trusted setup.
- Tidak ada alamat Orchard mandiri. Receiver Orchard berada di dalam alamat terpadu (`u1…`).
- Sejak NU6.3 (28 Juli 2026), pool Orchard hanya untuk pengeluaran. Protokol Orchard berlanjut di pool Ironwood, dan dompet saat ini yang membayar ke receiver Orchard mengirimkan dana ke Ironwood.

## Analogi visual

Transaksi Sapling seperti kantor pos dengan dua loket, satu untuk paket yang dikirim dan satu untuk paket yang diterima. Tidak seorang pun dapat melihat isi paket, tetapi siapa pun yang mengantre dapat menghitung jumlah orang yang menggunakan setiap loket. Orchard mengganti loket dengan deretan bilik yang seragam. Di setiap bilik, Anda menyerahkan satu paket tersegel dan menerima satu paket, dan beberapa paket memang sengaja dikosongkan. Dari luar, Anda dapat menghitung jumlah bilik, tetapi tidak dapat mengetahui berapa banyak paket yang benar-benar berisi sesuatu.

## Protokol dan pool

Sejak NU6.3, ZIP menggunakan nama ini untuk dua hal berbeda ([ZIP 229](https://zips.z.cash/zip-0229)):

| Istilah | Artinya |
|---|---|
| Orchard protocol | Desain kriptografis: kurva Pallas dan Vesta, hash Sinsemilla, circuit Action, serta cara kerja note, komitmen note, nullifier, kunci, dan enkripsi note |
| Orchard pool | Pool nilai yang dibuat oleh NU5, dengan pohon komitmen note, anchor, dan saldo pool nilai pada chain sendiri. Hanya untuk pengeluaran sejak NU6.3 |
| Ironwood pool | Pool kedua dari protokol Orchard, dibuat oleh NU6.3, dengan pohon dan saldo sendiri |

Halaman ini membahas protokol. Untuk mengetahui keadaan pool dan perpindahan ke Ironwood, lihat [Ironwood](../zcash-tech/ironwood) dan [Shielded Pools](../using-zcash/shielded-pools).

## Cara kerja Orchard

Transaksi Orchard disusun dari **deskripsi aksi**. Setiap aksi memasangkan satu pengeluaran dengan satu output: aksi tersebut menghabiskan satu note dan membuat satu note. Salah satu bagiannya dapat berupa dummy, yaitu note bernilai nol yang hanya mengisi slot. Seluruh aksi dalam sebuah transaksi membentuk bundle Orchard.

Sapling bekerja dengan cara berbeda. Protokol ini memiliki deskripsi Spend dan Output yang terpisah, sehingga siapa pun dapat menghitung jumlah spend dan output dalam transaksi. [Orchard design notes](https://zcash.github.io/orchard/design/actions.html) menjelaskan komprominya. Sprout menggunakan JoinSplits yang menyamarkan sebagian bentuk transaksi, tetapi berukuran besar. Pemisahan pada Sapling membuat pembuatan output jauh lebih murah, tetapi memperlihatkan bentuk transaksi. Karena itu, pembuat transaksi menambahkan padding hingga transaksi memiliki setidaknya satu spend dan dua output. Aksi mengembalikan penyamaran bentuk transaksi sekaligus tetap menyeimbangkan nilai menggunakan komitmen nilai bergaya Sapling. Dompet mengisi bagian yang tidak terpakai dengan dummy dan dapat menambahkan aksi dummy utuh, sehingga jumlah aksi tidak mengungkapkan jumlah spend dan output sebenarnya dalam transaksi.

Bundle Orchard membawa **satu proof Halo 2 yang mencakup setiap aksi dalam bundle**, dan node memeriksanya dengan verifying key Orchard. Di antara hal lainnya, proof menunjukkan bahwa setiap note nyata yang dibelanjakan terdapat dalam pohon komitmen note. Jalur Merkle yang membuktikan hal ini merupakan input privat untuk proof dan tidak pernah dipublikasikan. Setiap aksi dalam sebuah bundle menggunakan **anchor** yang sama, yaitu akar pohon komitmen note Orchard dari blok sebelumnya.

Setiap aksi menempatkan field berikut pada chain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Field | Ukuran | Fungsinya |
|---|---|---|
| Value commitment (`cv`) | 32 byte | Mengomitmenkan selisih nilai note yang dibelanjakan dengan nilai note baru, sehingga nilai bundle dapat diseimbangkan tanpa menampilkan jumlahnya |
| Nullifier (`nf`) | 32 byte | Menandai note yang dibelanjakan sebagai telah digunakan, tanpa menunjukkan note yang mana |
| Randomized verification key (`rk`) | 32 byte | Kunci yang digunakan untuk memeriksa tanda tangan otorisasi pengeluaran aksi |
| Note commitment (`cmx`) | 32 byte | Komitmen atas note baru, yang ditambahkan ke pohon komitmen note |
| Ephemeral key | 32 byte | Kunci publik Pallas sekali pakai yang digunakan untuk mengenkripsi note baru |
| Note ciphertext (`encCiphertext`) | 580 byte | Note baru dan field memo-nya, dienkripsi untuk penerima |
| Outgoing ciphertext (`outCiphertext`) | 80 byte | Memungkinkan pengirim mendekripsi kembali apa yang mereka kirim menggunakan [outgoing viewing key](../zcash-tech/outgoing-view-keys) |

Di luar aksi, bundle memiliki byte flags yang mengaktifkan atau menonaktifkan spend dan output untuk seluruh bundle, nilai bersih yang masuk ke atau keluar dari pool (`valueBalanceOrchard`), anchor, proof, satu tanda tangan otorisasi pengeluaran 64 byte untuk setiap aksi, dan satu tanda tangan pengikat yang mengikat komitmen nilai ke `valueBalanceOrchard`. Setiap aksi berukuran 820 byte, dan proof berukuran 2.720 byte ditambah 2.272 byte per aksi. ZIP 225 dan bagian Action Descriptions dalam spesifikasi protokol menjelaskan tata letak lengkapnya.

## Perubahan dari Sapling

ZIP 224 menjelaskan bahwa Orchard mengikuti desain Sapling dengan saksama, dengan perbedaan berikut:

| | Sapling | Orchard |
|---|---|---|
| Sistem pembuktian | Groth16, dengan parameter dari upacara multipihak | Halo 2 dengan aritmetisasi PLONKish, tanpa trusted setup |
| Kurva | BLS12-381, dengan Jubjub tertanam di dalamnya | Pallas dan Vesta, yang membentuk sebuah siklus |
| Bagian transaksi | Deskripsi Spend dan Output terpisah | Aksi, masing-masing terdiri atas satu spend dan satu output |
| Proof | Satu untuk setiap spend dan satu untuk setiap output | Satu untuk setiap bundle |
| Hash untuk komitmen note dan pohon | Hash Pedersen Bowe–Hopwood | Sinsemilla |
| Fungsi nullifier | BLAKE2s | Poseidon, ditambah sebuah titik kurva |
| Tanda tangan | RedJubjub | RedPallas |
| Diversifier | Hanya diversifier tertentu yang menghasilkan alamat valid | Setiap diversifier menghasilkan alamat valid |
| Format alamat | Alamat `zs…` Sapling | Tidak ada string alamat mandiri; receiver Orchard berada di dalam alamat terpadu (`u1…`) |
| Derivasi kunci ZIP 32 | Hardened dan non-hardened | Hanya hardened |

Beberapa hal ini perlu dijelaskan:

- **Pallas dan Vesta.** Jumlah titik pada setiap kurva sama dengan ukuran field dasar kurva lainnya, sehingga keduanya membentuk sebuah siklus. Pallas adalah "kurva aplikasi" yang digunakan oleh kunci, note, dan tanda tangan Orchard. Vesta adalah "kurva circuit" yang digunakan untuk menghitung proof Halo 2. ZIP 224 hanya menggunakan separuh siklus tersebut. Siklus penuh, seperti dukungan Halo 2 untuk proof rekursif, ditunda untuk peningkatan di masa mendatang, dan proof Orchard tidak rekursif.
- **Sinsemilla.** Hash yang dirancang agar murah digunakan di dalam circuit Halo 2. Orchard menggunakannya untuk komitmen note, incoming viewing key, dan pohon komitmen note.
- **Hash grup yang selalu berhasil.** Sapling memperoleh titik alamat dengan hash yang bisa gagal, sehingga hanya diversifier tertentu yang berfungsi. Orchard melakukan hash ke kurva dengan metode "simplified SWU", yang selalu berhasil, sehingga setiap diversifier menghasilkan alamat valid.

## Kunci dan alamat

Pohon kunci Orchard sangat mirip dengan milik Sapling, dengan penyederhanaan yang tercantum dalam ZIP 224 dan [Orchard design notes on keys](https://zcash.github.io/orchard/design/keys.html):

- Spending key menghasilkan **kunci otorisasi pengeluaran** (untuk menandatangani), **kunci derivasi nullifier** (`nk`), dan randomizer bernama `rivk`. **Full viewing key** terdiri atas kunci validasi pengeluaran `ak`, `nk`, dan `rivk`.
- **Incoming viewing key** adalah komitmen Sinsemilla terhadap `ak` dan `nk`, sedangkan **outgoing viewing key** diturunkan dari full viewing key, bukan disimpan di sampingnya.
- Rahasia nullifier tambahan milik Sapling, `nsk`, dihapus. Rahasia ini berfungsi sebagai perlindungan tambahan seandainya skema tanda tangan diretas, tetapi para perancang mencatat bahwa proof Sapling harus dibuat pada perangkat yang membuat transaksi, bukan pada perangkat kecil seperti hardware wallet. Karena itu, dalam praktiknya `nsk` disimpan dengan keamanan yang kurang lebih setara dengan full viewing key.
- Setiap diversifier menghasilkan alamat valid, sehingga satu akun dapat membagikan sebanyak mungkin [alamat hasil diversifikasi](../zcash-tech/detecting-shielded-payments) yang tidak dapat ditautkan.

ZIP 224 tidak mendefinisikan encoding Bech32 untuk alamat Orchard tunggal, incoming viewing key, atau full viewing key. Semuanya hanya muncul di dalam encoding terpadu ZIP 316, tempat receiver Orchard memiliki typecode `0x03`. Spending key Orchard menjadi pengecualian dan memiliki encoding Bech32m sendiri. Untuk melihat bagaimana bagian-bagian alamat terpadu saling terhubung, lihat [Visualizing Zcash Addresses](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) menurunkan kunci Orchard dari seed hanya melalui langkah hardened, mengikuti jalur `m_Orchard / 32' / coin_type' / account'`. Jenis koinnya adalah jenis yang terdaftar di SLIP 44, yaitu 133 untuk Zcash; setiap testnet menggunakan 1. ZIP 32 juga mendefinisikan kunci internal untuk setiap akun, sehingga uang kembalian dikirim ke alamat yang tidak pernah dibagikan oleh dompet.

## Note, nullifier, dan pohon komitmen

Note Orchard mencatat alamat penerima, nilai, nilai bernama rho, sejumlah randomness, dan randomness untuk komitmennya. Seperti note Sapling setelah [ZIP 212](https://zips.z.cash/zip-0212), randomness tersebut diturunkan dari seed acak.

Rho ditetapkan sebagai nullifier dari note yang dibelanjakan dalam aksi yang sama. Nullifier tidak pernah berulang, sehingga setiap note baru mendapat rho yang unik. Ini dapat dilakukan karena setiap output berbagi aksi dengan sebuah spend, meskipun spend tersebut berupa dummy. [Orchard design notes on nullifiers](https://zcash.github.io/orchard/design/nullifiers.html) mencantumkan ketahanan terhadap serangan yang membuat note yang tidak dapat dibelanjakan diterima sebagai salah satu sasaran desain.

Nullifier dihitung dari `nk`, rho, randomness note, dan komitmennya, menggunakan hash Poseidon dan sebuah titik kurva tetap. Tanpa `nk`, tidak ada yang dapat menghubungkan nullifier dengan note yang dibelanjakannya. Karena `nk` merupakan bagian dari full viewing key, tetapi bukan incoming viewing key, incoming viewing key dapat melihat pembayaran masuk, tetapi tidak dapat mengetahui kapan pembayaran itu dibelanjakan.

Orchard mempertahankan bentuk pohon Sapling: satu pohon komitmen note global dengan kedalaman tetap 32, dengan komitmen ditambahkan mengikuti urutan blok. Anchor yang valid adalah akar pohon pada batas blok. Perbedaannya adalah pohon ini menggunakan hash Sinsemilla ([Orchard design notes on the commitment tree](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Turnstile di tepi pool

Nilai masuk ke atau keluar dari pool Orchard hanya melalui kolom `valueBalanceOrchard`. Bersama aturan konsensus bahwa saldo pool mana pun tidak boleh bernilai negatif ([ZIP 209](https://zips.z.cash/zip-0209)), hal ini membentuk turnstile. ZIP 224 menjelaskan dampaknya: bug pemalsuan di Orchard tetap berada di dalam pool Orchard, dan bug pemalsuan di pool yang lebih lama tidak dapat menggelembungkan Orchard. Konsekuensinya, pengiriman nilai dari Orchard ke alamat apa pun yang bukan Orchard menampilkan jumlahnya di chain, dan ZIP 224 meminta dompet menjelaskan hal itu kepada penggunanya. Lihat [The turnstile](../zcash-tech/the-turnstile) untuk mengetahui cara saldo pool diperiksa.

## Orchard saat ini

Circuit Orchard diperbaiki oleh [NU6.2](../zcash-tech/nu6-2) pada Juni 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Pada NU6.3, blok 3.428.143 pada 28 Juli 2026, pool Orchard hanya dapat digunakan untuk membelanjakan dana ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Tidak ada transaksi yang dapat menambah saldo pool Orchard.
- Setiap tindakan dalam pool Orchard harus mengirim outputnya kepada penerima yang sama dengan penerima note yang dibelanjakan. Anda dapat memindahkan atau menyeimbangkan kembali dana Anda sendiri, tetapi Anda tidak dapat membayar orang lain di dalam pool tersebut.
- Transaksi Coinbase tidak dapat memuat tindakan dalam pool Orchard.

Pool [Ironwood](../zcash-tech/ironwood) menggunakan protokol Orchard dengan circuit yang telah diperbaiki, transaksi versi 6, dan note yang dapat dipulihkan dengan komputer kuantum ([ZIP 2005](https://zips.z.cash/zip-2005)). Unified address tetap berfungsi: penerima terkait dengan protokol Orchard, bukan dengan suatu pool, dan incoming viewing key yang sama menemukan note di kedua pool. Dompet yang mendukung NU6.3 mengirim pembayaran apa pun untuk penerima Orchard ke pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Tidak ada bukti publik bahwa bug circuit digunakan untuk membuat ZEC, tetapi hal itu tidak dapat dibuktikan dari dalam pool Orchard. Karena itulah, nilai Orchard kini keluar melalui [the turnstile](../zcash-tech/the-turnstile), tempat jumlah totalnya dihitung.

## Hal yang tidak dilakukan Orchard

- **Rekursi.** Halo 2 dan siklus Pallas/Vesta mendukung proof rekursif, tetapi Orchard tidak menggunakannya. ZIP 224 sengaja menunda rekursi alih-alih menerapkan seluruh rancangan penskalaan dalam satu peningkatan.
- **Aset lain.** [Zcash Shielded Assets](../zcash-tech/zcash-shielded-assets) ditetapkan sebagai OrchardZSA, ekstensi protokol Orchard ([ZIP 226](https://zips.z.cash/zip-0226) dan ZIP 227) yang notenya juga menyimpan basis aset. Kedua ZIP tersebut masih berupa draf, dan note Orchard biasa hanya membawa ZEC.
- **Menyembunyikan perpindahan antar-pool.** Memindahkan nilai dari Orchard ke Ironwood, Sapling atau alamat transparan akan menampilkan jumlahnya, seperti dijelaskan di atas.

## Kesalahan Umum

- **"Orchard sudah tidak ada."** Pool Orchard hanya dapat digunakan untuk membelanjakan dana, tetapi protokol Orchard tetap berjalan di pool Ironwood.
- **"Setiap tindakan memiliki proof sendiri."** Satu proof Halo 2 mencakup seluruh bundel.
- **"Empat tindakan berarti empat pembayaran."** Bundel diisi dengan pembelanjaan dan output dummy, jadi jumlahnya tidak menunjukkan berapa banyak tindakan yang sebenarnya.
- **"Orchard memiliki format alamat sendiri."** Tidak. Penerima Orchard hanya muncul di dalam unified address.
- **"Tanpa trusted setup berarti tanpa bug."** Halo 2 menghilangkan upacara tersebut, tetapi proof hanya sekuat circuit yang mendasarinya. Kerentanan tahun 2026 terdapat dalam implementasi circuit Orchard.
- **"Membayar ke unified address lama saya akan memasukkan dana ke pool yang sudah ditutup."** Dompet terkini mengirim pembayaran untuk penerima Orchard ke pool Ironwood.

## Glosarium

| Istilah | Makna sederhana |
|---|---|
| Action | Satu pembelanjaan dan satu output yang ditangani sebagai satu unit; salah satu sisinya dapat berupa dummy |
| Bundle | Semua tindakan Orchard dalam transaksi, dengan satu proof dan satu tanda tangan pengikat |
| Dummy note | Note bernilai nol yang mengisi separuh tindakan agar bentuk transaksi yang sebenarnya tetap tersembunyi |
| Nullifier | Tag unik yang dipublikasikan saat sebuah note dibelanjakan, agar note yang sama tidak dapat dibelanjakan dua kali |
| Anchor | Akar pohon komitmen note yang dirujuk oleh proof bundel |
| Pallas and Vesta | Sepasang kurva yang mendasari Orchard: Pallas untuk kunci dan note, Vesta untuk proof |
| Sinsemilla | Fungsi hash yang murah dihitung di dalam circuit Halo 2 |
| Spend-only | Pool yang dananya dapat keluar, tetapi tidak dapat dimasuki |

## FAQ

Apakah orang masih dapat membayar ke unified address saya? Ya. Penerima terkait dengan protokol Orchard, sehingga dompet yang mendukung NU6.3 mengirim pembayaran untuk penerima Orchard Anda ke pool Ironwood, dan dompet Anda menemukannya menggunakan incoming viewing key yang sama. Pastikan dompet Anda selalu diperbarui.

Apakah privasi terdampak saat dana keluar dari Orchard? Setiap perpindahan keluar dari Orchard menampilkan jumlahnya di chain, ke mana pun dana tersebut dikirim. Jumlah publik itulah yang dihitung oleh turnstile. Dompet yang mengikuti [ZIP 318](https://zips.z.cash/zip-0318) membagi migrasi menjadi note dengan denominasi tetap dan mengirimkannya secara terpisah dalam transaksi yang berlangsung selama beberapa waktu, sehingga saldo secara keseluruhan lebih sulit dikenali. Pengirim dan penerima tetap tersembunyi. Lihat [The turnstile](../zcash-tech/the-turnstile) dan [Viewing Keys](../zcash-tech/viewing-keys).

Mengapa Orchard tidak memerlukan trusted setup? Groth16, yang digunakan oleh Sapling, memerlukan string referensi terstruktur: sekumpulan parameter yang memuat rahasia tersembunyi, yang harus dimusnahkan dalam sebuah upacara. Halo 2 tidak menggunakannya, sehingga tidak ada rahasia semacam itu.

Apakah Orchard sama dengan Halo 2? Tidak. Orchard adalah protokol terlindungi: note, kunci, alamat, dan aturan untuk membelanjakannya. Halo 2 adalah sistem pembuktian yang digunakan Orchard untuk menunjukkan bahwa suatu transaksi mengikuti aturan tersebut.

Apakah Orchard menggantikan Sapling? Tidak sepenuhnya. Sapling adalah pool terpisah yang masih berfungsi dan tetap menerima dana. ZIP 224 meminta dompet memindahkan dana penggunanya ke Orchard; sejak NU6.3, peran tersebut kini dijalankan oleh Ironwood.

## Uji pemahaman Anda

Sebuah block explorer menampilkan transaksi dengan bundel Orchard yang memiliki empat tindakan. Apakah pengirim membayar empat orang?

<details>
<summary>Jawaban</summary>

Belum tentu. Setiap tindakan memasangkan satu pembelanjaan yang mungkin dummy dengan satu output yang mungkin dummy, dan dompet mengisi bundel dengan note dummy. Empat tindakan dapat berarti satu pembayaran beserta uang kembalian, sementara sisanya hanya padding. Satu proof Halo 2 mencakup keempat tindakan, dan jumlah serta penerimanya tetap terenkripsi.
</details>

### Sumber

- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224)
- [ZIP 225: Format Transaksi Versi 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Unified Address dan Unified Viewing Key](https://zips.z.cash/zip-0316)
- [ZIP 32: Dompet Deterministik Hierarkis Terlindungi](https://zips.z.cash/zip-0032)
- [ZIP 229: Format Transaksi Versi 6](https://zips.z.cash/zip-0229), yang mendefinisikan "protokol Orchard", "pool Orchard", dan "pool Ironwood"
- [ZIP 2006: Membatasi Transfer ke Dalam Pool Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Konsekuensi NU6.3 bagi Dompet](https://zips.z.cash/zip-0326)
- [Zcash Spesifikasi Protokol](https://zips.z.cash/protocol/protocol.pdf)
- [The Orchard Book (catatan desain)](https://zcash.github.io/orchard/)
- [The Halo 2 Book](https://zcash.github.io/halo2/)

### Lihat juga

- [Shielded Pools](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [The turnstile](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Memvisualisasikan Alamat Zcash](../guides/visualizing-zcash-addresses)

---

## Halaman Terkait

- [Sapling](./Sapling.md) — protokol terlindungi yang menjadi model bagi Orchard
- [NU5](./NU5.md) — peningkatan yang mengaktifkan Orchard
- [Halo](./Halo.md) — sistem pembuktian yang mendasari proof Orchard
- [Ironwood](./Ironwood.md) — pool yang kini menjalankan protokol Orchard
- [Detecting Shielded Payments](./Detecting_Shielded_Payments.md) — dekripsi percobaan dan alamat terdiversifikasi dalam praktik
