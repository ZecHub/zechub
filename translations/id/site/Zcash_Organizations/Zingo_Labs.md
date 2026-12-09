# Zingo Labs

**Zingo Labs** adalah tim open-source yang membangun perangkat lunak Zcash untuk dompet dan infrastruktur. Tim ini membuat dompet **Zingo** untuk perangkat seluler dan desktop, pustaka dompet **Zingolib**, serta **Zaino**, pengindeks yang menyediakan data bagi dompet dan penjelajah blockchain dari node Zebra.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## Sekilas

| | |
|---|---|
| **Produk** | Dompet Zingo (seluler dan desktop), Zingolib, Zaino, zingo-cli |
| **Proyek lain** | Pengembangan stack Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Pendanaan** | Zcash Community Grants dan pendanaan ekosistem lainnya |
| **Bekerja sama dengan** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Dompet Zingo

Zingo adalah dompet Zcash untuk Android, iOS, dan desktop. Dompet ini dibuat di atas Zingolib dan dilengkapi buku alamat, memo terlindungi, serta beberapa pilihan bahasa. Unduhan tersedia di [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Zingo merilis dukungan Ironwood saat peningkatan jaringan diaktifkan pada 28 Juli 2026. Dana yang Anda kirim masuk ke Ironwood, sedangkan uang kembalian tetap berada di Orchard. Rilis iOS tertunda dalam proses peninjauan Apple. Zingo menyatakan bahwa rilis tersebut belum menyertakan privasi mixnet Nym.
- **Zingo 3.0 (31 Oktober).** Aplikasi seluler ini menambahkan dukungan untuk NU7 dan tab Swap dengan kuotasi, deposit, pelacakan langsung, dan riwayat yang terhubung ke SwapKit Explorer. Tampilan utama juga didesain ulang.

Untuk mengetahui perbandingannya dengan dompet lain, lihat [daftar dompet](/wallets). Selalu unduh aplikasi dari situs resmi atau halaman toko aplikasi, dan baca catatan rilis sebelum memperbarui aplikasi.

## Zingolib dan zingo-cli

**Zingolib** adalah pustaka Rust yang mendukung Zingo. Pustaka ini menyediakan fungsi dompet untuk aplikasi lain, sedangkan **zingo-cli** adalah dompet light client baris perintah yang berkomunikasi dengan pengindeks seperti Zaino. Lihat [Zingolib dan Zaino tutorial](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** adalah pengindeks Rust untuk blockchain Zcash. Pengindeks ini membaca data chain dari validator [Zebra](/zcash-tech/zebra-full-node) dan menyediakannya untuk dompet, penjelajah, dan klien lain, termasuk chain yang telah difinalisasi dan mempool. Pengindeks ini merupakan bagian dari [stack Z3](/zcash-tech/z3-stack) dan menjadi jalur pengganti untuk lightwalletd, karena masa dukungan zcashd berakhir pada 18 Juli 2026. Lihat [Zaino](/zcash-tech/zaino).

Pendanaan untuk Zaino berasal dari Zcash Community Grants. Hibah pemeliharaan selama satu tahun yang diusulkan pada Mei 2026 ditangguhkan pada Juni 2026 hingga Zaino siap digunakan di lingkungan produksi. Periksa catatan rilis proyek untuk mengetahui status terkini.

## Proyek lain

| Proyek | Keterangan |
|---|---|
| Z3 | Upaya untuk menggantikan zcashd dengan Zebra, Zaino, dan Zallet. Tim Zingo menyatakan bahwa sebagian besar waktu pengembangan Rust mereka digunakan untuk proyek ini |
| ZeWIF | Format interoperabilitas dompet yang dikembangkan bersama Blockchain Commons |
| ZExCavator | Proyek pemulihan berkas dompet lama yang dimulai oleh James Katz bersama komunitas Zcash Brasil. Proyek ini masih dalam pengembangan. Untuk pemulihan, lihat [Memulihkan dana](/using-zcash/recovering-funds) |
| Chasqui | Proyek yang mengumpulkan dan menyempurnakan statistik Zcash |
| zcash-local-net | Alat untuk memulai dan mengelola node Zcash, pengindeks, dan light client untuk pengujian integrasi |

## Hackfest di Roma

Penghargaan Zcash Community Grants yang disetujui pada Februari 2026 mendanai hackfest Zingo Labs selama dua minggu di Roma pada Mei. Menurut tulisan tindak lanjutnya, peserta mengintegrasikan mixnet Nym ke dalam Zingolib, sehingga dompet berbasis Zingolib dapat mengirim transaksi ke jaringan melalui Nym, dan menghadiri Zcash Dev Summit, ZKProof, serta Eurocrypt.

## Halaman terkait

- [Zaino](/zcash-tech/zaino): detail tentang pengindeks
- [stack Z3](/zcash-tech/z3-stack): Zebra, Zaino, dan Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): memelihara Zebra dan bekerja sama dengan Zingo Labs dalam Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): mendanai proyek Zingo Labs
- [Memulihkan dana](/using-zcash/recovering-funds): alat untuk dompet lama

## Sumber

- [Ironwood di Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), Forum Komunitas Zcash, 28 Juli 2026
- Rilis [Zingo 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash oleh siapa saja, untuk semua orang](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Forum Komunitas Zcash
- [Zingo Labs Hackfest, Proposal Hibah](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602), dan [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Forum Komunitas Zcash
