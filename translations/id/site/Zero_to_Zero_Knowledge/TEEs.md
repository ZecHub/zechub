# Zero to Zero Knowledge: Lingkungan Eksekusi Tepercaya (TEE)

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lingkungan Eksekusi Tepercaya (TEE) adalah area terlindungi pada prosesor tempat kode dapat dijalankan pada data yang tidak dapat dibaca oleh bagian mesin lainnya, termasuk pemilik dan sistem operasinya. Beberapa blockchain menggunakan TEE untuk mendapatkan privasi. Zcash tidak menggunakannya: sistem ini mengandalkan zero-knowledge proof. Halaman ini menjelaskan cara kerja TEE, penggunaannya dalam blockchain, dan kompromi yang perlu dipertimbangkan.

## Mengapa blockchain dan TEE dipasangkan

Kedua teknologi ini memiliki keunggulan yang berlawanan:

| | Blockchain | TEE |
|---|---|---|
| Ketersediaan dan persistensi state | Ya | Tidak: enclave tidak menyimpan state sendiri |
| Verifikasi publik atas seluruh state | Ya | Tidak |
| Komputasi privat yang intensif | Terbatas | Ya |

Desain yang menggabungkan keduanya dapat menjalankan komputasi privat di dalam enclave, sementara blockchain menyimpan state dan catatan publik.

## Cara kerja TEE

- **Enclave.** Kode dan data di dalam enclave dienkripsi saat berada di memori dan hanya didekripsi di dalam prosesor.
- **Attestation jarak jauh.** Enclave dapat membuktikan kepada pihak jarak jauh bahwa enclave tersebut merupakan perangkat keras aman yang asli, aplikasi yang diharapkan sedang berjalan, dan enclave belum dirusak. Attestation mengandalkan private key yang disimpan oleh perangkat keras dan tidak dapat dibaca dari luar.
- **Penyegelan data.** Karena enclave tidak memiliki penyimpanan persisten, enclave mengenkripsi data dengan key yang diturunkan dari CPU sebelum menyimpannya di luar. Hanya sistem yang sama yang dapat membuka segelnya.

## Contoh dalam blockchain

**Secret Network** adalah blockchain SDK Cosmos yang validatornya menjalankan enclave SGX Intel. Transaksi diproses di dalam enclave dan data hanya didekripsi di sana, sehingga kontrak dapat memproses input, output, dan state yang terenkripsi. Seed enkripsi konsensus disimpan di dalam TEE setiap validator, dan kontrak menggunakan key enkripsi unik.

**Oasis Network** menawarkan smart contract rahasia melalui ParaTime Sapphire. Data terenkripsi masuk ke TEE bersama kontrak, didekripsi dan diproses di sana, lalu dienkripsi kembali sebelum keluar.

## TEE dan key validator

Validator proof-of-stake harus menjaga kerahasiaan key penandatanganannya, tetap online, dan menghindari penandatanganan pesan yang saling bertentangan, yang dapat berujung pada slashing. TEE dapat menyimpan dan menggunakan key tersebut tanpa menampilkannya dalam bentuk plaintext, dan inilah salah satu alasan TEE digunakan dalam desain proof-of-stake.

## Batasan dan risiko

Privasi yang bergantung pada TEE juga bergantung pada kepercayaan terhadap vendor chip dan perangkat kerasnya. Kepercayaan tersebut telah diuji:

- **Serangan side-channel dan fisik.** Peneliti berulang kali berhasil mengekstrak rahasia dari TEE. Pada Oktober 2025, serangan *TEE.Fail* menunjukkan bahwa dengan perangkat khusus yang ditempatkan di antara prosesor dan memori DDR5, penyerang yang memiliki akses fisik dapat mengekstrak key dari SGX dan TDX Intel, serta AMD SEV-SNP. Key attestation yang diekstrak dapat memungkinkan penyerang menyamar sebagai perangkat keras aman yang asli. Lihat [laporan The Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Posisi vendor.** Intel dan AMD menyatakan bahwa serangan fisik berada di luar cakupan perlindungan produk ini. Peneliti melaporkan tidak menemukan bukti bahwa serangan tersebut telah digunakan di dunia nyata.
- **Maknanya.** TEE paling kuat dalam menghadapi penyerang jarak jauh. Operator node yang memiliki akses fisik ke mesin merupakan model ancaman yang berbeda.

## Perbandingan dengan Zcash

| | Privasi berbasis TEE | Zcash pool terlindungi |
|---|---|---|
| Sumber privasi | Isolasi perangkat keras | Zero-knowledge proof |
| Hal yang harus Anda percayai | Vendor chip, attestation, dan keamanan fisik node | Kriptografi dan implementasi protokol |
| Data yang terlihat oleh validator | Didekripsi di dalam enclave | Tidak tersedia: validator hanya memeriksa proof |
| Jika perangkat keras diretas | Data dapat terekspos | Tidak berlaku |

Di Zcash, transaksi terlindungi disiarkan dan diperiksa secara publik, dan proof tidak mengungkapkan apa pun selain validitasnya. Zcash Aset Terlindungi mengikuti model yang sama.

## Zcash dan proof-of-stake

Zcash penelitian tentang proof-of-stake telah menghasilkan [Crosslink](/zcash-tech/crosslink-protocol), sebuah protokol hibrida yang diusulkan untuk menambahkan lapisan finalitas proof-of-stake ke blockchain proof-of-work milik Zcash. Lihat halaman tersebut untuk mengetahui desain dan statusnya.

## Bacaan lebih lanjut

- [Crosslink Protokol](/zcash-tech/crosslink-protocol)
- [The Hacker News: Serangan side-channel TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seluruh seri
