# Zcash Pemulihan Dana Dompet

> **NU7 diaktifkan di Mainnet pada 6 November 2026 (UTC), di blok 3.543.405.** Fitur ini melarang transaksi versi 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), dan dana Sprout hanya dapat dibelanjakan dalam transaksi versi 4, sehingga jalur migrasi keluar dari pool Sprout lama tidak lagi berfungsi.
>
> **Sprout kini membeku selamanya.** Alat yang tersedia tidak lagi dapat memindahkan dana Sprout ke Sapling, alamat transparan, atau tujuan lainnya. ZIP 2003 tidak membakar dana Sprout dan masih membuka kemungkinan adanya metode pemulihan di masa mendatang, tetapi saat ini belum ada rencana untuk itu. Jika kamu memiliki kunci Sprout, simpan dengan aman.

Jalur pemulihan yang bisa digunakan bergantung pada apa yang masih kamu miliki dan di mana dana tersebut berada. Seed, spending key, viewing key, dan file dompet tidak dapat saling menggantikan. Frasa pemulihan dapat menghasilkan kunci dompet untuk banyak dompet, tetapi tidak dapat menggantikan setiap kunci atau file dompet lama. Viewing key dapat menampilkan aktivitas terlindungi, tetapi tidak dapat mengotorisasi pembelanjaan.

## Keamanan dan tanggung jawab

Pengguna perlu memahami risiko yang terkait dengan penggunaan kunci privat dan melindunginya dari akses tanpa izin. Keamanan dana bergantung pada tanggung jawab pengguna untuk menjaga kunci privat mereka. Pemulihan bergantung pada kepemilikan wewenang pembelanjaan yang tepat dan jalur yang saat ini didukung untuk pool tempat dana berada. Jaga kerahasiaan materi pemulihan dan jangan pernah membagikan seed, spending key, atau file dompet kepada siapa pun yang tidak kamu percayai.

## Mulai dari yang kamu miliki

> **Sebelum mulai:** pastikan terlebih dahulu **apa yang ingin kamu pulihkan dan materi pemulihan apa yang masih kamu miliki**. Seed dompet saat ini atau spending key non-Sprout yang didukung mungkin hanya memerlukan pemulihan biasa. Materi lama — seperti seed Zecwallet Lite, `wallet.dat` lama, atau spending key Sapling atau Sprout mandiri — mungkin memerlukan jalur pemulihan khusus.
>
> Jika kamu menduga dana berada di **Sprout**, pastikan kamu masih memiliki wewenang pembelanjaan sebelum mengalokasikan waktu untuk pemulihan. Alamat `zc...` atau materi viewing saja tidak cukup untuk memindahkan dana.
>
> **YWallet tidak lagi mendukung Zcash setelah Ironwood.** Gunakan **Zkool** untuk pemulihan biasa non-Sprout dari seed dan kunci yang didukung. Gunakan **Argos** untuk pemulihan Zecwallet Lite, file dompet lama, serta spending key Sapling/Sprout mandiri. Untuk Sprout, coba Argos terlebih dahulu; panduan lengkap menjelaskan opsi cadangan sidecar lama.
>
> Gunakan tabel di bawah berdasarkan **apa yang benar-benar kamu miliki**, bukan alat pemulihan yang kamu ingat pernah digunakan.

| Yang kamu miliki | Mulai di sini |
| --- | --- |
| Frasa pemulihan atau **spending key non-Sprout** yang didukung dari dompet saat ini atau yang baru-baru ini dipelihara, termasuk materi YWallet Zcash lama | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key saja** | Zkool dapat mengimpor viewing key yang didukung untuk akses hanya-baca, tetapi viewing key tidak dapat mengotorisasi pembelanjaan untuk pemulihan. Cari seed atau spending key yang sesuai. |
| Seed **Zecwallet Lite** 24 kata | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite atau zcashd `wallet.dat`, atau spending key Sapling / Sprout mandiri | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Per 18 September 2026, v1.3.0 adalah versi terkini dan direkomendasikan; gunakan v1.2.0 atau yang lebih baru untuk pemulihan `wallet.dat` dan Sprout. |
| Materi Sprout yang tidak dapat ditangani Argos, atau pemulihan yang komponen lamanya ingin kamu kendalikan sendiri | Gunakan jalur sidecar lama dalam [panduan lengkap](/research/zec-pool-migration/view). |
| Tidak memiliki seed atau spending key yang berfungsi, tetapi memiliki perangkat terkunci, lupa kata sandi, atau disk rusak | [Pemulihan profesional](#professional-recovery-when-you-do-not-have-the-seed). Jangan pernah mengirim seed atau spending key yang berfungsi kepada orang yang menghubungimu tanpa diminta. |

## Dana terlindungi lama: Sprout, Sapling dan Orchard

Dana ZEC terlindungi yang lama mungkin perlu dimigrasikan sebagai bagian dari pemulihan. Jalurnya bergantung pada pool terlindungi yang saat ini menyimpan dana tersebut.

### Jalur untuk setiap pool

| Dana kamu berada di | Jalur migrasi | Yang perlu dilakukan |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Jika kamu memiliki `wallet.dat` atau spending key Sprout mandiri, coba jalur pemulihan Argos saat ini terlebih dahulu. Jika Argos tidak sesuai, gunakan jalur sidecar lama dalam panduan lengkap. Dana Sprout harus masuk ke Sapling terlebih dahulu, lalu dipindahkan ke Ironwood. Sejak NU7 diaktifkan (blok 3.543.405), dana Sprout tidak dapat dipindahkan di Mainnet; lihat catatan di atas. |
| **Sapling** | **Sapling → Ironwood** | Lingkungan pemulihan Sprout tidak diperlukan. Gunakan dompet terkini yang dapat memulihkan atau membelanjakan dana dari akun Sapling spesifikmu sekaligus membuat transaksi Ironwood. Dukungan Ironwood saja tidak membuktikan dukungan pemulihan Sapling lama. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanya dapat digunakan untuk keluar. Gunakan alur migrasi bawaan dari Orchard ke Ironwood di dompet terkini yang kompatibel. Lihat [Dana yang dipulihkan dan pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Alur keputusan lima pertanyaan

1. **Apakah ini Sprout?** Frasa pemulihan saja mengarah ke jalur pemulihan era Sapling/Orchard yang lebih baru, bukan Sprout. Alamat `zc...`, atau saldo Sprout yang ditampilkan oleh dompet hasil pemulihan, mengarah ke Sprout.
2. **Materi pemulihan apa yang kamu miliki?** Cari `wallet.dat`, komputer atau direktori data lama, cadangan `z_exportwallet`, atau spending key Sprout yang diekspor. Alamat `zc...` saja tidak cukup.
3. **Argos atau sidecar lama?** Jika kamu memiliki `wallet.dat` atau spending key Sprout mandiri dan hanya ingin memindahkan dananya, coba [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) terlebih dahulu. Gunakan jalur sidecar lama dalam panduan lengkap jika Argos tidak dapat menangani materi tersebut atau jika kamu ingin mengendalikan seluruh perangkat pemulihan sendiri.
4. **Apakah kamu sudah memiliki direktori data zcashd yang tersinkronisasi dan tidak dipangkas?** Hal ini hanya penting untuk jalur sidecar lama. Salin data node yang ada hanya setelah node dimatikan dengan benar; jika tidak, panduan lengkap menjelaskan opsi snapshot atau mulai dari awal.
5. **Ke mana dana akan dipindahkan?** **Ironwood.** Sprout melewati Sapling terlebih dahulu karena tidak ada satu transaksi langsung dari Sprout ke Ironwood. Jangan berhenti di Sapling.

### Panduan Lengkap Migrasi Pool ZEC

Untuk referensi migrasi lengkap, termasuk jalur pemulihan terperinci, perintah, biaya, persyaratan perangkat keras, pertimbangan privasi, pemecahan masalah, dan catatan sumber, baca panduan lengkapnya.

**Versi 1.1 · Diperbarui 18 September 2026**

[Baca Panduan Lengkap Migrasi Pool ZEC di ZecHub](/research/zec-pool-migration/view)

## Pemulihan Dana dengan Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) adalah penerus Zcash yang masih dipelihara untuk YWallet dari developer yang sama. Aplikasi ini mendukung jalur pemulihan transparan dan terlindungi modern, termasuk kunci Sapling lama, tetapi **tidak mendukung Sprout**.

Bagian ini membahas dua situasi:

1. **Memulihkan akun** dari frasa pemulihan, kunci privat, atau viewing key
2. **Menyapu dana** dari dompet yang hanya pernah mendukung alamat transparan

### 1) Memulihkan Akun

1. Instal Zkool dari [halaman rilis](https://github.com/hhanh00/zkool2/releases), lalu buka aplikasinya
2. Di **Account Manager** (halaman utama), ketuk tombol **+** untuk membuka layar **New Account**
3. Masukkan **Account Name** untuk mengidentifikasi akun ini
4. Aktifkan **Restore Account?**. Kolom kunci dan tinggi blok awal akan muncul
5. Tempel kunci ke dalam **Key (Seed Phrase, Private Key, atau Viewing Key)**. Zkool menerima frasa pemulihan, kunci rahasia Sapling, extended key transparan, dan viewing key yang didukung. Viewing key hanya dapat digunakan untuk membaca dan tidak dapat mengotorisasi pembelanjaan.
6. Masukkan **Birth Height** untuk akun lama. Zkool tidak memindai blok sebelum tinggi ini, jadi pilih tinggi yang lebih awal daripada aktivitas pertama dompet jika kamu tidak yakin. Tinggi awal yang ditetapkan terlalu baru dapat membuat transaksi yang sebenarnya ada seolah-olah hilang.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Simpan akun, lalu sinkronkan

### Memulihkan seed dari dompet lain

Jika seed berasal dari dompet yang mengikuti ZIP 316 — termasuk ZODL (sebelumnya Zashi), Zingo, atau zcashd — aktifkan **Advanced Options** dan nyalakan **Use Internal Change** sebelum menyimpan.

ZIP 316 menggunakan alamat internal/change yang terpisah. Memulihkan salah satu akun ini tanpa **Use Internal Change** dapat membuat output change seolah-olah hilang, padahal dananya masih ada.

Dua kolom lainnya ada di dalam **Advanced Options**:

- **Extra Passphrase (optional)**, hanya jika dompet asal menggunakannya
- **Account Index**, jika dompet asal memiliki beberapa akun pada satu seed. Dana mungkin berada di indeks lain

> **Kedua kolom ini hanya muncul setelah frasa pemulihan yang valid dimasukkan ke kolom Key.** Jika kolom kosong, atau berisi kunci privat atau viewing key, Zkool hanya menampilkan **Use Internal Change** dan **H/W Ledger**. Tempelkan seed terlebih dahulu, lalu buka Advanced Options.

### 2) Menyapu Dana dari Dompet yang Hanya Mendukung Alamat Transparan

Jika dompet atau akun lama hanya menyimpan **ZEC transparan**, pulihkan akun terlebih dahulu, temukan semua alamat transparan yang pernah digunakan, lalu pindahkan dananya ke tujuan terlindungi terkini yang kamu kendalikan. Jangan berasumsi bahwa suatu brand dompet lama hanya mendukung alamat transparan; beberapa produk menambahkan dukungan terlindungi pada versi berikutnya.

1. Pulihkan akun dengan mengikuti langkah-langkah di atas
2. Buka akun, lalu masuk ke halaman **Receive Funds**
3. Ketuk ikon kaca pembesar di bilah atas (**Find other transparent addresses**). Dompet yang mengganti alamat, seperti Ledger dan Exodus, membuat banyak alamat transparan dari satu seed. Fitur ini mencari alamat yang menyimpan dana
4. **Reset dan sinkronkan akun setelahnya.** Alamat yang baru ditemukan baru akan menampilkan saldo pada pemindaian berikutnya. Jika langkah ini dilewati, hasilnya akan tampak seolah-olah tidak ada dana yang ditemukan
5. Buka halaman **Send**. Di samping saldo, kamu akan menemukan tiga tombol ikon. Tombol-tombol ini tidak memiliki label teks, jadi arahkan kursor atau tekan lama untuk melihat namanya:
   - **Shield One** (perisai bergaris) memindahkan satu alamat transparan setiap kali
   - **Shield All** (perisai penuh) memindahkan semua dana dari setiap alamat transparan sekaligus
   - **Unshield All** (gembok terbuka) memindahkan dana ke arah sebaliknya, ke alamat transparan

> **Shield One adalah pilihan yang lebih menjaga privasi.** Melindungi beberapa alamat dalam satu transaksi akan menghubungkan semuanya secara publik sebagai milik orang yang sama. Zkool sendiri memperingatkan hal ini sebelum menjalankan Shield All.

6. Periksa transaksi, lalu kirim

Unshield All berguna saat menarik dana ke exchange yang hanya menerima alamat transparan. Tombol shielding hanya muncul jika akun memiliki alamat terlindungi, sedangkan Unshield All hanya muncul jika akun memiliki alamat transparan.

## Zecwallet Lite dan pemulihan dompet lama dengan Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) tidak lagi dipelihara dan repositorinya telah diarsipkan. Derivasi seed-nya berbeda dari struktur yang digunakan dompet saat ini, sehingga mengimpor frasa yang sama ke dompet modern dapat membuat dana di alamat tambahan hasil derivasi Zecwallet Lite tidak ditemukan. [Argos](https://argos.sovright.com) dari Sovright adalah ruang kerja pemulihan desktop yang dibuat untuk kasus ini dan kasus pemulihan lama lainnya.

Argos membaca seed dan file dompet Zecwallet Lite, zcashd `wallet.dat`, extended spending key Sapling mandiri, serta materi pembelanjaan Sprout. Untuk Sprout, seed Zecwallet Lite saja tidak cukup karena kunci-kunci tersebut dibuat secara terpisah. Argos adalah alat pemulihan, bukan dompet untuk penggunaan sehari-hari: periksa materi sumber secara lokal, lakukan pemindaian, lalu sapu dana ke dompet terpelihara yang kamu kendalikan.

Least Authority [telah mengaudit](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) alat ini. Pemulihan tidak dikenakan biaya. Donasi opsional untuk Sovright dapat ditampilkan saat proses penyapuan.

> **Jangan pernah mengetik seed di situs web.** Situs Argos hanya menyediakan unduhan dan [panduan pengguna](https://argos.sovright.com/guide.html). Kunci tetap berada di aplikasi desktop yang ditandatangani. Validasi dilakukan secara lokal menggunakan checksum BIP-39. Kolom seed akan dikosongkan setelah pemindaian dimulai. Siapa pun yang mengirim pesan untuk meminta seed itu dengan alasan "membantu memulihkan dana" sedang menipumu.

### Sebelum membuka Argos

1. Unduh aplikasi desktop dari [situs resmi Argos](https://argos.sovright.com) atau halaman rilis [GitHub](https://github.com/sovright/argos/releases). Verifikasi checksum atau tanda tangan jika tersedia.
2. Gunakan rilis Argos terkini. Per 18 September 2026, **v1.3.0** adalah versi terkini dan direkomendasikan. Gunakan **v1.2.0 atau yang lebih baru untuk pemulihan `wallet.dat` dan Sprout**. Build yang lebih lama dari 1.1.0 masih dapat memindai, tetapi membuat transaksi penyapuan sebelum Ironwood yang ditolak jaringan; perbarui lalu coba lagi.
3. Gunakan komputer yang kamu percayai. Sebaiknya aktifkan enkripsi seluruh disk. Jangan berbagi layar saat seed, frasa sandi, atau spending key terlihat.
4. Siapkan Unified Address tujuan dari dompet terpelihara yang kamu kendalikan, seperti [ZODL](https://zodl.com/). Pastikan alamatnya di dompet tersebut sebelum menempelkannya ke Argos.

### Pemulihan seed

1. Buka Argos dan pilih **I have my 24-word seed phrase**. Pemulihan seed tidak memerlukan file dompet.
2. Tempel frasa tersebut, lalu klik **Validate seed**. Jika dinyatakan valid, lanjutkan.
3. Masukkan **tinggi blok awal**, atau perkiraan terdekat waktu dompet dibuat. Memilih tinggi yang lebih awal akan memperlambat proses, tetapi lebih aman daripada menebak terlalu baru.
4. Di bagian pengaturan server, gunakan preset server terkini atau masukkan URL lightwalletd. URL yang dipisahkan dengan koma akan dicoba sesuai urutan. Contoh publik:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tempel Unified Address tujuan.
6. Klik **start scan**. Proses ini dapat berlangsung selama beberapa menit atau beberapa hari, bergantung pada tinggi blok awal. Kamu dapat keluar lalu membuka kembali ruang kerja yang sama; pemindaian akan dilanjutkan.
7. Setelah pemindaian selesai, periksa saldo, perkiraan biaya, dan tujuan, lalu klik **sweep**.

Menyiarkan transaksi penyapuan tidak dapat dibatalkan. Simpan file dompet asli sampai semua pool yang relevan berhasil disapu dan dompet tujuan menampilkan dana yang diharapkan. Setelah pemulihan selesai, hentikan penggunaan rahasia lama untuk aktivitas baru.

### File dompet dan kunci mandiri

Di layar pembuka, opsi **I have a wallet file** mencakup file Zecwallet Lite, zcashd `wallet.dat`, atau extended spending key Sapling mandiri. Pemulihan spending key Sprout mandiri ditangani oleh jalur pemulihan/CLI Sprout milik Argos.

Argos membaca file dompet tanpa mengubahnya. Jika dompet dienkripsi, masukkan frasa sandi saat diminta; frasa tersebut digunakan di memori dan tidak ditulis ke disk. Periksa jumlah kunci transparan, Sapling, dan Sprout sebelum memulai pemindaian.

Viewing key tidak diterima untuk penyapuan karena tidak dapat mengotorisasi pembelanjaan.

### Catatan Sprout

Seed Zecwallet Lite tidak menghasilkan kunci Sprout. Kunci tersebut dibuat secara terpisah. Pulihkan Sprout dari zcashd `wallet.dat`, atau dari spending key mandiri melalui CLI.

Jika file sudah memiliki data note yang dapat dibelanjakan dan witness tersimpan, Argos dapat menawarkan **Sapu dana Sprout** tanpa pemindaian chain. Jika tidak, aplikasi dapat menjalankan pemindaian seluruh blok yang dapat dilanjutkan melalui jaringan P2P. Pemindaian ini besar dan lambat. Checkpoint yang disimpan dapat digunakan untuk membelanjakan dana, jadi lindungi seperti dompet aslinya.

Nilai Sprout hanya dapat masuk ke Sapling. Setelah dana Sapling dikonfirmasi dan dapat dibelanjakan, pindahkan ke **Ironwood** menggunakan dompet terkini yang mendukung akun Sapling yang dipulihkan. Jangan berhenti di Sapling.

## Dana yang dipulihkan dan pool Ironwood

Sejak peningkatan Ironwood (NU6.3) diaktifkan pada 28 Juli 2026, pool Orchard hanya dapat digunakan untuk pembelanjaan. Nilai baru tidak dapat masuk ke dalamnya, sedangkan nilai yang sudah ada keluar melalui turnstile menuju Ironwood.

Jika dana yang kamu pulihkan berada di Orchard, pindahkan ke Ironwood menggunakan **alur migrasi bawaan di dompet terkini**. Orchard hanya dapat digunakan untuk keluar setelah NU6.3.

Zkool 6.37.0 adalah versi terkini per 12 November 2026 dan mendukung Ironwood. Gunakan versi 6.35.0 atau yang lebih baru: build sebelumnya tidak mengetahui tinggi aktivasi Mainnet NU7 (blok 3.543.405), sehingga membuat transaksi berdasarkan aturan sebelum NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Rancangan migrasinya berfokus pada privasi, tetapi tidak sama dengan memenuhi standar ZIP 318. Dompet terkini lainnya mungkin menggunakan migrasi bertahap bergaya ZIP 318. Ikuti layar migrasi dan catatan rilis terkini di dompet yang terpasang, jangan membuat sendiri jumlah atau jadwal migrasi.

Migrasi bertahap dapat menggunakan beberapa transaksi, sehingga total biaya bisa lebih tinggi daripada transfer satu kali.

> **Jumlah migrasi bersifat publik.** Saat nilai melewati turnstile, jumlah dan tinggi blok dapat dilihat di chain meskipun pengirim dan penerima tetap terlindungi. Jika privasi penting, gunakan kebijakan migrasi privat/bertahap bawaan dompet, serta privasi tingkat jaringan seperti Tor atau lapisan privasi tepercaya lainnya bila sesuai. Privasi jaringan dapat menyembunyikan keterkaitan dengan alamat IP-mu; privasi jaringan tidak menyembunyikan jumlah yang tercatat saat nilai berpindah.

## Pemulihan Mendalam dengan ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) adalah proyek pemulihan Zingo Labs yang **masih dalam pengembangan**, dan saat ini berfokus pada file dompet Zecwallet Lite serta migrasi format dompet. README-nya saat ini mengarahkan pengguna yang memulihkan dana ke opsi ekspor **Zingolib**, sementara dukungan ZeWIF yang lebih lengkap masih dikembangkan.

Anggap alat ini sebagai alat untuk kasus lanjutan atau khusus, bukan jalur pemulihan standar. Untuk seed Zecwallet Lite biasa, file dompet, zcashd `wallet.dat`, dan spending key mandiri yang didukung, coba Argos terlebih dahulu. Verifikasi apa pun yang dipulihkan oleh ZExCavator di dompet terpelihara sebelum mengandalkannya.

## Pemulihan profesional jika kamu tidak memiliki seed

Jika seed atau kunci hilang, pemulihan yang dihosting sendiri tidak dapat dimulai. Beberapa orang dalam situasi tersebut menggunakan perusahaan pemulihan profesional untuk menangani kata sandi yang terlupakan, kerusakan perangkat keras, atau disk yang tidak dapat dibaca.

Jalur ini berbeda dari memulihkan seed yang masih kamu miliki. Jangan memberikan seed yang masih berfungsi kepada siapa pun yang menawarkan untuk "memulihkan" dana untukmu. Penipuan dengan kedok layanan ini umum terjadi.

[Unciphered](https://unciphered.com) adalah salah satu perusahaan yang menangani pemulihan ini sendiri dan pernah diliput di media seperti Wired. Mereka menyediakan layanan pemulihan kripto umum, bukan alat khusus Zcash, dan mengenakan biaya. ZecHub tidak mendukung perusahaan pemulihan mana pun. Jika memilih jalur ini, pastikan sendiri domain resminya dan anggap siapa pun yang lebih dahulu mengirim DM kepadamu sebagai penipu.

Jika kamu masih memiliki seed atau spending key yang berfungsi, mulailah dengan jalur pemulihan yang dihosting sendiri, seperti Zkool atau Argos, di komputermu sendiri.

## YWallet tidak lagi dipelihara

YWallet telah lama menjadi alat pemulihan yang direkomendasikan di halaman ini, dan banyak panduan lama masih merujuk ke sana.

Developer-nya kini menyatakan bahwa YWallet tidak lagi mendukung Zcash sejak pembaruan Ironwood dan mengarahkan pengguna Zcash ke **Zkool**, penerus yang masih dipelihara. Simpan materi seed/kunci YWallet lama, tetapi jangan memulai migrasi Zcash baru di YWallet.

Jika kamu sudah memiliki materi pemulihan Zcash dari YWallet, pulihkan di Zkool dengan jalur seed/kunci yang didukung di atas.

## Halaman terkait

- [Dompet](/using-zcash/wallets) - dompet mana yang dikelola dan kesiapan Ironwood-nya, termasuk Argos
- [Ironwood](/zcash-tech/ironwood) - perubahan yang dibawa oleh peningkatan dan alasan dana dimigrasikan
- [Memo](/using-zcash/memos) - cara kerja memo terenkripsi
- [Viewing Key](/zcash-tech/viewing-keys) - akses hanya baca tanpa wewenang untuk membelanjakan
- [Node Lightwallet](/zcash-tech/lightwallet-nodes) - endpoint publik yang dapat digunakan lightwalletd Argos
- [Argos panduan pengguna](https://argos.sovright.com/guide.html) - panduan resmi dari Sovright
- [Naomi Brockwell tentang alat pemulihan](https://x.com/naomibrockwell/status/2079146521405333526) - panduan Argos dan catatan tentang pemulihan profesional
