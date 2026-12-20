# Pertanyaan yang Sering Diajukan

Daftar pertanyaan yang paling sering diajukan tentang Zcash. Untuk mengatasi masalah pada klien Zcash, lihat [panduan pemecahan masalah resmi](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Jawaban singkat

<FaqGlance items='[{"label":"Beli ZEC","text":"di exchange, DEX, atau platform swap.","href":"#how-can-i-acquire-zcash"},{"label":"Privasi","text":"transaksi shielded menyembunyikan pengirim, jumlah, dan penerima.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"sudah pensiun. Gunakan Zebra, Zaino, dan Zallet sebagai gantinya.","href":"#zcashd-stopped-working-what-should-i-run-now"},{"label":"Ironwood","text":"aktif sejak 28 Juli 2026. Dana shielded mungkin perlu dipindahkan.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Dasar-dasar

<FaqItem q="Apa itu Zcash?">

Zcash adalah mata uang digital dengan transaksi yang cepat dan rahasia serta biaya yang rendah. Privasi adalah fitur utamanya. Zcash memelopori penggunaan zero-knowledge proof untuk mengenkripsi transaksi.

Ada beberapa wallet untuk pembayaran yang instan, aman, dan privat lewat ponsel: [Wallet](/using-zcash/wallets)

</FaqItem>

<FaqItem q="Bagaimana cara mendapatkan Zcash?">

Kamu bisa membeli ZEC di [exchange kustodial](/using-zcash/custodial-exchanges), [DEX](/using-zcash/dex), atau [platform swap terpusat](/using-zcash/centralized-swaps).

Kamu juga bisa membeli Zcash secara peer-to-peer atau mendapatkannya dari mining.

</FaqItem>

<FaqItem q="Apa bedanya Zcash dengan mata uang kripto lain?">

Zcash pada dasarnya lebih privat daripada Bitcoin atau Ethereum. Waktu bloknya cepat (25 detik sejak NU7 aktif pada November 2026, turun dari 75 detik), biayanya rendah, dan jaringannya rutin ditingkatkan.

Pengguna bisa memilih transaksi **transparent** atau **shielded**. Untuk penjelasan lebih lanjut, lihat [Ekosistem Shielded](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Apakah Zcash benar-benar privat?">

**Ya.** Pada transaksi shielded, Zcash mengenkripsi data pengirim, jumlah, dan penerima.

Zcash **tidak**:

- Mengenkripsi transaksi multisignature (integrasi FROST masih dalam pengerjaan)
- Melindungi dari korelasi dengan transaksi transparent
- Menyembunyikan alamat IP

Bacaan lanjutan: [Ekosistem Shielded](https://web.archive.org/web/20260115005352/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="Bagaimana protokol Zcash diatur?">

Protokol ini diatur lewat proses **Zcash Improvement Proposal (ZIP)**. Siapa pun bisa mengajukan draf ZIP. Draf dibahas oleh komunitas, lalu diterima atau ditolak oleh editor ZIP:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Keputusan ditulis ke dalam spesifikasi dan disahkan on-chain saat jaringan menerapkannya.

</FaqItem>

## Mengirim dan menerima

<FaqItem q="Di mana transaksi saya?">

Pertama, baca [panduan kami tentang block explorer](/guides/blockchain-explorers). Setelah itu, periksa [Zcash Block Explorer](https://mainnet.zcashexplorer.app/).

Tidak ada batas kedaluwarsa tetap 25 menit atau hitung mundur pengembalian dana otomatis. Periksa expiry height yang dicatat wallet kamu dan apakah pembayaran awalnya sudah masuk blok. Kalau transaksi kedaluwarsa sebelum masuk blok, transaksi itu tidak pernah terselesaikan on-chain; kedaluwarsa tidak membuat transaksi pengembalian dana. Biarkan wallet selesai sinkronisasi sebelum mengikuti panduan untuk mencoba lagi. Lihat [pemecahan masalah transaksi](/using-zcash/transactions#troubleshooting-stuck-transactions) dan [ZIP 203](https://zips.z.cash/zip-0203).

**Alasan umum transaksi tidak muncul:**

- Koneksi terputus
- Biaya transaksi terlalu rendah
- Jaringan kelebihan beban
- Terlalu banyak input transparent (ukurannya terlalu besar)

**Tips agar berhasil:**

- Gunakan koneksi yang stabil
- Bayar biaya standar (atau lebih tinggi untuk prioritas)
- Tunggu, lalu coba lagi nanti
- Gunakan lebih sedikit input agar ukuran transaksi tetap kecil

</FaqItem>

## Perangkat lunak dan peningkatan jaringan

<FaqItem q="zcashd berhenti bekerja, sekarang saya harus menjalankan apa?">

zcashd sudah pensiun. Versi 6.20.0 mematikan dirinya sendiri di blok 3417100 pada 18 Juli 2026 dan tidak pernah mendukung Ironwood (NU6.3), jadi tidak ada versi lebih baru untuk ditingkatkan.

Jalankan stack Z3 sebagai gantinya. Tiga program membagi tugas yang dulu dikerjakan zcashd sendirian:

- **[Zebra](/zcash-tech/zebra-full-node)** memvalidasi chain
- **[Zaino](https://github.com/zingolabs/zaino)** mengindeks chain dan menyediakan data wallet
- **[Zallet](https://github.com/zcash/zallet)** menyimpan dana kamu

[Zakura](/zcash-tech/zakura-node) adalah full node alternatif. Zakura juga menjalankan zcashd di atasnya, yang berguna kalau perangkat lunak lain masih mengharapkan antarmuka lama.

Mulailah dari [panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="Bagaimana cara memindahkan wallet zcashd saya ke Zallet?">

Zallet memigrasikan `wallet.dat` yang sudah ada, jadi dana dan alamat kamu tetap tersimpan.

Cadangkan `wallet.dat` terlebih dahulu, lalu ikuti [panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet). Simpan cadangan itu sampai kamu memastikan saldomu ada di Zallet.

[Referensi cepat Zallet](/using-zcash/zallet-quick-reference-guide) berisi perintah yang dipakai sehari-hari setelah migrasi selesai.

</FaqItem>

<FaqItem q="Apa itu Ironwood, dan apakah saya perlu melakukan sesuatu?">

Ironwood adalah peningkatan jaringan NU6.3, aktif di mainnet sejak blok 3,428,143 pada 28 Juli 2026. Ironwood menambahkan pool shielded yang dibangun di atas circuit yang sudah diperbaiki dan menyegel pool [Orchard](https://zcash.readthedocs.io/en/latest/rtd_pages/orchard.html) yang lebih lama, sehingga siapa pun bisa memverifikasi bahwa tidak ada ZEC yang dipalsukan.

**Kalau kamu memegang dana shielded, dana itu mungkin perlu dipindahkan.** Nilai hanya bisa keluar dari Orchard lewat [turnstile](https://electriccoin.co/blog/explaining-turnstile-migration-from-sprout-to-sapling), dan setiap wallet menangani pemindahan ini pada waktu dan dengan cara yang berbeda. Tanyakan ke penyedia wallet kamu sebelum memindahkan apa pun secara manual.

Baca [Ironwood](/zcash-tech/ironwood) untuk mengetahui apa yang berubah dan alasannya.

</FaqItem>

<FaqItem q="Full node mana yang harus saya jalankan?">

**[Zebra](/zcash-tech/zebra-full-node)** adalah pengganti langsung zcashd dan node yang diasumsikan dalam panduan migrasi. Pilih ini kecuali kamu punya alasan untuk tidak memakainya.

**[Zakura](/zcash-tech/zakura-node)** adalah implementasi kedua yang dirancang untuk skala besar, dengan sinkronisasi lebih cepat dan pemangkasan blok bawaan. Pilih ini kalau kamu membutuhkan fitur tersebut, atau kalau kamu bergantung pada perangkat lunak yang masih berkomunikasi dengan zcashd.

Keduanya memvalidasi chain yang sama, jadi ini pilihan operasional, bukan pilihan konsensus.

</FaqItem>

<FaqItem q="Di mana saya bisa mencari istilah dari catatan rilis?">

Lihat [Zcash Library](/glossary-and-faqs/zcash-library). Library ini membahas perangkat lunak node dan wallet, pool shielded, serta nomor ZIP yang paling sering muncul.

</FaqItem>

## Beberapa kesalahpahaman umum

| Kesalahpahaman | Jawaban yang benar |
| --- | --- |
| Apakah Zcash koin yang terpusat? | Tidak. Perjanjian merek dagang mencegah Zcash Foundation atau ECC bertindak melawan konsensus komunitas. Tata kelolanya terbukti terdesentralisasi (lihat [laporan Messari](https://messari.io/report/an-analysis-of-zcash-governance)). Jajak pendapat komunitas, ZecHub, dan Zcash Foundation A/V Club semuanya memungkinkan partisipasi yang luas. |
| Apakah Zcash punya pintu belakang? | Tidak. Baik Zcash maupun perangkat lunak kriptografi apa pun yang kami buat tidak punya pintu belakang, dan tidak akan pernah punya. |
| Apakah Zcash dikendalikan oleh sebuah perusahaan? | Tidak benar. Meskipun kami bermitra dengan perusahaan untuk riset, Zcash tetap berkomitmen pada desentralisasi. Berbagai organisasi otonom bekerja sama untuk mendukung hak atas penyimpanan mandiri dan privasi. |
| Privasi Zcash terbatas dibandingkan koin privasi lain | Tidak. Privasi ala Monero/Grin mengandalkan umpan (yang bisa dikalahkan). Zcash mengenkripsi semua data transaksi shielded sehingga setiap transaksi di dalam pool tidak bisa dibedakan satu sama lain. Lihat [Privasi Saja Tidak Cukup?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/) |

---

**Terakhir diperbarui:** Oktober 2026

**Ingin berkontribusi?** [Edit halaman ini di GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
