<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Dasar Zcash

## Apa itu ZEC?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC adalah mata uang digital dari blockchain Zcash. Seperti Bitcoin, mata uang ini disimpan dan dikirim tanpa bank atau perantara lainnya. Berbeda dari Bitcoin, pembayaran tidak harus bersifat publik: jaringan dapat memverifikasinya tanpa mengetahui siapa yang membayar kepada siapa atau berapa jumlahnya.

#### Mengapa mata uang privat penting?

Di blockchain publik seperti Bitcoin, setiap pembayaran terlihat oleh semua orang, dan alamat sering kali dapat dikaitkan dengan orang sungguhan. Siapa pun yang mengetahui alamatmu dapat melihat saldo dan riwayat transaksimu. Perusahaan yang menganalisis blockchain melakukan hal ini dalam skala besar.

Uang tunai tidak bekerja seperti itu. Zcash memungkinkan kamu memilih kapan mengungkapkan informasi keuangan dan kepada siapa.

#### Sumber

- [Alasan untuk Zcash dan Privasi](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [Ekosistem Terlindungi](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash Rekomendasi Privasi](https://z.cash/support/security/privacy-security-recommendations/)

## Apa itu Zcash?

Zcash adalah blockchain sumber terbuka yang menerapkan protokol Zerocash, yang menggunakan zero-knowledge proof (zk-SNARKs) untuk melindungi [metadata transaksi](https://nym.com/blog/what-is-metadata). Perangkat lunak node pertamanya berasal dari basis kode Bitcoin, dan jaringan ini masih menggunakan proof of work serta batas maksimum 21 juta koin. Privasi adalah perbedaan utamanya.

#### Sumber

- [Dasar-Dasar](https://z.cash/the-basics/)
- [Cara Kerjanya](https://z.cash/technology/)

## Terlindungi dan transparan

Zcash memiliki dua jenis alamat, dan perbedaannya menentukan seberapa banyak informasi yang diungkapkan oleh pembayaran.

| | Transparan | Terlindungi |
|--|--|--|
| Pengirim | Publik | Tersembunyi |
| Penerima | Publik | Tersembunyi |
| Jumlah | Publik | Tersembunyi |
| Memo | Tidak ada | Catatan terenkripsi hingga 512 bita |
| Cara kerja | Bitcoin | Uang tunai |

Uang tersimpan di pool yang terpisah: pool transparan dan pool terlindungi (Sprout, Sapling, Orchard, dan Ironwood). Pemindahan dana antara pool transparan dan pool terlindungi bersifat publik, begitu pula jumlah yang dipindahkan. Hanya transfer yang tetap berada di dalam pool terlindungi yang sepenuhnya privat. Halaman [Pool Terlindungi](/using-zcash/shielded-pools) menjelaskan masing-masing pool, dan [Alamat Terpadu](/zcash-tech/unified-addresses) menunjukkan bagaimana satu alamat dapat mencakup beberapa pool.

## Mengungkapkan informasi sesuai keinginanmu

Privasi di Zcash tidak sama dengan kerahasiaan. Jika akuntan, auditor, atau pihak lawan transaksi perlu melihat aktivitasmu, kamu dapat membagikan [viewing key](/zcash-tech/viewing-keys). Kunci ini memberikan akses hanya-baca ke satu akun dan tidak dapat digunakan untuk membelanjakan dana. Setelah diberikan, kunci ini tidak dapat ditarik kembali, jadi bagikan kunci dengan cakupan sesempit mungkin yang tetap dapat menjawab pertanyaan.

## Hal yang tidak dilakukan Zcash

- Mata uang ini tidak membuatmu anonim secara default. Menggunakan alamat transparan, atau memindahkan uang masuk dan keluar dari pool terlindungi dengan jumlah dan waktu yang mudah dikenali, dapat meninggalkan jejak.
- Mata uang ini tidak menyembunyikan bahwa suatu transaksi terjadi, hanya isi transaksi tersebut.
- Mata uang ini tidak melindungi perangkat yang telah disusupi. Simpan frasa pemulihan secara luring dan jaga kerahasiaannya.

---

## Halaman terkait

- [Panduan Pengguna Baru](/start-here/new-user-guide) - panduan langkah demi langkah untuk pengguna baru ZEC
- [Dompet](/using-zcash/wallets) - pilih dompet terlindungi untuk menyimpan ZEC milikmu
- [Membeli ZEC](/using-zcash/buying-zec) - tempat dan cara memperoleh ZEC
- [Pool Terlindungi](/using-zcash/shielded-pools) - cara pool Zcash menjaga privasi transaksi
- [Alamat Terpadu](/zcash-tech/unified-addresses) - satu alamat untuk beberapa pool
- [Viewing Key](/zcash-tech/viewing-keys) - pengungkapan informasi secara selektif tanpa melepaskan kendali atas dana
- [zk-SNARKs](/zcash-tech/zk-snarks) - kriptografi di balik privasi Zcash
