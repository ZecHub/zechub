[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Memvisualisasikan Alamat Zcash

## Ringkasan

- Prefiks memberi tahu jenis alamat: `t1` bersifat transparan, `zs` adalah Sapling, dan `u1` adalah terpadu.
- Alamat terpadu (UA) memuat satu atau beberapa penerima. Semakin banyak penerimanya, semakin panjang alamat dan semakin padat kode QR.
- Lima alamat terpadu di halaman ini tampak tidak berkaitan, tetapi menggunakan kombinasi berbeda dari tiga penerima yang sama.
- Kamu tidak bisa mengetahui penerima apa saja yang dimuat alamat `u1` hanya dengan melihatnya. Perangkat lunak harus menguraikannya.
- Tidak ada alamat Ironwood terpisah. Dompet kini mengirim pembayaran untuk penerima Orchard ke pool Ironwood, dan alamat terpadu yang sudah ada tetap berfungsi.
- Alamat-alamat di sini adalah contoh. Jangan kirim ZEC ke alamat-alamat tersebut.

## Penjelasan Inti

Zcash mendukung transaksi transparan, terlindungi, dan campuran [transaksi](/using-zcash/transactions). Transaksi yang sepenuhnya terlindungi dalam satu pool menyembunyikan pengirim, penerima, dan jumlahnya. Transaksi yang melibatkan alamat transparan mengungkap sebagian atau seluruh informasi ini, sementara pemindahan dana antar-pool terlindungi mengungkap jumlahnya.

Alamat terpadu, yang didefinisikan dalam [ZIP 316](https://zips.z.cash/zip-0316), dapat memuat receiver transparan dan terlindungi. Receiver adalah bagian dari alamat yang memberi tahu dompet cara membayar kamu menggunakan satu protokol tertentu.

### Tiga jenis alamat utama

#### Transparan

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 karakter:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 karakter:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Terpadu, dengan ketiga receiver

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 karakter:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

Kode QR memerlukan lebih banyak modul (kotak-kotak kecil) untuk menyimpan alamat yang lebih panjang. Jika ukuran cetaknya sama, setiap kotak menjadi lebih kecil.

Orchard dan Ironwood tidak memiliki format alamat tersendiri. Receiver Orchard selalu berada di dalam alamat terpadu, dan pembayaran untuknya kini masuk ke pool Ironwood.

### Receiver yang sama dalam kombinasi berbeda

Dompet dapat memilih receiver yang akan disertakan. Empat alamat di bawah menggunakan kembali receiver dari alamat 213 karakter di atas.

#### Transparan dan Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 karakter:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Transparan dan Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 karakter:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling dan Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 karakter:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Hanya Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 karakter:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Bandingkan ketujuhnya

| Jenis alamat | Transparan | Sapling | Orchard | Karakter |
|---|---|---|---|---|
| Transparan | Ya | Tidak | Tidak | 35 |
| Sapling | Tidak | Ya | Tidak | 78 |
| Terpadu | Ya | Ya | Ya | 213 |
| Terpadu | Ya | Ya | Tidak | 141 |
| Terpadu | Ya | Tidak | Ya | 141 |
| Terpadu | Tidak | Ya | Ya | 178 |
| Terpadu | Tidak | Tidak | Ya | 106 |

Dua alamat terpadu memiliki panjang yang sama karena receiver Sapling dan Orchard sama-sama berukuran 43 byte. Receiver transparan berukuran 20 byte.

Alamat mandiri juga cocok. Urai alamat 213 karakter itu, dan kamu akan menemukan receiver transparan dan Sapling yang sama dengan yang dikodekan dalam alamat `t1` dan `zs1`.

### Ke mana pembayaran masuk sejak Ironwood

Dompet pengirim menggunakan receiver terbaik yang didukungnya: Orchard terlebih dahulu, lalu Sapling, kemudian transparan. Dua peningkatan pada 2026 mengubah pool tempat dana diterima:

| Receiver | Tujuan pembayaran baru |
|---|---|
| Orchard | Pool Ironwood, sejak NU6.3 pada 28 Juli 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Pool Sapling, tetapi hanya dari dana yang sudah ada di dalamnya, sejak NU8 pada 17 Desember 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Transparan | Pool transparan, tempat pembayaran bersifat publik |

[Ironwood](/zcash-tech/ironwood) adalah pool terlindungi utama saat ini. Format alamatnya tidak berubah ([ZIP 229](https://zips.z.cash/zip-0229)), jadi contoh di halaman ini, yang dibuat sebelum peningkatan tersebut, masih berlaku.

- **Jika alamat terpadu kamu memiliki receiver Orchard,** kamu bisa terus menggunakannya. Perbarui dompet agar dapat menemukan pembayaran yang masuk ke Ironwood.
- **Jika alamat hanya memiliki receiver transparan dan Sapling,** alamat itu tidak dapat menerima pembayaran terlindungi dari dana Ironwood. Dapatkan alamat baru dengan receiver Orchard dari dompet yang sudah diperbarui. ZIP 219 juga menyarankan dompet untuk tidak menyertakan receiver Sapling dalam alamat terpadu baru.

Pool Orchard yang lebih lama hanya bisa digunakan untuk membelanjakan dana. Jika dompet kamu masih menampilkan dana di sana, gunakan opsi migrasinya untuk memindahkan dana ke Ironwood. Jumlah yang kamu pindahkan bersifat publik.

### Mengapa alamat yang mirip tampak sangat berbeda

Sebelum alamat terpadu ditulis sebagai teks, isinya melewati proses pengacakan bernama F4Jumble. Perubahan kecil pada isinya mengubah seluruh string. Itulah sebabnya kelima contoh tidak memiliki kesamaan setelah `u1`, meskipun receiver-nya sama.

Pengacakan ini tidak menyembunyikan apa pun. Siapa pun dapat mengurai alamat terpadu dan membaca receiver-nya. Jika kamu memberikan alamat yang berbagi receiver kepada dua orang, mereka dapat membandingkannya dan mengetahui bahwa keduanya milik kamu. Minta dompet kamu membuat alamat baru dengan receiver baru untuk setiap orang.

Untuk langkah-langkah penguraian, lihat [Validasi Alamat Terpadu (ZIP 316)](/zcash-tech/unified-addresses).

## Visual / Analogi

Bayangkan gantungan kunci dengan hingga tiga kunci, disegel di dalam kotak buram. Dari ukuran kotak, kamu bisa menebak berapa banyak kunci di dalamnya, tetapi tidak bisa melihat kunci yang mana. Dua kotak bisa tampak sangat berbeda, tetapi tetap memuat salinan kunci yang sama.

Kotak itu adalah alamat terpadu, dan kunci-kuncinya adalah receiver-nya.

## Kesalahan Umum

- **Menilai privasi dari awalan `u1`.** Alamat tersebut mungkin menyertakan receiver transparan, dan pembayaran ke receiver itu bersifat publik.
- **Menganggap string yang berbeda berarti dompet yang berbeda.** Alamat terpadu yang tampak tidak berkaitan bisa memuat receiver yang sama.
- **Mencari alamat Ironwood.** Ironwood menggunakan receiver Orchard di dalam alamat terpadu. Alamat `u1` tetap terlihat sama seperti sebelum peningkatan.

## Sumber

- [ZIP 316: Alamat Terpadu dan Viewing Key Terpadu](https://zips.z.cash/zip-0316)
- [ZIP 229: Format Transaksi Versi 6](https://zips.z.cash/zip-0229), tentang Ironwood dan format alamat
- [ZIP 326: Konsekuensi NU6.3 bagi Dompet](https://zips.z.cash/zip-0326) (Draf)
- [ZIP 219: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Chain Sapling](https://zips.z.cash/zip-0219) (Status draf, aktif di Mainnet sejak NU8)
- [Orchard catatan desain: Kunci dan alamat](https://zcash.github.io/orchard/design/keys.html)
- [Privasi Transaksi](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e) oleh Hanh Huynh Huu, 2022

## Halaman Terkait

- [Alamat Terpadu](/using-zcash/unified-addresses): cara menggunakan alamat terpadu sehari-hari.
- [Alamat Terpadu (teknis)](/zcash-tech/unified-addresses): cara formatnya dikodekan dan diperiksa.
- [Zcash Alamat](/zero-to-zero-knowledge/zcash-addresses): pengenalan jenis alamat untuk pemula.
- [Ironwood](/zcash-tech/ironwood): pool terlindungi utama saat ini dan alasan pembuatannya.
- [Pool Terlindungi](/using-zcash/shielded-pools): kegunaan setiap pool dan statusnya saat ini.
- [Orchard](/zcash-tech/orchard): protokol di balik receiver Orchard.
