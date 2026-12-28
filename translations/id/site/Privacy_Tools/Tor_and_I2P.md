<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor dan I2P

Tor dan I2P adalah dua jaringan yang menyembunyikan asal lalu lintas jaringanmu. Halaman ini menjelaskan perbedaannya, cara merutekan dompet Zcash melalui Tor, dan hal-hal yang belum bisa dilakukan oleh node Zcash saat ini.

> **Jawaban singkat.** Tor adalah pilihan praktis untuk menganonimkan koneksi dompet atau menjelajah internet. Tidak ada node Zcash saat ini yang mendukung I2P. Menjalankan node melalui Tor saat ini tidak didukung: zcashd mencapai akhir masa dukungan pada 18 Juli 2026, dan fitur Tor milik Zebra masih dinonaktifkan di versi upstream. Tor menyembunyikan *lokasimu*, bukan *aktivitasmu di blockchain*, jadi transaksi transparan tetap bersifat publik.

## Perbandingan Tor dan I2P

| | Tor | I2P |
| --- | --- | --- |
| Apa itu | Jaringan yang merutekan lalu lintasmu melalui tiga relay | Jaringan overlay peer-to-peer yang sepenuhnya terenkripsi |
| Dapat menjangkau web biasa | Ya, serta layanan onion | Tidak, jaringan ini dirancang untuk layanan di dalam I2P (email, chat, torrent) |
| Dukungan Zcash | Dompet dapat terhubung melaluinya; lihat di bawah | Tidak ada node Zcash saat ini yang mendukungnya |
| Paling cocok untuk | Menganonimkan koneksi dompet dan aktivitas menjelajah internet | Mengakses situs dan layanan tanpa mengungkapkan alamatmu |

Untuk perbandingan terperinci, lihat [perbandingan proyek I2P dengan Tor](https://geti2p.net/en/comparison/tor), dan [halaman Privacy Guides tentang Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) adalah jaringan proxy. Aplikasi terhubung melaluinya, dan lalu lintasnya dirutekan melalui jaringan Tor, yang menyembunyikan alamat IP pengguna dari situs dan server yang mereka kunjungi.

### Merutekan dompet seluler melalui Tor dengan Orbot

Orbot adalah jaringan privat virtual (VPN) gratis yang dirancang untuk smartphone dan mengarahkan lalu lintas dari semua aplikasi di perangkatmu melalui jaringan Tor.

Ikuti petunjuk ini untuk merutekan dompet Zcash melalui Tor. Perhatikan bahwa YWallet, yang digunakan dalam versi panduan sebelumnya, tidak lagi dipelihara dan tidak akan mengikuti jaringan setelah Ironwood, jadi pilih dompet yang masih dipelihara dari halaman [Wallets](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Instal Orbot">

Unduh dan instal*Orbot* dari toko aplikasi.

</PointItem>

<PointItem n="2" title="Buka aplikasi dengan Tor">

Setelah instalasi, pesan sambutan akan muncul. Lanjutkan ke halaman utama *Orbot* dan klik *'Aplikasi dengan Tor'.*

</PointItem>

<PointItem n="3" title="Pilih dompetmu">

Halaman di layar akan menampilkan aplikasi yang kompatibel dengan Tor. Temukan dompet Zcash milikmu di dalam daftar dan pastikan dompet tersebut dipilih.

</PointItem>

<PointItem n="4" title="Setujui permintaan VPN">

Permintaan koneksi untuk menyiapkan VPN akan muncul. Koneksi ini memungkinkan *Orbot* memantau lalu lintas jaringan. *Orbot* akan dimulai setelah izin ini disetujui.

</PointItem>

<PointItem n="5" title="Periksa koneksi">

Periksa bilah tugas atau halaman utama Orbot untuk memastikan Tor sedang berjalan. Koneksi berhasil jika kamu melihat tulisan 'Terhubung ke jaringan Tor'.

</PointItem>

</PointList>

*Catatan: Jika Tor diblokir oleh jaringan selulermu, kamu dapat menggunakan Bridge Server sebagai cara alternatif untuk terhubung.*

### Instal Tor di komputer

* Browser Tor dapat diunduh dari situs web resminya. Kamu dapat mengakses tautannya [di sini](https://download.torproject.org/).

 Cara paling mudah untuk menginstal Tor adalah melalui Tor Browser Bundle. Jika kamu lebih suka instalasi tanpa antarmuka, kamu dapat memilih untuk menginstal daemon Tor secara terpisah.

*Catatan: Secara default, Tor Browser Bundle menyediakan listener SOCKS pada tcp/9150, sedangkan daemon Tor menyediakan listener SOCKS pada tcp/9050.*

* Lihat [petunjuk instalasi](https://support.torproject.org/little-t-tor/getting-started/installing/) khusus untuk sistem operasi yang kamu gunakan, seperti yang disediakan oleh Tor Project.

## I2P

[Invisible Internet Project](https://geti2p.net/en/about/intro) menyembunyikan isi, sumber, dan tujuan pesan dari pengamat.

### Instal I2P

Ada dua implementasi. [Java I2P](https://geti2p.net/en/download) yang asli berjalan di Windows, macOS, Linux, dan Android. [i2pd](https://i2pd.website/), yang ditulis dalam C++, lebih ringan dan biasanya dipilih untuk server atau mesin berdaya rendah.

Setelah berjalan, I2P menyediakan konsol lokal di `127.0.0.1:7657` dan proxy di `127.0.0.1:4444` (HTTP) serta `127.0.0.1:4447` (SOCKS). Saat pertama kali dijalankan, proses ini mungkin memerlukan beberapa menit: I2P harus membangun tunnel melalui jaringan sebelum dapat berfungsi, dan kinerjanya akan meningkat semakin lama I2P terhubung ke internet.

### I2P dan Zcash

Perlu diketahui bahwa **tidak ada node Zcash saat ini yang mendukung I2P secara native.** Zebra tidak mendukung I2P, begitu pula zcashd. Jika kamu menemukan panduan yang mengklaim dapat menjalankan node Zcash melalui I2P, panduan itu menjelaskan sesuatu yang tidak dapat dilakukan oleh perangkat lunak tersebut.

I2P benar-benar berguna untuk segala hal yang berkaitan dengan dompet: mengakses situs, forum, atau layanan tanpa mengungkapkan alamatmu. Untuk menganonimkan koneksi dompet itu sendiri, Tor adalah pilihan praktis saat ini, dan bagian-bagian di bawah menjelaskannya.

## Menjalankan node melalui Tor

Bagian ini mengalami perubahan paling besar, dan jawaban jujurnya adalah sekarang hal ini lebih sulit daripada sebelumnya.

**zcashd sudah tidak ada.** Dukungan untuknya telah berakhir dan operasinya dihentikan pada 18 Juli 2026 di blok 3.417.100. Layanan ini tidak akan dimulai kembali, halaman unduhnya menampilkan error 404, dan repositori apt-nya tidak lagi tersedia. Petunjuk apa pun yang menyuruhmu menjalankan `zcashd -proxy=127.0.0.1:9050` sudah tidak berlaku.

**Zebra juga belum bisa melakukannya.** Zebra adalah node yang masih dipelihara, dan crate jaringannya memang memiliki kode untuk koneksi terisolasi bagi Tor, tetapi fiturnya dinonaktifkan dengan komentar di `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Dokumentasi crate tersebut menyatakan hal yang sama dengan jelas: *"Koneksi Tor saat ini dinonaktifkan hingga dependensi `x25519-dalek v1.2.0` milik `arti-client` diperbarui."* Fungsi `connect_isolated_tor` juga dinonaktifkan dengan komentar. Jadi, saat ini tidak ada cara yang didukung untuk menjalankan node Zcash melalui Tor.

Jika kamu membutuhkan anonimitas di tingkat node sekarang, cara yang dapat dilakukan adalah menempatkan seluruh mesin di balik Tor atau VPN di tingkat sistem operasi, alih-alih mengonfigurasi node itu sendiri. Cara ini melindungi lokasi jaringanmu tanpa bergantung pada fitur node yang belum tersedia.

## Hal yang masih bisa kamu lakukan sekarang

- **Rutekan dompetmu melalui Tor dengan Orbot di perangkat seluler**, seperti yang dijelaskan di atas. Ini opsi praktis bagi kebanyakan orang, dan menyembunyikan alamat IP-mu dari server lightwalletd yang dihubungi dompetmu
- **Gunakan Browser Tor** untuk penjelajah blockchain, forum, dan hal lain yang alamatmu tidak ingin dikaitkan dengannya
- **Ingat hal yang tidak disembunyikan oleh Tor.** Alat ini menganonimkan lokasi jaringanmu, bukan aktivitas on-chain-mu. Pengiriman dari alamat transparan tetap bersifat publik, dan nilai yang berpindah di antara pool terlindungi tetap mengungkapkan jumlahnya. Lihat [Pool Terlindungi](/using-zcash/shielded-pools) untuk mengetahui hal-hal yang tetap terlihat

## Halaman terkait

- [VPN dan DVPN](/privacy-tools/vpn-and-dvpn): alternatif VPN dan perbandingannya
- [Browser Web](/privacy-tools/web-browsers): penguatan keamanan browser untuk menjaga privasi sehari-hari
- [Arti](/privacy-tools/arti-tor): klien Rust milik Tor Project
- [Aplikasi Pesan Aman](/privacy-tools/secure-messengers): alat komunikasi privat
- [Hal yang Dapat Dilihat Penjelajah Blok](/zcash-tech/what-a-block-explorer-can-see): hal-hal yang dilindungi dan tidak dilindungi oleh privasi di tingkat jaringan
- [Pool Terlindungi](/using-zcash/shielded-pools): hal-hal yang tetap terlihat di blockchain meskipun anonimitas di tingkat jaringan digunakan
