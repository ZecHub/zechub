# Penandatanganan Dingin Terlindungi

> **Gagasan utama:** dompet pendamping melihat informasi yang diperlukan untuk membuat dan memantau transaksi terlindungi. Hanya dompet perangkat keras yang memiliki wewenang untuk menyetujui pengeluaran. Pemisahan inilah inti dari penandatanganan dingin terlindungi.

## Ringkasan

- Penandatanganan dingin menyimpan spending key di dompet perangkat keras dan memungkinkan dompet pendamping online melakukan hal lainnya.
- Dompet pendamping memegang viewing key (UFVK). Dompet ini dapat melihat aktivitas terlindungi Anda dan menyiapkan transaksi, tetapi tidak dapat menandatangani pengeluaran.
- Transaksi dikirimkan di antara keduanya sebagai PCZT (Transaksi Zcash yang Dibuat Sebagian). Perangkat memeriksanya, menandatanganinya, lalu mengirimkannya kembali.
- Saat ini, penandatanganan dingin terlindungi berfungsi dengan Ledger, Keystone, dan Hito, dan ketiganya sedang beradaptasi dengan Ironwood.

## Status berdasarkan perangkat

| Perangkat | Pendamping | Koneksi ke pendamping | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; aplikasi Zondax versi lama sedang dihentikan | USB atau Bluetooth | Hanya Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Kode QR (terisolasi dari jaringan) | Firmware 3.0.2 atau lebih baru |
| Hito | Dompet Android milik Hito sendiri | Kode QR dan Bluetooth | Dalam pengembangan |

## Mengapa pekerjaan dibagi

Transaksi terlindungi lebih berat daripada transaksi transparan. Transaksi ini melibatkan note, nullifier, zero-knowledge proof, dan tanda tangan. Dompet perangkat keras memiliki memori dan daya komputasi yang terbatas, sehingga sebaiknya tidak melakukan semuanya. Penandatanganan dingin membagi pekerjaan berdasarkan hal-hal yang perlu dipercaya:

| Langkah | Fungsinya | Tempat dijalankan |
|---|---|---|
| Konstruksi | Memilih note yang akan dibelanjakan, menetapkan input, output, dan biaya, serta memperoleh nullifier | Dompet pendamping |
| Pembuktian | Menghasilkan zero-knowledge proof (Halo 2 untuk Orchard dan Ironwood, Groth16 untuk Sapling) | Dompet pendamping |
| Penandatanganan | Menghasilkan tanda tangan yang mengesahkan pengeluaran | Dompet perangkat keras |

Pembuktian dan penandatanganan adalah dua hal yang berbeda. Proof menunjukkan bahwa transaksi mematuhi aturan protokol. Tanda tangan menunjukkan bahwa pemilik menyetujui transfer tertentu ini. Pembuktian membutuhkan banyak sumber daya dan tidak memerlukan wewenang rahasia. Penandatanganan hanya membutuhkan sedikit sumber daya, tetapi memerlukan spending key. Karena itulah penandatanganan dilakukan di perangkat.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Keys: hal yang boleh dan tidak boleh dimiliki dompet pendamping

Setiap pool terlindungi memperoleh keys-nya sebagai pohon yang berasal dari satu akar. Wewenang untuk membelanjakan dan kemampuan untuk melihat adalah dua cabang yang terpisah, dan derivasi hanya berjalan satu arah: viewing key tidak dapat diubah kembali menjadi spending key.

- **Spending key.** Mengesahkan pengeluaran. Dalam penandatanganan dingin, spending key tetap berada di dalam dompet perangkat keras dan tidak pernah diekspor.
- **Full viewing key (FVK), dibagikan sebagai Unified Full Viewing Key (UFVK).** Diperoleh dari spending key. Key ini memungkinkan perangkat lunak mendeteksi dan mendekripsi aktivitas terlindungi dompet, termasuk pembayaran keluar, serta menghitung saldo. Key ini tidak dapat mengesahkan pengeluaran.
- **Alamat terdiversifikasi.** Banyak alamat yang tidak dapat ditautkan satu sama lain menggunakan viewing key yang sama, sehingga membuat lebih banyak alamat tidak menambah beban pemindaian.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Derivasi key di Sapling dan Orchard: spending key bercabang menjadi key yang mengesahkan pengeluaran dan full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash sudah memisahkan keduanya pada tingkat protokol, sehingga pembuat dompet perangkat keras dapat memanfaatkan struktur yang sudah ada alih-alih menciptakan struktur sendiri.

> **Catatan privasi.** Dompet pendamping yang memegang UFVK tidak dapat mencuri dana Anda, tetapi dapat melihat seluruh aktivitas terlindungi Anda. Dompet tersebut memiliki wewenang untuk melihat, bukan sekadar akses ke "informasi publik". Pasang perangkat lunak pendamping yang Anda percayai.

## Isolasi key

Isolasi key berarti keys yang dapat mengesahkan pengeluaran tidak pernah meninggalkan dompet perangkat keras. Jika komputer atau ponsel yang menjalankan dompet pendamping dibobol, penyerang mungkin dapat memantau aktivitas Anda atau mengubah transaksi yang belum ditandatangani sebelum ditandatangani, tetapi tidak dapat mengambil spending key dari perangkat. Karena itulah perangkat harus menampilkan apa yang akan ditandatanganinya dan memverifikasinya sendiri, alih-alih menandatangani apa pun yang dikirimkan oleh dompet pendamping.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolasi key: dompet pendamping menyiapkan transaksi, dan hanya dompet perangkat keras yang dapat menandatanganinya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: format serah-terima

PCZT adalah singkatan dari Transaksi Zcash yang Dibuat Sebagian. Format ini merupakan wadah standar yang membawa transaksi di antara pihak-pihak yang membuatnya, sehingga komputer yang canggih dapat menyusun dan membuktikan transaksi, sementara perangkat dengan sumber daya terbatas hanya perlu memeriksa dan menandatanganinya.

| # | Peran | Fungsinya |
|---|---|---|
| 1 | Pembuat | Memulai PCZT dengan data global seperti versi transaksi, ID cabang konsensus, dan flag pool |
| 2 | Penyusun | Menambahkan input dan output yang dimaksudkan ke pool transparan, Sapling, Orchard, atau Ironwood |
| 3 | Finalisator IO | Menyatakan bahwa input dan output sudah lengkap, menghitung data tanda tangan pengikat, dan menandatangani pengeluaran dummy jika diperlukan |
| 4 | Pemutakhir | Melampirkan konteks untuk peran berikutnya, seperti viewing key, anchor, dan witness Merkle |
| 5 | Pembukti dan Penanda Tangan | Menghasilkan proof dan tanda tangan. Dalam versi PCZT saat ini, kedua peran ini terpisah dan dapat dijalankan berurutan atau secara paralel |
| 6 | Penggabung | Menggabungkan PCZT ketika perangkat yang berbeda mengerjakan transaksi yang sama |
| 7 | Finalisator Pengeluaran dan Ekstraktor | Memeriksa bahwa semua yang diperlukan tersedia, menghapus data perantara, dan menghasilkan transaksi final yang siap disiarkan |

Penanda tangan tidak dapat menerima sembarang data lalu menandatanganinya. Penanda tangan memerlukan data yang cukup untuk memastikan bahwa yang ditandatangani sesuai dengan persetujuan Anda, seperti jumlah dan alamat penerima, sambil tetap mematuhi batasan ketat pada memori dan ukuran firmware. Mendelegasikan pembuktian juga berarti prover dapat melihat nilai note, penerima, dan commitment, meskipun prover tidak pernah memperoleh wewenang untuk membelanjakan dana.

Dua proposal menangani kendala yang sama dari sisi yang berbeda: hibah riset untuk pipeline pembuktian constant-time bagi dompet perangkat keras open-source ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) dan proposal [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), penanda tangan open-source yang terisolasi dari jaringan dan mengirimkan PCZT melintasi celah udara. Keduanya masih berupa proposal, bukan produk yang telah dirilis.

Proposal pada Juni 2026 untuk rangkaian uji interoperabilitas PCZT bersama tidak didanai oleh Zcash Community Grants, sehingga saat ini belum ada rangkaian uji bersama di antara berbagai implementasi ([utas forum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Perangkat Ledger memiliki Secure Element yang mengisolasi materi key dari host. Perangkat Ledger memerlukan aplikasi untuk setiap mata uang, dan Zcash pernah memiliki dua aplikasi.

**Aplikasi lama: Zondax "Zcash Shielded".** Dibuat oleh Zondax, developer pihak ketiga, dan digunakan bersama dompet pendamping seperti Zkool. Ledger mengumumkan bahwa aplikasi ini tidak akan lagi ditawarkan mulai 5 November 2026, serta meminta pengguna memindahkan dana sebelum tanggal tersebut. Periksa halaman dukungan Ledger untuk mengetahui status terkininya.

**Dukungan bawaan: Ledger Wallet Desktop.** Sejak September 2026, Ledger Wallet Desktop mendukung Zcash terlindungi secara langsung, dengan setiap transfer disetujui di perangkat Ledger. Dukungan ini mencakup hanya ZEC yang disimpan di Ironwood. Aplikasi ini tidak menampilkan atau mengelola dana Orchard atau Sapling. Menurut halaman aslinya, aplikasi ini memerlukan Ledger Wallet Desktop 4.21 atau lebih baru dan aplikasi perangkat Zcash 3.9.4 atau lebih baru, serta mendukung transfer privat-ke-privat, shielding, unshielding, dan memo. ZEC terlindungi belum tersedia di aplikasi seluler Ledger.

**Data yang keluar dari perangkat.** Aplikasi Ledger Zcash dapat mengekspor viewing key, baik UFVK maupun FVK Orchard. Aplikasi ini tidak memiliki fungsi untuk mengembalikan spending key. Komputer menyimpan UFVK untuk menyinkronkan dan melacak saldo. Perangkat menghasilkan tanda tangan pengesahan pengeluaran, dan host hanya menerima tanda tangan tersebut. Host menangani pembuktian, tanda tangan pengikat, dan penyusunan akhir.

**Kompatibilitas akun.** Aplikasi lama menggunakan skema derivasi yang berbeda untuk akun terlindungi, sehingga akun Sapling-nya tidak dapat dibuat ulang begitu saja oleh aplikasi baru. Karena itulah penghentian aplikasi lama berdampak bagi siapa pun yang pernah menggunakannya.

**Zkool.** Zkool adalah penerus Ywallet, yang sudah tidak lagi menerima pembaruan, dan mengandalkan aplikasi Zondax untuk berkomunikasi dengan perangkat Ledger. Sumber yang dapat saya buka tidak menjelaskan bagaimana Zkool akan terhubung ke perangkat Ledger setelah aplikasi lama dihentikan.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone, dan Hito: informasi yang diterima dompet pendamping dan yang tetap berada di perangkat" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone adalah dompet perangkat keras yang terisolasi dari jaringan: dompet ini bertukar data dengan dompet pendamping hanya melalui kode QR, bukan melalui kabel atau koneksi nirkabel saat penandatanganan.

Saat Anda menghubungkan Keystone ke dompet pendamping seperti Zodl (sebelumnya Zashi), UFVK ditransfer dari Keystone ke aplikasi. Aplikasi menggunakan UFVK untuk menemukan transaksi terlindungi yang masuk, menghitung saldo, dan membaca aktivitas terlindungi. Seed dan spending key tetap berada di Keystone, dan tidak ada informasi yang keluar dari perangkat yang cukup untuk memindahkan dana. Karena itulah pasangan ini dianggap sebagai penyimpanan dingin terlindungi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone mengirim viewing key ke aplikasi pendamping sebagai kode QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Untuk membelanjakan dana, dompet pendamping membuat transaksi dan menampilkan kode QR yang belum ditandatangani. Keystone memindainya, menguraikannya, menampilkan detailnya di layar untuk Anda verifikasi, menandatanganinya, lalu mengirimkan hasil yang sudah ditandatangani sebagai kode QR agar dapat disiarkan oleh aplikasi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Alur pengeluaran Keystone: kode QR yang belum ditandatangani dikirim ke perangkat, lalu kode QR bertanda tangan dikirim kembali ke aplikasi" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Untuk Ironwood, panduan migrasi Keystone mensyaratkan firmware 3.0.2 atau lebih baru di Keystone 3 Pro, yaitu firmware Cypherpunk. Setelah beralih ke firmware ini, Anda tidak dapat kembali ke firmware Multi-Coin atau Bitcoin-Only. Firmware 3.0.2 menambahkan penandatanganan PCZT batch untuk Zcash. Panduan tersebut mencantumkan Zodl 3.9.0 atau lebih baru, Vizor 0.0.39 atau lebih baru, dan Noir sebagai dompet pendamping, serta menyatakan bahwa dana Orchard tidak kedaluwarsa dan tidak ada tenggat migrasi. Lihat panduan migrasi [Ironwood dari Keystone](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito menggunakan model serupa, tetapi dilengkapi dompet Android sendiri. Saat menyiapkan akun perangkat keras, aplikasi menerima UFVK, Unified Address, fingerprint seed ZIP-32, dan jaringan. Fingerprint seed hanya mengidentifikasi akun dan tidak memberikan kemampuan untuk membelanjakan dana. Aplikasi tidak pernah menerima seed atau spending key.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Penyiapan awal Hito: aplikasi Android menerima viewing key, alamat, fingerprint seed, dan jaringan" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Menurut tonggak pengembangan yang dipublikasikan Hito, alur untuk membuat PCZT yang belum ditandatangani, mengekspornya, menandatanganinya secara offline, dan mengimpor kembali PCZT yang sudah ditandatangani telah berfungsi, dengan transportasi Bluetooth dan ekspor QR BBQr untuk PCZT yang sudah ditandatangani. Saat halaman ini terakhir ditinjau, firmware stabil dan rilis yang lebih luas masih dalam proses.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Alur penandatanganan Hito: aplikasi membuat PCZT, Hito menandatanganinya secara offline, lalu aplikasi mengimpor PCZT yang sudah ditandatangani" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Perubahan Ironwood bagi penanda tangan

Ironwood (NU6.3) diaktifkan pada 28 Juli 2026 di blok 3,428,143. Ini adalah pool terlindungi baru yang dibangun dari protokol Orchard, dengan commitment tree, kumpulan nullifier, dan pool nilai tersendiri. Orchard menjadi khusus untuk pengeluaran, sehingga dana terlindungi yang baru masuk ke Ironwood. Lihat [Ironwood](/zcash-tech/ironwood) untuk mengetahui alasannya.

Bagi dompet perangkat keras, artinya:

- **Viewing key tetap berfungsi.** [ZIP 326](https://zips.z.cash/zip-0326) membatasi cakupan receiver dan incoming viewing key-nya pada protokol Orchard, bukan pada satu pool, sehingga key yang sama dapat mendekripsi note Orchard dan Ironwood. Dompet dan perangkat tetap perlu diperbarui untuk menangani pool baru.
- **Versi PCZT baru.** Menurut halaman aslinya, Ironwood menambahkan PCZT v2 dengan bundel Ironwood terpisah, transaksi versi 6, dan sighash baru. Dalam sighash tersebut, anchor Orchard dan Ironwood dikecualikan, sehingga perangkat harus menghitung ulang sighash sendiri, alih-alih memercayai informasi dompet pendamping tentang apa yang disetujuinya. Model isolasi tidak berubah: perangkat tetap hanya mengembalikan tanda tangan pengesahan pengeluaran.
- **Migrasi berarti banyak tanda tangan.** Jumlah yang berpindah di antara pool bersifat publik, sehingga dompet dapat membagi migrasi menjadi beberapa transaksi dalam rentang waktu tertentu. Karena itulah penandatanganan PCZT batch penting bagi dompet perangkat keras. Panduan Keystone menjelaskan opsi "Migrate with Privacy" milik Zodl, yang membagi saldo menjadi jumlah standar dan menjadwalkan siaran secara bertahap, serta mencatat bahwa migrasi seluruh saldo dalam satu transaksi akan mengungkapkan jumlah keseluruhannya.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Perkembangan dukungan dompet perangkat keras dari Sapling ke Orchard hingga Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Pertanyaan umum

<FaqItem q="Bisakah dompet pendamping membelanjakan dana saya?">

Tidak. Dompet ini memegang viewing key, yang dapat melihat aktivitas tetapi tidak dapat membuat tanda tangan pengesahan pengeluaran. Hanya dompet perangkat keras yang dapat melakukannya.

</FaqItem>

<FaqItem q="Bisakah dompet pendamping melihat saldo dan transaksi saya?">

Ya. UFVK menampilkan seluruh aktivitas terlindungi di pool yang dicakupnya, termasuk pembayaran keluar. Penandatanganan dingin melindungi dana Anda, tetapi tidak melindungi privasi Anda dari aplikasi pendamping.

</FaqItem>

<FaqItem q="Bagaimana jika komputer saya terkena malware?">

Penyerang dapat memantau aktivitas Anda atau mengubah transaksi yang belum ditandatangani. Perlindungannya adalah layar perangkat: periksa jumlah dan penerima di sana, karena perangkat memverifikasi dan menandatangani transaksi secara mandiri.

</FaqItem>

<FaqItem q="Mengapa dompet perangkat keras tidak dapat melakukan semuanya?">

Proof terlindungi membutuhkan lebih banyak memori dan daya komputasi daripada yang dimiliki perangkat penandatangan. Pembuktian tidak memerlukan wewenang rahasia, sehingga dilakukan oleh dompet pendamping, sedangkan perangkat hanya menandatangani.

</FaqItem>

<FaqItem q="Apakah saya perlu melakukan sesuatu terkait perubahan aplikasi Ledger?">

Jika Anda menggunakan aplikasi Zondax "Zcash Shielded" versi lama, Ledger menyatakan bahwa aplikasi itu tidak akan lagi ditawarkan mulai 5 November 2026 dan menyarankan pengguna memindahkan dana sebelum tanggal tersebut. Ledger Wallet Desktop hanya mendukung Ironwood ZEC, jadi periksa halaman dukungan Ledger sebelum memindahkan dana Sapling atau Orchard.

</FaqItem>

## Sumber

- [Keystone: panduan migrasi Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: cara menggunakan saldo ZEC privat Anda di Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Langkah ke depan untuk Ledger dan Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: dompet dan pustaka yang diperbarui (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito permohonan hibah untuk dompet perangkat keras (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Halaman terkait

- [Viewing Keys](/zcash-tech/viewing-keys) - hal yang dapat dan tidak dapat dilakukan viewing key
- [Ironwood](/zcash-tech/ironwood) - pool yang adopsinya mengubah dukungan dompet perangkat keras
- [Halo](/zcash-tech/halo) - sistem proof di balik Orchard dan Ironwood
- [Zcash Sinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing) - cara dompet pendamping menemukan note Anda
