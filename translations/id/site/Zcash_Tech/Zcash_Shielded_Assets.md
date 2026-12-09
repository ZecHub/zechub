<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Aset Terlindungi

## Ringkasan

Zcash Aset Terlindungi (ZSA) adalah ekstensi protokol yang diusulkan agar aset **selain ZEC** — stablecoin, token tata kelola, atau aset kustom apa pun — dapat berada di pool terlindungi milik Zcash, sementara pengirim, penerima, dan jumlahnya tetap privat.

- **Apa itu:** Aset kustom bergaya ERC-20 yang secara default terlindungi.
- **Siapa yang mengerjakannya:** [QEDIT](https://qed-it.com/), dengan hibah dari Zcash Foundation, bekerja sama dengan Electric Coin Company.
- **Spesifikasinya:** [ZIP 226](https://zips.z.cash/zip-0226) (transfer dan burn) serta [ZIP 227](https://zips.z.cash/zip-0227) (penerbitan).
- **Status:** belum tersedia di mainnet. NU7 diaktifkan pada 6 November 2026 tanpa ZSA: [ZIP 259](https://zips.z.cash/zip-0259), yang mencantumkan semua hal yang diterapkan oleh NU7, tidak menyertakan ZIP 226 atau ZIP 227. Belum ada tanggal aktivasi ZSA.
- **Biaya:** selalu dibayar dalam ZEC, apa pun aset yang dipindahkan.

---

## Penjelasan Inti

Zcash Aset Terlindungi (ZSA) adalah peningkatan protokol Zcash yang diusulkan untuk memungkinkan pembuatan, transfer, dan burn aset kustom di blockchain Zcash.

Jika Anda sudah mengenal standar token [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) di blockchain Ethereum, ZSA bagi Zcash kurang lebih sama seperti token ERC-20 bagi Ethereum.

Zcash Aset Terlindungi akan memungkinkan pembuatan token kustom di blockchain Zcash, sehingga token selain [ZEC](/guides/using-zec-privately) juga dapat memperoleh manfaat anonimitas dan privasi dari transaksi terlindungi di blockchain Zcash.

Salah satu potensi utama penggunaan ZSA adalah penerbitan stablecoin pada protokol Zcash. Stablecoin adalah mata uang kripto yang nilainya dipatok pada mata uang fiat, seperti Dolar AS atau Euro. Saat ini, beberapa stablecoin yang paling banyak beredar adalah token ERC-20 seperti [USDC](https://www.circle.com/en/usdc) dan [Dai](https://docs.makerdao.com/).

Potensi penggunaan ZSA lainnya adalah penerbitan token tata kelola. Sebagai contoh, ZecHub (penerbit wiki ini) adalah Organisasi Otonom Terdesentralisasi (DAO) dan dapat membuat serta menerbitkan ZSA kepada anggotanya untuk memberikan suara pada proposal dan keputusan tata kelola.

ZSA dikembangkan oleh [QEDIT](https://qed-it.com/), dengan hibah besar dari [Zcash Foundation](/zcash-organizations/zcash-foundation), bekerja sama dengan [Electric Coin Company](/zcash-organizations/electric-coin-company). Proyek ini masih dalam pengembangan. Pembaruan diposting di forum Zcash, dalam [thread bulanan sebelumnya](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) dan thread [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) yang lebih baru. [permohonan hibah ZSA](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) dari QEDIT tersedia di situs web hibah Zcash Foundation.

---

## Visual / Analogi

### Amplop tersegel

Bayangkan transaksi terlindungi Zcash seperti amplop biasa yang tersegel dan dimasukkan ke kotak pos umum. Siapa pun dapat melihat bahwa sebuah amplop telah dikirim. Tidak ada yang dapat melihat siapa yang mengirimnya, siapa yang mengambilnya, atau apa isinya — dan setiap amplop tampak sama seperti amplop lainnya.

Saat ini, amplop di jaringan Zcash hanya dapat membawa satu hal: ZEC.

ZSA tidak mengubah amplopnya. ZSA mengubah **apa yang boleh dimasukkan ke dalamnya**. Setelah ZSA hadir, amplop tersegel yang sama dapat membawa stablecoin, token tata kelola DAO, atau poin loyalitas perusahaan — dan dari luar, amplop itu tetap tampak persis seperti amplop lain di jaringan.

Ada satu hal yang perlu diingat: **ongkos kirim selalu dibayar dalam ZEC**, apa pun isi amplopnya.

### Hal yang dapat dilihat pengamat dari luar

| Hal yang dapat dilihat pengamat... | ERC-20 di Ethereum | ZSA di Zcash |
| --- | --- | --- |
| Siapa yang mengirim | Publik | Terlindungi |
| Siapa yang menerima | Publik | Terlindungi |
| Jumlah yang dipindahkan | Publik | Terlindungi |
| Saldo individu | Publik | Terlindungi |
| Total suplai aset | Publik | **Publik — sengaja demikian** |
| Mata uang untuk membayar biaya | ETH | ZEC |

### Mengapa baris suplai bukan kesalahan

Dua baris terbawah dalam tabel menunjukkan hal menarik tentang ZSA.

ZIP 227 sengaja membuat **penerbitan bersifat transparan**, sehingga suplai yang beredar untuk setiap aset dapat dilacak secara on-chain. Kepemilikan individu dan pembayaran individu tetap privat; jumlah total token yang beredar tidak.

Bagi penerbit stablecoin, kombinasi ini merupakan tujuan, bukan kompromi. Cadangan dapat diaudit berdasarkan suplai yang dapat diverifikasi secara publik, sementara pengguna token tetap dapat merahasiakan saldo dan pembayaran mereka.

### Satu aset, satu identitas

Setiap aset memiliki **Pengidentifikasi Aset** unik yang diturunkan dari kunci penerbitan penerbit beserta deskripsi teks aset tersebut. Dua penerbit berbeda tidak dapat menghasilkan pengidentifikasi yang sama, dan pencetakan atau perubahan aset memerlukan otorisasi kriptografis dari penerbitnya. Dalam analogi amplop: siapa pun dapat mengirim amplop, tetapi hanya percetakan yang memiliki aset tertentu yang dapat mencetak lebih banyak aset itu.

---

## Penjelasan Mendalam

### Demo ZSA di Zebra

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="Demo ZSA di Zebra" className="w-full aspect-video"></iframe>
</div>

**Coba jalankan demonya sendiri!**

Kloning repositori zcash-tx-tool: [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Proposal Peningkatan Zcash (ZIP)

- [ZIP 226](https://zips.z.cash/zip-0226): Transfer dan Burn Aset Terlindungi Zcash
- [ZIP 227](https://zips.z.cash/zip-0227): Penerbitan Aset Terlindungi Zcash
- [ZIP 230](https://zips.z.cash/zip-0230): Format Transaksi Versi 6

> **Catatan tentang ZIP 230:** ZIP 230 telah ditarik dan tidak akan diterapkan. Versi transaksi 6 kini didefinisikan oleh [ZIP 229](https://zips.z.cash/zip-0229). Lihat pemberitahuan di bagian atas halaman [ZIP 230](https://zips.z.cash/zip-0230).

ZIP 226 mendefinisikan protokol OrchardZSA — ekstensi protokol Orchard yang menangani transfer dan burn aset kustom. ZIP 227 mendefinisikan cara aset tersebut dibuat, dan hanya boleh diterapkan bersama ZIP 226.

### Perkembangan proyek

Dari thread hibah [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732):

| Tanggal | Pembaruan |
|---|---|
| 22 Desember 2025 | Zcash Community Grants menyetujui proposal dan meminta pembaruan bulanan |
| 2 Februari 2026 | Tim menyatakan bahwa testnet satu node mereka telah lengkap fiturnya, termasuk penerbitan, transfer, burn, dan finalisasi |
| Maret hingga April 2026 | Peninjauan kode atas perubahan Orchard berlanjut, dan tanggapan diberikan terhadap komentar peninjau ECC |

Pembaruan terbaru dalam thread tersebut bertanggal 1 April 2026. Pembaruan itu tidak mencantumkan tanggal aktivasi dan tidak menjelaskan hubungan OrchardZSA dengan Ironwood. Orchard hanya dapat digunakan untuk pengeluaran sejak 28 Juli 2026, jadi periksa thread untuk mendapatkan pembaruan terbaru sebelum mengandalkan rencana apa pun.

### Proposal Hibah ZSA

Proposal Aset Terlindungi (ZSA/UDA) diajukan oleh tim [QEDIT](https://qed-it.com/) untuk membangun aset terlindungi generik di blockchain Zcash. Aset ini biasanya disebut Aset Buatan Pengguna (UDA) atau Zcash Aset Terlindungi (ZSA).

Melalui proposal ini, tim [QEDIT](https://qed-it.com/) berencana menghadirkan DeFi ke ekosistem Zcash sekaligus memungkinkan penggunaan teknologi privasi terbaik dalam ekosistem DeFi yang sudah ada. Dalam survei jajak pendapat, tim bertanya dan komunitas menjawab bahwa [aset terlindungi generik (ZSA/UDA) merupakan fitur yang paling banyak diminta saat ini](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Proposal ini secara teknis mematuhi spesifikasi [Zcash Proposal Peningkatan (ZIP)](https://zips.z.cash/zip-0000) dan didefinisikan dalam ZIP 226 & ZIP 227.

1. [ZIP 226](https://zips.z.cash/zip-0226): Transfer dan Burn Aset Terlindungi Zcash
2. [ZIP 227](https://zips.z.cash/zip-0227): Penerbitan Aset Terlindungi Zcash

---

## Implikasi Praktis

**Jika Anda memiliki atau menggunakan ZEC**

- ZSA didefinisikan sebagai ekstensi dari Orchard ("OrchardZSA"), sehingga ZSA akan menggunakan mekanisme terlindungi yang juga digunakan ZEC. Dompet Anda memerlukan dukungan ZSA secara eksplisit sebelum dapat menyimpan atau mengirim ZSA.
- Anda akan selalu perlu memiliki sejumlah ZEC. Biaya untuk menerbitkan dan mentransfer ZSA dibayar dalam ZEC, bukan dalam aset itu sendiri.
- Tidak ada perubahan pada transaksi ZEC Anda yang sudah ada.

**Jika Anda calon penerbit — stablecoin, DAO, atau perusahaan**

- Penerbitan aset memerlukan otorisasi kriptografis yang terikat pada kunci penerbitan, sehingga hanya Anda yang dapat mencetak atau mengubah atribut aset Anda sendiri.
- Suplai aset Anda yang beredar dapat diaudit secara publik, sedangkan saldo dan transfer pengguna Anda tidak. Bagi penerbit yang diatur, kombinasi ini biasanya tepat seperti yang dibutuhkan.
- Satu transaksi penerbitan dapat membuat lebih dari satu aset sekaligus.

**Bagi ekosistem**

- Karena setiap biaya ZSA dinyatakan dalam ZEC, aktivitas dalam aset apa pun yang kelak diterbitkan di Zcash akan menciptakan permintaan terhadap ZEC itu sendiri.

---

## Kesalahpahaman Umum

| Anggapan umum | Kenyataannya |
| --- | --- |
| "ZSA sudah tersedia di Zcash sekarang." | Belum. NU7 diaktifkan pada 6 November 2026 tanpa ZSA: [ZIP 259](https://zips.z.cash/zip-0259) mendefinisikan NU7 tanpa ZIP 226 atau ZIP 227. Pengerjaannya masih dalam tahap peninjauan dan pengujian. |
| "ZSA menghadirkan smart contract ke Zcash." | ZSA menetapkan cara penerbitan, transfer, dan burn aset. ZSA bukan lapisan kontrak terprogram serbaguna. |
| "Anda dapat membayar biaya ZSA dengan token ZSA itu sendiri." | Biaya dibayar dalam ZEC. |
| "Jika aset terlindungi, suplai tokennya juga harus dirahasiakan." | ZIP 227 sengaja membuat penerbitan transparan, sehingga suplai setiap aset dapat dilacak secara publik. Saldo dan transfer tetap privat; suplai tidak. |
| "ZIP 230 adalah format transaksi versi 6 saat ini." | ZIP 230 telah ditarik. Versi 6 kini didefinisikan oleh ZIP 229. |

---

## Halaman Terkait

- [Halo](/zcash-tech/halo) — sistem pembuktian di balik Orchard, protokol yang diperluas oleh ZSA
- [Ironwood](/zcash-tech/ironwood) — pool terlindungi yang menggantikan Orchard untuk dana baru pada 2026
- [zk-SNARKs](/zcash-tech/zk-snarks) — proof zero-knowledge yang memungkinkan verifikasi transfer terlindungi tanpa mengungkapkannya
- [Pool Terlindungi](/using-zcash/shielded-pools) — tempat ZSA akan berada bersama ZEC
- [Transaksi](/using-zcash/transactions) — cara menyusun transaksi Zcash
- [Zebra Full Node](/zcash-tech/zebra-full-node) — implementasi node yang digunakan dalam demo ZSA di atas
