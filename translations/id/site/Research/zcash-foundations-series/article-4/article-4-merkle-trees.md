# Merkle Pohon Merkle: Cara Blockchain Mengingat Setiap Catatan
##### Riset Asli dari [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-19-cfbdcf8f78.webp)

### Merangkum jutaan commitment dalam satu sidik jari kecil

> **Seri:** *Zcash dari Prinsip-Prinsip Dasar* . **Artikel 4 . Pohon Merkle**
> **Pembaca:** pemula. Kita melanjutkan dari [Artikel 3 (hashing dan commitment)](../article-3/article-3-hashing-commitments). Jika Anda tahu apa itu sidik jari dan commitment, Anda siap.
> **Yang akan Anda pahami:** gambaran intuitif dan akurat tentang pohon Merkle, cara membuktikan keanggotaan tanpa mengungkap item yang dimaksud, dan bagaimana hal ini menjadi pohon commitment catatan Zcash.

[Artikel 0](../article-0/article-0-shielded-transaction) menjelaskan "papan publik" yang menyimpan setiap catatan yang pernah dibuat dan terus bertambah. Sekarang Anda mungkin sudah bisa menebak apa yang dipasang di sana: **commitment** (Artikel 3), yaitu amplop tersegel. Namun, papan sungguhan akan memuat *ratusan juta* commitment. Bagaimana jaringan menyimpan dan memverifikasinya, serta memungkinkan Anda membuktikan bahwa amplop Anda ada di papan tanpa menunjuknya? Jawabannya adalah salah satu struktur paling elegan dalam ilmu komputer: **pohon Merkle.**

---

## 1. Mengapa Anda perlu tahu?

Begitu Anda memiliki daftar commitment publik yang sangat besar, muncul dua masalah.

**Masalah pertama: integritas dalam skala besar.** Jika daftar itu memiliki 300 juta entri, bagaimana orang dapat memastikan bahwa *tidak satu pun* diam-diam diubah? Memeriksa ulang 300 juta item setiap kali melihat daftar itu mustahil dilakukan.

**Masalah kedua: keanggotaan privat.** Untuk membelanjakan catatan (Artikel 0), Anda harus membuktikan bahwa commitment Anda benar-benar ada di papan. Namun, jika Anda menunjuknya ("ada di entri nomor 4.201.337!"), identitas Anda langsung terungkap. Anda perlu membuktikan bahwa *"amplop saya ada di suatu tempat pada papan ini"* tanpa mengungkap **yang mana**.

Pohon Merkle mengatasi kedua masalah sekaligus. Pohon ini memadatkan seluruh daftar menjadi satu sidik jari dan memungkinkan Anda membuktikan keanggotaan dengan proof kecil yang menyembunyikan posisi.

---

## 2. Intuisinya: turnamen sidik jari

Bayangkan bagan turnamen sistem gugur, tetapi yang naik ke babak berikutnya bukan pemain, melainkan **sidik jari yang digabungkan.**

- Di bagian bawah, setiap bagian data mendapat sidik jarinya sendiri (hash-nya dari Artikel 3). Inilah **daun.**
- Pasangkan daun-daun itu. Dua sidik jari dalam setiap pasangan di-hash *bersama* menjadi satu sidik jari induk.
- Pasangkan sidik jari induk, hash setiap pasangan bersama, dan seterusnya.
- Lanjutkan sampai ada **satu sidik jari** di puncak. Itulah juaranya, yaitu **akar Merkle.**

![alt text](/content-images/image-20-f5d57e425a.webp)

Sifat terpentingnya langsung mengikuti efek avalanche (Artikel 3):

> **Akar adalah sidik jari dari *semua hal* di bawahnya.** Ubah daun mana pun, bahkan hanya satu bit, maka sidik jarinya berubah, induknya pun berubah, lalu induk dari induknya, hingga ke puncak. **Akar pun berubah.** Jadi, satu nilai akar kecil mengesahkan integritas seluruh daftar. Itulah solusi untuk Masalah pertama.

---

## 3. Pohon sungguhan, dihitung dengan tepat

Mari kita bangun pohon empat daun di atas dengan sidik jari SHA-256 nyata untuk daun `A, B, C, D` (digest dipotong agar lebih mudah dibaca):

```
hA = 559aead08264...     hB = df7e70e50215...
hC = 6b23c0d5f35d...     hD = 3f39d5c348e5...

hAB = H(hA , hB) = 63956f0ce48e...
hCD = H(hC , hD) = 98a2fbfddbc7...

ROOT = H(hAB , hCD) = 1b3faa3fcc5e...
```

Semuanya hanya "hash suatu hal, lalu hash pasangan-pasangan hash." Tidak ada yang lebih rumit daripada Artikel 3; semuanya hanya disusun dalam bentuk pohon.

---

## 4. Bagian cerdasnya: membuktikan keanggotaan tanpa mengungkap posisi

Sekarang, Masalah kedua. Katakanlah Anda ingin membuktikan bahwa daun `C` ada di dalam pohon kepada seseorang yang hanya mengetahui **akar**. Anda tidak menyerahkan seluruh pohon. Anda hanya memberikan sidik jari yang diperlukan untuk menelusuri jalur dari `C` ke akar, yang disebut **jalur autentikasi** (atau **proof Merkle**):

> Untuk membuktikan bahwa `C` ada di dalam pohon, berikan:
> - saudaranya, `hD`, dan
> - pamannya, `hAB`.

Verifier yang hanya mengetahui akar menghitung ulang jalurnya:

```
step 1:  H(hC , hD)        = hCD       (combine C with its sibling)
step 2:  H(hAB , hCD)      = ROOT?     (combine with the uncle)
```

Dihitung dengan data nyata: hasilnya adalah `1b3faa3fcc5e...`, yang **cocok dengan akar.** Daun tersebut terbukti ada di dalam pohon.

![alt text](/content-images/image-21-d9e5d6eaf6.webp)

Ada dua hal yang membuat cara ini ampuh:

- **Proof-nya kecil.** Untuk 4 daun, Anda memberikan 2 hash. Untuk pohon dengan `n` daun, Anda hanya perlu sekitar **log_2(n)** hash. Untuk satu miliar daun, jumlahnya sekitar **30 hash**, bukan satu miliar. Ukuran proof hampir tidak bertambah meskipun pohonnya tumbuh sangat besar.
- **Inilah benih privasi.** Proof menunjukkan bahwa daun Anda ada *di suatu tempat* di dalam pohon. Jika pemeriksaan yang sama dilakukan *di dalam proof zero-knowledge* (Artikel 5), jalurnya pun tersembunyi. Dengan begitu, Anda membuktikan "catatan saya ada di dalam pohon" tanpa mengungkap catatan maupun posisinya. Itulah solusi tuntas untuk Masalah kedua.

---

## 5. Dari pohon Merkle ke pohon commitment catatan Zcash

Kini kita dapat menjelaskan dengan tepat apa sebenarnya "papan publik" dalam Artikel 0:

> **Pohon commitment catatan** adalah pohon Merkle yang **daun-daunnya berupa commitment catatan.** Setiap kali catatan dibuat di mana pun di dunia, commitment-nya ditambahkan sebagai daun berikutnya dan akarnya diperbarui.

Beberapa detail nyata:

- **Pohon ini hanya bertambah.** Daun ditambahkan dan tidak pernah dihapus. Ini disebut **pohon Merkle inkremental.** (Sesuai dengan penjelasan di Artikel 0 bahwa "papan tidak pernah menghapus apa pun.")
- **Akarnya disebut *anchor*.** Saat Anda membelanjakan catatan, transaksi Anda merujuk pada anchor terbaru dan membuktikan secara zero-knowledge bahwa commitment catatan Anda berada di dalam pohon dengan akar tersebut.
- **Kedalaman tetap.** Pohon terlindungi Zcash memiliki kedalaman **32**, artinya dapat menampung hingga `2^(32)` (lebih dari empat miliar) catatan.
- **Hashing yang ramah ZK.** Pohon ini tidak dibangun dengan SHA-256. Sapling menggunakan **hash Pedersen** untuk pohon dan Orchard menggunakan **Sinsemilla** (keduanya dari Artikel 3), agar penelusuran keanggotaan dapat dibuktikan dengan biaya rendah di dalam sirkuit.

![alt text](/content-images/image-22-518354b8d5.webp)

### Satu hal yang *tidak* ditangani pohon ini: pembelanjaan ganda

Pohon membuktikan bahwa catatan **ada**. Namun, pohon itu sendiri tidak mencegah Anda membelanjakan catatan yang sama dua kali. Tugas itu ditangani oleh **himpunan nullifier** dari Artikel 0, yaitu kumpulan terpisah yang berisi "token yang dibatalkan". Saat Anda membelanjakan catatan, Anda menerbitkan nullifier-nya dan jaringan menolak nullifier yang pernah dilihat sebelumnya.

Jadi, kedua struktur publik ini memiliki peran yang saling melengkapi. Dengan memisahkannya, hubungan antara kelahiran dan kematian sebuah catatan terputus:

| Struktur | Pertanyaan yang dijawab | Diperbarui saat |
|---|---|---|
| **Pohon commitment catatan** | "Apakah catatan ini ada?" | Catatan **dibuat** (commitment ditambahkan) |
| **Himpunan nullifier** | "Apakah catatan ini sudah dibelanjakan?" | Catatan **dibelanjakan** (nullifier diterbitkan) |

---

## 6. Catatan tentang penyederhanaan

Seperti biasa, ada beberapa penyederhanaan. Pohon Merkle inkremental yang sebenarnya melacak node "frontier" agar akar dapat diperbarui tanpa membangun ulang semuanya. Jaringan menyimpan sejumlah anchor terbaru, bukan hanya yang paling baru, agar dompet tidak terganggu setiap kali ada blok baru. Daun kosong menggunakan nilai padding yang sudah ditentukan. Kita juga menggambarkan pohon biner dengan jumlah daun berupa pangkat dua. Semua ini tidak mengubah inti pemahamannya: daun commitment di-hash berpasangan hingga menjadi satu akar, dengan proof keanggotaan yang singkat. Detail pencatatan persisnya dibahas kembali dalam artikel protokol.

---

## 7. Ringkasan

- **Pohon Merkle** meng-hash data menjadi **daun**, lalu meng-hash **pasangan-pasangan ke arah atas** hingga tersisa satu **akar**.
- Berkat efek avalanche, **akar adalah sidik jari seluruh daftar**: ubah satu daun dan akarnya berubah. Satu nilai kecil mengesahkan kumpulan data yang sangat besar.
- **Proof keanggotaan (jalur autentikasi)** hanyalah hash dari simpul-simpul saudara di sepanjang jalur menuju akar, sekitar **log_2(n)** hash. Karena itu, proof tetap kecil meskipun jumlah daunnya mencapai miliaran.
- Jika dilakukan **di dalam proof zero-knowledge**, pemeriksaan keanggotaan ini menyembunyikan daun **yang mana** yang dimaksud. Anda dapat membuktikan "catatan saya ada di dalam pohon" tanpa mengungkap catatan maupun posisinya.
- Pohon commitment catatan Zcash adalah pohon Merkle inkremental yang berisi commitment catatan, memiliki kedalaman **32**, dan akarnya disebut **anchor**; Sapling menggunakan **Pedersen** untuk hashing pohon dan Orchard menggunakan Sinsemilla.
- Pohon membuktikan **keberadaan**; **himpunan nullifier** yang terpisah mencegah **pembelanjaan ganda**. Pemisahan keduanya memutus hubungan antara kelahiran dan kematian sebuah catatan.

---

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| **Merkle tree** | Pohon hash; daunnya adalah sidik jari data, sedangkan simpul induknya meng-hash simpul anak |
| **Leaf** | Node paling bawah; dalam Zcash, satu commitment catatan |
| **Merkle root** | Satu sidik jari di puncak yang merangkum seluruh pohon |
| **Authentication path / Merkle proof** | Hash dari simpul-simpul saudara yang diperlukan untuk membuktikan bahwa sebuah daun ada di dalam pohon |
| **Incremental Merkle tree** | Pohon Merkle yang hanya menerima penambahan (daun hanya ditambahkan) |
| **Anchor** | Akar Merkle yang dirujuk saat membelanjakan catatan sebagai "keadaan pohon yang menjadi acuan proof saya" |
| **Nullifier set** | Kumpulan terpisah penanda catatan yang telah dibelanjakan untuk mencegah pembelanjaan ganda |

---

## Tanya Jawab

**Mengapa menggunakan pohon, bukan sekadar daftar hash yang panjang?**
Daftar datar mengharuskan Anda mengungkapkan atau memproses setiap entri untuk membuktikan keanggotaan. Pohon menghasilkan proof berukuran logaritmis dan satu akar untuk memeriksa integritas.

**Apakah verifier memerlukan seluruh pohon?**
Tidak. Verifier hanya memerlukan **akar** dan jalur autentikasi singkat Anda. Itulah inti pendekatan ini.

**Mengapa kedalamannya harus 32?**
Kedalaman ini membatasi pohon hingga sekitar empat miliar catatan, menyediakan ruang yang cukup, sekaligus menjaga ukuran proof keanggotaan dan biayanya di dalam sirkuit tetap terbatas dan mudah dikelola.

**Jika akar berubah setiap kali ada catatan baru, bagaimana proof lama tetap valid?**
Jaringan menyimpan sejumlah akar terbaru (anchor), sehingga proof yang dibuat berdasarkan anchor yang sedikit lebih lama tetap dapat diverifikasi. Artikel protokol menjelaskan hal ini secara tepat.

---

### Uji intuisi Anda

Dalam pohon 4 daun kita, misalkan penyerang diam-diam mengganti daun `C` dengan nilai lain, tetapi membiarkan akar yang diterbitkan tetap sama. Apa yang salah dari tindakan itu, dan mengapa mereka tidak dapat memperbaikinya tanpa diketahui? *(Jawaban di bawah.)*

<details><summary>Jawaban</summary>

Mengubah `C` mengubah `hC` (efek avalanche), yang mengubah `hCD = H(hC, hD)`, lalu mengubah `ROOT = H(hAB, hCD)`. Jadi, akar hasil penghitungan ulang tidak lagi cocok dengan akar yang diterbitkan dan perubahan itu terdeteksi. Untuk "memperbaikinya tanpa diketahui", mereka harus menemukan `C` lain yang menghasilkan `hC` *sama*, yaitu kolisi hash yang mustahil dilakukan menurut Artikel 3. Integritas tetap terjaga.
</details>

---

### Berikutnya

**Artikel 5 . Proof zero-knowledge:** puncaknya. Kini kita telah membangun catatan, commitment, dan pohonnya, serta terus menyebut "dibuktikan secara zero-knowledge." Artikel 5 akhirnya menjelaskan cara membuktikan bahwa suatu pernyataan benar, bahwa catatan Anda ada di dalam pohon, bahwa nullifier Anda benar, dan bahwa jumlah uang seimbang, tanpa mengungkap semua itu.

*Bagian dari seri* Zcash dari Prinsip-Prinsip Dasar *tentang [ZecHub](https://zechub.org). Berlisensi CC BY-SA 4.0.*
