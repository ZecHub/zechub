[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol adalah ekosistem DeFi yang menjaga privasi dan dibangun di atas Secret Network. Ekosistem ini menawarkan token tata kelola dan treasury, stablecoin yang berfokus pada privasi, layanan pinjaman dan swap, dengan saldo dan transaksi yang tetap terenkripsi.

> **Status: sedang dihentikan secara bertahap.** Pada Juni 2026, tim Shade mengumumkan bahwa protokol tersebut memasuki mode pemeliharaan: ShadeX, pencetakan SILK, obligasi, analitik, dan staking SHD sedang dihentikan secara bertahap, sementara tim berfokus pada Feather, produk pinjaman terpisah ([Jalan Menuju Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). Pemegang SHD dapat membakar token mereka untuk mendaftar mendapatkan alokasi Feather di masa mendatang, tanpa jaminan jumlah; periode tersebut kemudian dimajukan dan kini telah ditutup ([CryptoSlate, 21 Agustus 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). Secara terpisah, SCRT Labs menyatakan akan mengakhiri pengembangan Secret L1 oleh timnya sendiri pada 1 September 2026. Halaman ini disimpan sebagai catatan tentang Shade sebelumnya. Jangan gunakan halaman ini sebagai panduan untuk alat privasi yang masih aktif.

## Apa itu Shade

Shade berjalan di Secret Network, layer 1 berbasis Cosmos dengan **smart contract terenkripsi**. Input, output, dan state kontrak dienkripsi, sehingga data tetap berada di luar ledger publik. Developer dapat membangun aplikasi dengan data terenkripsi di Secret dan, melalui pengiriman pesan lintas chain, di blockchain lain.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

Ekosistem ini juga menggunakan dua komponen standar Cosmos:

- **Cosmos SDK**, framework modular untuk membangun blockchain yang dapat saling beroperasi.
- **Tendermint Core**, yang menyediakan konsensus Byzantine Fault Tolerant (BFT) dengan finalitas cepat.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

Secara keseluruhan, komponen-komponen ini memungkinkan Shade menawarkan transaksi terenkripsi, pengelolaan aset privat, dan pengungkapan selektif, sekaligus tetap menjadi bagian dari ekosistem Cosmos yang lebih luas.

## Dua token

| Token | Peran |
| --- | --- |
| **Shade (SHD)** | Token treasury, tata kelola, dan pembagian pendapatan. Digunakan untuk staking, proposal tata kelola, penyediaan likuiditas, dan obligasi. |
| **Silk (SILK)** | Stablecoin yang berfokus pada privasi. Alih-alih mengikuti satu mata uang, nilainya dipatok pada sekeranjang aset berbobot (USD, CAD, EUR, JPY, serta emas dan Bitcoin) agar tidak bergantung pada satu patokan saja. |

Keduanya menggunakan **viewing key**, sehingga saldo tersembunyi kecuali pemiliknya memilih untuk membagikannya.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## Yang ditawarkan

- **Privasi.** Input, output, dan state terenkripsi menjaga saldo serta riwayat transaksi tetap berada di luar ledger publik.
- **Nilai stabil.** Silk bertujuan mempertahankan nilainya tanpa bergantung pada dolar AS, dengan menggunakan Silk Currency Basket. Timnya berpendapat bahwa emas dan Bitcoin mempertahankan nilai lebih baik daripada mata uang tradisional.
- **Tata kelola terdesentralisasi.** Pemegang token dapat mengusulkan perubahan dan memberikan suara terkait arah protokol.
- **Interoperabilitas.** Berada di ekosistem Cosmos memungkinkan Shade berinteraksi dengan chain lain sekaligus menjaga kerahasiaan transfer tersebut.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## Mengapa tercantum di sini

Shade adalah proyek terpisah dari Zcash. Proyek ini dicantumkan bersama alat privasi lainnya karena menerapkan gagasan serupa, yaitu state terenkripsi dan pengungkapan selektif, pada DeFi. Jika kamu mencari cara privat untuk melakukan swap atau menyimpan nilai saat ini, periksa kondisi terkini setiap proyek sebelum menggunakannya, dan utamakan alat yang dapat kamu verifikasi.

## Tautan

- [Shade Protocol situs web](https://shadeprotocol.io/)
- [Jalan Menuju Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Apa itu Shade Protocol? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari profil](https://messari.io/project/shade/profile)
