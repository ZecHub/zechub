<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Halaman"/>
</a>


# Browser Web

## Ringkasan

* Brave, Browser Mullvad, dan Browser Tor adalah browser yang berfokus pada privasi dan dibahas di halaman ini.
* Saat memilih browser, periksa ketahanan terhadap fingerprinting, HTTPS, perlindungan cookie pelacakan, dan pelacakan tautan.
* Chrome, Firefox, Edge, dan Brave melindungi koneksi HTTPS dengan pertukaran kunci pascakuantum hibrida (ML-KEM) secara default.
* Brave Wallet telah mendukung transaksi ZEC terlindungi di desktop sejak versi 1.77 (April 2025).

## Penjelasan Inti

### Browser yang berfokus pada privasi

1. **Brave:** Salah satu browser paling terkemuka dan paling aman di pasaran saat ini. Browser ini memblokir iklan dan pelacak yang mengganggu privasi. Browser ini memblokir penyimpanan data pihak ketiga. 

2. **Mullvad:** Browser web yang berfokus pada privasi dan dikembangkan melalui kolaborasi antara VPN Mullvad dan Project Tor. Browser ini dibuat untuk meminimalkan pelacakan dan fingerprinting

3. **Tor:** Browser ini memblokir plugin seperti Flash, RealPlayer, QuickTime, dan lainnya karena plugin tersebut dapat dimanipulasi untuk mengungkap alamat IP kamu. Kami tidak menyarankan pemasangan add-on atau plugin tambahan di Browser Tor


### Apa Saja Pertimbangan Keamanan Saat Memilih Browser Web?

Saat memilih browser web, ada beberapa hal yang perlu kamu ingat: Kerentanan keamanan dan exploit biasanya ditemukan secara rutin. Beberapa browser dapat dilacak dengan cara tertentu, tetapi ada browser yang memungkinkan pengguna menjelajah secara anonim, misalnya browser [Tor](https://download.torproject.org/). 

**Fingerprinting**: Jika kamu ingin menjaga privasi informasi seperti perangkat lunak yang terpasang di mesinmu, konfigurasi perangkat keras, dan lainnya, pertimbangkan untuk memilih browser web yang mendukung fitur ketahanan terhadap fingerprinting. 

**Uji HTTPS**: Pertimbangan keamanan lain saat memilih browser web adalah protokol Uji HTTPS yang membantu mengenkripsi koneksi situs web dan menyembunyikan cookie, URL, serta jenis metadata sensitif lainnya. Dengan HTTPS, koneksi dienkripsi sehingga pihak ketiga di jaringan tidak dapat membaca konten yang dikirimkan antara server dan browser kamu. 

**Perlindungan Cookie Pelacakan**: Selain itu, sebagian besar halaman web di World Wide Web memiliki pelacak pihak ketiga tersembunyi; pelacak ini membaca dan menulis cookie di browser kamu. Cookie ini dapat menimbulkan ancaman berbahaya karena dapat digunakan untuk melacak aktivitas penjelajahanmu di berbagai situs web. Untuk mencegah pelacakan ini, pilih browser web yang memblokir cookie pelacakan yang tidak dikenal.

**Uji Navigasi**: Saat berpindah dari satu halaman web ke halaman lain, kamu akan menemukan banyak tautan (sebagian merupakan tautan internal, sedangkan yang lain mengarah ke situs web lain). Saat kamu mengeklik tautan ini, API browser tertentu memungkinkan situs pertama berkomunikasi dengan situs kedua. Untuk mengatasinya, pilih browser web yang mencegah situs web membagikan data pelacakan saat kamu mengeklik tautan. Saat memilih browser yang menurutmu sesuai dengan kebutuhanmu, pastikan browser tersebut menyediakan fitur privasi yang kuat dan fitur penting seperti pemblokir iklan bawaan. Selain itu, banyak browser web ini mendukung ekstensi dan add-on, yang terkadang dapat menimbulkan risiko keamanan. Pastikan kamu selalu memasang ekstensi ini dari ekosistem yang aman atau sumber tepercaya.

### Enkripsi pascakuantum di browser

Setiap koneksi HTTPS dimulai dengan pertukaran kunci. Komputer kuantum yang cukup kuat dapat memecahkan pertukaran kunci klasik, dan lalu lintas yang direkam hari ini dapat didekripsi nanti.

Browser utama kini menambahkan algoritma pascakuantum bernama ML-KEM ke proses tersebut. Algoritma ini menggabungkannya dengan pertukaran X25519 klasik, sehingga penyerang harus memecahkan keduanya. Chrome mengaktifkan ML-KEM hibrida secara default di versi 131 pada 2024. Firefox, Edge, dan Brave juga menggunakannya secara default di versi terkini.

Kamu dapat memeriksa browser sendiri di [Cloudflare Radar](https://radar.cloudflare.com/post-quantum). Halaman tersebut menunjukkan pertukaran kunci yang digunakan oleh koneksi kamu.

Perlindungan ini mencakup koneksi antara browser dan situs web. Sertifikat situs web saat ini menggunakan tanda tangan klasik. Sertifikat pascakuantum sedang diuji, dengan Chrome dan Cloudflare mengerjakan Sertifikat Pohon Merkle.
 
### Integrasi Browser Brave dengan Dompet Zcash

> **Pembaruan:** Brave Wallet menambahkan transaksi ZEC terlindungi di desktop pada versi 1.77, yang dirilis pada 2 2025 (pengumuman [Brave](https://brave.com/blog/shielded-zcash/)). Lihat [Dompet](/using-zcash/wallets) untuk daftar fitur terkini.

Browser Brave membuka jalan bagi ekosistem web3. Bagaimana caranya? Kini lebih dari 2 juta domain yang tidak dapat dihentikan dapat dimanfaatkan untuk menampilkan situs web terdesentralisasi. Dengan fitur keamanan tangguh dari Browser Brave, orang-orang dapat menjelajahi internet tanpa dilacak. Brave dan Zcash bekerja sama untuk menghadirkan alat privasi baru ke ekosistem Web3. Untuk manfaat yang lebih besar, Brave akan terintegrasi dengan cepat dengan protokol Zcash melalui dompet kripto bawaan Brave guna merevolusi transaksi kripto. Integrasi ini akan memungkinkan pengguna menyimpan, mengirim, dan menerima ZEC dengan aman dan mudah, serta mata uang kripto lainnya. Kolaborasi antara browser web Brave dan Zcash benar-benar akan mengubah keadaan karena pengguna akan memiliki kendali lebih besar atas aktivitas Web3 mereka. 

Fakta menarik lainnya tentang browser Brave dan integrasi Zcash adalah fitur pesan pribadi dan terdesentralisasi; Brave, ECC, dan tim Foundation Filecoin membuka jalan bagi fitur berbasis privasi di browser Brave. Kolaborasi ini bertujuan menyediakan pesan pribadi dan pengiriman media melalui protokol Zcash. Di sini, Sistem File InterPlanetary (IPFS) akan berperan penting dalam menyediakan kemampuan penyimpanan aman untuk konten terenkripsi.

## Visual / Analogi

Menjelajahi web seperti berjalan-jalan di pusat perbelanjaan. Pelacak adalah staf toko yang mengikutimu dari satu toko ke toko lain dan mencatat semua yang kamu lihat. Browser privasi membuatmu memakai tudung di tengah keramaian. Staf melihat seseorang masuk, tetapi mereka tidak dapat mengetahui bahwa itu kamu.

HTTPS adalah tabung tertutup antara kamu dan setiap toko. HTTPS pascakuantum menambahkan segel kedua dengan jenis baru, sehingga komputer kuantum di masa depan harus memecahkan keduanya.

## Kesalahan Umum

- **Menganggap mode privat atau penyamaran sebagai anonimitas.** Mode privat menghapus riwayat lokal. Alamat IP kamu tetap terlihat oleh situs web dan jaringanmu. Browser Tor menyembunyikannya.
- **Menambahkan ekstensi ke Browser Tor.** Add-on dan plugin tambahan dapat mengungkap alamat IP kamu dan membuat browser lebih mudah diidentifikasi melalui fingerprinting.
- **Memasang ekstensi dari sumber yang tidak dikenal.** Gunakan toko resmi dan developer tepercaya.
- **Mengira HTTPS menyembunyikan semuanya.** HTTPS mengenkripsi konten halaman. Cookie dan fingerprinting tetap dapat bekerja melalui HTTPS.
- **Mengharapkan HTTPS pascakuantum melindungi ZEC kamu.** HTTPS melindungi koneksi browser. Transaksi Zcash mengandalkan kriptografi milik Zcash sendiri. Lihat [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum).
- **Menganggap bagian Brave dan Zcash sebagai rencana untuk masa depan.** ZEC terlindungi di Brave Wallet telah diluncurkan pada 2025. Periksa [Dompet](/using-zcash/wallets) untuk fitur terkini.

## Halaman Terkait

- [Tor dan I2P](/privacy-tools/tor-and-i2p): menyembunyikan alamat IP dan metadata jaringanmu.
- [VPN dan dVPN](/privacy-tools/vpn-and-dvpn): mengenkripsi lalu lintas antara perangkatmu dan jaringan.
- [Pesan Aman](/privacy-tools/secure-messengers): obrolan terenkripsi end-to-end dan memo Zcash.
- [Dompet](/using-zcash/wallets): Brave Wallet dan dompet lainnya yang mendukung ZEC.
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum): perlindungan yang diberikan Zcash terhadap serangan kuantum saat ini.
