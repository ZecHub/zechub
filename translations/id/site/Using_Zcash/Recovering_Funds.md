# Pemulihan Dana Dompet Zcash

> **NU7 diaktifkan di Mainnet pada 6 November 2026 (UTC), pada blok 3.543.405.** Ini melarang transaksi versi 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), dan dana Sprout hanya dapat dibelanjakan dalam transaksi versi 4, sehingga jalur migrasi keluar dari pool Sprout lama tidak lagi berfungsi.
>
> **Sprout kini dibekukan dalam es.** Alat yang ada tidak lagi dapat memindahkan dana Sprout ke Sapling, alamat transparan, atau tujuan lainnya. ZIP 2003 tidak membakar dana Sprout dan membuka kemungkinan metode pemulihan di masa depan, tetapi saat ini tidak ada yang direncanakan. Jika kamu memegang kunci Sprout, simpanlah dengan aman.

Jalur pemulihan mana yang berfungsi bergantung pada apa yang masih kamu miliki dan di mana dananya berada. Seed, spending key, viewing key, dan file dompet tidak dapat saling dipertukarkan. Frasa pemulihan dapat menurunkan kunci dompet untuk banyak dompet, tetapi tidak menggantikan setiap kunci lama atau file dompet. Viewing key dapat mengungkap aktivitas terlindungi tetapi tidak dapat mengotorisasi pembelanjaan.

## Keamanan dan tanggung jawab

Sangat penting bagi pengguna untuk memahami risiko yang terlibat dalam menangani private key dan menjaga kunci-kunci ini agar terlindung dari akses tidak sah. Keamanan dana bergantung pada tanggung jawab pengguna untuk menjaga private key mereka. Pemulihan bergantung pada memiliki wewenang pembelanjaan yang benar dan jalur yang saat ini didukung untuk pool yang menyimpan dana. Jaga kerahasiaan materi pemulihan dan jangan pernah membagikan seed, spending key, atau file dompet kepada siapa pun yang tidak kamu percayai.

## Mulai dari apa yang kamu miliki

> **Sebelum memulai:** pertama-tama tentukan **apa yang sedang kamu pulihkan dan materi pemulihan apa yang masih kamu miliki**. Seed dompet terkini atau spending key non-Sprout yang didukung mungkin hanya perlu pemulihan biasa. Materi lama — seperti seed Zecwallet Lite, `wallet.dat` lama, atau spending key Sapling atau Sprout yang berdiri sendiri — mungkin memerlukan jalur pemulihan khusus.
>
> Jika kamu mengira dananya berada di **Sprout**, pastikan bahwa kamu masih memiliki wewenang pembelanjaan sebelum meluangkan waktu untuk pemulihan. Alamat `zc...` atau materi viewing saja tidak cukup untuk memindahkan dana.
>
> **YWallet tidak lagi mendukung Zcash setelah Ironwood.** Gunakan **Zkool** untuk pemulihan non-Sprout biasa dari seed dan kunci yang didukung. Gunakan **Argos** untuk pemulihan Zecwallet Lite, file dompet lama, dan spending key Sapling/Sprout yang berdiri sendiri. Untuk Sprout, Argos adalah jalur pertama yang harus dicoba; panduan lapangan lengkap membahas cadangan sidecar lama.
>
> Gunakan tabel di bawah ini berdasarkan **apa yang sebenarnya kamu miliki**, bukan alat pemulihan yang kamu ingat pernah gunakan.

| Yang kamu miliki | Mulai dari sini |
| --- | --- |
| Frasa pemulihan atau **spending key non-Sprout** yang didukung dari dompet terkini atau yang baru dipelihara, termasuk materi YWallet Zcash lama | [Zkool](#fund-recovery-with-zkool) |
| **Hanya viewing key** | Zkool dapat mengimpor viewing key yang didukung untuk akses hanya-baca, tetapi viewing key tidak dapat mengotorisasi pembelanjaan pemulihan. Temukan seed atau spending key yang sesuai. |
| Seed **Zecwallet Lite** 24 kata | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite atau zcashd `wallet.dat`, atau spending key Sapling / Sprout yang berdiri sendiri | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Per 18 September 2026, v1.3.0 adalah versi terkini dan disarankan; gunakan v1.2.0 atau lebih baru untuk pemulihan `wallet.dat` dan Sprout. |
| Materi Sprout yang tidak dapat ditangani Argos, atau pemulihan di mana kamu ingin komponen lama berada dalam kendalimu sendiri | Gunakan rute sidecar lama di [panduan lapangan lengkap](/research/zec-pool-migration/view). |
| Tidak ada seed atau spending key yang berfungsi, tetapi ada perangkat terkunci, kata sandi yang terlupakan, atau disk yang rusak | [Pemulihan profesional](#professional-recovery-when-you-do-not-have-the-seed). Jangan pernah mengirim seed atau spending key yang berfungsi kepada seseorang yang menghubungimu tanpa diminta. |

## Dana terlindungi lama: Sprout, Sapling, dan Orchard

ZEC terlindungi yang lebih lama mungkin perlu dimigrasikan sebagai bagian dari pemulihan. Rutenya bergantung pada pool terlindungi mana yang saat ini menyimpan dana.

### Rute mana untuk pool mana

| Dana kamu berada di | Rute migrasi | Yang harus dilakukan |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Jika kamu memiliki `wallet.dat` atau spending key Sprout yang berdiri sendiri, coba dulu jalur pemulihan Argos terkini. Jika Argos tidak cocok, gunakan rute sidecar lama di panduan lapangan lengkap. Sprout harus mendarat di Sapling terlebih dahulu, lalu bergerak maju ke Ironwood. Sejak NU7 diaktifkan (blok 3.543.405), dana Sprout tidak dapat dipindahkan di Mainnet; lihat catatan di atas. |
| **Sapling** | **Sapling → Ironwood** | Tidak diperlukan lingkungan pemulihan Sprout. Gunakan dompet terkini yang dapat memulihkan atau membelanjakan akun Sapling spesifikmu sekaligus menyusun transaksi Ironwood. Dukungan Ironwood saja tidak membuktikan dukungan pemulihan Sapling lama. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanya untuk keluar. Gunakan alur migrasi Orchard-ke-Ironwood bawaan dompet kompatibel terkini. Lihat [Dana yang dipulihkan dan pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Alur keputusan lima pertanyaan

1. **Apakah ini Sprout?** Frasa pemulihan saja mengarah ke jalur pemulihan era Sapling/Orchard yang lebih baru, bukan Sprout. Alamat `zc...`, atau dompet yang dipulihkan yang melaporkan saldo Sprout, mengarah ke Sprout.
2. **Materi pemulihan apa yang kamu miliki?** Cari `wallet.dat`, komputer lama atau datadir, cadangan `z_exportwallet`, atau spending key Sprout yang diekspor. Alamat `zc...` saja tidak cukup.
3. **Argos atau sidecar lama?** Jika kamu memiliki `wallet.dat` atau spending key Sprout yang berdiri sendiri dan hanya ingin mengeluarkan dananya, coba [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) terlebih dahulu. Gunakan rute sidecar lama di panduan lapangan lengkap jika Argos tidak dapat menangani materi tersebut atau jika kamu ingin seluruh tumpukan pemulihan berada dalam kendalimu sendiri.
4. **Apakah kamu sudah memiliki datadir zcashd yang tersinkronisasi dan tidak dipangkas?** Ini hanya penting untuk rute sidecar lama. Salin data node yang ada hanya setelah penonaktifan yang bersih; jika tidak, panduan lapangan membahas opsi snapshot/dari awal.
5. **Ke mana dananya berakhir?** **Ironwood.** Sprout melewati Sapling terlebih dahulu karena tidak ada satu transaksi langsung dari Sprout ke Ironwood. Jangan berhenti di Sapling.

### Panduan Lapangan Lengkap Migrasi Pool ZEC

Untuk referensi migrasi lengkap, termasuk rute pemulihan yang terperinci, perintah, biaya, persyaratan perangkat keras, pertimbangan privasi, pemecahan masalah, dan catatan sumber, baca panduan lengkapnya.

**Versi 1.1 · Diperbarui 18 September 2026**

[Baca Panduan Lapangan Lengkap Migrasi Pool ZEC di ZecHub](/research/zec-pool-migration/view)

## Pemulihan Dana dengan Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) adalah penerus Zcash yang terpelihara dari YWallet oleh developer yang sama. Ini mendukung jalur pemulihan transparan dan terlindungi modern, termasuk kunci Sapling lama, tetapi **bukan Sprout**.

Dua situasi dibahas di sini:

1. **Memulihkan akun** dari frasa pemulihan, private key, atau viewing key
2. **Menyapu dana** keluar dari dompet yang hanya pernah mendukung alamat transparan

### 1) Memulihkan Akun

1. Instal Zkool dari [halaman rilis](https://github.com/hhanh00/zkool2/releases) lalu buka
2. Di **Account Manager** (halaman utama), ketuk tombol **+** untuk menuju layar **New Account**
3. Masukkan **Account Name** untuk mengidentifikasi akun ini
4. Aktifkan **Restore Account?**. Ini akan menampilkan kolom kunci dan birth height
5. Tempelkan kuncimu ke **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool menerima frasa pemulihan, secret key Sapling, extended key transparan, dan viewing key yang didukung. Viewing key bersifat hanya-baca dan tidak dapat mengotorisasi pembelanjaan.
6. Masukkan **Birth Height** untuk akun lama. Zkool tidak memindai blok sebelum ketinggian ini, jadi pilih ketinggian yang lebih awal daripada aktivitas pertama dompet jika kamu tidak yakin. Birth height yang diatur terlalu akhir dapat membuat transaksi sungguhan tampak hilang.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Simpan akun, lalu sinkronkan

### Memulihkan seed dari dompet lain

Jika seed berasal dari dompet yang mengikuti ZIP 316 — termasuk ZODL (sebelumnya Zashi), Zingo, atau zcashd — aktifkan **Advanced Options** dan nyalakan **Use Internal Change** sebelum menyimpan.

ZIP 316 menggunakan alamat internal/change terpisah. Memulihkan salah satu akun ini tanpa **Use Internal Change** dapat membuat output change tampak hilang meskipun dananya masih ada.

Dua kolom lagi berada di bawah **Advanced Options**:

- **Extra Passphrase (optional)**, hanya jika dompet asli menggunakannya
- **Account Index**, jika dompet asli menyimpan beberapa akun pada satu seed. Dananya mungkin berada di bawah indeks yang berbeda

> **Kedua kolom ini hanya muncul setelah frasa pemulihan yang valid ada di kolom Key.** Dengan kolom kosong, atau berisi private key atau viewing key, Zkool hanya menampilkan **Use Internal Change** dan **H/W Ledger**. Tempelkan seed terlebih dahulu, lalu buka Advanced Options.

### 2) Menyapu Dana dari Dompet Hanya-Transparan

Jika dompet atau akun lama hanya menyimpan **ZEC transparan**, pulihkan akunnya terlebih dahulu, temukan setiap alamat transparan yang pernah digunakan, lalu pindahkan dananya ke tujuan terlindungi terkini yang kamu kendalikan. Jangan menganggap brand dompet lama selalu hanya-transparan; beberapa produk menambahkan dukungan terlindungi di versi yang lebih baru.

1. Pulihkan akun menggunakan langkah-langkah di atas
2. Buka akun dan pergi ke halaman **Receive Funds**
3. Ketuk ikon kaca pembesar di bilah atas (**Find other transparent addresses**). Dompet yang merotasi alamat, seperti Ledger dan Exodus, menghasilkan banyak alamat transparan dari satu seed, dan ini menemukan alamat yang menyimpan dana
4. **Reset dan sinkronkan akun setelahnya.** Alamat yang baru ditemukan hanya mengambil saldonya pada pemindaian berikutnya, jadi melewati langkah ini membuatnya tampak seolah-olah penyapuan tidak menemukan apa pun
5. Pergi ke halaman **Send**. Di sebelah saldo kamu akan menemukan tiga tombol ikon. Tombol-tombol ini tidak memiliki label teks, jadi arahkan kursor atau tekan lama untuk melihat namanya:
   - **Shield One** (perisai bergaris) memindahkan satu alamat transparan dalam satu waktu
   - **Shield All** (perisai penuh) memindahkan semuanya dari setiap alamat transparan sekaligus
   - **Unshield All** (gembok terbuka) bergerak ke arah sebaliknya, menuju alamat transparan

> **Shield One adalah pilihan yang lebih privat.** Melindungi beberapa alamat dalam satu transaksi secara publik mengaitkan alamat-alamat itu sebagai milik orang yang sama. Zkool sendiri memperingatkan tentang hal ini sebelum menjalankan Shield All.

6. Tinjau transaksi dan kirim

Unshield All berguna saat menarik dana ke exchange yang hanya menerima alamat transparan. Tombol pelindung hanya muncul jika akun memiliki alamat terlindungi, dan Unshield All hanya jika akun memiliki alamat transparan.

## Pemulihan dompet lama Zecwallet Lite dengan Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) tidak lagi dipelihara dan repositorinya diarsipkan. Derivasi seed-nya berbeda dari tata letak yang digunakan dompet terkini, jadi mengimpor frasa yang sama ke dompet modern dapat melewatkan dana yang tersimpan di alamat turunan tambahan Zecwallet Lite. [Argos](https://argos.sovright.com), dari Sovright, adalah ruang kerja pemulihan desktop yang dibuat untuk kasus ini dan kasus pemulihan lama lainnya.

Argos membaca seed Zecwallet Lite dan file dompet, zcashd `wallet.dat`, extended spending key Sapling yang berdiri sendiri, dan materi spending Sprout. Untuk Sprout, seed Zecwallet Lite saja tidak cukup karena kunci-kunci itu dihasilkan secara terpisah. Argos adalah alat pemulihan, bukan dompet sehari-hari: periksa materi sumbernya secara lokal, pindai, lalu sapu ke dompet terpelihara yang kamu kendalikan.

Least Authority [mengaudit](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) alat ini. Pemulihan itu sendiri gratis. Donasi opsional untuk Sovright dapat muncul selama penyapuan.

> **Jangan pernah mengetikkan seed ke sebuah situs web.** Situs Argos hanyalah untuk unduhan dan [panduan pengguna](https://argos.sovright.com/guide.html). Kunci tetap berada di aplikasi desktop yang ditandatangani. Validasi dilakukan secara lokal terhadap checksum BIP-39. Kolom seed dibersihkan begitu pemindaian dimulai. Siapa pun yang mengirimimu pesan meminta seed itu "untuk membantu memulihkan danamu" sedang menipumu.

### Sebelum kamu membuka Argos

1. Unduh aplikasi desktop dari [situs resmi Argos](https://argos.sovright.com) atau [halaman rilis GitHub](https://github.com/sovright/argos/releases). Verifikasi checksum atau tanda tangan saat dipublikasikan.
2. Gunakan rilis Argos terkini. Per 18 September 2026, **v1.3.0** adalah versi terkini dan disarankan. Gunakan **v1.2.0 atau lebih baru untuk pemulihan `wallet.dat` dan Sprout**. Build yang lebih lama dari 1.1.0 masih dapat memindai tetapi menyusun penyapuan pra-Ironwood yang ditolak jaringan; perbarui lalu coba lagi.
3. Bekerjalah di mesin yang kamu percayai. Utamakan enkripsi seluruh disk. Jangan berbagi layar saat seed, passphrase, atau spending key terlihat.
4. Siapkan Unified Address tujuan dari dompet terpelihara yang kamu kendalikan, seperti [ZODL](https://zodl.com/). Konfirmasikan alamat itu di dompet tersebut sebelum kamu menempelkannya ke Argos.

### Pemulihan seed

1. Buka Argos dan pilih **I have my 24-word seed phrase**. Pemulihan seed tidak memerlukan file dompet.
2. Tempelkan frasa tersebut dan klik **Validate seed**. Jika dikatakan seed valid, lanjutkan.
3. Masukkan **birthday block height**, atau perkiraan terdekat kapan dompet dibuat. Ketinggian yang lebih awal lebih lambat tetapi lebih aman daripada menebak terlalu akhir.
4. Di bawah kontrol server, gunakan preset server terkini, atau masukkan URL lightwalletd. URL yang dipisahkan koma dicoba secara berurutan. Contoh publik:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tempelkan Unified Address tujuan.
6. Klik **start scan**. Ini bisa memakan waktu beberapa menit hingga beberapa hari tergantung pada birthday height. Kamu dapat keluar dan membuka kembali ruang kerja yang sama; pemindaian akan dilanjutkan.
7. Saat pemindaian selesai, tinjau saldo, perkiraan biaya, dan tujuan, lalu klik **sweep**.

Menyiarkan penyapuan bersifat tidak dapat dibatalkan. Simpan file dompet asli hingga setiap pool yang relevan telah disapu dan dompet tujuan menunjukkan dana yang diharapkan. Setelah pemulihan selesai, pensiunkan rahasia lama alih-alih terus menggunakannya untuk aktivitas baru.

### File dompet dan kunci yang berdiri sendiri

Di layar selamat datang, **I have a wallet file** mencakup file Zecwallet Lite, zcashd `wallet.dat`, atau extended spending key Sapling yang berdiri sendiri. Pemulihan spending key Sprout yang berdiri sendiri ditangani oleh jalur pemulihan/CLI Sprout milik Argos.

Argos membaca file dompet tanpa mengubahnya. Jika dompet dienkripsi, masukkan passphrase saat diminta; passphrase digunakan di memori dan tidak ditulis ke disk. Tinjau jumlah kunci transparan, Sapling, dan Sprout sebelum kamu memulai pemindaian.

Viewing key tidak diterima untuk penyapuan karena tidak dapat mengotorisasi pembelanjaan.

### Catatan Sprout

Seed Zecwallet Lite tidak menurunkan kunci Sprout. Kunci-kunci itu dihasilkan secara terpisah. Pulihkan Sprout dari zcashd `wallet.dat`, atau dari spending key yang berdiri sendiri di CLI.

Jika file sudah memiliki data note yang dapat dibelanjakan dan witness yang di-cache, Argos dapat menawarkan **Sweep Sprout funds** tanpa pemindaian chain. Jika tidak, ia dapat menjalankan pemindaian blok penuh yang dapat dilanjutkan melalui jaringan P2P. Pemindaian itu besar dan lambat. Checkpoint yang ditulisnya dapat digunakan untuk membelanjakan, jadi lindungi seperti dompet aslinya.

Nilai Sprout hanya dapat mendarat di Sapling. Setelah dana Sapling terkonfirmasi dan dapat dibelanjakan, pindahkan ke **Ironwood** dengan dompet terkini yang mendukung akun Sapling yang dipulihkan. Jangan berhenti di Sapling.

## Dana yang dipulihkan dan pool Ironwood

Sejak peningkatan Ironwood (NU6.3) diaktifkan pada 28 Juli 2026, pool Orchard hanya dapat dibelanjakan. Tidak ada nilai baru yang dapat masuk ke dalamnya, dan nilai yang ada keluar melalui turnstile ke Ironwood.

Jika dana yang kamu pulihkan berada di Orchard, pindahkan ke Ironwood menggunakan **alur migrasi bawaan dompet terkini**. Orchard hanya untuk keluar setelah NU6.3.

Zkool 6.37.0 adalah versi terkini per 12 November 2026 dan mendukung Ironwood. Gunakan 6.35.0 atau lebih baru: build yang lebih lama tidak mengetahui ketinggian aktivasi Mainnet NU7 (blok 3.543.405), sehingga mereka menyusun transaksi untuk aturan pra-NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Desain migrasinya berfokus pada privasi tetapi tidak sama dengan mengklaim kesesuaian ZIP 318. Dompet terkini lainnya mungkin menggunakan migrasi bertahap bergaya ZIP 318. Ikuti layar migrasi terkini dan catatan rilis dompet yang terpasang alih-alih mengarang jumlah atau jadwal manual.

Migrasi bertahap dapat menggunakan beberapa transaksi, sehingga total biaya bisa lebih tinggi daripada transfer sekali jalan.

> **Jumlah migrasi bersifat publik.** Saat nilai melintasi turnstile, jumlah dan ketinggian blok terlihat di chain meskipun pengirim dan penerima tetap terlindungi. Gunakan kebijakan migrasi privat/bertahap bawaan dompet saat privasi penting, dan gunakan privasi tingkat jaringan seperti Tor atau lapisan privasi tepercaya lainnya bila sesuai. Privasi jaringan dapat menyembunyikan kaitan IP-mu; itu tidak menyembunyikan jumlah persilangan yang publik.

## Pemulihan Mendalam dengan ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) adalah proyek pemulihan Zingo Labs yang **sedang dalam pengerjaan** dan saat ini berfokus pada file dompet Zecwallet Lite serta migrasi format dompet. README-nya saat ini mengarahkan pengguna pemulihan dana ke opsi ekspor **Zingolib** selagi dukungan ZeWIF yang lebih lengkap masih dikembangkan.

Perlakukan ini sebagai alat lanjutan/kasus tepi alih-alih jalur pemulihan default. Untuk seed Zecwallet Lite biasa, file dompet, zcashd `wallet.dat`, dan spending key yang berdiri sendiri yang didukung, coba Argos terlebih dahulu. Verifikasi apa pun yang dipulihkan oleh ZExCavator di dompet terpelihara sebelum mengandalkannya.

## Pemulihan profesional saat kamu tidak memiliki seed

Jika seed atau kuncinya hilang, pemulihan mandiri tidak dapat dimulai. Sebagian orang dalam posisi itu menggunakan firma pemulihan profesional untuk kata sandi yang terlupakan, kegagalan perangkat keras, atau disk yang tidak dapat dibaca.

Jalur itu tidak sama dengan memulihkan seed yang masih kamu miliki. Jangan menyerahkan seed yang berfungsi kepada siapa pun yang menawarkan untuk "memulihkannya" untukmu. Versi penipuan dari layanan ini umum terjadi.

[Unciphered](https://unciphered.com) adalah salah satu firma yang mengerjakan ini secara internal dan telah diliput di tempat seperti Wired. Mereka adalah layanan pemulihan kripto umum, bukan alat khusus Zcash, dan mereka memungut biaya untuk pekerjaannya. ZecHub tidak mendukung firma pemulihan mana pun. Jika kamu menempuh jalur ini, konfirmasikan domain resminya sendiri dan anggap siapa pun yang mengirim DM kepadamu lebih dulu sebagai penipu.

Jika kamu masih memiliki seed atau spending key yang berfungsi, mulailah dengan jalur pemulihan mandiri seperti Zkool atau Argos di mesinmu sendiri.

## YWallet tidak lagi dipelihara

YWallet adalah alat pemulihan yang direkomendasikan di halaman ini untuk waktu yang lama, dan banyak panduan lama masih mengarahkannya ke sana.

Developernya sekarang menyatakan bahwa YWallet tidak lagi mendukung Zcash sejak pembaruan Ironwood dan mengarahkan pengguna Zcash ke **Zkool**, penerus yang terpelihara. Simpan materi seed/kunci YWallet lama, tetapi jangan memulai migrasi Zcash baru di YWallet.

Jika kamu sudah memiliki materi pemulihan Zcash dari YWallet, pulihkan di Zkool menggunakan jalur seed/kunci yang didukung di atas.

## Halaman terkait

- [Dompet](/using-zcash/wallets) - dompet mana yang dipelihara dan kesiapan Ironwood mereka, termasuk Argos
- [Ironwood](/zcash-tech/ironwood) - apa yang diubah oleh peningkatan dan mengapa dana bermigrasi
- [Memo](/using-zcash/memos) - cara kerja memo terenkripsi
- [Viewing Key](/zcash-tech/viewing-keys) - akses hanya-baca tanpa kekuatan pembelanjaan
- [Lightwallet Node](/zcash-tech/lightwallet-nodes) - endpoint lightwalletd publik yang dapat digunakan Argos
- [panduan pengguna Argos](https://argos.sovright.com/guide.html) - panduan resmi dari Sovright
- [Naomi Brockwell tentang alat pemulihan](https://x.com/naomibrockwell/status/2079146521405333526) - panduan Argos dan catatan tentang pemulihan profesional
