# Pertanyaan yang Sering Diajukan

Daftar pertanyaan paling umum tentang Zcash. Untuk pemecahan masalah klien Zcash, silakan lihat [panduan pemecahan masalah resmi](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Jawaban singkat

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Dasar-dasar

<FaqItem q="What is Zcash?">

Zcash adalah mata uang digital dengan transaksi yang cepat dan rahasia serta biaya rendah. Privasi adalah fitur utama Zcash. Mata uang ini memelopori penggunaan zero-knowledge proof untuk mengenkripsi semua transaksi.

Tersedia beberapa dompet untuk pembayaran instan, seluler, aman, dan privat: [Wallets](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

Anda dapat membeli ZEC di [custodial exchanges](/using-zcash/custodial-exchanges), [DEXs](/using-zcash/dex), atau [centralized swap platforms](/using-zcash/centralized-swaps).

Anda juga dapat membeli Zcash secara peer-to-peer atau mendapatkannya melalui penambangan.

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash pada dasarnya lebih privat daripada Bitcoin atau Ethereum. Mata uang ini menawarkan waktu blok yang cepat (25 detik sejak NU7 diaktifkan pada November 2026, turun dari 75 detik), biaya rendah, dan peningkatan berkala.

Pengguna dapat memilih transaksi **Transparan** atau **Terlindungi**. Untuk informasi selengkapnya, lihat [Ekosistem Terlindungi](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**Ya.** Zcash mengenkripsi data pengirim, jumlah, dan penerima untuk transaksi terlindungi.

Zcash **tidak**:

- Mengenkripsi transaksi multisignature (integrasi FROST masih tertunda)
- Melindungi dari korelasi dengan transaksi transparan
- Menyembunyikan alamat IP

Bacaan lebih lanjut: [Ekosistem Terlindungi](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

Protokol ini dikelola melalui proses **Proposal Peningkatan Zcash (ZIP)**. Siapa pun dapat mengajukan draf ZIP. Draf dibahas oleh komunitas dan diterima atau ditolak oleh editor ZIP:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Keputusan dicatat dalam spesifikasi dan disahkan on-chain saat jaringan menerapkannya.

</FaqItem>

## Mengirim dan menerima

<FaqItem q="Where is my Transaction?">

Pertama, baca [panduan kami tentang penjelajah blok](/guides/blockchain-explorers). Lalu, periksa [Zcash Block Explorer](https://mainnet.zcashexplorer.app).

Tidak ada batas waktu kedaluwarsa tetap selama 25 menit atau hitung mundur pengembalian dana otomatis. Periksa ketinggian kedaluwarsa yang tercatat di dompet Anda dan apakah pembayaran awal telah ditambang. Jika kedaluwarsa tanpa ditambang, pembayaran tersebut tidak diselesaikan on-chain; kedaluwarsa tidak membuat transaksi pengembalian dana. Biarkan dompet melakukan sinkronisasi sebelum mengikuti panduan untuk mencoba kembali. Lihat [pemecahan masalah transaksi](/using-zcash/transactions#troubleshooting-stuck-transactions) dan [ZIP 203](https://zips.z.cash/zip-0203).

**Alasan umum transaksi mungkin tidak muncul:**

- Koneksi terputus
- Biaya transaksi terlalu rendah
- Jaringan kelebihan beban
- Terlalu banyak input transparan (ukurannya terlalu besar)

**Tips agar berhasil:**

- Gunakan koneksi yang stabil
- Bayar biaya standar (atau lebih tinggi untuk prioritas)
- Tunggu dan coba lagi nanti
- Gunakan lebih sedikit input agar ukuran transaksi tetap kecil

</FaqItem>

## Perangkat lunak dan peningkatan

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd sudah dihentikan. Versi 6.20.0 mematikan dirinya sendiri pada blok 3417100 tanggal 18 Juli 2026, dan tidak pernah mendukung Ironwood (NU6.3), jadi tidak ada versi yang lebih baru untuk ditingkatkan.

Sebagai gantinya, jalankan stack Z3. Tiga program membagi tugas yang sebelumnya dilakukan sendiri oleh zcashd:

- **[Zebra](/zcash-tech/zebra-full-node)** memvalidasi chain
- **[Zaino](/zcash-tech/zaino)** mengindeksnya dan menyediakan data dompet
- **[Zallet](/zcash-tech/zallet)** menyimpan dana Anda

[Zakura](/zcash-tech/zakura-node) adalah full node alternatif. Perangkat ini juga menjalankan zcashd di atasnya, yang berguna jika perangkat lunak lain masih mengharapkan antarmuka lama.

Mulailah dengan [panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet memigrasikan `wallet.dat` yang sudah ada, sehingga dana dan alamat Anda tetap tersimpan.

Cadangkan `wallet.dat` terlebih dahulu, lalu ikuti [panduan migrasi](/guides/migration-guide-zcashd-to-zebrad-zallet). Simpan cadangan tersebut sampai Anda memastikan saldo di Zallet.

[Zalletreferensi cepat](/using-zcash/zallet-quick-reference-guide) mencakup perintah yang digunakan sehari-hari setelah Anda selesai bermigrasi.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood adalah peningkatan jaringan NU6.3, yang aktif di mainnet sejak blok 3,428,143 pada 28 Juli 2026. Peningkatan ini menambahkan pool terlindungi yang dibangun berdasarkan circuit yang telah diperbaiki dan menyegel pool [Orchard](/using-zcash/shielded-pools) yang lebih lama, sehingga siapa pun dapat memverifikasi bahwa tidak ada ZEC yang dipalsukan.

**Jika Anda memiliki dana terlindungi, dana tersebut mungkin perlu dipindahkan.** Nilai hanya dapat keluar dari Orchard melalui [turnstile](/zcash-tech/the-turnstile), dan dompet menangani pemindahan ini pada waktu dan dengan cara yang berbeda-beda. Tanyakan kepada penyedia dompet Anda sebelum memindahkan apa pun secara manual.

Baca [Ironwood](/zcash-tech/ironwood) untuk mengetahui perubahan yang terjadi dan alasannya.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)** adalah pengganti langsung untuk zcashd dan node yang digunakan sebagai acuan dalam panduan migrasi. Pilih ini kecuali Anda memiliki alasan untuk tidak menggunakannya.

**[Zakura](/zcash-tech/zakura-node)** adalah implementasi kedua yang dirancang untuk skala besar, dengan sinkronisasi yang lebih cepat dan pemangkasan blok bawaan. Pilih ini jika Anda memerlukan fitur tersebut atau bergantung pada perangkat lunak yang masih berkomunikasi dengan zcashd.

Keduanya memvalidasi chain yang sama, jadi ini adalah pilihan operasional, bukan pilihan konsensus.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

Lihat [Zcash Library](/glossary-and-faqs/zcash-library). Sumber ini membahas perangkat lunak node dan dompet, pool terlindungi, serta angka ZIP yang paling sering muncul.

</FaqItem>

## Beberapa kesalahpahaman umum

| Kesalahpahaman | Jawaban yang benar |
| --- | --- |
| Apakah Zcash adalah koin terpusat? | Tidak. Perjanjian merek dagang mencegah Zcash Foundation atau ECC bertindak bertentangan dengan konsensus komunitas. Tata kelola terbukti terdesentralisasi (lihat [Messari report](https://messari.io/report/decentralizing-zcash)). Jajak pendapat komunitas, ZecHub, dan Zcash Foundation A/V Club semuanya memungkinkan partisipasi luas. |
| Apakah Zcash memiliki pintu belakang? | Tidak. Baik Zcash maupun perangkat lunak kriptografi apa pun yang kami buat tidak memiliki pintu belakang, dan tidak akan pernah memilikinya. |
| Apakah Zcash dikendalikan oleh perusahaan? | Tidak benar. Meskipun kami bermitra dengan perusahaan untuk penelitian, Zcash tetap berkomitmen pada desentralisasi. Berbagai organisasi otonom bekerja sama untuk mendukung hak atas penyimpanan mandiri dan privasi. |
| Zcash memiliki privasi terbatas dibandingkan dengan koin privasi lainnya | Tidak. Privasi bergaya Monero/Grin mengandalkan umpan (yang dapat dikalahkan). Zcash mengenkripsi semua data transaksi terlindungi sehingga setiap transaksi di dalam pool tidak dapat dibedakan. Lihat [Privasi Tidak Cukup?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Terakhir diperbarui:** Oktober 2026
**Ingin berkontribusi?** [Edit halaman ini di GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
