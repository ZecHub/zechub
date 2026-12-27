<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Jalan Menuju ZEC Privat yang Aman terhadap Komputer Kuantum, Dijelaskan dengan Sederhana

*Dari gembok baru menuju rumah baru*

> **Per 20 Des:** NU8 aktif di Mainnet sejak 17 Des 2026 (blok 3.685.000). Ironwood telah aktif sejak Juli 2026. Tachyon masih berupa proposal. Pengerjaan solusi pascakuantum sedang berlangsung.

## Ringkasan

- Komputer kuantum suatu hari dapat memecahkan kriptografi yang melindungi aset digital kita. Zcash telah mengantisipasi hal itu.
- **Selesai:** NU8 memperkenalkan **Bonsai** (skema tanda tangan yang tahan terhadap kuantum) untuk ZEC transparan. Sapling kini hanya dapat digunakan untuk penarikan. Ironwood (pool privat yang baru) memungkinkan pemulihan dana jika terjadi pemecahan kriptografi oleh komputer kuantum.
- **Berikutnya:** menambahkan privasi pascakuantum pada pembayaran terlindungi dan meluncurkan pool terlindungi pascakuantum yang baru. Roadmap ZODL mencakup kedua langkah ini, dan [ZIP 219](https://zips.z.cash/zip-0219) mengacu pada pool yang baru.
- **Tachyon** berfokus pada peningkatan skalabilitas Zcash dan penyediaan privasi pascakuantum penuh.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Untuk siapa panduan ini

Panduan ini ditujukan bagi pemegang ZEC yang pernah mendengar tentang Ironwood, Tachyon, Bonsai, dan pembaruan pascakuantum, tetapi belum yakin bagaimana semuanya saling berkaitan.

<br/>

## Masalahnya dalam satu gambaran

Sebagai ilustrasi: bayangkan koin Anda sebagai barang berharga di dalam rumah yang terkunci (kriptografi kurva eliptik). Komputer kuantum yang cukup kuat dapat membobol gembok tersebut, jadi kita perlu melakukan peningkatan.

Masalah utamanya adalah pencurian, pemalsuan, dan terbukanya informasi pembayaran privat. Masing-masing ditangani secara terpisah dan memerlukan sejumlah pembaruan.

<br/>

## Kondisi saat ini

### ZEC transparan: Bonsai (aktif)

NU8 memperkenalkan jenis alamat transparan yang baru. Koin yang dikirim ke alamat ini dilindungi oleh **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), sebuah skema tanda tangan berbasis hash. Penggunaan Bonsai bersifat opsional. Alamat lama tetap berfungsi; Anda hanya mendapat perlindungan tambahan jika memindahkan koin ke alamat Bonsai dan dompet Anda mendukungnya. Untuk informasi lebih lanjut, lihat pengumuman [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: hanya dapat digunakan untuk penarikan (aktif)

Setelah NU8, Anda tidak dapat menambahkan koin baru ke pool Sapling, tetapi Anda masih dapat membelanjakan dan menarik koin Sapling yang sudah ada ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: pool yang dapat dipulihkan (aktif)

Ironwood adalah pool terlindungi ke-4 milik Zcash dan memungkinkan pemulihan dana jika terjadi pemecahan kriptografi oleh komputer kuantum melalui protokol pemulihan ([ZIP 2005](https://zips.z.cash/zip-2005)). Pada dasarnya, ini adalah cadangan yang aman.

Dua catatan dari ZIP 2005:
- Ironwood saja tidak membuat protokol ini aman terhadap komputer kuantum. Ini hanya satu langkah menuju tujuan tersebut.
- Spesifikasinya masih sangat luas dan sejumlah keputusan desain belum ditetapkan.

Anda tidak dapat memulihkan dana di Sprout, Sapling, atau Orchard dengan metode tersebut. Rencananya adalah memindahkan dana itu ke Ironwood.

<br/>

## Langkah selanjutnya

### Tiga tahap

ZODL menguraikan transisi ini sebagai rangkaian peningkatan jaringan ([Zcash menuju Keamanan Pascakuantum](https://forum.zcashcommunity.com/t/59915)):

1. **Penguatan.** Menambahkan tanda tangan pascakuantum ke transaksi transparan, menghentikan pool terlindungi lama, dan bersiap untuk peningkatan lebih lanjut. NU8 adalah bagian dari tahap ini ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Privasi.** Enkripsi pascakuantum untuk transaksi terlindungi yang baru.
3. **Protokol terlindungi pascakuantum.** Pool terlindungi baru yang diluncurkan dengan keamanan dan privasi sebagai fokus utamanya. [ZIP 219](https://zips.z.cash/zip-0219) menyebut Ironwood lalu Tachyon sebagai langkah menuju tujuan tersebut.

Rincian dan jadwalnya masih perlu ditetapkan, sehingga belum ada tanggal yang tersedia saat ini.

### Peran Tachyon

Tachyon (tim Sean Bowe) berfokus pada peningkatan skalabilitas Zcash. Caranya dengan mengurangi ukuran transaksi hingga 100 kali lipat dan mencegah validator harus menangani state yang terus membesar. Privasi pascakuantum penuh adalah manfaat lainnya ([Proyek Tachyon](https://tachyon.z.cash/)). Proyek ini juga memperkenalkan cara baru bagi dompet untuk melakukan sinkronisasi dengan blockchain (sinkronisasi oblivious; lihat tulisan [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Informasi lebih lanjut tentang aspek skalabilitas tersedia di halaman [Proyek Tachyon](/zcash-tech/project-tachyon).

<br/>

## Yang perlu Anda lakukan

1. Jika Anda memiliki koin di pool Sapling, pindahkan koin tersebut ke Ironwood menggunakan alat migrasi dompet. Sebaiknya lakukan secara bertahap, karena memindahkan semuanya sekaligus berpotensi mengungkap lebih banyak informasi.
2. Tunggu hingga dompet Anda mendukung fitur yang diperlukan untuk koin transparan. Selalu periksa kompatibilitas dompet sebelum melakukan perubahan.

<br/>

## Kesalahan umum

- **"NU8 telah membuat semua ZEC privat aman terhadap komputer kuantum."** NU8 hanya mencakup bagian transparan. Bagian terlindungi akan ditangani kemudian.
- **"Ironwood dan Tachyon adalah hal yang sama."** Ironwood telah berjalan sejak Juli 2026. Tachyon adalah proposal terpisah tentang skalabilitas.
- **"Dapat dipulihkan berarti aman terhadap komputer kuantum."** Artinya hanya dana Anda dapat dipulihkan. ZIP 2005 menjelaskan dengan tegas bahwa Ironwood saja tidaklah cukup.
- **"Saya harus memindahkan semuanya sekarang."** Anda tidak perlu terburu-buru dan tidak perlu memindahkan semua dana sekaligus. Anda dapat terus membelanjakan koin lama dan memindahkannya kapan saja menggunakan alat dompet Anda.

<br/>

## Glosarium

| Istilah | Arti sederhana |
|---|---|
| Post-quantum | Dirancang agar tetap aman bahkan dari komputer kuantum |
| Bonsai | Tanda tangan berbasis hash yang melindungi alamat transparan baru (ZIP 274) |
| Ironwood | Pool terlindungi terbaru, dengan catatan yang dapat dipulihkan setelah terjadi pemecahan kriptografi oleh komputer kuantum (ZIP 2005) |
| Sapling | Pool terlindungi yang lebih lama dan kini hanya dapat digunakan untuk penarikan |
| Tachyon | Rancangan skalabilitas yang diusulkan untuk Zcash, dengan privasi pascakuantum sebagai efek samping |
| Oblivious synchronization | Cara baru bagi dompet untuk melakukan sinkronisasi dengan chain, yang digunakan oleh Tachyon |
| Recovery protocol | Protokol mendatang untuk memulihkan dana dari catatan Ironwood setelah terjadi pemecahan kriptografi oleh komputer kuantum |

<br/>

## Sumber

- [ZIP 2005: IronwoodKemampuan Pemulihan Kuantum](https://zips.z.cash/zip-2005)
- [ZIP 219: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280: Penerapan Peningkatan Jaringan NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, Skema Tanda Tangan Transparan Pascakuantum](https://zips.z.cash/zip-0274)
- [Zcash Forum Komunitas: Transisi Zcash Menuju Keamanan Pascakuantum (ZODL, 4 Des 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Forum Komunitas: NU8 telah aktif (Zcash Foundation, 17 Des 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Forum Komunitas: Rekayasa di Balik Ironwood dan Seterusnya (17 Des 2026)](https://forum.zcashcommunity.com/t/60255)
- [Proyek Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Meningkatkan Skalabilitas Zcash dengan Sinkronisasi Oblivious (2 Apr 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Halaman terkait

- [NU8, Dijelaskan dengan Sederhana](/zcash-tech/nu8)
- [Bonsai, Dijelaskan dengan Sederhana](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Proyek Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum)
- [Keamanan Pascakuantum](/zcash-tech/post-quantum-security)

_Ditulis oleh [Olly Okeev](https://x.com/OllyOkeev) untuk ZecHub._
