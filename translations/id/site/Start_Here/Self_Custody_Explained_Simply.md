<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Penitipan Mandiri, Dijelaskan dengan Sederhana

## Ringkasan

- **Penitipan mandiri** berarti kamu memegang kunci dompet ZEC milikmu, tanpa exchange atau perusahaan sebagai perantara.
- **Frasa pemulihan**, biasanya terdiri dari 24 kata, *adalah* dompetmu. Ponselmu hanya jendela untuk mengaksesnya.
- Catat dua hal: **frasa pemulihan** dan **tinggi blok saat dompet dibuat**. Simpan keduanya secara luring.
- Tidak ada yang bisa mengatur ulang seed-mu. Jika kamu kehilangan seed dan perangkatmu, dananya hilang. Jika orang lain mendapatkannya, dana itu menjadi miliknya.
- Penitipan mandiri saja tidak membuat ZEC menjadi privat. Pilih dompet yang **mendukung ZEC terlindungi**.

---

## Untuk siapa panduan ini

- Siapa pun yang baru pertama kali memindahkan ZEC dari exchange
- Pengguna dompet baru yang baru saja diperlihatkan 24 kata dan diberi tahu untuk "mencadangkannya"
- Siapa pun yang sedang memilih antara dompet ponsel, dompet hardware, atau menyimpan dana di exchange

<br/>

## Siapa yang memegang kuncinya?

Pada awal 2019, 115.000 orang menyadari bahwa crypto mereka ternyata bukan benar-benar milik mereka.

Gerald Cotten, pendiri QuadrigaCX, meninggal di India. Kabarnya, hanya dia yang memiliki akses ke dompet dingin exchange tersebut. Ketika pelanggan mencoba menarik uang mereka, muncul masalah: tidak ada orang lain yang bisa mengaksesnya.

Sekitar C$250 juta menjadi utang. Pada akhirnya, dompet-dompet itu diketahui kosong, karena dananya sudah ditarik berbulan-bulan sebelum kematiannya.

Hal yang meresahkan bukan hanya bahwa sebuah exchange bangkrut. Ribuan orang telah memercayakan kunci uang mereka kepada orang lain.

Zcash menghabiskan sepuluh tahun untuk memastikan tidak ada yang bisa melihat uangmu. Semua itu tidak ada artinya jika orang lain yang mengendalikannya.

<br/>

## Arti penitipan mandiri

Saat ZEC milikmu berada di exchange, exchange itulah yang memegang kuncinya. Kamu hanya memiliki saldo akun dan sebuah janji. Jika exchange membekukan penarikan, diretas, atau tutup, aksesmu bergantung pada mereka.

Dengan penitipan mandiri, kuncinya tersimpan di dompet yang kamu kendalikan. Tidak ada yang bisa membekukan danamu atau memblokir pembayaran.

Hal ini juga penting untuk privasi. Saldo di exchange biasanya transparan dan terhubung dengan identitasmu, jadi privasi terlindungi baru dimulai setelah ZEC milikmu berada di dompet terlindungi yang kamu kendalikan. Lihat [Zcash, Dijelaskan dengan Sederhana](/start-here/shielded-zcash-explained-simply).

Konsekuensinya adalah tanggung jawab. Tanpa perusahaan sebagai perantara, tidak ada tombol "lupa kata sandi".

<br/>

## Pilih konsekuensinya

Setiap cara menyimpan ZEC bisa gagal. Pahami cara masing-masing bisa gagal sebelum memilih.

| Opsi | Kelebihan | Kekurangan |
|---|---|---|
| **Exchange** (custodial) | Mudah untuk membeli dan menjual. Ada pengaturan ulang kata sandi dan dukungan | Bukan penitipan mandiri. Exchange dapat membekukan, kehilangan, atau menyalahgunakan dana. Biasanya transparan dan terhubung dengan identitasmu |
| **Hot wallet** (phone or computer app) | Gratis dan cepat disiapkan. Cocok untuk pembayaran terlindungi sehari-hari | Keamanannya hanya sebaik perangkatnya. Malware, pencurian, atau ponsel hilang tanpa cadangan dapat membuatmu kehilangan semuanya |
| **Hardware wallet** (cold) | Kunci tidak pernah menyentuh perangkat yang terhubung ke internet. Cocok untuk tabungan dalam jumlah besar | Berbayar. Perlu langkah penyiapan tambahan. Banyak model hanya mendukung ZEC transparan |

Dalam penitipan mandiri, kegagalan yang paling umum adalah frasa pemulihan yang hilang, frasa pemulihan yang dicuri, dan situs phishing yang memintamu "memverifikasi" kata-katamu. Semua bagian di bawah ini membahas cara menghindari ketiga hal tersebut.

<br/>

## Frasa pemulihan adalah dompetmu

Saat membuat dompet, kamu akan melihat **frasa pemulihan**, yang juga disebut frasa pemulihan. Di sebagian besar dompet Zcash, frasa ini terdiri dari 24 kata, sementara beberapa dompet menggunakan 12 kata. Setiap kunci dan alamat di dompetmu berasal dari kata-kata tersebut.

Itulah sebabnya ponselmu sebenarnya bukan dompetmu. Jika ponsel rusak, kamu bisa memasang dompet di perangkat baru, memasukkan kata-kata yang sama, dan danamu akan kembali. Jika orang lain memasukkan kata-katamu, dana itu akan menjadi miliknya.

Untuk mengetahui bagaimana kata-kata itu menjadi kunci, baca [Frasa Seed Mnemonik](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## Hal yang perlu dicatat

| Catat | Alasannya |
|---|---|
| **Frasa pemulihan**, sesuai urutan dan ejaan persisnya | Memulihkan danamu di dompet apa pun yang kompatibel |
| **Tinggi blok saat dompet dibuat**, yaitu tinggi blok ketika dompet dibuat | Memberi tahu dompet yang dipulihkan dari mana harus mulai memindai. Tanpanya, proses pemulihan bisa jauh lebih lama |
| **Aplikasi dompet yang kamu gunakan** | Membantu jika kamu perlu memulihkan dompet di aplikasi yang sama atau jika dompet memerlukan metode pemulihan khusus |

Dompet Zcash harus memindai blockchain untuk menemukan pembayaran terlindungimu. Itulah sebabnya tinggi blok saat dompet dibuat penting. Banyak dompet menampilkannya di samping frasa pemulihan. Jika kamu tidak memilikinya, perkiraan yang lebih awal akan lebih lambat, tetapi lebih aman daripada menebak terlalu belakangan.

<br/>

## Cara mencadangkannya

**Lakukan:**

- Tulis dengan tangan di kertas atau cetak pada logam.
- Simpan salinan di **dua tempat aman yang terpisah**, agar satu kebakaran, banjir, atau kepindahan tidak merusak keduanya.
- Periksa setiap kata saat dompet memintamu mengonfirmasinya.
- Jika ingin menguji cadanganmu, pulihkan di perangkat yang sudah kamu percaya, dan lakukan hanya saat dompet menyimpan dana dalam jumlah kecil.

**Jangan lakukan:**

- Memotretnya atau mengambil tangkapan layar.
- Menyimpannya di catatan cloud, email, aplikasi obrolan, atau dokumen di komputer.
- Mengetikkannya di situs web, formulir, atau "pemeriksa dompet" apa pun.
- Membagikannya kepada siapa pun. Staf dukungan, moderator, dan developer resmi **tidak akan pernah** memintanya. Setiap permintaan frasa pemulihan adalah penipuan.
- Mengabaikan tinggi blok saat dompet dibuat. Pemulihan tetap bisa dilakukan, tetapi prosesnya bisa jauh lebih lama.

<br/>

## Dompet terlindungi yang kompatibel dengan hardware

Tidak semua dompet dapat menyimpan ZEC terlindungi, dan hal ini paling penting untuk dompet hardware. Per Desember 2026, daftar dompet ZecHub [](/using-zcash/wallets) menunjukkan Trezor dan SafePal, serta aplikasi multi-koin seperti Trust Wallet, Exodus, dan Coinomi, hanya mendukung ZEC transparan. Keystone mendukung ZEC terlindungi jika dipasangkan dengan dompet terlindungi seperti Zodl, dan Ledger mendukungnya melalui Ledger Wallet Desktop. Dukungan dapat berubah, jadi periksa baris **Pools** pada daftar dompet sebelum memilih, dan cari **Ironwood**.

Untuk konfigurasi hardware, lihat [Keystone dengan Zodl](/guides/keystone-zashi), [Ledger ZEC terlindungi](/guides/ledger-shielded-zec), dan [Penandatanganan dingin terlindungi](/zcash-tech/shielded-cold-signing).

<br/>

## Hal yang tidak tercakup oleh cadangan

- **Viewing key bukan cadangan.** Viewing key dapat menampilkan saldo dan riwayatmu, tetapi tidak dapat digunakan untuk membelanjakan dana. Lihat [Viewing Key](/zcash-tech/viewing-keys).
- **Dompet lama mungkin memerlukan metode pemulihan khusus.** Ini termasuk berkas `wallet.dat` dan konfigurasi Sprout atau Sapling lama. Lihat [Memulihkan Dana](/using-zcash/recovering-funds).

<br/>

## Jika terjadi masalah

- **Ponsel hilang atau rusak:** pasang dompet di perangkat baru, pulihkan menggunakan frasa pemulihan, lalu masukkan tinggi blok saat dompet dibuat. Jika ada orang yang mungkin bisa mengakses ponsel lama, pindahkan danamu ke dompet baru dengan seed baru.
- **Seed mungkin telah dilihat atau disalin:** anggap seed itu telah dicuri. Segera buat dompet baru dengan seed baru dan pindahkan semua dana ke sana.
- **Seed hilang, tetapi ponsel masih ada:** buka dompet dan catat kembali seed sekarang, selagi masih bisa. Jika aplikasi tidak dapat menampilkannya, buat dompet baru, cadangkan dengan benar, lalu pindahkan danamu ke sana.
- **Keduanya hilang:** dana tidak dapat dipulihkan oleh siapa pun.

<br/>

## Praktikkan

1. Pilih dompet dari [daftar dompet](/using-zcash/wallets) yang bersifat kustodial mandiri dan mendukung Ironwood.
2. Tulis frasa pemulihan dan tinggi blok saat dompet dibuat dengan tangan, lalu simpan dua salinannya di tempat terpisah.
3. Kirim dana dalam jumlah kecil terlebih dahulu, lalu pindahkan sisa ZEC milikmu dari exchange ke alamat terlindungimu.

<br/>

## Sumber

- [NPR: Misteri Crypto: Dompet Quadriga Kosong, Nasib $137 Juta Dipertanyakan (Mar 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: Kematian pendiri QuadrigaCX dan dana yang hilang (Feb 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Halaman terkait

- [Zcash, Dijelaskan dengan Sederhana](/start-here/shielded-zcash-explained-simply)
- [Dompet](/using-zcash/wallets)
- [Frasa Seed Mnemonik](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Memulihkan Dana](/using-zcash/recovering-funds)
- [Viewing Key](/zcash-tech/viewing-keys)
- [Penandatanganan dingin terlindungi](/zcash-tech/shielded-cold-signing)
