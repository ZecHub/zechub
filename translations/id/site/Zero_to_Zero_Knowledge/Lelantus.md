# Zero to Zero Knowledge: Protokol Lelantus

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus adalah protokol privasi yang diperkenalkan pada 2019. Protokol ini dikembangkan dari Zerocoin dan digunakan oleh Firo (sebelumnya Zcoin) untuk transaksi privat on-chain. Firo telah menghentikan penggunaan Lelantus V1.0 dan beralih ke penerusnya, Spark. Halaman ini menjelaskan gagasan di balik Lelantus, alasan Firo menggantikannya, dan perbandingan keduanya dengan Zcash.

## Status

| Protokol | Status, menurut Firo |
|---|---|
| Lelantus V1.0 | Dihentikan. Pencetakan baru tidak lagi dimungkinkan. Periode penebusan untuk koin yang dimiliki sebelum 18 Januari 2024 ditutup pada blok 1.223.500, sekitar 20 Desember 2025. |
| Spark | Aktif di mainnet sejak 18 Januari 2024. Saat ini, Spark adalah protokol transaksi privat milik Firo. |

Detail dan tanggalnya tercantum dalam pengumuman Firo: [Spark is live](https://firo.org/2024/01/18/spark-is-live.html) dan [Lelantus V1.0 redemption period closing](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## Asal-usulnya

Zcash dan Firo berawal dari fondasi yang berbeda. Zcash dikembangkan dari protokol **Zerocash** dan zk-SNARKs. Firo dikembangkan dari **Zerocoin**, dan protokol privasinya berkembang secara bertahap:

1. **Zerocoin**: desain awal; soundness-nya kemudian berhasil dibobol.
2. **Sigma**: menghilangkan trusted setup, tetapi hanya memungkinkan pencetakan dalam denominasi tetap.
3. **Lelantus**: menghilangkan denominasi tetap.
4. **Spark**: penerus Lelantus, dengan alamatnya sendiri dan desain proof modular.

## Masalah pada Sigma

Pengguna Sigma hanya dapat mencetak koin dalam denominasi tetap. Hal ini membagi set anonimitas berdasarkan denominasi sehingga ukuran setiap set menjadi lebih kecil. Hal ini juga membuka peluang analisis waktu antara pencetakan dan penebusan di kemudian hari, serta masalah "uang kembalian tercemar", yaitu ketika uang kembalian dari suatu pembelanjaan dapat ditautkan kembali ke inputnya.

## Cara Lelantus meningkatkan privasi

Lelantus memungkinkan pengguna mencetak koin dengan nilai berapa pun ke dalam satu set yang lebih besar, sehingga:

- menghilangkan set anonimitas untuk setiap denominasi,
- mengurangi serangan analisis waktu antara pencetakan dan penebusan,
- menghilangkan masalah uang kembalian tercemar karena penebusan sebagian mempertahankan sisa nilai dan menyembunyikan jumlahnya.

## Gagasan utama

- **Komitmen koin.** Komitmen koin adalah komitmen dengan penyamaran ganda terhadap nomor seri dan nilai koin. Fungsinya serupa dengan sebuah note di Zcash. Komitmen ini dipublikasikan di ledger saat koin dibuat.
- **Basecoin menjadi zerocoin.** Pengguna berpindah antara "basecoin" transparan dan koin privat. Seperti di Zcash, transaksi transparan merupakan pilihan yang dibuat secara eksplisit.
- **Proof satu-dari-banyak.** Proof ini memungkinkan pembelanja membuktikan bahwa satu komitmen dalam suatu set besar adalah miliknya dan memperoleh nilai yang diperlukan untuk memeriksa saldo, tanpa mengungkapkan komitmen yang mana dan tanpa trusted setup. Teknik terkait muncul dalam riset Monero (lihat [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo menyembunyikan alamat IP node yang menyiarkan transaksi. Dalam fase stem, transaksi dikirim ke satu peer acak; dalam fase fluff, transaksi beralih ke mekanisme gossip normal sehingga asalnya sulit dilacak.

## Spark: penerusnya

Spark dirancang untuk menyembunyikan pengirim, penerima, dan jumlah transaksi. Menurut Firo, Spark menggunakan serangkaian proof zero-knowledge modular yang masing-masing mencakup properti tertentu, bukan satu circuit kompleks, dan tidak memerlukan trusted setup. Spark memiliki format alamat sendiri yang terpisah dari alamat Firo transparan.

Pada Agustus 2026, Firo mengungkapkan kerentanan yang memengaruhi pembelanjaan Spark dengan banyak input dan menerbitkan mitigasi. Baca laporan [Firo](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) untuk mengetahui detail dan status tindak lanjutnya, karena masalah tersebut masih dalam proses penyelesaian saat laporan itu diterbitkan.

## Perbandingan dengan Zcash

| | Firo (Lelantus, kini Spark) | Pool terlindungi Zcash |
|---|---|---|
| Fondasi | Garis keturunan Zerocoin | Garis keturunan Zerocash |
| Sistem proof | Proof satu-dari-banyak dan proof zero-knowledge lainnya; tanpa trusted setup | zk-SNARKs (Orchard menggunakan Halo 2, tanpa trusted setup) |
| Set penyamaran | Set koin yang besar | Setiap note dalam pool terlindungi |
| Transaksi transparan | Opsional, dipilih secara eksplisit | Opsional, dipilih secara eksplisit |

## Bacaan lanjutan

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seri lengkap
- [Pool terlindungi](/using-zcash/shielded-pools): cara kerja pool milik Zcash
- [Teknologi Firo](https://firo.org/about/tech/): penjelasan protokol dari Firo sendiri
