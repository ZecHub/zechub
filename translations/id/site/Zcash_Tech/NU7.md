<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sunting Halaman"/>
</a>

# NU7

NU7 diaktifkan di Zcash Mainnet pada blok 3,543,405 tanggal 6 November 2026 (02:34 UTC; malam tanggal 5 November di zona waktu AS), dan telah aktif sejak saat itu.

> **Catatan historis.** Halaman ini menjelaskan NU7 sebagaimana kondisinya saat diaktifkan pada 6 November 2026. Peningkatan jaringan berikutnya mungkin telah mengubah aturan ini. Untuk kondisi terkini, lihat [Indeks Peningkatan Jaringan](/start-here/network-upgrades).

NU7 adalah Zcash [peningkatan jaringan](../start-here/network-upgrades), yang diterapkan melalui [ZIP 259](https://zips.z.cash/zip-0259). Peningkatan ini memangkas jeda antarblok dari 75 detik menjadi 25 detik, membatasi jumlah tindakan terlindungi yang dapat dimuat dalam satu blok, mulai mengeluarkan 60% biaya transaksi dari peredaran agar dapat diterbitkan kembali kepada penambang di masa mendatang, serta menjadikan transaksi versi 4 tidak valid sehingga menghentikan pool Sprout yang lama. Peningkatan ini tidak memperkenalkan format transaksi baru. ID cabang konsensusnya adalah `0x77190ad9`.

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok Mainnet 3,543,405, 6 November 2026, 02:34 UTC. Testnet: blok 4,465,026, 4 Oktober 2026 |
| **Diterapkan melalui** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID cabang konsensus** | 77190ad9 |
| **Perubahan utama** | Blok 25 detik ([ZIP 218](https://zips.z.cash/zip-0218)), batas tindakan terlindungi, Mekanisme Keberlanjutan Jaringan ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transaksi versi 4 tidak diizinkan ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subsidi blok** | 0.52083333 ZEC per blok, turun dari 1.5625. Sekitar 1,800 ZEC tetap diterbitkan setiap hari |
| **Biaya** | 60% biaya dari setiap blok keluar dari peredaran dan diterbitkan kembali kepada penambang mulai blok 8,939,664 (diperkirakan sekitar Februari 2031) |
| **Sprout** | Tidak dapat dibelanjakan karena hanya transaksi versi 4 yang dapat membelanjakannya |
| **Perangkat lunak** | Zebra 7.0.0 atau yang lebih baru. Tidak ada rilis zcashd dengan dukungan NU7 |

## Mengapa ini penting

Sebelum NU7, Anda menunggu rata-rata 75 detik untuk konfirmasi pertama, yang terlalu lama untuk kasir toko, setoran ke exchange, atau swap lintas chain. NU7 memangkas waktu itu menjadi sekitar 25 detik tanpa menerbitkan lebih banyak ZEC: imbalan per blok dipangkas menjadi sepertiganya sehingga penerbitan harian tetap sama. Ini juga peningkatan pertama yang menambahkan mekanisme untuk membiayai keamanan jaringan setelah imbalan blok menyusut.

Baru mengenal Zcash? Mulailah dengan [Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash) dan [Pool Terlindungi](../using-zcash/shielded-pools), lalu kembali ke sini.

## Analogi visual

Bayangkan chain sebagai jalur kereta. Sebelum NU7, kereta berangkat setiap 75 detik dan dapat membawa penumpang sebanyak yang muat dalam 2 MB. NU7 menjalankan kereta setiap 25 detik, membayar setiap masinis sepertiga tarif lama sehingga jumlah harian tetap sama, dan membatasi jumlah penumpang terberat (tindakan terlindungi) yang dapat naik ke satu kereta agar pemeriksaan setiap kereta tidak memakan waktu terlalu lama.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Perubahan yang dibuat NU7

### Jarak target blok 25 detik (ZIP 218)

- Penyesuaian kesulitan kini menargetkan satu blok setiap **25 detik**, bukan 75 detik, sehingga blok tiba tiga kali lebih sering.
- Subsidi blok dibagi tiga: **0.52083333 ZEC** per blok pada periode halving saat ini (sebelumnya 1.5625 ZEC). Penerbitan harian tetap sekitar 1,800 ZEC (3,456 blok per hari, bukan 1,152).
- Halving tetap terjadi setiap empat tahun. Karena blok lebih cepat, halving berikutnya bergeser ke blok **6,132,390**, diperkirakan sekitar akhir November 2028 dengan jeda 25 detik (ZIP 259).
- Jendela rata-rata kesulitan bertambah dari 17 menjadi **102 blok**, sehingga penyesuaian tetap mengacu pada rentang waktu yang serupa.
- Kedaluwarsa transaksi bawaan bertambah dari 40 menjadi **120 blok**, sehingga tetap sekitar 50 menit.

### Batas tindakan terlindungi (ZIP 218)

Setiap blok kini memiliki anggaran bersama dan batas per pool:

| Batas | Per blok |
|---|---|
| Semua tindakan terlindungi di seluruh pool | 330 |
| Tindakan Orchard | 330 |
| Tindakan Ironwood | 330 |
| Input + output Sapling | 300 |
| Sprout JoinSplits | tidak diizinkan |

Sebelum NU7, satu blok penuh berukuran 2 MB dapat memuat sekitar 617 tindakan Orchard atau Ironwood, atau sekitar 2,107 output Sapling, tanpa batas per pool. ZIP 218 menetapkan batas baru agar, meskipun jumlah blok menjadi tiga kali lipat, beban terburuk bagi node dan sinkronisasi dompet lebih rendah daripada sebelumnya (misalnya, bandwidth sinkronisasi terlindungi light client maksimum turun dari sekitar 271 menjadi 169 MB per hari), sementara throughput protokol Orchard meningkat lebih dari dua kali lipat (sekitar 2.9 menjadi 6.6 transaksi per detik untuk transaksi dengan 2 tindakan).

### Mekanisme Keberlanjutan Jaringan (ZIP 235 + ZIP 237)

- **Pengeluaran biaya (ZIP 235):** 60% biaya transaksi di setiap blok dikeluarkan dari peredaran; 40% sisanya diberikan kepada penambang seperti sebelumnya. Tidak seperti pembakaran, ZEC yang dikeluarkan tetap dicatat agar dapat diterbitkan kembali kelak.
- **Penerbitan kembali (ZIP 237):** ZEC yang dikeluarkan disimpan dalam status konsensus publik bernama Saldo Nilai NSM. Nilainya berasal dari NU7, dari dana yang sebelumnya tidak diklaim oleh penambang. Mulai blok **8,939,664** (diperkirakan sekitar Februari 2031), setiap blok menerbitkan sebagian tetap dari saldo tersebut di atas penerbitan normal berdasarkan jadwal halving.
- Batas pasokan tidak bertambah. Saat saldo menjadi nol, penerbitan tepat mengikuti jadwal halving lama.
- NU7 **tidak** menerapkan [ZIP 233](https://zips.z.cash/zip-0233) (pengeluaran sukarela oleh pengguna) atau [ZIP 234](https://zips.z.cash/zip-0234) (mengganti halving dengan kurva yang mulus). Jajak pendapat pemegang koin memilih rancangan yang mempertahankan halving dalam ZIP 237.
- Rinciannya (saldo awal 368.58 ZEC, pecahan penerbitan kembali per blok, alasan dimulai pada blok 8,939,664) tersedia di halaman [Mekanisme Keberlanjutan Jaringan](./Network_Sustainability_Mechanism.md).

### Transaksi versi 4 tidak diizinkan (ZIP 2003)

- Mulai NU7, setiap transaksi versi 4 tidak valid: bukan hanya transfer Sprout, tetapi juga transaksi khusus transparan dan transaksi Sapling yang dibuat dalam format v4. Transaksi versi 5 (NU5) dan versi 6 ([Ironwood](../zcash-tech/ironwood)) tidak berubah.
- Transfer Sprout hanya tersedia dalam format v4, sehingga pool [Sprout](../zcash-tech/sprout) tidak dapat lagi dibelanjakan. Lihat [Memulihkan Dana](../using-zcash/recovering-funds).

### Perubahan kecil

- Revisi aturan dana pengembangan agar aliran pendanaan berfungsi dengan blok 25 detik (Revisi 2 [ZIP 207](https://zips.z.cash/zip-0207), Revisi 3 [ZIP 214](https://zips.z.cash/zip-0214)), serta pembaruan daftar alamat aliran pendanaan ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node NU7 mengiklankan versi protokol jaringan **170190** di Mainnet dan memutus koneksi peer lama setelah aktivasi.

## Hal yang tidak dilakukan NU7

- **Tidak ada format transaksi baru.** NU7 sengaja menghindari migrasi dompet dan parser tambahan segera setelah Ironwood memperkenalkan transaksi v6.
- **Tidak mengubah batas pasokan atau ritme halving empat tahunan.**
- **Tidak mengubah masa pematangan coinbase.** Koin hasil penambangan tetap memerlukan 100 blok sebelum dapat dibelanjakan (kini sekitar 42 menit, bukan sekitar 2 jam).
- **Tidak ada pool terlindungi baru.** Ironwood (NU6.3) tetap menjadi pool terbaru; Orchard tetap hanya untuk pembelanjaan, seperti sejak Ironwood.

## Tindakan yang perlu dilakukan setiap kelompok

- **Operator node:** jalankan [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) atau yang lebih baru. Zebra 7 memindahkan basis datanya dari format v28 ke v29 saat pertama kali dijalankan, dan Zebra 6.x tidak dapat membaca v29, jadi cadangkan `state/v28` sebelum melakukan peningkatan. `zcashd` tidak memiliki rilis NU7 (rilis terbarunya adalah 6.20.0, dari Juni 2026); panduan migrasi API [zcashdZebra book](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) memetakan setiap RPC `zcashd` ke Zebra, [Zallet](../zcash-tech/zallet) atau penggantinya. Lihat [Full Nodes](../zcash-tech/full-nodes) dan panduan [Hardened Zebra](../guides/hardened-zebrad).
- **Dompet:** hentikan pembuatan transaksi v4, gunakan masa kedaluwarsa default 120 blok, pertahankan kedalaman anchor 3 blok (kini sekitar 1,25 menit), dan patuhi batas tindakan per blok. Transaksi yang dengan sendirinya melanggar batas tidak akan pernah dapat ditambang.
- **Pengguna dompet perangkat keras:** perangkat penandatanganan juga memerlukan dukungan NU7, bukan hanya aplikasi ponsel atau desktop. Keystone tidak dapat menandatangani transaksi Zcash setelah aktivasi hingga firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 November 2026); lihat panduan [Keystone](../guides/keystone-zashi).
- **Exchange dan layanan pembayaran:** konfirmasi kini memerlukan waktu 25 detik, sehingga jumlah konfirmasi yang sama mencakup sepertiga dari waktu sebelumnya. Periksa kembali jumlah konfirmasi setoran berdasarkan waktu dan keamanan yang benar-benar Anda inginkan, alih-alih mempertahankan jumlah lama karena kebiasaan.
- **Penambang dan pool:** perangkat lunak penambangan dan template harus menggunakan subsidi baru, pembagian biaya, dan batas tindakan; blok yang dibuat berdasarkan aturan lama akan ditolak.

## Kesalahan umum

- **"Node lama saya masih berjalan, berarti tidak masalah."** Khusus untuk NU7, ZIP 259 menghapus aturan biasa yang membuat perangkat lunak sebelum peningkatan berhenti sendiri sebelum aktivasi. Zebra 6.x atau node `zcashd` dapat tetap aktif dengan aturan lama dan diam-diam terpisah dari chain yang sebenarnya. Pastikan node Anda melaporkan ketinggian di atas 3,543,405 dan cocok dengan penjelajah blok.
- **"Blok yang lebih cepat berarti lebih banyak ZEC yang diterbitkan."** Tidak. Subsidi per blok turun menjadi sepertiganya sehingga penerbitan harian tidak berubah.
- **"60% biaya dibakar selamanya."** Tidak. Biaya tersebut dikeluarkan, lalu diterbitkan kembali kepada penambang oleh NSM; batas pasokan tidak berubah.
- **"Perubahan v4 hanya berdampak pada pengguna Sprout."** Dompet atau skrip apa pun yang masih menghasilkan transaksi v4, termasuk transaksi khusus transparan dan transaksi Sapling, berhenti berfungsi. Transaksi v4 yang masih menunggu menjadi tidak valid saat aktivasi, dan menandatanganinya kembali saja tidak dapat membuatnya valid.
- **"Pengaturan jumlah blok tetap sama."** Semua hal yang diukur dalam blok (konfirmasi, kedaluwarsa, waktu penguncian, batas waktu) kini berlalu tiga kali lebih cepat dalam waktu nyata.

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| Jarak target blok | Waktu rata-rata antarblok yang ditargetkan oleh penyesuaian kesulitan: 25 detik sejak NU7 |
| Subsidi blok | ZEC baru yang dibuat di setiap blok dan dibagi antara penambang dan aliran dana pengembangan |
| Tindakan terlindungi | Satu unit pekerjaan terlindungi dalam transaksi (tindakan Orchard atau Ironwood, atau input atau output Sapling) |
| Mekanisme Keberlanjutan Jaringan (NSM) | Aturan yang mengeluarkan sebagian biaya dari peredaran dan menerbitkannya kembali kepada penambang di masa mendatang |
| Saldo Nilai NSM | Jumlah kumulatif publik ZEC yang dikeluarkan dari peredaran dan menunggu untuk diterbitkan kembali |
| Transaksi versi 4 | Format transaksi dari Sapling, yang dijadikan tidak valid oleh NU7; v5 dan v6 tetap valid |
| ID cabang konsensus | Angka yang mengidentifikasi sekumpulan aturan konsensus; tanda tangan mengikatnya, sehingga transaksi yang ditandatangani untuk aturan lama tidak valid menurut aturan baru |

## Pertanyaan umum

<FaqItem q="Kapan NU7 diaktifkan?">

Di blok Mainnet 3,543,405 pada 6 November 2026 pukul 02:34 UTC. Testnet diaktifkan lebih awal, pada blok 4,465,026 tanggal 4 Oktober 2026.

</FaqItem>

<FaqItem q="Apakah imbalan blok berubah?">

Per blok, ya: 0.52083333 ZEC, bukan 1.5625 ZEC. Per hari, tidak: sekitar 1,800 ZEC dalam kedua kondisi.

</FaqItem>

<FaqItem q="Apakah Sprout ZEC saya hilang?">

Dana itu tidak dapat lagi dipindahkan karena pembelanjaan Sprout memerlukan transaksi v4 dan transaksi tersebut kini tidak valid. Lihat [Memulihkan Dana](../using-zcash/recovering-funds) untuk mengetahui dampaknya dalam praktik.

</FaqItem>

<FaqItem q="Apakah saya perlu dompet baru?">

Anda memerlukan versi dompet yang mendukung NU7. Halaman [Dompet](../using-zcash/wallets) milik ZecHub menunjukkan dompet mana yang kompatibel dengan NU7.

</FaqItem>

<FaqItem q="Kapan penerbitan kembali biaya dimulai?">

Di blok 8,939,664 pada Mainnet, diperkirakan sekitar Februari 2031 jika rata-rata jeda blok tetap 25 detik.

</FaqItem>

<FaqItem q="Mengapa NU7 melewatkan format transaksi baru?">

Untuk menghindari migrasi kedua bagi dompet dan parser segera setelah format v6 Ironwood, dan karena pembagian biaya dihitung per blok sehingga kolom transaksi baru tidak diperlukan.

</FaqItem>

## Uji pemahaman Anda

1. Mengapa penerbitan harian ZEC tetap sama setelah NU7?
2. Apa yang terjadi pada 60% biaya yang dikeluarkan dari peredaran?
3. Mengapa dana Sprout tidak dapat dibelanjakan setelah NU7?
4. Mengapa node yang tidak pernah ditingkatkan sangat berisiko dalam peningkatan ini?

**Jawaban:** (1) subsidi per blok dipangkas menjadi sepertiganya, sementara blok menjadi tiga kali lebih sering; (2) dana masuk ke Saldo Nilai NSM dan diterbitkan kembali kepada penambang mulai blok 8,939,664; (3) pembelanjaan Sprout hanya tersedia dalam format v4, yang dinyatakan tidak valid oleh NU7; (4) ZIP 259 menghapus penghentian otomatis sehingga node lama dapat terus berjalan di chain yang salah.

## Sumber

- [ZIP 259: Penerapan Peningkatan Jaringan NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Jarak Target Blok 25 Detik](https://zips.z.cash/zip-0218)
- [ZIP 235: Mengeluarkan 60% Biaya Transaksi dari Peredaran](https://zips.z.cash/zip-0235)
- [ZIP 237: Mekanisme Keberlanjutan Jaringan: Penerbitan yang Mempertahankan Halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Melarang transaksi versi 4](https://zips.z.cash/zip-2003)
- [Zebra Catatan rilis 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Forum Komunitas: Linimasa NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Halaman terkait

| Halaman | Hubungannya |
|---|---|
| [Ironwood](./Ironwood.md) | peningkatan sebelumnya dalam rangkaian ini, yang memperkenalkan transaksi v6 |
| [Perubahan Sebenarnya dari Blok 25 Detik](../research/what-25-second-blocks-actually-change) | ulasan lebih mendalam tentang waktu blok yang lebih cepat |
| [Mekanisme Keberlanjutan Jaringan](./Network_Sustainability_Mechanism.md) | cara kerja pengeluaran dan penerbitan kembali biaya yang diaktifkan oleh NU7, beserta rinciannya |
| [Sprout](./Sprout.md) | pool yang dihentikan oleh NU7 |
| [Memulihkan Dana](../using-zcash/recovering-funds) | arti pembekuan Sprout bagi dana lama |
| [Transaksi](../using-zcash/transactions) | kedaluwarsa dan konfirmasi setelah NU7 |

---

---

Seri: indeks [Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [Ironwood](../zcash-tech/ironwood)
