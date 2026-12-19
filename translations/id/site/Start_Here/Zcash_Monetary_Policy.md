<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Kebijakan Moneter

## TL;DR

- Pasokan dibatasi hingga **21 juta ZEC**, sama seperti batas pasokan Bitcoin.
- Imbalan blok dipotong setengah kira-kira setiap empat tahun. Pengurangan separuh sejauh ini terjadi pada 2020 dan 2024, dan yang berikutnya diperkirakan terjadi pada 2028.
- **Peningkatan Jaringan 7 (NU7)** mengubah jadwal pada blok 3.543.405: blok kini muncul setiap **25 detik**, bukan 75 detik, dan setiap blok memberikan sepertiga dari imbalan sebelumnya. Jumlah yang diterbitkan per hari tetap hampir sama.
- Sejak NU7, **60% biaya transaksi** dikeluarkan dari peredaran, bukan diberikan kepada penambang. Biaya tersebut tidak dimusnahkan selamanya: protokol dirancang untuk menerbitkannya kembali melalui imbalan blok berikutnya.
- **20% dari setiap imbalan blok** mendanai pengembangan ekosistem, sedangkan 80% sisanya diberikan kepada penambang.

---

## Bagaimana ekonomi Zcash?

Zcash memiliki pasokan maksimum tetap sebanyak 21 juta ZEC. Koin baru masuk ke peredaran hanya sebagai imbalan blok, dan imbalan tersebut berkurang setengah sesuai jadwal tetap hingga seluruh pasokan habis. Inflasi turun setiap kali pengurangan separuh terjadi, sama seperti Bitcoin.

[blok](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) adalah sekumpulan transaksi yang ditambahkan ke chain oleh penambang, yang menerima imbalan blok ditambah sebagian biaya transaksi.

## Apa yang berubah dengan NU7

| | Sebelum NU7 | Sejak NU7 |
|--|--|--|
| Jeda antarblok | 75 detik | 25 detik |
| Blok per hari | 1.152 | 3.456 |
| Imbalan per blok | 1.5625 ZEC | 0.52083333 ZEC |
| ZEC baru per hari | sekitar 1.800 | sekitar 1.800 |
| Biaya transaksi | Semuanya dibayarkan kepada penambang | 40% kepada penambang, 60% dikeluarkan dari peredaran |

Blok muncul tiga kali lebih sering, sehingga setiap blok memberikan sepertiga dari imbalan sebelumnya. Pengurangan separuh tetap terjadi kira-kira setiap empat tahun waktu nyata, karena jumlah blok di antara pengurangan tersebut dinaikkan tiga kali lipat menjadi 5.040.000 ([ZIP 218](https://zips.z.cash/zip-0218)). Pembulatan ke bawah membuat jumlah totalnya sedikit lebih kecil daripada sebelumnya: batas efektifnya menjadi sekitar 0,68 ZEC di bawah 21 juta.

### Biaya dan Mekanisme Keberlanjutan Jaringan

[ZIP 235](https://zips.z.cash/zip-0235) mengeluarkan 60% biaya dari setiap blok dari peredaran. Mekanisme Keberlanjutan Jaringan ([ZIP 237](https://zips.z.cash/zip-0237)) mencatat saldo berjalan dari nilai yang dikeluarkan dan menambahkan sebagian kecil dari nilai tersebut ke setiap imbalan blok setelah penerbitan kembali dimulai. Penerbitan kembali itu dijadwalkan jauh di masa depan, pada blok 8.939.664, sehingga tidak memengaruhi penerbitan saat ini. Tujuannya adalah menjaga agar penerbitan jangka panjang tetap terkait dengan jadwal pengurangan separuh, alih-alih membiarkan biaya yang dikeluarkan menghilang.

## Ke mana imbalan blok disalurkan

| Bagian | Penerima |
|--|--|
| 80% | Penambang |
| 8% | Zcash Community Grants (ZCG) |
| 12% | Dana yang Dikendalikan Pemegang Koin |

Kedua aliran pendanaan berlangsung hingga pengurangan separuh ketiga ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Sebelum November 2024, dana pengembangan awal menerima 20% berdasarkan [ZIP 1014](https://zips.z.cash/zip-1014), yang dibagi di antara tiga organisasi. Lihat [Zcash Dana Pengembangan](/start-here/development-fund) untuk mengetahui bagaimana dana tersebut digunakan.

## Sumber

[ZIP 259: Peningkatan Jaringan 7](https://zips.z.cash/zip-0259)

[ZIP 218: Jarak target blok 25 detik](https://zips.z.cash/zip-0218)

[ZIP 237: Mekanisme Keberlanjutan Jaringan](https://zips.z.cash/zip-0237)

[Bagaimana ekonomi Zcash?](https://z.cash/support/faq/)
