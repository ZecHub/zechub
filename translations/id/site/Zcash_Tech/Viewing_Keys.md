<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Alamat terlindungi memungkinkan Anda bertransaksi sambil mengungkapkan sesedikit mungkin di blockchain Zcash. Jadi, apa yang terjadi ketika Anda *memang* perlu menunjukkan kepada pihak tertentu apa yang Anda miliki, atau apa yang Anda kirim? Viewing key memberikan akses baca tanpa memberikan kemampuan untuk membelanjakan dana. Viewing key sudah ada untuk Sprout; Sapling menambahkan kemampuan seperti mendeteksi saat note yang diterima telah dibelanjakan. [ZIP 310](https://zips.z.cash/zip-0310) adalah draf informatif yang mendokumentasikan properti keamanan viewing key Sapling, bukan peningkatan yang memperkenalkan viewing key.

Viewing key adalah alat untuk pengungkapan selektif: Anda memilih siapa yang dapat melihat apa, dan Anda tidak pernah menyerahkan wewenang untuk membelanjakan dana.

## TL;DR

- Viewing key memberikan akses **hanya-baca** ke akun terlindungi. Pemegangnya dapat melihat aktivitas, tetapi tidak dapat membelanjakan dana.
- Full key (UFVK) menampilkan transaksi masuk dan keluar. Incoming key (UIVK) hanya menampilkan transaksi masuk.
- Key yang sudah Anda bagikan tidak dapat ditarik kembali. Bagikan key dengan cakupan tersempit yang dapat menjawab pertanyaan.
- Anda dapat mengekspor dan mengimpor key dengan [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 atau yang lebih baru) dan akun hanya-pantau di dompet seperti Zkool. Lihat [Dompet](/using-zcash/wallets) untuk dukungan terkini.

---

## Mengapa menggunakan viewing key?

Tulisan Electric Coin Company tentang topik ini menguraikan situasi yang paling sering terjadi, dan situasi tersebut masih umum hingga sekarang:

- **Exchange memantau dana masuk.** Exchange memuat incoming viewing key ke node deteksi yang terhubung ke internet agar dapat mengetahui setoran pelanggan ke alamat terlindungi, sementara spending key tetap berada di perangkat keras yang tidak pernah terhubung ke jaringan.
- **Kustodian membuktikan kepemilikannya.** Kustodian memberikan full viewing key untuk setiap alamat terlindungi kepada auditor. Auditor dapat memeriksa saldo tersebut dan meninjau aktivitas sebelumnya ke dan dari alamat-alamat itu, tetapi tidak dapat melakukan hal lain.
- **Uji tuntas terhadap pihak lawan transaksi.** Jika exchange perlu meninjau riwayat terlindungi pelanggan sebagai bagian dari uji tuntas yang lebih mendalam, exchange dapat meminta viewing key, bukan dananya.

## Informasi yang dapat dan tidak dapat diungkapkan viewing key

Ada lebih dari satu jenis key, dan perbedaannya menentukan seberapa banyak informasi yang Anda ungkapkan.

| Key | Prefiks | Hak yang diberikan |
|---|---|---|
| Unified full viewing key (UFVK) | `uview…` | Menampilkan transaksi masuk **dan** keluar untuk setiap pool di akun |
| Unified incoming viewing key (UIVK) | `uivk…` | Hanya menampilkan transaksi masuk untuk setiap pool di akun |
| Sapling extended full viewing key | `zxviews…` | Menampilkan aktivitas Sapling masuk dan keluar untuk alamat-alamat milik key |

Tak satu pun dari key ini dapat membelanjakan dana. Semuanya bersifat permanen dalam arti penting: key yang sudah Anda bagikan tidak dapat ditarik kembali; satu-satunya cara untuk mengakhirinya adalah memindahkan dana ke akun yang key-nya tidak dimiliki pihak lain.

Ada satu jebakan pengungkapan yang perlu diketahui sebelum Anda membagikan apa pun.

**Masuk tidak berarti cakupannya sempit.** Unified incoming viewing key berlaku untuk seluruh akun, bukan hanya satu alamat yang ditanyakan kepada Anda. Mengekspor UIVK untuk satu alamat Sapling tetap memberikan visibilitas transaksi masuk di setiap pool dalam akun tersebut, sehingga mengungkapkan lebih banyak daripada sekadar alamat yang disebutkan. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) menyatakan hal ini secara eksplisit.

## Viewing key setelah Ironwood

NU6.3 memperkenalkan pool terlindungi Ironwood dan menjadikan pool Orchard hanya untuk pembelanjaan, sehingga dana berpindah dari satu pool ke pool lainnya seiring waktu. Lihat [Ironwood](/zcash-tech/ironwood) dan [Turnstile](/zcash-tech/the-turnstile) untuk mengetahui peningkatan itu sendiri.

**Viewing key yang diterbitkan sebelum Ironwood tetap berfungsi setelah migrasi.** ZIP 326 menetapkan bahwa receiver, beserta incoming viewing key yang terkait dengannya, berlaku untuk *protokol* Orchard, bukan untuk suatu pool: incoming viewing key yang sama melakukan dekripsi percobaan terhadap ciphertext note pool Orchard maupun pool Ironwood. Zallet menerapkannya dengan cara tersebut, dengan menjelaskan bahwa note Ironwood berbentuk Orchard dan didekripsi melalui percobaan menggunakan viewing key Orchard akun dalam domain enkripsi note Ironwood.

Tiga konsekuensi bagi siapa pun yang memegang atau menerbitkan key:

1. **Saldo berpindah antarpool, dan pihak yang memantau dapat melihatnya.** [ZIP 318](https://zips.z.cash/zip-0318) menetapkan migrasi sebagai serangkaian transaksi kecil yang sengaja dibuat seragam dari Orchard ke Ironwood, yang disiarkan dengan jadwal acak. Setiap transaksi membelanjakan satu note Orchard dan menghasilkan satu output Ironwood dengan denominasi kanonis. Auditor yang memantau dengan viewing key dapat melihat kepemilikan berpindah dari satu pool ke pool lainnya secara bertahap, bukan sekaligus. Dompet dapat merekonstruksi progres migrasinya sendiri dari data chain menggunakan viewing key-nya.
2. **Setiap langkah migrasi mengungkapkan nilai yang dipindahkan.** Hal ini merupakan konsekuensi dari melewati turnstile, dan memungkinkan migrasi diaudit. Memecah saldo menjadi denominasi kanonis berarti tidak ada satu transaksi pun yang mengungkapkan seluruh saldo pool Orchard.
3. **Akun yang dibuat setelah Ironwood mungkin memperoleh key dengan cara berbeda.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) menambahkan flag `use_qsk` yang mengubah cara derivasi incoming key, outgoing key, dan diversifier key, sehingga key `use_qsk = true` benar-benar merupakan key yang berbeda. Flag tersebut tidak menentukan apakah suatu note dapat dipulihkan dengan komputasi kuantum: semua note pool Ironwood dapat dipulihkan, sedangkan note pool Orchard tidak. Dompet yang memulihkan akun dari seed tidak mengetahui nilainya dan harus mencoba keduanya. ZIP 326 mewajibkan agar flag seragam di seluruh akun dan melarang pembuatan key `use_qsk = true` sebelum NU6.3 diaktifkan di Mainnet. Karena itu, key yang diekspor dari akun yang sudah ada sebelum Ironwood adalah key `use_qsk = false` dan tetap sesuai untuk akun tersebut. Jangan menganggap key yang diekspor dari satu akun menggambarkan akun lain.

## Viewing key dan hardware wallet

Penandatanganan dingin menggunakan pemisahan yang sama. Hardware wallet mengekspor viewing key (UFVK, atau FVK Orchard di Ledger) ke aplikasi pendamping, yang menggunakannya untuk memantau akun dan menyiapkan transaksi. Spending key tetap berada di perangkat. Aplikasi pendamping dapat melihat semua aktivitas terlindungi Anda, jadi perlakukan aplikasi itu seperti pemegang key lainnya. Lihat [Penandatanganan Dingin Terlindungi](/zcash-tech/shielded-cold-signing).

## Mengekspor viewing key

### Zallet

[Zallet](https://github.com/zcash/zallet) adalah dompet full node yang menggantikan dompet di dalam zcashd. Fitur ekspor dan impor viewing key tersedia mulai **v0.1.0-beta.2 (28 Juli 2026)**, jadi periksa versi Anda terlebih dahulu; versi yang lebih lama tidak memiliki metode ini. Setiap argumen setelah nama metode harus berupa JSON yang valid, sehingga nilai string harus tetap diapit tanda kutip ganda. [Zallet Panduan Referensi Cepat](/using-zcash/zallet-quick-reference-guide) membahas gaya perintah secara umum.

Tampilkan daftar isi dompet:

```bash
zallet rpc listaddresses
```

Ekspor unified full viewing key akun dengan memberikan unified address:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Sebagai gantinya, ekspor unified incoming viewing key akun dengan menggunakan argumen opsional `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Memberikan alamat Sapling akan menampilkan extended full viewing key Sapling akun tersebut (`zxviews…`), sesuai dengan perilaku lama zcashd. Ada dua batasan yang terdokumentasikan: alamat Sprout ditolak, dan extended full viewing key Sapling tidak dapat diekspor dari akun yang diimpor sebagai hanya-lihat, karena dompet tidak dapat merekonstruksinya. Format `ivk` dapat digunakan untuk akun hanya-lihat yang diimpor.

### Dompet yang mengekspor viewing key melalui antarmukanya sendiri

Halaman [Dompet](/using-zcash/wallets) mencatat dukungan viewing key dan kesiapan Ironwood untuk setiap dompet. Saat artikel ini ditulis, dompet yang mencantumkan dukungan viewing key dan status **Ironwood: Siap** meliputi ZODL, Zingo!, Zkool, Cake, Zallet, zecd, dan Nozy. Periksa halaman tersebut, bukan halaman ini, sebelum mengandalkan dompet tertentu, karena status kesiapan dapat berubah.

## Mengimpor viewing key sebagai akun hanya-pantau

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) adalah pilihan paling fleksibel di sini karena menerima unified key maupun key lama. README-nya menjelaskan akun hanya-lihat yang dibuat dari **unified viewing key** atau **extended viewing key Sapling**, serta extended key terlindungi lama yang diekspor dari zcashd. Tambahkan akun baru, pilih opsi hanya-lihat, lalu tempelkan key `uview…` atau `zxviews…`; akun tersebut kemudian akan melakukan sinkronisasi dan menampilkan saldo serta riwayat tanpa wewenang untuk membelanjakan dana.

Dukungan protokol Ironwood dan migrasi dari Orchard ke Ironwood tersedia pada Zkool 6.24.0 (20 Juli 2026), sedangkan versi 6.26.1 (2 Agustus 2026) memperbaiki deteksi transaksi Ironwood di mempool. Karena NU7 telah diaktifkan di Mainnet (blok 3.543.405), gunakan [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 Oktober 2026) atau yang lebih baru: ini adalah rilis Zkool pertama yang dibuat dengan ketinggian aktivasi Mainnet NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

Versi 6.35.0 juga menerima **unified incoming viewing key**. Tempelkan key `uivk…` di kolom yang menerima key apa pun, lalu Zkool akan membuat akun hanya-masuk: akun itu menampilkan apa yang diterima akun asli, termasuk memo, dan tidak menampilkan apa pun yang dikirimnya ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Incoming key tidak dapat melihat pembelanjaan, sehingga saldo akun tersebut adalah total yang diterima, bukan saldo yang tersisa, dan akun itu tidak dapat membelanjakan dana. Zkool juga dapat mengekspor UIVK akun ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Argumen kedua adalah kebijakan pemindaian ulang: `"whenkeyisnew"` (bawaan), `"yes"`, atau `"no"`. Argumen ketiga adalah ketinggian blok untuk memulai pemindaian ulang. Zallet mengimpor key sebagai akun hanya-lihat dan melacak transaksi masuk serta keluar untuk alamat-alamatnya tanpa wewenang untuk membelanjakan dana.

**Zallet hanya mengimpor extended full viewing key Sapling.** Aplikasi ini tidak akan mengimpor unified full viewing key `uview…`, meskipun dapat mengekspornya. Untuk memberikan akses baca ke seluruh akun unified, ekspor UFVK dari Zallet dan impor ke dompet yang menerima unified key, seperti Zkool.

Untuk mengubah key yang diimpor menjadi file riwayat transaksi lengkap, yang mencakup txid, biaya, dan memo, lihat [Mengekspor Riwayat Transaksi dari Viewing Key](/guides/viewing-key-transaction-export).

## Perubahan dan hal yang tidak perlu lagi dicari

Jika Anda mengikuti versi lama halaman ini, atau terjemahannya, ada tiga cara yang tidak lagi berfungsi.

- **`zcash-cli z_exportviewingkey` dan `z_importviewingkey`.** zcashd mencapai penghentian dukungan pada 18 Juli 2026 dan tidak lagi berjalan. Metode Zallet dengan nama yang sama menjadi penggantinya; lihat [panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Panduan Ywallet.** Ywallet tidak lagi menerima pembaruan dan digantikan oleh Zkool, yang menerima rentang key yang sama. Halaman Dompet menandai Ywallet **Ironwood: Belum Siap**, jadi arahkan pengguna ke Zkool.
- **zcashblockexplorer.com/vk.** Layanan tersebut mengembalikan HTTP 503 dengan sertifikat tidak valid dan telah dihapus tanpa pengganti. Menempelkan viewing key ke situs web berarti menyerahkan seluruh riwayat transaksi Anda kepada pengelola situs tersebut. Sejak awal, ini selalu menjadi opsi terlemah dari tiga opsi di halaman lama. Sebagai gantinya, impor key ke dompet yang Anda jalankan sendiri.

## Visual / Analogi

### Jendela auditor

Bayangkan akun terlindungi sebagai ruang penyimpanan barang berharga di bank:

- **Spending key** adalah kunci ruangan. Siapa pun yang memegangnya dapat membuka kotak dan mengambil isinya.
- **Viewing key** adalah jendela auditor ke ruangan itu. Auditor dapat mengamati setiap kotak yang masuk dan keluar, membaca labelnya, dan menyimpan catatan—tetapi jendela itu tidak memiliki pegangan. Orang yang melihat melalui jendela tidak dapat memindahkan apa pun di dalam ruangan.

### Hal yang tidak dapat ditunjukkan jendela

Jendela menghadap ke ruangan, bukan ke dunia di luarnya. Jendela menampilkan aktivitas terlindungi akun yang dipantau; jendela tidak menjadikan pemantau sebagai pengamat seluruh blockchain dan tidak memungkinkannya menghubungkan aktivitas akun tersebut dengan riwayat transparan milik orang lain. Selain itu, karena jendela dipasang pada tingkat akun, memberi seseorang lubang intip ke satu kotak penyimpanan (satu alamat) tetap memberinya akses ke seluruh aktivitas masuk di ruangan itu—dan inilah alasan aturan penggunaan key dengan cakupan tersempit dibuat.

## Pembahasan Mendalam

### Dekripsi percobaan: cara kerja pemantauan

Setiap transaksi terlindungi mengenkripsi plaintext note untuk penerima yang dituju. Dompet yang memiliki viewing key melakukan **dekripsi percobaan**: untuk setiap transaksi yang ditemukan di chain, dompet mencoba mendekripsi ciphertext note menggunakan key tersebut. Kecocokan mengungkapkan nilai note, diversifier penerima, dan memo. Biaya proses yang tidak cocok kira-kira sama dengan proses yang cocok, karena langkah yang mahal, yaitu kesepakatan key, dilakukan sebelum dompet dapat mengetahui apakah note itu miliknya. Akibatnya, biaya pemindaian meningkat seiring bertambahnya jumlah key yang dipantau dompet (lihat [Mendeteksi pembayaran terlindungi](Detecting_Shielded_Payments.md)). Inilah sebabnya incoming viewing key yang sama tetap berfungsi di pool Orchard dan Ironwood—[ZIP 326](https://zips.z.cash/zip-0326) menetapkan receiver untuk *protokol* Orchard, sehingga ciphertext note Ironwood berbentuk Orchard dan didekripsi melalui percobaan menggunakan viewing key Orchard akun dalam domain enkripsi note Ironwood.

### Full vs incoming: hal yang ditentukan oleh derivasi

Viewing key **full** dapat menurunkan kemampuan untuk melihat transaksi keluar, sehingga auditor dapat merekonstruksi sisi *pengirim* dari transfer setelah transaksi didekripsi. **Incoming viewing key** sengaja tidak mencakup kemampuan itu: key ini mendeteksi dan mendekripsi note masuk, tetapi tidak dapat merekonstruksi keterkaitan transaksi keluar. Derivasi antara kedua kemampuan ini hanya berlangsung satu arah—incoming key diturunkan *dari* full key, bukan sebaliknya—sehingga “hanya masuk” benar-benar merupakan penurunan hak, bukan sekadar janji. Flag `use_qsk` dari [ZIP 2005](https://zips.z.cash/zip-2005) mengubah derivasi itu sendiri, sehingga key `use_qsk = true` berasal dari keluarga key yang berbeda, bukan variasi dari key lama.

## Implikasi Praktis

- **Untuk exchange dan pemroses pembayaran:** muat incoming viewing key akun (atau UFVK untuk cakupan penuh) ke node deteksi, lalu rekonsiliasikan setoran pelanggan secara otomatis, persis seperti yang Anda lakukan dengan alamat transparan—tetapi spending key pelanggan tidak pernah meninggalkan penyimpanan dingin.
- **Untuk auditor dan proof of reserves:** full viewing key mengubah “percayalah kepada kami” menjadi “verifikasikan ini”: saldo dan riwayat transaksi lengkap untuk akun yang dipantau, tanpa kemampuan untuk menyentuh dananya. Gabungkan dengan [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) untuk proof satu kali tentang satu pembayaran.
- **Untuk uji tuntas:** berikan kepada pihak lawan transaksi key untuk akun yang relevan dengan kerja sama, bukan seluruh dompet Anda. Jika hubungan kerja berakhir, ganti akun tersebut.
- **Untuk memilih alat:** Zallet mengekspor UFVK dan mengimpor extended full viewing key Sapling; Zkool menerima unified key dan key lama sebagai akun hanya-pantau. Periksa halaman [Dompet](/using-zcash/wallets) untuk matriks kesiapan Ironwood terkini sebelum menetapkan penggunaan suatu dompet sebagai standar.
- **Biaya pengungkapan bersifat permanen:** setiap pemegang key tambahan menjadi jalur kredit privasi permanen yang tidak dapat Anda tutup. Terbitkan key untuk setiap hubungan, batasi cakupannya pada satu akun, dan dokumentasikan siapa yang memegang key apa.

## Kesalahan Umum

| Anggapan umum | Faktanya |
| --- | --- |
| “Viewing key dapat membelanjakan dana jika bocor.” | Tidak. Viewing key tidak memberikan wewenang untuk membelanjakan dana; kebocoran paling buruk hanya mengungkapkan riwayat transaksi. |
| “Saya dapat mencabut viewing key nanti.” | Tidak bisa. Key yang telah dibagikan tetap berfungsi sampai dana dipindahkan ke akun yang key-nya tidak dimiliki pihak lain. |
| “Mengekspor UIVK untuk satu alamat hanya menampilkan alamat tersebut.” | Viewing key berlaku untuk seluruh akun. UIVK menampilkan aktivitas masuk untuk setiap pool dalam akun. |
| “`zcash-cli z_exportviewingkey` masih berfungsi.” | Tidak. zcashd mencapai penghentian dukungan pada 18 Juli 2026; gunakan Zallet `z_exportviewingkey` / `z_importviewingkey` sebagai gantinya. |
| “Menempelkan viewing key ke alat web aman karena hanya-baca.” | Akses hanya-baca tetap berarti seluruh riwayat transaksi akun Anda diserahkan kepada pengelola situs tersebut. Impor key ke dompet yang Anda jalankan sendiri. |
| “Zallet dapat mengimpor semua viewing key yang dapat diekspor oleh Zallet.” | Tidak. Zallet hanya mengimpor extended full viewing key Sapling; unified viewing key `uview…` harus dimasukkan ke dompet yang menerima unified key, seperti Zkool. |

## Halaman Terkait

- [Pengungkapan Pembayaran](/zcash-tech/payment-disclosures) — membuktikan detail tertentu dari satu pembayaran tanpa memberikan akses berkelanjutan ke akun
- [Unified Address](/zcash-tech/unified-addresses) — lapisan alamat yang memuat receiver viewing key
- [Ironwood](/zcash-tech/ironwood) — pool terlindungi NU6.3 yang menjadi tujuan migrasi Orchard
- [Turnstile](/zcash-tech/the-turnstile) — mekanisme migrasi dari Orchard ke Ironwood yang dapat dipantau
- [Penandatanganan Dingin Terlindungi](/zcash-tech/shielded-cold-signing) — cara hardware wallet membagikan viewing key sambil menjaga spending key
- [Dompet](/using-zcash/wallets) — direktori lengkap dompet, dukungan viewing key, dan kesiapan Ironwood
- [Mengekspor Riwayat Transaksi dari Viewing Key](/guides/viewing-key-transaction-export) — mengubah key yang diimpor menjadi file riwayat lengkap txid/biaya/memo

## Sumber

Gunakan viewing key hanya jika diperlukan, dan utamakan key dengan cakupan tersempit yang dapat menjawab pertanyaan.

- [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) - membuktikan detail tertentu dari satu pembayaran tanpa memberikan akses berkelanjutan ke akun
- [ZIP 326: Konsekuensi NU6.3 bagi Dompet](https://zips.z.cash/zip-0326) — perilaku viewing key di pool Orchard dan Ironwood
- [ZIP 318: Migrasi dari Orchard ke Ironwood](https://zips.z.cash/zip-0318) — cara dompet memigrasikan dananya sendiri di Orchard dan hal yang dapat dikenali oleh viewing key
- [ZIP 310](https://zips.z.cash/zip-0310) — spesifikasi viewing key
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — rilis yang menambahkan setiap metode RPC
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — jenis akun dan key yang didukung
- [ECC, Penjelasan tentang Viewing Key](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Pengungkapan Selektif dan Viewing Key](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Presentasi Video Zcash Viewing Key](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
