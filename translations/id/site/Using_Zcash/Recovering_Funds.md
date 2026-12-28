# Zcash Pemulihan Dana Wallet

> **NU7 diaktifkan di Mainnet pada 6 November 2026 (UTC), di blok 3,543,405.** Aturan ini melarang transaksi versi 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), dan dana Sprout hanya dapat dibelanjakan dalam transaksi versi 4, sehingga jalur migrasi keluar dari pool Sprout lama tidak lagi berfungsi.
>
> **Sprout kini membeku.** Alat yang ada tidak lagi dapat memindahkan dana Sprout ke Sapling, alamat transparan, atau tujuan lainnya. ZIP 2003 tidak membakar dana Sprout dan membuka kemungkinan metode pemulihan di masa mendatang, tetapi saat ini belum ada rencana untuk itu. Jika kamu menyimpan key Sprout, jaga agar tetap aman.

Jalur pemulihan yang bisa digunakan bergantung pada apa yang masih kamu miliki dan di mana dana tersimpan. Seed, spending key, viewing key, dan file wallet tidak dapat saling menggantikan. Frasa pemulihan dapat menghasilkan key wallet untuk banyak wallet, tetapi tidak dapat menggantikan setiap key lama atau file wallet. Viewing key dapat menampilkan aktivitas terlindungi, tetapi tidak dapat mengizinkan pembelanjaan.

## Keamanan dan tanggung jawab

Pengguna harus memahami risiko yang terkait dengan penggunaan private key dan melindunginya dari akses yang tidak sah. Keamanan dana bergantung pada tanggung jawab pengguna untuk menjaga private key mereka. Pemulihan memerlukan otoritas pembelanjaan yang tepat dan jalur yang saat ini didukung untuk pool tempat dana tersimpan. Jaga kerahasiaan materi pemulihan dan jangan pernah membagikan seed, spending key, atau file wallet kepada siapa pun yang tidak kamu percayai.

## Mulai dari yang kamu miliki

> **Sebelum memulai:** pastikan dulu **apa yang ingin kamu pulihkan dan materi pemulihan apa yang masih kamu miliki**. Seed wallet saat ini atau spending key non-Sprout yang didukung mungkin hanya memerlukan pemulihan biasa. Materi lama — seperti seed Zecwallet Lite, `wallet.dat` lama, atau spending key Sapling atau Sprout mandiri — mungkin memerlukan jalur pemulihan khusus.
>
> Jika kamu mengira dana berada di **Sprout**, pastikan kamu masih memiliki otoritas pembelanjaan sebelum menghabiskan waktu untuk pemulihan. Alamat `zc...` atau materi viewing saja tidak cukup untuk memindahkan dana.
>
> **YWallet tidak lagi mendukung Zcash setelah Ironwood.** Gunakan **Zkool** untuk pemulihan biasa non-Sprout dari seed dan key yang didukung. Gunakan **Argos** 2.0.0 atau yang lebih baru untuk pemulihan Zecwallet Lite, file wallet lama, dan spending key Sapling mandiri. Dana Sprout tidak dapat dipindahkan sejak NU7 (lihat catatan di atas); Argos masih mengidentifikasi catatan Sprout dalam file wallet, tetapi tidak lagi memindai atau membelanjakannya.
>
> Gunakan tabel di bawah berdasarkan **apa yang benar-benar kamu miliki**, bukan alat pemulihan yang kamu ingat pernah digunakan.

| Yang kamu miliki | Mulai di sini |
| --- | --- |
| Frasa pemulihan atau **spending key non-Sprout** yang didukung dari wallet saat ini atau yang baru-baru ini dipelihara, termasuk materi YWallet Zcash lama | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key saja** | Zkool dapat mengimpor viewing key yang didukung untuk akses hanya-baca, tetapi viewing key tidak dapat mengizinkan pembelanjaan untuk pemulihan. Cari seed atau spending key yang sesuai. |
| Seed **Zecwallet Lite** 24 kata | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite atau zcashd `wallet.dat`, atau spending key Sapling mandiri | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Gunakan [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 November 2026) atau yang lebih baru: ini adalah rilis NU7, dan tim Argos meminta pengguna versi 1.6.1 dan yang lebih lama untuk memperbarui sebelum melakukan sweep baru. |
| Materi Sprout (saldo `zc...` dalam `wallet.dat`, atau spending key Sprout) | Tidak ada alat yang dapat memindahkannya sejak NU7; lihat catatan di bagian atas halaman ini. Jaga agar tetap aman. Jalur sidecar lama di [panduan lengkap](/research/zec-pool-migration/view) tidak lagi berfungsi di Mainnet. |
| Tidak memiliki seed atau spending key yang berfungsi, tetapi memiliki perangkat terkunci, lupa kata sandi, atau disk rusak | [Pemulihan profesional](#professional-recovery-when-you-do-not-have-the-seed). Jangan pernah mengirimkan seed atau spending key yang berfungsi kepada orang yang menghubungimu tanpa diminta. |

## Dana terlindungi lama: Sprout, Sapling, dan Orchard

ZEC terlindungi yang lebih lama mungkin perlu dimigrasikan sebagai bagian dari pemulihan. Jalurnya bergantung pada pool terlindungi tempat dana saat ini tersimpan.

### Jalur untuk setiap pool

| Dana kamu berada di | Jalur migrasi | Yang perlu dilakukan |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (tidak lagi bisa dilakukan) | Sejak NU7 diaktifkan (blok 3,543,405), dana Sprout tidak dapat dipindahkan di Mainnet; lihat catatan di atas. Jaga agar spending key `wallet.dat` atau Sprout tetap aman. Argos 2.0.0 menghapus pemindaian dan pembelanjaan Sprout, dan jalur sidecar lama bergantung pada transaksi versi 4 yang dilarang oleh NU7. |
| **Sapling** | **Sapling → Ironwood** | Tidak diperlukan lingkungan pemulihan Sprout. Gunakan wallet kompatibel saat ini yang dapat memulihkan atau membelanjakan akun Sapling tertentu milikmu serta membuat transaksi Ironwood. Dukungan Ironwood saja tidak membuktikan adanya dukungan pemulihan Sapling lama. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanya dapat digunakan untuk keluar. Gunakan alur migrasi Orchard-ke-Ironwood bawaan di wallet kompatibel saat ini. Lihat [Dana yang dipulihkan dan pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Alur keputusan lima pertanyaan

1. **Apakah ini Sprout?** Frasa pemulihan saja mengarah ke jalur pemulihan era Sapling/Orchard yang lebih baru, bukan Sprout. Alamat `zc...`, atau wallet yang dipulihkan dan melaporkan saldo Sprout, mengarah ke Sprout.
2. **Materi pemulihan apa yang kamu miliki?** Cari `wallet.dat`, komputer lama atau direktori data, cadangan `z_exportwallet`, atau spending key Sprout yang diekspor. Alamat `zc...` saja tidak cukup.
3. **Argos atau sidecar lama?** Untuk Sprout, keduanya tidak dapat digunakan sejak NU7: simpan key dan berhenti di sini. Untuk dana transparan, Sapling atau Orchard dalam `wallet.dat`, seed atau file Zecwallet Lite, atau spending key Sapling mandiri, gunakan [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 atau yang lebih baru.
4. **Apakah kamu sudah memiliki direktori data zcashd yang tersinkronisasi dan tidak dipangkas?** Ini hanya penting untuk jalur sidecar lama. Salin data node yang ada hanya setelah penonaktifan yang bersih; jika tidak, panduan lengkap menjelaskan opsi snapshot atau mulai dari awal.
5. **Ke mana dana akan dikirim?** **Ironwood.** Sprout melewati Sapling terlebih dahulu karena tidak ada transaksi Sprout-ke-Ironwood langsung. Jangan berhenti di Sapling.

### Panduan Lengkap Migrasi Pool ZEC

Untuk referensi migrasi lengkap, termasuk jalur pemulihan terperinci, perintah, biaya, persyaratan perangkat keras, pertimbangan privasi, pemecahan masalah, dan catatan sumber, baca panduan lengkap.

**Versi 1.1 · Diperbarui 18 September 2026**

[Baca Panduan Lengkap Migrasi Pool ZEC di ZecHub](/research/zec-pool-migration/view)

## Pemulihan Dana dengan Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) adalah penerus Zcash yang dipelihara untuk YWallet dari developer yang sama. Aplikasi ini mendukung jalur pemulihan transparan dan terlindungi modern, termasuk key Sapling lama, tetapi **tidak mendukung Sprout**.

Bagian ini membahas dua situasi:

1. **Memulihkan akun** dari frasa pemulihan, private key, atau viewing key
2. **Melakukan sweep dana** dari wallet yang hanya pernah mendukung alamat transparan

### 1) Memulihkan Akun

1. Instal Zkool dari [halaman rilis](https://github.com/hhanh00/zkool2/releases) lalu buka
2. Di **Account Manager** (halaman utama), ketuk tombol **+** untuk membuka layar **New Account**
3. Masukkan **Account Name** untuk mengidentifikasi akun ini
4. Aktifkan **Restore Account?**. Tindakan ini menampilkan kolom key dan tinggi blok awal
5. Tempelkan key ke **Key (Seed Phrase, Private Key, atau Viewing Key)**. Zkool menerima frasa pemulihan, secret key Sapling, extended key transparan, dan viewing key yang didukung. Viewing key hanya dapat digunakan untuk membaca dan tidak dapat mengizinkan pembelanjaan.
6. Masukkan **Birth Height** untuk akun lama. Zkool tidak memindai blok sebelum tinggi ini, jadi pilih tinggi yang lebih awal dari aktivitas pertama wallet jika kamu tidak yakin. Birth height yang ditetapkan terlalu baru dapat membuat transaksi sebenarnya tampak hilang.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Simpan akun, lalu sinkronkan

### Memulihkan seed dari wallet lain

Jika seed berasal dari wallet yang mengikuti ZIP 316 — termasuk ZODL (sebelumnya Zashi), Zingo, atau zcashd — aktifkan **Advanced Options** dan nyalakan **Use Internal Change** sebelum menyimpan.

ZIP 316 menggunakan alamat internal/change yang terpisah. Memulihkan salah satu akun ini tanpa **Use Internal Change** dapat membuat output kembalian tampak hilang, meskipun dananya masih ada.

Ada dua kolom lain di **Advanced Options**:

- **Extra Passphrase (optional)**, hanya jika wallet asal menggunakannya
- **Account Index**, jika wallet asal memiliki beberapa akun dalam satu seed. Dana mungkin berada di indeks yang berbeda

> **Kedua opsi ini hanya muncul setelah frasa pemulihan yang valid dimasukkan ke kolom Key.** Jika kolom kosong, atau berisi private key atau viewing key, Zkool hanya menampilkan **Use Internal Change** dan **H/W Ledger**. Tempelkan seed terlebih dahulu, lalu buka Advanced Options.

### 2) Melakukan Sweep Dana dari Wallet Transparan Saja

Jika wallet atau akun lama hanya memiliki **ZEC transparan**, pulihkan akun terlebih dahulu, temukan semua alamat transparan yang pernah digunakan, lalu pindahkan dana ke tujuan terlindungi saat ini yang kamu kendalikan. Jangan berasumsi brand wallet lama selalu hanya mendukung alamat transparan; beberapa produk menambahkan dukungan terlindungi di versi yang lebih baru.

1. Pulihkan akun dengan langkah-langkah di atas
2. Buka akun dan masuk ke halaman **Receive Funds**
3. Ketuk kaca pembesar di bilah atas (**Find other transparent addresses**). Wallet yang merotasi alamat, seperti Ledger dan Exodus, menghasilkan banyak alamat transparan dari satu seed. Fitur ini menemukan alamat yang menyimpan dana
4. **Reset dan sinkronkan akun setelahnya.** Alamat yang baru ditemukan hanya akan menampilkan saldonya setelah pemindaian berikutnya, jadi jika langkah ini dilewati, sweep akan tampak tidak menemukan apa pun
5. Buka halaman **Send**. Di samping saldo, kamu akan menemukan tiga tombol ikon. Tidak ada label teks, jadi arahkan kursor atau tekan lama untuk melihat namanya:
   - **Shield One** (perisai bergaris) memindahkan satu alamat transparan setiap kali
   - **Shield All** (perisai penuh) memindahkan semua dana dari setiap alamat transparan sekaligus
   - **Unshield All** (gembok terbuka) memindahkan dana ke arah sebaliknya, ke alamat transparan

> **Shield One adalah pilihan yang lebih menjaga privasi.** Melindungi beberapa alamat dalam satu transaksi akan menghubungkan alamat-alamat tersebut secara publik sebagai milik orang yang sama. Zkool sendiri memperingatkan hal ini sebelum menjalankan Shield All.

6. Tinjau transaksi lalu kirim

Unshield All berguna saat menarik dana ke exchange yang hanya menerima alamat transparan. Tombol shielding hanya muncul jika akun memiliki alamat terlindungi, sedangkan Unshield All hanya muncul jika akun memiliki alamat transparan.

## Zecwallet Lite dan pemulihan wallet lama dengan Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) tidak lagi dipelihara dan repositorinya telah diarsipkan. Derivasi seed-nya berbeda dari tata letak yang digunakan wallet saat ini, sehingga mengimpor frasa yang sama ke wallet modern dapat melewatkan dana yang tersimpan di alamat turunan tambahan milik Zecwallet Lite. [Argos](https://argos.sovright.com), dari Sovright, adalah ruang kerja pemulihan desktop yang dibuat untuk kasus ini dan kasus pemulihan lama lainnya.

Argos membaca seed dan file wallet Zecwallet Lite, zcashd `wallet.dat`, serta extended spending key Sapling mandiri, lalu memulihkan dana transparan, Sapling, dan Orchard dari materi tersebut. Sejak versi 2.0.0, aplikasi ini tidak lagi memindai atau membelanjakan Sprout: saat file wallet berisi catatan Sprout, Argos mengidentifikasinya, menjelaskan pembatasan NU7, dan memulihkan key lainnya. Argos adalah alat pemulihan, bukan wallet untuk penggunaan sehari-hari: periksa materi sumber secara lokal, lakukan pemindaian, lalu sweep dana ke wallet terpelihara yang kamu kendalikan.

Least Authority meng[audit](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) alat ini. Pemulihan itu sendiri gratis. Donasi opsional kepada Sovright dapat muncul saat sweep.

> **Jangan pernah mengetikkan seed di situs web.** Situs Argos hanya menyediakan unduhan dan [panduan pengguna](https://argos.sovright.com/guide.html). Key tetap berada di aplikasi desktop yang ditandatangani. Validasi dilakukan secara lokal menggunakan checksum BIP-39. Kolom seed akan kosong setelah pemindaian dimulai. Siapa pun yang mengirim pesan dan meminta seed itu "untuk membantu memulihkan dana" sedang menipumu.

### Sebelum membuka Argos

1. Unduh aplikasi desktop dari [situs resmi Argos](https://argos.sovright.com) atau halaman rilis [GitHub](https://github.com/sovright/argos/releases). Verifikasi checksum atau tanda tangan jika tersedia.
2. Gunakan **Argos 2.0.0 atau yang lebih baru**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 November 2026) memperbarui jadwal konsensus untuk NU7, termasuk pemilihan cabang transaksi, masa kedaluwarsa, batas tindakan terlindungi, dan pembagian sweep besar menjadi beberapa batch. Pengguna versi 1.6.1 dan yang lebih lama sebaiknya memperbarui sebelum melakukan sweep baru. Jika pemulihan terhenti di versi lama, simpan wallet asli dan data pemulihan lama: pembaruan tidak membuat transaksi bertanda tangan lama menjadi valid. Periksa status transaksi yang tersimpan, lalu jalankan pemindaian baru dan tinjau proposal sebelum melakukan sweep lagi.
3. Kerjakan di komputer yang kamu percayai. Sebaiknya gunakan enkripsi seluruh disk. Jangan berbagi layar saat seed, frasa sandi, atau spending key terlihat.
4. Siapkan Unified Address tujuan dari wallet terpelihara yang kamu kendalikan, seperti [ZODL](https://zodl.com/). Pastikan alamatnya benar di wallet tersebut sebelum menempelkannya ke Argos.

### Pemulihan seed

1. Buka Argos dan pilih **I have my 24-word seed phrase**. Pemulihan seed tidak memerlukan file wallet.
2. Tempelkan frasa pemulihan dan klik **Validate seed**. Jika tertulis bahwa seed valid, lanjutkan.
3. Masukkan [**tinggi blok awal**](../using-zcash/wallet-birthday-height), atau perkiraan terdekat kapan wallet dibuat. Tinggi yang lebih awal memang lebih lambat, tetapi lebih aman daripada menebak terlalu baru.
4. Di bagian kontrol server, gunakan preset server saat ini atau masukkan URL lightwalletd. URL yang dipisahkan koma akan dicoba secara berurutan. Contoh publik:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tempelkan Unified Address tujuan.
6. Klik **start scan**. Proses ini dapat berlangsung beberapa menit hingga beberapa hari, bergantung pada tinggi blok awal. Kamu dapat keluar lalu membuka kembali ruang kerja yang sama; pemindaian akan dilanjutkan.
7. Setelah pemindaian selesai, tinjau saldo, perkiraan biaya, dan tujuan, lalu klik **sweep**.

Menyiarkan sweep tidak dapat dibatalkan. Simpan file wallet asli sampai setiap pool yang relevan selesai di-sweep dan wallet tujuan menampilkan dana yang diharapkan. Setelah pemulihan selesai, hentikan penggunaan secret lama untuk aktivitas baru.

### File wallet dan key mandiri

Di layar sambutan, **I have a wallet file** mencakup file Zecwallet Lite, zcashd `wallet.dat`, atau extended spending key Sapling mandiri. Spending key Sprout mandiri tidak lagi dapat di-sweep (lihat catatan [Sprout](#sprout-notes)).

Argos membaca file wallet tanpa mengubahnya. Jika wallet dienkripsi, masukkan frasa sandi saat diminta; frasa itu digunakan di memori dan tidak ditulis ke disk. Tinjau jumlah key transparan, Sapling, dan Sprout sebelum memulai pemindaian.

Viewing key tidak dapat digunakan untuk sweep karena tidak bisa mengizinkan pembelanjaan.

### Catatan Sprout

Argos 1.x dapat memindai catatan Sprout dan melakukan sweep ke Sapling. NU7 melarang transaksi versi 4, satu-satunya format yang dapat membelanjakan dana Sprout, sehingga [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) menghapus pemindaian dan pembelanjaan Sprout. Impor wallet tetap mengidentifikasi catatan Sprout dan menjelaskan pembatasannya sambil memulihkan key yang didukung.

Jika kamu menyimpan dana Sprout, simpan `wallet.dat`, spending key Sprout, dan checkpoint apa pun yang dapat digunakan untuk membelanjakan dana yang ditulis oleh Argos versi lama. ZIP 2003 tidak membakar dana Sprout dan memungkinkan adanya metode pemulihan di masa depan, meskipun belum ada rencana untuk itu.

## Dana yang dipulihkan dan pool Ironwood

Sejak upgrade Ironwood (NU6.3) aktif pada 28 Juli 2026, pool Orchard hanya bisa digunakan untuk membelanjakan dana. Tidak ada nilai baru yang bisa masuk ke dalamnya, dan nilai yang sudah ada keluar melalui turnstile menuju Ironwood.

Jika dana yang kamu pulihkan berada di Orchard, pindahkan ke Ironwood menggunakan **alur migrasi bawaan dompet terkini**. Orchard hanya bisa digunakan untuk keluar setelah NU6.3.

Zkool 6.37.0 adalah versi terkini per 12 November 2026 dan mendukung Ironwood. Gunakan versi 6.35.0 atau yang lebih baru: versi sebelumnya tidak mengetahui ketinggian aktivasi Mainnet NU7 (blok 3,543,405), sehingga membuat transaksi berdasarkan aturan sebelum NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Desain migrasinya berfokus pada privasi, tetapi tidak sama dengan klaim kepatuhan terhadap ZIP 318. Dompet terkini lainnya mungkin menggunakan migrasi bertahap bergaya ZIP 318. Ikuti layar migrasi terkini di dompet yang terpasang dan catatan rilisnya, alih-alih menentukan sendiri jumlah atau jadwal manual.

Migrasi bertahap dapat menggunakan beberapa transaksi, sehingga total biayanya bisa lebih tinggi daripada transfer sekaligus.

> **Jumlah migrasi bersifat publik.** Saat nilai melintasi turnstile, jumlah dan ketinggian blok terlihat di blockchain meskipun pengirim dan penerima tetap terlindungi. Jika privasi penting bagimu, gunakan kebijakan migrasi privat/bertahap bawaan dompet, serta privasi tingkat jaringan seperti Tor atau lapisan privasi tepercaya lainnya jika sesuai. Privasi jaringan dapat menyembunyikan keterkaitan dengan IP-mu; privasi jaringan tidak menyembunyikan jumlah yang terlihat saat dana melintasi turnstile.

## Pemulihan Mendalam dengan ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) adalah proyek pemulihan Zingo Labs yang masih **dalam pengembangan**, dan saat ini berfokus pada file dompet Zecwallet Lite serta migrasi format dompet. README-nya saat ini mengarahkan pengguna yang ingin memulihkan dana ke opsi ekspor **Zingolib**, sementara dukungan ZeWIF yang lebih lengkap masih dikembangkan.

Anggap alat ini sebagai alat untuk kasus tingkat lanjut atau khusus, bukan jalur pemulihan standar. Untuk seed Zecwallet Lite biasa, file dompet, zcashd `wallet.dat`, dan spending key mandiri yang didukung, coba Argos terlebih dahulu. Verifikasi apa pun yang dipulihkan oleh ZExCavator di dompet yang masih dipelihara sebelum mengandalkannya.

## Pemulihan profesional jika kamu tidak memiliki seed

Jika seed atau key hilang, pemulihan mandiri tidak dapat dimulai. Sebagian orang dalam situasi ini menggunakan perusahaan pemulihan profesional untuk kata sandi yang terlupa, kegagalan perangkat keras, atau disk yang tidak dapat dibaca.

Jalur ini tidak sama dengan memulihkan seed yang masih kamu miliki. Jangan berikan seed yang masih berfungsi kepada siapa pun yang menawarkan untuk "memulihkannya" untukmu. Modus penipuan layanan ini umum terjadi.

[Unciphered](https://unciphered.com) adalah salah satu perusahaan yang mengerjakan pemulihan ini sendiri dan pernah diliput di media seperti Wired. Perusahaan ini menyediakan layanan pemulihan kripto umum, bukan alat khusus Zcash, dan mengenakan biaya untuk pekerjaannya. ZecHub tidak mendukung perusahaan pemulihan mana pun. Jika kamu memilih jalur ini, pastikan sendiri domain resminya dan anggap siapa pun yang lebih dulu mengirim DM kepadamu sebagai penipu.

Jika kamu masih memiliki seed atau spending key yang berfungsi, mulailah dengan jalur pemulihan mandiri seperti Zkool atau Argos di mesinmu sendiri.

## YWallet tidak lagi dipelihara

YWallet telah lama menjadi alat pemulihan yang direkomendasikan di halaman ini, dan banyak panduan lama masih merujuknya.

Developer-nya kini menyatakan bahwa YWallet tidak lagi mendukung Zcash sejak pembaruan Ironwood dan mengarahkan pengguna Zcash ke **Zkool**, penerus yang masih dipelihara. Simpan materi seed/key YWallet yang lama, tetapi jangan memulai migrasi Zcash baru di YWallet.

Jika kamu sudah memiliki materi pemulihan Zcash dari YWallet, pulihkan di Zkool menggunakan jalur seed/key yang didukung di atas.

## Halaman terkait

- [Dompet](/using-zcash/wallets) - dompet mana yang dipelihara dan kesiapan Ironwood-nya, termasuk Argos
- [Ironwood](/zcash-tech/ironwood) - apa yang diubah oleh upgrade dan alasan dana berpindah
- [Memo](/using-zcash/memos) - cara kerja memo terenkripsi
- [Viewing Key](/zcash-tech/viewing-keys) - akses hanya baca tanpa kemampuan membelanjakan dana
- [Node Lightwallet](/zcash-tech/lightwallet-nodes) - endpoint lightwalletd publik yang dapat digunakan Argos
- [Argos panduan pengguna](https://argos.sovright.com/guide.html) - panduan resmi dari Sovright
- [Naomi Brockwell tentang alat pemulihan](https://x.com/naomibrockwell/status/2079146521405333526) - panduan Argos dan catatan tentang pemulihan profesional
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - telusuri transaksi ZEC melalui swap THORChain atau bridge Omni NEAR (gratis, tanpa kunci, hanya baca)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - langkah pengembalian dana dari bridge Omni NEAR untuk deposit ZEC yang tidak pernah dikreditkan (gratis, tanpa kunci, hanya baca)
