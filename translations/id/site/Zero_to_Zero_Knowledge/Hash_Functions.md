# Zero to Zero Knowledge: Fungsi Hash

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Seri ini membahas komponen dasar di balik protokol yang menjaga privasi. Bagian 1 membahas fungsi hash, alat dasar dalam kriptografi yang digunakan blockchain untuk menghubungkan blok, membuat komitmen terhadap data, dan menghasilkan kunci. Halaman-halaman berikutnya dalam seri ini mengandalkan sifat-sifat yang dijelaskan di sini.

## Fungsi hash

Fungsi hash menerima masukan dengan panjang berapa pun dan menghasilkan keluaran dengan panjang tetap.

| Istilah | Makna |
|---|---|
| Pesan | Masukan yang akan di-hash |
| Fungsi hash | Algoritme yang memproses masukan |
| Nilai hash (digest) | Keluaran dengan panjang tetap |

Ubah satu karakter pada masukan, maka keluarannya akan berubah sepenuhnya. Anda dapat mencobanya dengan [alat hash online](https://cryptii.com/pipes/hash-function): masukkan teks apa pun dan bandingkan keluaran dari berbagai algoritme.

## Sifat-sifat fungsi hash kriptografis

| Sifat | Makna |
|---|---|
| Deterministik | Masukan yang sama selalu menghasilkan keluaran yang sama |
| Tahan terhadap pre-image (satu arah) | Dengan mengetahui nilai hash, mencari masukan yang menghasilkannya tidaklah mungkin dilakukan secara praktis |
| Tahan terhadap pre-image kedua | Dengan mengetahui satu masukan, mencari masukan lain yang berbeda dengan hash yang sama tidaklah mungkin dilakukan secara praktis |
| Tahan terhadap collision | Mencari dua masukan berbeda dengan hash yang sama tidaklah mungkin dilakukan secara praktis |

Fungsi hash yang nyata dinilai berdasarkan sifat-sifat ini. Jika suatu fungsi dalam praktiknya tidak lagi memenuhi salah satu sifat tersebut, fungsi itu sebaiknya tidak digunakan untuk keamanan.

## Fungsi hash umum

| Fungsi | Catatan |
|---|---|
| SHA-256 (keluarga SHA-2) | Digunakan oleh Bitcoin; diterapkan secara luas |
| SHA-3 (Keccak) | Standar NIST terbaru, dibuat dengan cara yang berbeda dari SHA-2 |
| BLAKE2b | Cepat dan aman. Zcash menggunakannya, misalnya untuk derivasi kunci [ZIP 32](https://zips.z.cash/zip-0032) dan pengenal transaksi [ZIP 244](https://zips.z.cash/zip-0244). Lihat [blake2.net](https://www.blake2.net) |
| MD5 | **Rusak.** Collision praktis telah ditemukan, sehingga MD5 tidak boleh digunakan untuk keamanan. MD5 hanya masih digunakan sebagai checksum cepat yang bukan untuk tujuan keamanan |

## Penggunaan fungsi hash

### Pemeriksaan integritas

Checksum memungkinkan Anda memastikan bahwa suatu berkas tidak diubah atau rusak. Saat mengunduh perangkat lunak dompet, membandingkan hash yang dipublikasikan dengan hash berkas Anda akan menunjukkan apakah keduanya cocok.

### Pohon Merkle

Pohon Merkle (hash) memberi label pada setiap daun dengan hash dari suatu blok data, dan pada setiap cabang dengan hash dari anak-anaknya. Akarnya merupakan komitmen singkat terhadap seluruh data: setiap daun dapat dibuktikan sebagai bagian darinya melalui jalur hash yang pendek. Pohon Merkle memungkinkan peer di jaringan memeriksa bahwa data yang mereka terima tidak diubah.

### Pohon komitmen catatan Zcash

Pool terlindungi menyimpan komitmen catatannya dalam pohon Merkle. Pengirim membuktikan, dengan proof zero-knowledge, bahwa catatannya merupakan salah satu daun pohon tanpa mengungkap daun yang mana. Pohon ini dibangun dari hash yang dirancang agar pemeriksaannya di dalam proof tidak memerlukan banyak komputasi: hash Pedersen di Sapling dan Sinsemilla di Orchard. Privasi berasal dari komitmen dan proof; pohon adalah dasar pemeriksaan proof.

### Hash blok

Dalam rantai bergaya Bitcoin, setiap header blok memuat hash blok sebelumnya, akar Merkle dari transaksi-transaksi blok tersebut, timestamp, target kesulitan, dan nonce. Header di-hash dengan SHA-256 ganda. Perubahan pada blok sebelumnya akan mengubah semua hash setelahnya, sehingga dalam praktiknya rantai tersebut menjadi tidak dapat diubah.

### Proof of work: Equihash

Penambangan Zcash menggunakan Equihash, algoritme proof-of-work yang memory-hard dan dibangun berdasarkan masalah generalized birthday. Lihat [Equihash: Asymmetric Proof-of-Work Based on the Generalized Birthday Problem](https://eprint.iacr.org/2015/946).

## Bacaan lebih lanjut

- [Fungsi hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seri lengkap
