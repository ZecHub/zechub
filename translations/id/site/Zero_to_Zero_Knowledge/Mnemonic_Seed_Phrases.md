# Zero to Zero Knowledge: Frasa Pemulihan Mnemonik

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Frasa pemulihan mnemonik, yang juga disebut frasa pemulihan, adalah daftar kata yang mengodekan rahasia yang digunakan dompet untuk memperoleh semua kuncinya. Siapa pun yang memegang frasa tersebut mengendalikan dana, sehingga frasa ini menjadi landasan penyimpanan mandiri. Halaman ini menjelaskan cara frasa dibuat, cara frasa tersebut menjadi kunci dan alamat, serta cara menjaganya dengan aman.

## Apa itu frasa pemulihan

Sebagian besar dompet mengikuti standar **BIP-39**. Frasa dimulai dari data acak yang disebut entropi. Semakin besar entropi, semakin kuat frasanya:

| Entropi | Checksum | Kata |
|---|---|---|
| 128 bit | 4 bit | 12 |
| 256 bit | 8 bit | 24 |

BIP-39 juga menetapkan panjang di antaranya. Banyak dompet Zcash menggunakan 24 kata; periksa dompet Anda untuk mengetahui panjang yang digunakan.

## Cara frasa 12 kata dibuat

1. **Buat entropi.** Dompet menghasilkan 128 bit dari sumber acak yang aman.
2. **Tambahkan checksum.** Dompet meng-hash entropi menggunakan SHA-256, lalu menambahkan 4 bit pertama dari hash tersebut. Checksum memungkinkan dompet mendeteksi sebagian besar kesalahan pengetikan saat Anda memulihkan dompet.
3. **Bagi menjadi kelompok 11 bit.** Sebanyak 132 bit (128 + 4) dibagi menjadi dua belas kelompok yang masing-masing terdiri dari 11 bit.
4. **Petakan ke kata.** Setiap kelompok merupakan angka dari 0 hingga 2047, yang memilih satu kata dari daftar kata BIP-39 yang terdiri tepat dari 2.048 kata. Daftar kata tersedia dalam beberapa bahasa.

Hasilnya adalah frasa yang mudah dibaca manusia, yang dapat ditulis dan dimasukkan kembali.

## Dari frasa ke seed hingga alamat

1. **Frasa menjadi seed.** BIP-39 mengembangkan frasa menjadi seed 64 byte (512 bit) dengan PBKDF2 (HMAC-SHA512, 2.048 putaran). Passphrase opsional dapat dicampurkan; passphrase yang berbeda akan menghasilkan dompet yang sepenuhnya berbeda.
2. **Seed menjadi kunci master.** Untuk Zcash, ZIP 32 memperoleh kunci master dan kode rantai dari seed menggunakan BLAKE2b. Kode rantai memungkinkan dompet memperoleh kunci turunan dalam suatu hierarki.
3. **Kunci menjadi alamat.** Dari setiap spending key, dompet memperoleh viewing key yang sesuai dan sebanyak alamat pembayaran yang diperlukan.

Pembuatan kunci bersifat deterministik: frasa yang sama selalu menghasilkan kunci yang sama dalam urutan yang sama. Inilah yang memungkinkan pemulihan dilakukan di dompet kompatibel mana pun.

## Fitur khusus Zcash

ZIP 32 menetapkan derivasi kunci hierarkis untuk pool terlindungi milik Zcash. Karena kunci diturunkan dalam bentuk pohon, wewenang untuk melihat dan membelanjakan dapat didelegasikan secara terpisah untuk sebagian pohon tanpa mengungkap seed master. Dari spending key, dompet memperoleh:

- **full viewing key**, yang dapat melihat transaksi masuk dan keluar,
- **incoming viewing key**, yang hanya dapat melihat transaksi masuk,
- sekumpulan **alamat pembayaran** untuk pool Sapling dan Orchard.

Dompet juga memperoleh alamat *internal* untuk operasinya sendiri, seperti menerima uang kembalian atau melindungi dana transparan secara otomatis, yang terpisah dari alamat yang Anda berikan kepada pengirim.

## Ulang tahun dompet

Dompet Zcash harus memindai blockchain untuk menemukan catatan Anda. **Tinggi blok ulang tahun** adalah blok saat dompet dibuat. Simpan informasi ini bersama frasa pemulihan: pemulihan dengan informasi ulang tahun yang benar akan menghindari pemindaian seluruh chain, sedangkan pemulihan dengan informasi ulang tahun yang terlalu baru dapat menyebabkan dana terlewat.

## Cara menjaga frasa pemulihan dengan aman

- **Tulis di atas kertas atau logam** dan simpan secara offline di lebih dari satu tempat yang aman.
- **Jangan pernah membagikannya**, mengetikkannya ke situs web, atau mengirimkannya melalui pesan. Tim dompet atau agen dukungan tidak membutuhkannya.
- **Jangan pernah menyimpannya** dalam foto, aplikasi catatan, atau penyimpanan cloud.
- **Uji cadangannya** dengan memulihkannya ke dompet baru yang berisi sedikit dana sebelum mengandalkannya.
- **Lindungi passphrase** secara terpisah jika Anda menggunakannya; jika passphrase hilang, dana Anda juga akan hilang.

## Bacaan lebih lanjut

- [ZIP 32: Dompet Deterministik Hierarkis Terlindungi](https://zips.z.cash/zip-0032)
- [Zcash Spesifikasi Protokol](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Kode mnemonik untuk menghasilkan kunci deterministik](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Memulihkan dana](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seri lengkap
