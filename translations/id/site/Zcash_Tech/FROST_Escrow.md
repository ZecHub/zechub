<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST Escrow 2-dari-3

Escrow memungkinkan dua orang yang tidak saling memercayai untuk bertransaksi: uang pembeli dikunci sampai kesepakatan diselesaikan, dan pihak ketiga yang netral menyelesaikan perselisihan. Dengan [FROST](FROST.md), mekanisme ini berjalan di Zcash sebagai transaksi terlindungi biasa.

## Penyiapan

Pembeli, penjual, dan arbiter membuat grup FROST dengan ambang batas 2 dari 3. Masing-masing memegang satu bagian dari kunci otorisasi pembelanjaan; tidak ada yang memegang seluruh kunci. Alamat grup adalah alamat terlindungi biasa, dan dana baru yang dikirim ke sana masuk ke pool [Ironwood](Ironwood.md), yang telah aktif sejak NU6.3. Pool Orchard tidak lagi menerima nilai baru ([ZIP 258](https://zips.z.cash/zip-0258)). Pembeli membayar ke alamat tersebut dari dompet yang mendukung Ironwood.

FROST membagi hanya kunci otorisasi pembelanjaan ([ZIP 312](https://zips.z.cash/zip-0312)). Bagian kunci lainnya di balik alamat tersebut, `nk` dan `rivk`, tidak dibagi. [ZIP 2005](https://zips.z.cash/zip-2005) membuat grup menyepakati sebuah rahasia `sk` secara privat dan menurunkannya dari rahasia tersebut, yang juga mempertahankan jalur pemulihan kuantum Ironwood. Jadi, setiap anggota, termasuk arbiter, memegang full viewing key escrow.

Gunakan grup dan alamat baru untuk setiap kesepakatan agar sebuah bagian kunci dan viewing key-nya hanya dapat mengungkapkan atau memindahkan dana untuk satu kesepakatan.

## Tiga cara pembayaran

| Kasus | Penanda tangan | Hasil |
|---|---|---|
| Kesepakatan berjalan lancar | pembeli + penjual | penjual dibayar; arbiter tidak perlu menandatangani |
| Sengketa, penjual tidak mengirimkan barang | pembeli + arbiter | dana dikembalikan kepada pembeli |
| Sengketa, pengiriman terbukti | penjual + arbiter | penjual dibayar |

Tidak ada satu pihak pun yang dapat memindahkan dana sendirian, termasuk arbiter.

## Hal yang dilihat setiap pihak

- **Pembeli dan penjual:** dengan full viewing key escrow, mereka dapat melihat setoran, memo apa pun yang menyertainya, saldo, dan pembayaran keluar. Mereka juga dapat melihat transaksi (PCZT) yang diminta untuk ditandatangani.
- **Arbiter:** hal yang sama. Viewing key-nya menampilkan setoran, memo apa pun, saldo, dan pembayaran keluar, bahkan saat tidak ada sengketa. Jika terjadi sengketa, arbiter juga melihat bukti yang dipilih para pihak untuk dikirimkan. Arbiter tidak melihat dana lain milik para pihak karena alamat escrow tersebut baru dan hanya digunakan untuk satu kesepakatan.
- **Chain:** satu setoran terlindungi dan satu pembayaran terlindungi. Tanda tangan FROST diverifikasi seperti tanda tangan otorisasi pembelanjaan biasa dengan penanda tangan tunggal, sehingga chain tidak menunjukkan bahwa transaksi tersebut adalah escrow atau bahwa terjadi sengketa. Jika pembeli membayar dari dana Orchard, jumlah yang masuk ke Ironwood bersifat publik ([ZIP 318](https://zips.z.cash/zip-0318), draf; [ZecHub: Ironwood](Ironwood.md)).

## Saat arbiter menandatangani

Hanya setelah terjadi sengketa, dan hanya untuk pembayaran yang diputuskan arbiter. Sebelum menyerahkan bagiannya, penanda tangan yang cermat memeriksa transaksi itu sendiri, bukan hanya hash yang diminta untuk ditandatangani:

1. Arbiter menghitung ulang sighash dari PCZT dan hanya menandatangani hash tersebut. ZIP 312 mewajibkan penanda tangan memeriksa bahwa hash cocok dengan transaksinya.
2. Alamat yang disepakati menerima tepat sejumlah dana yang disepakati.
3. Biayanya adalah biaya konvensional [ZIP 317](https://zips.z.cash/zip-0317) untuk transaksi ini.
4. Setiap note yang dibelanjakan berasal dari alamat escrow.
5. Tidak ada output lain, kecuali kembalian ke alamat escrow.
6. Transaksi memiliki tinggi kedaluwarsa, sehingga transaksi yang telah ditandatangani tetapi tidak pernah ditambang menjadi tidak valid.

Arbiter menolak semua hal lainnya. Zcash Foundation`frost-client` hanya menampilkan kepada penanda tangan pesan berkode heksadesimal yang perlu disetujui ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), sehingga pemeriksaan ini memerlukan alat yang membaca PCZT.

Sebagai opsi, arbiter dapat menandatangani keputusannya (siapa yang dibayar, berapa jumlahnya, dan alasannya) dan mengirimkannya hanya kepada pembeli dan penjual. Jika memo pembayaran memuat hash keputusan tersebut, pemenang dapat menghubungkan keputusan itu dengan transaksi di kemudian hari. Keputusan tidak dipublikasikan secara default karena keputusan publik akan menunjukkan bahwa terjadi sengketa.

## Batasan yang perlu diketahui

- **Kolusi:** dua penanda tangan mana pun dapat mengirim dana ke alamat mana saja. Arbiter bersama salah satu pihak dapat mencurangi pihak lainnya. Pilih arbiter yang memiliki sesuatu untuk dipertaruhkan, dan batasi nilai kesepakatan agar sesuai dengan tingkat kepercayaan tersebut.
- **Pembuatan kunci:** gunakan distributed key generation (DKG) jika memungkinkan. Jika menggunakan dealer tepercaya, dealer dapat melihat semua bagian kunci.
- **Kelangsungan:** jika dua pihak menghilang, dana akan tertahan. Note terlindungi tidak memiliki skrip, sehingga tidak ada pengembalian dengan timelock, seperti "setelah blok N, hanya pembeli yang dapat membelanjakan dana". Tinggi kedaluwarsa transaksi ([ZIP 203](https://zips.z.cash/zip-0203)) hanya membuat transaksi yang belum ditambang menjadi tidak valid setelah tinggi tersebut; mekanisme ini tidak pernah mengirim dana kembali. Lock time juga tidak membantu: mekanisme itu hanya mengikat melalui nomor urut input transparan, sehingga transaksi tanpa input transparan bersifat final apa pun lock time-nya (lihat `IsFinalTx` di [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) dan `Transaction::lock_time` di [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Cadangan:** setiap pihak mencadangkan bagian kunci, paket kunci publik grup, dan materi viewing key: `sk` di bawah ZIP 2005, atau setidaknya full viewing key (`ak`, `nk`, `rivk`). Paket kunci publik hanya memuat kunci grup dan bagian verifikasi milik para penanda tangan. `nk` dan `rivk` tidak dapat dibuat ulang dari paket tersebut, dan tanpa keduanya tidak seorang pun dapat menemukan atau membelanjakan note escrow. Full viewing key cukup untuk menemukan dan membelanjakan note saat ini, tetapi tidak mempertahankan jalur pemulihan kuantum ZIP 2005, yang memerlukan `sk` (atau `qsk`). Jika viewing key berasal dari `zcash-sign` (seperti dalam demo predgeAI di bawah), key tersebut tidak dapat dihitung ulang dari kunci grup, jadi cadangkanlah. Perbaikan bagian kunci merupakan fitur pustaka Zcash FoundationFROST, bukan alat baris perintah: `frost-core` memiliki [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) yang memungkinkan dua penanda tangan membantu penanda tangan ketiga membuat ulang bagian kunci yang hilang, dan ciphersuite RedPallas di `reddsa` yang digunakan alat-alat tersebut menyediakannya ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` dan `zcash-sign` tidak memiliki perintah untuk melakukannya. Kehilangan dua bagian kunci berarti kehilangan dana.

## Implementasi

- **[Zcash Foundation FROST tools](https://github.com/ZcashFoundation/frost-tools)** (MIT atau Apache-2.0): alat baris perintah demo: `frost-client` untuk pembuatan kunci dan penandatanganan, `frostd` untuk meneruskan pesan antarpartisipan, dan `zcash-sign` untuk menambahkan tanda tangan FROST ke Orchard atau Ironwood PCZT. Dukungan penandatanganan Ironwood (v6) ditambahkan di [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). Pada jaringan tempat NU7 aktif, seperti testnet saat ini, `zcash-sign` dari `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) tidak dapat menandatangani: dependensi yang dipatoknya tidak mengenali id cabang konsensus NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Demo predgeAI di bawah menandatangani di testnet dengan commit tersebut ditambah [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) yang memperbaruinya ke revisi librustzcash yang digunakan (`zcash-devtool``eb38d7a`). Hanya `sign` yang berfungsi dalam build tersebut, jadi kuncinya tetap berasal dari `zcash-sign` yang belum ditambal. Catatan: pembuatan kunci `zcash-sign` saat ini tidak menghasilkan kunci ZIP 2005 (`use_qsk`), sehingga note yang diterima dengan kunci tersebut kehilangan jalur pemulihan kuantum: viewing key dibuat menggunakan konstruktor Orchard[`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) (lihat [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): prototipe penanda tangan FROST 2-dari-3 untuk Ironwood dengan kunci ZIP 2005 dan co-signer yang memeriksa PCZT itu sendiri. Prototipe ini mencakup [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (dimulai di [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) dan [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (ditambahkan di [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): format draf yang dapat diadopsi co-signer lain untuk menguji apakah mereka menolak PCZT yang diutak-atik. Sejauh ini, hanya kasus milik frost-zec sendiri yang telah digabungkan. Prototipe: bagian kunci dan `sk` disimpan tanpa enkripsi, jadi gunakan hanya untuk jumlah kecil. Pengungkapan: frost-zec ditulis dan dikelola oleh Khadim (OpenPGP-Wallet). Predge, yang menjalankan demo predgeAI di bawah, bukan pembuatnya; pembuatnya mencantumkan Predge sebagai pengelola untuk kasus pengujian manipulasi ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), dan Predge sedang menyiapkan satu kasus untuk mereka.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): demo testnet dengan dealer tepercaya untuk escrow 2-dari-3 ini, dengan keputusan arbiter yang ditandatangani dan transport pesan stub. Demo ini dijalankan oleh Predge yang berperan sebagai arbiter. Jangan gunakan untuk dana sungguhan.

## Bacaan lanjutan

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST & Penitipan dengan Ambang Batas](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST untuk Multitanda Tangan Otorisasi Pembelanjaan](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Kemampuan Pemulihan Kuantum](https://zips.z.cash/zip-2005) (bagian "Penggunaan dengan FROST")
- Buku [Zcash Foundation FROST: Zcash detail teknis](https://frost.zfnd.org/zcash/technical-details.html) (derivasi kunci dan pencadangan)
