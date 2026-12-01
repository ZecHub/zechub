<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Fungibilitas, Dijelaskan dengan Sederhana

## Ringkasan

- Uang **fungibel** jika setiap unit nilainya persis sama dengan unit lainnya.
- Uang kertas $10 bernilai $10, apa pun yang terjadi padanya sebelum sampai di sakumu.
- Pada blockchain yang sepenuhnya publik, setiap koin membawa seluruh riwayatnya, dan daftar hitam dapat mengikuti jejak itu.
- **Shielded ZEC** menjaga riwayat tersebut tetap terenkripsi. Daftar hitam tidak memiliki jejak untuk diikuti, jadi satu ZEC terlindungi setara dengan yang lain.
- ZEC transparan menyimpan jejak publik seperti Bitcoin. Fungibilitas berasal dari pool terlindungi.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Start_Here/assets/blacklist-needs-a-trail.png)

## Untuk siapa halaman ini

- Pendatang baru yang mendengar istilah "privacy coin" dan bertanya-tanya mengapa privasi penting untuk uang sehari-hari
- Siapa pun yang pernah menjumpai istilah "koin tercemar"
- Penulis dan moderator yang membutuhkan halaman singkat untuk ditautkan

<br/>

## Gagasan dari tahun 1758

Pada tahun 1758, seorang pemilik penginapan Inggris bernama Miller menerima uang kertas dari seorang tamu sebagai pembayaran. Uang kertas itu dicuri dari surat. Ketika Miller membawanya ke Bank of England, seorang juru tulis bernama Race menolak membayarnya.

Kasus itu dibawa ke Lord Mansfield di Court of King's Bench, dan ia memutuskan untuk Miller. Orang yang menerima uang secara jujur dalam transaksi yang adil adalah pemiliknya. Pemilik semula tidak dapat mengambilnya kembali.

Alasan Mansfield bersifat praktis. Jika uang kertas apa pun dapat diminta kembali karena sesuatu yang pernah terjadi padanya, tidak seorang pun dapat menerimanya dengan aman, dan perdagangan akan dirugikan. Uang berfungsi karena kamu tidak perlu menyelidiki ke mana uang itu pernah pergi. Itulah fungibilitas, dan prinsip ini telah menjadi bagian dari hukum selama lebih dari 260 tahun.

<br/>

## Daftar hitam membutuhkan jejak

Bitcoin dan Ethereum mencatat setiap transfer pada buku besar publik. Siapa pun dapat menelusuri koin melalui setiap dompet yang pernah disentuhnya. Exchange dan perusahaan analitik menggunakan jejak ini untuk menilai koin berdasarkan riwayatnya. Koin yang pernah melewati alamat yang ditandai dapat dibekukan atau ditolak, sementara pemiliknya saat ini mungkin tidak melakukan kesalahan apa pun.

<br/>

## Orang asing bisa mencemari dompetmu

Pada Agustus 2022, Departemen Keuangan AS menjatuhkan sanksi kepada Tornado Cash, alat pencampur Ethereum. Keesokan harinya, seorang pengguna anonim mengirim 0.1 ETH dari Tornado Cash ke lebih dari 600 dompet publik, termasuk milik Jimmy Fallon, CEO Coinbase Brian Armstrong, dan pendiri TRON Justin Sun. Tak seorang pun meminta koin-koin ini.

Aplikasi pinjaman Aave menjalankan pemeriksaan dompet di situs webnya, dan pemeriksaan itu menandai setiap dompet yang menerima koin dari Tornado Cash. Justin Sun mendapati alamatnya diblokir di sana. Aave memperbaiki pengaturannya dalam beberapa hari.

Departemen Keuangan mencabut sanksi terhadap Tornado Cash pada Maret 2025, setelah pengadilan banding AS memutuskan bahwa sanksi tersebut melampaui kewenangannya. Pelajarannya tetap sama: pada buku besar publik, orang asing dapat menautkan riwayat ke uangmu tanpa izinmu.

<br/>

## Tidak ada jejak untuk ditandai

Saat kamu membayar dari satu alamat terlindungi ke alamat terlindungi lainnya, pengirim, penerima, dan jumlahnya dienkripsi di blockchain. Jaringan memeriksa setiap pembayaran dengan [zero-knowledge proofs](/zcash-tech/zk-snarks). Jaringan memastikan bahwa perhitungannya benar dan tidak ada koin yang muncul begitu saja. Pihak luar mengetahui bahwa pembayaran yang valid telah terjadi. Mereka tidak pernah melihat dari mana koin itu berasal.

Daftar hitam bekerja dengan mengikuti riwayat koin. ZEC terlindungi tidak memiliki riwayat publik untuk diikuti, jadi tak seorang pun dapat memberi label koin "bersih" atau "kotor" berdasarkan riwayatnya. Trik pengiriman debu seperti pada 2022 kehilangan gunanya, karena pihak luar tidak dapat melihat apa yang masuk ke dompetmu. Setiap ZEC terlindungi tampak sama dengan ZEC terlindungi lainnya. Prinsip Mansfield dari tahun 1758 diterapkan kembali dengan matematika.

Ini melindungi koin. Aturan untuk orang dan bisnis tetap sama, dan exchange tetap memeriksa identitas pelanggan mereka.

Kamu juga tetap punya pilihan untuk menunjukkan riwayatmu sendiri saat kamu menginginkannya. [viewing key](/zcash-tech/viewing-keys) memungkinkan akuntan atau kantor pajak membaca pembayaranmu tanpa bisa membelanjakannya.

<br/>

## Hal yang sering luput dari pemula

Zcash memiliki dua jenis alamat. Alamat Transparan (`t`) berfungsi seperti Bitcoin, sehingga setiap koin yang dikirim ke sana menyimpan jejak publik. Fungibilitas ada di dalam [pool terlindungi](/using-zcash/shielded-pools).

ZEC yang dibeli di exchange sering kali tiba di alamat transparan. Terlebih dahulu kirim koin itu ke pool terlindungi, lalu koin tersebut akan bergerak tanpa riwayat yang terlihat.

<br/>

## Praktikkan

1. Pilih dompet dari [daftar dompet](/using-zcash/wallets) yang mendukung alamat terlindungi.
2. Terima ZEC ke alamat terlindungi (`z`) atau terpadu (`u`).
3. Jika ZEC masuk ke alamat `t` transparan, kirim koin itu ke pool terlindungi sebelum membelanjakannya.
4. Bayar orang lain ke alamat terlindungi mereka agar privasi kedua pihak tetap terjaga.

<br/>

## Sumber

- [Miller v Race (1758) 1 Burr 452, ringkasan perkara](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk: Seseorang Mengusili Selebritas dengan Mengirim ETH dari Tornado Cash (Agustus 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block: Aave mengatakan bahwa penyensoran alamat dompet on-chain memerlukan konsensus DAO (Agustus 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [Departemen Keuangan AS: Tornado Cash Dicabut dari Daftar Sanksi (Maret 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Halaman terkait

- [Siapa yang dapat melihat pembayaran Zcash milikmu?](/start-here/who-can-see-your-zcash-payment)
- [Pool terlindungi](/using-zcash/shielded-pools)
- [Viewing key](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Dompet](/using-zcash/wallets)
