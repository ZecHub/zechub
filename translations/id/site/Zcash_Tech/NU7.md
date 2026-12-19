<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 diaktifkan di Mainnet Zcash pada blok 3.543.405 tanggal 6 November 2026 (02.34 UTC; malam 5 November di zona waktu AS), dan telah aktif sejak saat itu.

> **Catatan historis.** Halaman ini menjelaskan NU7 sebagaimana kondisinya saat diaktifkan pada 6 November 2026. Peningkatan jaringan yang lebih baru mungkin telah mengubah aturan ini. Untuk mengetahui kondisi terkini, lihat [Peningkatan Jaringan](/start-here/network-upgrades).

NU7 adalah Zcash [peningkatan jaringan](../start-here/network-upgrades), yang diterapkan oleh [ZIP 259](https://zips.z.cash/zip-0259). Peningkatan ini memangkas waktu antarblok dari 75 detik menjadi 25 detik, membatasi jumlah tindakan terlindungi yang dapat dimuat dalam satu blok, mulai mengeluarkan 60% biaya transaksi dari peredaran agar dapat diterbitkan kembali kepada penambang di masa mendatang, serta membuat transaksi versi 4 tidak valid, sehingga menghentikan pool Sprout lama. Peningkatan ini tidak memperkenalkan format transaksi baru. ID cabang konsensusnya adalah `0x77190ad9`.

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok Mainnet 3,543,405, 6 November 2026, 02:34 UTC. Testnet: blok 4,465,026, 4 Oktober 2026 |
| **Diterapkan oleh** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID cabang konsensus** | 77190ad9 |
| **Perubahan utama** | Blok 25 detik ([ZIP 218](https://zips.z.cash/zip-0218)), batas tindakan terlindungi, Mekanisme Keberlanjutan Jaringan ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transaksi versi 4 tidak diizinkan ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subsidi blok** | 0.52083333 ZEC per blok, turun dari 1.5625. Sekitar 1,800 ZEC tetap diterbitkan setiap hari |
| **Biaya** | 60% biaya setiap blok keluar dari peredaran dan diterbitkan kembali kepada penambang mulai blok 8,939,664 (diproyeksikan sekitar Februari 2031) |
| **Sprout** | Tidak dapat dibelanjakan, karena hanya transaksi versi 4 yang dapat membelanjakannya |
| **Perangkat lunak** | Zebra 7.0.0 atau yang lebih baru. Tidak ada rilis zcashd yang mendukung NU7 |

## Mengapa ini penting

Sebelum NU7, Anda menunggu rata-rata 75 detik untuk mendapatkan konfirmasi pertama, waktu yang lambat untuk kasir toko, deposit exchange, atau swap lintas chain. NU7 memangkas waktu itu menjadi sekitar 25 detik tanpa mencetak lebih banyak ZEC: imbalan per blok dikurangi menjadi sepertiganya, sehingga penerbitan harian tetap sama. Ini juga merupakan peningkatan pertama yang menambahkan mekanisme untuk membiayai keamanan jaringan setelah imbalan blok menyusut.

Baru mengenal Zcash? Mulailah dengan [Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash) dan [Pool Terlindungi](../using-zcash/shielded-pools), lalu kembali ke sini.

## Analogi visual

Bayangkan chain sebagai jalur kereta. Sebelum NU7, kereta berangkat setiap 75 detik dan dapat mengangkut penumpang sebanyak yang muat dalam 2 MB. NU7 menjalankan kereta setiap 25 detik, membayar setiap masinis sepertiga dari tarif lama sehingga total harian tetap sama, dan membatasi jumlah penumpang terberat (tindakan terlindungi) yang dapat naik ke satu kereta, agar pemeriksaan satu kereta tidak memakan waktu terlalu lama.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Perubahan yang dibuat NU7

### Target jarak antarblok 25 detik (ZIP 218)

- Penyesuaian kesulitan kini menargetkan satu blok setiap **25 detik**, bukan 75 detik, sehingga blok tiba tiga kali lebih sering.
- Subsidi blok dibagi tiga: **0.52083333 ZEC** per blok pada periode halving saat ini (sebelumnya 1.5625 ZEC). Penerbitan harian tetap sekitar 1,800 ZEC (3,456 blok per hari, bukan 1,152).
- Halving tetap berlangsung setiap empat tahun. Karena blok dihasilkan lebih cepat, halving berikutnya bergeser ke blok **6,132,390**, yang diproyeksikan terjadi sekitar akhir November 2028 dengan jarak antarblok 25 detik (ZIP 259).
- Jendela perataan kesulitan bertambah dari 17 menjadi **102 blok**, sehingga penyesuaian tetap memperhitungkan rentang waktu yang kurang lebih sama.
- Masa kedaluwarsa transaksi bawaan bertambah dari 40 menjadi **120 blok**, sehingga tetap sekitar 50 menit.

### Batas tindakan terlindungi (ZIP 218)

Setiap blok kini memiliki anggaran bersama dan batas per pool:

| Batas | Per blok |
|---|---|
| Semua tindakan terlindungi di seluruh pool | 330 |
| Tindakan Orchard | 330 |
| Tindakan Ironwood | 330 |
| Input + output Sapling | 300 |
| Sprout JoinSplits | Tidak diizinkan |

Sebelum NU7, blok 2 MB penuh dapat memuat sekitar 617 tindakan Orchard atau Ironwood, atau sekitar 2,107 output Sapling, tanpa batas per pool. ZIP 218 menetapkan batas baru agar, meskipun jumlah blok menjadi tiga kali lipat, beban terburuk bagi node dan sinkronisasi dompet lebih rendah daripada sebelumnya (misalnya, bandwidth sinkronisasi terlindungi light client maksimum turun dari sekitar 271 menjadi 169 MB per hari), sementara throughput protokol Orchard meningkat lebih dari dua kali lipat (sekitar 2.9 menjadi 6.6 transaksi per detik untuk transaksi 2 tindakan).

### Mekanisme Keberlanjutan Jaringan (ZIP 235 + ZIP 237)

- **Pengeluaran biaya dari peredaran (ZIP 235):** 60% biaya transaksi di setiap blok dikeluarkan dari peredaran; 40% sisanya diberikan kepada penambang seperti sebelumnya. Tidak seperti pembakaran, ZEC yang dikeluarkan itu dilacak agar dapat diterbitkan kembali nanti.
- **Penerbitan kembali (ZIP 237):** ZEC yang dikeluarkan disimpan dalam state konsensus publik bernama Saldo Nilai NSM. Saldo ini diisi pada NU7 dengan nilai yang tidak diklaim penambang pada masa lalu. Mulai blok **8,939,664** (diproyeksikan sekitar Februari 2031), setiap blok menerbitkan sebagian tetap dari saldo tersebut di luar jadwal halving normal.
- Batas pasokan tidak bertambah. Ketika saldo mencapai nol, penerbitan persis mengikuti jadwal halving lama.
- NU7 **tidak** menerapkan [ZIP 233](https://zips.z.cash/zip-0233) (pengeluaran secara sukarela oleh pengguna) atau [ZIP 234](https://zips.z.cash/zip-0234) (mengganti halving dengan kurva yang mulus). Jajak pendapat pemegang koin memilih desain yang mempertahankan halving dalam ZIP 237.
- Angka-angkanya (saldo awal 368.58 ZEC, fraksi penerbitan kembali per blok, dan alasan penerbitan dimulai pada blok 8,939,664) tersedia di halaman [Mekanisme Keberlanjutan Jaringan](./Network_Sustainability_Mechanism.md).

### Transaksi versi 4 tidak diizinkan (ZIP 2003)

- Mulai NU7, semua transaksi versi 4 tidak valid: bukan hanya transfer Sprout, tetapi juga transaksi khusus transparan dan Sapling yang dibuat dalam format v4. Transaksi versi 5 (NU5) dan versi 6 ([Ironwood](../zcash-tech/ironwood)) tidak berubah.
- Transfer Sprout hanya ada dalam format v4, sehingga pool [Sprout](../zcash-tech/sprout) tidak dapat lagi dibelanjakan. Lihat [Memulihkan Dana](../using-zcash/recovering-funds).

### Hal-hal kecil lainnya

- Revisi aturan dana pengembangan agar aliran pendanaan berfungsi dengan blok 25 detik ([ZIP 207](https://zips.z.cash/zip-0207) Revisi 2, [ZIP 214](https://zips.z.cash/zip-0214) Revisi 3), serta pembaruan daftar alamat aliran pendanaan ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Node NU7 mengumumkan versi protokol jaringan **170190** di Mainnet dan memutus koneksi peer lama setelah aktivasi.

## Hal yang tidak dilakukan NU7

- **Tidak ada format transaksi baru.** NU7 sengaja menghindari migrasi dompet dan parser lagi tepat setelah Ironwood memperkenalkan transaksi v6.
- **Tidak ada perubahan pada batas pasokan atau siklus halving empat tahunan.**
- **Tidak ada perubahan pada masa pematangan coinbase.** Koin hasil penambangan tetap membutuhkan 100 blok sebelum dapat dibelanjakan (kini sekitar 42 menit, bukan sekitar 2 jam).
- **Tidak ada pool terlindungi baru.** Ironwood (NU6.3) tetap menjadi pool terbaru; Orchard hanya dapat digunakan untuk membelanjakan dana, seperti sejak Ironwood.

## Hal yang perlu dilakukan setiap kelompok

- **Operator node:** jalankan [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) atau versi yang lebih baru. Zebra 7 memindahkan basis datanya dari format v28 ke v29 saat pertama kali dijalankan, dan Zebra 6.x tidak dapat membaca v29, jadi cadangkan `state/v28` sebelum melakukan peningkatan. `zcashd` tidak memiliki rilis NU7 (rilis terbarunya adalah 6.20.0, dari Juni 2026); panduan migrasi API dari buku Zebra [zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) memetakan setiap `zcashd` RPC ke Zebra, [Zallet](../zcash-tech/zallet) atau penggantinya. Lihat [Full Nodes](../zcash-tech/full-nodes) dan panduan [yang diperkuat Zebra](../guides/hardened-zebrad).
- **Dompet:** berhenti membuat transaksi v4, gunakan masa kedaluwarsa default 120 blok, pertahankan kedalaman anchor 3 blok (kini sekitar 1,25 menit), dan patuhi batas tindakan per blok. Transaksi yang dengan sendirinya melanggar batas tidak akan pernah dapat ditambang.
- **Pengguna dompet perangkat keras:** perangkat penandatanganan juga memerlukan dukungan NU7, bukan hanya aplikasi ponsel atau desktop. Keystone tidak dapat menandatangani transaksi Zcash setelah aktivasi hingga firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 November 2026); lihat panduan [Keystone](../guides/keystone-zashi).
- **Exchange dan layanan pembayaran:** konfirmasi kini memerlukan waktu 25 detik, sehingga jumlah konfirmasi yang sama mencakup sepertiga dari waktu sebelumnya. Periksa kembali jumlah konfirmasi setoran berdasarkan waktu dan keamanan yang benar-benar Anda inginkan, alih-alih mempertahankan jumlah lama karena kebiasaan.
- **Penambang dan pool:** perangkat lunak penambangan dan templat harus menggunakan subsidi baru, pembagian biaya, dan batas tindakan; blok yang dibuat berdasarkan aturan lama akan ditolak.

## Kesalahan umum

- **"Node lama saya masih berjalan, jadi tidak masalah."** Khusus untuk NU7, ZIP 259 menghapus aturan biasa yang mengharuskan perangkat lunak sebelum peningkatan berhenti sendiri sebelum aktivasi. Zebra 6.x atau node `zcashd` dapat tetap online dengan aturan lama dan diam-diam tertinggal dari chain yang sebenarnya. Pastikan node Anda melaporkan ketinggian di atas 3,543,405 dan cocok dengan penjelajah blok.
- **"Blok yang lebih cepat berarti lebih banyak ZEC yang dicetak."** Tidak. Subsidi per blok turun menjadi sepertiganya, sehingga penerbitan harian tidak berubah.
- **"60% biaya dibakar selamanya."** Tidak. Biaya tersebut dikeluarkan dari peredaran lalu diterbitkan kembali kepada penambang oleh NSM; batas pasokan tidak berubah.
- **"Hanya pengguna Sprout yang terdampak perubahan v4."** Dompet atau skrip apa pun yang masih menghasilkan transaksi v4, termasuk transaksi khusus transparan dan Sapling, berhenti berfungsi. Transaksi v4 yang tertunda menjadi tidak valid saat aktivasi, dan menandatanganinya ulang saja tidak akan membuatnya valid.
- **"Pengaturan berdasarkan jumlah blok tetap berlaku."** Apa pun yang diukur dalam blok (konfirmasi, masa kedaluwarsa, waktu penguncian, batas waktu) kini berlalu tiga kali lebih cepat dalam waktu nyata.

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| Target jarak antarblok | Rata-rata waktu antarblok yang ditargetkan oleh penyesuaian kesulitan: 25 detik sejak NU7 |
| Subsidi blok | ZEC baru yang dibuat di setiap blok, dibagikan antara penambang dan aliran dana pengembangan |
| Tindakan terlindungi | Satu unit pekerjaan terlindungi dalam transaksi (tindakan Orchard atau Ironwood, atau input maupun output Sapling) |
| Mekanisme Keberlanjutan Jaringan (NSM) | Aturan yang mengeluarkan sebagian biaya dari peredaran dan menerbitkannya kembali kepada penambang di masa mendatang |
| Saldo Nilai NSM | Jumlah kumulatif publik ZEC yang dikeluarkan dari peredaran dan menunggu untuk diterbitkan kembali |
| Transaksi versi 4 | Format transaksi dari Sapling, yang dibuat tidak valid oleh NU7; v5 dan v6 tetap valid |
| ID cabang konsensus | Angka yang mengidentifikasi sekumpulan aturan konsensus; tanda tangan mengikat transaksi pada ID ini, sehingga transaksi yang ditandatangani berdasarkan aturan lama tidak valid berdasarkan aturan baru |

## Pertanyaan umum

<FaqItem q="When did NU7 activate?">

Di blok Mainnet 3,543,405 pada 6 November 2026 pukul 02:34 UTC. Testnet diaktifkan lebih awal, di blok 4,465,026 pada 4 Oktober 2026.

</FaqItem>

<FaqItem q="Did the block reward change?">

Per blok, ya: 0.52083333 ZEC, bukan 1.5625 ZEC. Per hari, tidak: sekitar 1,800 ZEC dalam kedua kondisi.

</FaqItem>

<FaqItem q="Is my Sprout ZEC gone?">

Dana tersebut tidak dapat lagi dipindahkan, karena pembelanjaan Sprout memerlukan transaksi v4 dan transaksi tersebut kini tidak valid. Lihat [Memulihkan Dana](../using-zcash/recovering-funds) untuk mengetahui dampaknya dalam praktik.

</FaqItem>

<FaqItem q="Do I need a new wallet?">

Anda memerlukan versi dompet yang mendukung NU7. Halaman [Dompet](../using-zcash/wallets) milik ZecHub menunjukkan dompet mana yang kompatibel dengan NU7.

</FaqItem>

<FaqItem q="When does fee reissuance start?">

Di blok 8,939,664 pada Mainnet, yang diproyeksikan terjadi sekitar Februari 2031 jika rata-rata jarak antarblok tetap 25 detik.

</FaqItem>

<FaqItem q="Why did NU7 skip a new transaction format?">

Untuk menghindari migrasi kedua bagi dompet dan parser tepat setelah format v6 Ironwood, serta karena pembagian biaya dihitung per blok sehingga tidak diperlukan field transaksi baru.

</FaqItem>

## Uji pemahaman Anda

1. Mengapa penerbitan harian ZEC tetap sama setelah NU7?
2. Apa yang terjadi pada 60% biaya yang dikeluarkan dari peredaran?
3. Mengapa dana Sprout tidak dapat dibelanjakan setelah NU7?
4. Mengapa node yang tidak pernah ditingkatkan sangat berisiko dalam peningkatan ini?

**Jawaban:** (1) subsidi per blok dikurangi menjadi sepertiganya, sementara blok menjadi tiga kali lebih sering; (2) biaya tersebut masuk ke Saldo Nilai NSM dan diterbitkan kembali kepada penambang mulai blok 8,939,664; (3) pembelanjaan Sprout hanya ada dalam format v4, yang dibuat tidak valid oleh NU7; (4) ZIP 259 menghapus penghentian otomatis, sehingga node lama dapat terus berjalan di chain yang salah.

## Sumber

- [ZIP 259: Penerapan Peningkatan Jaringan NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Target Jarak Antarblok 25 Detik](https://zips.z.cash/zip-0218)
- [ZIP 235: Mengeluarkan 60% Biaya Transaksi dari Peredaran](https://zips.z.cash/zip-0235)
- [ZIP 237: Mekanisme Keberlanjutan Jaringan: Penerbitan yang Mempertahankan Halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Melarang transaksi versi 4](https://zips.z.cash/zip-2003)
- [Zebra Catatan rilis 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Forum Komunitas: Linimasa NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Halaman Terkait

| Halaman | Alasan terkait |
|---|---|
| [Ironwood](./Ironwood.md) | peningkatan sebelumnya dalam rangkaian ini, yang memperkenalkan transaksi v6 |
| [Perubahan Sebenarnya dari Blok 25 Detik](../research/what-25-second-blocks-actually-change) | pembahasan lebih mendalam tentang waktu blok yang lebih cepat |
| [Mekanisme Keberlanjutan Jaringan](./Network_Sustainability_Mechanism.md) | cara kerja pengeluaran biaya dari peredaran dan penerbitan kembali NU7 setelah diaktifkan, beserta angka-angkanya |
| [Sprout](./Sprout.md) | pool NU7 yang dihentikan |
| [Memulihkan Dana](../using-zcash/recovering-funds) | makna pembekuan Sprout bagi dana lama |
| [Transaksi](../using-zcash/transactions) | masa kedaluwarsa dan konfirmasi setelah NU7 |

---

---

Seri: indeks [Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [Ironwood](../zcash-tech/ironwood)
