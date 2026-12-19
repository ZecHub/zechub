<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN & dVPN

VPN menyembunyikan lalu lintas internetmu dari penyedia internet dan jaringanmu dengan mengarahkannya melalui server yang dijalankan pihak lain. VPN terdesentralisasi (dVPN) membagi tugas tersebut ke banyak node independen. Halaman ini menjelaskan perbedaannya, hal yang perlu dipertimbangkan saat memilih, dan layanan yang bisa kamu bayar dengan Zcash.

> **Periksa sebelum membayar.** Beberapa layanan yang dahulu tercantum di sini sebagai layanan yang menerima Zcash kini tidak lagi menerimanya. Opsi pembayaran dapat berubah, jadi pastikan melalui halaman pembayaran penyedia sebelum mengirim dana.

## VPN atau dVPN?

| | VPN tradisional | VPN terdesentralisasi (dVPN) |
| --- | --- | --- |
| Cara kerja | Terowongan terenkripsi dari perangkatmu ke satu server yang dijalankan penyedia | Lalu lintas dialihkan melalui jaringan node independen, sering kali dengan insentif berbasis blockchain |
| Yang disembunyikan | Aktivitasmu dari peretas, ISP, dan jaringan lokal | Hal yang sama, dan lebih sulit bagi satu entitas untuk memantau seluruh jalur |
| Risiko kepercayaan utama | Kamu harus memercayai penyedia agar tidak mencatat atau membagikan lalu lintasmu | Kepercayaan tersebar, tetapi kualitas node dan insentifnya beragam |
| Sensor | Server dapat diblokir atau diperintahkan untuk mematuhi aturan | Lebih tahan, karena tidak ada otoritas pusat yang mengendalikan jaringan |
| Penggunaan umum | Penjelajahan privat, konten yang dibatasi wilayah, perlindungan di Wi-Fi publik | Hal yang sama, ditambah ketahanan terhadap sensor |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Hal yang perlu diperhatikan saat memilih VPN

1. **Enkripsi kuat.** Gunakan protokol modern seperti WireGuard atau OpenVPN.
2. **Kebijakan tanpa pencatatan,** idealnya telah diaudit secara independen.
3. **Yurisdiksi.** Periksa lokasi penyedia dan hukum penyimpanan data yang berlaku.
4. **Kill switch,** yang memutus koneksi jika VPN terputus agar tidak ada data yang bocor.
5. **Perlindungan kebocoran** terhadap kebocoran DNS dan WebRTC.
6. **Lokasi server,** untuk mengakses konten di wilayah lain dan mendapatkan latensi lebih rendah.
7. **Harga dan fitur,** agar paketnya sesuai dengan cara kamu menggunakannya.

## Membayar dengan Zcash

### NymVPN

[NymVPN](https://nym.com/) adalah VPN terdesentralisasi yang dapat mengarahkan lalu lintas melalui mixnet. Layanan ini tidak meminta informasi pribadi dan menerima ZEC terlindungi saat pembayaran melalui BTCPay ([cara membayar](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Kirim dari **alamat terlindungi.** Pengiriman dari alamat transparan mungkin tetap berhasil, tetapi alamat dan jumlahnya akan terlihat publik di blockchain. Pada saat panduan Nym dibuat, unified address belum didukung.
- Kirim jumlah persis yang tertera, lalu tunggu satu konfirmasi, biasanya beberapa menit. Langgananmu akan dikreditkan dan kamu dapat membuat kode akses.
- Siapa pun dapat menjalankan node dan memperoleh reward, sehingga jaringan tetap terdesentralisasi.

Untuk mengarahkan lalu lintas dompet Zcash melalui Nym, lihat [Rutekan Lalu Lintas Dompet Zcash melalui Mixnet Nym](/guides/nym-mixnet-wallet-setup). Untuk penyiapan, lihat [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) mengumumkan dukungan untuk pembayaran terlindungi Zcash pada 2018 ([pengumuman](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Kami tidak dapat memastikan apakah opsi ini masih tersedia, jadi periksa halaman pembayarannya.

## VPN privasi yang tidak menerima ZEC

Layanan-layanan ini sering direkomendasikan untuk privasi, tetapi halaman pembayarannya tidak mencantumkan Zcash.

| Layanan | Yang diterima |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning, dan uang tunai. Akun menggunakan nomor acak tanpa detail pribadi. |
| [NordVPN](https://nordvpn.com/) | Crypto melalui CoinGate: Bitcoin, Ethereum, Litecoin, stablecoin, dan Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin melalui BitPay. |

Jika kamu menggunakan salah satu layanan ini, kamu bisa membeli koin yang diterima dengan ZEC terlebih dahulu melalui layanan swap. Lihat [Swap Terpusat](/using-zcash/centralized-swaps), dan ingat bahwa cara ini dapat mengaitkan pembayaran dengan identitasmu.
