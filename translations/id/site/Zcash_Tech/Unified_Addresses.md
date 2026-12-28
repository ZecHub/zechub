[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Validasi Unified Address (ZIP 316)

## Ringkasan

- Unified address (UA) adalah satu string yang memuat satu atau beberapa receiver: transparan, Sapling, atau Orchard.
- Proses dekode terdiri dari empat langkah: Bech32m, F4Jumble terbalik, pemeriksaan padding, dan penguraian receiver.
- String yang berhasil didekode tetap bisa tidak valid. ZIP 316 mencantumkan aturan yang wajib diterapkan oleh setiap konsumen.
- Alamat yang diawali dengan `u1` mengikuti Revision 0 dari ZIP 316, yang berstatus Aktif. Revision 2 menambahkan prefiks `zu` dan `tu`, dan masih berstatus Draf per Desember 2026.
- Tidak ada jenis receiver Ironwood. Sejak NU6.3, dompet mengirim pembayaran untuk receiver Orchard ke pool Ironwood.

## Penjelasan Inti

Ini adalah panduan pembelajaran. Panduan ini tidak menyertakan decoder atau pustaka pembayaran. Untuk segala hal yang menangani dana sungguhan, ikuti [ZIP 316](https://zips.z.cash/zip-0316) dan gunakan implementasi terpelihara yang ditautkan di bawah.

### Mengapa mendekode Bech32m saja tidak cukup

UA ditulis dalam Bech32m, tetapi byte di dalamnya diacak. Sebelum pengodean, ZIP 316 menerapkan transformasi bolak-balik bernama **F4Jumble** pada seluruh payload. Setiap perubahan pada payload memengaruhi seluruh isinya.

Cara ini melindungi dari dua serangan. Pada serangan pertama, penyerang membuat alamat yang karakter awal dan akhirnya sama dengan alamat Anda. Pada serangan kedua, penyerang mengubah alamat Anda sehingga tetap bisa didekode, tetapi kehilangan receiver terlindunginya. F4Jumble membuat kedua serangan ini jauh lebih sulit dilakukan.

Perlindungan ini hanya berfungsi jika perangkat lunak Anda menjalankan setiap langkah dan pemeriksaan dekode.

### Langkah 1: Dekode Bech32m dan periksa jaringan

- Baca bagian yang dapat dibaca manusia (HRP), yaitu teks sebelum `1` terakhir. Untuk Revision 0, HRP-nya adalah `u` di Mainnet dan `utest` di Testnet. Alamat Mainnet diawali dengan `u1`.
- Verifikasi checksum Bech32m. Tolak string yang checksum-nya hanya valid sebagai Bech32.
- Tolak string yang mencampur huruf besar dan huruf kecil.
- Nonaktifkan batas 90 karakter dari standar Bech32 asli karena UA biasanya lebih panjang.
- Ubah nilai 5-bit menjadi byte 8-bit. Sisa bit harus bernilai nol, dengan jumlah maksimal empat.

### Langkah 2: Balikkan F4Jumble

F4Jumble adalah konstruksi Feistel 4 putaran yang dibangun menggunakan fungsi hash BLAKE2b.

- **Panjang input:** ZIP 316 menerima 38 hingga 4.194.368 byte. Revision 0 awalnya menetapkan panjang minimum 48 byte; kedua panjang minimum diperbolehkan untuk alamat Revision 0.
- **Pemisahan:** bagian kiri berukuran `min(64, floor(length / 2))` byte; bagian kanan adalah sisanya.
- **Fungsi hash:** G dan H menggunakan prefiks personalisasi `UA_F4Jumble_G` dan `UA_F4Jumble_H`, diikuti nomor putaran dan, untuk G, penghitung blok.
- **Urutan:** pengodean menjalankan G(0), H(0), G(1), H(1). Dekode menjalankan H(1), G(1), H(0), G(0).

### Langkah 3: Periksa dan hapus padding

Sebelum mengacak, encoder menambahkan 16 byte di akhir: HRP dalam ASCII huruf kecil, yang dilengkapi dengan byte nol.

- Bandingkan 16 byte terakhir dengan padding yang diharapkan untuk HRP dari langkah 1.
- Jika berbeda, tolak alamat; jika cocok, hapus padding tersebut.

### Langkah 4: Urai item

Byte yang tersisa adalah daftar item `(typecode, length, content)`. Typecode dan panjangnya adalah bilangan bulat compactSize yang menggunakan satu byte untuk nilai kecil. Keduanya harus tidak lebih dari `0x2000000`. Tolak nilai yang lebih besar.

| Typecode | Receiver | Panjang konten |
|---|---|---|
| `0x00` | Transparan (P2PKH) | 20 byte |
| `0x01` | Transparan (P2SH) | 20 byte |
| `0x02` | Sapling | 43 byte |
| `0x03` | Orchard | 43 byte |

Pastikan panjang setiap receiver yang dikenal sesuai dengan tabel. Tolak item yang terpotong dan byte tambahan di bagian akhir.

### Receiver mana yang harus digunakan untuk pembayaran

Pengirim wajib menggunakan jenis receiver dengan preferensi tertinggi yang didukungnya: Orchard, lalu Sapling, lalu transparan. ZIP 316 tidak mengizinkan pengguna mengubah urutan ini, kecuali dalam eksperimen yang mereka ikuti secara sukarela.

Dua peningkatan jaringan memengaruhi langkah selanjutnya:

- **NU6.3 (28 Juli 2026).** Pembayaran ke receiver Orchard eksternal wajib dikirim ke pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Format alamat tidak berubah.
- **NU8 (17 Desember 2026).** Tidak ada nilai baru yang dapat masuk ke pool Sapling, jadi dompet hanya dapat mendanai output Sapling dari note Sapling. Dompet juga sebaiknya berhenti menempatkan receiver Sapling di UA baru ([ZIP 219](https://zips.z.cash/zip-0219)).

### Aturan penolakan untuk alamat `u1`

Tolak seluruh alamat jika salah satu hal berikut benar:

- **Tidak ada receiver terlindungi.** Alamat Revision 0 memerlukan setidaknya satu receiver Sapling atau Orchard. Item yang tidak dikenali tidak dihitung.
- **Typecode duplikat.** Setiap typecode hanya boleh muncul satu kali.
- **Urutan salah.** Item harus diurutkan berdasarkan typecode dari yang terkecil ke terbesar.
- **Dua receiver transparan.** Alamat dapat memuat P2PKH atau P2SH, tetapi tidak keduanya.
- **Konten tidak valid.** Setiap receiver yang dikenali harus valid menurut aturan pengodeannya sendiri.
- **Struktur tidak valid.** Ini mencakup padding yang salah, panjang yang salah, item terpotong, dan byte di bagian akhir.
- **Typecode yang wajib dipahami.** Item dengan typecode dari `0xE0` hingga `0xFC` tidak diizinkan dalam alamat Revision 0, meskipun perangkat lunak Anda mengetahui maknanya.

Abaikan item lain yang tidak Anda kenali. Aturan ini memungkinkan dompet versi lama membaca alamat yang memuat jenis receiver yang lebih baru.

### Item metadata

Typecode dari `0xC0` hingga `0xFC` dicadangkan untuk metadata, yaitu informasi yang bukan receiver. Pengirim tidak boleh memilih item metadata sebagai tujuan pembayaran.

| Typecode | Arti | Tindakan pada alamat |
|---|---|---|
| `0xC0` | Tinggi blok awal, hanya untuk viewing key | Abaikan |
| `0xC1`, `0xC2` | Data derivasi kunci, hanya untuk viewing key penuh | Abaikan |
| `0xC3` hingga `0xDF` | Belum ditetapkan | Abaikan |
| `0xE0` | Tinggi blok kedaluwarsa alamat | Hanya Revision 2: terapkan atau tolak alamat |
| `0xE1` | Waktu kedaluwarsa alamat | Hanya Revision 2: terapkan atau tolak alamat |
| `0xE2` | Pemetaan indeks pascakuantum, hanya untuk viewing key | Tidak diizinkan dalam alamat |
| `0xE3` hingga `0xFC` | Belum ditetapkan | Tolak alamat |

### Perubahan pada Revision 2

Revision 2 dari ZIP 316 berstatus Draf, jadi detailnya dapat berubah. Revision 1 telah ditarik.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Prefiks Mainnet | `u1` | `zu1` | `tu1` |
| Receiver transparan | Opsional | Tidak diizinkan | Diizinkan |
| Receiver terlindungi wajib ada | Ya | Dalam praktiknya, ya | Tidak |
| Metadata kedaluwarsa | Tidak diizinkan | Diizinkan | Diizinkan |

Prefiks baru memungkinkan seseorang mengetahui dari huruf-huruf pertama apakah suatu alamat dapat menerima dana transparan.

NU8 juga memperkenalkan output transparan yang dilindungi oleh tanda tangan pascakuantum (PQ). [ZIP 273](https://zips.z.cash/zip-0273), yang juga berstatus Draf, menetapkan typecode receiver sementara `0x04` dengan konten sepanjang 33 byte. Produsen hanya boleh menempatkannya dalam alamat `tu`, baik sendirian maupun bersama receiver Orchard. Untuk alamat ambang batas (multisig) ZIP 48, receiver PQ harus menjadi satu-satunya receiver.

### Saran untuk developer

- **Gunakan pustaka terpelihara untuk dana sungguhan.** Untuk aplikasi web, pertimbangkan untuk mengompilasi crate Rust `zcash_address` ke WebAssembly alih-alih menulis decoder dalam JavaScript.
- **Bandingkan receiver hasil dekode.** Dua string UA yang berbeda dapat memiliki receiver yang sama, jadi membandingkan string saja dapat membuat kecocokan terlewat.
- **Tampilkan bagian alamat yang cukup panjang.** Jika Anda mempersingkat UA di layar, ZIP 316 mewajibkan setidaknya 20 karakter pertama ditampilkan.
- **Uji dengan vektor resmi.** Perlakukan parser yang Anda tulis sendiri sebagai proyek pembelajaran sampai parser tersebut lulus pengujian vektor resmi.

### Glosarium

| Istilah | Arti |
|---|---|
| Unified address (UA) | Satu string alamat yang memuat satu atau beberapa receiver |
| Receiver | Data yang diperlukan untuk membayar seseorang dengan protokol tertentu |
| Item | Satu entri dalam UA: receiver atau bagian metadata |
| Typecode | Angka yang mengidentifikasi jenis item |
| Consumer | Perangkat lunak yang membaca alamat, seperti dompet pengirim |
| Producer | Perangkat lunak yang membuat alamat |
| HRP | Bagian yang dapat dibaca manusia, prefiks yang menunjukkan jenis alamat dan jaringan |
| Bech32m | Pengodean teks yang digunakan untuk string UA |
| F4Jumble | Langkah pengacakan bolak-balik yang melindungi UA dari perubahan |
| Malleability | Kemampuan untuk mengubah alamat menjadi alamat valid lain tanpa kunci pemiliknya |

## Visual / Analogi

Bayangkan UA sebagai amplop tersegel yang berisi beberapa kartu berlabel. Setiap kartu adalah cara berbeda untuk membayar orang yang sama.

Untuk menggunakannya, buka amplop (Bech32m), susun kembali isinya yang diacak (F4Jumble), periksa segelnya (padding), lalu baca kartunya (receiver). Jika segelnya rusak atau ada kartu yang muncul dua kali, tolak seluruh amplop.

## Kesalahan Umum

- **Berhenti setelah Bech32m.** Checksum yang valid tidak menjelaskan apa pun tentang receiver di dalamnya.
- **Menganggap urutan typecode sebagai urutan pembayaran.** Item disimpan dari typecode terkecil ke terbesar. Preferensi pembayaran adalah daftar terpisah yang dimulai dengan Orchard.
- **Mencari receiver Ironwood.** Receiver Orchard (`0x03`) mencakup kedua pool karena receiver merupakan bagian dari protokol.
- **Menerapkan aturan Revision 2 pada alamat `u1`.** Metadata kedaluwarsa hanya valid dengan prefiks `zu` dan `tu`.

## Sumber

- [ZIP 316: Unified Addresses dan Unified Viewing Keys](https://zips.z.cash/zip-0316)
- Crate [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) dan [vektor pengujian unified address](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- Crate [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) dan [vektor pengujiannya](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: Konsekuensi NU6.3 bagi Dompet](https://zips.z.cash/zip-0326) (Draf)
- [ZIP 219: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Chain Sapling](https://zips.z.cash/zip-0219) (Berstatus Draf, aktif di Mainnet sejak NU8)
- [ZIP 273: Protokol Transparan Pascakuantum](https://zips.z.cash/zip-0273) (Berstatus Draf, aktif di Mainnet sejak NU8)

## Halaman Terkait

- [Unified Addresses](/using-zcash/unified-addresses): panduan pengguna tanpa detail pengodean.
- [Zcash Alamat](/zero-to-zero-knowledge/zcash-addresses): pengenalan jenis alamat untuk pemula.
- [Visualisasi Zcash Alamat](/guides/visualizing-zcash-addresses): contoh UA dengan receiver yang berbeda.
- [Viewing Keys](/zcash-tech/viewing-keys): kunci yang menggunakan pengodean ZIP 316.
- [Orchard](/zcash-tech/orchard): protokol di balik receiver `0x03`.
- [Ironwood](/zcash-tech/ironwood): pool yang kini menerima pembayaran tersebut.
- [NU8](/zcash-tech/nu8): peningkatan yang menutup Sapling untuk nilai baru.
