<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Dijelaskan dengan Sederhana

*Kunci baru untuk rumah Zcash*

> **Status per 11 Desember 2026:** NU8 masih berupa draf. [ZIP 280](https://zips.z.cash/zip-0280) berstatus Draf. ZIP ini menetapkan tinggi aktivasi Testnet pada blok 4.726.000 dan membiarkan tinggi aktivasi Mainnet belum ditentukan. Detailnya dapat berubah sebelum peningkatan jaringan diluncurkan.

## Ringkasan

- NU8 adalah Zcash berikutnya, yaitu [network upgrade](/start-here/network-upgrades). Tujuannya adalah mempersiapkan Zcash untuk menghadapi komputer kuantum.
- ZEC Transparan mendapat jenis alamat baru. Koin yang dikirim ke alamat tersebut hanya dapat dibelanjakan dengan **Bonsai**, tanda tangan yang dibuat dari fungsi hash.
- Pool **Sapling** hanya dapat digunakan untuk keluar. Anda masih dapat membelanjakan dan memindahkan koin Sapling, tetapi koin baru tidak dapat lagi masuk.
- Transaksi mendapat format baru, **v7**. Format lama tetap berfungsi.
- Blok tetap berdurasi 25 detik. Belum ada tanggal aktivasi Mainnet yang ditetapkan.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Untuk siapa halaman ini

- Pendatang baru yang melihat "NU8" atau "Zcash tahan terhadap kuantum" di berita dan ingin mengetahui ringkasannya
- Siapa pun yang menyimpan ZEC di alamat transparan, alamat Sapling, atau dompet perangkat keras
- Penulis dan moderator yang memerlukan satu halaman untuk dibagikan sebagai tautan

<br/>

## Rumah Zcash

Bayangkan Zcash sebagai rumah dengan tiga pintu.

- **Etalase kaca** adalah sisi transparan. Alamat Transparan (`t`) berfungsi seperti Bitcoin, dan semua orang dapat melihat isinya. Perkiraan media menyebutkan sekitar 7,45 juta ZEC di sana dengan kunci publik yang sudah terekspos ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Pintu samping** adalah [Sapling](/zcash-tech/sapling), pool terlindungi yang lebih lama.
- **Brankas** adalah [Ironwood](/zcash-tech/ironwood), pool terlindungi yang lebih baru. Note di dalamnya dapat dipindahkan ke protokol pascakuantum pada masa mendatang.

Komputer kuantum besar suatu hari nanti dapat membuka kunci lama karena kunci tersebut mengandalkan matematika kurva eliptik. Saat ini belum ada mesin seperti itu. Para developer Zcash memilih mengganti kunci lebih awal, sebelum ada yang mencoba membuka pintu.

<br/>

## Perubahan yang dibawa NU8

### Kunci baru untuk etalase

Saat ini, koin transparan dibelanjakan dengan tanda tangan ECDSA. Komputer kuantum dapat memalsukannya. NU8 menambahkan jenis alamat baru yang koinnya dibelanjakan dengan **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai dibuat hanya dari fungsi hash, dan sejauh ini peneliti belum mengetahui adanya serangan kuantum cepat terhadap hash yang kuat. Dompet perangkat keras dapat membuat tanda tangan dengannya dalam hitungan detik. Aturan untuk memasukkannya ke dalam Zcash tercantum di [ZIP 273](https://zips.z.cash/zip-0273).

Koin transparan lama tetap berfungsi dan dibelanjakan seperti saat ini. Hanya koin yang dikirim ke jenis alamat baru yang mendapat perlindungan baru, jadi Anda perlu memindahkan koin setelah dompet mendukungnya.

Desain Bonsai masih ditinjau dan belum menjalani audit keamanan independen.

### Sapling hanya dapat digunakan untuk keluar

Setelah NU8, tidak ada lagi yang dapat masuk ke pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Anda tetap dapat membelanjakan koin Sapling, mengirimkannya antaralamat Sapling, dan memindahkannya ke Ironwood atau tempat lain. Penambang tidak lagi dapat menerima hadiah blok dalam Sapling.

Alasannya, note Sapling tidak dapat dipulihkan setelah terjadi pembobolan oleh komputer kuantum. Menutup pintu masuk menghentikan pertumbuhan pool dan memungkinkan developer berfokus pada Ironwood. Zcash pernah melakukan hal ini sebelumnya. Sprout ditutup untuk koin baru pada Canopy, dan Orchard pada NU6.3.

Koin Sapling Anda tidak dibekukan.

### Format transaksi baru, v7

Transaksi ibarat kotak pengiriman dengan beberapa kompartemen. Format v7 ([ZIP 248](https://zips.z.cash/zip-0248)) dilengkapi daftar kompartemen yang telah disepakati, dan developer dapat menambahkan kompartemen baru kemudian tanpa merancang ulang kotaknya. Format v5 dan v6 tetap valid, dan node menerima ketiganya.

### Hal-hal lain

- ZIP 280 juga mencantumkan aturan penghapusan Mekanisme Keberlanjutan Jaringan ([ZIP 233](https://zips.z.cash/zip-0233)), biaya eksplisit ([ZIP 2002](https://zips.z.cash/zip-2002)), dan perubahan pendanaan ([ZIP 1018](https://zips.z.cash/zip-1018)) yang membuat lockbox baru untuk dana pengembangan dan pembelaan hukum pada masa mendatang serta memindahkan 50.000 ZEC dari dana Zcash Community Grants ke Mekanisme Keberlanjutan Jaringan.
- Developer mengenali peningkatan jaringan ini melalui ID cabang konsensusnya, `0x42E13092`.

<br/>

## Hal yang tidak dilakukan NU8

- Peningkatan ini tidak membuat pool terlindungi sepenuhnya pascakuantum. Pool tersebut akan hadir pada tahap berikutnya, dan NU8 mempersiapkan fondasinya.
- Blok tetap berdurasi 25 detik, sesuai kecepatan yang ditetapkan oleh [NU7](/zcash-tech/nu7) pada 6 November 2026. Gagasan blok berdurasi 20 detik dibatalkan.
- Belum ada tanggal Mainnet. Tinggi aktivasi akan ditetapkan dalam ZIP 280 setelah spesifikasinya final.

<br/>

## Yang perlu Anda lakukan

### Jika Anda memiliki ZEC

Untuk saat ini, tidak ada. Setelah pembaruan dompet yang mendukung NU8 tersedia dan tinggi aktivasi ditetapkan:

1. Perbarui dompet Anda.
2. Pindahkan koin transparan ke alamat pascakuantum baru Anda.
3. Pindahkan koin Sapling ke Ironwood menggunakan alat migrasi yang disediakan dompet Anda.

Koin lama tetap dapat dibelanjakan, jadi Anda tidak perlu terburu-buru.

### Jika Anda membuat dompet

Tahap pertama: tambahkan ID cabang NU8, dan cari tahu tinggi aktivasi dari beberapa sumber independen, misalnya dua dari tiga sumber. Tahap kedua, setelah spesifikasi final: penerimaan di alamat baru, saldo, penandatanganan, firmware Ledger dan Keystone, alat migrasi, serta perlindungan agar kunci sekali pakai tidak digunakan kembali.

### Jika Anda mengelola exchange atau pool penambangan

Hadiah blok tidak lagi dapat dibayarkan ke Sapling, dan proses memasukkan koin baru ke Sapling tidak lagi berfungsi. Buat rencana untuk alamat pembayaran Ironwood atau alamat transparan, serta jenis alamat baru setelah spesifikasinya final.

<br/>

## Jajak pendapat pemegang koin

Jajak pendapat independen bagi pemegang koin berlangsung dari 5 Desember hingga pukul 8.00 EST pada 8 Desember 2026 ([pengumuman](https://x.com/ZakuraZcash/status/2129364079995478024) disampaikan oleh Zakura). Jajak pendapat ini mengajukan tiga pertanyaan: tanda tangan berbasis hash untuk transaksi transparan, penghentian sementara Ironwood jika kerentanan terbukti, dan penonaktifan setoran ke Sapling. Sekitar 1,63 juta ZEC berpartisipasi, dan setiap jawaban mendapat lebih dari 99,5% suara "ya" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Polling ini tidak mengikat. ZODL mendukung tujuan ketiga usulan tersebut dan tidak mendukung polling itu sendiri, serta mencatat bahwa deposit Sapling sudah termasuk dalam cakupan draf NU8 (posisi [ZODL mengenai Forum Komunitas Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Developer mengoordinasikan peningkatan melalui ZIP. Jeda Ironwood hanya menjadi pertanyaan polling untuk keadaan darurat, dan NU8 tidak memiliki sakelar semacam itu. Lihat [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting).

<br/>

## Kesalahan umum

- **"NU8 membuat seluruh Zcash tahan terhadap serangan kuantum."** Cakupannya meliputi sisi transparan dan memulai penutupan Sapling. Pool terlindungi pascakuantum sepenuhnya merupakan langkah berikutnya.
- **"Alamat t lama saya otomatis menjadi aman."** Hanya koin yang dipindahkan ke alamat pascakuantum baru yang mendapat perlindungan.
- **"Koin Sapling saya akan dibekukan."** Pembelanjaan dan migrasi tetap berfungsi setelah NU8.
- **"Jajak pendapat memutuskan NU8."** Jajak pendapat ini tidak mengikat. ZIP dan developer menetapkan peningkatan jaringan.
- **"Bonsai adalah ZIP 248."** Bonsai adalah ZIP 274. ZIP 248 adalah format transaksi.
- **"Blok akan menjadi lebih cepat lagi."** Blok tetap berdurasi 25 detik.

<br/>

## Glosarium

| Istilah | Makna sederhana |
|---|---|
| NU8 | Peningkatan jaringan Zcash berikutnya, yang ditetapkan dalam ZIP 280 |
| Post-quantum | Dirancang untuk menahan serangan komputer kuantum besar |
| Bonsai | Skema tanda tangan yang dibuat dari fungsi hash untuk koin transparan (ZIP 274) |
| Transparent address | Alamat publik yang diawali `t` dan berfungsi seperti alamat Bitcoin |
| Sapling | Pool terlindungi yang lebih lama, yang akan menjadi hanya untuk keluar |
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
- [Zcash Community Forum: Posisi ZODL tentang Jajak Pendapat Independen Pemegang Koin](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: pengumuman jajak pendapat pemegang koin di X (5 Desember 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Pemegang Zcash mendukung peningkatan pascakuantum dalam pemungutan suara yang nyaris bulat (8 Desember 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Pemegang Zcash mendukung tiga langkah keamanan kuantum](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Developer Zcash mengumumkan Bonsai (Desember 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Halaman terkait

- [NU7](/zcash-tech/nu7)
- [Bonsai, Dijelaskan dengan Sederhana](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum)
- [Keamanan Pascakuantum](/zcash-tech/post-quantum-security)
- [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting)
- [Zcash Peningkatan Jaringan](/start-here/network-upgrades)

_Ditulis oleh [Olly Okeev](https://x.com/OllyOkeev) untuk ZecHub._
