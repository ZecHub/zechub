# Zero to Zero Knowledge: Transaksi Transparan vs Terlindungi & Alamat Terpadu

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash memiliki dua jenis transaksi, transparan dan terlindungi, serta cara untuk menggabungkan alamatnya, yaitu Alamat Terpadu. Halaman ini menjelaskan perbedaannya, cara membuat Alamat Terpadu, dan hal yang perlu diperhatikan pada dompet.

## Transaksi transparan dan terlindungi

| | Transparan | Terlindungi |
|---|---|---|
| Alamat | Alamat-t (Base58Check) | Alamat untuk pool terlindungi (Sapling, Orchard, dan pool berikutnya) |
| Informasi publik | Pengirim, penerima, dan jumlah, seperti pada Bitcoin | Tidak ada selain proof bahwa transaksi tersebut valid |
| Cara kerja privasi | Tidak ada | Proof zero-knowledge |

"Transaksi terlindungi" berarti transaksi apa pun yang alamatnya termasuk dalam pool terlindungi. Memindahkan nilai antar-pool dapat mengungkapkan jumlahnya kepada pengamat dari luar. Karena itu, saldo pool dilacak (lihat [turnstile](/zcash-tech/the-turnstile)).

## Jenis alamat

| Jenis | Pengodean | Catatan |
|---|---|---|
| Transparan | Base58Check | Publik, seperti Bitcoin |
| Sapling | Bech32 | Terlindungi |
| Alamat Terpadu (UA) | Bech32m | Menggabungkan beberapa penerima dalam satu alamat |

Setiap jenis lebih panjang daripada jenis sebelumnya, sehingga kode QR juga semakin besar.

## Cara kerja Alamat Terpadu

UA adalah satu alamat yang memuat satu penerima untuk setiap pool yang didukung pemiliknya. Dompet pengirim memilih penerima terbaik yang dapat digunakan, sehingga pengirim tidak perlu memilih pool.

Di balik layar (ZIP 316):

- Setiap penerima dikodekan sebagai **typecode**, **panjang**, dan **data alamat**.
- Typecode-nya adalah: `0x00` transparan (P2PKH), `0x01` transparan (P2SH), `0x02` Sapling, `0x03` Orchard.
- Penerima-penerima tersebut digabungkan, lalu dikodekan dengan Bech32m.
- UA harus memuat setidaknya satu penerima terlindungi agar privasi selalu tersedia. Alamat Sprout tidak dapat menjadi bagian dari UA.

Spesifikasi lengkap: [ZIP 316: Alamat Terpadu](https://zips.z.cash/zip-0316). Lihat juga [Alamat terpadu](/zcash-tech/unified-addresses).

## Alasan Alamat Terpadu penting

- **Lebih sederhana bagi exchange dan pedagang.** Satu alamat dapat menerima deposit terlindungi dengan aman tanpa alur terpisah untuk setiap pool.
- **Siap menghadapi masa depan.** Pool baru dapat ditambahkan sebagai penerima baru tanpa mengganggu dompet yang sudah ada atau membuat alamat yang sudah digunakan orang menjadi tidak valid.
- **Terlindungi secara default.** Karena setiap UA memuat penerima terlindungi, penggunaannya mengarahkan nilai ke pool terlindungi.

## Orchard dan Actions

Pool Orchard memperkenalkan **Actions**. Sebuah Action menggabungkan hal yang sebelumnya ditangani Sapling sebagai Spend dan Output terpisah menjadi satu komitmen nilai. Ada dua manfaat:

- Semua Action dalam sebuah transaksi menggunakan **anchor tunggal**, sehingga mengurangi kebocoran metadata.
- Struktur yang digabungkan memungkinkan sistem proof Halo 2 dioptimalkan.

Daira-Emma Hopwood menjelaskan posisi Anchor dalam [Penjelasan tentang Keamanan Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Sejak peningkatan NU6.3, pool Orchard ditutup untuk aliran dana masuk baru dan dompet dapat memindahkan dana ke pool Ironwood. Untuk mengetahui status setiap pool, lihat [Pool terlindungi](/using-zcash/shielded-pools).

## Saldo nilai dan privasi

Dalam beberapa kasus, seperti transaksi antar-pool, jumlahnya mungkin terlihat oleh pengamat dari luar. Setiap pool memiliki saldo nilai yang dibentuk dari komitmen homomorfik, yang membuktikan total nilai dalam pool dan mencegah pemalsuan. Lihat [ZIP 209: Melarang Saldo Pool Nilai Rantai di Luar Rentang](https://zips.z.cash/zip-0209).

## Memilih dompet

Pilih dompet yang terus dipelihara dan menunjukkan informasi yang akan diungkapkan oleh transaksi sebelum Anda mengirimkannya. Perbandingan dompet di halaman [Dompet](/wallets) mencantumkan dompet yang masih dipelihara dan yang mendukung pool terbaru. Dompet yang tidak lagi dipelihara tidak dapat mengikuti peningkatan jaringan dan sebaiknya tidak digunakan untuk dana baru.

## Bacaan lebih lanjut

- [Alamat terpadu](/zcash-tech/unified-addresses)
- [Pool terlindungi](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): seri lengkap
