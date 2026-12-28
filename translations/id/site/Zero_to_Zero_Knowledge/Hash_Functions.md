# Zero to Zero Knowledge: Fungsi Hash

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Seri ini membahas komponen dasar di balik protokol yang menjaga privasi. Bagian 1 membahas fungsi hash, alat dasar kriptografi yang digunakan blockchain untuk menghubungkan blok, membuat komitmen terhadap data, dan menghasilkan kunci. Halaman-halaman berikutnya dalam seri ini mengandalkan sifat-sifat yang dijelaskan di sini.

## Fungsi hash

Fungsi hash menerima masukan dengan panjang berapa pun dan menghasilkan keluaran dengan panjang tetap.

| Istilah | Makna |
|---|---|
| Pesan | Masukan yang akan di-hash |
| Fungsi hash | Algoritma yang memproses masukan |
| Nilai hash (digest) | Keluaran dengan panjang tetap |

Ubah satu karakter pada masukan, maka keluarannya akan berubah sepenuhnya. Anda dapat mencobanya dengan [alat hash online](https://cryptii.com/pipes/hash-function): masukkan teks apa saja dan bandingkan keluaran dari berbagai algoritma.

## Sifat fungsi hash kriptografis

| Sifat | Makna |
|---|---|
| Deterministik | Masukan yang sama selalu menghasilkan keluaran yang sama |
| Tahan terhadap pencarian pra-citra (satu arah) | Dengan mengetahui nilai hash, menemukan masukan yang menghasilkannya mustahil dilakukan secara praktis |
| Tahan terhadap pencarian pra-citra kedua | Dengan mengetahui satu masukan, menemukan masukan berbeda dengan hash yang sama mustahil dilakukan secara praktis |
| Tahan terhadap kolisi | Menemukan dua masukan berbeda dengan hash yang sama mustahil dilakukan secara praktis |

Fungsi hash yang sebenarnya dinilai berdasarkan sifat-sifat ini. Jika dalam praktiknya suatu fungsi kehilangan salah satu sifat tersebut, fungsi itu tidak boleh digunakan untuk keamanan.

## Fungsi hash umum

| Fungsi | Catatan |
|---|---|
| SHA-256 (keluarga SHA-2) | Digunakan oleh Bitcoin; diterapkan secara luas |
| SHA-3 (Keccak) | Standar NIST terbaru, dengan desain berbeda dari SHA-2 |
| BLAKE2b | Cepat dan aman. Zcash menggunakannya, misalnya dalam derivasi kunci [ZIP 32](https://zips.z.cash/zip-0032) dan pengenal transaksi [ZIP 244](https://zips.z.cash/zip-0244). Lihat [blake2.net](https://www.blake2.net) |
| MD5 | **Rusak.** Kolisi praktis dapat ditemukan, sehingga MD5 tidak boleh digunakan untuk keamanan. MD5 hanya digunakan sebagai checksum cepat yang tidak ditujukan untuk keamanan |

## Penggunaan fungsi hash

### Pemeriksaan integritas

Checksum memungkinkan Anda memastikan bahwa suatu file tidak diubah atau rusak. Saat mengunduh perangkat lunak dompet, membandingkan hash yang dipublikasikan dengan hash file Anda menunjukkan apakah keduanya cocok.

### Pohon Merkle

Pohon Merkle (hash) memberi label pada setiap daun dengan hash sebuah blok data, dan pada setiap cabang dengan hash anak-anaknya. Akar pohon menjadi komitmen singkat terhadap seluruh data: keanggotaan daun mana pun dapat dibuktikan dengan jalur hash yang pendek. Pohon Merkle memungkinkan peer di jaringan memeriksa bahwa data yang mereka terima tidak berubah.

### Pohon komitmen note Zcash

Pool terlindungi menyimpan komitmen note-nya dalam pohon Merkle. Pengguna yang membelanjakan note membuktikan, dengan proof zero-knowledge, bahwa note mereka adalah daun di pohon tersebut tanpa mengungkap daun yang mana. Pohon ini dibangun menggunakan hash yang dirancang agar murah diperiksa di dalam proof: hash Pedersen di Sapling dan Sinsemilla di Orchard. Privasi berasal dari komitmen dan proof; pohon digunakan sebagai acuan pemeriksaan proof.

### Hash blok

Dalam chain bergaya Bitcoin, setiap header blok memuat hash blok sebelumnya, akar Merkle transaksi blok tersebut, stempel waktu, target kesulitan, dan nonce. Header di-hash menggunakan SHA-256 ganda. Mengubah blok sebelumnya akan mengubah setiap hash setelahnya, sehingga dalam praktiknya chain menjadi tidak dapat diubah.

### Proof of work: Equihash

Penambangan Zcash menggunakan Equihash, algoritma proof-of-work yang membutuhkan banyak memori dan dibangun berdasarkan masalah ulang tahun tergeneralisasi. Lihat [Equihash](/zcash-tech/equihash) untuk mengetahui cara kerja teka-teki tersebut dan cara Zcash menggunakannya. Lihat [Equihash: Proof-of-Work Asimetris Berdasarkan Masalah Ulang Tahun Tergeneralisasi](https://eprint.iacr.org/2015/946).

## Bacaan lebih lanjut

- [Fungsi hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seri lengkap
