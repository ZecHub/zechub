<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Kebijakan Moneter

## Ringkasan

* Zcash memiliki pasokan tetap sebanyak 21 juta ZEC, batas yang sama dengan Bitcoin.
* Sejak NU7 aktif pada 6 November 2026, satu blok baru muncul sekitar setiap 25 detik dan menghasilkan 0.52083333 ZEC.
* Jumlahnya sekitar 1.800 ZEC baru per hari, sama seperti sebelum NU7.
* Sejak NU8 (blok 3.685.000 pada 17 Desember 2026), hadiah blok dibagi: 80% untuk penambang, 8% untuk Future Dev and Legal Defense Fund Lockbox, dan 12% untuk Deferred Dev Fund Lockbox.
* Hadiah blok dibagi dua kira-kira setiap empat tahun. Pembagian berikutnya diperkirakan sekitar akhir November 2028.

## Penjelasan Inti

### Bagaimana ekonomi Zcash?

Basis moneter Zcash sama dengan pasokan tetap Bitcoin, yaitu 21 juta unit mata uang ZEC. Rata-rata setiap 25 detik (75 detik sebelum NU7 aktif pada 6 November 2026), sebuah [blok](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) baru ditambang ke dalam blockchain Zcash dan hadiah blok sebesar 0.52083333 ZEC mulai beredar. Sebelum NU7, hadiahnya adalah 1.5625 ZEC per blok; [ZIP 218](https://zips.z.cash/zip-0218) membaginya menjadi tiga, begitu pula waktu antarblok, sehingga jumlah ZEC baru per hari tidak berubah.

Sejak NU8 aktif pada blok 3.685.000 tanggal 17 Desember 2026, hadiah sebesar 0.52083333 ZEC dibagi: 80% untuk penambang (0.41666668 ZEC, ditambah biaya transaksi), 8% untuk Future Dev and Legal Defense Fund Lockbox (0.04166666 ZEC), dan 12% untuk Deferred Dev Fund Lockbox (0.06249999 ZEC). Aliran 8% Zcash Community Grants berakhir pada NU8 ([ZIP 1018](https://zips.z.cash/zip-1018)). Lockbox Deferred 12% tidak berubah.

Jumlah hadiah blok dipotong setengah kira-kira setiap empat tahun sampai seluruh 21 juta ZEC beredar. Inflasi Zcash hampir persis mengikuti inflasi Bitcoin. Perlu diperhatikan bahwa seiring terciptanya koin baru, inflasi menurun, dan pada setiap pembagian dua, lajunya turun secara signifikan.

## Visualisasi / Analogi

Bayangkan dispenser koin di depan brankas tertutup. Brankas itu menyimpan total 21 juta ZEC, dan tidak ada yang bisa menambahkan satu koin pun ke dalamnya.

Setiap 25 detik, dispenser mengeluarkan segenggam kecil koin baru, sebanyak 0.52083333 ZEC. Penambang yang menemukan blok mengambil 80% dari segenggam itu. Sebanyak 8% masuk ke Future Dev and Legal Defense Fund Lockbox. Sisa 12% masuk ke Deferred Dev Fund Lockbox.

Kira-kira setiap empat tahun, ukuran segenggam itu menyusut menjadi setengahnya. Itulah pembagian dua.

NU7 membuat segenggam koin keluar tiga kali lebih sering dan membuat setiap genggam berukuran sepertiga. Jumlah koin baru per hari tetap sama.

## Pembahasan Mendalam

### ZEC baru per hari, dari satu era ke era berikutnya

Pembagian dua mengurangi hadiah per blok. Blok yang lebih cepat (Blossom pada 2019, NU7 pada 2026) juga mengurangi hadiah per blok, seiring dengan waktu antarblok, sehingga jumlah harian tetap sama.

| Periode | Waktu antarblok | Hadiah per blok | ZEC baru per hari |
|:--|:--|:--|:--|
| Era peluncuran, 2016 hingga 2019 | 150 detik | 12.5 ZEC | 7.200 |
| [Blossom](/zcash-tech/blossom), Des 2019 hingga Nov 2020 | 75 detik | 6.25 ZEC | 7.200 |
| Pembagian dua pertama ([Canopy](/zcash-tech/canopy)), Nov 2020 hingga Nov 2024 | 75 detik | 3.125 ZEC | 3.600 |
| Pembagian dua kedua ([NU6](/zcash-tech/nu6)), Nov 2024 hingga Nov 2026 | 75 detik | 1.5625 ZEC | 1.800 |
| [NU7](/zcash-tech/nu7), Nov 2026 hingga akhir 2028 | 25 detik | 0.52083333 ZEC | 1.800 |
| Pembagian dua ketiga, diperkirakan akhir Nov 2028 | 25 detik | setengah dari hadiah saat ini | sekitar 900 |

Setiap angka harian dihitung dengan mengalikan hadiah per blok dengan jumlah blok dalam sehari (86.400 detik dibagi waktu antarblok). Waktu antarblok sebenarnya sedikit bervariasi, sehingga penerbitan harian aktual sedikit berfluktuasi di sekitar angka-angka ini.

Sejak NU8, porsi 8% tidak lagi diberikan kepada Zcash Community Grants. Porsi tersebut terakumulasi di Future Dev and Legal Defense Fund Lockbox hingga pembagian dua ketiga. Lockbox Deferred 12% tidak berubah.

### Kapan pembagian dua berikutnya terjadi

NU7 membuat blok muncul tiga kali lebih sering, sehingga nomor blok untuk pembagian dua berikutnya berubah. Pembagian dua berikutnya dijadwalkan pada blok 6.132.390, diperkirakan sekitar akhir November 2028 ([ZIP 259](https://zips.z.cash/zip-0259)). Artikel lama menyebut blok 4.406.400. Angka itu benar sebelum NU7.

### Biaya dan Mekanisme Keberlanjutan Jaringan

Sejak NU7, 60% biaya transaksi di setiap blok dihapus dari peredaran dan disimpan dalam cadangan publik. Mulai blok 8.939.664, yang diperkirakan terjadi sekitar Februari 2031, sebagian tetap dari cadangan itu dibayarkan kepada penambang di setiap blok, di luar hadiah blok normal. Batas 21 juta tidak berubah. Halaman [Mekanisme Keberlanjutan Jaringan](/zcash-tech/network-sustainability-mechanism) menjelaskan cara kerjanya.

## Halaman Terkait

- [NU7](/zcash-tech/nu7): peningkatan yang menghadirkan blok berdurasi 25 detik dan hadiah blok saat ini.
- [NU8](/zcash-tech/nu8): peningkatan yang mengalihkan aliran 8% ZCG sebelumnya ke Future Dev and Legal Defense Fund Lockbox.
- [Mekanisme Keberlanjutan Jaringan](/zcash-tech/network-sustainability-mechanism): tujuan 60% biaya setiap blok dan kapan biaya itu kembali.
- [Dana Pengembangan](/start-here/development-fund): sejarah porsi pengembangan dari hadiah blok.
- [Peningkatan Jaringan](/start-here/network-upgrades): semua peningkatan Zcash, beserta tanggal dan tinggi bloknya.
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): organisasi yang menerima porsi 8% hingga NU8.
- [Zcash Pool Penambangan](/using-zcash/zcash-mining-pools): tempat sebagian besar penambang memperoleh bagian hadiah blok.

### Sumber

[Bagaimana ekonomi Zcash?](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218: Jarak Target Blok 25 Detik](https://zips.z.cash/zip-0218)

[ZIP 259: Penerapan Peningkatan Jaringan NU7](https://zips.z.cash/zip-0259)

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018: Future Dev and Legal Defense Fund Lockbox](https://zips.z.cash/zip-1018)

**Terakhir diperbarui:** Desember 2026
