<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Anonimitas Mixnet untuk Zcash

Pool terlindungi Zcash menyembunyikan jumlah, pengirim, dan penerima di blockchain. Namun, pool tersebut tidak menyembunyikan jalur jaringan antara dompet dan server lightwallet. Mixnet Nym menambahkan perlindungan lapisan jaringan yang sebelumnya tidak ada. Menurut pengumuman Nym, integrasi ini sudah aktif di dompet produksi (Zingo, Zkool).

> **Sumber:** [Bagaimana Nym menambahkan anonimitas ke dompet Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 Oktober 2026).

## Apa yang dilindungi

Nym memecah paket transaksi (biasanya berisi 7–15 KB data pembelanjaan dan proof ZK) menjadi paket Sphinx, lalu merutekannya melalui mixnet. Ini:

- Menyembunyikan IP pengirim dari server lightwallet
- Mencampur lalu lintas dengan lalu lintas Nym lainnya
- Memberikan entropi sekitar 17 bit pada pengaturan default, dengan set anonimitas yang disebutkan berjumlah lebih dari 100.000 pengguna

Pembayaran dan permintaan harga di Zingo v7 mengikuti jalur ini secara default.

## Apa yang tidak dilindungi

Sinkronisasi blockchain, kueri nullifier, pengambilan transaksi, dan lalu lintas mempool saat ini menggunakan koneksi indexer biasa. Metadata di tingkat perangkat atau aplikasi di luar paket yang dicampur juga tidak termasuk dalam cakupan Nym.

Jika model ancaman kamu mengharuskan lalu lintas sinkronisasi disembunyikan, gunakan dompet native mixnet bersama NymVPN di tingkat sistem. Lihat [Nym VPN](/guides/nym-vpn).

## Dompet

| Dompet | Status | Catatan |
| --- | --- | --- |
| Zingo v7 | Aktif, default | `makers run-cli` menyertakan `nym-proxy`. Sesi dimulai secara offline; `--online`, `--remember-online`, atau `--server` memberikan persetujuan. |
| Zkool | Aktif | Integrasi mixnet native. |
| Lainnya | Melalui NymVPN | Rutekan dompet melalui mode Mixnet di tingkat sistem. |

Detail penyiapan untuk jalur di tingkat dompet tersedia di [Rutekan Lalu Lintas Dompet Zcash Melalui Mixnet Nym](/guides/nym-mixnet-wallet-setup).

## Perbedaan kecepatan

| Rute | Latensi relatif | Pencampuran | Catatan |
| --- | --- | --- | --- |
| Clearnet | 1× | Tidak ada | Acuan |
| Tor | ~3,7× | Tidak ada (aliran FIFO) | Pihak lawan global masih dapat mengorelasikan lalu lintas |
| Mixnet Nym | ~12,5× (~3,4 dtk per siaran) | Ya | Paling lambat, dengan perlindungan terkuat |

Memperbesar basis pengguna Nym bersama meningkatkan anonimitas dengan lebih efektif daripada menambahkan latensi ekstra.

## Kebersihan lapisan aplikasi: nym-swizzle-zcash

Perlindungan lapisan jaringan saja tidak cukup. Bahkan dengan mixnet atau VPN yang sempurna, server lightwallet masih dapat menghubungkan sesi dengan mengamati pola di lapisan aplikasi:

- Rangkaian titik lanjut: Klien melanjutkan sinkronisasi tepat dari `previous end + 1`, sehingga server dapat menghubungkan sesi hanya berdasarkan tinggi blok.
- Sinkronisasi lalu kirim: Dompet langsung melakukan sinkronisasi sebelum menyiarkan transaksi, sehingga server dapat mengaitkan transaksi dengan sesi sinkronisasi sebelumnya.

Crate [`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) menerapkan kebijakan kebersihan khusus Zcash yang menangani kedua hal tersebut. Crate ini mengemas primitif umum `nym-swizzle` menjadi kebijakan yang memahami blockchain untuk light client.

### Rentang sinkronisasi terkuantisasi

Permintaan diperluas ke kisi berskala jaringan dengan sel berukuran satu hari. Titik awal dibulatkan ke bawah dan titik akhir dibulatkan ke atas. Rentangnya deterministik, berurutan, dan tidak tumpang tindih. Pemeriksaan reorg tetap berada di dalam rentang yang diperluas agar titik lanjut yang tepat tidak terungkap. Anonimitas berasal dari tabrakan (banyak dompet menghasilkan batas yang sama), bukan dari derau.

### Siaran yang dipisahkan

Pengiriman transaksi ditunda mengikuti distribusi eksponensial (rata-rata 144 blok ≈ 3 jam, maksimum 576 blok ≈ 12 jam) yang sesuai dengan penjadwalan transfer ZIP 318. Penundaan melebihi masa hidup proses yang umum, sehingga jadwal disimpan secara persisten. Transaksi baru dibuat saat waktu pengiriman tiba, berdasarkan tip terbaru. Sinkronisasi dan siaran sebaiknya menggunakan server yang berbeda.

Crate ini menyediakan trait `BlockSource` dan `TxBroadcaster`, dapat dikompilasi untuk `wasm32-unknown-unknown`, dan tidak memiliki tumpukan jaringan sendiri. Lihat dokumentasi [Nym](https://nym.com/docs/developers/swizzle/zcash) untuk API lengkap dan contohnya.

## Sumber

- [Bagaimana Nym menambahkan anonimitas ke dompet Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 Oktober 2026
- [nym-swizzle-zcash: Kebijakan Kebersihan untuk Light Client Zcash](https://nym.com/docs/developers/swizzle/zcash) — Dokumentasi Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Rutekan Lalu Lintas Dompet Zcash Melalui Mixnet Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
