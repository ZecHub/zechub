<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6 aktif di mainnet Zcash pada blok 2,726,400 (23 November 2024 UTC).

> **Catatan historis.** Halaman ini menjelaskan NU6 sebagaimana berlaku saat diaktifkan pada 23 November 2024. Peningkatan jaringan selanjutnya mungkin telah mengubah aturan ini. Untuk mengetahui kondisi terkini, lihat [Peningkatan Jaringan](/start-here/network-upgrades).

NU6 adalah Zcash [peningkatan jaringan](../start-here/network-upgrades), yang diterapkan oleh [ZIP 253](https://zips.z.cash/zip-0253) dan mulai aktif di mainnet pada November 2024 di blok 2,726,400. Ini adalah peningkatan moneter dan [pendanaan pengembangan](../start-here/development-fund): peningkatan ini mempertahankan alokasi sebagian subsidi blok untuk pengembangan setelah halving November 2024, membentuk cadangan dalam protokol untuk penggunaan di masa mendatang yang ditentukan oleh komunitas, dan memperketat cara ZEC baru dihitung. NU6 didukung oleh Electric Coin Company dan Zcash Foundation.

## Sekilas

| | |
|---|---|
| **Diaktifkan** | Blok mainnet 2,726,400, 23 November 2024 (UTC) |
| **Diterapkan melalui** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **ID cabang konsensus** | c8e71055 |
| **Pendanaan development** | 20% dari subsidi blok, dibagi 8% untuk Zcash Community Grants dan 12% untuk Deferred Dev Fund Lockbox ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Akuntansi pasokan** | Coinbase harus seimbang dengan tepat, sehingga tidak ada ZEC yang dapat dibakar akibat klaim kurang dari jumlah yang seharusnya ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Didukung oleh** | Electric Coin Company dan Zcash Foundation |
| **Digantikan oleh** | Model NU6.1 (ZIP 1016), pada 24 November 2025 |

## Mengapa ini penting

Zcash's [Development Fund](../zcash-tech/canopy) dijadwalkan berakhir sekitar halving November 2024, yang kedua dalam sejarahnya. NU6 mempertahankan pendanaan tersebut, tetapi alih-alih memberikan setiap koin kepada penerima tetap, peningkatan ini mencadangkan sebagian dana di dalam protokol agar komunitas dapat memutuskan penggunaannya nanti. Peningkatan ini juga menutup celah akuntansi yang sebelumnya tidak terlihat, sehingga jumlah total ZEC yang akan pernah ada kini dapat diprediksi dengan tepat.

## Analogi visual

Bayangkan NU6 sebagai sebuah rumah tangga yang memberikan tunjangan tetap kepada para pembangunnya dan tahu bahwa pembayaran tersebut dijadwalkan akan berakhir. Alih-alih menghentikan pembayaran, NU6 membagi tunjangan itu: sebagian tetap diberikan kepada komite hibah komunitas, dan sebagian lagi dimasukkan ke dalam brankas keluarga yang aturan penggunaannya belum ditetapkan. Uang di dalam brankas tetap disisihkan sampai keluarga tersebut menyepakati aturan untuk membukanya — kesepakatan itu adalah NU6.1.


## Perubahan yang dibawa NU6

NU6 terus mengalokasikan 20% subsidi blok untuk pendanaan development setelah halving November 2024, sesuai aturan yang ditetapkan dalam [ZIP 1015](https://zips.z.cash/zip-1015). Peningkatan ini membagi 20% tersebut menjadi dua bagian.

1. 8% dari subsidi blok diberikan kepada Zcash Community Grants (ZCG), yang mendanai pekerjaan yang dilakukan oleh dan untuk komunitas.
2. 12% dimasukkan ke dalam lockbox baru di dalam protokol, untuk digunakan di masa mendatang sesuai keputusan komunitas.

Sisa subsidi blok, beserta biaya transaksi, diberikan kepada para penambang yang mengamankan jaringan. NU6 juga memperbarui aturan funding-stream dan dev-fund yang sudah ada (ZIP 207 dan ZIP 214) agar sesuai dengan struktur baru ini.

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## Lockbox tertunda

Bagian 12% merupakan gagasan baru dalam NU6. Alih-alih dibayarkan ke alamat penerima, nilai tersebut disetorkan langsung ke pool dalam protokol bernama Deferred Dev Fund Lockbox, yang ditetapkan dalam [ZIP 2001](https://zips.z.cash/zip-2001).

1. Lockbox ini merupakan jenis funding-stream baru (DEFERRED_POOL), tempat nilai imbalan blok masuk ke dalam protokol itu sendiri, bukan kepada seseorang atau organisasi.
2. Jaringan mencatatnya sebagai saldo pool nilai chain tersendiri, sama seperti jaringan mencatat saldo pool terlindungi.
3. NU6 sengaja membuat lockbox tersebut, tetapi membiarkan pertanyaan sulit tetap terbuka: siapa yang mengendalikan dana itu, dan bagaimana dana tersebut dapat dicairkan?

Pertanyaan itu kemudian dijawab oleh [NU6.1](../zcash-tech/nu6-1), yang menetapkan tata kelolanya: aliran subsidi blok sebesar 8% untuk Zcash Community Grants tetap dilanjutkan, sementara aliran sebesar 12% diarahkan ke dana yang dikendalikan oleh pemegang koin dan didanai dari lockbox.

## Menyeimbangkan pembukuan

NU6 juga menutup celah akuntansi dalam pembuatan ZEC baru, sebagaimana ditetapkan dalam [ZIP 236](https://zips.z.cash/zip-0236). Transaksi Coinbase adalah transaksi khusus yang membayarkan ZEC baru dan biaya untuk setiap blok.

1. Sebelum NU6, transaksi coinbase hanya diwajibkan untuk tidak mengklaim lebih dari jumlah yang menjadi haknya. Penambang dapat mengklaim kurang dari subsidi penuh, sehingga ZEC tersebut diam-diam dibakar.
2. Setelah NU6, transaksi coinbase harus seimbang dengan tepat: total nilai output harus sama dengan subsidi penambang ditambah biaya, tidak boleh lebih ataupun kurang.
3. Karena penambang tidak lagi dapat mengklaim kurang dari jumlah yang seharusnya dan tanpa sengaja membakar ZEC, jumlah total ZEC yang akan pernah ada kini dapat diprediksi dengan tepat.

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## Perkembangan pendanaan

NU6 adalah salah satu bab dalam kisah panjang tentang cara Zcash mendanai dirinya sendiri.

1. Canopy (2020) mengakhiri imbalan pendiri yang semula berlaku dan membentuk [dana development](../start-here/development-fund).
2. NU6 (November 2024) merestrukturisasi pendanaan tersebut setelah halving kedua dan menyiapkan Deferred Dev Fund Lockbox, dengan mencadangkan sebagian penerbitan untuk hibah mendatang yang diputuskan oleh komunitas.
3. NU6.1 (2025) menjawab pertanyaan yang dibiarkan terbuka oleh NU6, yaitu siapa yang mengendalikan dana cadangan, dengan melanjutkan alokasi 8% subsidi blok untuk Zcash Community Grants dan mengarahkan 12% ke dana yang dikendalikan oleh pemegang koin dan didanai dari lockbox.

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Kesalahan Umum

- **Mengira NU6 mengubah kebijakan moneter.** Jadwal penerbitan dan waktu halving tidak berubah; NU6 mengubah pihak yang menerima sebagian subsidi, bukan jumlah ZEC baru yang diterbitkan.
- **Mengira lockbox adalah dompet milik yayasan.** Deferred Dev Fund Lockbox adalah pool nilai chain yang dicatat berdasarkan konsensus, bukan alamat yang dapat digunakan siapa pun untuk membelanjakan dana.
- **Menganggap NU6.1 dan NU6 adalah peningkatan yang sama.** NU6 membuat cadangan; NU6.1 memutuskan siapa yang mengendalikannya — 8% untuk ZCG dan 12% untuk dana yang dikendalikan oleh pemegang koin.
- **Mengira aturan saldo tepat (ZIP 236) mengubah koin pengguna.** Aturan ini membatasi transaksi coinbase — pembayaran penerbitan per blok — bukan saldo yang sudah ada atau transaksi biasa.
- **Menganggap porsi development 20% sebagai hal baru.** Pendanaan development sebesar 20% sudah ada sejak Canopy; NU6 melanjutkannya setelah halving dan membaginya menjadi 8% ZCG / 12% lockbox.


## Kondisi pendanaan saat ini

Pembagian NU6 digantikan oleh model [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)): 8% dari subsidi blok untuk Zcash Community Grants dan 12% untuk dana yang dikendalikan oleh pemegang koin dan didanai dari lockbox. Menurut halaman NU6.1, aturan tersebut akan tetap berlaku sampai halving Zcash ketiga.

Model ini masih diperdebatkan. Pada Oktober 2026, sebuah draf ZIP mengusulkan pengalihan aliran Zcash Community Grants sebesar 8% ke Network Sustainability Mechanism (ZIP 237). Per 27 Oktober 2026, usulan tersebut masih dibahas dan belum ada keputusan yang dibuat ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| Subsidi blok | ZEC baru yang dibuat pada setiap blok yang ditambang |
| Transaksi Coinbase | Transaksi khusus yang membayarkan subsidi dan biaya untuk sebuah blok |
| Deferred Dev Fund Lockbox | Cadangan dalam protokol yang menyimpan sebagian penerbitan untuk penggunaan mendatang yang diputuskan oleh komunitas |
| Zcash Community Grants (ZCG) | Komite yang mendanai pekerjaan yang dilakukan oleh dan untuk komunitas Zcash |
| ID cabang konsensus | Pengenal yang digunakan node untuk mengetahui aturan peningkatan mana yang diikuti oleh sebuah blok |
| Peningkatan jaringan (NU) | Perubahan terkoordinasi pada aturan konsensus Zcash, yang diaktifkan pada ketinggian blok tertentu |

## Pertanyaan umum

<FaqItem q="Apakah NU6 mengubah ZEC atau privasi saya?">

Tidak. NU6 membahas pendanaan development dan cara penerbitan dihitung, bukan transaksi atau privasi Anda. Dana dan transaksi terlindungi Anda tidak terpengaruh.

</FaqItem>

<FaqItem q="Dari mana sumber pendanaannya?">

Dari subsidi blok, yaitu ZEC baru yang diterbitkan saat blok ditambang. Sebanyak 20% dialokasikan untuk development, alih-alih seluruhnya diberikan kepada penambang.

</FaqItem>

<FaqItem q="Apa kegunaan lockbox?">

Lockbox mencadangkan sebagian penerbitan di dalam protokol agar komunitas dapat memutuskan penggunaannya nanti. NU6 menyisihkan cadangan tersebut, sementara NU6.1 menetapkan aturan tentang siapa yang mengendalikannya.

</FaqItem>

<FaqItem q="Apakah aturan saldo tepat mengubah koin saya?">

Tidak. Aturan ini hanya mewajibkan transaksi coinbase setiap blok membayarkan tepat sesuai jumlah yang menjadi haknya. Aturan ini memengaruhi akuntansi penerbitan baru, bukan saldo yang sudah ada.

</FaqItem>

<FaqItem q="Apa yang secara teknis mendefinisikan NU6?">

NU6 diterapkan melalui ZIP 253, yang menetapkan aktivasi mainnet pada blok 2,726,400 dan ID cabang konsensusnya. Perubahan konsensus itu sendiri berasal dari ZIP 236, ZIP 1015, dan ZIP 2001, dengan ZIP 207 dan ZIP 214 diperbarui agar sesuai.

</FaqItem>

<FaqItem q="Apa perbedaan NU6 dan NU6.1?">

NU6 merestrukturisasi pendanaan dan membuat lockbox. NU6.1 memutuskan siapa yang mengendalikan dana lockbox dan bagaimana bagian yang dicadangkan dibagi.

</FaqItem>

## Uji pemahaman Anda

**NU6 menyiapkan Deferred Dev Fund Lockbox, tetapi tidak menyebutkan siapa yang mengendalikannya. Mengapa sebuah peningkatan membuat cadangan, tetapi sengaja menunda penetapan tata kelolanya?**

Pembuatan cadangan memastikan bahwa sebagian penerbitan akan disisihkan di dalam protokol, alih-alih dibayarkan kepada penerima tetap. Menentukan siapa yang mengendalikan dana tersebut dan bagaimana dana itu dicairkan merupakan persoalan tata kelola yang lebih sulit. NU6 sengaja membiarkan persoalan itu terbuka, dan NU6.1 menjawabnya: 8% dari subsidi blok tetap diberikan kepada Zcash Community Grants, dan 12% diberikan kepada dana yang dikendalikan oleh pemegang koin dan didanai dari lockbox.

## Sumber

- [ZIP 253: Penerapan NU6 Peningkatan Jaringan](https://zips.z.cash/zip-0253)
- [ZIP 236: Blok harus seimbang dengan tepat](https://zips.z.cash/zip-0236)
- [ZIP 1015: Alokasi Subsidi Blok untuk Pendanaan Development Tidak Langsung](https://zips.z.cash/zip-1015)
- [ZIP 2001: Aliran Pendanaan Lockbox](https://zips.z.cash/zip-2001)
- [Peningkatan Jaringan 6 (NU6)](https://z.cash/upgrade/nu6/)

## Lihat juga

- [Zcash Peningkatan Jaringan](../start-here/network-upgrades)
- [Dana Development](../start-here/development-fund)
- [Zcash Kebijakan Moneter](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [Apa itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash)

## Halaman Terkait

| Halaman | Alasan keterkaitan |
|---|---|
| [Canopy](./Canopy.md) | Membuat dana development yang direstrukturisasi oleh NU6 |
| [NU6.1](./NU6_1.md) | Memutuskan siapa yang mengendalikan dana lockbox |
| [NU6.2](./NU6_2.md) | Peningkatan perbaikan darurat Orchard dalam seri yang sama |
| [Dana Development](../start-here/development-fund) | Riwayat pendanaan di balik alokasi 20% |

---

Seri: [Indeks Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [NU5](../zcash-tech/nu5) · Berikutnya: [NU6.1](../zcash-tech/nu6-1)
