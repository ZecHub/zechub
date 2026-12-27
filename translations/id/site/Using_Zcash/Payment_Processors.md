<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Pemroses

Cara menerima ZEC sebagai merchant, dibandingkan secara berdampingan. Setiap entri diperiksa berdasarkan situs dan API penyedia sendiri pada **29 Juli 2026**, kecuali Zcash Payment Service, yang ditambahkan pada **1 November 2026**, dan PetraPay, yang ditambahkan pada **9 Desember 2026**.

Dukungan untuk aset privasi sering berubah, jadi setiap baris mencantumkan tanggal verifikasi masing-masing. Jika kamu membaca ini beberapa bulan kemudian, periksa situs penyedia sebelum mengintegrasikannya.

<div class="processor-table">

| Pemroses | Penguasaan dana | ZEC terlindungi | Host sendiri | Biaya merchant | Wilayah / KYC | Diverifikasi |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Nonkustodial | Ya, Orchard melalui Unified Addresses | Ya, open source | 1% per pembayaran, gratis jika di-host sendiri | Tanpa KYC, wilayah tidak disebutkan | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Nonkustodial, hanya viewing key | Ya, hanya terlindungi (Sapling, Orchard, UA) | Ya, open source | Tidak ada, kamu hanya membayar biaya jaringan | Global, tanpa KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Nonkustodial, hanya incoming viewing key | Ya, hanya terlindungi (Sapling dan Orchard) | Ya, hanya di-host sendiri, open source | Tidak ada, kamu hanya membayar biaya jaringan | Tanpa akun, tanpa KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Nonkustodial | Ya, hanya Orchard, alamat baru untuk setiap pembayaran | Ya, open source (MIT) | Tidak ada biaya merchant, penawaran harga untuk pelanggan sudah mencakup biaya swap | Tanpa akun, tanpa KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Nonkustodial | Ya, Sapling dan Orchard | Tidak, layanan di-host | Sesi prabayar, harga tidak dipublikasikan | KYC tidak disebutkan, wilayah tidak disebutkan | 2026-07-29 |
| [Flexa](https://flexa.co/) | Pelanggan menguasai dana sendiri, merchant menerima penyelesaian dalam fiat | Pelanggan membayar dari alamat terlindungi, sisi penerima tidak didokumentasikan | Tidak | 1% per pembayaran | AS dan 37 negara SEPA, ZEC di UE belum dikonfirmasi | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Nonkustodial secara default | Tidak, hanya alamat transparan | Tidak | 0,5%, atau 1% dengan konversi | Global kecuali jika dilarang, tanpa KYC untuk memulai | 2026-07-29 |
| Plisio — pembayaran ditangguhkan, situs tidak dapat dijangkau | Kustodial, meskipun pemasarannya menyatakan sebaliknya | Tidak didokumentasikan | Tidak | 0,5% API, 1,5% white label | Tanpa KYC untuk menerima pembayaran | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Kustodial, off-chain | Tidak, setoran terlindungi ditolak | Tidak | Transfer antar-dompet gratis, pencairan 0,8% | Wilayah dibatasi, ZEC dihapus dari daftar untuk FR, ES, IT, PL | 2026-07-29 |

</div>

### Arti kolom

**Penguasaan dana** menunjukkan apakah pemroses menyimpan ZEC kamu. Nonkustodial berarti dana masuk ke dompet yang kamu kendalikan.

**ZEC terlindungi** menunjukkan apakah kamu bisa menerima pembayaran ke pool terlindungi. Hanya transparan berarti jumlah dan alamatnya terlihat oleh publik di blockchain.

**Host sendiri** menunjukkan apakah kamu bisa menjalankan perangkat lunaknya sendiri, tanpa perusahaan sebagai perantara.

**Biaya merchant** tidak mencakup biaya jaringan Zcash, yang selalu dibayar oleh seseorang.

Jika penyedia tidak memublikasikan suatu informasi, entri tersebut menyebutkan "tidak disebutkan" atau "tidak didokumentasikan", bukan menebak-nebak. Itu tidak sama dengan "tidak ada".

### Yang mana sebaiknya dipilih

Untuk privasi dan kendali maksimal, gunakan **BTCPay Server**, **CipherPay** yang di-host sendiri, atau **Zcash Payment Service** jika kamu bisa menambahkan sedikit kode ke situsmu. Ketiganya mendukung pembayaran terlindungi, open source, dan tidak menyimpan dana untukmu.

Untuk menerima pembayaran di toko, bukan secara online, gunakan **Flexa**.

Untuk gateway yang di-host dengan pembayaran transparan yang bisa diterima, gunakan **NOWPayments**. **Plisio** telah menangguhkan pembayaran dan situsnya tidak lagi dapat diakses (lihat pemberitahuan bertanggal di entri di bawah), jadi jangan pilih layanan itu.

Satu catatan yang perlu diingat: pemroses yang hanya mendukung pembayaran transparan memublikasikan setiap jumlah pembayaran dan alamat di blockchain. Dan saat menggunakan pemroses nonkustodial yang di-host, kamu memberikan viewing key-mu, sehingga perusahaan dapat melihat pembayaranmu meskipun tidak bisa membelanjakannya. Hanya dengan meng-host sendiri kamu bisa menghindari hal itu.

<div class="processor-note">

**Peringatan layanan ZGo, 29 Juli 2026.** Backend ZGo di api.zgo.cash mengembalikan HTTP 503 pada setiap endpoint saat halaman ini diperiksa. Proyek ini tidak ditelantarkan dan pengelolanya aktif di komunitas bulan ini, tetapi pastikan layanannya berjalan sebelum mengandalkannya.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" class="processor-logo" />
- **Jenis Dukungan**: Terlindungi (Orchard, melalui Unified Addresses)
- **Deskripsi**: Terima Zcash dalam hitungan menit, nonkustodial, tanpa data pembeli, tanpa perantara.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" width="200" hidden />

Kamu memberikan CipherPay key yang hanya bisa digunakan untuk melihat, sehingga pembayaran langsung masuk ke dompetmu sendiri dan layanan ini tidak pernah menyimpan dana. Layanan ini menggunakan alamat baru untuk setiap faktur.

Hanya Orchard. Tidak ada dukungan untuk Sapling atau transparan, meskipun README repositori menyebutkan Sapling.

Biayanya 1% per pembayaran, dan gratis jika kamu menjalankannya sendiri. Semuanya open source, tersedia sebagai biner Rust dengan SQLite atau sebagai image Docker. Tidak ada KYC, dan pembeli tidak memerlukan akun.

Integrasi mencakup Shopify, WooCommerce, REST API, checkout yang di-host, tautan pembayaran, dan QR untuk pembayaran langsung.

Ada dua hal yang perlu dipertimbangkan. Layanan ini diluncurkan pada Februari 2026 dan belum memiliki audit keamanan yang dipublikasikan. Pada paket yang di-host, operator memegang viewing key-mu sehingga dapat melihat pembayaranmu. Dengan meng-host sendiri, kamu bisa menghindarinya. Pembayaran terlindungi juga bersifat final, jadi untuk pengembalian dana, pembeli harus memberikan alamat kepadamu.

**Terakhir diverifikasi:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" class="processor-logo" />
- **Jenis Dukungan**: Hanya terlindungi (Sapling, Orchard, Unified Address)
- **Deskripsi**: BTCPay Server adalah pemroses pembayaran mata uang kripto open source yang di-host sendiri.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" width="200" hidden />

Pilihan terbaik dalam hal penguasaan dana. Backend dompetnya hanya bisa digunakan untuk melihat dan tidak menyimpan seed atau secret key, sehingga server yang disusupi pun tidak bisa membelanjakan uangmu.

Hanya mendukung pembayaran terlindungi, yaitu Sapling, Orchard, dan Unified Addresses. Tidak ada opsi cadangan transparan, jadi jangan mengandalkannya.

Untuk memasangnya, kamu memerlukan fork Docker btcpay-zcash di branch feat/zec, serta viewing key yang diekspor dari dompet seperti Zkool atau Zingo. Secara default, layanan ini terhubung ke lightwalletd jarak jauh. Kamu juga bisa menjalankan Zebra dan lightwalletd sendiri.

Ada satu batasan yang perlu diketahui: plugin ini menggunakan satu dompet Zcash untuk semua toko dalam satu instance, jadi jangan jalankan di server bersama. Dukungan untuk dompet per toko sedang dikembangkan.

Perangkat lunaknya sendiri gratis. Kamu membayar biaya jaringan Zcash dan biaya hosting.

**Terakhir diverifikasi:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Jenis Dukungan**: Hanya terlindungi (Sapling dan Orchard)
- **Deskripsi**: Pemroses Zcash payment gratis yang di-host sendiri untuk merchant online, dijalankan sebagai container Docker atau disematkan sebagai crate Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Pemroses gratis dan open source (MIT) yang dibuat oleh Andrew Arnott, yang sudah menggunakannya untuk pembayaran sungguhan di aplikasinya sendiri.

Layanan ini hanya menyimpan incoming viewing key (UIVK). Layanan ini bisa melihat pembayaran masuk, tetapi tidak bisa membelanjakannya, sehingga server yang disusupi pun tidak bisa memindahkan danamu. Key tersebut tetap berada di servermu sendiri, jadi tidak ada perusahaan yang bisa melihat pembayaranmu.

Setiap checkout mendapatkan unified address baru dengan penerima Sapling dan Orchard, tanpa penerima transparan. Pembayaran langsung masuk ke dompetmu sendiri.

Tidak ada biaya, akun, atau batas penggunaan. Kamu membayar biaya jaringan Zcash dan hosting.

Layanan ini hanya bisa di-host sendiri: sebagai satu container Docker atau crate Rust di dalam aplikasi yang sudah kamu jalankan. Layanan ini membaca chain dari server lightwalletd pilihanmu, jadi kamu tidak memerlukan full node.

Penyiapannya memerlukan kode, bukan plugin. Saat checkout, situsmu meminta alamat pembayaran dan kode QR dari layanan ini, lalu layanan memberi tahu situsmu saat pembayaran masuk melalui webhook bertanda tangan. Tersedia klien npm untuk backend JavaScript dan TypeScript, serta [toko demo](https://github.com/nerdcash/zcash-payment-demo-store) open source yang bisa kamu jadikan contoh. Tidak ada plugin Shopify atau WooCommerce, jadi kamu perlu mengendalikan kode situsmu sendiri atau meminta developer yang memilikinya.

Hal yang perlu dipertimbangkan. Layanan ini masih baru: repositorinya dimulai pada Juni 2026, klien npm-nya masih versi 0.1, belum ada rilis bertag, dan belum ada audit keamanan yang dipublikasikan. API-nya tidak memiliki login sendiri, jadi simpan di jaringan privat dan jangan pernah membukanya ke internet. Seperti pembayaran terlindungi lainnya, untuk pengembalian dana, pembeli harus memberikan alamat kepadamu.

**Terakhir diverifikasi:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Jenis Dukungan**: Hanya terlindungi (Orchard)
- **Deskripsi**: Gateway pembayaran nonkustodial yang memungkinkan pelanggan membayar dengan lebih dari 190 token dan merchant menerima ZEC terlindungi.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Pelanggan membayar dengan USDC, ETH, SOL, BTC, atau token lainnya, lalu swap NEAR Intents mengirimkan ZEC terlindungi ke dompetmu sendiri. Pelanggan juga bisa membayar langsung dengan ZEC terlindungi menggunakan QR ZIP-321. PetraPay menyatakan bahwa layanan ini tidak pernah menyimpan dana atau key, dan dokumentasi serta kodenya yang open source (MIT) mendukung pernyataan tersebut.

Kamu memberikan pool unified address dari dompetmu, lalu setiap faktur atau checkout menggunakan alamat baru. Layanan ini tidak pernah meminta viewing key. Layanan ini hanya menerima alamat dengan penerima Orchard dan menolak alamat yang hanya mendukung Sapling serta alamat transparan.

Kamu bisa menerima pembayaran melalui faktur, tautan pembayaran yang dapat digunakan berulang kali, checkout yang di-host, tombol npm "Bayar dengan PetraPay", REST API dengan webhook bertanda tangan, atau aplikasi point-of-sale Android dengan fitur cetak tanda terima. Akun dibuat dengan key yang diturunkan dari frasa 12 kata dan disimpan di browser, jadi tidak memerlukan email, kata sandi, atau KYC. Kamu juga bisa menjalankan instansimu sendiri.

Merchant menerima jumlah checkout secara utuh. Biaya swap dan jaringan sudah termasuk dalam penawaran harga yang dilihat pelanggan. Instans yang di-host mungkin menambahkan biaya platform yang ditampilkan dalam penawaran tersebut.

Hal yang perlu dipertimbangkan. Layanan ini masih baru: repositorinya dimulai pada September 2026 dan paket npm-nya masih versi 0.1.0. Proses swap terlihat secara publik di chain milik pembayar dan di explorer NEAR Intents, tetapi penerima terlindungi sekali pakai mencegah pembayaranmu saling terhubung. README-nya menyatakan bahwa penyelesaian Orchard sudah diperiksa dengan penawaran harga langsung, tetapi belum melalui pembayaran end-to-end dengan dana sungguhan. Belum ada audit keamanan yang dipublikasikan. Seperti pembayaran terlindungi lainnya, untuk pengembalian dana, pembeli harus memberikan alamat kepadamu.

**Terakhir diverifikasi:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" class="processor-logo" />
- **Jenis Dukungan**: Terlindungi (Sapling dan Orchard)
- **Deskripsi**: ZGo adalah platform pembayaran elektronik yang mengirimkan pembayaran langsung dari pelanggan kepadamu, tanpa melibatkan pihak ketiga.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" width="200" hidden />

Mesin kasir yang dijalankan di browser, sehingga laptop, tablet, atau ponsel menjadi perangkat checkout. Tersedia juga plugin WooCommerce dan REST API. Layanan ini dibuat oleh Vergara Technologies dan didanai oleh Zcash Community Grants, termasuk perpindahan dari zcashd ke Zebra.

Dana dikirim langsung dari pelanggan ke dompetmu, tanpa perantara.

Mendukung pembayaran terlindungi, yaitu Sapling dan Orchard melalui Unified Addresses, serta mengikuti ZIP 321. Tidak ada sumber terkini yang menyebutkan dukungan untuk alamat transparan, jadi halaman ini tidak lagi mengklaim bahwa layanan tersebut mendukungnya.

Kamu tidak bisa benar-benar meng-host-nya sendiri. ZGo menjalankan infrastruktur Zcash untukmu dan tidak memublikasikan panduan penerapan. Kodenya tersedia secara publik di Git server milik pengelola, meskipun salinan GitLab yang biasanya ditemukan orang adalah mirror usang dari 2022.

Layanan ini juga tidak gratis. ZGo menjual sesi prabayar dan memerlukan sesi Pro untuk WooCommerce, tetapi halaman harganya saat ini tidak dapat dijangkau, jadi tidak ada angka yang dicantumkan di sini.

**Terakhir diverifikasi:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Flexa logo" class="processor-logo" />
- **Jenis Dukungan**: Pelanggan membayar dari alamat terlindungi, sisi penerima tidak didokumentasikan
- **Deskripsi**: Flexa adalah jaringan pembayaran yang memungkinkan pelanggan membelanjakan aset digital, termasuk Zcash, di lokasi ritel dari dompet yang mereka kuasai sendiri.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Flexa logo" width="200" hidden />

Flexa bukan gateway checkout, jadi layanan ini bukan pengganti layanan lain di sini. Pelanggan membuka dompet yang mendukung Flexa seperti Zodl, menunjukkan kode sekali pakai, lalu toko memindainya. Tidak ada faktur ZEC atau plugin e-commerce.

Pelanggan tetap memegang koin mereka sampai saat pembayaran. Sebagai merchant, kamu tidak pernah menerima ZEC. Flexa menyelesaikan pembayaran kepadamu dalam mata uang pilihanmu, sehingga mereka yang menangani sisi kripto.

Pengumuman Flexa sendiri menyebut integrasi Zcash sebagai cara membayar dengan ZEC terlindungi. Alamat jenis apa yang digunakan Flexa untuk menerima pembayaran tidak dipublikasikan di mana pun.

Biayanya 1% per pembayaran, termasuk konversi dan penguasaan dana tanpa biaya tambahan.

Layanan ini tersedia di Amerika Serikat dan, sejak Juli 2026, di 37 negara dan wilayah SEPA. Tidak disebutkan apakah ZEC secara khusus bisa digunakan untuk membayar di Eropa.

**Terakhir diverifikasi:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" class="processor-logo processor-logo-wide" />
- **Jenis Dukungan**: Hanya transparan
- **Deskripsi**: NOWPayments adalah gateway pembayaran kripto yang memungkinkan merchant menerima Zcash payments dan donasi dengan mudah.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" width="200" hidden />

Tidak mendukung pembayaran terlindungi. Dokumentasinya meminta kamu menetapkan alamat transparan untuk Zcash, dan ZEC adalah satu-satunya koin yang disebutkan secara khusus. Setiap pembayaran yang kamu terima terlihat secara publik di blockchain.

Secara default nonkustodial. FAQ-nya menyatakan bahwa mereka tidak menyimpan dana dan tidak pernah memegang private key. Tersedia saldo kustodial opsional, jadi periksa pengaturan akunmu jika ingin memastikan.

Biayanya 0,5% untuk pembayaran langsung, atau 1% untuk pembayaran multi-mata uang, kurs tetap, atau pembayaran dengan "biaya dibayar pengguna", ditambah biaya jaringan.

Tersedia secara global kecuali di wilayah yang melarangnya. Kamu tidak memerlukan KYC untuk mulai menerima pembayaran kripto, tetapi memerlukannya untuk menarik fiat.

**Terakhir diverifikasi:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Plisio logo" class="processor-logo processor-logo-wide" />

> **Situs tidak dapat dijangkau — diperiksa pada 16 Desember 2026.** plisio.net tidak lagi dapat ditemukan melalui DNS, jadi tautan ke situs tersebut telah dihapus dari halaman ini. Saat terakhir diperiksa, pada 12 November 2026, halaman berandanya menyatakan bahwa pembayaran masuk dan keluar ditangguhkan sementara selama proses pemulihan. Jangan kirim dana ke Plisio kecuali penyedia dapat dijangkau kembali dan mengonfirmasi bahwa pembayaran telah dilanjutkan. Informasi biaya, penguasaan dana, dan dukungan alamat di bawah ini terakhir ditinjau pada 29 Juli 2026 dan belum diverifikasi ulang.

- **Jenis Dukungan**: Transparan (tidak didokumentasikan)
- **Deskripsi**: Plisio adalah gateway pembayaran mata uang kripto yang mencantumkan dukungan Zcash. Pemrosesan pembayaran ditangguhkan dan situsnya saat ini tidak dapat dijangkau; lihat pemberitahuan bertanggal di atas.
- **URL**: plisio.net (saat ini tidak dapat dijangkau)
<img src="/content-images/plisio-wordmark.png" alt="Plisio logo" width="200" hidden />

Anggap layanan ini kustodial. Materi pemasaran Plisio menyebutnya nonkustodial, tetapi halaman bantuannya sendiri menjelaskan saldo yang disimpan di platform, penyimpanan cold storage, dan proses penarikan. Klaim nonkustodial tersebut tidak dapat dikonfirmasi.

Plisio tidak pernah menyebutkan jenis alamat Zcash yang digunakannya, jadi anggap transparan sampai ada yang mengonfirmasi sebaliknya.

Dompetnya gratis, gateway dan API dikenai biaya 0,5%, dan White Label dikenai biaya 1,5%. White Label adalah versi rebrand dari layanan yang di-host, bukan host sendiri.

Kamu tidak memerlukan KYC untuk menerima pembayaran, dan tidak ada daftar negara yang dibatasi.

**Terakhir diverifikasi:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" class="processor-logo" />
- **Jenis Dukungan**: Hanya transparan, setoran terlindungi ditolak
- **Deskripsi**: Binance Pay adalah platform pembayaran mata uang kripto yang mendukung Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" width="200" hidden />

Binance menolak ZEC yang dikirim dari alamat terlindungi. Penolakan tersebut menjadi alasan dibuatnya alamat TEX.

Layanan ini sepenuhnya kustodial. Pembayaran berpindah secara off-chain di antara dompet Binance Pay, dan kamu memerlukan akun Binance terverifikasi.

Transfer antar-dompet gratis, pencairan merchant dikenai biaya 0,8% dengan batas maksimum 5 USD, dan merchant Mini Program membayar 1%.

Periksa ketersediaannya di wilayahmu sebelum mengandalkannya. Binance Pay tidak tersedia di sejumlah negara dan industri, ZEC telah dihapus dari daftar untuk pengguna di Prancis, Spanyol, Italia, dan Polandia sejak 2023, dan layanannya di EEA terganggu akibat MiCA.

**Terakhir diverifikasi:** 2026-07-29

---

### Tidak lagi menerima ZEC

Kedua layanan ini sebelumnya tercantum di sini. Daftar mata uang terkini milik masing-masing penyedia diperiksa pada 29 Juli 2026 dan Zcash sudah tidak tercantum di keduanya.

**CoinPayments** tidak mencantumkan ZEC dalam daftar koin v2, daftar lama, ataupun API mata uang terkini, dan artikel Zcash kini mengarah ke halaman beranda.

**CoinGate** tidak mencantumkan ZEC di halaman mata uang yang didukung atau dalam API publiknya. Tidak ada pengumuman penghapusan, jadi alasan dan tanggalnya tidak diketahui.

Jika salah satunya kembali menerima Zcash, tambahkan lagi dengan tanggal verifikasi baru.

### Menjaga keakuratan halaman ini

Dukungan untuk koin privasi berubah-ubah, jadi keakuratan halaman ini bergantung pada pemeriksaan terakhir. Saat meninjaunya:

1. Periksa daftar mata uang atau API milik penyedia sendiri. Daftar pihak ketiga untuk kedua pemroses yang dihapus di atas sudah kedaluwarsa.
2. Periksa jenis alamat Zcash yang didukung. "Mendukung Zcash" biasanya hanya berarti alamat transparan.
3. Perbarui tanggal verifikasi di tabel dan di bagian penyedia tersebut.
