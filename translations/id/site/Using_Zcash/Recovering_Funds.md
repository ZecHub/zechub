# Zcash Pemulihan Dana Wallet

> **NU7 diaktifkan di Mainnet pada 6 November 2026 (UTC), di blok 3,543,405.** Ini melarang transaksi versi 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), dan dana Sprout hanya dapat dibelanjakan dalam transaksi versi 4, sehingga jalur migrasi keluar dari pool Sprout lama tidak lagi berfungsi.
>
> **Sprout kini membeku.** Alat yang ada tidak lagi dapat memindahkan dana Sprout ke Sapling, alamat transparan, atau tujuan lainnya. ZIP 2003 tidak membakar dana Sprout dan masih membuka kemungkinan adanya metode pemulihan di masa depan, tetapi saat ini belum ada yang direncanakan. Jika kamu menyimpan keys Sprout, jagalah agar tetap aman.

Jalur pemulihan yang dapat digunakan bergantung pada apa yang masih kamu miliki dan di mana dana tersimpan. Seed, spending key, viewing key, dan file wallet tidak dapat saling menggantikan. Frasa pemulihan dapat menghasilkan keys wallet untuk banyak wallet, tetapi tidak menggantikan setiap key lama atau file wallet. Viewing key dapat menampilkan aktivitas terlindungi, tetapi tidak dapat mengotorisasi pembelanjaan.

## Keamanan dan tanggung jawab

Pengguna harus memahami risiko yang terkait dengan penggunaan private key dan menjaga keys ini agar terlindung dari akses tanpa izin. Keamanan dana bergantung pada tanggung jawab pengguna dalam menjaga private key mereka. Pemulihan bergantung pada kepemilikan otorisasi pembelanjaan yang tepat dan jalur yang saat ini didukung untuk pool tempat dana tersimpan. Jaga materi pemulihan agar tetap privat dan jangan pernah membagikan seed, spending key, atau file wallet kepada siapa pun yang tidak kamu percayai.

## Mulai dari yang kamu miliki

> **Sebelum memulai:** pastikan terlebih dahulu **apa yang ingin kamu pulihkan dan materi pemulihan apa yang masih kamu miliki**. Seed wallet saat ini atau spending key non-Sprout yang didukung mungkin hanya memerlukan pemulihan biasa. Materi lama — seperti seed Zecwallet Lite, `wallet.dat` lama, atau spending key Sapling atau Sprout mandiri — mungkin memerlukan jalur pemulihan khusus.
>
> Jika kamu menduga dana berada di **Sprout**, pastikan kamu masih memiliki otorisasi pembelanjaan sebelum menghabiskan waktu untuk pemulihan. Alamat `zc...` atau materi viewing saja tidak cukup untuk memindahkan dana.
>
> **YWallet tidak lagi mendukung Zcash setelah Ironwood.** Gunakan **Zkool** untuk pemulihan biasa non-Sprout dari seed dan key yang didukung. Gunakan **Argos** 2.0.0 atau versi lebih baru untuk pemulihan Zecwallet Lite, file wallet lama, dan spending key Sapling mandiri. Dana Sprout tidak dapat dipindahkan sejak NU7 (lihat catatan di atas); Argos masih mengenali catatan Sprout dalam file wallet, tetapi tidak lagi memindai atau membelanjakannya.
>
> Gunakan tabel di bawah berdasarkan **apa yang benar-benar kamu miliki**, bukan alat pemulihan yang kamu ingat pernah digunakan.

| Yang kamu miliki | Mulai di sini |
| --- | --- |
| Frasa pemulihan atau **spending key non-Sprout** yang didukung dari wallet saat ini atau yang baru-baru ini dipelihara, termasuk materi lama YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Viewing key saja** | Zkool dapat mengimpor viewing key yang didukung untuk akses hanya-baca, tetapi viewing key tidak dapat mengotorisasi pembelanjaan untuk pemulihan. Cari seed atau spending key yang terkait. |
| Seed **Zecwallet Lite** 24 kata | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite atau zcashd `wallet.dat`, atau spending key Sapling mandiri | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Gunakan [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 November 2026) atau versi lebih baru: ini adalah rilis NU7, dan tim Argos meminta pengguna versi 1.6.1 dan sebelumnya untuk melakukan upgrade sebelum sweep baru. |
| Materi Sprout (saldo `zc...` di `wallet.dat`, atau spending key Sprout) | Tidak ada alat yang dapat memindahkannya sejak NU7; lihat catatan di bagian atas halaman ini. Simpan dengan aman. Jalur sidecar lama dalam [panduan lengkap](/research/zec-pool-migration/view) tidak lagi berfungsi di Mainnet. |
| Tidak memiliki seed atau spending key yang berfungsi, tetapi memiliki perangkat terkunci, lupa kata sandi, atau disk rusak | [Pemulihan profesional](#professional-recovery-when-you-do-not-have-the-seed). Jangan pernah mengirim seed atau spending key yang masih berfungsi kepada orang yang menghubungimu tanpa diminta. |

## Dana terlindungi lama: Sprout, Sapling, dan Orchard

ZEC terlindungi yang lebih lama mungkin perlu dimigrasikan sebagai bagian dari pemulihan. Jalurnya bergantung pada pool terlindungi tempat dana saat ini tersimpan.

### Jalur untuk setiap pool

| Dana kamu berada di | Jalur migrasi | Yang perlu dilakukan |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (tidak lagi dapat dilakukan) | Sejak NU7 diaktifkan (blok 3,543,405), dana Sprout tidak dapat dipindahkan di Mainnet; lihat catatan di atas. Jaga spending key `wallet.dat` atau Sprout agar tetap aman. Argos 2.0.0 menghapus pemindaian dan pembelanjaan Sprout, dan jalur sidecar lama bergantung pada transaksi versi 4 yang dilarang oleh NU7. |
| **Sapling** | **Sapling → Ironwood** | Tidak perlu lingkungan pemulihan Sprout. Gunakan wallet terkini yang dapat memulihkan atau membelanjakan akun Sapling spesifikmu serta menyusun transaksi Ironwood. Dukungan Ironwood saja tidak membuktikan adanya dukungan pemulihan Sapling lama. |
| **Orchard** | **Orchard → Ironwood** | Orchard hanya mendukung pemindahan keluar. Gunakan alur migrasi Orchard-ke-Ironwood bawaan dari wallet terkini yang kompatibel. Lihat [Dana yang dipulihkan dan pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Alur keputusan lima pertanyaan

1. **Apakah ini Sprout?** Frasa pemulihan saja mengarah ke jalur pemulihan era Sapling/Orchard yang lebih baru, bukan Sprout. Alamat `zc...`, atau wallet yang dipulihkan dan menunjukkan saldo Sprout, mengarah ke Sprout.
2. **Materi pemulihan apa yang kamu miliki?** Cari `wallet.dat`, komputer lama atau datadir, cadangan `z_exportwallet`, atau spending key Sprout yang diekspor. Alamat `zc...` saja tidak cukup.
3. **Argos atau sidecar lama?** Untuk Sprout, keduanya tidak berfungsi sejak NU7: simpan keys-nya dan berhenti di sini. Untuk dana transparan, Sapling atau Orchard di `wallet.dat`, seed atau file Zecwallet Lite, atau spending key Sapling mandiri, gunakan [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 atau versi lebih baru.
4. **Apakah kamu sudah memiliki datadir zcashd yang tersinkronisasi dan tidak dipangkas?** Ini hanya penting untuk jalur sidecar lama. Salin data node yang ada hanya setelah proses dimatikan dengan benar; jika tidak, panduan lengkap menjelaskan pilihan snapshot atau memulai dari awal.
5. **Ke mana dana akan dipindahkan?** **Ironwood.** Sprout melewati Sapling terlebih dahulu karena tidak ada transaksi langsung tunggal dari Sprout ke Ironwood. Jangan berhenti di Sapling.

### Panduan Lengkap Migrasi Pool ZEC

Untuk referensi migrasi lengkap, termasuk jalur pemulihan terperinci, perintah, biaya, persyaratan perangkat keras, pertimbangan privasi, pemecahan masalah, dan catatan sumber, baca panduan lengkap.

**Versi 1.1 · Diperbarui 18 September 2026**

[Baca Panduan Lengkap Migrasi Pool ZEC di ZecHub](/research/zec-pool-migration/view)

## Pemulihan Dana dengan Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) adalah penerus Zcash yang dipelihara untuk YWallet dari developer yang sama. Alat ini mendukung jalur pemulihan transparan dan terlindungi modern, termasuk keys Sapling lama, tetapi **bukan Sprout**.

Bagian ini membahas dua situasi:

1. **Memulihkan akun** dari frasa pemulihan, private key, atau viewing key
2. **Menyapu dana** dari wallet yang hanya pernah mendukung alamat transparan

### 1) Memulihkan Akun

1. Instal Zkool dari [halaman rilis](https://github.com/hhanh00/zkool2/releases) dan buka aplikasinya
2. Di **Account Manager** (halaman utama), ketuk tombol **+** untuk membuka layar **New Account**
3. Masukkan **Account Name** untuk mengenali akun ini
4. Aktifkan **Restore Account?**. Kolom key dan tinggi blok awal akan muncul
5. Tempel key kamu di **Key (Seed Phrase, Private Key, atau Viewing Key)**. Zkool menerima frasa pemulihan, secret key Sapling, extended key transparan, dan viewing key yang didukung. Viewing key hanya dapat dibaca dan tidak dapat mengotorisasi pembelanjaan.
6. Masukkan **Birth Height** untuk akun lama. Zkool tidak memindai blok sebelum tinggi ini, jadi pilih tinggi yang lebih awal dari aktivitas pertama wallet jika kamu tidak yakin. Birth height yang terlalu tinggi dapat membuat transaksi yang sebenarnya ada tampak hilang.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Simpan akun, lalu sinkronkan

### Memulihkan seed dari wallet lain

Jika seed berasal dari wallet yang mengikuti ZIP 316 — termasuk ZODL (sebelumnya Zashi), Zingo, atau zcashd — aktifkan **Advanced Options** dan **Use Internal Change** sebelum menyimpan.

ZIP 316 menggunakan alamat internal/change yang terpisah. Memulihkan salah satu akun ini tanpa **Use Internal Change** dapat membuat output kembalian tampak hilang, meskipun dananya masih ada.

Dua kolom lainnya ada di **Advanced Options**:

- **Extra Passphrase (optional)**, hanya jika wallet asli menggunakannya
- **Account Index**, jika wallet asli memiliki beberapa akun dengan satu seed. Dana mungkin berada di indeks lain

> **Kedua opsi ini hanya muncul setelah frasa pemulihan yang valid dimasukkan di kolom Key.** Jika kolom kosong atau berisi private key atau viewing key, Zkool hanya menampilkan **Use Internal Change** dan **H/W Ledger**. Tempel seed terlebih dahulu, lalu buka Advanced Options.

### 2) Menyapu Dana dari Wallet Khusus Transparan

Jika wallet atau akun lama hanya menyimpan **ZEC transparan**, pulihkan akun terlebih dahulu, temukan setiap alamat transparan yang pernah digunakan, lalu pindahkan dana ke tujuan terlindungi terkini yang kamu kendalikan. Jangan berasumsi bahwa brand wallet lama selalu hanya mendukung alamat transparan; beberapa produk menambahkan dukungan terlindungi pada versi selanjutnya.

1. Pulihkan akun menggunakan langkah-langkah di atas
2. Buka akun dan masuk ke halaman **Receive Funds**
3. Ketuk ikon kaca pembesar di bilah atas (**Find other transparent addresses**). Wallet yang merotasi alamat, seperti Ledger dan Exodus, menghasilkan banyak alamat transparan dari satu seed; fitur ini akan menemukan alamat yang menyimpan dana
4. **Reset akun dan sinkronkan kembali setelahnya.** Alamat yang baru ditemukan hanya akan menampilkan saldonya pada pemindaian berikutnya, jadi jika langkah ini dilewati, hasil sweep akan tampak kosong
5. Buka halaman **Send**. Di sebelah saldo ada tiga tombol ikon. Tombol ini tidak memiliki label teks, jadi arahkan kursor atau tekan lama untuk melihat namanya:
   - **Shield One** (ikon perisai bergaris) memindahkan satu alamat transparan setiap kali
   - **Shield All** (ikon perisai penuh) memindahkan semua dana dari setiap alamat transparan sekaligus
   - **Unshield All** (ikon gembok terbuka) melakukan sebaliknya, memindahkan dana ke alamat transparan

> **Shield One lebih menjaga privasi.** Melindungi beberapa alamat dalam satu transaksi akan menghubungkan alamat-alamat itu secara publik sebagai milik orang yang sama. Zkool sendiri memperingatkan hal ini sebelum menjalankan Shield All.

6. Tinjau transaksi lalu kirim

Unshield All berguna saat menarik dana ke exchange yang hanya menerima alamat transparan. Tombol shielding hanya muncul jika akun memiliki alamat terlindungi, sedangkan Unshield All hanya muncul jika akun memiliki alamat transparan.

## Zecwallet Lite dan pemulihan wallet lama dengan Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) tidak lagi dipelihara dan repositorinya telah diarsipkan. Derivasi seed-nya berbeda dari struktur yang digunakan wallet saat ini, sehingga mengimpor frasa yang sama ke wallet modern dapat melewatkan dana yang tersimpan di alamat turunan tambahan milik Zecwallet Lite. [Argos](https://argos.sovright.com), dari Sovright, adalah ruang kerja pemulihan desktop yang dibuat untuk menangani kasus ini dan pemulihan lama lainnya.

Argos membaca seed dan file wallet Zecwallet Lite, zcashd `wallet.dat`, serta extended spending key Sapling mandiri, lalu memulihkan dana transparan, Sapling, dan Orchard dari materi tersebut. Sejak versi 2.0.0, alat ini tidak lagi memindai atau membelanjakan Sprout: jika file wallet menyimpan catatan Sprout, Argos mengenalinya, menjelaskan batasan NU7, dan memulihkan keys lainnya. Argos adalah alat pemulihan, bukan wallet untuk penggunaan sehari-hari: periksa materi sumber secara lokal, pindai, lalu sapu dana ke wallet terpelihara yang kamu kendalikan.

Least Authority [mengaudit](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) alat ini. Pemulihan itu sendiri gratis. Donasi opsional kepada Sovright dapat ditampilkan selama proses sweep.

> **Jangan pernah mengetik seed di situs web.** Situs Argos hanya menyediakan unduhan dan [panduan pengguna](https://argos.sovright.com/guide.html). Keys tetap berada di aplikasi desktop yang ditandatangani. Validasi dilakukan secara lokal berdasarkan checksum BIP-39. Kolom seed akan dikosongkan setelah pemindaian dimulai. Siapa pun yang mengirim pesan dan meminta seed itu “untuk membantu memulihkan dana” sedang menipumu.

### Sebelum membuka Argos

1. Unduh aplikasi desktop dari [situs resmi Argos](https://argos.sovright.com) atau halaman rilis [GitHub](https://github.com/sovright/argos/releases). Verifikasi checksum atau tanda tangan jika tersedia.
2. Gunakan **Argos 2.0.0 atau versi lebih baru**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 November 2026) memperbarui jadwal konsensus untuk NU7, termasuk pemilihan branch transaksi, kedaluwarsa dan batas tindakan terlindungi, serta membagi sweep besar menjadi beberapa batch. Pengguna versi 1.6.1 dan sebelumnya sebaiknya melakukan upgrade sebelum sweep baru. Jika pemulihan terhenti pada versi lama, simpan wallet asli dan data pemulihan lama: pembaruan tidak membuat transaksi bertanda tangan lama menjadi valid. Periksa status transaksi tersimpan, lalu jalankan pemindaian baru dan tinjau usulan sebelum mencoba sweep lagi.
3. Gunakan komputer yang kamu percayai. Sebaiknya aktifkan enkripsi seluruh disk. Jangan berbagi layar saat seed, frasa sandi, atau spending key terlihat.
4. Siapkan Unified Address tujuan dari wallet terpelihara yang kamu kendalikan, seperti [ZODL](https://zodl.com/). Pastikan alamat tersebut benar di wallet itu sebelum menempelkannya ke Argos.

### Pemulihan seed

1. Buka Argos dan pilih **I have my 24-word seed phrase**. Pemulihan seed tidak memerlukan file wallet.
2. Tempel frasa pemulihan dan klik **Validate seed**. Jika muncul pesan bahwa seed valid, lanjutkan.
3. Masukkan **tinggi blok awal**, atau perkiraan terdekat kapan wallet dibuat. Tinggi yang lebih awal memang lebih lambat, tetapi lebih aman daripada menebak terlalu akhir.
4. Di bagian kontrol server, gunakan preset server terkini atau masukkan URL lightwalletd. URL yang dipisahkan koma akan dicoba secara berurutan. Contoh publik:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Tempel Unified Address tujuan.
6. Klik **start scan**. Pemindaian dapat berlangsung beberapa menit atau beberapa hari, bergantung pada tinggi blok awal. Kamu dapat keluar lalu membuka kembali ruang kerja yang sama; pemindaian akan dilanjutkan.
7. Setelah pemindaian selesai, tinjau saldo, perkiraan biaya, dan tujuan, lalu klik **sweep**.

Penayangan sweep tidak dapat dibatalkan. Simpan file wallet asli sampai semua pool yang relevan selesai di-sweep dan wallet tujuan menampilkan dana yang diharapkan. Setelah pemulihan selesai, hentikan penggunaan secrets lama untuk aktivitas baru.

### File wallet dan key mandiri

Di layar selamat datang, **I have a wallet file** mencakup file Zecwallet Lite, zcashd `wallet.dat`, atau extended spending key Sapling mandiri. Spending key Sprout mandiri tidak lagi dapat di-sweep (lihat [catatanSprout](#sprout-notes)).

Argos membaca file wallet tanpa mengubahnya. Jika wallet dienkripsi, masukkan frasa sandi saat diminta; frasa sandi digunakan di memori dan tidak ditulis ke disk. Tinjau jumlah key transparan, Sapling, dan Sprout sebelum memulai pemindaian.

Viewing key tidak dapat digunakan untuk sweep karena tidak mengotorisasi pembelanjaan.

### Catatan Sprout

Argos 1.x dapat memindai catatan Sprout dan menyapunya ke Sapling. NU7 melarang transaksi versi 4, satu-satunya format yang dapat membelanjakan dana Sprout, sehingga [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) menghapus pemindaian dan pembelanjaan Sprout. Impor wallet tetap mengenali catatan Sprout dan menjelaskan batasannya sembari memulihkan keys yang didukung.

Jika kamu menyimpan dana Sprout, simpan `wallet.dat`, spending key Sprout, dan checkpoint apa pun yang dapat digunakan untuk membelanjakan dana dan pernah dibuat oleh Argos versi lama. ZIP 2003 tidak membakar dana Sprout dan metode pemulihan di masa depan masih mungkin tersedia, meskipun belum ada yang direncanakan.

## Dana yang dipulihkan dan pool Ironwood

Sejak peningkatan Ironwood (NU6.3) diaktifkan pada 28 Juli 2026, pool Orchard hanya dapat digunakan untuk membelanjakan dana. Tidak ada nilai baru yang dapat masuk ke dalamnya, dan nilai yang sudah ada keluar melalui turnstile menuju Ironwood.

Jika dana yang kamu pulihkan berada di Orchard, pindahkan ke Ironwood menggunakan **alur migrasi bawaan pada wallet terkini**. Orchard hanya dapat digunakan untuk keluar setelah NU6.3.

Zkool 6.37.0 adalah versi terkini per 12 November 2026 dan mendukung Ironwood. Gunakan versi 6.35.0 atau yang lebih baru: versi sebelumnya tidak mengetahui ketinggian aktivasi Mainnet NU7 (blok 3.543.405), sehingga membuat transaksi berdasarkan aturan sebelum NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Desain migrasinya berfokus pada privasi, tetapi tidak sama dengan klaim kepatuhan terhadap ZIP 318. Wallet terkini lainnya mungkin menggunakan migrasi bertahap bergaya ZIP 318. Ikuti layar migrasi terkini dan catatan rilis wallet yang terpasang, alih-alih mengarang jumlah atau jadwal secara manual.

Migrasi bertahap dapat menggunakan beberapa transaksi, sehingga total biayanya bisa lebih tinggi daripada transfer sekaligus.

> **Jumlah migrasi bersifat publik.** Saat nilai melintasi turnstile, jumlah dan ketinggian blok terlihat di chain meskipun pengirim dan penerima tetap terlindungi. Gunakan kebijakan migrasi privat/bertahap bawaan wallet saat privasi penting, dan gunakan privasi tingkat jaringan seperti Tor atau lapisan privasi tepercaya lainnya jika sesuai. Privasi jaringan dapat menyembunyikan keterkaitan dengan alamat IP kamu; privasi jaringan tidak menyembunyikan jumlah yang terlihat saat nilai melintasi turnstile.

## Pemulihan Mendalam dengan ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) adalah proyek pemulihan Zingo Labs yang masih dalam pengembangan dan saat ini berfokus pada file wallet Zecwallet Lite serta migrasi format wallet. README-nya saat ini mengarahkan pengguna yang ingin memulihkan dana ke opsi ekspor **Zingolib** sementara dukungan ZeWIF yang lebih lengkap masih dikembangkan.

Anggap alat ini sebagai alat untuk kasus tingkat lanjut atau khusus, bukan jalur pemulihan bawaan. Untuk seed Zecwallet Lite biasa, file wallet, zcashd `wallet.dat`, dan spending key mandiri yang didukung, coba Argos terlebih dahulu. Verifikasi apa pun yang dipulihkan oleh ZExCavator di wallet yang masih dipelihara sebelum mengandalkannya.

## Pemulihan profesional jika kamu tidak memiliki seed

Jika seed atau key hilang, pemulihan mandiri tidak dapat dimulai. Sebagian orang dalam situasi ini menggunakan jasa pemulihan profesional untuk kata sandi yang terlupa, kerusakan perangkat keras, atau disk yang tidak terbaca.

Jalur ini berbeda dari memulihkan seed yang masih kamu miliki. Jangan berikan seed yang masih berfungsi kepada siapa pun yang menawarkan untuk "memulihkannya" untukmu. Layanan semacam ini sering kali merupakan penipuan.

[Unciphered](https://unciphered.com) adalah salah satu firma yang melakukan pekerjaan ini secara internal dan pernah diliput di media seperti Wired. Mereka adalah layanan pemulihan kripto umum, bukan alat khusus Zcash, dan mereka mengenakan biaya untuk pekerjaannya. ZecHub tidak mendukung firma pemulihan mana pun. Jika kamu memilih jalur ini, pastikan sendiri domain resminya dan anggap siapa pun yang lebih dulu mengirim DM kepadamu sebagai penipu.

Jika seed atau spending key kamu masih berfungsi, mulailah dengan jalur pemulihan mandiri seperti Zkool atau Argos di komputermu sendiri.

## YWallet tidak lagi dipelihara

YWallet telah lama menjadi alat pemulihan yang direkomendasikan di halaman ini, dan banyak panduan lama masih merujuk kepadanya.

Developer-nya kini menyatakan bahwa YWallet tidak lagi mendukung Zcash sejak pembaruan Ironwood dan mengarahkan pengguna Zcash ke **Zkool**, penerus yang masih dipelihara. Simpan materi seed/key YWallet yang lama, tetapi jangan memulai migrasi Zcash baru di YWallet.

Jika kamu sudah memiliki materi pemulihan Zcash dari YWallet, pulihkan di Zkool menggunakan jalur seed/key yang didukung di atas.

## Halaman terkait

- [Dompet](/using-zcash/wallets) - dompet mana yang dikelola dan kesiapan Ironwood-nya, termasuk Argos
- [Ironwood](/zcash-tech/ironwood) - apa yang berubah akibat peningkatan dan alasan dana bermigrasi
- [Memo](/using-zcash/memos) - cara kerja memo terenkripsi
- [Viewing Key](/zcash-tech/viewing-keys) - akses hanya baca tanpa kemampuan membelanjakan dana
- [Node Lightwallet](/zcash-tech/lightwallet-nodes) - endpoint publik lightwalletd yang dapat digunakan Argos
- [Argos panduan pengguna](https://argos.sovright.com/guide.html) - panduan resmi dari Sovright
- [Naomi Brockwell tentang alat pemulihan](https://x.com/naomibrockwell/status/2079146521405333526) - panduan Argos dan catatan tentang pemulihan profesional
