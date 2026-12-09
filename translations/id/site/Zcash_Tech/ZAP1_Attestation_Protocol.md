# ZAP1 Protokol Attestasi

ZAP1 memungkinkan aplikasi membuktikan bahwa sesuatu telah terjadi, seperti deployment, pembayaran, atau transfer, tanpa memublikasikan detailnya. Peristiwa di-hash ke dalam pohon Merkle, dan hanya root pohon yang ditulis ke Zcash, di dalam memo terlindungi. Siapa pun yang memegang proof dapat memeriksanya terhadap chain. Data peristiwa tetap privat.

> **Status:** ZAP1 adalah proyek open-source pihak ketiga, bukan standar Zcash yang telah diterima. Draf ZIP-nya, [PR #1243](https://github.com/zcash/zips/pull/1243), masih terbuka untuk ditinjau pada November 2026.

## Cara kerjanya

1. **Daftarkan jenis peristiwa.** Operator menentukan peristiwa yang ingin dipantau (deployment, pembayaran, transfer) dan mengirimkannya ke instans ZAP1 miliknya sendiri.
2. **Hash setiap peristiwa.** Setiap peristiwa menjadi daun, yang di-hash dengan BLAKE2b-256 yang dipisahkan domainnya, lalu daun ditambahkan ke pohon Merkle.
3. **Tambatkan root.** Saat ambang batas tercapai, root dikodekan sebagai memo `ZAP1:09` dan dikirim dalam transaksi Orchard terlindungi.
4. **Verifikasi.** Siapa pun yang memiliki hash daun dapat menelusuri jalur dari daun ke root hingga tambatan on-chain, tanpa memercayai operator.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Setiap operator menjalankan instansnya sendiri, dengan kunci, pohon, dan tambatannya sendiri. Tidak ada yang dibagikan antaroperator.

## Properti utama

- **Agnostik terhadap aplikasi:** operator Zcash mana pun dapat menentukan jenis peristiwa dan string personalisasinya sendiri.
- **Menjaga privasi:** payload peristiwa di-hash terlebih dahulu, sehingga hanya hash yang mencapai chain.
- **Dapat diverifikasi secara independen:** untuk memeriksa proof, Anda hanya memerlukan bundel proof dan akses ke chain, tanpa memerlukan apa pun dari operator.
- **Mengarah ke ZIP 302:** memo `ZAP1:09` saat ini adalah format transisi. Tujuan yang dinyatakan adalah mendaftarkan attestasi sebagai jenis payload [ZIP 302](https://zips.z.cash/zip-0302) setelah ZIP tersebut difinalisasi.

## Yang tersedia

| Komponen | Detail |
|---|---|
| Implementasi referensi | Rust, berlisensi MIT |
| SDK verifikasi | Crate Rust di crates.io, dengan build WASM |
| SDK JavaScript | Dipublikasikan di npm |
| Dekoder memo | Mengidentifikasi memo ZAP1, ZIP 302 TVLV, teks, biner, dan kosong |
| Kit kesesuaian | 29 pemeriksaan API dan 14 pemeriksaan protokol |
| Penambatan multipihak | Desain penandatanganan ambang batas 2-dari-3 FROST untuk menyiarkan tambatan |

Per Maret 2026, proyek ini mencatat 4 tambatan mainnet yang mencakup 14 daun. Angka-angka ini berasal dari tanggal tersebut. Periksa repositori proyek untuk angka terbaru.

## Sumber daya

- [Kode sumber](https://github.com/Frontier-Compute/zap1)
- [Spesifikasi protokol](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Panduan operator](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [SDK verifikasi (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Dekoder memo (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP draf, PR #1243](https://github.com/zcash/zips/pull/1243)
