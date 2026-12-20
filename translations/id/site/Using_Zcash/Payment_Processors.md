<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Pemroses

Delapan cara menerima ZEC sebagai merchant, dibandingkan berdampingan. Masing-masing diperiksa berdasarkan situs dan API penyedia pada **29 Juli 2026**. Dukungan untuk koin privasi sering berubah, jadi pastikan di situs penyedia sebelum kamu mengintegrasikannya.

## Mana yang harus dipilih

Untuk privasi dan kendali maksimal, gunakan **BTCPay Server**, **CipherPay** yang di-host sendiri, atau **Zcash Payment Service** jika kamu bisa menambahkan sedikit kode ke situsmu. Ketiganya mendukung transaksi terlindungi, bersifat open source, dan tidak menyimpan dana untukmu.

Untuk menerima pembayaran di toko, bukan secara online, gunakan **Flexa**.

Untuk gateway yang di-host dengan pembayaran transparan, gunakan **NOWPayments**. **Plisio** telah menangguhkan pembayaran (lihat pemberitahuan bertanggal di entrinya di bawah), jadi jangan pilih layanan itu untuk saat ini.

Satu hal yang perlu diingat: pemroses yang hanya mendukung transaksi transparan akan memublikasikan setiap jumlah pembayaran dan alamat di blockchain. Dan dengan pemroses non-kustodial yang di-host, kamu menyerahkan viewing key, sehingga perusahaan dapat melihat pembayaranmu meskipun tidak bisa membelanjakannya. Hosting sendiri adalah satu-satunya cara untuk menghindarinya.

**Peringatan layanan ZGo, 29 Juli 2026.** Backend ZGo di api.zgo.cash mengembalikan HTTP 503 pada setiap endpoint saat halaman ini diperiksa. Proyek ini tidak ditinggalkan dan pengelolanya aktif di komunitas bulan ini, tetapi pastikan layanannya berjalan sebelum kamu mengandalkannya.

## Bandingkan pilihannya

[[

### Cara membaca kartu

- **Kustodi** menunjukkan apakah pemroses menyimpan ZEC milikmu. Non-kustodial berarti dana masuk ke dompet yang kamu kendalikan.
- **ZEC** menunjukkan apakah pembayaran bisa masuk ke pool terlindungi. Hanya transparan berarti jumlah dan alamatnya terlihat publik di blockchain.
- **Hosting sendiri** menunjukkan apakah kamu bisa menjalankan perangkat lunaknya sendiri tanpa perusahaan sebagai perantara.
- **Biaya merchant** tidak termasuk Zcash biaya jaringan, yang selalu dibayar oleh seseorang.

Jika penyedia tidak memublikasikan suatu informasi, entrinya akan menyebutkan "tidak dinyatakan" atau "tidak didokumentasikan" alih-alih menebak. Itu tidak sama dengan "tidak ada".

## [CipherPay](https://www.cipherpay.app)

*Terima Zcash dalam hitungan menit, non-kustodial, tanpa data pembeli, tanpa perantara.*

Kamu memberikan viewing key khusus untuk melihat transaksi kepada CipherPay, sehingga pembayaran langsung masuk ke dompetmu sendiri dan layanan itu tidak pernah menyimpan dana. Layanan ini menggunakan alamat baru untuk setiap faktur.

Hanya Orchard. Tidak ada dukungan Sapling atau transparan, meskipun README repositorinya menyebutkan Sapling.

Biayanya 1% per pembayaran, dan gratis jika kamu menjalankannya sendiri. Semuanya bersifat open source, tersedia sebagai biner Rust dengan SQLite atau sebagai image Docker. Tidak ada KYC, dan pembeli tidak memerlukan akun.

Integrasi mencakup Shopify, WooCommerce, REST API, checkout yang di-host, tautan pembayaran, dan QR untuk pembayaran langsung.

Ada dua hal yang perlu dipertimbangkan. Layanan ini diluncurkan pada Februari 2026 dan belum memiliki audit keamanan yang dipublikasikan. Pada paket hosting, operator memegang viewing key milikmu sehingga bisa melihat pembayaranmu. Hosting sendiri mengatasi hal itu. Pembayaran terlindungi juga bersifat final, jadi untuk pengembalian dana, pembeli perlu memberikan alamat kepadamu.

**Terakhir diverifikasi:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server adalah pemroses pembayaran mata uang kripto open source yang di-host sendiri.*

Pilihan terkuat dalam hal kustodi. Backend dompetnya hanya bisa melihat transaksi dan tidak menyimpan seed atau kunci rahasia, jadi server yang diretas pun tidak dapat membelanjakan danamu.

Hanya mendukung transaksi terlindungi, mencakup Sapling, Orchard, dan Unified Addresses. Tidak ada opsi transparan, jadi jangan mengandalkannya.

Untuk memasangnya, kamu memerlukan fork Docker btcpay-zcash di branch feat/zec, ditambah viewing key yang diekspor dari dompet seperti Zkool atau Zingo. Secara default, layanan ini terhubung ke lightwalletd jarak jauh, atau kamu bisa menjalankan Zebra dan lightwalletd sendiri.

Ada satu batasan yang perlu diketahui: plugin ini menggunakan satu dompet Zcash untuk setiap toko dalam satu instance, jadi jangan jalankan di server bersama. Dukungan untuk dompet per toko sedang dikerjakan.

Perangkat lunaknya tidak dikenai biaya. Kamu membayar Zcash biaya jaringan dan biaya hosting.

**Terakhir diverifikasi:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Pemroses Zcash payment gratis yang di-host sendiri untuk merchant online, dijalankan sebagai container Docker atau disematkan sebagai crate Rust.*

Pemroses gratis dan open source (MIT) yang dibuat oleh Andrew Arnott, yang sudah menggunakannya untuk pembayaran sungguhan di aplikasinya sendiri.

Layanan ini hanya menyimpan incoming viewing key (UIVK). Layanan ini dapat melihat pembayaran masuk, tetapi tidak bisa membelanjakannya, sehingga server yang diretas pun tidak dapat memindahkan danamu. Key tetap berada di server milikmu, jadi tidak ada perusahaan yang melihat pembayaranmu.

Setiap checkout menggunakan unified address baru dengan receiver Sapling dan Orchard, tanpa receiver transparan. Pembayaran langsung masuk ke dompetmu sendiri.

Tidak ada biaya, akun, atau pengukur penggunaan. Kamu membayar Zcash biaya jaringan dan hosting.

Layanan ini hanya bisa di-host sendiri: satu container Docker, atau crate Rust di dalam aplikasi yang sudah kamu jalankan. Layanan ini membaca chain dari server lightwalletd pilihanmu, jadi kamu tidak memerlukan full node.

Penyiapannya memerlukan kode, bukan plugin. Saat checkout, situsmu meminta alamat pembayaran dan kode QR dari layanan ini. Lalu layanan tersebut memberi tahu situsmu saat pembayaran masuk melalui webhook bertanda tangan. Tersedia klien npm untuk backend JavaScript dan TypeScript, serta [toko demo](https://github.com/nerdcash/zcash-payment-demo-store) open source yang bisa kamu jadikan contoh. Tidak ada plugin Shopify atau WooCommerce, jadi kamu perlu mengendalikan kode situsmu atau meminta bantuan developer yang bisa melakukannya.

Hal yang perlu dipertimbangkan. Layanan ini masih baru: repositorinya dimulai pada Juni 2026, klien npm masih di versi 0.1, belum ada rilis bertag, dan belum ada audit keamanan yang dipublikasikan. API-nya tidak memiliki login sendiri, jadi simpan di jaringan privat dan jangan pernah membukanya ke internet. Seperti pembayaran terlindungi lainnya, untuk pengembalian dana pembeli perlu memberikan alamat kepadamu.

**Terakhir diverifikasi:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo adalah platform pembayaran elektronik yang mengirim dana langsung dari pelanggan kepadamu, tanpa melibatkan pihak ketiga.*

Layanan kasir yang dijalankan di browser, sehingga laptop, tablet, atau ponsel bisa menjadi perangkat checkout. Tersedia juga plugin WooCommerce dan REST API. Layanan ini dibuat oleh Vergara Technologies dan didanai oleh Zcash Community Grants, termasuk saat berpindah dari zcashd ke Zebra.

Dana mengalir langsung dari pelanggan ke dompetmu, tanpa perantara.

Mendukung transaksi terlindungi, mencakup Sapling dan Orchard melalui Unified Addresses, serta mengikuti ZIP 321. Tidak ada sumber terkini yang menyatakan bahwa layanan ini menangani alamat transparan, jadi halaman ini tidak lagi menyatakan demikian.

Kamu sebenarnya tidak bisa meng-host layanan ini sendiri. ZGo menjalankan infrastruktur Zcash untukmu dan tidak memublikasikan panduan penerapan. Kodenya tersedia untuk umum di Git server milik pengelola, meskipun salinan GitLab yang biasanya ditemukan adalah mirror usang dari 2022.

Layanan ini juga tidak gratis. ZGo menjual sesi prabayar dan memerlukan sesi Pro untuk WooCommerce, tetapi halaman harganya saat ini tidak dapat diakses, jadi tidak ada angka yang dicantumkan di sini.

**Terakhir diverifikasi:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa adalah jaringan pembayaran yang memungkinkan pelanggan membelanjakan aset digital, termasuk Zcash, di lokasi ritel menggunakan dompet kustodi mandiri.*

Flexa bukan gateway checkout, jadi bukan pengganti layanan lain di sini. Pelanggan membuka dompet berkemampuan Flexa seperti Zodl, menunjukkan kode sekali pakai, lalu toko memindainya. Tidak ada faktur ZEC atau plugin e-commerce.

Pelanggan tetap memegang koinnya sendiri hingga saat pembayaran. Sebagai merchant, kamu tidak pernah menerima ZEC. Flexa menyelesaikan pembayaran kepadamu dalam mata uang pilihanmu, jadi mereka yang menangani urusan kripto.

Pengumuman Flexa sendiri menjelaskan bahwa integrasi Zcash memungkinkan pembayaran dengan ZEC terlindungi. Jenis alamat yang digunakan Flexa untuk menerima pembayaran tidak dipublikasikan di mana pun.

Biayanya 1% per pembayaran, termasuk konversi dan kustodi tanpa biaya tambahan.

Layanan ini tersedia di Amerika Serikat dan, sejak Juli 2026, di 37 negara dan wilayah SEPA. Tidak dinyatakan apakah ZEC secara khusus dapat dibelanjakan di Eropa.

**Terakhir diverifikasi:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments adalah gateway pembayaran kripto yang memudahkan merchant menerima Zcash payments dan donasi.*

Tidak mendukung transaksi terlindungi. Dokumentasinya meminta kamu menetapkan alamat transparan untuk Zcash, dan ZEC adalah satu-satunya koin yang mereka sebutkan secara khusus untuk tujuan itu. Setiap pembayaran yang kamu terima bersifat publik di blockchain.

Secara default bersifat non-kustodial. FAQ mereka menyatakan bahwa mereka tidak menyimpan dana dan tidak pernah memegang kunci privat. Ada saldo kustodi opsional, jadi periksa pengaturan akunmu jika ingin memastikannya.

Biayanya 0,5% untuk pembayaran langsung, atau 1% untuk pembayaran multi-mata uang, nilai tetap, atau "biaya dibayar pengguna", ditambah biaya jaringan.

Tersedia secara global kecuali di wilayah yang melarangnya. Kamu tidak perlu KYC untuk mulai menerima kripto, hanya untuk menarik fiat.

**Terakhir diverifikasi:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio adalah gateway pembayaran mata uang kripto yang mencantumkan dukungan Zcash. Pemrosesan pembayaran saat ini ditangguhkan; lihat pemberitahuan bertanggal di atas.*

> **Pembayaran ditangguhkan — diperiksa 12 November 2026.** Plisio[beranda](https://plisio.net/) menyatakan bahwa pembayaran masuk dan keluar ditangguhkan sementara selama proses pemulihan berlangsung. Hubungi penyedia sebelum mengirim dana. Halaman khusus Zcash saat ini mengembalikan 404; ini tidak membuktikan bahwa ZEC telah dihapus dari daftar. Detail biaya, kustodi, dan dukungan jenis alamat di bawah terakhir ditinjau pada 29 Juli 2026 dan belum diverifikasi ulang.

Anggap layanan ini kustodial. Materi pemasaran Plisio menyebutnya non-kustodial, tetapi halaman bantuannya sendiri menjelaskan saldo yang disimpan di platform, penyimpanan dingin, dan proses penarikan. Klaim non-kustodial itu tidak dapat dikonfirmasi.

Plisio tidak pernah menyebutkan jenis alamat Zcash yang digunakan, jadi anggap saja transparan sampai ada konfirmasi sebaliknya.

Dompetnya gratis, gateway dan API dikenai biaya 0,5%, sedangkan White Label 1,5%. White Label adalah layanan mereka yang di-host dengan merek ulang, bukan layanan yang di-host sendiri.

Kamu tidak memerlukan KYC untuk menerima pembayaran, dan tidak ada daftar negara yang dibatasi yang dipublikasikan.

**Terakhir diverifikasi:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay adalah platform pembayaran mata uang kripto yang mendukung Zcash payments.*

Binance menolak ZEC yang dikirim dari alamat terlindungi. Penolakan itulah alasan alamat TEX dibuat.

Layanan ini sepenuhnya kustodial. Pembayaran berpindah secara off-chain di antara dompet Binance Pay, dan kamu memerlukan akun Binance terverifikasi.

Transfer antar-dompet gratis, pembayaran merchant dikenai biaya 0,8% hingga maksimum 5 USD, dan merchant Mini Program membayar 1%.

Periksa ketersediaannya di wilayahmu sebelum mengandalkannya. Binance Pay tidak tersedia di sejumlah negara dan industri, ZEC telah dihapus dari daftar untuk pengguna di Prancis, Spanyol, Italia, dan Polandia sejak 2023, dan layanannya di EEA terganggu akibat MiCA.

**Terakhir diverifikasi:** 2026-07-29

## Tidak lagi menerima ZEC

Kedua layanan ini pernah dicantumkan di sini. Daftar mata uang terkini di situs masing-masing penyedia diperiksa pada 29 Juli 2026 dan Zcash sudah tidak ada di keduanya.

**CoinPayments** tidak mencantumkan ZEC dalam daftar koin v2, daftar lama, atau API mata uang aktifnya, dan artikel Zcash kini mengarah ke beranda.

**CoinGate** tidak mencantumkan ZEC di halaman mata uang yang didukung atau API publiknya. Tidak ada pengumuman penghapusan dari daftar, jadi alasan dan tanggalnya tidak diketahui.

Jika salah satunya kembali menerima Zcash, tambahkan lagi dengan tanggal verifikasi terbaru.

## Menjaga keakuratan halaman ini

Dukungan untuk koin privasi bisa berubah, jadi keakuratan halaman ini bergantung pada kapan terakhir kali diperiksa. Saat meninjaunya:

1. Periksa daftar mata uang atau API milik penyedia. Daftar pihak ketiga sudah kedaluwarsa untuk kedua pemroses yang dihapus di atas.
2. Periksa jenis alamat Zcash yang didukung. "Mendukung Zcash" biasanya hanya berarti alamat transparan.
3. Perbarui tanggal verifikasi di tabel dan bagian penyedia tersebut.
