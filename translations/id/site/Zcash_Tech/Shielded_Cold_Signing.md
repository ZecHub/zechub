# Penandatanganan Offline Terlindungi

> **Gagasan utama:** Dompet pendamping melihat informasi yang dibutuhkannya untuk membuat dan memantau transaksi terlindungi. Hanya dompet perangkat keras yang memiliki wewenang untuk menyetujui pengeluaran. Pemisahan inilah inti dari penandatanganan offline terlindungi.

## Ringkasan

- Penandatanganan offline menjaga spending key tetap berada di dompet perangkat keras dan memungkinkan dompet pendamping online melakukan hal lainnya.
- Dompet pendamping menyimpan viewing key (UFVK). Dompet ini dapat melihat aktivitas terlindungi Anda dan menyiapkan transaksi, tetapi tidak dapat menandatangani pengeluaran.
- Transaksi berpindah di antara keduanya sebagai PCZT (Transaksi Zcash yang Dibuat Sebagian). Perangkat memeriksanya, menandatanganinya, lalu mengembalikannya.
- Saat ini, penandatanganan offline terlindungi berfungsi dengan Ledger, Keystone, dan Hito, dan ketiganya sedang beradaptasi dengan Ironwood.

## Status berdasarkan perangkat

| Perangkat | Pendamping | Koneksi ke pendamping | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; aplikasi Zondax versi lama sedang dihentikan | USB atau Bluetooth | Hanya Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Kode QR (terputus dari jaringan) | Firmware 3.0.2 atau yang lebih baru |
| Hito | Dompet Hito Android sendiri | Kode QR dan Bluetooth | Dalam pengembangan |

## Mengapa pekerjaan dibagi

Transaksi terlindungi lebih kompleks daripada transaksi transparan. Transaksi ini melibatkan note, nullifier, proof zero-knowledge, dan tanda tangan. Dompet perangkat keras memiliki sedikit memori dan daya komputasi, jadi dompet ini sebaiknya tidak mengerjakan semuanya. Penandatanganan offline membagi pekerjaan berdasarkan hal-hal yang perlu dipercaya:

| Langkah | Fungsinya | Tempat dijalankan |
|---|---|---|
| Penyusunan | Memilih note untuk dibelanjakan, menetapkan input, output, dan biaya, serta menurunkan nullifier | Dompet pendamping |
| Pembuktian | Menghasilkan proof zero-knowledge (Halo 2 untuk Orchard dan Ironwood, Groth16 untuk Sapling) | Dompet pendamping |
| Penandatanganan | Menghasilkan tanda tangan yang mengotorisasi pengeluaran | Dompet perangkat keras |

Pembuktian dan penandatanganan adalah dua hal yang berbeda. Proof menunjukkan bahwa transaksi mengikuti aturan protokol. Tanda tangan menunjukkan bahwa pemilik menyetujui transfer tertentu ini. Pembuktian membutuhkan banyak sumber daya dan tidak memerlukan wewenang rahasia. Penandatanganan murah dan membutuhkan spending key, sehingga harus dilakukan di perangkat.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Kunci: apa yang boleh dan tidak boleh dimiliki dompet pendamping

Setiap pool terlindungi menurunkan kuncinya sebagai sebuah pohon dari satu akar. Wewenang untuk membelanjakan dan kemampuan untuk melihat adalah dua cabang yang terpisah, dan penurunan kunci hanya berlangsung satu arah: viewing key tidak dapat diubah kembali menjadi spending key.

- **Spending key.** Mengotorisasi pengeluaran. Dalam penandatanganan offline, kunci ini tetap berada di dalam dompet perangkat keras dan tidak pernah diekspor.
- **Full viewing key (FVK), dibagikan sebagai Full Viewing Key Terpadu (UFVK).** Diturunkan dari spending key. Kunci ini memungkinkan perangkat lunak mendeteksi dan mendekripsi aktivitas terlindungi dompet, termasuk pembayaran keluar, serta menghitung saldo. Kunci ini tidak dapat mengotorisasi pengeluaran.
- **Alamat dengan diversifikasi.** Banyak alamat yang tidak dapat ditautkan berbagi satu viewing key, sehingga membuat lebih banyak alamat tidak menambah pekerjaan pemindaian.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Penurunan kunci di Sapling dan Orchard: spending key bercabang menjadi kunci yang mengotorisasi pengeluaran dan full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash sudah memisahkan keduanya di tingkat protokol, sehingga pembuat dompet perangkat keras dapat memanfaatkan struktur yang ada alih-alih menciptakan struktur sendiri.

> **Catatan privasi.** Dompet pendamping yang menyimpan UFVK tidak dapat mencuri dana Anda, tetapi dapat melihat semua aktivitas terlindungi Anda. Dompet ini memiliki wewenang untuk melihat, bukan sekadar akses ke "informasi publik". Pasang perangkat lunak pendamping yang Anda percayai.

## Isolasi kunci

Isolasi kunci berarti kunci yang dapat mengotorisasi pengeluaran tidak pernah keluar dari dompet perangkat keras. Jika komputer atau ponsel yang menjalankan dompet pendamping disusupi, penyerang mungkin dapat memantau aktivitas Anda atau mengubah transaksi yang belum ditandatangani sebelum ditandatangani, tetapi tidak dapat mengambil spending key dari perangkat. Karena itulah perangkat harus menampilkan apa yang akan ditandatanganinya dan memverifikasinya sendiri, alih-alih menandatangani apa pun yang dikirim dompet pendamping.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolasi kunci: dompet pendamping menyiapkan transaksi, dan hanya dompet perangkat keras yang dapat menandatanganinya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: format serah terima

PCZT adalah singkatan dari Transaksi Zcash yang Dibuat Sebagian. Ini adalah wadah standar yang membawa transaksi di antara para pihak yang menyusunnya, sehingga komputer yang lebih andal dapat menyusun dan membuktikan transaksi, sementara perangkat dengan keterbatasan hanya memeriksa dan menandatanganinya.

| # | Peran | Fungsinya |
|---|---|---|
| 1 | Pembuat | Memulai PCZT dengan data global seperti versi transaksi, ID cabang konsensus, dan penanda pool |
| 2 | Penyusun | Menambahkan input dan output yang dimaksud di seluruh pool transparan, Sapling, Orchard, atau Ironwood |
| 3 | Penyelesaian IO | Menyatakan bahwa input dan output sudah lengkap, menghitung data tanda tangan pengikat, dan menandatangani pengeluaran dummy jika diperlukan |
| 4 | Pemutakhir | Menambahkan konteks untuk peran berikutnya, seperti viewing key, anchor, dan witness Merkle |
| 5 | Pembukti dan Penanda Tangan | Menghasilkan proof dan tanda tangan. Dalam versi PCZT saat ini, kedua peran ini terpisah dan dapat dijalankan secara berurutan atau bersamaan |
| 6 | Penggabung | Menggabungkan PCZT ketika perangkat yang berbeda mengerjakan transaksi yang sama |
| 7 | Penyelesai Pengeluaran dan Ekstraktor | Memeriksa apakah semua yang diperlukan sudah tersedia, menghapus data perantara, dan menghasilkan transaksi akhir yang siap disiarkan |

Penanda tangan tidak dapat menerima data sembarang lalu menandatanganinya. Penanda tangan memerlukan data yang cukup untuk memastikan bahwa yang ditandatanganinya sesuai dengan hal yang ingin Anda setujui, seperti jumlah dan alamat penerima, dengan tetap mematuhi batas ketat pada memori dan ukuran firmware. Mendelegasikan pembuktian juga berarti pembukti dapat melihat nilai note, penerima, dan commitment, meskipun pembukti tidak pernah memperoleh wewenang untuk membelanjakan dana.

Dua proposal menargetkan kendala yang sama dari sisi berbeda: hibah riset untuk pipeline pembuktian constant-time bagi dompet perangkat keras open-source ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) dan usulan [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), penanda tangan air-gap open-source yang mengirimkan PCZT melintasi air-gap. Keduanya masih berupa proposal, belum menjadi produk yang dirilis.

Proposal pada Juni 2026 untuk rangkaian uji interoperabilitas PCZT bersama tidak didanai oleh Zcash Community Grants, sehingga saat ini belum ada rangkaian uji bersama untuk berbagai implementasi ([utas forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Perangkat Ledger memiliki Secure Element yang menjaga material kunci tetap terisolasi dari host. Perangkat Ledger memerlukan aplikasi untuk setiap mata uang, dan Zcash pernah memiliki dua aplikasi.

**Aplikasi lama: Zondax "Zcash Terlindungi".** Dibuat oleh Zondax, developer pihak ketiga, dan digunakan dengan dompet pendamping seperti Zkool. Ledger mengumumkan bahwa aplikasi ini tidak akan lagi ditawarkan mulai 5 November 2026, dan meminta pengguna untuk memindahkan dana sebelum tanggal tersebut. Periksa halaman dukungan Ledger untuk mengetahui status terkininya.

**Dukungan bawaan: Ledger Wallet Desktop.** Sejak September 2026, Ledger Wallet Desktop mendukung Zcash terlindungi secara langsung, dengan setiap transfer disetujui di perangkat Ledger. Fitur ini hanya mencakup ZEC yang disimpan di Ironwood. Fitur ini tidak menampilkan atau mengelola dana Orchard atau Sapling. Menurut halaman aslinya, fitur ini memerlukan Ledger Wallet Desktop 4.21 atau yang lebih baru dan aplikasi perangkat Zcash 3.9.4 atau yang lebih baru, serta mendukung transfer privat-ke-privat, shielding, unshielding, dan memo. ZEC terlindungi belum tersedia di aplikasi seluler Ledger.

**Data yang keluar dari perangkat.** Aplikasi Ledger Zcash dapat mengekspor viewing key, baik UFVK maupun FVK Orchard. Aplikasi ini tidak memiliki fungsi untuk mengembalikan spending key. Komputer menyimpan UFVK untuk menyinkronkan dan melacak saldo. Perangkat menghasilkan tanda tangan otorisasi pengeluaran, dan host hanya menerima tanda tangan tersebut. Host menangani pembuktian, tanda tangan pengikat, dan penyusunan akhir.

**Kompatibilitas akun.** Aplikasi lama menggunakan skema penurunan kunci yang berbeda untuk akun terlindungi, sehingga akun Sapling-nya tidak dapat begitu saja dibuat ulang oleh aplikasi baru. Inilah alasan penghentian aplikasi lama penting bagi siapa pun yang pernah menggunakannya.

**Zkool.** Zkool adalah penerus Ywallet, yang sudah tidak menerima pembaruan, dan mengandalkan aplikasi Zondax untuk berkomunikasi dengan perangkat Ledger. Sumber yang dapat saya buka tidak menjelaskan bagaimana Zkool akan terhubung ke perangkat Ledger setelah aplikasi lama dihentikan.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone, dan Hito: data yang diterima dompet pendamping dan data yang tetap berada di perangkat" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone adalah dompet perangkat keras air-gap: perangkat ini bertukar data dengan dompet pendamping hanya melalui kode QR, tidak pernah melalui kabel atau koneksi nirkabel selama penandatanganan.

Saat Anda menghubungkan Keystone ke dompet pendamping seperti Zodl (sebelumnya Zashi), UFVK ditransfer dari Keystone ke aplikasi. Aplikasi menggunakannya untuk menemukan transaksi terlindungi yang masuk, menghitung saldo, dan membaca aktivitas terlindungi. Seed dan spending key tetap berada di Keystone, dan data apa pun yang keluar dari perangkat tidak cukup untuk memindahkan dana. Karena itulah pemasangan ini dianggap sebagai penyimpanan dingin terlindungi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone mengirimkan viewing key ke aplikasi pendamping sebagai kode QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Untuk membelanjakan dana, dompet pendamping menyusun transaksi dan menampilkan kode QR yang belum ditandatangani. Keystone memindainya, menguraikannya, menampilkan detailnya di layar agar Anda dapat memverifikasinya, menandatanganinya, lalu mengembalikan hasil yang telah ditandatangani sebagai kode QR agar aplikasi dapat menyiarkannya.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Alur pengeluaran Keystone: QR yang belum ditandatangani dikirim ke perangkat, QR yang sudah ditandatangani dikembalikan ke aplikasi" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Untuk Ironwood, panduan migrasi Keystone mewajibkan firmware 3.0.2 atau yang lebih baru di Keystone 3 Pro, yaitu firmware Cypherpunk. Setelah beralih ke firmware tersebut, Anda tidak dapat kembali ke firmware Multi-Coin atau Bitcoin-Only. Firmware 3.0.2 menambahkan penandatanganan PCZT batch untuk Zcash. Panduan tersebut menyebut Zodl 3.9.0 atau yang lebih baru, Vizor 0.0.39 atau yang lebih baru, dan Noir sebagai dompet pendamping, serta menyatakan bahwa dana Orchard tidak kedaluwarsa dan tidak ada tenggat migrasi. Lihat panduan migrasi Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito menggunakan model serupa, tetapi dilengkapi dengan dompet Android sendiri. Saat menyiapkan akun perangkat keras, aplikasi menerima UFVK, Unified Address, fingerprint seed ZIP-32, dan jaringan. Fingerprint seed hanya mengidentifikasi akun dan tidak memberikan kemampuan untuk membelanjakan dana. Aplikasi tidak pernah menerima seed atau spending key.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Penyiapan Hito: aplikasi Android menerima viewing key, alamat, fingerprint seed, dan jaringan" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Menurut tonggak pengembangan yang dipublikasikan oleh Hito, alur untuk membuat PCZT yang belum ditandatangani, mengekspornya, menandatanganinya secara offline, lalu mengimpor kembali PCZT yang sudah ditandatangani telah berfungsi, dengan transportasi Bluetooth dan ekspor PCZT bertanda tangan melalui QR BBQr. Firmware stabil dan rilis yang lebih luas masih dalam proses saat halaman ini terakhir ditinjau.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Alur penandatanganan Hito: aplikasi membuat PCZT, Hito menandatanganinya secara offline, lalu aplikasi mengimpor PCZT yang sudah ditandatangani" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Perubahan Ironwood bagi penanda tangan

Ironwood (NU6.3) diaktifkan pada 28 Juli 2026 di blok 3.428.143. Ini adalah pool terlindungi baru yang dibangun berdasarkan protokol Orchard, dengan pohon commitment, kumpulan nullifier, dan pool nilai tersendiri. Orchard menjadi khusus untuk pengeluaran, sehingga dana terlindungi yang baru masuk ke Ironwood. Lihat [Ironwood](/zcash-tech/ironwood) untuk mengetahui alasannya.

Bagi dompet perangkat keras, perubahan ini berarti:

- **Viewing key tetap berfungsi.** [ZIP 326](https://zips.z.cash/zip-0326) mengaitkan receiver dan incoming viewing key-nya dengan protokol Orchard, bukan dengan satu pool tertentu, sehingga kunci yang sama mendekripsi note Orchard dan Ironwood. Dompet dan perangkat tetap harus diperbarui agar dapat menangani pool baru.
- **Versi PCZT baru.** Menurut halaman aslinya, Ironwood menambahkan PCZT v2 dengan bundel Ironwood terpisah, transaksi versi 6, dan sighash baru. Dalam sighash tersebut, anchor Orchard dan Ironwood tidak disertakan, sehingga perangkat harus menghitung ulang sighash sendiri, alih-alih memercayai informasi dari dompet pendamping tentang hal yang disetujuinya. Model isolasi tidak berubah: perangkat tetap hanya mengembalikan tanda tangan otorisasi pengeluaran.
- **Migrasi memerlukan banyak tanda tangan.** Jumlah yang berpindah antarpool bersifat publik, sehingga dompet dapat membagi migrasi menjadi beberapa transaksi dalam jangka waktu tertentu. Karena itulah penandatanganan PCZT batch penting bagi dompet perangkat keras. Panduan Keystone menjelaskan opsi "Migrasi dengan Privasi" dari Zodl, yang membagi saldo menjadi jumlah standar dan menjadwalkan siaran secara bertahap, serta mencatat bahwa migrasi seluruh saldo dalam satu transaksi mengungkapkan jumlah totalnya.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Perkembangan dukungan dompet perangkat keras dari Sapling ke Orchard lalu ke Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Pertanyaan umum

<FaqItem q="Bisakah dompet pendamping membelanjakan dana saya?">

Tidak. Dompet ini menyimpan viewing key, yang dapat melihat aktivitas tetapi tidak dapat membuat tanda tangan otorisasi pengeluaran. Hanya dompet perangkat keras yang dapat melakukannya.

</FaqItem>

<FaqItem q="Bisakah dompet pendamping melihat saldo dan transaksi saya?">

Ya. UFVK mengungkapkan semua aktivitas terlindungi di pool yang dicakupnya, termasuk pembayaran keluar. Penandatanganan offline melindungi dana Anda, bukan privasi Anda dari aplikasi pendamping.

</FaqItem>

<FaqItem q="Bagaimana jika komputer saya terkena malware?">

Penyerang dapat memantau aktivitas Anda atau mengubah transaksi yang belum ditandatangani. Perlindungannya adalah layar perangkat: periksa jumlah dan penerima di sana, karena perangkat memverifikasi dan menandatangani transaksi secara mandiri.

</FaqItem>

<FaqItem q="Mengapa dompet perangkat keras tidak dapat melakukan semuanya?">

Proof terlindungi membutuhkan lebih banyak memori dan daya komputasi daripada yang dimiliki perangkat penandatanganan. Pembuktian tidak memerlukan wewenang rahasia, jadi dompet pendamping yang melakukannya dan perangkat hanya menandatangani.

</FaqItem>

<FaqItem q="Apakah saya perlu melakukan sesuatu terkait perubahan aplikasi Ledger?">

Jika Anda menggunakan aplikasi lama Zondax "Zcash Terlindungi", Ledger menyatakan bahwa aplikasi tersebut tidak akan lagi ditawarkan mulai 5 November 2026 dan menyarankan pengguna untuk memindahkan dana sebelum tanggal tersebut. Ledger Wallet Desktop hanya mendukung Ironwood ZEC, jadi periksa halaman dukungan Ledger sebelum memindahkan dana Sapling atau Orchard.

</FaqItem>

## Sumber daya

- [Keystone: panduan migrasi Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: cara menggunakan saldo ZEC privat Anda di Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Langkah ke depan untuk Ledger dan Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: dompet dan pustaka yang diperbarui (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito permohonan hibah dompet perangkat keras (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Halaman terkait

- [Viewing Keys](/zcash-tech/viewing-keys) - hal-hal yang dapat dan tidak dapat dilakukan viewing key
- [Ironwood](/zcash-tech/ironwood) - pool yang adopsinya mengubah dukungan dompet perangkat keras
- [Halo](/zcash-tech/halo) - sistem proof di balik Orchard dan Ironwood
- [Zcash Penyinkronan Dompet](/zcash-tech/zcash-wallet-syncing) - cara dompet pendamping menemukan note Anda
