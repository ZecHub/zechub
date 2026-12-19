# Turnstile

## Ringkasan

- Turnstile adalah aturan akuntansi publik yang melacak nilai yang masuk dan keluar dari setiap pool terlindungi
- Aturan ini memungkinkan siapa pun memverifikasi bahwa suatu pool tidak pernah mengeluarkan nilai lebih banyak daripada yang dimasukkan, meskipun transaksi di dalamnya bersifat privat
- Aturan ini melindungi pasokan ZEC dari bug tersembunyi, karena koin palsu tidak dapat keluar dari suatu pool tanpa membuat hitungannya tidak cocok
- Pembayaran di dalam suatu pool tetap privat. Transaksi yang memindahkan ZEC antar-pool menunjukkan jumlah yang dipindahkan
- Migrasi Orchard ke Ironwood melintasi turnstile, sehingga saldo pool publik menunjukkan jumlah nilai yang telah berpindah

## Tantangannya

Shielded Zcash menyembunyikan jumlah, pengirim, dan penerima. Privasi itulah tujuannya. Namun, hal ini menimbulkan pertanyaan sulit: jika tidak ada yang bisa melihat isi pool terlindungi, bagaimana orang tahu bahwa jumlah total ZEC sudah benar? Bagaimana Anda mengaudit uang yang tidak dapat Anda lihat?

Jika suatu bug memungkinkan seseorang memalsukan koin di dalam pool terlindungi, pemalsuan itu akan tersembunyi oleh privasi yang sama dengan yang melindungi pengguna yang jujur. Tanpa mekanisme pengaman, ketidakpastian ini akan mengikis kepercayaan terhadap seluruh pasokan. Turnstile adalah mekanisme pengaman yang mengatasi masalah ini.

## Apa itu turnstile

Bayangkan setiap pool terlindungi sebagai sebuah ruangan dengan satu pintu yang jumlahnya dicatat. Setiap kali nilai masuk ke pool dari luar, atau keluar dari pool untuk dikirim ke tempat lain, nilai tersebut melewati pintu dan dicatat secara publik. Transaksi di dalam ruangan tetap privat, tetapi jumlah berjalan di pintu dapat dilihat semua orang.

Aturannya sederhana: suatu pool tidak boleh mengeluarkan nilai lebih banyak daripada yang telah masuk. Node menolak blok apa pun yang akan membuat saldo pool menjadi negatif. Jumlah yang diyakini berada di dalam pool selalu diketahui, karena nilainya hanyalah jumlah total yang masuk dikurangi jumlah total yang keluar. Pencatatan publik inilah yang disebut turnstile.

## Cara kerjanya

Zcash memiliki beberapa pool terlindungi sepanjang sejarahnya, seperti Sprout, Sapling, dan Orchard. Nilai berpindah antara blockchain transparan dan pool-pool ini, dan terkadang berpindah di antara pool itu sendiri. Turnstile mengawasi perpindahan tersebut:

1. Saat ZEC masuk ke pool terlindungi, jumlahnya ditambahkan ke saldo publik pool tersebut
2. Saat ZEC keluar dari suatu pool, jumlahnya dikurangi
3. Jaringan menolak blok apa pun yang akan membuat saldo pool menjadi negatif, yang berarti nilai yang keluar lebih banyak daripada yang pernah masuk
4. Setiap transaksi hanya menunjukkan arus bersihnya ke dalam atau ke luar suatu pool, yaitu saldo nilainya. Untuk pembayaran di dalam satu pool, nilainya hanya berupa biaya

Jaringan melacak saldo setiap pool nilai dengan cara ini, termasuk Sprout, Sapling, Orchard, pool Ironwood yang baru, serta saldo transparan dan lockbox. Karena itu, meskipun isi persis suatu pool tersembunyi, jumlah maksimum yang dapat keluar selalu dibatasi oleh jumlah yang telah masuk. Inflasi tersembunyi tidak dapat lolos ke peredaran.

## Cara memeriksa saldo nilai

Pencatatan di pintu hanya dapat dipercaya karena setiap transaksi diwajibkan membuktikan bahwa nilai yang dipindahkan benar, meskipun jumlahnya sendiri tetap tersembunyi. Setiap transaksi terlindungi memublikasikan satu angka yang jujur: nilai bersih yang dipindahkan ke dalam atau ke luar pool, yang disebut saldo nilainya. Saldo nilai positif berarti dana keluar dari pool menuju sisi transparan, sedangkan saldo negatif berarti dana masuk. Detail privat tetap tersegel, tetapi angka bersih tunggal ini bersifat publik dan dijumlahkan oleh turnstile.

Bagian cerdasnya adalah cara transaksi membuktikan bahwa angka publik tersebut benar tanpa mengungkap jumlah privat di baliknya. Mekanismenya berbeda untuk setiap pool, dan inilah cara kerja turnstile yang sesungguhnya.

Di pool Sprout yang asli, setiap transaksi menggunakan JoinSplit. JoinSplit membelanjakan dua note tersembunyi dan membuat dua note baru, serta membawa dua kolom publik: vpub_old, nilai yang masuk ke pool terlindungi dari sisi transparan, dan vpub_new, nilai yang keluar dari pool kembali ke sisi transparan. Setiap JoinSplit harus seimbang secara mandiri, dan proof zero-knowledge-nya menjamin bahwa input tersembunyi dan output tersembunyi berjumlah dengan benar. Saldo pool Sprout hanyalah jumlah berjalan dari semua vpub_old dikurangi semua vpub_new di seluruh blockchain. Inilah alasan Sprout menjadi contoh yang berguna nanti: karena vpub_old adalah satu-satunya cara nilai dapat masuk ke pool, satu aturan yang menonaktifkannya dapat menutup pool untuk selamanya.

Di Sapling, Orchard, dan Ironwood, saldo dibuktikan dengan cara yang lebih cerdas, menggunakan tanda tangan pengikat. Alih-alih setiap transfer harus seimbang secara mandiri, seluruh transaksi berkomitmen pada setiap jumlah tersembunyi menggunakan komitmen nilai. Komitmen nilai adalah amplop tersegel untuk sebuah angka, yang dibuat dengan komitmen Pedersen homomorfik, yang memiliki sifat khusus: amplop-amplop tersebut dapat dijumlahkan dan dikurangkan tanpa membukanya. Jaringan menjumlahkan semua komitmen input, mengurangkan semua komitmen output, lalu membandingkan hasilnya dengan satu angka bersih yang dinyatakan dalam transaksi, yaitu kolom valueBalance-nya. Hanya transaksi yang jumlah tersembunyinya benar-benar cocok dengan valueBalance publik tersebut yang dapat menghasilkan tanda tangan pengikat yang valid atas komitmen gabungan. Jika seseorang mencoba memindahkan nilai lebih banyak daripada yang dinyatakannya, komitmen-komitmen tersebut tidak akan cocok, tanda tangan pengikat tidak akan terverifikasi, dan transaksi akan ditolak. Ironwood menggunakan protokol Orchard yang sama, sehingga cara kerjanya pun sama.

Hal ini juga membuat transfer antar-pool aman untuk diperiksa. Saat dana berpindah dari satu pool terlindungi ke pool lainnya, misalnya dari Orchard ke Ironwood, transaksi tidak dapat menyembunyikan jumlahnya dari pencatatan. Setiap pool memiliki saldo nilai sendiri yang harus dipenuhi oleh proof-nya masing-masing: sisi Orchard harus menunjukkan arus keluar yang cocok melalui tanda tangan pengikatnya, dan sisi Ironwood harus menunjukkan arus masuk yang sesuai melalui tanda tangan pengikatnya sendiri. Nilai yang keluar dari satu pool dan nilai yang masuk ke pool lainnya masing-masing dibuktikan secara terpisah, sehingga perpindahan antar-pool sebenarnya merupakan dua lintasan turnstile dalam satu transaksi: satu keluar, satu masuk, dan keduanya dicatat secara publik meskipun jumlah yang mendasarinya tetap privat.

Jadi, turnstile bukanlah soal kepercayaan. Setiap transaksi membuktikan secara matematis dampak bersihnya sendiri, jaringan menjumlahkan dampak bersih yang telah dibuktikan tersebut untuk setiap pool, dan aturan konsensus (ZIP 209) menolak blok apa pun yang akan membuat saldo pool menjadi negatif. Proof di tingkat transaksi, penegakan di tingkat blockchain.

## Mengapa ini penting

Turnstile memberikan tiga hal sekaligus kepada Zcash.

Pertama, turnstile membatasi risiko pada bagian tertentu. Bug kriptografis di satu pool hanya berdampak pada pool tersebut, karena turnstile mencegah nilai palsu menyeberang ke pasokan yang lebih luas.

Kedua, turnstile memungkinkan komunitas memverifikasi pasokan secara retrospektif. Jika bug ditemukan kemudian, catatan turnstile menunjukkan apakah nilai yang keluar dari suatu pool pernah lebih banyak daripada yang masuk. Catatan yang bersih merupakan bukti kuat bahwa pemalsuan tidak pernah dimanfaatkan.

Ketiga, turnstile menjaga privasi pembayaran di dalam pool sambil melakukan semua hal ini. Setiap transaksi hanya memublikasikan arus bersihnya ke dalam atau ke luar suatu pool, yang untuk pembayaran di dalam satu pool hanya berupa biaya. Transfer antar-pool, seperti dari Orchard ke Ironwood, menunjukkan jumlah yang melintas. Kemampuan untuk diaudit dan privasi dapat berjalan berdampingan. Hal ini tidak biasa dan merupakan salah satu keunggulan Zcash yang tidak banyak diketahui.

## Turnstile dalam praktik

Turnstile bukan hal baru, dan telah digunakan pada momen-momen penting dalam sejarah Zcash.

Saat Zcash berpindah dari pool Sprout yang asli menuju pool Sapling yang lebih baru, turnstile menjaga proses transisi tersebut. Pool Sprout kemudian dibatasi agar tidak dapat menerima arus masuk baru, sehingga mendorong pengguna untuk bermigrasi sementara turnstile menjaga keakuratan pencatatannya. NU7, yang diaktifkan pada 6 November 2026, melangkah lebih jauh: ZEC yang masih berada di Sprout tidak dapat lagi dibelanjakan. Lihat [Sprout](/zcash-tech/sprout).

Desain yang sama kini menjaga perpindahan dari Orchard ke Ironwood. Pada 2026, bug soundness ditemukan dan diperbaiki dalam sistem pembuktian Orchard. Tidak ada bukti bahwa bug tersebut pernah dimanfaatkan, tetapi karena aktivitas terlindungi bersifat privat, kepastian tidak mungkin diperoleh. Tindakan yang diambil adalah menutup pool Orchard yang lama untuk setoran baru dan memungkinkan semua orang memindahkan dana melalui turnstile ke Ironwood, pool baru yang menggunakan protokol yang telah diperbaiki. Dana yang tetap berada di Orchard masih dapat dibelanjakan, dan tidak ada tenggat untuk memindahkannya. Segala sesuatu yang melintasi turnstile akan dihitung, sehingga koin palsu hipotetis yang tertinggal tidak dapat ikut berpindah tanpa membuat hitungannya tidak cocok.

## Penghentian pool satu arah

Turnstile memungkinkan pool lama dihentikan dengan aman, hanya ke satu arah, tanpa pernah melanggar jaminan pasokan. Caranya adalah menutup pintu masuk sambil membiarkan pintu keluar tetap terbuka.

Sprout adalah contoh yang paling jelas. Untuk menghentikannya, ZIP 211 menambahkan satu aturan konsensus: mulai dari ketinggian aktivasi, kolom vpub_old pada setiap JoinSplit harus bernilai nol. Karena vpub_old adalah satu-satunya cara nilai dapat masuk ke Sprout, memaksanya menjadi nol berarti tidak ada nilai baru yang dapat masuk lagi, sementara nilai tetap dapat mengalir keluar ke sisi transparan atau diteruskan ke Sapling. Pool tersebut menjadi pool satu arah. Pool itu hanya dapat dikuras, bukan diisi. Turnstile terus melakukan pencatatan, sehingga saldo dapat berkurang saat dana keluar, tetapi tidak dapat bertambah dan tidak pernah bisa menjadi negatif.

Migrasi dari Orchard ke Ironwood menggunakan gagasan yang sama. Pada peningkatan NU6.3 (blok 3,428,143, 28 Juli 2026), pool Orchard ditutup untuk arus masuk baru, dan dompet dapat mengirim dana Orchard melintasi turnstile ke pool Ironwood yang baru. Orchard menjadi pool satu arah yang hanya dapat dikosongkan. Karena setiap arus keluar merupakan lintasan turnstile yang harus dibuktikan, nilai palsu hipotetis yang tertinggal di Orchard tidak dapat diam-diam ikut keluar bersama dana yang sah. Nilai itu terjebak di dalam pool yang hanya dapat dikuras dan diawasi di pintunya. Seiring waktu, hal ini mengosongkan pool lama dan memungkinkan siapa pun memastikan bahwa nilai yang keluar tidak pernah lebih banyak daripada nilai yang benar-benar masuk.

Inilah alasan yang lebih mendasar mengapa turnstile penting, di luar sekadar pencatatan. Turnstile adalah mekanisme yang memungkinkan Zcash menghentikan pool terlindungi, baik untuk mengurangi kompleksitas seperti pada Sprout maupun untuk memulihkan keadaan setelah bug ditemukan seperti pada Orchard, sambil mempertahankan jaminan pasokan yang berkelanjutan, publik, dan dapat dibuktikan.

## Kesalahpahaman umum

- Turnstile tidak mengungkap siapa yang mengirim apa kepada siapa. Namun, turnstile menunjukkan jumlah setiap transaksi yang memindahkan ZEC antar-pool
- Turnstile tidak mengidentifikasi pemalsu. Turnstile membatasi jumlah yang dapat keluar dari suatu pool, sehingga melindungi pasokan
- Turnstile bukanlah temuan baru untuk Ironwood. Turnstile sudah menjaga penghentian Sprout sebelum Ironwood
- Jumlah total pool yang bersifat publik tidak melemahkan privasi pembayaran di dalam pool. Perpindahan ZEC antar-pool menunjukkan jumlah yang dipindahkan, sehingga ZIP 318, sebuah draf, merekomendasikan agar dompet bermigrasi menggunakan jumlah standar seiring waktu

## Sumber

1. [ZIP 209: Melarang Saldo Pool Nilai Blockchain di Luar Rentang](https://zips.z.cash/zip-0209) - aturan konsensus yang mendasari turnstile
2. [ZIP 211: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Blockchain Sprout](https://zips.z.cash/zip-0211) - cara pool Sprout ditutup untuk setoran baru
3. [ZIP 258: NU6.3](https://zips.z.cash/zip-0258) - peningkatan yang memperkenalkan pool Ironwood dan mengarahkan nilai melintasi turnstile
3. [ZIP 318: Migrasi dari Orchard ke Ironwood](https://zips.z.cash/zip-0318) - panduan draf bagi dompet untuk bermigrasi menggunakan jumlah standar
4. [Penegakan Turnstile untuk Mencegah Pemalsuan](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - penjelasan awal dari Electric Coin Company
5. [Zcash Spesifikasi Protokol](https://zips.z.cash/protocol/protocol.pdf) - lihat bagian tentang saldo dan tanda tangan pengikat untuk penjelasan lengkap
6. [Pool Nilai, Buku Zebra](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - cara node melacak saldo nilai setiap pool

## Halaman terkait

- [Pool Terlindungi](/using-zcash/shielded-pools) - cara transaksi terlindungi Zcash menjaga detail tetap privat
- [Halo](/zcash-tech/halo) - sistem proof di balik pool Orchard
- [Ironwood](/zcash-tech/ironwood) - pool yang menggantikan Orchard
- [Hal yang dapat dilihat penjelajah blok di Zcash](/zcash-tech/what-a-block-explorer-can-see) - tampilan pencatatan publik dari luar
- [Peningkatan Jaringan](/start-here/network-upgrades) - cara Zcash mengaktifkan perubahan seperti pool terlindungi baru
