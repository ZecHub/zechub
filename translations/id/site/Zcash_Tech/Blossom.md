<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom membuat blok Zcash datang sekitar dua kali lebih cepat, tanpa mengubah berapa banyak ZEC yang diciptakan jaringan sepanjang waktu. Upgrade ini aktif di mainnet pada blok 653.600, tepatnya pada 11 Desember 2019 (UTC).

> **Catatan historis.** Halaman ini menjelaskan Blossom sebagaimana keadaannya saat diaktifkan pada 11 Desember 2019. Peningkatan jaringan setelahnya mungkin telah mengubah aturan-aturan ini. Untuk keadaan saat ini, lihat [Peningkatan Jaringan](/start-here/network-upgrades).

## Sekilas

| | Sebelum Blossom | Setelah Blossom |
|---|---|---|
| **Target waktu antar blok** | 150 detik | 75 detik |
| **Imbalan blok** | Imbalan penuh | Dibagi dua |
| **Interval halving** | 840.000 blok | 1.680.000 blok |
| **ZEC yang diciptakan per satuan waktu** | Tidak berubah | Tidak berubah |

Blossom adalah Zcash [peningkatan jaringan](../start-here/network-upgrades), yang diterapkan oleh [ZIP 206](https://zips.z.cash/zip-0206). Perubahan konsensus utamanya didefinisikan dalam [ZIP 208](https://zips.z.cash/zip-0208). Electric Coin Company yang memimpin dan mengumumkannya.

## Mengapa ini penting

Saat Anda mengirim ZEC, Anda menunggu sebuah blok untuk mengonfirmasinya. Blossom memangkas separuh perkiraan waktu tunggu untuk konfirmasi pertama tersebut dan memungkinkan rantai membawa lebih banyak transaksi dalam waktu yang sama. Semua itu dilakukannya tanpa menciptakan lebih banyak ZEC dan tanpa menggeser waktu halving di masa depan.

## Blok yang lebih cepat

Target jarak antar blok adalah waktu yang dituju jaringan antara satu blok dan blok berikutnya. Blossom menurunkannya dari 150 menjadi 75 detik ([ZIP 208](https://zips.z.cash/zip-0208)). Blok ditemukan melalui proof of work, sehingga jarak sebenarnya bervariasi, tetapi targetnya kini satu blok setiap sekitar 75 detik.

Ada dua konsekuensinya:

1. **Kapasitas lebih besar.** Blok datang sekitar dua kali lebih sering, sehingga rantai dapat membawa kira-kira dua kali lipat transaksi per satuan waktu.
2. **Konfirmasi pertama lebih cepat.** Anda tidak menunggu selama sebelumnya untuk blok berikutnya.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Menjaga penerbitan tetap stabil

Blok yang lebih cepat memunculkan pertanyaan: jika Zcash menghasilkan dua kali lebih banyak blok dan masing-masing tetap membayar imbalan yang sama, jaringan akan menciptakan ZEC dua kali lebih cepat. Blossom menghindari hal itu melalui dua langkah:

1. **Imbalan per blok dibagi dua.**
2. **Interval halving digandakan**, dari 840.000 menjadi 1.680.000 blok ([ZIP 208](https://zips.z.cash/zip-0208)).

Dua kali lebih banyak blok, masing-masing membayar separuhnya, menghasilkan jumlah ZEC yang sama per satuan waktu. Jadwal pasokan dan waktu halving di masa depan, dalam waktu nyata, tidak berubah.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Upgrade yang wajib

Blossom adalah perubahan konsensus bilateral, jadi setiap node harus melakukan upgrade agar tetap mengikuti rantai ([ZIP 206](https://zips.z.cash/zip-0206)). Upgrade ini aktif pada blok 653.600 dan memiliki consensus branch id tersendiri, sebuah tag yang memungkinkan node dan transaksi memastikan bahwa mereka mengikuti aturan Blossom. Ini menggunakan mekanisme peningkatan jaringan standar Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## Posisi Blossom

Blossom adalah peningkatan jaringan ketiga Zcash, setelah Overwinter dan Sapling serta sebelum Heartwood dan Canopy. Sapling merombak kriptografi terlindungi. Blossom berkaitan dengan skala dan kecepatan, dan tidak menambahkan fitur privasi baru.

## Glosarium

| Istilah | Arti sederhana |
|---|---|
| Target jarak blok | Waktu yang dituju jaringan antara satu blok dan blok berikutnya |
| Imbalan blok | ZEC baru yang diciptakan dan dibayarkan saat setiap blok ditambang |
| Interval halving | Berapa banyak blok berlalu antara setiap halving imbalan blok |
| Consensus branch id | Tag yang menandai kumpulan aturan jaringan mana yang diikuti sebuah node atau transaksi |
| Perubahan konsensus bilateral | Perubahan aturan yang harus diadopsi setiap node agar tetap berada di jaringan |
| Peningkatan jaringan (NU) | Perubahan terkoordinasi pada aturan konsensus Zcash, yang diaktifkan pada ketinggian blok tertentu |

## Pertanyaan umum

<FaqItem q="Apakah Blossom mengubah berapa banyak ZEC yang ada atau kapan halving terjadi?">

Tidak. Imbalan per blok dibagi dua dan interval halving digandakan pada saat yang sama, sehingga jumlah ZEC yang diciptakan per satuan waktu, serta waktu halving di masa depan, tetap sama.

</FaqItem>

<FaqItem q="Apakah Blossom mengubah ZEC saya atau privasi saya?">

Tidak. Blossom mengubah waktu blok dan perhitungan imbalan. Ini tidak menyentuh saldo Anda atau transaksi terlindungi Anda.

</FaqItem>

<FaqItem q="Apa sebenarnya arti 75 detik?">

Itu adalah target, bukan jaminan. Blok ditemukan melalui proof of work, sehingga jarak sebenarnya antar blok bervariasi. Jaringan menargetkan satu blok setiap sekitar 75 detik, bukan setiap 150 detik.

</FaqItem>

<FaqItem q="Apakah saya harus melakukan sesuatu saat Blossom aktif?">

Jika Anda menjalankan full node, Anda perlu melakukan upgrade, karena Blossom bersifat wajib. Jika Anda menggunakan dompet, Anda perlu versi yang mendukung aturan baru.

</FaqItem>

<FaqItem q="Mengapa imbalan blok harus dibagi dua?">

Karena blok kini datang dua kali lebih cepat. Membagi dua imbalan per blok mencegah jaringan menciptakan ZEC dua kali lebih cepat.

</FaqItem>

## Uji pemahaman Anda

**Blossom membuat blok Zcash datang sekitar dua kali lebih sering. Mengapa itu tidak menggandakan laju penciptaan ZEC baru?**

Karena Blossom juga membagi dua imbalan yang dibayarkan per blok dan menggandakan interval halving. Dua kali lebih banyak blok, masing-masing membayar separuhnya, menghasilkan jumlah ZEC yang sama per satuan waktu.

## Sumber daya

- [ZIP 208: Jarak Target Blok yang Lebih Pendek](https://zips.z.cash/zip-0208)
- [ZIP 206: Penerapan Peningkatan Jaringan Blossom](https://zips.z.cash/zip-0206)
- [Blossom Peningkatan Jaringan](https://z.cash/upgrade/blossom/)
- [Blossom Upgrade Meningkatkan Kecepatan, Skalabilitas, Kapasitas (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Lihat juga

- [Zcash Peningkatan Jaringan](../start-here/network-upgrades)
- [Zcash Kebijakan Moneter](../start-here/zcash-monetary-policy)
- [Apa Itu ZEC dan Zcash](../start-here/what-is-zec-and-zcash)
- [Full Node](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Seri: [Indeks Peningkatan Jaringan](../start-here/network-upgrades) · Sebelumnya: [Sapling](../zcash-tech/sapling) · Berikutnya: [Heartwood](../zcash-tech/heartwood)
