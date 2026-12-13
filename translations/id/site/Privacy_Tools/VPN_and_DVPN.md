<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN & dVPN

VPN menyembunyikan lalu lintas internetmu dari penyedia internet dan jaringanmu dengan mengarahkannya melalui server yang dijalankan pihak lain. VPN terdesentralisasi, atau dVPN, membagi tugas tersebut ke banyak node independen. Halaman ini menjelaskan perbedaannya, hal-hal yang perlu diperhatikan saat memilih layanan, serta layanan mana yang bisa kamu bayar dengan Zcash.

> **Periksa sebelum membayar.** Beberapa layanan yang sebelumnya tercantum di sini sebagai layanan yang menerima Zcash kini tidak lagi menerimanya. Opsi pembayaran bisa berubah, jadi pastikan di halaman pembayaran penyedia sebelum mengirim dana.

## VPN atau dVPN?

| | VPN Tradisional | VPN Terdesentralisasi (dVPN) |
| --- | --- | --- |
| Cara kerja | Terowongan terenkripsi dari perangkatmu ke satu server yang dijalankan penyedia | Lalu lintas dirutekan melalui jaringan node independen, sering kali dengan insentif berbasis blockchain |
| Yang disembunyikan | Aktivitasmu dari peretas, ISP, dan jaringan lokal | Hal yang sama, dan lebih sulit bagi satu entitas untuk mengawasi seluruh jalur |
| Risiko kepercayaan utama | Kamu harus memercayai penyedia agar tidak mencatat atau membagikan lalu lintasmu | Kepercayaan tersebar, tetapi kualitas node dan insentifnya beragam |
| Sensor | Server bisa diblokir atau diperintahkan untuk mematuhi aturan | Lebih tahan, karena tidak ada otoritas pusat yang mengendalikan jaringan |
| Penggunaan umum | Penjelajahan privat, konten yang dibatasi berdasarkan wilayah, perlindungan saat menggunakan Wi-Fi publik | Hal yang sama, ditambah ketahanan terhadap sensor |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Hal yang perlu diperhatikan saat memilih VPN

1. **Enkripsi kuat.** Gunakan protokol modern seperti WireGuard atau OpenVPN.
2. **Kebijakan tanpa pencatatan,** idealnya yang telah diaudit secara independen.
3. **Yurisdiksi.** Periksa lokasi penyedia dan hukum penyimpanan data yang berlaku.
4. **Kill switch,** yang memutus koneksimu jika VPN terputus agar tidak ada data yang bocor.
5. **Perlindungan dari kebocoran** DNS dan WebRTC.
6. **Lokasi server,** untuk mengakses konten di wilayah lain dan mendapatkan latensi yang lebih rendah.
7. **Harga dan fitur,** agar paketnya sesuai dengan cara kamu menggunakannya.

## Membayar dengan Zcash

### NymVPN

[NymVPN](https://nym.com/) adalah VPN terdesentralisasi yang dapat mengarahkan lalu lintas melalui mixnet. Layanan ini tidak meminta informasi pribadi dan menerima ZEC terlindungi saat pembayaran melalui BTCPay ([cara membayar](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Kirim dari **alamat terlindungi.** Mengirim dari alamat transparan tetap bisa berfungsi, tetapi alamat dan jumlahnya akan terlihat secara publik di blockchain. Saat panduan Nym ditulis, alamat terpadu belum didukung.
- Kirim jumlah persis seperti yang tertera, lalu tunggu satu konfirmasi, biasanya beberapa menit. Langgananmu akan dikreditkan dan kamu bisa membuat kode akses.
- Siapa pun bisa menjalankan node dan memperoleh imbalan, sehingga jaringan tetap terdesentralisasi.

Untuk merutekan lalu lintas dompet Zcash melalui Nym, lihat [Rutekan Lalu Lintas Dompet Zcash Melalui Mixnet Nym](/guides/nym-mixnet-wallet-setup). Untuk penyiapan, lihat [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) mengumumkan dukungan untuk pembayaran Zcash terlindungi pada 2018 ([pengumuman](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Kami tidak dapat memastikan apakah opsi ini masih tersedia, jadi periksa halaman pembayarannya.

## VPN yang mengutamakan privasi tetapi tidak menerima ZEC

Layanan berikut sering direkomendasikan untuk privasi, tetapi halaman pembayarannya tidak mencantumkan Zcash.

| Layanan | Metode pembayaran yang diterima |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning, dan uang tunai. Akun menggunakan nomor acak tanpa informasi pribadi. |
| [NordVPN](https://nordvpn.com/) | Aset kripto melalui CoinGate: Bitcoin, Ethereum, Litecoin, stablecoin, dan Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin melalui BitPay. |

Jika kamu menggunakan salah satu layanan ini, kamu bisa membeli koin yang diterimanya dengan ZEC terlebih dahulu melalui layanan swap. Lihat [Swap Terpusat](/using-zcash/centralized-swaps), dan ingat bahwa cara ini dapat menghubungkan pembayaran dengan identitasmu.
