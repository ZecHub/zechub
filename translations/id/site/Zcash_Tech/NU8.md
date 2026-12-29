<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Dijelaskan Secara Sederhana

*Kunci baru untuk rumah Zcash*

> **Status per 19 Desember 2026:** NU8 diaktifkan di Mainnet pada blok **3,685,000** pada 17 Desember 2026 pukul 03:33 UTC (malam 16 Desember di zona waktu AS). [ZIP 280](https://zips.z.cash/zip-0280) menetapkan ketinggian blok ini pada 13 Desember 2026; statusnya masih Draft. NU8 diaktifkan di Testnet pada blok 4,726,000.

## Ringkasan singkat

- NU8 adalah Zcash terbaru [peningkatan jaringan](/start-here/network-upgrades). Tujuannya adalah menyiapkan Zcash untuk komputer kuantum.
- ZEC transparan mendapatkan jenis alamat baru. Koin yang dikirim ke sana hanya dapat dibelanjakan dengan **Bonsai**, tanda tangan yang dibuat dari fungsi hash.
- Pool **Sapling** menjadi hanya untuk penarikan. Anda masih dapat membelanjakan dan memindahkan koin Sapling, tetapi koin baru tidak dapat lagi masuk.
- Transaksi mendapatkan format baru, **v7**. Format yang lebih lama tetap berfungsi.
- Blok tetap berdurasi 25 detik. NU8 diaktifkan di Mainnet pada blok 3,685,000 pada 17 Desember 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Untuk siapa halaman ini

- Pendatang baru yang melihat "NU8" atau "Zcash yang aman terhadap kuantum" di berita dan ingin mengetahui ringkasannya
- Siapa pun yang menyimpan ZEC di alamat transparan, alamat Sapling, atau dompet perangkat keras
- Penulis dan moderator yang membutuhkan satu halaman untuk ditautkan

<br/>

## Rumah Zcash

Bayangkan Zcash sebagai rumah dengan tiga pintu.

- **Etalase kaca** adalah sisi transparan. Alamat `t` transparan berfungsi seperti Bitcoin, dan semua orang dapat melihat isinya. Perkiraan media menyebutkan sekitar 7.45 juta ZEC di sana yang kunci publiknya sudah terekspos ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Pintu samping** adalah [Sapling](/zcash-tech/sapling), pool terlindungi yang lebih lama.
- **Brankas** adalah [Ironwood](/zcash-tech/ironwood), pool terlindungi yang lebih baru. Catatannya dapat dipindahkan ke protokol pascakuantum di masa mendatang.

Suatu hari nanti, komputer kuantum besar mungkin dapat membuka kunci lama karena kunci tersebut mengandalkan matematika kurva eliptik. Saat ini belum ada mesin seperti itu. Developer Zcash memilih mengganti kunci lebih awal, saat belum ada yang mencoba membuka pintu.

<br/>

## Perubahan yang dibawa NU8

### Kunci baru untuk etalase

Saat ini, koin transparan dibelanjakan dengan tanda tangan ECDSA. Komputer kuantum dapat memalsukannya. NU8 menambahkan jenis alamat baru yang koinnya dibelanjakan dengan **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai hanya dibuat dari fungsi hash, dan sejauh ini peneliti belum mengetahui serangan kuantum cepat terhadap hash yang baik. Dompet perangkat keras dapat menandatanganinya dalam hitungan detik. Aturan untuk memasukkannya ke Zcash tercantum dalam [ZIP 273](https://zips.z.cash/zip-0273).

Koin transparan lama tetap berfungsi dan dibelanjakan seperti saat ini. Hanya koin yang dikirim ke jenis alamat baru yang mendapatkan perlindungan baru, jadi Anda perlu memindahkan koin setelah dompet mendukungnya.

Desain Bonsai masih ditinjau dan belum menjalani audit keamanan independen.

### Sapling menjadi hanya untuk penarikan

Setelah NU8, tidak ada lagi yang dapat masuk ke pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Anda masih dapat membelanjakan koin Sapling, mengirimkannya antaralamat Sapling, dan memindahkannya ke Ironwood atau ke tempat lain. Penambang tidak dapat lagi menerima hadiah blok dalam Sapling.

Alasannya, catatan Sapling tidak dapat dipulihkan setelah terjadi kerusakan kuantum. Menutup pintu masuk mencegah pool bertambah besar dan memungkinkan developer berfokus pada Ironwood. Zcash pernah melakukan hal ini sebelumnya. Sprout ditutup untuk koin baru pada Canopy, dan Orchard pada NU6.3.

Koin Sapling Anda tidak dibekukan oleh NU8. Proposal terpisah akan menghentikan sementara semua pengeluaran Sapling mulai 12 Januari 2027. Keputusan belum dibuat. Lihat [Memindahkan ZEC Keluar dari Sapling](/using-zcash/moving-out-of-sapling) untuk mengetahui apa yang perlu Anda lakukan sebelum itu.

### Format transaksi baru, v7

Transaksi ibarat kotak pengiriman dengan beberapa kompartemen. Format v7 ([ZIP 248](https://zips.z.cash/zip-0248)) memiliki daftar kompartemen yang disepakati, dan developer dapat menambahkan kompartemen baru kemudian tanpa merancang ulang kotaknya. Format v5 dan v6 tetap valid, dan node menerima ketiganya.

### Hal-hal lain

- ZIP 280 juga mencantumkan aturan penghapusan Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), biaya eksplisit ([ZIP 2002](https://zips.z.cash/zip-2002)), dan perubahan pendanaan ([ZIP 1018](https://zips.z.cash/zip-1018)) yang membuat lockbox baru untuk dana pengembangan dan pembelaan hukum di masa mendatang serta memindahkan 50,000 ZEC dana Zcash Community Grants ke Network Sustainability Mechanism.
- Developer mengidentifikasi peningkatan ini berdasarkan ID cabang konsensusnya, `0x42E13092`.

<br/>

## Hal yang tidak dilakukan NU8

- Peningkatan ini tidak membuat pool terlindungi sepenuhnya pascakuantum. Pool tersebut akan hadir pada tahap berikutnya, dan NU8 mempersiapkan landasannya.
- Blok tetap berdurasi 25 detik, sesuai kecepatan yang ditetapkan oleh [NU7](/zcash-tech/nu7) pada 6 November 2026. Gagasan blok berdurasi 20 detik dibatalkan.

<br/>

## Yang perlu Anda lakukan

### Jika Anda memiliki ZEC

Untuk saat ini, tidak ada. Setelah dompet Anda merilis pembaruan dengan dukungan NU8:

1. Perbarui dompet Anda.
2. Pindahkan koin transparan ke alamat pascakuantum baru Anda.
3. Pindahkan koin Sapling ke Ironwood menggunakan alat migrasi yang disediakan dompet Anda.

Koin transparan lama tetap dapat dibelanjakan, jadi Anda tidak perlu terburu-buru menggunakannya. Sapling berbeda: jeda diusulkan mulai 12 Januari 2027, jadi [pindahkan Sapling koin](/using-zcash/moving-out-of-sapling) sebelum tanggal tersebut.

### Jika Anda membuat dompet

NU8 aktif di Mainnet, jadi ID cabang dan ketinggian blok aktivasi sudah ditetapkan. Tambahkan dukungan untuk menerima koin di alamat baru, saldo, penandatanganan, firmware Ledger dan Keystone, alat migrasi, serta perlindungan agar kunci sekali pakai tidak digunakan ulang.

### Jika Anda menjalankan node

NU8 telah aktif sejak blok 3,685,000. Rilis node tanpa dukungan Mainnet NU8 berhenti sebelum ketinggian tersebut dan terputus dari jaringan, jadi lakukan peningkatan jika Anda belum melakukannya.

- **Zebra**: Sebaiknya gunakan [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (atau 8.0.0). Keduanya mengikuti NU8. Dukungan berlaku hingga blok 3,777,123 (sekitar 12 Januari 2027).
- **Zakura**: Sebaiknya gunakan [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (atau 1.10.1 / 1.10.0). Semuanya mendukung Mainnet NU8. Masa dukungan berakhir sekitar blok 3,728,739 (akhir Desember 2026).
- **lightwalletd**: Lakukan peningkatan ke [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). v0.6.3 dan versi sebelumnya tidak dapat mengurai transaksi V7 dan berhenti menyinkronkan pada blok 3,685,000.

### Jika Anda menjalankan exchange atau pool penambangan

Hadiah blok tidak dapat lagi dibayarkan ke Sapling, dan pelindungan koin baru ke Sapling tidak lagi berfungsi. Buat rencana untuk alamat pembayaran Ironwood atau transparan, serta jenis alamat baru.

<br/>

## Jajak pendapat pemegang koin

Jajak pendapat pemegang koin independen berlangsung dari 5 Desember hingga pukul 8 pagi EST pada 8 Desember 2026 ([pengumuman](https://x.com/ZakuraZcash/status/2129364079995478024) berasal dari Zakura). Jajak pendapat ini mengajukan tiga pertanyaan: tanda tangan berbasis hash untuk transaksi transparan, penghentian sementara Ironwood jika kerentanan terbukti, dan penonaktifan deposit ke Sapling. Sekitar 1.63 juta ZEC berpartisipasi, dan setiap jawaban memperoleh lebih dari 99.5% suara "ya" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Polling ini tidak mengikat. ZODL mendukung tujuan ketiga langkah tersebut dan tidak mendukung polling itu sendiri, serta mencatat bahwa simpanan Sapling sudah termasuk dalam cakupan rancangan NU8 (posisi [ZODL terkait Forum Komunitas Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Developer mengoordinasikan peningkatan melalui ZIP. Jeda Ironwood hanya menjadi pertanyaan polling untuk keadaan darurat, dan NU8 tidak memiliki tombol seperti itu. Lihat [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting).

<br/>

## Kesalahan umum

- **"NU8 membuat seluruh Zcash tahan terhadap kuantum."** Peningkatan ini mencakup sisi transparan dan mulai menutup Sapling. Pool terlindungi pascakuantum sepenuhnya merupakan tahap berikutnya.
- **"Alamat t lama saya otomatis menjadi aman."** Perlindungan hanya berlaku untuk koin yang dipindahkan ke alamat pascakuantum baru.
- **"NU8 membekukan koin Sapling saya."** Pembelanjaan dan migrasi tetap berfungsi setelah NU8. Jeda mulai 12 Januari 2027 diusulkan secara terpisah dan belum diputuskan.
- **"Jajak pendapat memutuskan NU8."** Jajak pendapat ini tidak mengikat. ZIP dan developer menetapkan peningkatan.
- **"Bonsai adalah ZIP 248."** Bonsai adalah ZIP 274. ZIP 248 adalah format transaksi.
- **"Blok akan kembali menjadi lebih cepat."** Blok tetap berdurasi 25 detik.

<br/>

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| NU8 | Peningkatan jaringan Zcash terbaru (diaktifkan di Mainnet pada blok 3,685,000), yang didefinisikan dalam ZIP 280 |
| Post-quantum | Dirancang untuk menahan serangan dari komputer kuantum besar |
| Bonsai | Skema tanda tangan yang dibuat dari fungsi hash untuk koin transparan (ZIP 274) |
| Transparent address | Alamat publik yang diawali `t` dan berfungsi seperti alamat Bitcoin |
| Sapling | Pool terlindungi yang lebih lama dan akan menjadi hanya untuk penarikan |
| Ironwood | Pool terlindungi yang lebih baru, tempat bagi ZEC privat |
| v7 transaction | Format transaksi baru dari ZIP 248 |
| Consensus branch ID | Angka yang mengidentifikasi sekumpulan aturan jaringan |

<br/>

## Sumber

- [ZIP 280: Penerapan Peningkatan Jaringan NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protokol Transparan Pascakuantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Skema Tanda Tangan Transparan Pascakuantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Format Transaksi yang Dapat Diperluas](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Posisi ZODL terhadap Jajak Pendapat Pemegang Koin Independen](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: pengumuman jajak pendapat pemegang koin di X (5 Desember 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Pemegang Zcash mendukung peningkatan pascakuantum dalam pemungutan suara yang hampir bulat (8 Desember 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Pemegang Zcash mendukung tiga langkah keamanan kuantum](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Developer Zcash memperkenalkan Bonsai (Desember 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Halaman terkait

- [NU7](/zcash-tech/nu7)
- [Bonsai, Dijelaskan Secara Sederhana](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum)
- [Keamanan Pascakuantum](/zcash-tech/post-quantum-security)
- [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting)
- [Zcash Peningkatan Jaringan](/start-here/network-upgrades)

_Ditulis oleh [Olly Okeev](https://x.com/OllyOkeev) untuk ZecHub._
