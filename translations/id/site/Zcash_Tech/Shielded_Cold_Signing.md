# Penandatanganan Dingin Terlindungi

> **Ide utama:** dompet pendamping melihat informasi yang dibutuhkan untuk membuat dan memantau transaksi terlindungi. Hanya dompet perangkat keras yang memegang wewenang untuk menyetujui pengeluaran. Pemisahan itulah inti dari penandatanganan dingin terlindungi.

## Ringkasan

- Penandatanganan dingin menjaga spending key tetap berada di dompet perangkat keras dan memungkinkan dompet pendamping online menangani hal lainnya.
- Dompet pendamping memegang viewing key (UFVK). Dompet ini dapat melihat aktivitas terlindungi Anda dan menyiapkan transaksi, tetapi tidak dapat menandatangani pengeluaran.
- Transaksi berpindah di antara keduanya sebagai PCZT (Partially Created Zcash Transaction). Perangkat memeriksanya, menandatanganinya, lalu mengirimkannya kembali.
- Saat ini, penandatanganan dingin terlindungi berfungsi dengan Ledger, Keystone, dan Hito, dan ketiganya sedang beradaptasi dengan Ironwood.

## Status berdasarkan perangkat

| Perangkat | Pendamping | Koneksi ke pendamping | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; aplikasi Zondax versi lama sedang dihentikan | USB atau Bluetooth | Hanya Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Kode QR (terisolasi dari jaringan) | Firmware 3.0.2 atau lebih baru |
| Hito | Dompet Android milik Hito sendiri | Kode QR dan Bluetooth | Dalam pengembangan |

## Mengapa tugasnya dibagi

Transaksi terlindungi lebih rumit daripada transaksi transparan. Transaksi ini melibatkan note, nullifier, zero-knowledge proof, dan tanda tangan. Dompet perangkat keras memiliki memori dan daya komputasi terbatas, jadi sebaiknya perangkat itu tidak mengerjakan semuanya. Penandatanganan dingin membagi tugas berdasarkan hal yang perlu dipercaya:

| Langkah | Tugas | Tempat dijalankan |
|---|---|---|
| Penyusunan | Memilih note untuk dibelanjakan, menetapkan input, output, dan biaya, serta memperoleh nullifier | Dompet pendamping |
| Pembuktian | Menghasilkan zero-knowledge proof (Halo 2 untuk Orchard dan Ironwood, Groth16 untuk Sapling) | Dompet pendamping |
| Penandatanganan | Menghasilkan tanda tangan yang mengotorisasi pengeluaran | Dompet perangkat keras |

Pembuktian dan penandatanganan adalah dua hal yang berbeda. Proof menunjukkan bahwa transaksi mengikuti aturan protokol. Tanda tangan menunjukkan bahwa pemilik menyetujui transfer tertentu ini. Pembuktian membutuhkan banyak sumber daya dan tidak memerlukan wewenang rahasia. Penandatanganan tidak membutuhkan banyak sumber daya, tetapi memerlukan spending key. Karena itu, penandatanganan dilakukan di perangkat.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Key: yang boleh dan tidak boleh dimiliki dompet pendamping

Setiap pool terlindungi memperoleh key-nya dari satu root dalam bentuk pohon. Wewenang untuk membelanjakan dan kemampuan untuk melihat berada pada dua cabang terpisah, dan derivasi hanya berjalan satu arah: viewing key tidak dapat diubah kembali menjadi spending key.

- **Spending key.** Mengotorisasi pengeluaran. Dalam penandatanganan dingin, key ini tetap berada di dalam dompet perangkat keras dan tidak pernah diekspor.
- **Full viewing key (FVK), dibagikan sebagai Unified Full Viewing Key (UFVK).** Diturunkan dari spending key. Key ini memungkinkan perangkat lunak mendeteksi dan mendekripsi aktivitas terlindungi dompet, termasuk pembayaran keluar, serta menghitung saldo. Key ini tidak dapat mengotorisasi pengeluaran.
- **Alamat terdiversifikasi.** Banyak alamat yang tidak dapat ditautkan menggunakan satu viewing key, sehingga membuat lebih banyak alamat tidak menambah beban pemindaian.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Derivasi key di Sapling dan Orchard: spending key bercabang menjadi key yang mengotorisasi pengeluaran dan full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash sudah memisahkan keduanya pada tingkat protokol, sehingga produsen dompet perangkat keras dapat menggunakan struktur yang sudah ada alih-alih menciptakan struktur sendiri.

> **Catatan privasi.** Dompet pendamping yang memegang UFVK tidak dapat mencuri dana Anda, tetapi dapat melihat seluruh aktivitas terlindungi Anda. Dompet itu memiliki wewenang untuk melihat, bukan sekadar akses ke "informasi publik". Pasang perangkat lunak pendamping yang Anda percayai.

## Isolasi key

Isolasi key berarti key yang dapat mengotorisasi pengeluaran tidak pernah keluar dari dompet perangkat keras. Jika komputer atau ponsel yang menjalankan dompet pendamping disusupi, penyerang mungkin dapat memantau aktivitas Anda atau mengubah transaksi yang belum ditandatangani sebelum ditandatangani, tetapi tidak dapat mengambil spending key dari perangkat. Karena itu, perangkat harus menampilkan apa yang akan ditandatanganinya dan memverifikasi transaksi itu sendiri, alih-alih menandatangani apa pun yang dikirim dompet pendamping.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolasi key: dompet pendamping menyiapkan transaksi, dan hanya dompet perangkat keras yang dapat menandatanganinya" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: format serah terima

PCZT adalah singkatan dari Partially Created Zcash Transaction. Ini adalah wadah standar yang membawa transaksi di antara pihak-pihak yang menyusunnya, sehingga komputer berdaya tinggi dapat menyusun dan membuktikan transaksi, sementara perangkat dengan sumber daya terbatas hanya perlu memeriksa dan menandatanganinya.

| # | Peran | Tugas |
|---|---|---|
| 1 | Pembuat | Memulai PCZT dengan data global seperti versi transaksi, ID cabang konsensus, dan penanda pool |
| 2 | Penyusun | Menambahkan input dan output yang dimaksud di pool transparan, Sapling, Orchard, atau Ironwood |
| 3 | Penyelesai IO | Menyatakan bahwa input dan output sudah lengkap, menghitung data tanda tangan pengikat, dan menandatangani pengeluaran dummy jika diperlukan |
| 4 | Pemutakhir | Melampirkan konteks untuk peran berikutnya, seperti viewing key, anchor, dan witness Merkle |
| 5 | Pembukti dan Penanda Tangan | Menghasilkan proof dan tanda tangan. Dalam versi PCZT saat ini, kedua peran ini terpisah dan dapat dijalankan berurutan atau secara paralel |
| 6 | Penggabung | Menggabungkan PCZT ketika perangkat yang berbeda mengerjakan transaksi yang sama |
| 7 | Penyelesai Pengeluaran dan Pengekstrak | Memeriksa apakah semua yang diperlukan sudah tersedia, menghapus data perantara, dan menghasilkan transaksi akhir yang siap disiarkan |

Penanda tangan tidak dapat menerima data sembarang lalu menandatanganinya. Penanda tangan memerlukan data yang cukup untuk memastikan bahwa yang ditandatanganinya sesuai dengan hal yang ingin Anda setujui, seperti jumlah dan alamat penerima, dengan tetap mematuhi batas ketat pada memori dan ukuran firmware. Pendelegasian pembuktian juga berarti pembukti dapat melihat nilai note, penerima, dan commitment, meskipun pembukti tidak pernah memperoleh wewenang untuk membelanjakan dana.

Dua proposal berupaya mengatasi kendala yang sama dari sisi berbeda: hibah penelitian untuk pipeline pembuktian constant-time pada dompet perangkat keras open source ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) dan proposal [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), signer open source yang terisolasi dari jaringan dan mengirimkan PCZT melalui celah udara. Keduanya masih berupa proposal, belum menjadi produk yang dirilis.

Proposal pada Juni 2026 untuk rangkaian uji interoperabilitas PCZT bersama tidak didanai oleh Zcash Community Grants, sehingga saat ini belum ada rangkaian uji bersama untuk berbagai implementasi ([forum thread](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Perangkat Ledger memiliki Secure Element yang menjaga materi key tetap terisolasi dari host. Perangkat Ledger memerlukan aplikasi untuk setiap mata uang, dan Zcash telah memiliki dua aplikasi.

**Aplikasi lama: Zondax "Zcash Shielded".** Dibuat oleh Zondax, developer pihak ketiga, dan digunakan bersama dompet pendamping seperti Zkool. Ledger mengumumkan bahwa aplikasinya tidak akan lagi ditawarkan mulai 5 November 2026, dan meminta pengguna memindahkan dana sebelum tanggal tersebut. Periksa halaman dukungan Ledger untuk mengetahui status terbaru.

**Dukungan bawaan: Ledger Wallet Desktop.** Sejak September 2026, Ledger Wallet Desktop mendukung Zcash terlindungi secara langsung, dengan setiap transfer disetujui di perangkat Ledger. Fitur ini hanya mendukung ZEC yang disimpan di Ironwood. Fitur ini tidak menampilkan atau mengelola dana Orchard atau Sapling. Menurut halaman aslinya, fitur ini memerlukan Ledger Wallet Desktop 4.21 atau lebih baru dan aplikasi perangkat Zcash 3.9.4 atau lebih baru, serta mendukung transfer privat ke privat, shielding, unshielding, dan memo. ZEC terlindungi belum tersedia di aplikasi seluler Ledger.

**Data yang keluar dari perangkat.** Aplikasi Ledger Zcash dapat mengekspor viewing key, baik UFVK maupun FVK Orchard. Aplikasi ini tidak memiliki fungsi untuk mengembalikan spending key. Komputer menyimpan UFVK untuk menyinkronkan dan melacak saldo. Perangkat menghasilkan tanda tangan otorisasi pengeluaran, dan host hanya menerima tanda tangan tersebut. Host menangani pembuktian, tanda tangan pengikat, dan penyusunan akhir.

**Kompatibilitas akun.** Aplikasi lama menggunakan skema derivasi yang berbeda untuk akun terlindungi, sehingga akun Sapling dari aplikasi tersebut tidak dapat begitu saja dibuat ulang dengan aplikasi baru. Karena itu, penghentian aplikasi lama berdampak pada siapa pun yang pernah menggunakannya.

**Zkool.** Zkool adalah penerus Ywallet, yang sudah tidak menerima pembaruan, dan bergantung pada aplikasi Zondax untuk berkomunikasi dengan perangkat Ledger. Sumber yang dapat saya buka tidak menjelaskan cara Zkool terhubung ke perangkat Ledger setelah aplikasi lama dihentikan.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone, dan Hito: data yang diterima dompet pendamping dan yang tetap berada di perangkat" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone adalah dompet perangkat keras yang terisolasi dari jaringan: perangkat ini bertukar data dengan dompet pendamping hanya melalui kode QR, tanpa kabel atau koneksi nirkabel selama penandatanganan.

Saat Anda menghubungkan Keystone ke dompet pendamping seperti Zodl (sebelumnya Zashi), UFVK dipindahkan dari Keystone ke aplikasi. Aplikasi menggunakan UFVK untuk menemukan transaksi terlindungi yang masuk, menghitung saldo, dan membaca aktivitas terlindungi. Seed dan spending key tetap berada di Keystone, dan tidak ada data yang keluar dari perangkat yang cukup untuk memindahkan dana. Karena itu, pasangan perangkat dan aplikasi ini tergolong penyimpanan dingin terlindungi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone mengirim viewing key ke aplikasi pendamping sebagai kode QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Untuk membelanjakan dana, dompet pendamping menyusun transaksi dan menampilkan kode QR yang belum ditandatangani. Keystone memindainya, menguraikannya, menampilkan detail transaksi di layarnya agar Anda dapat memverifikasinya, menandatanganinya, lalu mengirim hasil bertanda tangan kembali sebagai kode QR agar dapat disiarkan oleh aplikasi.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Alur pembelanjaan Keystone: kode QR yang belum ditandatangani dikirim ke perangkat, lalu kode QR bertanda tangan dikirim kembali ke aplikasi" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Untuk Ironwood, panduan migrasi Keystone mewajibkan firmware 3.0.2 atau lebih baru di Keystone 3 Pro, yaitu firmware Cypherpunk. Anda tidak dapat kembali ke firmware Multi-Coin atau Bitcoin-Only setelah beralih ke firmware ini. Firmware 3.0.2 menambahkan penandatanganan PCZT batch untuk Zcash. Panduan tersebut menyebut Zodl 3.9.0 atau lebih baru, Vizor 0.0.39 atau lebih baru, dan Noir sebagai aplikasi pendamping, serta menjelaskan bahwa dana Orchard tidak kedaluwarsa dan tidak ada tenggat migrasi. Lihat panduan migrasi [Ironwood Keystone](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito menggunakan model serupa, tetapi dilengkapi dengan dompet Android miliknya sendiri. Saat menyiapkan akun perangkat keras, aplikasi menerima UFVK, Unified Address, sidik jari seed ZIP-32, dan jaringan. Sidik jari seed hanya mengidentifikasi akun dan tidak memberikan kemampuan untuk membelanjakan dana. Aplikasi tidak pernah menerima seed atau spending key.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Penyiapan Hito: aplikasi Android menerima viewing key, alamat, sidik jari seed, dan jaringan" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Menurut tonggak pengembangan yang dipublikasikan Hito, alur kerja untuk membuat PCZT yang belum ditandatangani, mengekspornya, menandatanganinya secara offline, lalu mengimpor kembali PCZT yang sudah ditandatangani telah berfungsi, dengan transportasi Bluetooth dan ekspor QR BBQr untuk PCZT yang sudah ditandatangani. Firmware stabil dan rilis yang lebih luas masih dalam proses saat halaman ini terakhir ditinjau.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Alur penandatanganan Hito: aplikasi membuat PCZT, Hito menandatanganinya secara offline, lalu aplikasi mengimpor PCZT yang sudah ditandatangani" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Perubahan Ironwood bagi penanda tangan

Ironwood (NU6.3) aktif pada 28 Juli 2026 di blok 3.428.143. Ini adalah pool terlindungi baru yang dibangun berdasarkan protokol Orchard, dengan commitment tree, kumpulan nullifier, dan pool nilai tersendiri. Orchard menjadi khusus untuk pengeluaran, sehingga dana terlindungi baru masuk ke Ironwood. Lihat [Ironwood](/zcash-tech/ironwood) untuk mengetahui alasannya.

Bagi dompet perangkat keras, artinya:

- **Viewing key tetap berfungsi.** [ZIP 326](https://zips.z.cash/zip-0326) mengaitkan receiver dan incoming viewing key-nya dengan protokol Orchard, bukan dengan satu pool saja, sehingga key yang sama dapat mendekripsi note Orchard dan Ironwood. Dompet dan perangkat tetap harus diperbarui agar dapat menangani pool baru.
- **Versi PCZT baru.** Menurut halaman aslinya, Ironwood menambahkan PCZT v2 dengan bundel Ironwood terpisah, transaksi versi 6, dan sighash baru. Pada sighash tersebut, anchor Orchard dan Ironwood dikecualikan, sehingga perangkat harus menghitung ulang sighash sendiri alih-alih memercayai pernyataan dompet pendamping tentang hal yang disetujuinya. Model isolasi tetap sama: perangkat hanya mengembalikan tanda tangan otorisasi pengeluaran.
- **Migrasi membutuhkan banyak tanda tangan.** Jumlah yang berpindah di antara pool bersifat publik, sehingga dompet dapat membagi migrasi menjadi beberapa transaksi dari waktu ke waktu. Karena itu, penandatanganan PCZT batch penting bagi dompet perangkat keras. Panduan Keystone menjelaskan opsi "Migrate with Privacy" dari Zodl, yang membagi saldo menjadi jumlah standar dan menjadwalkan siaran secara bertahap, serta mencatat bahwa migrasi seluruh saldo dalam satu transaksi akan mengungkap jumlah keseluruhan.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Perkembangan dukungan dompet perangkat keras dari Sapling ke Orchard hingga Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Pertanyaan umum

<FaqItem q="Can the companion wallet spend my funds?">

Tidak. Dompet pendamping memegang viewing key yang dapat melihat aktivitas, tetapi tidak dapat membuat tanda tangan otorisasi pengeluaran. Hanya dompet perangkat keras yang dapat melakukannya.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Ya. UFVK menampilkan seluruh aktivitas terlindungi di pool yang dicakupnya, termasuk pembayaran keluar. Penandatanganan dingin melindungi dana Anda, bukan privasi Anda dari aplikasi pendamping.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Penyerang dapat memantau aktivitas Anda atau mengubah transaksi yang belum ditandatangani. Perlindungannya ada pada layar perangkat: periksa jumlah dan penerima di sana karena perangkat memverifikasi dan menandatangani transaksi secara mandiri.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Proof terlindungi membutuhkan lebih banyak memori dan daya komputasi daripada yang dimiliki perangkat penandatanganan. Pembuktian tidak memerlukan wewenang rahasia, jadi dompet pendamping yang mengerjakannya dan perangkat hanya menandatangani.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Jika Anda menggunakan aplikasi Zondax "Zcash Shielded" versi lama, Ledger menyatakan bahwa aplikasi tersebut tidak akan lagi ditawarkan mulai 5 November 2026 dan menyarankan pengguna memindahkan dana sebelum tanggal tersebut. Ledger Wallet Desktop hanya mendukung Ironwood ZEC, jadi periksa halaman dukungan Ledger sebelum memindahkan dana Sapling atau Orchard.

</FaqItem>

## Sumber

- [Keystone: panduan migrasi Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: cara menggunakan saldo privat ZEC Anda di Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Langkah ke depan untuk Ledger dan Zcash (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: dompet dan pustaka yang diperbarui (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito permohonan hibah dompet perangkat keras (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Halaman terkait

- [Viewing Keys](/zcash-tech/viewing-keys) - kemampuan dan batasan viewing key
- [Ironwood](/zcash-tech/ironwood) - pool yang adopsinya mengubah dukungan dompet perangkat keras
- [Halo](/zcash-tech/halo) - sistem proof di balik Orchard dan Ironwood
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) - cara dompet pendamping menemukan note Anda
