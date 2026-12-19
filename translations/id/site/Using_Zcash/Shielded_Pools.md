<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Pool Nilai Zcash

## Ringkasan

- Zcash memiliki **lima pool nilai**: Transparan, Sprout, Sapling, Orchard, dan Ironwood.
- **Ironwood** adalah pool terlindungi terbaru. Pool ini diaktifkan bersama NU6.3 pada 28 Juli 2026 di blok 3.428.143, dan nilai terlindungi yang baru masuk ke sana.
- **Orchard** hanya untuk pengeluaran: nilai baru tidak dapat masuk ke dalamnya, dan dana yang sudah ada di sana dapat dibelanjakan dan dipindahkan ke Ironwood.
- **Sapling** (alamat yang diawali `zs`) masih diterima dan didukung secara luas.
- **Sprout** adalah pool terlindungi pertama dari tahun 2016. Dompet yang lebih baru berfokus pada Sapling dan Ironwood.
- Alamat **Transparan** (`t...`) berfungsi seperti Bitcoin: semuanya bersifat publik.
- Pemindahan nilai antar-pool bersifat publik dan dihitung oleh turnstile. Pembayaran yang paling menjaga privasi tetap berada di dalam pool terlindungi.

## Apa itu pool nilai?

Zcash menyimpan dana dalam sistem pembukuan terpisah yang disebut **pool nilai**. Setiap pool memiliki aturan kriptografi dan properti privasinya sendiri. Protokol melacak jumlah nilai di setiap pool dan memeriksa setiap pemindahan di antaranya, sehingga bug di satu pool tidak dapat menciptakan koin di pool lain.

| Pool | Privasi | Catatan |
| --- | --- | --- |
| Transparan | Tidak ada | Bersifat publik, seperti Bitcoin. Alamat diawali `t`. |
| Sprout | Terlindungi | Pool pertama, diluncurkan pada 28 Oktober 2016. |
| Sapling | Terlindungi | Diperkenalkan pada 28 Oktober 2018. Alamat diawali `zs`. |
| Orchard | Terlindungi | Diaktifkan pada 31 Mei 2022 bersama NU5. Hanya untuk pengeluaran setelah Ironwood. |
| Ironwood | Terlindungi | Diaktifkan pada 28 Juli 2026 bersama NU6.3. Tempat nilai terlindungi yang baru masuk. |

Kamu jarang perlu memilih pool sendiri. **Alamat terpadu** (`u1...`) menggabungkan beberapa receiver, dan dompetmu memilih pool yang tepat untuk setiap pembayaran.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Gbr. 1: Tiga pool terlindungi (Sprout, Sapling, dan Orchard) hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

## Pool-pool

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood diaktifkan pada 28 Juli 2026 di blok 3.428.143 sebagai bagian dari peningkatan jaringan NU6.3.

Pool ini dibuat setelah kerentanan ditemukan dalam sistem pembuktian Orchard pada Mei 2026. Tidak ada bukti bahwa kerentanan tersebut pernah dieksploitasi, tetapi celah itu berarti proof saja tidak dapat menunjukkan bahwa suplai terlindungi memiliki dukungan yang valid. Alih-alih memperbaiki pool yang ada, jaringan membuat pool baru dengan sirkuit yang telah diperbaiki dan memindahkan nilai melewati turnstile yang menghitung setiap koin secara publik. Pembukuan ini memulihkan jaminan bahwa suplai terlindungi sepenuhnya didukung.

Ironwood menggunakan kembali model Action milik Orchard dan proof Halo 2, sehingga cara kerjanya dalam penggunaan sehari-hari tetap sama. Ada dua hal baru:

- Transaksi menggunakan format v6.
- Catatan Ironwood **dapat dipulihkan secara kuantum** berdasarkan [ZIP 2005](https://zips.z.cash/zip-2005): catatan on-chain sebuah koin tetap dapat dipulihkan jika komputer kuantum di masa depan memecahkan kriptografi yang digunakan saat ini. Ini adalah jalur pemulihan, bukan ketahanan terhadap kuantum, dan tidak berlaku untuk pool yang lebih lama.

Kamu tidak perlu alamat baru. Lihat [Ironwood](/zcash-tech/ironwood) untuk mengetahui peningkatan itu sendiri.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Gbr. 2: Pool Orchard hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

Orchard diaktifkan pada 31 Mei 2022 bersama peningkatan jaringan NU5. Pool ini memperkenalkan protokol terlindungi tanpa trusted setup, yang menggunakan **Action** alih-alih input dan output terlindungi yang terpisah, dan menjadi pool utama yang digunakan oleh alamat terpadu.

Sejak Ironwood diaktifkan, **Orchard hanya untuk pengeluaran**. Nilai baru tidak dapat masuk ke dalamnya. Dana yang sudah ada di sana masih dapat dibelanjakan, dan dipindahkan ke Ironwood melalui turnstile. Dompet menangani pemindahan ini, dan sebagian besar dompet memungkinkanmu mengatur kecepatannya. Jumlah setiap pemindahan keluar dari Orchard ditampilkan di blockchain, jadi cara dompet membagi dan mengatur waktu pemindahan berdampak pada privasi.

Jika kamu memiliki dana Orchard, lihat [Ironwood](/zcash-tech/ironwood) untuk mengetahui dampak migrasi dalam praktik.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Gbr. 3: Pool Sapling hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

[Sapling](https://z.cash/upgrade/sapling) diperkenalkan pada 28 Oktober 2018. Pool ini membuat transaksi terlindungi cukup cepat untuk penggunaan sehari-hari, sedangkan transaksi Sprout lambat dan membutuhkan banyak sumber daya untuk dibuat.

Hal yang ditambahkan Sapling:

- Pembuatan transaksi terlindungi yang jauh lebih cepat.
- Viewing key, sehingga kamu dapat menunjukkan aktivitas masuk dan keluar tanpa membuka spending key.
- Key terpisah yang memungkinkan dompet perangkat keras menandatangani transaksi terlindungi.

Alamat Sapling diawali `zs`. Sapling tidak terdampak oleh Orchard yang hanya untuk pengeluaran: pool ini masih menerima dana, dan dompet terlindungi mendukungnya.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Gbr. 4: Pool Sprout hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

Sprout adalah protokol privasi zero-knowledge terbuka dan tanpa izin pertama. Protokol ini diluncurkan pada 28 Oktober 2016, dan alamatnya diawali `zc`. Nama tersebut menekankan bahwa perangkat lunaknya masih baru dan terus berkembang.

Sprout juga merupakan pool yang digunakan selama [periode awal penambangan](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) yang membentuk distribusi awal ZEC.

Seiring meningkatnya penggunaan fitur terlindungi, Sprout terbukti lambat serta memiliki keterbatasan dalam privasi dan skalabilitas, sehingga memicu peningkatan Sapling. Jika kamu masih memiliki dana Sprout, pindahkan dana tersebut ke pool yang lebih baru menggunakan dompet yang mendukungnya.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparan</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Gbr. 5: Pool Transparan hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

Pool transparan tidak menjaga privasi. Alamatnya diawali `t`, dan transaksinya berfungsi seperti transaksi Bitcoin: mendukung multisignature, alamatnya publik, dan setiap pengirim, penerima, serta jumlahnya terlihat di blockchain.

Banyak exchange terpusat menggunakan alamat transparan untuk setoran dan penarikan ZEC, sehingga pembayaran yang melibatkan salah satu alamat tersebut bersifat publik di sisi itu. Pembuatan transaksi terlindungi membutuhkan komputasi lebih banyak daripada transaksi transparan. Itulah sebabnya beberapa layanan masih memilih alamat transparan.

## Memindahkan nilai antar-pool

| Pemindahan | Nama | Privasi |
| --- | --- | --- |
| Terlindungi ke terlindungi | z ke z | Paling menjaga privasi. Pengirim, penerima, dan jumlahnya tetap tersembunyi. |
| Terlindungi ke transparan | Membuka perlindungan | Jumlah dan penerima transparan terlihat on-chain. |
| Transparan ke terlindungi | Melindungi | Sisi transparan terlihat, begitu pula jumlah yang dipindahkan. |
| Transparan ke transparan | t ke t | Sepenuhnya publik. |

Agar privasi tetap kuat, simpan dana di pool terlindungi dan kirim dari pool terlindungi ke pool terlindungi kapan pun kamu bisa.

## Orchard ke Ironwood

Orchard tidak menerima setoran baru, dan nilai yang sudah ada di dalamnya dipindahkan ke Ironwood melalui turnstile. Kamu dapat mengikuti jumlah totalnya di [ironwood.live](https://ironwood.live/).

Dampaknya untuk kamu:

1. **Aktivitas terlindungi yang baru** otomatis masuk ke Ironwood. Kamu tidak perlu melakukan apa pun.
2. **Dana Orchard yang sudah ada** perlu dimigrasikan. Dompet yang mendukung Ironwood akan melakukannya untukmu, biasanya secara bertahap.
3. **Sapling tidak terdampak.** Hanya Orchard yang tidak lagi menerima setoran.
4. **Turnstile menghitung setiap perpindahan**, yang menunjukkan bahwa tidak ada koin yang diciptakan selama proses tersebut.

> **Catatan tentang privasi.** Turnstile memublikasikan *jumlah* yang berpindah antar-pool, beserta ketinggian bloknya. Pengirim dan penerima tetap tersembunyi, tetapi jumlah yang unik dapat dihubungkan kembali kepadamu. Karena itu, dompet memigrasikan dana secara bertahap menggunakan denominasi standar alih-alih memindahkan saldo sekaligus dalam satu jumlah yang mudah dikenali. Biarkan dompetmu mengatur kecepatannya, dan pertimbangkan Tor atau VPN agar alamat IP-mu tidak dikaitkan dengan jumlah yang kamu pindahkan.

Lihat [Turnstile](/zcash-tech/the-turnstile) untuk mengetahui cara kerja pembukuannya.

## Kesalahan umum

- **Mengirim dari alamat t ke alamat t.** Transaksi ini sepenuhnya publik. Lindungi dana terlebih dahulu.
- **Mengira Orchard masih menerima dana.** Pool ini hanya untuk pengeluaran sejak 28 Juli 2026. Nilai dapat keluar, tetapi tidak ada nilai baru yang dapat masuk.
- **Tertukar antara Sapling dan alamat terpadu.** Alamat Sapling diawali `zs`. Alamat terpadu diawali `u1` dan menggabungkan beberapa receiver, sehingga pool tempat pembayaranmu masuk bergantung pada receiver yang disertakan alamat tersebut.
- **Membiarkan dana di Sprout.** Pindahkan dana tersebut ke pool yang lebih baru.
- **Mengira migrasi tidak terlihat.** Jumlah yang melewati turnstile bersifat publik, meskipun pengirim dan penerima tidak terlihat.
- **Mengira proses melindungi dana sepenuhnya menjaga privasi.** Proses melindungi dana terlihat on-chain. Aktivitas setelahnya di dalam pool terlindungi tidak terlihat.

## Halaman terkait

- [Ironwood](/zcash-tech/ironwood): peningkatan yang membuat pool terbaru
- [Turnstile](/zcash-tech/the-turnstile): cara audit pemindahan nilai antar-pool
- [Dompet](/using-zcash/wallets): dompet mana yang mendukung pool tertentu
- [Transaksi](/using-zcash/transactions): cara mengirim transaksi terlindungi
- [Membeli ZEC](/using-zcash/buying-zec): mendapatkan ZEC sebelum menggunakannya di pool
- [zk-SNARKs](/zcash-tech/zk-snarks): kriptografi di balik pool terlindungi
- [Zcash Dasar](/start-here/what-is-zec-and-zcash): latar belakang tentang privasi Zcash
