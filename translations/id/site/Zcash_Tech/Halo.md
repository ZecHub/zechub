<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo adalah cara untuk membuktikan bahwa komputasi telah dilakukan dengan benar tanpa mengungkapkan data yang mendasarinya dan tanpa upacara rahasia untuk menyiapkan sistem. Sean Bowe menemukannya di Electric Coin Company, dan implementasi produksinya, Halo 2, adalah sistem proof untuk pool terlindungi Orchard milik Zcash.

## Ringkasan

- Halo adalah sistem proof zero-knowledge (zk-SNARK) yang tidak memerlukan pengaturan tepercaya dan mendukung rekursi.
- Sean Bowe menemukannya (paper [Halo](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 adalah implementasi Rust.
- Zcash menggunakan Halo 2 di pool Orchard, yang diaktifkan dengan NU5 pada 31 Mei 2022 (hanya untuk pengeluaran sejak Ironwood, NU6.3).
- Sumber terbuka dengan lisensi [MIT dan Apache 2.0](https://github.com/zcash/halo2#readme).

## Peristiwa pada 2026

Halo 2 mengalami insiden keamanan serius pertamanya pada 2026. Pada 29 Mei, para peneliti menemukan bug soundness pada sirkuit Orchard: ada constraint yang hilang dalam gadget yang melakukan perkalian skalar dengan basis variabel (CVE-2026-54496). Secara teori, bug tersebut memungkinkan prover yang tidak jujur memalsukan proof yang tampak valid, yang dapat menciptakan atau mencuri nilai di dalam pool Orchard. Bug tersebut sudah ada sejak NU5 diaktifkan pada 2022. Tidak ada bukti bahwa bug ini pernah dieksploitasi.

- **2 Juni:** soft fork darurat menghentikan transaksi Orchard.
- **3 Juni:** [NU6.2](/zcash-tech/nu6-2) memperbaiki sirkuit (`halo2_gadgets` 0.5.0 dan `orchard` 0.14.0) dan mengaktifkan kembali Orchard.
- **28 Juli:** [Ironwood (NU6.3)](/zcash-tech/ironwood) menambahkan pool baru, dan Orchard beralih ke hanya untuk pengeluaran.

Advisori yang dipublikasikan menjelaskan adanya constraint yang hilang dalam salah satu gadget sirkuit. Advisori tersebut juga mencatat bahwa dampaknya dibatasi oleh turnstile, yang membatasi jumlah nilai yang dapat keluar dari sebuah pool. Pada Juli 2026, zkSecurity menerbitkan [audit atas kode yang telah diperbaiki](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 dan halo2_gadgets 0.5.0), yang dipesan oleh Tachyon Foundation. Laporannya menyatakan bahwa temuan audit tidak memengaruhi keamanan protokol Orchard yang telah diterapkan.

## Mengapa Halo penting

### Tanpa pengaturan tepercaya

Pool Zcash terdahulu menggunakan sistem proof (BCTV14 untuk Sprout, Groth16 untuk Sapling) yang memerlukan upacara satu kali untuk membuat parameter publik. Jika rahasia di balik parameter tersebut, yang disebut "limbah beracun", tersimpan, seseorang dapat memalsukan proof. Upacara tersebut dilakukan dengan cermat, tetapi tetap mengharuskan semua orang percaya bahwa rahasia itu telah dimusnahkan.

Halo menghilangkan langkah tersebut. Tidak ada upacara dan tidak ada rahasia, sehingga tidak ada yang perlu dimusnahkan dan tidak ada risiko yang perlu diulangi saat peningkatan berikutnya.

### Rekursi

Komposisi proof rekursif berarti satu proof dapat menjamin proof lainnya, sehingga sejumlah besar pekerjaan yang telah diverifikasi diringkas menjadi satu proof kecil yang cepat diperiksa. Sebelum Halo, hal ini memerlukan pengaturan tepercaya atau komputasi dalam jumlah besar.

Teknik utama Halo adalah **amortisasi bersarang**: teknik ini berulang kali menggabungkan beberapa instans masalah sulit dalam siklus kurva eliptik, sehingga proof dapat mengolah dirinya sendiri secara efisien.

Bayangkan seperti ini: setiap stempel baru mengesahkan tumpukan stempel di bawahnya, sehingga memeriksa stempel terakhir saja cukup untuk memercayai seluruh tumpukan.

## Cara kerja Halo 2

Halo 2 mengubah gagasan Halo menjadi pustaka Rust yang praktis, yang dibangun dari tiga bagian:

1. **Skema komitmen polinomial** (argumen hasil kali dalam). Skema ini memungkinkan prover membuat komitmen terhadap polinomial dengan nilai singkat, lalu membuktikan nilai polinomial tersebut pada titik yang dipilih verifier.
2. **Sistem proof bergaya PLONK.** Sistem ini memberi fleksibilitas besar kepada perancang untuk membangun implementasi efisien sesuai kebutuhan aplikasi.
3. **Skema akumulasi.** Setiap proof baru ditambahkan ke objek yang disebut akumulator, dan setiap penambahan mengolah keadaan sebelumnya. Dengan demikian, memeriksa akumulator saat ini berarti memeriksa setiap proof sebelumnya melalui induksi.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Penggunaan Halo

**Zcash.** Pool terlindungi Orchard menggunakan Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) dibangun di atas data pembawa proof, sebuah teknik yang dapat diterapkan berkat rekursi Halo, untuk meningkatkan skala verifikasi.

**Proyek lainnya.** Halo 2 adalah sumber terbuka dengan lisensi MIT dan Apache 2.0, sehingga siapa pun dapat mengembangkannya. Pada 2021, Electric Coin Company mengumumkan kesepakatan dengan Protocol Labs, Filecoin Foundation, dan Ethereum Foundation untuk menjajaki penelitian dan pengembangan Halo ([pengumuman](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Halaman ini tidak mencantumkan proyek mana saja yang menggunakannya saat ini.

## Kesalahpahaman umum

| Anggapan umum | Fakta sebenarnya |
| --- | --- |
| "Halo adalah peningkatan di masa depan yang sedang ditunggu Zcash." | Orchard telah berjalan di Halo 2 sejak NU5 pada 2022. |
| "Bug Orchard pada 2026 adalah kelemahan pada Halo itu sendiri." | Advisori tersebut menjelaskan adanya constraint yang hilang dalam salah satu gadget pada sirkuit Orchard. Bug itu diperbaiki di NU6.2, dan tidak ada bukti bahwa bug tersebut dieksploitasi. |
| "Halo 2 dan paper Halo adalah hal yang sama." | Paper tersebut menjelaskan amortisasi bersarang. Halo 2 adalah implementasi Rust, dengan skema akumulasi dan aritmetika bergaya PLONK. |

## Halaman terkait

- [zk-SNARKs](/zcash-tech/zk-snarks): teknologi umum yang menjadi bagian dari Halo
- [NU6.2](/zcash-tech/nu6-2) dan [Ironwood](/zcash-tech/ironwood): perbaikan dan pool baru setelah bug Orchard
- [Turnstile](/zcash-tech/the-turnstile): cara nilai berpindah antar-pool yang sedang diaudit
- [Project Tachyon](/zcash-tech/project-tachyon): peningkatan skala pekerjaan yang dibangun di atas data pembawa proof
- [Zcash Aset Terlindungi](/zcash-tech/zcash-shielded-assets): perluasan dari Orchard

## Bacaan lanjutan

- [Penjelasan teknis: Halo tentang Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Penjelasan Sean Bowe di Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Pengantar ZKP dan Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 bersama Daira dan str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Ikhtisar PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Dokumentasi**

- [Buku Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 di GitHub](https://github.com/zcash/halo2)
- [Sumber daya Halo 2](https://github.com/mhchia/awesome-halo2)
- [Advisori keamanan GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), dalam catatan rilis orchard 0.14.0
- [Audit Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, Juli 2026
