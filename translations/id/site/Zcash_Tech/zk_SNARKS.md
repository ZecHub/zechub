<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

zk-SNARK adalah proof singkat bahwa suatu pernyataan benar. Siapa pun dapat memeriksanya dengan cepat, dan proof tersebut tidak mengungkapkan apa pun selain bahwa pernyataan itu berlaku. Zcash menggunakan proof ini sehingga jaringan dapat memverifikasi transaksi terlindungi tanpa melihat siapa yang mengirimnya, siapa yang menerimanya, atau berapa banyak yang dipindahkan.

## TL;DR

- **zk-SNARK** merupakan singkatan dari Zero-Knowledge Succinct Non-Interactive Argument of Knowledge.
- Proof ini memungkinkan Anda membuktikan bahwa Anda mengetahui sesuatu tanpa mengungkapkannya. "Succinct" berarti proof tersebut kecil dan cepat diperiksa.
- Di Zcash, proof tersebut menunjukkan bahwa transaksi terlindungi bersifat valid (koin-koinnya ada, Anda boleh membelanjakannya, jumlahnya seimbang) tanpa menunjukkan detailnya.
- Setiap pool Zcash memiliki sistem proof-nya sendiri. Sprout dimulai dengan BCTV14 dan Sapling menggunakan Groth16, dan keduanya memerlukan trusted setup. Orchard menggunakan Halo 2, yang tidak memerlukannya.
- Sistem proof tetap dapat memiliki bug. Pada 2026, sebuah batasan yang hilang ditemukan di sirkuit Orchard dan telah diperbaiki; Orchard bersifat spend-only sejak Ironwood (NU6.3).

---

## Visual / Analogi

### Sudoku yang terpecahkan

Katakanlah Anda mengklaim telah memecahkan Sudoku yang sangat sulit. Anda bisa saja menunjukkan kotak yang sudah terisi, tetapi kemudian pemeriksa akan mengetahui solusi Anda dan dapat menyalinnya. Zero-knowledge proof itu seperti memberikan kepada pemeriksa sebuah tanda terima singkat yang meyakinkan mereka bahwa solusi yang valid memang ada, sementara kotaknya sendiri tetap tersembunyi.

Proof yang sesungguhnya adalah matematika, bukan kertas, tetapi idenya sama. Jaringan Zcash adalah pemeriksanya, dan "solusi" tersebut adalah data privat transaksi Anda.

## Apa yang ditunjukkan proof dalam transaksi Zcash

Ketika Anda mengirim ZEC terlindungi, dompet Anda membangun proof di perangkat Anda dan melampirkannya ke transaksi. Setiap node memeriksa proof tersebut, dan proof itu meyakinkan mereka bahwa:

- koin yang Anda belanjakan ada di dalam pool,
- Anda berwenang untuk membelanjakan koin tersebut,
- koin yang sama tidak dibelanjakan dua kali,
- jumlah yang masuk dan keluar seimbang.

Node tidak mengetahui satu pun detail yang mendasarinya. Proof tersebut bukanlah enkripsi: isi suatu pembayaran, termasuk memo-nya, dienkripsi secara terpisah untuk penerima.

## Sistem proof berdasarkan pool

| Pool | Sistem proof | Trusted setup |
|--|--|--|
| Sprout | BCTV14 saat peluncuran, Groth16 setelahnya | Ya, dari ceremony tahun 2016 |
| Sapling | Groth16 | Ya, dari ceremony multi-pihak |
| Orchard | Halo 2 | Tidak |
| Ironwood | Menggunakan protokol Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Lihat halaman [Ironwood](/zcash-tech/ironwood) |

Trusted setup menghasilkan keacakan rahasia yang harus dimusnahkan. Jika seseorang menyimpannya, mereka dapat memalsukan proof, yang berarti menciptakan koin dari ketiadaan. Hal itu tidak akan mengungkapkan data privat siapa pun. Halo 2 menghilangkan ketergantungan tersebut, dan itulah alasan utama Orchard dibangun di atasnya. Sprout adalah pool legacy; lihat [Sprout](/zcash-tech/sprout) dan [Sapling](/zcash-tech/sapling) untuk desain yang lebih lama.

### Apa yang terjadi pada 2026

Tanpa trusted setup bukan berarti tanpa bug. Pada Mei 2026, para peneliti menemukan batasan yang hilang di sirkuit Orchard (CVE-2026-54496) yang secara teori dapat memungkinkan prover yang tidak jujur memalsukan proof. [NU6.2](/zcash-tech/nu6-2) memperbaikinya, dan tidak ada bukti eksploitasi yang dilaporkan. [Ironwood (NU6.3)](/zcash-tech/ironwood) kemudian membuat Orchard bersifat spend-only. Pada Juli 2026, zkSecurity menerbitkan [audit atas kode Orchard yang telah diperbaiki](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 dan halo2_gadgets 0.5.0), yang ditugaskan oleh Tachyon Foundation. Laporannya menyatakan bahwa temuannya tidak memengaruhi keamanan protokol Orchard yang telah diterapkan. Halaman [Halo](/zcash-tech/halo) memuat lini masa selengkapnya.

## Kesalahan umum

| Keyakinan umum | Apa yang sebenarnya terjadi |
|--|--|
| "zk-SNARK membuat setiap transaksi Zcash menjadi privat." | Proof tersebut melindungi transaksi terlindungi. Transaksi yang menyentuh alamat transparan tetap mengungkapkan bagian-bagian tersebut. |
| "Semua pool Zcash menggunakan proof yang sama." | Sprout dimulai dengan BCTV14, Sapling menggunakan Groth16 dan Orchard menggunakan Halo 2. |
| "Tanpa trusted setup berarti sistem tidak dapat memiliki bug." | Hal itu hanya menghilangkan satu risiko. Bug sirkuit Orchard pada 2026 menunjukkan bahwa sirkuit tetap dapat memiliki cacat. |
| "Proof itulah yang menyembunyikan pembayaran saya." | Proof tersebut menunjukkan validitas. Isi pembayaran disembunyikan oleh enkripsi dan oleh desain note. |
| "Zero-knowledge proof dapat dibalik untuk memulihkan datanya." | Proof tersebut dibangun sedemikian rupa sehingga tidak mengungkapkan apa pun selain kebenaran pernyataan itu. |

---

## Pembahasan mendalam: bagaimana zk-SNARKs bekerja

Bagian-bagian di bawah ini membahas teori di balik proof tersebut. Anda tidak memerlukannya untuk menggunakan Zcash.

### Proof yang dapat diperiksa dengan cepat

Proof adalah suatu klaim beserta serangkaian langkah yang memungkinkan siapa pun memastikan bahwa klaim itu benar. Matematika bekerja seperti ini: fakta bahwa sudut-sudut sebuah segitiga berjumlah 180 derajat dapat diperiksa secara independen oleh siapa pun, yang berperan sebagai verifier. Dalam kriptografi, baik prover maupun verifier adalah algoritma.

Ilmu komputer menyebut proof yang dapat diperiksa secara efisien sebagai **NP proof**. Idenya adalah bahwa suatu solusi itu ada, dan prover menyerahkannya agar verifier dapat memeriksanya dalam waktu polinomial. Sistem proof seperti ini memiliki dua sifat:

- **Kelengkapan:** klaim yang benar memiliki proof, dan prover yang jujur dapat membuat proof itu diterima.
- **Keabsahan:** klaim yang salah tidak memiliki proof. Tidak ada prover yang curang yang dapat meyakinkan verifier akan sesuatu yang salah.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Interaksi dan keacakan

Alih-alih membaca satu proof saja, verifier dapat berbicara dengan prover melalui beberapa putaran. Pertanyaan verifier bersifat acak, sehingga prover harus mampu menjawab setiap kemungkinan pertanyaan dengan benar. Dengan interaksi dan keacakan yang digabungkan, verifier yang berjalan hanya dalam waktu polinomial probabilistik dapat diyakinkan akan klaim yang tidak dapat dibuktikan secara efisien oleh satu NP proof.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Jenis pernyataan | Arti | Satu NP proof | Proof interaktif |
|--|--|--|--|
| NP | Suatu solusi ada | Ya | Ya |
| co-NP | Tidak ada solusi | Diyakini tidak mungkin | Ya |
| #P | Menghitung berapa banyak solusi yang ada | Diyakini tidak mungkin | Ya |
| PSPACE | Pernyataan berselang-seling | Diyakini tidak mungkin | Ya |

### Apa arti zero knowledge

Suatu protokol bersifat zero knowledge jika verifier tidak mempelajari apa pun dari interaksi tersebut selain fakta bahwa klaim itu benar. Apa yang dapat dihitung verifier setelahnya sudah dapat dihitungnya sebelumnya: putaran-putaran pesan tidak menambah kekuatannya.

Para kriptografer memformalkan hal ini dengan **simulator**, sebuah algoritma yang tidak mengetahui rahasianya tetapi tetap dapat menghasilkan transkrip yang tampak seperti percakapan nyata antara prover dan verifier. Kedua pandangan tersebut, yang nyata dan yang disimulasikan, bersifat **tak dapat dibedakan secara komputasi** jika tidak ada algoritma efisien yang diberi banyak sampel dapat membedakannya lebih baik daripada menebak. Dengan kata lain, peluangnya untuk memilih yang benar tetap 1/2, ditambah sejumlah nilai yang terlalu kecil untuk diperhitungkan.

Protokol interaktif paling berguna ketika hanya ada satu verifier, seperti seorang pemeriksa pajak dalam zero-knowledge proof tentang pajak.

### Apa itu SNARK?

**SNARK** adalah Succinct Non-Interactive Argument of Knowledge: proof singkat bahwa suatu pernyataan benar, cepat diverifikasi, dan dikirim dalam satu pesan dari prover ke verifier, yang kemudian menerima atau menolaknya. **zk-SNARK** menambahkan zero knowledge, sehingga proof tersebut tidak mengungkapkan apa pun tentang data rahasianya.

Sebagai contoh, pernyataan "Saya mengetahui sebuah pesan m sedemikian rupa sehingga SHA256(m) sama dengan nilai tertentu" dapat dibuktikan tanpa mengungkapkan m.

### Dari komputasi ke proof

SNARK dimulai dengan mengubah pernyataan menjadi masalah **polinomial**. Polinomial adalah jumlah suku-suku yang tersusun dari konstanta, variabel, dan pangkat variabel, seperti 3x² + 8x + 17. Komputasinya sendiri dituliskan sebagai **sirkuit aritmetika**: graf asiklik berarah yang setiap node-nya melakukan penjumlahan atau perkalian, seperti cara sirkuit boolean membawa bit pada kabel-kabelnya tetapi dengan angka sebagai gantinya.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Dalam contoh ini, prover ingin meyakinkan verifier bahwa mereka mengetahui nilai untuk a, b, dan c yang memenuhi sirkuit tersebut.

1. **Komitmen.** Prover menempatkan semua nilai sirkuit, baik privat maupun publik, ke dalam suatu komitmen. Komitmen menyembunyikan input-nya dengan menggunakan fungsi yang output-nya tidak dapat dibalik. Fungsi hash seperti SHA-256 adalah salah satu contoh fungsi yang dapat digunakan oleh skema komitmen. Prover mengirimkan komitmen-komitmen tersebut kepada verifier, yang tidak dapat memulihkan nilai aslinya darinya, lalu menunjukkan pengetahuan tentang nilai di setiap node.
2. **Non-interaksi.** Transformasi Fiat-Shamir menghilangkan proses bolak-balik. Prover menghasilkan tantangan acak yang seharusnya dikirim verifier dengan menjalankan fungsi hash kriptografis, yang berperan sebagai oracle acak. Prover kemudian dapat mengirim satu pesan tunggal yang diperiksa verifier.
3. **Blok penyusun untuk sirkuit umum.** SNARK untuk sirkuit apa pun membutuhkan dua bahan. *Skema komitmen fungsional* memungkinkan prover berkomitmen pada suatu polinomial dengan string pendek, yang dapat digunakan verifier untuk mengonfirmasi klaim evaluasi polinomial tersebut. *Oracle interaktif polinomial* memungkinkan verifier meminta prover membuka komitmen pada titik-titik yang mereka pilih, dan memeriksa bahwa identitasnya berlaku di antara keduanya.

### Setup

Prosedur setup membantu verifier dengan merangkum suatu sirkuit dan menghasilkan parameter publik. Ada tiga jenis:

| Setup | Cara kerjanya | Contoh |
|--|--|--|
| Trusted setup per sirkuit | Dijalankan sekali untuk setiap sirkuit. Keacakan rahasia (common reference string) harus dirahasiakan dan dimusnahkan. Jika seseorang menyimpannya, prover yang tidak jujur dapat membuktikan pernyataan yang salah. | [Groth16](https://eprint.iacr.org/2016/260) |
| Trusted setup tetapi universal | Trusted setup dijalankan hanya sekali, lalu dapat digunakan untuk memproses banyak sirkuit. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Setup transparan (tanpa trusted setup) | Prapemrosesan tidak menggunakan keacakan rahasia sama sekali. | [DARK](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 memiliki proof yang sangat singkat yang dapat diverifikasi dengan cepat, tetapi memerlukan trusted setup. Sistem transparan menghindari trusted setup dengan konsekuensi proof yang sedikit lebih panjang atau prover yang mungkin membutuhkan waktu lebih lama untuk berjalan.

SNARK berguna ketika banyak verifier perlu memeriksa proof yang sama, seperti pada blockchain seperti Zcash: node-node yang memvalidasi tidak perlu berinteraksi dengan prover melalui beberapa putaran untuk setiap proof.

## Bagaimana zk-SNARKs digunakan di Zcash?

Zero-knowledge proof menegakkan perilaku jujur dalam suatu protokol tanpa mengungkapkan informasi apa pun. Zcash adalah blockchain publik, sehingga setiap node harus dapat memeriksa aturannya. Proof tersebut memungkinkan node memeriksa bahwa transaksi privat mengikuti aturan konsensus tanpa mempelajari hal lain tentangnya.

[Video Penjelas](https://www.youtube.com/watch?v=Kx4cIkCY2EA): dalam kuliah ini, Ariel Gabizon menjelaskan pohon komitmen note Zcash, evaluasi polinomial secara blind, dan tantangan yang disembunyikan secara homomorfik, serta bagaimana semuanya diimplementasikan di jaringan.

Baca [Halo 2 buku](https://zcash.github.io/halo2/index.html) untuk informasi lebih lanjut.

---

## Pembelajaran lanjutan

- [Audit atas Zcash: Orchard (zkSecurity, Juli 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Bibliografi Zero-Knowledge - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARK bersama Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 dan SNARK tanpa Trusted Setup - Sean Bowe di Dystopia labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Zero knowledge Proof bersama Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Proof Zero-Knowledge Interaktif - Artikel Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Kuliah 1: Pengantar dan Sejarah ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Penjelasan Sederhana tentang Sirkuit Aritmetika - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [Skalabilitas Itu Membosankan, Privasi Sudah Mati: ZK-Proofs, untuk Apa Gunanya?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Halaman terkait

- [Halo](/zcash-tech/halo) - sistem proof di balik Orchard, tanpa trusted setup
- [Pool Terlindungi](/using-zcash/shielded-pools) - bagaimana pool menggunakan proof tersebut
- [Ironwood](/zcash-tech/ironwood) - mengapa Orchard kini bersifat spend-only
- [Sapling](/zcash-tech/sapling) - pool Groth16 dan ceremony setup-nya
- [Keamanan Pasca-Kuantum di Zcash](/zcash-tech/post-quantum-security) - bagaimana risiko kuantum di masa depan berkaitan dengan kriptografi Zcash
- [Zcash Aset Terlindungi](/zcash-tech/zcash-shielded-assets) - aset yang diusulkan di atas protokol Orchard
- [Siapa yang Dapat Melihat Zcash Payment Anda?](/start-here/who-can-see-your-zcash-payment) - apa yang tetap publik, dan apa yang disembunyikan oleh perlindungan
