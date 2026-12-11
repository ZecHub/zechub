<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Terlindungi, Dijelaskan dengan Sederhana

## Ringkasan

- Di blockchain transparan, siapa pun bisa mencari alamat, melihat saldonya, dan melacak aliran dananya. Zcash terlindungi menyembunyikan **pengirim, penerima, dan jumlah**, sementara jaringan tetap bisa memeriksa bahwa setiap pembayaran valid.
- Alamatmu menunjukkan sisi mana yang kamu gunakan: `t` bersifat publik, sedangkan `u1` dan `zs` terlindungi.
- ZEC terlindungi tersimpan di dalam **pool**. Saat ini, pool utamanya adalah **Ironwood**. Orchard hanya bisa digunakan untuk membelanjakan dana, dan dananya sedang dipindahkan ke Ironwood.
- Kamu tidak perlu memilih pool. Bagikan alamat terpadu (`u1...`), lalu dompetmu akan mengurus sisanya.
- ZEC dari exchange sering kali tiba dalam bentuk transparan. **Lindungi sebelum membelanjakannya.**
- Biayanya kecil, ditetapkan untuk setiap tindakan, dan terlihat oleh semua orang, bahkan dalam pembayaran yang sepenuhnya terlindungi.

---

## Untuk siapa panduan ini

- Pemegang ZEC baru yang ingin tahu apakah dana mereka bersifat privat
- Siapa pun yang menarik ZEC dari exchange dan tidak yakin apa yang terjadi dengan privasinya
- Penulis dan moderator yang membutuhkan satu halaman untuk dibagikan sebelum mengarahkan orang ke halaman yang lebih mendalam

<br/>

## Arti "terlindungi"

Setiap transaksi di blockchain transparan meninggalkan catatan publik. Siapa pun bisa mencari alamat, melihat jumlah dana yang dimilikinya, dan melacak asal dana serta tujuannya. Catatan itu tetap bersifat publik lama setelah pembayaran selesai.

Zcash memberimu pilihan. ZEC **transparan** bekerja seperti Bitcoin, dan siapa pun yang memiliki block explorer bisa melacaknya. ZEC **terlindungi** menyembunyikan pengirim, penerima, dan jumlah dari pandangan publik.

Jaringan tetap perlu mengetahui dua hal: pengirim benar-benar memiliki dana tersebut, dan dana itu tidak dibelanjakan dua kali. Zcash memeriksanya dengan [zero-knowledge proofs](/zcash-tech/zk-snarks). Setiap pembayaran terlindungi membawa proof bahwa pembayaran itu mengikuti aturan, dan jaringan memverifikasi proof tersebut tanpa melihat isi pembayaran. Privasi ini bukan berasal dari mixer atau layanan pihak ketiga. Privasi ini dibangun ke dalam protokol.

<br/>

## Alamatmu menunjukkan sisi mana yang kamu gunakan

| Awalan alamat | Jenis alamat | Privat? |
|---|---|---|
| `u1` | Alamat terpadu. Satu alamat yang bisa memuat beberapa receiver, termasuk receiver terlindungi | Ya, jika dibayar dari saldo terlindungi |
| `zs` | Alamat terlindungi Sapling | Ya |
| `t` | Alamat transparan | Tidak. Bekerja seperti Bitcoin |
| `tex1` | Alamat exchange transparan (TEX), digunakan oleh beberapa exchange untuk menerima deposit | Tidak. Pembayaran ke alamat ini bersifat publik |

Bagikan alamat terpadu kapan pun kamu bisa. Dompet yang membayar ke alamat itu akan memilih receiver terbaik yang didukungnya, sehingga kamu tidak perlu memikirkan pool.

Untuk informasi selengkapnya, lihat [Alamat Terpadu](/using-zcash/unified-addresses), [alamat TEX](/using-zcash/transparent-exchange-addresses), dan [Siapa yang bisa melihat Zcash payment milikmu?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Tempat ZEC terlindungi tersimpan: pool

Zcash menyimpan dana dalam **value pool** yang terpisah. Setiap pool memiliki kriptografinya sendiri, dan jaringan melacak jumlah nilai yang tersimpan di masing-masing pool.

| Pool | Status | Artinya bagimu |
|---|---|---|
| **Ironwood** | Pool terlindungi utama saat ini, aktif sejak 28 Juli 2026 (NU6.3) | Tempat ZEC terlindungi yang baru masuk. Dompet saat ini menggunakannya secara otomatis |
| **Orchard** | Hanya bisa digunakan untuk membelanjakan dana sejak Ironwood | Dana bisa keluar, tetapi tidak ada dana baru yang bisa masuk. Pindahkan ke Ironwood melalui alur migrasi di dompetmu |
| **Sapling** | Masih aktif | Alamat `zs` masih bisa digunakan dan banyak dompet masih mendukungnya |
| **Sprout** | Sudah dihentikan | Pool pertama yang dibuat pada 2016. Sejak NU7, dana Sprout tidak bisa lagi dipindahkan di Mainnet |
| **Transparan** | Aktif | Bersifat publik, seperti Bitcoin |

Mengapa pool baru? Pada Mei 2026, seorang peneliti menemukan celah dalam sistem proof milik Orchard. Tidak ada bukti bahwa celah itu pernah digunakan, tetapi jaringan tetap membangun Ironwood dengan sirkuit yang sudah diperbaiki. Setiap koin yang berpindah ke Ironwood melewati titik pemeriksaan publik yang disebut turnstile, sehingga siapa pun bisa memastikan bahwa tidak ada ZEC yang dipalsukan.

Untuk gambaran lengkap, lihat [Zcash Value Pools](/using-zcash/shielded-pools) dan [Ironwood](/zcash-tech/ironwood).

<br/>

## Cara membuat ZEC milikmu terlindungi

**Jika exchange-mu mendukung penarikan terlindungi:** tarik langsung ke alamat `u1` di dompetmu. ZEC milikmu akan tiba dalam keadaan terlindungi.

**Jika exchange-mu hanya mengirim ke alamat transparan:** tarik ke alamat transparan di dompetmu, lalu lindungi dananya. Dompet seperti [ZODL](https://zodl.com) dan [Zingo!](https://www.zingolabs.org/) bisa melindungi dana transparan yang masuk, beberapa di antaranya secara otomatis. Lakukan ini sebelum membelanjakan apa pun.

**Jika kamu masih menyimpan dana di Orchard:** gunakan fitur migrasi bawaan dompetmu untuk memindahkannya ke Ironwood.

Untuk memeriksa exchange mana yang mendukung jenis alamat tertentu, lihat [Exchange Kustodial](/using-zcash/custodial-exchanges). Untuk video panduan langkah demi langkah, lihat [Menggunakan ZEC secara privat](/guides/using-zec-privately). Jika kamu memulihkan dompet lama, lihat [Memulihkan Dana](/using-zcash/recovering-funds).

<br/>

## Penjelasan sederhana tentang biaya

Biaya Zcash tidak bergantung pada jumlah yang kamu kirim. Biaya bergantung pada jumlah bagian, yang disebut **tindakan logis**, dalam sebuah transaksi. Aturan ini berasal dari [ZIP 317](https://zips.z.cash/zip-0317).

Sejak blok 3.590.000 (19 November 2026), biayanya adalah **1.000 zatoshi per tindakan** menurut [ZIP 2009](https://zips.z.cash/zip-2009). Pembayaran sederhana berbiaya 2.000 zatoshi, atau 0,00002 ZEC. Transaksi dengan lebih banyak bagian berbiaya lebih mahal. Misalnya, dompet yang menggabungkan banyak pembayaran masuk berjumlah kecil akan membayar untuk setiap pembayaran.

Biarkan dompetmu menetapkan biaya, dan pastikan dompetmu selalu diperbarui. Biaya yang kamu tetapkan sendiri bisa memberi petunjuk tentang perangkat lunak dompet yang kamu gunakan. Untuk detailnya, lihat [Zcash Biaya](/using-zcash/transactions#zcash-fees).

<br/>

## Kesalahan umum yang membocorkan privasi

- **Langsung membelanjakan dana dari saldo transparan.** Penarikan dari exchange sering masuk ke alamat `t`. Apa pun yang kamu belanjakan dari alamat itu bersifat publik. Lindungi dananya terlebih dahulu.
- **Mengira setiap pembayaran ke alamat terpadu bersifat privat.** Jika pengirim hanya bisa mengirim ZEC transparan, dana akan masuk ke receiver transparanmu, dan pembayaran itu bersifat publik. Lindungi dananya setelah diterima.
- **Melindungi lalu membuka kembali perlindungan untuk jumlah yang sama.** Saat ZEC berpindah masuk atau keluar dari pool terlindungi, jumlahnya terlihat. Jika 3,17 ZEC masuk dan 3,17 ZEC keluar satu jam kemudian, pengamat bisa menghubungkan keduanya.
- **Memindahkan dana Orchard sekaligus dalam satu jumlah yang mudah terlihat.** Setiap perpindahan keluar dari Orchard memperlihatkan jumlahnya. Biarkan dompetmu membagi dan mengatur jeda migrasi.
- **Memberikan alamat yang sama kepada semua orang.** Dua orang yang membayarmu bisa membandingkan catatan. Berikan alamat terpadu baru dari dompetmu kepada setiap pengirim.
- **Membagikan viewing key begitu saja.** Viewing key tidak bisa ditarik kembali. Siapa pun yang memilikinya bisa membaca alamat itu selama alamat tersebut masih ada.
- **Mengunggah tangkapan layar.** Saldo, alamat lengkap, memo, dan kode QR dalam tangkapan layar menghilangkan perlindungan yang diberikan oleh fitur perlindungan.
- **Lupa bahwa informasi publik akan tetap tersedia selamanya.** Kamu tidak bisa membuat pembayaran menjadi privat setelah mengirimkannya.

<br/>

## Praktikkan

1. Pilih dompet dari [daftar dompet](/using-zcash/wallets) yang mendukung Ironwood dan secara default melindungi dana.
2. Terima ZEC di alamat terpadu (`u1`).
3. Jika ZEC masuk ke alamat transparan, lindungi dananya sebelum membelanjakannya.
4. Bayar orang lain ke alamat terlindungi atau alamat terpadu mereka kapan pun mereka memilikinya.
5. Pindahkan saldo Orchard ke Ironwood melalui alur migrasi di dompetmu.

<br/>

## Halaman terkait

- [Siapa yang bisa melihat Zcash payment milikmu?](/start-here/who-can-see-your-zcash-payment)
- [Zcash Value Pools](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Alamat Terpadu](/using-zcash/unified-addresses)
- [Transaksi dan biaya](/using-zcash/transactions)
- [Menggunakan ZEC secara privat](/guides/using-zec-privately)
- [Fungibilitas, Dijelaskan dengan Sederhana](/start-here/fungibility-explained-simply)
- [Dompet](/using-zcash/wallets)
