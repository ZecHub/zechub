<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Alamat terlindungi memungkinkan Anda bertransaksi sambil mengungkapkan sesedikit mungkin di blockchain Zcash. Jadi, apa yang terjadi ketika Anda *memang* perlu menunjukkan kepada pihak tertentu apa yang Anda miliki, atau apa yang Anda kirim? Viewing key memberikan akses baca tanpa memberikan kemampuan untuk membelanjakan dana. Viewing key sudah ada sejak Sprout; Sapling menambahkan kemampuan seperti mendeteksi kapan note yang diterima telah dibelanjakan. [ZIP 310](https://zips.z.cash/zip-0310) adalah draf informasional yang mendokumentasikan sifat keamanan viewing key Sapling, bukan upgrade yang memperkenalkan viewing key.

Viewing key adalah alat untuk pengungkapan selektif: Anda memilih siapa yang melihat apa, dan untuk itu Anda tidak pernah perlu menyerahkan spend authority.

## TL;DR

- Viewing key memberikan akses **read-only** ke akun terlindungi. Pemegangnya dapat melihat aktivitas, tetapi tidak akan pernah bisa membelanjakan dana.
- Full key (UFVK) menampilkan transaksi masuk dan keluar. Incoming key (UIVK) hanya menampilkan transaksi masuk.
- Key yang sudah Anda serahkan tidak dapat ditarik kembali. Serahkan key dengan cakupan tersempit yang cukup untuk menjawab pertanyaannya.
- Anda dapat mengekspor dan mengimpor key dengan [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 atau yang lebih baru), serta membuat akun watch-only di dompet seperti Zkool. Lihat [Dompet](/using-zcash/wallets) untuk dukungan terkini.

---

## Mengapa menggunakan viewing key?

Tulisan Electric Coin Company tentang topik ini menguraikan situasi yang paling sering muncul, dan situasi-situasi itu masih yang paling umum hingga sekarang:

- **Exchange yang memantau deposit masuk.** Exchange memuat incoming viewing key ke node deteksi yang menghadap internet agar dapat mendeteksi deposit pelanggan ke alamat terlindungi, sementara spending key tetap berada di perangkat keras yang tidak pernah menyentuh jaringan.
- **Kustodian yang membuktikan saldo yang dimilikinya.** Kustodian menyerahkan full viewing key untuk setiap alamat terlindungi kepada auditor. Auditor dapat memeriksa saldo tersebut dan meninjau aktivitas masuk dan keluar alamat-alamat itu di masa lalu, dan tidak dapat melakukan hal lain.
- **Uji tuntas atas counterparty.** Jika exchange perlu meninjau riwayat terlindungi pelanggan sebagai bagian dari enhanced due diligence, exchange dapat meminta viewing key-nya, bukan dananya.

## Apa yang diungkapkan dan tidak diungkapkan viewing key

Ada lebih dari satu jenis key, dan perbedaannya menentukan seberapa banyak yang Anda serahkan.

| Key | Awalan | Yang dapat dilihat |
|---|---|---|
| Unified full viewing key (UFVK) | `uview…` | Transaksi masuk **dan** keluar untuk setiap pool di akun |
| Unified incoming viewing key (UIVK) | `uivk…` | Hanya transaksi masuk, untuk setiap pool di akun |
| Sapling extended full viewing key | `zxviews…` | Aktivitas Sapling masuk dan keluar untuk alamat-alamat key tersebut |

Tak satu pun dari key ini dapat membelanjakan dana. Semuanya permanen dalam arti yang menentukan: key yang sudah Anda serahkan tidak dapat ditarik kembali, hanya dapat ditinggalkan dengan memindahkan dana ke akun yang key-nya tidak dipegang pihak lain.

Ada satu jebakan pengungkapan yang perlu diketahui sebelum Anda membagikan apa pun.

**Incoming tidak berarti sempit.** Unified incoming viewing key cakupannya seluruh akun, bukan satu alamat yang ditanyakan kepada Anda. Mengekspor UIVK untuk satu alamat Sapling tetap memberikan visibilitas transaksi masuk di setiap pool dalam akun tersebut, sehingga key itu mengungkapkan lebih banyak daripada alamat yang disebut namanya. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) menyatakan hal ini secara eksplisit.

## Viewing key setelah Ironwood

NU6.3 memperkenalkan pool terlindungi Ironwood dan menjadikan pool Orchard spend-only, sehingga dana berpindah dari satu pool ke pool lainnya seiring waktu. Lihat [Ironwood](/zcash-tech/ironwood) dan [Turnstile](/zcash-tech/the-turnstile) untuk upgrade itu sendiri.

**Viewing key yang diterbitkan sebelum Ironwood tetap berfungsi setelah migrasi.** ZIP 326 menetapkan bahwa receiver, beserta incoming viewing key yang bersesuaian dengannya, cakupannya adalah *protokol* Orchard, bukan suatu pool: incoming viewing key yang sama melakukan trial decryption terhadap ciphertext note pool Orchard maupun pool Ironwood. Zallet menerapkannya dengan cara itu, menyebut note Ironwood berbentuk Orchard dan di-trial-decrypt dengan viewing key Orchard akun tersebut di bawah domain enkripsi note Ironwood.

Tiga konsekuensi bagi siapa pun yang memegang atau menerbitkan key:

1. **Saldo berpindah antar-pool, dan pemantau melihatnya terjadi.** [ZIP 318](https://zips.z.cash/zip-0318) menetapkan migrasi sebagai serangkaian transaksi kecil Orchard-ke-Ironwood yang sengaja dibuat seragam dan disiarkan dengan jadwal acak, masing-masing membelanjakan satu note Orchard dan menghasilkan satu output Ironwood berdenominasi kanonis. Auditor yang memantau dengan viewing key melihat saldo berpindah dari satu pool ke pool lainnya dalam langkah-langkah kecil seiring waktu, bukan dalam satu perpindahan. Dompet dapat merekonstruksi progres migrasinya sendiri dari data chain menggunakan viewing key-nya.
2. **Setiap langkah migrasi mengungkapkan nilai yang dipindahkannya.** Hal itu melekat pada proses melewati turnstile, dan itulah yang membuat migrasi dapat diaudit. Memecah saldo menjadi denominasi kanonis berarti tidak ada satu transaksi pun yang mengungkapkan seluruh saldo pool Orchard.
3. **Akun yang dibuat setelah Ironwood mungkin menurunkan key-nya dengan cara berbeda.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) menambahkan flag `use_qsk` yang mengubah cara incoming key, outgoing key, dan diversifier key diturunkan, sehingga key `use_qsk = true` benar-benar key yang berbeda. Flag tersebut tidak menentukan apakah suatu note quantum-recoverable: semua note pool Ironwood quantum-recoverable, sedangkan note pool Orchard tidak. Dompet yang memulihkan akun dari seed tidak mengetahui nilai flag itu dan harus mencoba keduanya. ZIP 326 mewajibkan flag tersebut seragam untuk seluruh akun dan melarang pembuatan key `use_qsk = true` sebelum NU6.3 aktif di Mainnet. Karena itu, key yang diekspor dari akun yang sudah ada sebelum Ironwood adalah key `use_qsk = false` dan tetap benar untuk akun tersebut. Jangan menganggap key yang diekspor dari satu akun menggambarkan akun lain.

## Viewing key dan hardware wallet

Cold signing dibangun di atas pemisahan yang sama. Hardware wallet mengekspor viewing key (UFVK, atau FVK Orchard di Ledger) ke aplikasi pendamping, yang menggunakannya untuk memantau akun dan menyiapkan transaksi. Spending key tetap berada di perangkat. Aplikasi pendamping dapat melihat semua aktivitas terlindungi Anda, jadi perlakukan aplikasi itu seperti pemegang key lainnya. Lihat [Shielded Cold Signing](/zcash-tech/shielded-cold-signing).

## Mengekspor viewing key

### Zallet

[Zallet](https://github.com/zcash/zallet) adalah dompet full-node yang menggantikan dompet di dalam zcashd. Ekspor dan impor viewing key hadir mulai **v0.1.0-beta.2 (28 Juli 2026)**, jadi periksa versi Anda terlebih dahulu; build yang lebih lama tidak memiliki metode ini. Setiap argumen setelah nama metode harus berupa JSON yang valid, yang berarti nilai string tetap memakai tanda kutip gandanya sendiri. [Panduan Referensi Cepat Zallet](/using-zcash/zallet-quick-reference-guide) membahas gaya perintah secara umum.

Tampilkan alamat yang dipegang dompet:

```bash
zallet rpc listaddresses
```

Ekspor unified full viewing key akun dengan memasukkan unified address:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Sebagai gantinya, ekspor unified incoming viewing key akun dengan argumen opsional `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Memasukkan alamat Sapling mengembalikan Sapling extended full viewing key akun tersebut (`zxviews…`), sesuai perilaku lama zcashd. Ada dua batasan yang terdokumentasikan: alamat Sprout ditolak, dan Sapling extended full viewing key tidak dapat diekspor dari akun yang sendirinya diimpor sebagai watch-only, karena dompet tidak dapat merekonstruksinya. Bentuk `ivk` memang berfungsi untuk akun watch-only hasil impor.

### Dompet yang mengekspor viewing key dari antarmukanya sendiri

Halaman [Dompet](/using-zcash/wallets) mencatat dukungan viewing key dan kesiapan Ironwood untuk setiap dompet. Saat halaman ini ditulis, dompet yang mencantumkan dukungan viewing key sekaligus status **Ironwood: Ready** antara lain ZODL, Zingo!, Zkool, Cake, Zallet, zecd, dan Nozy. Periksa halaman tersebut, bukan halaman ini, sebelum mengandalkan dompet tertentu, karena status kesiapan dapat berubah.

## Mengimpor viewing key sebagai akun watch-only

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) adalah pilihan paling fleksibel di sini, karena menerima unified key maupun key legacy. README-nya mendokumentasikan akun watch-only yang dibuat dari **unified viewing key** atau **Sapling extended viewing key**, di samping extended key terlindungi legacy yang diekspor dari zcashd. Tambahkan akun baru, pilih jalur watch-only, lalu tempelkan key `uview…` atau `zxviews…`; akun tersebut kemudian tersinkron dan melaporkan saldo serta riwayat tanpa spend authority.

Dukungan protokol Ironwood dan migrasi Orchard-ke-Ironwood hadir di Zkool 6.24.0 (20 Juli 2026), dan 6.26.1 (2 Agustus 2026) memperbaiki deteksi transaksi Ironwood di mempool. Karena NU7 telah aktif di Mainnet (blok 3.543.405), gunakan [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 Oktober 2026) atau yang lebih baru: ini rilis Zkool pertama yang dibangun dengan tinggi aktivasi Mainnet NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

Versi 6.35.0 juga menerima **unified incoming viewing key**. Tempelkan key `uivk…` di tempat key apa pun diterima dan Zkool membuat akun khusus transaksi masuk: akun itu menampilkan apa yang diterima akun aslinya, termasuk memo, dan tidak menampilkan apa pun yang dikirimnya ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Incoming key tidak dapat melihat pembelanjaan, sehingga saldo akun tersebut adalah total yang diterima, bukan yang tersisa, dan akun itu tidak dapat membelanjakan dana. Zkool juga dapat mengekspor UIVK suatu akun ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Argumen kedua adalah kebijakan rescan: `"whenkeyisnew"` (bawaan), `"yes"`, atau `"no"`. Argumen ketiga adalah tinggi blok tempat rescan dimulai. Zallet mengimpor key tersebut sebagai akun watch-only dan melacak transaksi masuk serta keluar untuk alamat-alamatnya tanpa spend authority.

**Zallet hanya mengimpor Sapling extended full viewing key.** Zallet tidak akan mengimpor unified full viewing key `uview…`, meskipun Zallet dapat mengekspornya. Untuk menyerahkan akses baca ke seluruh akun unified, ekspor UFVK dari Zallet dan impor ke dompet yang menerima unified key, seperti Zkool.

Untuk mengubah key yang diimpor menjadi berkas riwayat transaksi lengkap, beserta txid, fee, dan memo, lihat [Mengekspor Riwayat Transaksi dari Viewing Key](/guides/viewing-key-transaction-export).

## Apa yang berubah, dan apa yang berhenti dicari

Jika Anda mengikuti versi lama halaman ini, atau terjemahannya, tiga jalur tidak lagi berfungsi.

- **`zcash-cli z_exportviewingkey` dan `z_importviewingkey`.** zcashd mencapai penghentian akhir dukungannya pada 18 Juli 2026 dan tidak lagi berjalan. Metode Zallet yang bernama sama adalah penggantinya; lihat [panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Panduan langkah Ywallet.** Ywallet sudah berhenti menerima pembaruan dan diteruskan oleh Zkool, yang menerima rentang key yang sama. Halaman Dompet menandai Ywallet **Ironwood: Not Ready**, jadi arahkan orang ke Zkool saja.
- **zcashblockexplorer.com/vk.** Layanan tersebut mengembalikan HTTP 503 dengan sertifikat tidak valid, dan telah dihapus alih-alih diganti. Menempelkan viewing key ke situs web berarti menyerahkan seluruh riwayat transaksi Anda kepada siapa pun yang menjalankan situs tersebut, yang sejak awal memang opsi terlemah dari tiga opsi di halaman lama. Impor key itu ke dompet yang Anda jalankan sendiri.

## Visual / Analogi

### Jendela auditor

Bayangkan akun terlindungi sebagai ruang brankas di bank:

- **Spending key** adalah kunci ruangan. Siapa pun yang memegangnya dapat membuka kotak dan mengambil isinya keluar.
- **Viewing key** adalah jendela auditor ke ruangan itu. Auditor dapat mengamati setiap kotak yang masuk dan keluar, membaca labelnya, dan menyimpan buku catatan — tetapi jendela itu tidak memiliki gagang. Tidak ada apa pun di dalam ruangan yang dapat dipindahkan oleh orang yang melihat melalui jendela itu.

### Apa yang tidak dapat ditunjukkan jendela

Jendela itu menghadap ke ruangan, bukan ke dunia di luarnya. Jendela itu menampilkan aktivitas terlindungi akun yang dipantau; jendela itu tidak menjadikan pemantau pengamat seluruh blockchain, dan tidak memungkinkannya mengaitkan aktivitas akun tersebut dengan riwayat tidak terlindungi milik orang lain. Dan karena jendela itu dipasang di tingkat akun, menyerahkan lubang intip untuk satu kotak deposit (satu alamat) kepada seseorang tetap memberinya pandangan transaksi masuk seluruh ruangan — persis alasan aturan key tersempit itu ada.

## Pembahasan Mendalam

### Trial decryption: cara viewing sebenarnya bekerja

Setiap transaksi terlindungi mengenkripsi plaintext note-nya untuk penerima yang dituju. Dompet yang memegang viewing key melakukan **trial decryption**: untuk setiap transaksi yang ditemukannya di chain, dompet mencoba mendekripsi ciphertext note dengan key tersebut. Hasil yang cocok mengungkapkan nilai note, diversifier penerima, dan memo. Hasil yang tidak cocok biayanya kira-kira sama dengan yang cocok, karena langkah yang mahal, yaitu key agreement, terjadi sebelum dompet dapat mengetahui apakah note itu miliknya, sehingga biaya pemindaian tumbuh dengan setiap key yang dipantau dompet (lihat [Mendeteksi pembayaran terlindungi](Detecting_Shielded_Payments.md)). Inilah sebabnya incoming viewing key yang sama tetap berfungsi di pool Orchard dan Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) menetapkan cakupan receiver pada *protokol* Orchard, sehingga ciphertext note Ironwood berbentuk Orchard dan di-trial-decrypt dengan viewing key Orchard akun tersebut di bawah domain enkripsi note Ironwood.

### Full vs incoming: apa yang ditentukan derivasi

Viewing key **full** dapat menurunkan kemampuan melihat transaksi keluar, yang memungkinkan auditor merekonstruksi sisi *pengirim* suatu transfer setelah transaksi itu didekripsi. **Incoming viewing key** sengaja berhenti sebelum itu: key ini mendeteksi dan mendekripsi note masuk, tetapi tidak dapat merekonstruksi keterkaitan transaksi keluar. Derivasi antara kedua kemampuan ini satu arah — incoming key diturunkan *dari* full key, tidak pernah sebaliknya — dan itulah yang membuat "hanya transaksi masuk" penurunan kemampuan yang nyata, bukan sekadar janji. Flag `use_qsk` dari [ZIP 2005](https://zips.z.cash/zip-2005) mengubah derivasinya sendiri, sehingga key `use_qsk = true` adalah keluarga key yang berbeda, bukan varian dari key lama.

## Implikasi Praktis

- **Untuk exchange dan pemroses pembayaran:** muat incoming viewing key akun (atau UFVK untuk cakupan penuh) ke node deteksi dan rekonsiliasi deposit pelanggan secara otomatis, persis seperti yang Anda lakukan dengan alamat transparan — tetapi spending key pelanggan tidak pernah meninggalkan cold storage.
- **Untuk auditor dan proof-of-reserves:** full viewing key mengubah "percaya saja kepada kami" menjadi "verifikasi ini": saldo dan riwayat transaksi lengkap untuk akun yang dipantau, tanpa kemampuan menyentuhnya sama sekali. Gabungkan dengan [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) untuk proof satu kali tentang satu pembayaran.
- **Untuk uji tuntas:** serahkan kepada counterparty key untuk akun yang relevan dengan kerja samanya, bukan seluruh dompet Anda. Jika hubungan itu berakhir, rotasikan akun tersebut.
- **Untuk pilihan tooling:** Zallet mengekspor UFVK dan mengimpor Sapling extended full viewing key; Zkool menerima unified key dan key legacy sebagai akun watch-only. Periksa halaman [Dompet](/using-zcash/wallets) untuk matriks kesiapan Ironwood terkini sebelum membakukan pilihan pada satu dompet.
- **Biaya pengungkapan bersifat permanen:** setiap pemegang key tambahan adalah fasilitas kredit privasi permanen yang tidak dapat Anda tutup. Terbitkan key per hubungan, batasi cakupannya pada satu akun, dan dokumentasikan siapa memegang apa.

## Kesalahan Umum

| Anggapan umum | Keadaan sebenarnya |
| --- | --- |
| "Viewing key dapat membelanjakan dana jika bocor." | Tidak dapat. Viewing key tidak membawa spend authority; dampak terburuk kebocoran hanyalah mengungkapkan riwayat. |
| "Saya dapat mencabut viewing key nanti." | Tidak dapat. Key yang telah diserahkan tetap berfungsi sampai dana berpindah ke akun yang key-nya tidak dipegang pihak lain. |
| "Mengekspor UIVK untuk satu alamat hanya menampilkan alamat itu." | Viewing key cakupannya akun. UIVK menampilkan aktivitas masuk untuk setiap pool dalam akun. |
| "`zcash-cli z_exportviewingkey` masih berfungsi." | Tidak. zcashd mencapai penghentian akhir dukungannya pada 18 Juli 2026; gunakan `z_exportviewingkey` / `z_importviewingkey` milik Zallet sebagai gantinya. |
| "Menempelkan viewing key ke alat web aman karena read-only." | Read-only tetap berarti seluruh riwayat transaksi Anda untuk akun itu diserahkan kepada siapa pun yang menjalankan situs tersebut. Impor key itu ke dompet yang Anda jalankan sendiri. |
| "Zallet dapat mengimpor viewing key apa pun yang dapat diekspor Zallet." | Tidak. Zallet hanya mengimpor Sapling extended full viewing key; key unified `uview…` harus masuk ke dompet yang menerima unified key, seperti Zkool. |

## Halaman Terkait

- [Pengungkapan Pembayaran](/zcash-tech/payment-disclosures) — membuktikan detail terpilih dari satu pembayaran tanpa memberikan akses berkelanjutan ke suatu akun
- [Unified Address](/zcash-tech/unified-addresses) — lapisan alamat yang membawa receiver viewing key
- [Ironwood](/zcash-tech/ironwood) — pool terlindungi NU6.3 yang menjadi tujuan migrasi Orchard
- [Turnstile](/zcash-tech/the-turnstile) — mekanisme migrasi Orchard-ke-Ironwood yang dapat diamati pemantau
- [Shielded Cold Signing](/zcash-tech/shielded-cold-signing) — cara hardware wallet membagikan viewing key dan menjaga spending key tetap aman
- [Dompet](/using-zcash/wallets) — direktori lengkap dompet, dukungan viewing key, dan kesiapan Ironwood
- [Mengekspor Riwayat Transaksi dari Viewing Key](/guides/viewing-key-transaction-export) — mengubah key yang diimpor menjadi berkas riwayat lengkap berisi txid/fee/memo

## Sumber

Gunakan viewing key seperlunya saja, dan utamakan key tersempit yang menjawab pertanyaan yang diajukan.

- [Pengungkapan pembayaran](/zcash-tech/payment-disclosures) - membuktikan detail terpilih dari satu pembayaran tanpa memberikan akses berkelanjutan ke suatu akun
- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326) — cara viewing key berperilaku di pool Orchard dan Ironwood
- [ZIP 318: Orchard to Ironwood Migration](https://zips.z.cash/zip-0318) — cara dompet memigrasikan dana Orchard-nya sendiri, dan apa yang dapat dikenali viewing key
- [ZIP 310](https://zips.z.cash/zip-0310) — spesifikasi viewing key
- [Changelog Zallet](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — rilis mana menambahkan metode RPC yang mana
- [README Zkool](https://github.com/hhanh00/zkool2/blob/main/README.md) — jenis akun dan key yang didukung
- [ECC, Explaining Viewing Keys](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Selective Disclosure and Viewing Keys](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Video Presentation](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
