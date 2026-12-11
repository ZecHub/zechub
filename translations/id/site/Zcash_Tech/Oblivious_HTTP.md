# Oblivious HTTP (OHTTP) di Zcash Wallets

Oblivious HTTP (OHTTP) adalah standar IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) untuk mengirim permintaan melalui relay sehingga tidak ada satu pihak pun yang mengetahui sekaligus siapa Anda dan apa yang Anda minta. ZODL menggunakannya untuk menyembunyikan alamat IP Anda dari server tempat dompet Anda melakukan sinkronisasi. Di Android, ini menjadi koneksi bawaan sejak ZODL 3.20.0 (November 2026).

## Ringkasan

* Server dompet ringan tidak dapat membaca transaksi terlindungi Anda, tetapi dapat melihat alamat IP dan waktu Anda aktif (lihat [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). OHTTP menghilangkan alamat IP dari gambaran tersebut.
* Dompet Anda mengenkripsi setiap permintaan untuk **gateway** dan mengirimkannya melalui **relay**. Relay melihat alamat IP Anda, tetapi tidak dapat membaca permintaan. Gateway membaca permintaan, tetapi hanya melihat alamat relay.
* Privasi Anda bergantung pada operator relay dan gateway yang tidak menggabungkan catatan mereka. Desain ZODL menjalankan relay oleh operator independen, dan sejak versi 3.22.0, aplikasi hanya menampilkan status Private sebagai aktif jika setiap relay yang mungkin digunakannya tercantum dalam daftar independen.
* Di ZODL untuk Android, **Private** (OHTTP) adalah mode koneksi bawaan. **Public** dan **Manual** adalah pilihan lainnya, dan Tor tetap tersedia.
* Fitur ini mencakup permintaan server yang dibuat dompet, kurs exchange, swap, dan pemanggilan API Flexa. Fitur ini tidak mencakup server khusus, halaman web dan gambar Flexa, atau tautan yang Anda buka.

## Mengapa dompet ringan membutuhkannya

Dompet ringan meminta blok ringkas, status pohon, dan informasi biaya dari server, lalu menyerahkan transaksi yang sudah selesai untuk disiarkan. Kunci Anda tetap berada di perangkat dan server tidak dapat membaca jumlah terlindungi atau memo. Informasi yang dapat diketahui server adalah alamat IP dan waktu aktivitas Anda. Model ancaman aplikasi dompet [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) mencantumkan alamat IP sebagai pengenal yang "dapat mengarahkan mereka ke identitas asli pengguna".

Hingga kini, cara utama untuk menghilangkan informasi tersebut adalah Tor. OHTTP merupakan cara kedua yang terintegrasi dengan koneksi dompet itu sendiri.

## Cara kerjanya

Pengaturan OHTTP ZODL memiliki tiga lompatan:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Sejak ZODL untuk Android 3.22.0 (30 November), setiap permintaan melewati salah satu dari beberapa relay independen yang dipilih menggunakan bobot relay yang ditandatangani oleh ZODL. Daftar relay yang dianggap independen berasal dari konfigurasi aplikasi bersama ZODL (app-config 1.2.0, daftar yang sama dengan yang digunakan aplikasi iOS), bukan ditanamkan ke dalam aplikasi. Jika daftar tersebut tidak tersedia atau formatnya tidak valid, aplikasi menganggap tidak ada relay yang independen dan tidak menawarkan Private.

1. Dompet mengambil konfigurasi kunci publik gateway dan memeriksa tanda tangannya (amplop bertanda tangan Ed25519 yang dipatok di aplikasi). Dompet mengambilnya melalui relay, dengan pencarian DNS-over-HTTPS sebagai pilihan cadangan.
2. Dompet mengodekan permintaan sebagai Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) dan menyegelnya dengan HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) menggunakan kunci gateway.
3. Relay meneruskan permintaan tersegel tanpa perubahan dan menghapus header yang dapat mengidentifikasi klien.
4. Gateway membuka permintaan, memeriksanya terhadap daftar tetap tujuan yang diizinkan, lalu meneruskannya ke lightwalletd atau ke API dalam daftar izin (kurs exchange, swap, Flexa). Jawabannya disegel kembali dan dialirkan dengan cara yang sama, sehingga hanya dompet yang dapat membacanya.

Informasi yang terlihat oleh setiap pihak, berdasarkan dokumen arsitektur ZODL:

| Pihak | Dapat melihat | Tidak dapat melihat |
|:--|:--|:--|
| Relay | Alamat IP Anda, waktu, ukuran permintaan dan respons tersegel | Apa yang Anda minta atau server mana yang menjawab |
| Gateway | Isi permintaan dan respons, waktu, ukuran, alamat relay | Alamat IP Anda |
| lightwalletd atau API pihak ketiga | Permintaan yang diteruskan gateway, alamat gateway | Alamat IP Anda, relay |

Permintaan diberi padding ke kelas ukuran tetap (kelipatan 4 KiB; pengiriman transaksi menggunakan 16 atau 32 KiB), begitu pula responsnya, sehingga relay memperoleh lebih sedikit informasi dari ukuran. Gateway tidak mencatat alamat klien, dan hanya mencatat ID permintaan relay dalam bentuk yang tidak dapat dicocokkan dengan catatan relay setelah dimulai ulang.

Gateway, pustaka klien, dan relay uji bersifat open source di [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Menggunakannya di ZODL

ZODL untuk Android 3.20.0 mengubah layar server (ikon roda gigi Settings, lalu **Advanced Settings**, kemudian opsi server) menjadi tiga mode koneksi:

| Mode | Fungsinya |
|:--|:--|
| **Private** | Server ZODL melalui OHTTP. Menjadi pilihan bawaan untuk dompet baru dan dompet yang sebelumnya menggunakan pemilihan server Automatic |
| **Public** | Server publik tercepat, beralih secara otomatis. Server publik dapat melihat alamat IP Anda kecuali Anda mengaktifkan Tor atau menggunakan VPN |
| **Manual** | Server pilihan Anda, termasuk server khusus. Server khusus yang sudah Anda tetapkan sebelum pembaruan akan tetap seperti semula |

Jika relay privat tidak dapat dijangkau, ZODL tidak otomatis beralih. Aplikasi menampilkan panel yang memungkinkan Anda menunggu atau beralih ke server publik, dengan tombol Tor untuk menyembunyikan alamat IP Anda dari server tersebut. Swap dan harga mata uang akan tetap dijeda hingga koneksi privat kembali. Jika Anda beralih melalui panel itu, dompet akan kembali ke Private dengan sendirinya setelah relay berfungsi lagi. Pilihan Public atau Manual yang dibuat dengan sengaja tidak akan pernah diubah secara otomatis.

Dompet yang menggunakan Public atau Manual akan menampilkan pesan di Home yang menawarkan koneksi privat, dengan opsi "Not now" untuk menyembunyikan pesan itu secara permanen.

Hingga rilis 3.17.1 (Oktober 2026), aplikasi iOS ZODL belum merilis koneksi privat, meskipun SDK dompet iOS ZODL sudah menyertakan klien OHTTP. Periksa catatan rilis aplikasi untuk mengetahui kapan fitur ini tersedia.

## OHTTP atau Tor?

Keduanya menyembunyikan alamat IP Anda dari server dompet. Namun, keduanya memiliki kompromi yang berbeda:

| | OHTTP (ZODL Private) | Tor |
|:--|:--|:--|
| Jumlah lompatan antara Anda dan server | Satu relay ditambah gateway | Sirkuit yang terdiri dari tiga relay Tor yang dijalankan sukarelawan |
| Pihak yang tidak boleh berkolusi | Operator relay dan ZODL sebagai operator gateway | Relay masuk dan relay keluar pada sirkuit Anda |
| Kecepatan | Satu lompatan tambahan dalam jalur | Lebih lambat: perutean onion menambah latensi sehingga sinkronisasi memerlukan waktu lebih lama |
| Server yang dapat digunakan | Hanya server ZODL | Server apa pun, termasuk server Anda sendiri atau server khusus |
| Informasi yang tetap diketahui operator server | Permintaan Anda (melalui gateway), tetapi bukan alamat IP Anda | Permintaan Anda, tetapi bukan alamat IP Anda |

Keduanya tidak menyembunyikan isi permintaan Anda dari pihak yang menjawabnya. Riset [pengambilan informasi privat](/zcash-tech/private-information-retrieval) berupaya mengatasi masalah itu. Jika Anda tidak ingin memercayakan permintaan kepada gateway ZODL, gunakan mode Manual dengan Tor atau [jalankan server Anda sendiri](/zcash-tech/lightwallet-nodes).

## Kesalahan Umum

**Mengira OHTTP menyembunyikan semuanya.** Fitur ini menyembunyikan alamat IP Anda dari server. Gateway ZODL tetap melihat blok ringkas dan transaksi yang diminta dompet Anda, sementara relay tetap melihat bahwa alamat IP Anda terhubung dengannya, kapan koneksi terjadi, dan berapa banyak data yang dikirim.

**Mengira fitur ini mencakup server khusus.** Server khusus dalam mode Manual diakses secara langsung kecuali Anda mengaktifkan Tor. Layar server menandainya sebagai "Custom · not private".

**Mengira fitur ini mencakup semua hal di aplikasi.** Halaman web dan gambar Flexa serta tautan yang Anda buka dimuat secara langsung. ZODL meminta izin sebelum membuka halaman Flexa melalui koneksi privat, dan tidak mengunduh gambar Flexa melalui koneksi tersebut.

**Mengira relay dan gateway tidak dapat dikaitkan.** Jaminan OHTTP hanya berlaku selama kedua operator tidak menggabungkan catatan mereka. Dokumen arsitektur ZODL menyatakan dengan jelas bahwa korelasi waktu dan ukuran oleh operator yang berkolusi tidak ditangani oleh OHTTP.

## Halaman Terkait

* [Node Lightwallet](/zcash-tech/lightwallet-nodes): apa yang dilakukan server dompet ringan dan apa yang dapat dilihatnya, serta cara mengganti server
* [Siapa yang Dapat Melihat Zcash Payment](/start-here/who-can-see-your-zcash-payment): gambaran privasi jaringan untuk pemula
* [Pengambilan informasi privat](/zcash-tech/private-information-retrieval): riset tentang cara menyembunyikan data yang diminta dompet
* [ZODL](/zcash-organizations/zodl): organisasi di balik dompet

## Di mana saya dapat mempelajari lebih lanjut?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [Repositori zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) dan [dokumen arsitekturnya](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL untuk Androidcatatan perubahan](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Terakhir diperbarui:** November 2026
