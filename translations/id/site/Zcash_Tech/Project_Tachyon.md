<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Proyek Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal dalam pengembangan. Belum diaktifkan dan bukan bagian dari NU7 (aktif sejak 6 November 2026)"},{"label":"Author","text":"Sean Bowe, pertama kali diterbitkan 2 April 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync yang mengikuti aktivitas Anda, bukan ukuran blockchain"},{"label":"Long-term target","text":"Lebih dari 50.000 pembayaran privat per detik"}]' />

## Ringkasan

- Dompet terlindungi saat ini harus mencoba mendekripsi sebagian besar blockchain untuk menemukan pembayarannya sendiri. Inilah alasan utama sinkronisasi terlindungi berjalan lambat.
- Tachyon menggantikannya dengan **sinkronisasi oblivious**: dompet mengambil data yang dibutuhkan tanpa memindai semuanya dan tanpa memberi tahu server bagian mana yang diminta.
- Fitur ini juga memindahkan detail pembayaran keluar dari blockchain dan ke dalam permintaan pembayaran itu sendiri, sehingga menyederhanakan protokol dan memberi dompet tanggung jawab lebih besar.
- Ini adalah proposal, bukan fitur yang sudah dirilis, dan memerlukan upaya rekayasa sebesar peningkatan Sapling.

## Masalah yang diatasi Tachyon

Zcash menyembunyikan penerima pembayaran. Itulah tujuannya, tetapi hal ini menimbulkan masalah yang pelik: jika tidak ada yang bisa mengetahui siapa pemilik suatu pembayaran, bagaimana dompet Anda menemukan pembayaran milik Anda?

Di Bitcoin, hal ini mudah. Alamat bersifat publik, sehingga dompet dapat bertanya kepada server, “Apa yang dikirim ke alamat ini?” lalu mendapatkan jawabannya. Dompet Zcash tidak dapat mengajukan pertanyaan itu, karena tindakan tersebut akan mengungkapkan hal yang dirancang untuk disembunyikan oleh pool terlindungi.

Karena itu, Zcash melakukan hal yang berbeda. Pengirim mengenkripsi detail pembayaran dan menempatkannya di dalam transaksi itu sendiri. Dompet Anda kemudian memeriksa transaksi di blockchain dan mencoba mendekripsi satu per satu. Hampir semua upaya gagal, dan beberapa yang berhasil adalah pembayaran Anda. Cara ini disebut **dekripsi coba-coba**. Cara ini menjaga privasi dan berfungsi dengan benar, tetapi lambat.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Masalahnya terletak pada hal yang menentukan banyaknya pekerjaan. Upaya yang dilakukan dompet Anda ditentukan oleh ukuran blockchain, bukan oleh jumlah pembayaran yang Anda terima. Seseorang yang belum pernah menerima pembayaran harus melakukan pekerjaan yang hampir sama banyaknya dengan seseorang yang menerimanya setiap hari. Seiring pertumbuhan Zcash, masalah ini semakin parah bagi semua orang. Mengutip proposal tersebut, cara ini “memang tidak dapat diskalakan.”

## Perubahan yang dibawa Tachyon

Tachyon mengatasi masalah hingga ke akarnya: blockchain tidak lagi digunakan sebagai saluran pengiriman rahasia pembayaran.

Sebagai gantinya, detail yang Anda perlukan disertakan langsung dalam permintaan pembayaran, di luar blockchain. Permintaan pembayaran, URI, atau kode QR memuat informasi yang sebelumnya dienkripsi ke dalam transaksi. Sean Bowe menggambarkan ini sebagai penerapan **pembayaran di luar blockchain** untuk pertama kalinya dalam protokol terlindungi Zcash. Setelah blockchain tidak lagi memuat informasi tersebut, dompet Anda tidak perlu mencarinya, sehingga masalah dekripsi coba-coba pun hilang.

Dompet Anda tetap perlu mengetahui status blockchain terkini agar dapat melakukan pengeluaran. Inilah bagian kedua dari rancangan tersebut, yaitu **sinkronisasi oblivious**: cara bagi dompet untuk mengambil hal-hal tertentu yang diperlukan tanpa mengungkapkan kepada server apa yang diminta.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Artinya bagi pengguna dompet

- **Waktu sinkronisasi tidak lagi bertambah seiring pertumbuhan blockchain.** Waktu yang diperlukan dompet Anda untuk mengejar ketertinggalan akan mengikuti aktivitas Anda sendiri, bukan ukuran Zcash.
- **Pembayaran lebih mirip dengan menyerahkan tagihan kepada seseorang.** Permintaan pembayaran memuat informasi yang dibutuhkan penerima, sehingga interaksi antara pengirim dan penerima menjadi lebih penting daripada saat ini.
- **Dompet memikul tanggung jawab lebih besar.** Karena blockchain tidak lagi menyimpan salinan terenkripsi detail pembayaran Anda, kehilangan data dompet menjadi lebih berdampak. Pencadangan dan pemulihan bukan lagi fitur protokol, melainkan hal yang harus ditangani dengan benar oleh perangkat lunak dompet.
- **Beberapa bagian yang sudah dikenal akan berpindah.** Tachyon memindahkan diversifikasi kunci, viewing key, dan alamat pembayaran keluar dari protokol inti ke lapisan dompet. Ini adalah salah satu bagian proposal yang paling berdampak dan masih dalam pembahasan.

## Perkembangan sejak proposal

| Tanggal | Peristiwa |
|---|---|
| 2 April 2025 | Sean Bowe menerbitkan proposal, [Tachyon: Penskalaan Zcash dengan Sinkronisasi Oblivious](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 Mei 2025 | Tulisan lanjutan, [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/), mengkaji implikasi konsensus dan protokol |
| Juli 2026 | [Zakura](/zcash-tech/zakura-node), full node yang dibangun bersama oleh tim Tachyon dan Valar Group, dirilis |
| 17 September 2026 | Cakupan yang disepakati untuk NU7 tidak mencakup Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 September 2026 | Udon, komponen yang pertama kali dikembangkan untuk Tachyon, dirilis sebagai bagian dari Zakura Common, pustaka kriptografi bersama ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 November 2026 | NU7 diaktifkan pada blok 3.543.405 dengan target blok 25 detik, tanpa format transaksi baru ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Laporan CoinDesk tentang perilisan Udon menjelaskan batasannya dengan cermat: Udon tidak menunjukkan kecepatan Tachyon, dan peningkatan tersebut masih memerlukan pengembangan lebih lanjut serta tinjauan keamanan sebelum dapat dipertimbangkan untuk diaktifkan. Laporan yang sama menyebutkan bahwa sasaran jangka panjang yang ditetapkan oleh Sean Bowe dan Dev Ojha adalah lebih dari 50.000 pembayaran privat per detik.

Menurut ringkasan BigGo Finance atas pernyataan Bowe dan Ojha, yang merupakan sumber sekunder, rencana tersebut terdiri dari tiga bagian: proof rekursif agar node memeriksa satu proof per blok, bukan satu proof per transaksi terlindungi; kompresi himpunan nullifier; dan pengambilan informasi privat agar dompet dapat menemukan pembayarannya tanpa mengungkapkan pembayaran mana yang dicari. Anggap ini sebagai penjelasan tentang tujuan, bukan spesifikasi.

## Tinjauan lebih mendalam bagi pembaca teknis

Tachyon dijelaskan sebagai perubahan yang kompatibel ke belakang terhadap protokol Orchard. Perubahan ini dapat diterapkan sebagai peningkatan pada pool Orchard yang sudah ada atau sebagai pool terlindungi terpisah yang diakses melalui [turnstile](/zcash-tech/the-turnstile), mekanisme yang sama dengan yang digunakan Zcash untuk Ironwood. Pilihan ini memengaruhi penerapan, bukan desainnya.

Desain ini mempertahankan beberapa hal dari Orchard: pengacakan ulang kunci RedPallas, komitmen nilai homomorfik dan tanda tangan pengikat, serta struktur kunci terpartisi yang memungkinkan perangkat mendelegasikan pembuatan proof tanpa menyerahkan kewenangan untuk membelanjakan dana.

Upaya penskalaan mengandalkan **data yang membawa proof**, sebuah teknik yang menyertakan proof kebenarannya bersama data. Dengan demikian, penggabungan data tersebut dengan data lain yang juga membawa proof menghasilkan sesuatu yang mewarisi dan memperluas proof-proof tersebut. Inilah yang memungkinkan banyak pekerjaan terverifikasi diringkas menjadi sesuatu yang kecil dan cepat diperiksa. Halo, yang ditemukan oleh tim di balik Zcash, menjadikan data yang membawa proof cukup praktis untuk dikembangkan lebih lanjut.

Bagian ketiga adalah **agregat transaksi terlindungi**, yang mengubah cara perubahan status terlindungi dikomunikasikan dan berdampak pada cara penandatanganan dilakukan.

## Status pekerjaan

Tachyon adalah **proposal, bukan fitur yang sudah dirilis**. Proposal ini disebut sebagai kandidat untuk NU7, tetapi NU7 kini sudah aktif dan memuat hal yang berbeda: target blok 25 detik, pembagian baru biaya transaksi, dan penghentian transaksi versi 4. Belum ada tanggal aktivasi yang ditetapkan untuk Tachyon, dan penulis proposal menyebutnya sebagai rencana yang dapat dijalankan, tetapi membutuhkan upaya rekayasa yang sebanding dengan Sapling. Beberapa pertanyaan yang lebih sulit sengaja ditunda untuk dibahas kemudian.

Pekerjaan terkait sudah mulai terlihat. [Zakura](/zcash-tech/zakura-node) menampilkan pratinjau beberapa perubahan di tingkat jaringan, dan riset [pengambilan informasi privat](/zcash-tech/private-information-retrieval) mencoba mengatasi hambatan pemindaian yang sama dari sudut pandang berbeda.

## Kesalahpahaman umum

- **Tachyon belum aktif.** Belum ada dompet yang menggunakannya dan belum ada peningkatan yang mengaktifkannya.
- **Tachyon tidak termasuk dalam NU7.** NU7 diaktifkan pada 6 November 2026 tanpa fitur ini. Peningkatan tersebut mencakup blok yang lebih singkat, daur ulang biaya, dan penghentian transaksi versi 4.
- **Tachyon tidak sama dengan Ironwood.** Ironwood diaktifkan pada Juli 2026 dan menangani pool Orchard serta turnstile. Tachyon adalah proposal terpisah yang muncul kemudian dan membahas penskalaan.
- **Tachyon tidak mengurangi privasi.** Tujuannya adalah mempertahankan ketakterbedaan ledger sekaligus menghilangkan biaya penskalaan, bukan menukar privasi dengan kecepatan.
- **Verifikasi zk-SNARK bukanlah hambatannya.** Proposal ini menjelaskan secara tegas bahwa bagian yang lambat adalah cara dompet menemukan dan menyelaraskan status, bukan biaya untuk memeriksa proof.
- **Udon bukan Tachyon.** Udon adalah salah satu komponen yang dibuat untuk Tachyon dan dirilis lebih awal di dalam perangkat lunak bersama. Udon tidak mengaktifkan apa pun di jaringan.

## Glosarium

| Istilah | Arti |
|---|---|
| Dekripsi coba-coba | Mencoba mendekripsi transaksi satu per satu untuk menemukan transaksi yang ditujukan kepada Anda |
| Distribusi rahasia in-band | Menempatkan rahasia pembayaran di dalam transaksi pada blockchain, seperti yang dilakukan Zcash saat ini |
| Pembayaran di luar blockchain | Mengirimkan detail pembayaran secara langsung antara pengirim dan penerima, bukan melalui blockchain |
| Sinkronisasi oblivious | Mengambil data blockchain yang dibutuhkan dompet tanpa mengungkapkan data mana yang diminta |
| Data yang membawa proof (PCD) | Data yang disertai proof kebenarannya, sehingga proof dapat digabungkan dan dikompresi |
| Agregat transaksi terlindungi | Cara Tachyon menggabungkan perubahan status terlindungi, yang mengubah cara perubahan tersebut dikomunikasikan dan ditandatangani |
| Ketakterbedaan Ledger | Sifat yang membuat transaksi terlindungi tidak dapat dibedakan satu sama lain |

## Tanya jawab

<FaqItem q="Apakah ini akan mempercepat sinkronisasi dompet saya?">
Itulah tujuannya. Waktu sinkronisasi akan mengikuti aktivitas Anda sendiri, bukan ukuran blockchain. Belum ada yang dirilis, jadi belum ada angka hasil pengukuran yang dapat dikutip.
</FaqItem>

<FaqItem q="Apakah saya perlu melakukan sesuatu sekarang?">
Tidak. Tachyon adalah proposal. Jika diadopsi, proposal ini akan diterapkan melalui peningkatan jaringan dengan pemberitahuan seperti biasanya.
</FaqItem>

<FaqItem q="Apakah penghapusan viewing key berarti saya tidak bisa lagi membagikan akses baca?">
Proposal ini memindahkan kemampuan tersebut dari protokol inti ke lapisan dompet. Bentuk penerapannya masih menjadi salah satu pertanyaan terbuka.
</FaqItem>

<FaqItem q="Apakah dana saya berisiko jika Tachyon dirilis?">
Penerapan akan menggunakan peningkatan Orchard atau turnstile. Keduanya dirancang agar nilai berpindah sesuai aturan akuntansi publik. Halaman [Ironwood](/zcash-tech/ironwood) menjelaskan penggunaan turnstile.
</FaqItem>

## Halaman terkait

- [Pengambilan Informasi Privat](/zcash-tech/private-information-retrieval) - pendekatan lain untuk mengatasi hambatan pemindaian dompet yang sama
- [Zakura Node](/zcash-tech/zakura-node) - node yang dibangun bersama oleh tim Tachyon dan Valar Group
- [Ironwood](/zcash-tech/ironwood) - peningkatan yang diaktifkan pada Juli 2026 dan sering disalahartikan sebagai Tachyon
- [Turnstile](/zcash-tech/the-turnstile) - mekanisme yang dapat digunakan Tachyon jika diterapkan sebagai pool tersendiri
- [Keamanan Pascakuantum](/zcash-tech/post-quantum-security) - pekerjaan protokol jangka panjang
- [Cara Zcash Diatur](/start-here/how-zcash-is-organized) - pihak yang mengerjakan ini dan bagaimana ekosistem saling terkait

## Sumber

- [Tachyon: Penskalaan Zcash dengan Sinkronisasi Oblivious](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 April 2025, proposal awal
- [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 Mei 2025, implikasi konsensus dan protokol
- [Blog Sean Bowe](https://seanbowe.com/blog/) - tempat seri Tachyon diterbitkan
- [tachyon.z.cash](https://tachyon.z.cash/) - situs proyek
- [CoinDesk, 29 September 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon dirilis sebagai bagian dari Zakura Common
- [CoinDesk, 6 November 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 mulai aktif
