<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST memungkinkan sekelompok orang berbagi kendali atas satu kunci. Setiap orang memegang satu bagian, dan sejumlah orang tertentu (misalnya, 3 dari 5 orang) harus bekerja sama untuk menandatangani. Hasilnya adalah satu tanda tangan biasa, sehingga orang yang memantau jaringan tidak dapat mengetahui bahwa lebih dari satu orang terlibat.

## Sekilas

| | |
|---|---|
| **Nama lengkap** | Tanda tangan ambang batas Schnorr yang dioptimalkan untuk putaran yang fleksibel |
| **Dibuat oleh** | Chelsea Komlo (University of Waterloo, Zcash Foundation) dan Ian Goldberg (University of Waterloo) |
| **Jenis** | Protokol tanda tangan ambang batas dan pembuatan kunci terdistribusi (DKG) |
| **Putaran** | Penandatanganan dua putaran, atau satu putaran dengan tahap prapemrosesan |
| **Keluaran** | Satu tanda tangan Schnorr, sehingga transaksi tampak seperti transaksi biasa |
| **Standar** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Juni 2024 |
| **Di Zcash** | Kendali bersama atas otoritas pembelanjaan ZEC terlindungi, untuk kustodi, escrow, layanan nonkustodial, dan Zcash Shielded Assets (ZSA) |

## Latar belakang: tanda tangan Schnorr

Tanda tangan digital Schnorr terdiri dari tiga algoritma: `KeyGen`, `Sign`, dan `Verify`. Keunggulan utamanya dalam konteks ini adalah ketika beberapa kunci menandatangani pesan yang sama, tanda tangan tersebut dapat digabungkan menjadi satu. Hal ini dapat sangat mengurangi ukuran pembayaran multisig dan transaksi multipihak lainnya.

## Yang ditambahkan FROST

FROST adalah versi ambang batas dari skema Schnorr. Dalam pengaturan ambang batas, sejumlah penanda tangan tertentu, yang masing-masing memegang bagian dari satu kunci privat bersama, harus bekerja sama untuk menandatangani. Kerja sama membutuhkan putaran komunikasi jaringan, yang menjadi kendala ketika bagian kunci tersimpan di perangkat dengan kemampuan terbatas atau jaringan tidak andal. FROST mengurangi biaya tersebut:

- **Sedikit putaran.** Protokol ini berjalan dalam 2 putaran, atau dalam satu putaran penandatanganan setelah tahap prapemrosesan.
- **Penandatanganan paralel.** Jumlah operasi penandatanganan yang tidak terbatas dapat dijalankan dengan aman secara bersamaan, berkat teknik yang juga melindungi dari serangan pemalsuan.
- **Penanganan perilaku buruk.** Protokol dapat dihentikan jika peserta bertindak buruk, dan peserta tersebut diidentifikasi serta dikecualikan dari operasi berikutnya.
- **Keamanan terbukti.** [Makalah](https://eprint.iacr.org/2020/852.pdf#page=16) ini membuktikan keamanan terhadap serangan dengan pesan pilihan, dengan asumsi bahwa masalah logaritma diskret sulit dipecahkan dan penyerang mengendalikan lebih sedikit peserta daripada ambang batas.

Video: [Apa Itu Tanda Tangan Ambang Batas? Chelsea Komlo di Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Cara kerjanya

1. **Pembuatan kunci.** *n* peserta menjalankan protokol pembuatan kunci terdistribusi (DKG) untuk membuat kunci verifikasi bersama. Setiap peserta memperoleh bagian kunci rahasia privat dan bagian kunci verifikasi publik.
2. **Penandatanganan.** Selanjutnya, *t* dari *n* peserta menjalankan protokol penandatanganan ambang batas dan bersama-sama menghasilkan tanda tangan Schnorr yang valid.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Sebuah analogi

FROST ibarat kotak penyimpanan yang hanya terbuka jika cukup banyak pemegang kunci resmi memutar kunci mereka bersama-sama. Tidak semua pemegang kunci diperlukan, hanya sejumlah tertentu, misalnya 3 dari 5 orang. Setelah kotak terbuka, pengamat dari luar tidak dapat mengetahui pemegang kunci mana yang hadir atau bahwa lebih dari satu orang terlibat. Demikian pula, sekelompok orang dapat bersama-sama mengotorisasi transaksi Zcash, sementara jaringan hanya melihat satu tanda tangan yang tampak biasa.

## Pembahasan mendalam

### Pembuatan kunci (DKG)

Tahap ini membuat bagian kunci rahasia yang berlaku jangka panjang dan kunci verifikasi bersama, serta dijalankan oleh *n* peserta.

- FROST dikembangkan berdasarkan DKG milik Pedersen (GJKR03), yang menggunakan pembagian rahasia Shamir dan pembagian rahasia terverifikasi Feldman sebagai subrutin.
- Setiap peserta juga mengirim proof zero-knowledge atas rahasianya sendiri, yang juga merupakan tanda tangan Schnorr. Ini melindungi dari serangan kunci nakal ketika *t* ≥ *n*/2.
- Pada akhirnya, kunci verifikasi bersama `vk` tersedia. Setiap peserta Pᵢ memegang bagian rahasia jangka panjang `(i, skᵢ)` dan bagian kunci verifikasi `vkᵢ = skᵢ·G`. Peserta lain menggunakan `vkᵢ` untuk memeriksa bagian tanda tangan Pᵢ, sedangkan pihak luar menggunakan `vk` untuk memverifikasi tanda tangan dari kelompok tersebut.

### Penandatanganan ambang batas

Tahap ini menggunakan pembagian rahasia aditif dan konversi bagian untuk menghasilkan nonce setiap tanda tangan tanpa interaksi tambahan. Tahap ini juga menggunakan teknik pengikatan untuk mencegah serangan pemalsuan yang telah diketahui tanpa membatasi operasi yang berjalan secara bersamaan.

**Prapemrosesan (sekali, digunakan kembali untuk banyak tanda tangan).** Setiap peserta menyiapkan sejumlah pasangan titik kurva eliptik (EC) yang tetap untuk digunakan nanti.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**Putaran penandatanganan 1.** Setiap peserta Pᵢ menghasilkan sepasang nonce privat `(dᵢ, eᵢ)` dan titik EC yang cocok `(Dᵢ, Eᵢ)`, lalu menyiarkan titik-titik tersebut kepada semua peserta dan menyimpan pasangan yang diterimanya.

**Putaran penandatanganan 2.** Dalam operasi ini, *t* dari *n* peserta bekerja sama untuk membuat tanda tangan. Teknik intinya adalah pembagian rahasia aditif *t*-dari-*t*, yang mencegah pemalsuan karena penyerang tidak dapat menggabungkan bagian tanda tangan dari operasi penandatanganan yang berbeda, mengubah urutan penanda tangan, atau mengubah urutan titik yang dipublikasikan.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

Setelah tantangan `c` dihitung, setiap peserta menghitung respons `zᵢ` berdasarkan nonce sekali pakai dan bagian kunci jangka panjangnya (bagian kunci kelompok Shamir berderajat *t*−1), lalu menyiarkan `zᵢ`.

Baca [makalah lengkap](https://eprint.iacr.org/2020/852.pdf).

## FROST dalam ekosistem yang lebih luas

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** membuat versinya sendiri untuk sistem penandatanganan ambang batas. Versi ini menghilangkan peran agregator tanda tangan sehingga setiap peserta memverifikasi pekerjaan peserta lain, dan mengganti tahap prapemrosesan satu kali dengan putaran penandatanganan ketiga.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** adalah pembungkus untuk skema ambang batas seperti FROST, yang diusulkan untuk sidechain [Liquid](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Skema ini menjamin bahwa kuorum penanda tangan yang jujur selalu dapat memperoleh tanda tangan yang valid, bahkan ketika ada penanda tangan yang mengganggu dan latensi jaringan sangat tinggi.
- **IETF.** Varian dua putaran diterbitkan sebagai [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) pada Juni 2024, setelah ditinjau oleh IRTF Crypto Forum Research Group. Dengan demikian, skema ini menjadi standar yang dapat diterapkan oleh perangkat lunak, perangkat keras, dan layanan.

## Artinya bagi Zcash

FROST memungkinkan beberapa pihak di lokasi berbeda untuk bersama-sama mengendalikan otoritas pembelanjaan ZEC terlindungi. Tidak ada satu orang pun yang memegang seluruh kunci, dan transaksinya tampak seperti transaksi terlindungi lainnya. Hal ini mempertahankan ketahanan yang kuat terhadap pelacakan pembayaran dan membatasi data blockchain yang tersedia untuk dianalisis.

Skema ini mendukung penyedia escrow, treasury DAO dan tim, kustodian, serta layanan nonkustodial lainnya. Skema ini juga cocok untuk mengelola otoritas pembelanjaan dan penerbitan Zcash Shielded Assets (ZSA).

Untuk mengetahui kapan skema ini sebaiknya digunakan, kompromi yang perlu dipertimbangkan, dan alat yang mendukungnya, baca [FROST & Kustodi Ambang Batas](/zcash-tech/frost-threshold-custody). Untuk panduan praktik langsung, lihat panduan demo [Zkool multisig](/guides/zkool-multisig) dan [YWallet FROST](/guides/ywallet-frost-demo).

## Kesalahan umum

- **Menganggap FROST sama dengan multisig on-chain tradisional**. Multisig tradisional dapat mengungkapkan beberapa penanda tangan atau beberapa tanda tangan di blockchain. FROST menghasilkan satu tanda tangan Schnorr agregat, sehingga transaksinya tidak dapat dibedakan dari transaksi dengan satu tanda tangan.
- **Menganggap kurang dari jumlah ambang batas dapat menandatangani**. Hanya sejumlah peserta sesuai ambang batas (t-dari-n) yang bertindak bersama yang dapat menghasilkan tanda tangan valid; kelompok yang lebih kecil tidak dapat melakukannya.
- **Menganggap FROST menyembunyikan semua hal di luar blockchain**. FROST melindungi tanda tangan on-chain, tetapi koordinasi antarpenanda tangan tetap berlangsung di luar blockchain dan memerlukan kontrol privasi serta keamanan tersendiri.

## Halaman terkait

- [FROST & Kustodi Ambang Batas](/zcash-tech/frost-threshold-custody): kapan skema ini sebaiknya digunakan dan alat apa yang mendukungnya.
- [Halo](/zcash-tech/halo): sistem proof rekursif tanpa kepercayaan yang digunakan di pool Zcash Orchard.
- [Viewing Keys](/zcash-tech/viewing-keys): pengungkapan selektif untuk transaksi terlindungi.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): cara FROST membantu mengelola otoritas pembelanjaan dan penerbitan.
- [Zcash Sinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing): bagian inti lain dari infrastruktur privasi Zcash.

## Pembelajaran lebih lanjut

- [Coinbase: Tanda Tangan Ambang Batas](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Pembagian Rahasia: penjelasan dan contoh](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Video singkat tentang tanda tangan digital Schnorr](https://youtu.be/r9hJiDrtukI?t=19)
