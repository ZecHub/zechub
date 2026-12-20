<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Pemroses

Delapan cara menerima ZEC sebagai merchant, dibandingkan berdampingan. Masing-masing diperiksa melalui situs dan API penyedianya pada **29 Juli 2026**. Dukungan untuk koin privasi sering berubah, jadi pastikan kembali melalui situs penyedia sebelum mengintegrasikannya.

## Yang mana yang sebaiknya dipilih

Untuk privasi dan kendali maksimal, gunakan **BTCPay Server**, **CipherPay** yang di-host sendiri, atau **Zcash Payment Service** jika kamu bisa menambahkan sedikit kode ke situsmu. Ketiganya mendukung transaksi terlindungi, bersumber terbuka, dan tidak menyimpan dana untukmu.

Untuk menerima pembayaran di toko, bukan secara online, gunakan **Flexa**.

Untuk gateway hosted yang menerima pembayaran transparan, gunakan **NOWPayments**. **Plisio** telah menangguhkan pembayaran (lihat pemberitahuan bertanggal di bagian bawah), jadi jangan pilih layanan itu untuk saat ini.

Satu hal yang perlu diingat: pemroses yang hanya mendukung transaksi transparan memublikasikan setiap jumlah pembayaran dan alamat di blockchain. Dan dengan pemroses non-kustodial hosted mana pun, kamu menyerahkan viewing key-mu, sehingga perusahaan tersebut bisa melihat pembayaranmu meskipun tidak bisa membelanjakannya. Meng-host sendiri adalah satu-satunya cara untuk menghindarinya.

**Peringatan layanan ZGo, 29 Juli 2026.** Backend ZGo di api.zgo.cash mengembalikan HTTP 503 pada setiap endpoint saat halaman ini diperiksa. Proyek ini tidak terbengkalai dan pengelolanya aktif di komunitas bulan ini, tetapi pastikan layanannya berjalan sebelum kamu mengandalkannya.

## Bandingkan opsinya

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Cara membaca kartu

- **Kustodi** menunjukkan apakah pemroses menyimpan ZEC milikmu. Non-kustodial berarti dana masuk ke dompet yang kamu kendalikan.
- **ZEC terlindungi** menunjukkan apakah pembayaran bisa masuk ke pool terlindungi. Hanya transparan berarti jumlah dan alamatnya terbuka untuk umum di blockchain.
- **Di-host sendiri** menunjukkan apakah kamu bisa menjalankan perangkat lunaknya sendiri, tanpa perusahaan sebagai perantara.
- **Biaya merchant** tidak mencakup Zcash biaya jaringan, yang selalu dibayar oleh seseorang.

Jika penyedia tidak memublikasikan suatu informasi, keterangannya akan menyebut "tidak dinyatakan" atau "tidak didokumentasikan", alih-alih menebak. Itu tidak sama dengan "tidak ada".

## [CipherPay](https://www.cipherpay.app)

*Terima Zcash dalam hitungan menit, Non-kustodial, Tanpa data pembeli, Tanpa perantara.*

Kamu memberikan CipherPay viewing key hanya untuk melihat, sehingga pembayaran langsung masuk ke dompetmu sendiri dan layanan ini tidak pernah menyimpan dana. Layanan ini menggunakan alamat baru untuk setiap invoice.

Orchard saja. Tidak ada Sapling atau dukungan transparan, meskipun README repositori menyebut Sapling.

Biayanya 1% per pembayaran, dan gratis sepenuhnya jika kamu menjalankannya sendiri. Semuanya bersumber terbuka, tersedia sebagai biner Rust dengan SQLite atau sebagai image Docker. Tidak ada KYC, dan pembeli tidak memerlukan akun.

Integrasinya mencakup Shopify, WooCommerce, REST API, checkout hosted, tautan pembayaran, dan QR untuk pembayaran langsung.

Ada dua hal yang perlu dipertimbangkan. Layanan ini diluncurkan pada Februari 2026 dan belum memiliki audit keamanan yang dipublikasikan. Selain itu, pada paket hosted, operator memegang viewing key-mu sehingga bisa melihat pembayaranmu. Meng-host sendiri menghilangkan risiko itu. Pembayaran terlindungi juga bersifat final, jadi untuk pengembalian dana, pembeli harus memberikan alamat kepadamu.

**Terakhir diverifikasi:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server adalah pemroses pembayaran mata uang kripto sumber terbuka yang di-host sendiri.*

Pilihan terbaik dari segi kustodi. Backend dompetnya hanya dapat melihat transaksi dan tidak menyimpan seed atau secret key, sehingga server yang disusupi pun tidak bisa membelanjakan uangmu.

Hanya mendukung transaksi terlindungi, termasuk Sapling, Orchard, dan Unified Addresses. Tidak ada opsi transparan, jadi jangan mengandalkannya.

Untuk menginstalnya, kamu memerlukan fork Docker btcpay-zcash pada branch feat/zec, serta viewing key yang diekspor dari dompet seperti Zkool atau Zingo. Secara default, layanan ini terhubung ke lightwalletd jarak jauh, atau kamu bisa menjalankan Zebra dan lightwalletd sendiri.

Satu batasan yang perlu diketahui: plugin ini menggunakan satu dompet Zcash untuk semua toko pada satu instance, jadi jangan jalankan di server bersama. Dukungan dompet per toko sedang dikerjakan.

Perangkat lunaknya sendiri tidak dikenai biaya. Kamu membayar Zcash biaya jaringan dan biaya hosting.

**Terakhir diverifikasi:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Pemroses Zcash payment gratis yang di-host sendiri untuk merchant online, dijalankan sebagai container Docker atau disematkan sebagai crate Rust.*

Pemroses gratis dan bersumber terbuka (MIT) yang dibuat oleh Andrew Arnott, yang sudah menggunakannya untuk pembayaran sungguhan di aplikasinya sendiri.

Layanan ini hanya menyimpan incoming viewing key (UIVK). Layanan ini bisa melihat pembayaran masuk, tetapi tidak bisa membelanjakannya, sehingga server yang disusupi pun tidak dapat memindahkan danamu. Key tetap berada di server milikmu, jadi tidak ada perusahaan yang bisa melihat pembayaranmu.

Setiap checkout mendapat unified address baru dengan penerima Sapling dan Orchard tanpa penerima transparan. Pembayaran langsung masuk ke dompetmu sendiri.

Tidak ada biaya, akun, atau pengukur penggunaan. Kamu membayar Zcash biaya jaringan dan hosting.

Layanan ini hanya bisa di-host sendiri: satu container Docker, atau crate Rust di dalam aplikasi yang sudah kamu jalankan. Layanan ini membaca blockchain dari server lightwalletd pilihanmu, jadi kamu tidak memerlukan full node.

Penyiapannya memerlukan kode, bukan plugin. Situsmu meminta alamat pembayaran dan kode QR dari layanan saat checkout, lalu layanan memberi tahu situsmu saat dana masuk melalui webhook bertanda tangan. Tersedia klien npm untuk backend JavaScript dan TypeScript, serta [toko demo](https://github.com/nerdcash/zcash-payment-demo-store) bersumber terbuka yang bisa kamu jadikan contoh. Tidak ada plugin Shopify atau WooCommerce, jadi kamu perlu mengendalikan kode situsmu sendiri atau meminta developer yang bisa melakukannya.

Hal-hal yang perlu dipertimbangkan. Layanan ini masih baru: repositorinya dimulai pada Juni 2026, klien npm-nya masih versi 0.1, belum ada rilis bertag, dan belum ada audit keamanan yang dipublikasikan. API-nya tidak memiliki login sendiri, jadi gunakan di jaringan privat dan jangan pernah membukanya ke internet. Seperti pembayaran terlindungi lainnya, pengembalian dana memerlukan alamat dari pembeli.

**Terakhir diverifikasi:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo adalah platform pembayaran elektronik yang mengirim pembayaran langsung dari pelanggan kepadamu, tanpa melibatkan pihak ketiga.*

Mesin kasir yang dijalankan di browser, sehingga laptop, tablet, atau ponsel bisa menjadi checkout. Tersedia juga plugin WooCommerce dan REST API. Layanan ini dibuat oleh Vergara Technologies dan didanai oleh Zcash Community Grants, termasuk saat beralih dari zcashd ke Zebra.

Dana berpindah langsung dari pelanggan ke dompetmu, tanpa perantara.

Mendukung transaksi terlindungi, termasuk Sapling dan Orchard melalui Unified Addresses, serta mengikuti ZIP 321. Tidak ada sumber terkini yang menyatakan bahwa layanan ini menangani alamat transparan, jadi halaman ini tidak lagi mengklaimnya.

Kamu tidak bisa benar-benar meng-host layanan ini sendiri. ZGo menjalankan infrastruktur Zcash untukmu dan tidak menerbitkan panduan deployment. Kodenya tersedia untuk umum di Git server milik pengelola, meskipun salinan GitLab yang biasanya ditemukan adalah mirror usang dari 2022.

Layanan ini juga tidak gratis. ZGo menjual sesi prabayar dan memerlukan sesi Pro untuk WooCommerce, tetapi halaman harganya saat ini tidak bisa diakses, jadi tidak ada angka yang dicantumkan di sini.

**Terakhir diverifikasi:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa adalah jaringan pembayaran yang memungkinkan pelanggan membelanjakan aset digital, termasuk Zcash, di lokasi ritel menggunakan dompet kustodi mandiri.*

Flexa bukan gateway checkout, jadi layanan ini tidak bisa menjadi swap untuk opsi lain di sini. Pelanggan membuka dompet yang mendukung Flexa seperti Zodl, menampilkan kode sekali pakai, lalu toko memindainya. Tidak ada invoice ZEC atau plugin e-commerce.

Pelanggan menyimpan koinnya sendiri sampai saat membayar. Kamu sebagai merchant tidak pernah menerima ZEC. Flexa menyelesaikan pembayaran kepadamu dalam mata uang pilihanmu, sehingga urusan kripto ditangani oleh mereka.

Pengumuman resmi Flexa menyebut integrasi Zcash sebagai pembayaran menggunakan ZEC terlindungi. Jenis alamat yang digunakan untuk menerima pembayaran oleh Flexa tidak dipublikasikan di mana pun.

Biayanya 1% per pembayaran, termasuk konversi dan kustodi tanpa biaya tambahan.

Layanan ini tersedia di Amerika Serikat dan, sejak Juli 2026, di 37 negara dan wilayah SEPA. Tidak disebutkan apakah ZEC secara khusus bisa digunakan untuk membayar di Eropa.

**Terakhir diverifikasi:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments adalah gateway pembayaran kripto yang memudahkan merchant menerima Zcash payments dan donasi.*

Tidak ada dukungan transaksi terlindungi. Dokumentasinya menyuruhmu menetapkan alamat transparan untuk Zcash, dan hanya ZEC yang disebut secara khusus untuk itu. Setiap pembayaran yang kamu terima terbuka untuk umum di blockchain.

Secara default bersifat non-kustodial. FAQ-nya menyebutkan bahwa mereka tidak menyimpan dana dan tidak pernah memegang private key. Ada saldo kustodi opsional, jadi periksa pengaturan akunmu jika perlu memastikan.

Biayanya 0,5% untuk pembayaran langsung, atau 1% untuk pembayaran multi-mata uang, kurs tetap, atau "biaya dibayar pengguna", ditambah biaya jaringan.

Tersedia secara global kecuali jika dilarang oleh hukum. Kamu tidak memerlukan KYC untuk mulai menerima kripto, hanya untuk menarik fiat.

**Terakhir diverifikasi:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio adalah gateway pembayaran mata uang kripto yang mencantumkan dukungan Zcash. Pemrosesan pembayaran saat ini ditangguhkan; lihat pemberitahuan bertanggal di atas.*

> **Pembayaran ditangguhkan — diperiksa 12 November 2026.** Plisio menyatakan di [halaman utama](https://plisio.net/) bahwa pembayaran masuk dan keluar ditangguhkan sementara selama proses pemulihan berlangsung. Hubungi penyedia sebelum mengirim dana. Halaman khusus Zcash saat ini mengembalikan 404; ini tidak membuktikan bahwa ZEC telah dihapus dari daftar. Rincian biaya, kustodi, dan dukungan alamat di bawah terakhir ditinjau pada 29 Juli 2026 dan belum diverifikasi ulang.

Anggap layanan ini bersifat kustodial. Materi pemasaran Plisio menyebutnya non-kustodial, tetapi halaman bantuan mereka sendiri menjelaskan saldo yang disimpan di platform, cold storage, dan proses penarikan. Klaim non-kustodial tersebut tidak dapat dikonfirmasi.

Plisio tidak pernah menyebutkan jenis alamat Zcash yang digunakannya, jadi anggap saja transparan sampai ada yang mengonfirmasi sebaliknya.

Dompetnya gratis, gateway dan API dikenai biaya 0,5%, dan White Label 1,5%. White Label adalah layanan hosted mereka yang diberi merek ulang, bukan layanan yang di-host sendiri.

Kamu tidak memerlukan KYC untuk menerima pembayaran, dan tidak ada daftar negara yang dibatasi.

**Terakhir diverifikasi:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay adalah platform pembayaran mata uang kripto yang mendukung Zcash payments.*

Binance menolak ZEC yang dikirim dari alamat terlindungi. Penolakan itulah alasan alamat TEX dibuat.

Layanan ini sepenuhnya kustodial. Pembayaran berpindah secara off-chain di antara dompet Binance Pay, dan kamu memerlukan akun Binance terverifikasi.

Transfer antar-dompet gratis, pencairan merchant dikenai biaya 0,8% hingga maksimum 5 USD, dan merchant Mini Program membayar 1%.

Periksa ketersediaannya di lokasimu sebelum mengandalkannya. Binance Pay tidak tersedia di beberapa negara dan industri, ZEC telah dihapus dari daftar untuk pengguna di Prancis, Spanyol, Italia, dan Polandia sejak 2023, dan layanannya di EEA terganggu akibat MiCA.

**Terakhir diverifikasi:** 2026-07-29

## Tidak lagi menerima ZEC

Kedua layanan ini pernah tercantum di sini. Daftar mata uang aktif masing-masing penyedia diperiksa pada 29 Juli 2026, dan Zcash sudah tidak tercantum di keduanya.

**CoinPayments** tidak mencantumkan ZEC di daftar koin v2, daftar lama, atau API mata uang aktifnya, dan artikel Zcash kini mengarahkan ke halaman utama.

**CoinGate** tidak mencantumkan ZEC di halaman mata uang yang didukung atau API publiknya. Tidak ada pengumuman penghapusan, jadi alasan dan tanggalnya tidak diketahui.

Jika salah satunya kembali menerima Zcash, tambahkan lagi dengan tanggal verifikasi terbaru.

## Menjaga keakuratan halaman ini

Dukungan untuk koin privasi terus berubah, jadi keakuratan halaman ini bergantung pada pemeriksaan terakhir. Saat meninjaunya:

1. Periksa daftar mata uang atau API milik penyedia. Daftar pihak ketiga untuk kedua pemroses yang dihapus di atas sudah kedaluwarsa.
2. Periksa jenis alamat Zcash yang didukung. "Mendukung Zcash" biasanya berarti hanya mendukung alamat transparan.
3. Perbarui tanggal verifikasi di tabel dan di bagian penyedia tersebut.
