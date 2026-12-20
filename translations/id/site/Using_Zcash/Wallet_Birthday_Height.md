<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Tinggi Blok Awal Dompet

> Blok tempat dompet mulai memindai saat membangun ulang saldo. Catat bersama frasa pemulihanmu.

Yang akan kamu pelajari: apa itu tinggi blok awal, mengapa dompet terlindungi membutuhkannya, apa yang terjadi jika nilainya terlalu jauh ke depan atau ke belakang, serta cara menemukan, memperkirakan, atau memperbaikinya di ZODL, Zkool, zingo-cli, dan Zallet.

Tinggi blok awal dompet adalah nomor blok: titik pada chain tempat dompet mulai mencari transaksinya sendiri. [ZIP 326](https://zips.z.cash/zip-0326) mendefinisikannya sebagai batas bawah yang diketahui dompet, yaitu blok pertama tempat akun mungkin menerima dana. Saat membuat dompet, aplikasi mencatat tinggi blok awal untukmu. Saat memulihkannya dari frasa pemulihan atau viewing key, biasanya kamu harus memasukkannya lagi karena frasa tersebut tidak menyimpannya.

Mengapa ini penting. Jika tinggi blok awal terlalu jauh ke depan, saldo dompet yang dipulihkan akan tampak terlalu kecil atau nol, meskipun dananya aman di chain. Jika terlalu jauh ke belakang, pemulihan yang seharusnya hanya memakan waktu beberapa menit bisa berlangsung berjam-jam. Mencatat angka ini saat mencadangkan frasa hanya perlu beberapa detik dan mencegah kedua masalah tersebut.

## Singkatnya

- Tinggi blok awal adalah blok tempat dompet mulai memindai. Nilainya harus sama dengan atau lebih rendah daripada blok transaksi pertama dompet.
- Terlalu jauh ke depan: pembayaran yang diterima sebelumnya tidak ditemukan dan saldo tampak keliru. Dana tetap ada; pulihkan atau pindai ulang dengan tinggi blok yang lebih awal.
- Terlalu jauh ke belakang: tidak ada yang terlewat, tetapi sinkronisasi pertama membutuhkan waktu lebih lama.
- Frasa pemulihanmu tidak menyertakannya. ZODL menampilkannya di layar frasa pemulihan, Zkool menyebutnya "Birth Height", zingo-cli membutuhkan `--birthday`, dan Zallet memerlukan `birthday_height` untuk memulihkan akun.
- Jika kamu tidak mengetahuinya, pilih tinggi blok yang kamu yakin lebih awal: perkiraan berdasarkan bulan dari ZODL, alat [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) di wiki, atau tinggi blok peningkatan jaringan yang terjadi sebelum kamu mulai menggunakan dompet.

## Analogi visual

Bayangkan kamu meminta petugas ruang surat mencari setiap surat yang pernah dikirim kepadamu. Pada amplop tidak tertulis nama penerima, jadi petugas harus mencoba kuncimu pada setiap amplop dalam catatan. Jika kamu berkata, "mulai dari hari aku pindah," pencariannya cepat dan lengkap. Jika kamu berkata, "mulai dari bulan lalu," surat-surat yang lebih lama tidak akan diperiksa. Jika kamu berkata, "mulai dari hari gedung ini dibuka," tidak ada yang terlewat, tetapi pencariannya jauh lebih lama.

## Mengapa dompet terlindungi membutuhkan titik awal

Pembayaran terlindungi dienkripsi untuk penerima, dan tidak ada informasi di chain yang menunjukkan output mana milik siapa. Dompet menemukan dananya sendiri dengan dekripsi percobaan: dompet mencoba mendekripsi setiap output terlindungi menggunakan viewing key miliknya, lalu menyimpan output yang berhasil didekripsi ([ZIP 307](https://zips.z.cash/zip-0307)). Light wallet juga harus mengunduh data tersebut dari server light wallet untuk setiap blok yang dipindai, sehingga pemindaian membutuhkan bandwidth dan waktu.

Tinggi blok awal memberi tahu dompet dari mana ia bisa mulai dengan aman. Dokumentasi Zkool menjelaskan bahwa dompet melewati blok sebelum tinggi blok awal karena jutaan transaksi mungkin perlu diperiksa di sana. Dompet juga menyimpan status pohon komitmen note pada blok tepat sebelum tinggi blok awal, sehingga bisa membangun jalur Merkle yang diperlukan untuk membelanjakan note yang ditemukan kemudian. Di library dompet Zcash, status pohon tersebut menjadi bagian dari catatan tinggi blok awal ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Frasa pemulihan tidak dapat menyimpan tinggi blok awal. Frasa [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) hanya mengodekan entropi acak dan checksum, jadi tinggi blok awal harus dicatat secara terpisah. ZODL menjelaskan bahwa cadangannya berupa 24 kata beserta tinggi blok opsional, yaitu tinggi blok awal dompet ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).

## Terlalu jauh ke depan atau ke belakang

| Tinggi blok awal yang dimasukkan | Yang terjadi | Yang perlu dilakukan |
|---|---|---|
| Sama dengan atau sedikit sebelum transaksi pertama | Semua transaksi ditemukan dan sinkronisasi berlangsung sesingkat mungkin | Tidak perlu melakukan apa pun |
| Jauh sebelum transaksi pertama | Semua transaksi ditemukan, tetapi sinkronisasi pertama berlangsung lebih lama dan menggunakan lebih banyak data | Tidak perlu melakukan apa pun, atau tunggu sampai selesai |
| Setelah transaksi pertama | Dana yang diterima sebelum tinggi blok awal tidak ditemukan, sehingga saldo dan riwayat transaksi keliru | Pulihkan atau pindai ulang dengan tinggi blok yang lebih awal (lihat di bawah) |

ZIP 326 mencatat bahwa selama ini dompet dianggap aman menggunakan tinggi blok awal yang jauh lebih awal sebagai langkah konservatif. Panduan Zkool menyampaikan hal yang sama dari sisi pengguna: nilainya tidak harus tepat, tetapi harus lebih rendah daripada tinggi blok awal yang sebenarnya.

Dana yang tersembunyi karena tinggi blok awal terlalu jauh ke depan tidak hilang. Dana tersebut masih ada di chain dan tetap dikendalikan oleh kuncimu; dompet hanya belum memindai blok-blok itu.

Dompet juga menggunakan tinggi blok awal untuk menentukan pool mana yang dipindai. ZIP 326, yang masih berupa draf, mengarahkan dompet agar tidak memindai pool Orchard sama sekali untuk akun yang tinggi blok awalnya setelah peningkatan Ironwood (NU6.3, blok 3,428,143), karena akun yang dibuat setelah peningkatan itu tidak dapat menerima dana di pool Orchard.

## Menemukan tinggi blok awal

- **ZODL.** Tinggi blok awal ditampilkan di layar pencadangan frasa pemulihan ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Kamu bisa membuka layar tersebut kapan saja dari menu "...": More > Advanced Settings > Zodl Recovery Phrase ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Setiap akun memiliki tinggi blok awal yang bisa kamu lihat dan ubah di halaman edit akun ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** Perintah `birthday` menampilkan tinggi blok awal, sedangkan `recovery_info` menampilkan frasa pemulihan beserta tinggi blok awal dan jumlah akun ([zingo-cli commands](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Panduan pencadangan meminta kamu mencatat sidik jari seed, indeks akun 32 ZIP, nama akun, dan tinggi blok awal untuk setiap akun ([Zallet book](https://zcash.github.io/zallet/guide/backup.html)).
- **Dompet lainnya.** Cari "birthday", "birth height", atau tinggi blok di layar pencadangan atau pengaturan. Jika dompetmu tidak menampilkan informasi tersebut, catat tanggal pembuatannya.
- **Alat wiki.** Alat [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) memperkirakan tinggi blok berdasarkan tanggal yang kamu masukkan.

## Jika kamu tidak mengetahuinya

1. Cari tanggal paling awal dompet mungkin menerima ZEC: penarikan pertamamu dari exchange, pembayaran lama, atau hari saat kamu memasang aplikasi.
2. Gunakan alat [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) di wiki: masukkan perkiraan tanggal dan alat tersebut akan memberikan tinggi blok.
3. Di ZODL, gunakan **Estimate block height** saat memulihkan dompet, lalu pilih tahun dan bulan saat kamu mulai menggunakannya ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Jika tidak, gunakan tinggi blok peningkatan jaringan yang terjadi sebelum tanggal tersebut. Semua blok yang lebih awal daripada transaksi pertamamu bisa digunakan, dan tinggi blok berikut mudah ditemukan:

| Peningkatan | Tinggi blok | Tanggal (UTC) |
|---|---|---|
| Sapling | 419,200 | 29 Oktober 2018 |
| Canopy | 1,046,400 | 18 November 2020 |
| NU5 | 1,687,104 | 31 Mei 2022 |
| NU6 | 2,726,400 | 23 November 2024 |
| NU6.1 | 3,146,400 | 24 November 2025 |
| Ironwood (NU6.3) | 3,428,143 | 28 Juli 2026 |
| NU7 | 3,543,405 | 6 November 2026 |

Tinggi blok tersebut berasal dari ZIP masing-masing peningkatan, dan halaman [Network Upgrades](../start-here/network-upgrades) mencantumkan semuanya. Untuk mendapatkan perkiraan yang lebih dekat, hitung mundur dari tinggi blok yang diketahui: jarak targetnya 75 detik per blok sejak Blossom pada Desember 2019, sekitar 1.152 blok per hari ([ZIP 208](https://zips.z.cash/zip-0208)), dan 25 detik sejak NU7, sekitar 3.456 blok per hari ([ZIP 218](https://zips.z.cash/zip-0218)). Waktu blok sebenarnya bervariasi, jadi bulatkan ke blok yang lebih awal dengan selisih yang cukup besar.

5. Jika kamu sama sekali tidak tahu, tinggi aktivasi Sapling, yaitu 419,200, cukup awal untuk mencakup dana terlindungi dari dompet mana pun yang dipulihkan dari frasa pemulihan. Kunci terlindungi yang diturunkan dari seed ([ZIP 32](https://zips.z.cash/zip-0032)) dimulai dari Sapling karena derivasi seed yang pernah ditetapkan untuk Sprout tidak pernah digunakan. Namun, pemindaian dari sana membutuhkan waktu lama di ponsel. zingo-cli juga menerima `--birthday 0` untuk memindai sejak awal chain, yang menurut README-nya lambat. Alamat transparan sudah ada sejak peluncuran, dan dompet zcashd mungkin lebih lama dari Sapling; buku Zallet mencatat hal ini saat menjelaskan cara migrasi zcashd memilih tinggi blok awal.

## Memperbaiki tinggi blok awal yang terlalu jauh ke depan

- **ZODL.** Pulihkan kembali dengan tinggi blok awal yang lebih awal. Pastikan frasa pemulihanmu sudah dicadangkan, atur ulang aplikasi dari menu "..." (More > Advanced Settings > Reset Zodl), lalu pulihkan dengan tinggi blok yang lebih awal. Artikel dukungan ZODL tentang pemindaian ulang akun Keystone menggunakan langkah-langkah ini ([ZODL support](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone dengan ZODL.** Jika kamu memasangkan Keystone yang sudah memiliki ZEC dengan instalasi ZODL yang baru, ZODL hanya menampilkan dana Keystone sejak waktu pemasangannya dipasangkan. Solusi di artikel yang sama: atur ulang, pulihkan dengan tinggi blok awal yang cukup awal untuk mencakup waktu kamu mulai menyetor ke Keystone, segera aktifkan mode pesawat di ponsel, pasangkan Keystone, lalu nonaktifkan mode pesawat dan biarkan dompet melakukan sinkronisasi.
- **Zkool.** Ubah tinggi blok awal di halaman edit akun. Zkool lalu menghapus data sinkronisasi akun dan menyinkronkannya kembali dari tinggi blok baru; danamu tidak hilang ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` menghapus data chain dan menyinkronkannya kembali dari tinggi blok awal yang tersimpan. Untuk menggunakan tinggi blok awal yang lebih awal, pulihkan dompet ke `--data-dir` baru dengan `--birthday` yang lebih rendah karena pemulihan ke direktori yang sudah berisi dompet akan gagal ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Memindahkan dompet zcashd ke Zallet

Saat Zallet memigrasikan dompet zcashd, aplikasi itu memperkirakan tinggi blok awal berdasarkan transaksi dompet itu sendiri. Buku Zallet memperingatkan bahwa jika zebrad belum menyinkronkan blok-blok yang menyimpan transaksi tersebut, migrasi terkadang dapat memilih tinggi blok awal yang lebih akhir daripada riwayat dompet tanpa menampilkan kesalahan, misalnya saat aktivitas paling awal terjadi sebelum Overwinter. Biarkan zebrad mencapai ujung chain sebelum kamu melakukan migrasi ([Zallet book](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). [migration guide](../guides/migration-guide-zcashd-to-zebrad-zallet) menjelaskan langkah-langkah selanjutnya.

## Menyimpannya bersama cadangan

- Catat tinggi blok awal bersama frasa pemulihan dan nama aplikasi dompet. ZODL menganggap 24 kata dan tinggi blok sebagai satu cadangan.
- Jika nanti kamu menambahkan akun, catat tinggi blok awal untuk setiap akun. Zallet mencatatnya untuk setiap akun, begitu juga Zkool.
- Tinggi blok awal hanyalah nomor blok. Informasi ini tidak dapat digunakan untuk membelanjakan dana atau mengungkap apa pun selain perkiraan waktu pembuatan dompet, tetapi diperlukan saat pemulihan, jadi simpan bersama frasa pemulihan.

## Kesalahan Umum

- Memulihkan dompet lama tanpa memasukkan tinggi blok awal. Zkool, misalnya, menggunakan tinggi blok saat ini jika kamu mengosongkan kolom saat pemulihan (aplikasi meminta konfirmasi lebih dulu), sehingga semua transaksi yang lebih lama akan dilewati.
- Memperkirakan tinggi blok awal berdasarkan tanggal, lalu membulatkan ke arah yang keliru. Selalu bulatkan ke blok yang lebih awal, jangan yang lebih akhir.
- Menganggap saldo nol setelah pemulihan berarti dananya hilang. Periksa tinggi blok awal terlebih dahulu.
- Memulai pemindaian dari blok 0 atau Sapling di ponsel padahal kamu tahu kira-kira kapan mulai menggunakan dompet. Cara ini berhasil, tetapi sinkronisasi bisa berlangsung jauh lebih lama dari yang diperlukan.
- Mencatat frasa pemulihan, tetapi tidak mencatat tinggi blok awal.

## Glosarium

| Istilah | Arti sederhana |
|---|---|
| Birthday height | Blok tempat dompet mulai memindai; nilainya harus sama dengan atau lebih rendah daripada blok transaksi pertama dompet |
| Block height | Nomor blok di chain, dihitung dari blok genesis, yaitu blok 0 |
| Trial decryption | Mencoba mendekripsi setiap output terlindungi dengan kuncimu untuk mengetahui mana yang milikmu |
| Rescan | Menghapus data dompet yang sudah disinkronkan dan memindai ulang chain dari tinggi blok yang dipilih |
| Note commitment tree | Catatan di chain tentang note terlindungi; dompet membutuhkan statusnya untuk membuktikan bahwa sebuah note ada saat dibelanjakan |

## FAQ

Apakah tinggi blok awal termasuk dalam frasa pemulihan? Tidak. Frasa BIP 39 hanya mengodekan data acak dan checksum. Catat tinggi blok awal secara terpisah.

Saya memulihkan dompet dan saldonya nol. Apakah dana saya hilang? Belum tentu. Jika tinggi blok awal yang kamu masukkan lebih akhir daripada pembayaran yang diterima, dompet tidak pernah memindai blok-blok tersebut. Pulihkan atau pindai ulang dengan tinggi blok yang lebih awal seperti dijelaskan di atas.

Apakah dompet hanya pantau juga membutuhkan tinggi blok awal? Ya. Zkool meminta tinggi blok awal saat kamu memulihkan akun dari key, dan zingo-cli membutuhkan `--birthday` dengan `--viewkey`. Lihat [Viewing Keys](../zcash-tech/viewing-keys).

Apakah masalah jika tinggi blok awal saya terlalu jauh ke belakang? Dampaknya hanya pada waktu dan penggunaan data. Tidak ada yang terlewat.

Bisakah seseorang menyalahgunakan tinggi blok awal saya? Tinggi blok awal hanyalah nomor blok. Informasi itu tidak memberi akses ke dana atau transaksi; paling jauh, informasi itu memberi petunjuk kapan kamu mulai menggunakan dompet.

## Uji pemahamanmu

Kamu memulihkan dompet yang pertama kali digunakan pada Maret 2024, lalu memasukkan tinggi blok NU6, yaitu 2,726,400, sebagai tinggi blok awal. Apa yang akan kamu lihat?

<details>
<summary>Jawaban</summary>

NU6 diaktifkan pada November 2024, setelah pembayaran pertamamu, sehingga semua dana yang diterima sebelum blok 2,726,400 tidak akan muncul di saldo dan riwayat transaksi. Tinggi blok NU5, yaitu 1,687,104 (Mei 2022), merupakan pilihan yang aman. Pulihkan kembali dengan tinggi blok itu atau tinggi blok lain yang lebih awal daripada Maret 2024.
</details>

### Sumber

- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326), definisi tinggi blok awal dan aturan pemindaian untuk pool Orchard dan Ironwood (draf)
- [ZIP 307: Light Client Protocol for Payment Detection](https://zips.z.cash/zip-0307)
- [ZIP 32: Shielded Hierarchical Deterministic Wallets](https://zips.z.cash/zip-0032)
- [BIP 39: Mnemonic code for generating deterministic keys](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL support: Mencadangkan Zodl frasa pemulihan](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL support: Memulihkan dompet Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL support: Memindai ulang dompet Keystone yang sudah ada](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool docs: Account Manager](https://hhanh00.github.io/zkool2/guide/accounts.html) dan [Edit an Account](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet book: Backup](https://zcash.github.io/zallet/guide/backup.html) dan [Memigrasikan dompet zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) di zcash_client_backend
- Tinggi aktivasi: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday) di wiki ZecHub

### Lihat juga

[Zcash Sinkronisasi Dompet](../zcash-tech/zcash-wallet-syncing)

[Memulihkan Dana](../using-zcash/recovering-funds)

[Frasa Seed Mnemonik](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Viewing Keys](../zcash-tech/viewing-keys)

[Peningkatan Jaringan](../start-here/network-upgrades)

[Dompet](../using-zcash/wallets)

[Alat Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday)
