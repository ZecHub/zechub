<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Pool Nilai 

## Ringkasan

- Zcash memiliki **lima pool nilai**: Transparan, Sprout, Sapling, Orchard, dan Ironwood.
- **Ironwood** adalah pool terlindungi terbaru. Pool ini aktif bersama NU6.3 pada 28 Juli 2026 di blok 3.428.143, dan nilai terlindungi baru masuk ke pool ini.
- **Orchard** hanya untuk pengeluaran: tidak ada nilai baru yang dapat masuk, dan dana yang sudah ada di dalamnya dapat dibelanjakan lalu dipindahkan ke Ironwood.
- **Sapling** (alamat yang diawali `zs`) masih diterima dan didukung secara luas.
- **Sprout** adalah pool terlindungi pertama dari tahun 2016. Dompet yang lebih baru berfokus pada Sapling dan Ironwood.
- Alamat **Transparan** (`t...`) berfungsi seperti Bitcoin: semuanya bersifat publik.
- Pemindahan nilai antar-pool bersifat publik dan dihitung oleh turnstile. Pembayaran yang paling privat tetap berada di dalam pool terlindungi.

## Apa itu pool nilai?

Zcash menyimpan dana dalam sistem pencatatan terpisah yang disebut **pool nilai**. Setiap pool memiliki aturan kriptografis dan karakteristik privasinya sendiri. Protokol melacak jumlah nilai di setiap pool dan memeriksa setiap perpindahan di antaranya, sehingga bug di satu pool tidak dapat menciptakan koin di pool lain.

| Pool | Privasi | Catatan |
| --- | --- | --- |
| Transparan | Tidak ada | Publik, seperti Bitcoin. Alamat diawali `t`. |
| Sprout | Terlindungi | Pool pertama, diluncurkan pada 28 Oktober 2016. |
| Sapling | Terlindungi | Diperkenalkan pada 28 Oktober 2018. Alamat diawali `zs`. |
| Orchard | Terlindungi | Diaktifkan pada 31 Mei 2022 bersama NU5. Hanya untuk pengeluaran setelah Ironwood. |
| Ironwood | Terlindungi | Diaktifkan pada 28 Juli 2026 bersama NU6.3. Tempat nilai terlindungi baru masuk. |

Kamu jarang perlu memilih pool sendiri. **Alamat terpadu** (`u1...`) menggabungkan beberapa penerima, dan dompetmu memilih pool yang tepat untuk setiap pembayaran.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Gbr. 1: Tiga pool terlindungi (Sprout, Sapling, dan Orchard) hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

## Pool-pool

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood diaktifkan pada 28 Juli 2026 di blok 3.428.143 sebagai bagian dari peningkatan jaringan NU6.3.

Pool ini dibuat karena kerentanan ditemukan pada sistem pembuktian Orchard pada Mei 2026. Tidak ada bukti bahwa kerentanan itu pernah dieksploitasi, tetapi celah tersebut berarti proof saja tidak dapat menunjukkan bahwa suplai terlindungi tetap terjamin. Alih-alih memperbaiki pool yang ada, jaringan membuat pool baru dengan sirkuit yang telah diperbaiki, lalu memindahkan nilai melewati turnstile yang menghitung setiap koin secara publik. Pencatatan ini memulihkan jaminan bahwa suplai terlindungi sepenuhnya memiliki dukungan.

Ironwood menggunakan kembali model Action Orchard dan proof Halo 2, sehingga cara kerjanya sama dalam penggunaan sehari-hari. Ada dua hal baru:

- Transaksi menggunakan format v6.
- Catatan Ironwood **dapat dipulihkan dengan komputasi kuantum** berdasarkan [ZIP 2005](https://zips.z.cash/zip-2005): catatan on-chain sebuah koin tetap dapat dipulihkan jika komputer kuantum di masa depan memecahkan kriptografi yang digunakan saat ini. Ini adalah jalur pemulihan, bukan ketahanan terhadap kuantum, dan tidak berlaku untuk pool yang lebih lama.

Kamu tidak memerlukan alamat baru. Lihat [Ironwood](/zcash-tech/ironwood) untuk mengetahui peningkatannya.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Gbr. 2: Pool Orchard hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

Orchard diaktifkan pada 31 Mei 2022 bersama peningkatan jaringan NU5. Pool ini memperkenalkan protokol terlindungi [](/zcash-tech/orchard) tanpa trusted setup, yang didasarkan pada **Actions**, bukan input dan output terlindungi yang terpisah. Pool ini kemudian menjadi pool utama yang digunakan alamat terpadu.

Sejak Ironwood diaktifkan, **Orchard hanya untuk pengeluaran**. Tidak ada nilai baru yang dapat masuk. Dana yang sudah ada di dalamnya tetap dapat dibelanjakan, dan dipindahkan ke Ironwood melalui turnstile. Dompet menangani pemindahan ini, dan sebagian besar dompet memungkinkanmu mengatur kecepatannya. Setiap pemindahan keluar dari Orchard menampilkan jumlahnya di blockchain, sehingga cara dompet membagi dan mengatur waktunya memengaruhi privasi.

Jika kamu memiliki dana Orchard, lihat [Ironwood](/zcash-tech/ironwood) untuk memahami dampak migrasi ini dalam praktik.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Gbr. 3: Pool Sapling hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

[Sapling](https://z.cash/upgrade/sapling) diperkenalkan pada 28 Oktober 2018. Teknologi ini membuat transaksi terlindungi cukup cepat untuk penggunaan sehari-hari, sedangkan transaksi Sprout lambat dan berat untuk dibuat.

Yang ditambahkan oleh Sapling:

- Pembuatan transaksi terlindungi yang jauh lebih cepat.
- Viewing key, sehingga kamu dapat menunjukkan aktivitas masuk dan keluar tanpa mengungkap spending key.
- Key terpisah yang memungkinkan dompet hardware menandatangani transaksi terlindungi.

Alamat Sapling diawali `zs`. Sapling tidak terpengaruh oleh status hanya untuk pengeluaran pada Orchard: pool ini tetap menerima dana dan didukung oleh dompet terlindungi.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Gbr. 4: Pool Sprout hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

Sprout adalah protokol privasi zero-knowledge terbuka dan tanpa izin yang pertama. Protokol ini diluncurkan pada 28 Oktober 2016, dan alamatnya diawali `zc`. Namanya menekankan bahwa perangkat lunaknya masih baru dan terus berkembang.

Sprout juga merupakan pool yang digunakan selama [periode penambangan dengan awal lambat](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), yang membentuk cara distribusi ZEC pada masa awal.

Seiring meningkatnya penggunaan transaksi terlindungi, Sprout terbukti lambat serta terbatas dalam hal privasi dan skalabilitas. Hal ini mendorong peningkatan Sapling. Jika kamu masih memiliki dana Sprout, pindahkan dana tersebut ke pool yang lebih baru menggunakan dompet yang mendukungnya.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparan</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Gbr. 5: Pool Transparan hingga 29 Oktober 2025, sebelum Ironwood diaktifkan

Pool transparan tidak memiliki privasi. Alamatnya diawali `t`, dan transaksinya berfungsi seperti transaksi Bitcoin: mendukung multisignature, alamat publik, serta semua pengirim, penerima, dan jumlah terlihat di blockchain.

Banyak exchange terpusat menggunakan alamat transparan untuk deposit dan penarikan ZEC, sehingga pembayaran yang menyentuh salah satu alamat tersebut bersifat publik di sisi itu. Transaksi terlindungi membutuhkan komputasi lebih besar untuk dibuat dibandingkan transaksi transparan. Karena itu, beberapa layanan masih memilih alamat transparan.

## Memindahkan nilai antar-pool

| Perpindahan | Nama | Privasi |
| --- | --- | --- |
| Terlindungi ke terlindungi | z ke z | Paling privat. Pengirim, penerima, dan jumlah tetap tersembunyi. |
| Terlindungi ke transparan | Membuka perlindungan | Jumlah dan penerima transparan terlihat on-chain. |
| Transparan ke terlindungi | Melindungi | Sisi transparan terlihat, begitu pula jumlah yang dipindahkan. |
| Transparan ke transparan | t ke t | Sepenuhnya publik. |

Untuk menjaga privasi yang kuat, simpan dana di pool terlindungi dan kirim dari pool terlindungi ke pool terlindungi kapan pun kamu bisa.

## Orchard ke Ironwood

Orchard tidak lagi menerima deposit baru, dan nilai yang sudah ada di dalamnya dipindahkan ke Ironwood melalui turnstile. Kamu dapat mengikuti jumlah totalnya di [ironwood.live](https://ironwood.live/).

Artinya bagimu:

1. **Aktivitas terlindungi baru** otomatis masuk ke Ironwood. Kamu tidak perlu melakukan apa pun.
2. **Dana Orchard yang sudah ada** perlu dimigrasikan. Dompet yang mendukung Ironwood akan melakukannya untukmu, biasanya secara bertahap.
3. **Sapling tidak terpengaruh.** Hanya Orchard yang ditutup untuk nilai baru.
4. **Turnstile menghitung setiap perpindahan**, sehingga dapat menunjukkan bahwa tidak ada koin yang diciptakan selama proses tersebut.

> **Catatan privasi.** Turnstile memublikasikan *jumlah* yang berpindah antar-pool beserta tinggi bloknya. Pengirim dan penerima tetap tersembunyi, tetapi jumlah yang khas dapat dikaitkan kembali kepadamu. Karena itu, dompet memigrasikan dana secara bertahap dengan menggunakan denominasi standar, alih-alih memindahkan saldo sekaligus dalam jumlah yang mudah dikenali. Biarkan dompetmu mengatur kecepatannya, dan pertimbangkan untuk menggunakan Tor atau VPN agar alamat IP-mu tidak dikaitkan dengan jumlah yang kamu pindahkan.

Lihat [Turnstile](/zcash-tech/the-turnstile) untuk mengetahui cara kerja pencatatan ini.

## Kesalahan umum

- **Mengirim dari alamat t ke alamat t.** Transaksi ini sepenuhnya publik. Lindungi dana terlebih dahulu.
- **Mengira Orchard masih menerima dana.** Pool ini hanya untuk pengeluaran sejak 28 Juli 2026. Nilai dapat keluar, tetapi tidak ada nilai baru yang dapat masuk.
- **Keliru membedakan Sapling dan alamat terpadu.** Alamat Sapling diawali `zs`. Alamat terpadu diawali `u1` dan menggabungkan beberapa penerima, sehingga pool tempat pembayaranmu masuk bergantung pada penerima yang tercakup dalam alamat tersebut.
- **Membiarkan dana di Sprout.** Pindahkan dana itu ke pool yang lebih baru.
- **Mengira migrasi tidak terlihat.** Jumlah yang melewati turnstile bersifat publik, meskipun pengirim dan penerima tidak terlihat.
- **Mengira proses perlindungan sepenuhnya privat.** Tindakan melindungi dana terlihat on-chain. Aktivitas berikutnya di dalam pool terlindungi tidak terlihat.

## Halaman terkait

- [Ironwood](/zcash-tech/ironwood): peningkatan yang membuat pool terbaru
- [Turnstile](/zcash-tech/the-turnstile): cara audit perpindahan nilai antar-pool
- [Dompet](/using-zcash/wallets): dompet yang mendukung setiap pool
- [Transaksi](/using-zcash/transactions): cara mengirim transaksi terlindungi
- [Membeli ZEC](/using-zcash/buying-zec): mendapatkan ZEC sebelum menggunakannya di pool
- [zk-SNARKs](/zcash-tech/zk-snarks): kriptografi di balik pool terlindungi
- [Dasar-dasar Zcash](/start-here/what-is-zec-and-zcash): latar belakang tentang privasi Zcash
