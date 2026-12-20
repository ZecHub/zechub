# Alamat Terpadu

> Satu alamat yang menyediakan beberapa cara untuk membayar Anda. Dompet Anda dan dompet pengirim memilih cara terbaik secara otomatis.

## TL;DR

- Alamat Terpadu (UA) menggabungkan beberapa receiver, seperti receiver terlindungi dan transparan, menjadi satu string.
- Dompet pengirim memilih receiver paling privat yang didukungnya. Urutannya adalah Orchard, lalu Sapling, kemudian transparan.
- UA harus memuat setidaknya satu receiver terlindungi (ZIP 316, revisi 0).
- UA mainnet diawali dengan `u1`. Revisi draf ZIP akan mengubahnya, jadi periksa ZIP jika Anda mengandalkan prefiks.

## Mengapa UA dibuat

Sebelum UA, orang harus memilih antara alamat transparan, Sapling, dan Orchard, dan pengirim perlu mengetahui pool yang digunakan penerima. UA menghilangkan pilihan itu: Anda cukup membagikan satu alamat, dan jenis receiver baru dapat ditambahkan nanti tanpa perlu memberikan format alamat baru.

## Status ZIP 316

| Revisi | Status | Prefiks alamat mainnet |
|---|---|---|
| Revisi 0 | Aktif | `u1` (HRP `u`) |
| Revisi 1 | Ditarik | Tidak digunakan |
| Revisi 2 | Draf | `zu` untuk alamat yang hanya memiliki receiver terlindungi, `tu` untuk alamat dengan receiver transparan |

Revisi 2 belum diadopsi. Dalam draf tersebut, alamat `zu` tidak boleh memuat receiver transparan, sehingga orang dapat mengetahui dari tampilannya apakah suatu alamat berpotensi membocorkan informasi di on-chain. Draf tersebut juga mengubah prefiks viewing key menjadi `uvf` dan `uvi`. Hingga revisi ini diadopsi, semua penjelasan di bawah ini mengacu pada revisi 0.

## Bagaimana dengan Ironwood?

ZIP 316 tidak menetapkan receiver Ironwood yang terpisah. Menurut panduan [ZODL tentang Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), dana terlindungi Anda yang sudah ada tetap berada di Orchard sampai Anda memindahkannya, tanpa perubahan pada alamat Anda. Lihat [Ironwood](/zcash-tech/ironwood).

## Untuk developer: struktur UA
*Ini adalah panduan pembelajaran, bukan decoder siap pakai atau library pembayaran yang dapat langsung disalin-tempel. Panduan ini menjelaskan struktur Alamat Terpadu agar Anda memahami cara kerja library yang dipelihara. Untuk apa pun yang menangani dana sungguhan, ikuti spesifikasi [ZIP-316](https://zips.z.cash/zip-0316) dan implementasi resmi yang ditautkan di bawah.*

### Gambaran umum

Alamat Terpadu (UA) adalah satu string alamat yang memuat satu atau beberapa receiver: **Transparan**, **Sapling**, atau **Orchard**. Dompet pembayar memilih receiver terbaik yang didukungnya.

Bayangkan UA sebagai amplop tersegel yang berisi beberapa kartu berlabel. Setiap kartu mewakili cara berbeda untuk mengirim pembayaran kepada Anda. Untuk memeriksa alamat, aplikasi harus:

1. **Membuka amplop:** Dekode string teks.
2. **Mengembalikan urutan isinya:** Membatalkan pengacakan yang melindungi payload (**F4Jumble**).
3. **Membaca setiap kartu:** Mengekstrak receiver satu per satu.
4. **Menerapkan aturan protokol:** Mengabaikan atau menolak entri berdasarkan rentang typecode-nya.

---

### Mengapa "cukup dekode Bech32m" tidak memadai

UA menggunakan encoding teks Bech32m, tetapi mendekode Bech32m saja tidak akan mengungkap receiver yang dapat digunakan.

ZIP-316 sengaja mengacak payload menggunakan **F4Jumble** sebelum melakukan encoding. ZIP menyebutkan dua tujuan F4Jumble: ketahanan terhadap pencarian second-preimage dan nonmalleability. Dalam praktiknya, hal ini membuat perubahan pada sebagian alamat tanpa membuat prefiks dan sufiksnya tampak tidak valid menjadi tidak praktis.

> **Aturan utama:** Perlindungan malleability hanya berfungsi jika aplikasi Anda menjalankan seluruh proses decoding dan validasi. Decoding parsial menghilangkan perlindungan, tetapi tetap menyisakan semua risikonya.

---

### Proses decoding, langkah demi langkah

### Langkah 1: Dekode Bech32m dan periksa jaringan
- **Bagian yang dapat dibaca manusia (HRP):** `u` menunjukkan mainnet; `utest` menunjukkan testnet. *(UA mainnet diawali dengan `u1`, dengan `1` sebagai pemisah Bech32. Ini adalah revisi 0 dari ZIP; revisi draf 2 menggunakan prefiks yang berbeda.)*
- **Batas panjang:** Bech32m standar menerapkan batas 90 karakter. UA biasanya melebihi batas ini, jadi pemeriksaan panjang standar harus dinonaktifkan di decoder.
- Ubah kembali kata Bech32m 5-bit menjadi byte standar 8-bit.

### Langkah 2: Balikkan F4Jumble
F4Jumble adalah jaringan Feistel 4 putaran yang dibangun di atas BLAKE2b:
- **Panjang bagian kiri:** `min(64, floor(length / 2))` byte. Batas 64 byte sesuai dengan ukuran output maksimum BLAKE2b. Bagian kanan memuat sisa payload.
- **Fungsi hash:** Bergantian menggunakan G dan H dengan label personalisasi tetap (`UA_F4Jumble_G` dan `UA_F4Jumble_H`).
- **Urutan putaran:** Encoding maju menjalankan G(0) → H(0) → G(1) → H(1). Pembalikan (pengacakan balik) menjalankan H(1) → G(1) → H(0) → G(0).
- **Pemeriksaan rentang:** Tolak input yang berada di luar batas ukuran payload ZIP-316.

### Langkah 3: Hapus padding dan verifikasi HRP
Sebelum pengacakan, encoder menambahkan 16 byte yang memuat HRP, dengan padding nol.
- Hapus 16 byte terakhir setelah pengacakan dibalik.
- Pastikan HRP yang disematkan cocok dengan jaringan yang diharapkan (`u` atau `utest`). Ini mencegah alamat testnet diterima secara tidak sengaja di mainnet.

### Langkah 4: Ekstrak receiver
Payload yang tersisa terdiri atas entri `(typecode, length, content)`, dengan typecode dan panjang yang disimpan sebagai integer compact-size (satu byte untuk nilai kecil). Typecode receiver yang dikenal:

| Typecode | Jenis receiver       | Panjang konten |
| :------- | :------------------ | :------------- |
| `0x00`   | Transparan (P2PKH) | 20 byte       |
| `0x01`   | Transparan (P2SH)  | 20 byte       |
| `0x02`   | Sapling             | 43 byte       |
| `0x03`   | Orchard             | 43 byte       |

Selain itu, ZIP-316 mencadangkan dua rentang tambahan untuk kompatibilitas ke depan:

- **`0xC0`–`0xDF` (metadata yang tidak wajib dipahami):** konsumen harus mengabaikan item metadata dalam rentang ini jika tidak mengenalinya.
- **`0xE0` dan `0xE1` (metadata kedaluwarsa yang ditetapkan dan wajib dipahami):** registry ZIP-316 saat ini menetapkan nilai-nilai ini untuk tinggi dan waktu kedaluwarsa alamat. Konsumen harus memahami item ini atau menolak alamat.
- **`0xE2`–`0xFC` (metadata wajib dipahami yang belum ditetapkan):** konsumen harus menolak alamat jika menemukan item dalam rentang ini yang tidak dikenali.

Untuk jenis receiver yang dikenal, pastikan panjang yang dienkode sesuai dengan panjang konten yang ditentukan untuk jenis tersebut. Untuk item metadata, gunakan panjang compact-size yang dienkode untuk menentukan panjang kontennya. Tolak entri yang terpotong atau byte tambahan apa pun di bagian akhir.

**Urutan receiver yang disarankan.** Setelah alamat berhasil diurai, dompet atau alat pembayaran sebaiknya memilih receiver terbaik dengan urutan berikut: Orchard, lalu Sapling, kemudian transparan.

---

### Aturan penolakan ZIP-316 wajib

**Keberhasilan decoding tidak berarti alamat tersebut valid.** Dompet Zcash resmi menolak alamat yang melanggar aturan berikut. Alat web juga harus menolaknya untuk mencegah kegagalan pembayaran:

- **Tidak memiliki receiver terlindungi:** Alamat **harus** memuat setidaknya satu receiver Sapling atau Orchard. UA yang hanya memiliki receiver transparan tidak valid menurut ZIP-316.
- **Typecode duplikat:** Setiap jenis receiver hanya boleh muncul satu kali.
- **Typecode tidak terurut:** Receiver harus muncul dalam urutan typecode yang naik secara ketat.
- **Receiver transparan yang bertentangan:** UA boleh memuat P2PKH atau P2SH, tetapi **tidak boleh keduanya**.
- **Entri atau padding yang tidak valid:** Prefiks jaringan yang tidak cocok, payload terpotong, atau panjang yang tidak sesuai harus langsung menyebabkan penolakan.
- **Typecode yang tidak dikenali:** Konsumen harus mengabaikan item yang tidak dikenali, kecuali item dalam rentang metadata yang wajib dipahami (`0xE0`–`0xFC`), yang harus ditolak jika tidak dikenali. Dalam registry saat ini, `0xE0` dan `0xE1` ditetapkan sebagai jenis kedaluwarsa, sedangkan `0xE2`–`0xFC` belum ditetapkan. Terlepas dari itu, tolak alamat apa pun yang tidak memenuhi aturan validitas wajib di atas, termasuk persyaratan untuk memiliki receiver Sapling atau Orchard.

---

### Praktik terbaik untuk developer

- **Bandingkan receiver yang telah diurai, bukan string mentah.** Dekode alamat terlebih dahulu sebelum memeriksa kesamaan.
- **Gunakan library yang dipelihara untuk apa pun yang menangani dana.** Kompilasi crate Rust resmi (seperti `zcash_address`) menjadi WebAssembly alih-alih menerapkan decoder JavaScript buatan sendiri.
- **Berhati-hatilah dengan parser yang ditulis sendiri.** Jika Anda menulisnya untuk belajar, perlakukan sebagai proyek pembelajaran dan uji dengan vektor resmi di bawah ini sebelum menggunakannya untuk menangani apa pun.

---

### Spesifikasi resmi dan implementasi referensi

- **[ZIP-316: Alamat Terpadu dan Viewing Key](https://zips.z.cash/zip-0316)**
- **[crate zcash_address (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[crate f4jumble (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vektor uji resmi:**
  - [Vektor uji F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vektor uji Alamat Terpadu](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Pertanyaan umum

<FaqItem q="Do I need a new address after Ironwood?">

Tidak. ZODL menyatakan bahwa alamat yang sudah ada tidak berubah.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Tidak untuk revisi 0. UA harus memuat setidaknya satu receiver Sapling atau Orchard, dan UA yang hanya memiliki receiver transparan tidak valid.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

ZIP tidak menyebutkannya. Revisi 2 masih berupa draf, jadi belum ada yang berubah. Ikuti ZIP dan catatan rilis dompet Anda.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

Tidak. Payload diacak dengan F4Jumble sebelum encoding, jadi Anda memerlukan seluruh proses ZIP 316. Gunakan library yang dipelihara untuk apa pun yang menangani dana.

</FaqItem>

---

## Glosarium

| Istilah | Makna |
| :----------------------- | :-------------------------------------------------------------------- |
| **Alamat Terpadu (UA)** | Satu string alamat yang menggabungkan beberapa pool receiver. |
| **Receiver** | Jenis tujuan pembayaran tertentu (transparan, Sapling, atau Orchard). |
| **Bech32m** | Skema encoding teks yang digunakan untuk string UA. |
| **HRP** | Bagian yang dapat dibaca manusia atau prefiks jaringan (`u` atau `utest`). |
| **F4Jumble** | Algoritme obfuscation reversibel yang memastikan integritas alamat. |
| **Typecode** | Angka dalam setiap entri yang menentukan jenis receiver dalam payload. |
| **Malleability** | Modifikasi byte alamat tanpa izin yang tidak terdeteksi. |

Lihat juga: [Viewing Key](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Hal yang dapat dilihat penjelajah blok di Zcash](/zcash-tech/what-a-block-explorer-can-see)
