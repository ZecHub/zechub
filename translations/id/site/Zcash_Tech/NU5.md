<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 mulai aktif di mainnet Zcash pada blok 1.687.104 (31 Mei 2022 UTC).

> **Catatan historis.** Halaman ini menjelaskan NU5 sebagaimana kondisinya saat diaktifkan pada 31 Mei 2022. Peningkatan jaringan berikutnya mungkin telah mengubah aturan ini. Untuk mengetahui kondisi terkini, lihat [Peningkatan Jaringan](/start-here/network-upgrades).

NU5 (Peningkatan Jaringan 5) adalah peningkatan jaringan Zcash [keenam](../start-here/network-upgrades), yang diterapkan oleh [ZIP 252](https://zips.z.cash/zip-0252). Ini merupakan peningkatan kriptografi besar. Peningkatan ini memperkenalkan protokol pembayaran terlindungi Orchard, yang dibangun di atas sistem pembuktian Halo 2, serta Alamat Terpadu dan format transaksi versi 5 yang baru. NU5 disertakan dalam rilis v5.0.0 Electric Coin Company.zcashd zcashd kini telah dihentikan; lihat [Full Nodes](/zcash-tech/full-nodes).

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok mainnet 1.687.104, 31 Mei 2022 (UTC) |
| **Disebut juga** | Peningkatan Jaringan 5, peningkatan jaringan Zcash keenam |
| **Diterapkan oleh** | [ZIP 252](https://zips.z.cash/zip-0252), disertakan dalam zcashd 5.0.0 |
| **ID cabang konsensus** | c2d6d0b4 |
| **Perubahan utama** | Pool Orchard pada Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), Alamat Terpadu ([ZIP 316](https://zips.z.cash/zip-0316)), transaksi versi 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Trusted setup** | Tidak ada untuk Orchard |
| **Sejak Ironwood** | Orchard hanya untuk pengeluaran (NU6.3, 28 Juli 2026) |

## Mengapa ini penting

Kepercayaan terhadap pool terlindungi hanya sekuat kepercayaan terhadap setup yang membuatnya. Dua pool terlindungi pertama Zcash, yaitu Sprout dan Sapling, masing-masing memerlukan upacara trusted setup satu kali untuk menghasilkan parameter rahasianya. Jika parameter tersebut disimpan alih-alih dimusnahkan, seseorang dapat mencetak ZEC palsu tanpa diketahui siapa pun. Pool NU5 Orchard menghilangkan kekhawatiran itu dengan menggunakan sistem pembuktian Halo 2, yang tidak memerlukan upacara semacam itu.

## Trusted setup

[Orchard](../zcash-tech/orchard) adalah protokol terlindungi yang diperkenalkan oleh NU5 dan didefinisikan dalam [ZIP 224](https://zips.z.cash/zip-0224). Protokol ini dibangun di atas sistem pembuktian Halo 2, yang menggunakan teknik bernama aritmetisasi PLONKish pada siklus kurva Pallas dan Vesta. Manfaat praktisnya sederhana: Halo 2 tidak memerlukan trusted setup maupun string referensi terstruktur, sehingga tidak ada parameter rahasia yang dapat disalahgunakan.

Sprout dan Sapling sama-sama bergantung pada trusted setup. Sekelompok orang mengadakan upacara untuk membuat parameter setiap pool, dan semua orang harus percaya bahwa setidaknya satu dari mereka memusnahkan bagian rahasianya. Orchard menghilangkan asumsi tersebut. Pool yang lebih lama tetap ada setelah NU5, sehingga jaminan tanpa setup berlaku untuk dana yang Anda simpan di pool Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## Perubahan yang dibawa NU5

NU5 menggabungkan beberapa perubahan konsensus yang semuanya diaktifkan bersamaan pada blok 1.687.104.

1. Peningkatan ini menambahkan pool terlindungi Orchard (ZIP 224), yaitu protokol berbasis Halo 2 yang dijelaskan di atas.
2. Peningkatan ini menambahkan format transaksi versi 5 (ZIP 225), yaitu tata letak yang disusun ulang dengan bagian terpisah untuk data transparan, Sapling, dan data Orchard yang baru. Field Sprout dihapus, sementara format versi 4 yang lebih lama tetap valid setelah aktivasi.
3. Peningkatan ini memperkenalkan Alamat Terpadu dan viewing key terpadu (ZIP 316), yang dibahas di bagian berikutnya.
4. Peningkatan ini menerapkan ketidakmungkinan manipulasi ID transaksi (ZIP 244), yaitu cara baru untuk menghitung ID transaksi yang memisahkan tindakan yang dilakukan transaksi dari proof dan tanda tangan yang mengesahkannya.
5. Peningkatan ini menerapkan pengodean titik Jubjub kanonis (ZIP 216) untuk menghapus pengodean nonstandar dan memperketat aturan tentang apa yang dianggap sebagai transaksi valid.
6. Peningkatan ini memungkinkan penerusan transaksi versi 5 melalui jaringan peer-to-peer (ZIP 239).

NU5 juga memperbarui sejumlah ZIP yang sudah ada (32, 203, 209, 212, 213, 221, dan 401) agar mencakup pool Orchard yang baru.

## Alamat Terpadu

Sebelum NU5, setiap pool memiliki jenis alamatnya sendiri, dan pengirim harus tahu jenis alamat yang Anda inginkan. Alamat Terpadu, yang didefinisikan dalam [ZIP 316](https://zips.z.cash/zip-0316), mengubah hal itu. Satu Alamat Terpadu dapat menggabungkan receiver untuk lebih dari satu pool, sehingga dompet pengirim cukup memilih receiver terbaik yang didukungnya.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Viewing key terpadu bekerja dengan cara yang sama untuk melihat transaksi. Key ini memberi akses hanya-baca ke seluruh pool yang dicakup oleh suatu alamat. Untuk informasi lebih lanjut, lihat halaman [Viewing Keys](../zcash-tech/viewing-keys).

## Posisi NU5

NU5 menyusul peningkatan terdahulu Zcash: Overwinter, Sapling, Blossom, Heartwood, dan Canopy. Peningkatan ini diaktifkan di mainnet pada 31 Mei 2022. Siklus kurva Orchard dipilih karena mendukung rekursi, yang menjadi landasan bagi pekerjaan penskalaan selanjutnya. NU5 adalah pendahulu langsung bagi rangkaian peningkatan NU6 dan NU6.x, yang dibangun di atas pool Orchard dan kemudian memperbaikinya.

## Penjelasan Inti

Masalah trusted setup: Sprout (2016) dan Sapling (2018) masing-masing memerlukan upacara satu kali untuk menghasilkan parameter rahasia, dan keamanannya bergantung pada setidaknya satu peserta yang memusnahkan bagiannya. Jika setiap peserta diam-diam menyimpan salinan, ZEC palsu dapat dibuat. Orchard sepenuhnya menghilangkan asumsi tersebut: Halo 2 tidak menggunakan trusted setup maupun string referensi terstruktur, sehingga tidak ada rahasia yang dapat disalahgunakan.

NU5 menggabungkan beberapa perubahan konsensus yang diaktifkan bersamaan: pool Orchard (ZIP 224), format transaksi versi 5 (ZIP 225), Alamat Terpadu (ZIP 316), ketidakmungkinan manipulasi ID transaksi (ZIP 244), pengodean titik Jubjub kanonis (ZIP 216), dan penerusan transaksi v5 melalui jaringan peer-to-peer (ZIP 239). Peningkatan ini juga memperbarui ZIP 32, 203, 209, 212, 213, 221, dan 401 agar mencakup pool yang baru.

## Analogi Visual

Pool yang lebih lama seperti brankas dengan kombinasi yang dibuat dalam upacara kelompok satu kali—Anda harus percaya bahwa setiap peserta menghancurkan salinan kombinasinya. Orchard seperti brankas yang kuncinya memverifikasi ulang dirinya sendiri setiap kali digunakan: tidak ada upacara, tidak ada rahasia utama, dan tidak ada apa pun yang dapat disimpan. Alamat Terpadu seperti kartu nama yang mencantumkan setiap pintu masuk—transparan, Sapling, Orchard—dan pengunjung memilih pintu yang benar-benar dapat mereka buka.

## Pembahasan Mendalam

Halo 2 menggunakan aritmetisasi PLONKish pada siklus kurva Pallas dan Vesta—dua kurva yang saling melengkapi dan mendukung pairing, sehingga memungkinkan rekursi: proof yang memverifikasi proof lainnya. Rekursi tersebut menjadi fondasi bagi pekerjaan penskalaan Zcash selanjutnya. Tata letak transaksi v5 memisahkan bagian transparan, Sapling, dan Orchard serta menghapus field Sprout; format versi 4 yang lebih lama tetap valid setelah aktivasi. ZIP 244 menghitung ulang ID transaksi berdasarkan tindakan yang dilakukan transaksi, bukan berdasarkan proof dan tanda tangan yang mengesahkannya, sehingga menutup celah manipulasi.

## Kesalahan Umum

- **Mengira NU5 menghapus trusted setup untuk semua pool.** Hanya Orchard yang tidak memerlukan upacara; parameter Sapling masih ada, sehingga jaminan tanpa setup berlaku untuk dana yang disimpan di Orchard.
- **Menganggap alamat atau dompet lama berhenti berfungsi.** NU5 menambahkan pilihan; jenis alamat untuk tiap pool dan format transaksi v4 tetap valid.
- **Keliru membedakan Orchard dengan Halo 2.** Orchard adalah protokol/pool terlindungi; Halo 2 adalah sistem pembuktian yang digunakannya.
- **Menganggap Alamat Terpadu sebagai satu-satunya jenis alamat.** Alamat ini merupakan format tambahan yang dapat Anda gunakan jika dompet Anda mendukungnya.
- **Mengira NU5 mengubah penerbitan atau privasi yang sudah ada.** Peningkatan ini menambahkan pool dan format; ZEC yang sudah ada beserta privasinya tidak berubah.


## Perkembangan Orchard selanjutnya

Orchard berjalan selama empat tahun sebelum sebuah kelemahan ditemukan. Pada akhir Mei 2026, peneliti Taylor Hornby menemukan bug soundness dalam sirkuit Orchard: sebuah constraint yang hilang dalam satu gadget (CVE-2026-54496) dan telah ada sejak NU5. Tidak ada bukti bahwa bug tersebut pernah dieksploitasi.

1. **2 Juni 2026:** soft fork darurat menghentikan sementara transaksi Orchard.
2. **3 Juni 2026:** [NU6.2](/zcash-tech/nu6-2) memperbaiki sirkuit dan mengaktifkan kembali Orchard.
3. **28 Juli 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) menambahkan pool terlindungi baru. Orchard menjadi hanya untuk pengeluaran: nilai dapat keluar darinya, tetapi tidak ada nilai baru yang dapat masuk.

Alamat Terpadu tetap berfungsi karena Ironwood menggunakan struktur receiver yang sama dengan Orchard. Halaman [Halo](/zcash-tech/halo) membahas bug tersebut secara lebih terperinci.

## Glosarium

| Istilah | Arti sederhana |
|---|---|
| Peningkatan jaringan (NU) | Perubahan terkoordinasi pada aturan konsensus Zcash yang diaktifkan pada ketinggian blok tertentu |
| Orchard | Pool terlindungi yang diperkenalkan oleh NU5, dibangun di atas sistem pembuktian Halo 2 |
| Halo 2 | Sistem pembuktian di balik Orchard yang tidak memerlukan trusted setup |
| Trusted setup | Upacara satu kali untuk membuat parameter rahasia sebuah pool; keamanan bergantung pada kepercayaan bahwa parameter tersebut dimusnahkan |
| Alamat Terpadu | Satu alamat yang dapat menggabungkan receiver untuk lebih dari satu pool (ZIP 316) |
| ID cabang konsensus | Pengenal yang menandai kelompok aturan yang berlaku bagi suatu transaksi |

## Pertanyaan Umum

<FaqItem q="Apakah NU5 mengubah ZEC atau privasi saya?">

Tidak. NU5 menambahkan pool terlindungi dan format alamat baru. ZEC Anda yang sudah ada tidak terpengaruh, dan privasi Anda tidak berkurang. Saat itu, memindahkan dana ke Orchard memberi Anda akses ke pool yang tidak memerlukan trusted setup. Orchard tidak lagi menerima nilai baru sejak Ironwood (NU6.3), sehingga dana terlindungi yang baru masuk ke pool Ironwood.

</FaqItem>

<FaqItem q="Apa itu Orchard?">

Orchard adalah protokol terlindungi Zcash yang diperkenalkan oleh NU5. Protokol ini berjalan pada sistem pembuktian Halo 2, sehingga tidak memerlukan upacara trusted setup.

</FaqItem>

<FaqItem q="Apakah saya perlu melakukan sesuatu?">

Tidak. Dompet yang didukung akan menangani NU5 untuk Anda. Anda dapat terus menggunakan alamat lama dan mulai menggunakan Alamat Terpadu jika dompet Anda menyediakannya.

</FaqItem>

<FaqItem q="Apa itu Alamat Terpadu?">

Satu alamat yang dapat memuat receiver untuk lebih dari satu pool. Dompet pengirim memilih pool yang didukungnya, sehingga Anda tidak perlu memberikan alamat berbeda untuk setiap jenis.

</FaqItem>

<FaqItem q="Apakah NU5 menghapus trusted setup dari dana lama saya?">

Tidak secara retroaktif. Orchard tidak memerlukan trusted setup, tetapi parameter lama pool Sapling tetap ada setelah NU5. Jaminan tanpa setup berlaku untuk dana yang disimpan di pool Orchard.

</FaqItem>

<FaqItem q="Apakah format transaksi lama berhenti berfungsi?">

Tidak pada saat itu. NU5 menambahkan format versi 5, dan format versi 4 yang lebih lama tetap valid setelah aktivasi. NU7 membuat transaksi versi 4 tidak valid saat diaktifkan pada 6 November 2026 ([ZIP 259](https://zips.z.cash/zip-0259), yang menerapkan ZIP 2003).

</FaqItem>

## Uji Pemahaman Anda

**Sprout dan Sapling sama-sama memerlukan upacara trusted setup. Apa yang diubah oleh pool Orchard milik NU5, dan mengapa hal itu penting?**

Orchard dibangun di atas sistem pembuktian Halo 2, yang tidak memerlukan trusted setup maupun string referensi terstruktur. Hal itu menghilangkan risiko parameter rahasia yang tersisa digunakan untuk membuat ZEC palsu. Jaminan ini berlaku untuk dana yang disimpan di pool Orchard. Parameter Sapling yang lebih lama tetap ada setelah NU5.

## Sumber

- [ZIP 252: Penerapan Peningkatan Jaringan NU5](https://zips.z.cash/zip-0252)
- [ZIP 224: Protokol Terlindungi Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Format Transaksi Versi 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Alamat Terpadu dan Viewing Key Terpadu](https://zips.z.cash/zip-0316)
- [Peningkatan Jaringan 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: Rilis zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Lihat juga

- [Zcash Peningkatan Jaringan](../start-here/network-upgrades)
- [Pool Terlindungi](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Halaman Terkait

- [Orchard](./Orchard.md) — cara kerja protokol terlindungi yang diperkenalkan NU5
- [Halo](./Halo.md) — sistem pembuktian tanpa trusted setup di balik Orchard
- [Alamat Terpadu](./Unified_Addresses.md) — pembahasan mendalam tentang pengalamatan ZIP 316
- [Sapling](./Sapling.md) — pool terlindungi sebelumnya yang masih terikat pada upacara trusted setup-nya
- [NU6](./NU6.md) — peningkatan berikutnya yang dibangun di atas pool Orchard
- [zk_SNARKS](./zk_SNARKS.md) — teknologi zero-knowledge yang mendasarinya

---

Seri: [Indeks Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [Canopy](../zcash-tech/canopy) · Berikutnya: [NU6](../zcash-tech/nu6)
