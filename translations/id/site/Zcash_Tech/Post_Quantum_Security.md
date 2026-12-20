<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Keamanan Pasca-Quantum dalam Zcash

## Ringkasan Singkat (TL;DR)

- Komputer kuantum merupakan risiko di masa depan karena dapat mematahkan beberapa kriptografi kunci publik yang digunakan oleh blockchain saat ini.
- "Post-quantum" berarti kriptografi yang berjalan pada komputer biasa, tetapi dirancang untuk menahan serangan dari komputer kuantum di masa depan.
- Zcash belum sepenuhnya post-quantum saat ini.
- Zcash terlindungi mengurangi jumlah data transaksi publik yang dapat dipelajari oleh penyerang di masa depan, tetapi penggunaan fitur terlindungi tidak sama dengan ketahanan kuantum penuh.
- Zcash sedang bersiap melalui penelitian, ZIP, dan proposal peningkatan jaringan seperti ZIP 2005, Project Tachyon, proposal tanda tangan **Bonsai** untuk pool transparan dalam waktu dekat, dan proyek **Epoch** jangka panjang untuk kriptografi pascakuantum pada pool terlindungi.
- Migrasi post-quantum yang aman harus melindungi dana, privasi, dompet, exchange, dan aturan konsensus secara bersamaan.

Untuk melihat apa yang diubah oleh Ironwood dan status tanggal dari setiap bagian, lihat [Apakah Zcash Pasca-Quantum?](/zcash-tech/is-zcash-post-quantum).

## Apa Itu Komputasi Kuantum?

Komputer biasa menyimpan informasi sebagai bit. Setiap bit adalah `0` atau `1`.

Komputer kuantum menggunakan bit kuantum, yang disebut qubit. Qubit dapat digunakan oleh algoritma khusus yang menyelesaikan beberapa masalah matematika jauh lebih cepat daripada komputer biasa.

Itu tidak berarti komputer kuantum lebih cepat dalam segala hal. Risikonya bersifat spesifik. Beberapa kriptografi bergantung pada masalah matematika yang sangat sulit bagi komputer biasa tetapi jauh lebih mudah bagi komputer kuantum yang cukup besar.

Untuk blockchain, contoh yang paling penting adalah kriptografi kunci publik. Kunci publik dan tanda tangan digunakan untuk membuktikan bahwa seorang pengguna diizinkan untuk membelanjakan koin.

## Mengapa Blockchain Peduli

Blockchain menggunakan kriptografi untuk beberapa tugas yang berbeda:

| Alat kriptografi | Fungsinya | Dampak kuantum |
| --- | --- | --- |
| Tanda tangan digital | Membuktikan pemilik mengizinkan pengeluaran | Risiko tinggi untuk sistem elliptic-curve umum |
| Fungsi hash | Membangun alamat, komitmen, Merkle trees, dan tantangan | Risiko lebih rendah, tetapi margin keamanan sangat penting |
| Zero-knowledge proofs | Membuktikan transaksi terlindungi valid tanpa mengungkapkan detail | Bergantung pada sistem proof dan asumsi yang digunakan |
| Kesepakatan kunci | Membantu dompet mengenkripsi data note untuk penerima | Memerlukan peninjauan cermat di bawah model ancaman kuantum |

Komputer kuantum yang cukup kuat dapat mengancam banyak skema tanda tangan yang digunakan saat ini, termasuk tanda tangan elliptic-curve. Hal ini penting karena tanda tangan adalah apa yang memungkinkan jaringan mengetahui bahwa sebuah transaksi telah diotorisasi oleh kunci yang tepat.

Fungsi hash berbeda. Algoritma Grover dapat mempercepat pencarian brute force, tetapi tidak merusak fungsi hash dengan cara yang sama secara langsung. Margin keamanan yang lebih besar dapat membantu.

## Apa Itu Kriptografi Pasca-Kuantum?

Kriptografi pasca-kuantum adalah kriptografi yang dirancang agar tetap aman terhadap komputer biasa maupun komputer kuantum di masa depan.

Ini tidak berarti kriptografinya menggunakan komputer kuantum. Ini berarti sistem tersebut didasarkan pada masalah matematika sulit yang berbeda.

Pada tahun 2024, NIST merilis standar post-quantum pertama yang telah difinalisasi:

- **ML-KEM** untuk pembentukan kunci
- **ML-DSA** untuk tanda tangan digital
- **SLH-DSA** untuk tanda tangan digital berbasis hash

Standar-standar ini merupakan pencapaian besar, namun sebuah blockchain tidak dapat begitu saja melakukan swap satu algoritma dengan algoritma lainnya dalam semalam. Aturan konsensus, dompet, hardware wallet, ukuran transaksi, biaya, dan privasi semuanya harus dipertimbangkan.

## Bagaimana Risiko Kuantum Muncul Secara On-Chain

Cara sederhana untuk memikirkan risikonya adalah:

1. Seorang pengguna membuat pasangan kunci.
2. Kunci publik atau data tanda tangan mungkin muncul di on-chain.
3. Penyerang kuantum di masa depan mungkin dapat menggunakan materi publik tersebut untuk mempelajari kunci privat.
4. Jika dana masih dikendalikan oleh kunci tersebut, dana tersebut mungkin berisiko.

Blockchain transparan mengekspos banyak informasi secara desain. Alamat, jumlah, dan tautan transaksi bersifat publik. Materi kunci publik juga dapat menjadi terlihat saat koin dibelanjakan.

Ini adalah salah satu alasan mengapa penggunaan kembali alamat dapat merugikan. Penggunaan kembali memberikan lebih banyak data kepada pengamat untuk menghubungkan data hari ini dan memberikan lebih banyak materi historis kepada penyerang di masa depan untuk dianalisis.

## Apa yang Berbeda dari Zcash?

Zcash mendukung transaksi transparan maupun transaksi terlindungi.

Penggunaan Zcash transparan lebih menyerupai penggunaan blockchain publik bergaya Bitcoin. Alamat, jumlah, dan hubungan transaksi dapat terlihat.

Zcash terlindungi berbeda. Transaksi terlindungi menggunakan zero-knowledge proofs sehingga jaringan dapat memverifikasi bahwa sebuah transaksi mengikuti aturan tanpa mengungkapkan pengirim, penerima, atau jumlahnya.

Ini memberikan keuntungan privasi yang penting bagi Zcash:

- Lebih sedikit data transaksi yang dipublikasikan untuk dilihat semua orang.
- Pengguna menghindari pembuatan grafik pembayaran publik saat mereka tetap terlindungi.
- Pengamat di masa depan memiliki lebih sedikit riwayat keuangan publik untuk dianalisis.
- Pengungkapan selektif dapat terjadi melalui viewing key alih-alih catatan yang bersifat publik secara default.

Namun, Zcash terlindungi tidak secara otomatis bersifat post-quantum. Pool terlindungi masih bergantung pada asumsi kriptografi. Otorisasi pengeluaran, komitmen note, nullifier, sistem proof, enkripsi, dan kunci dompet semua memerlukan peninjauan yang cermat.

Versi singkatnya:

> Penggunaan terlindungi mengurangi paparan publik, tetapi Zcash masih memerlukan peningkatan post-quantum yang disengaja.

## Peta Risiko Zcash

| Area | Penjelasan Pemula | Kekhawatiran Post-quantum |
| --- | --- | --- |
| Alamat transparan | Alamat publik dan grafik transaksi publik | Risiko serupa dengan blockchain transparan lainnya |
| Otorisasi pengeluaran | Proof bahwa seorang pengguna diizahinkan untuk membelanjakan dana | Skema tanda tangan mungkin perlu diganti atau dimigrasikan |
| Note terlindungi | Catatan nilai pribadi di dalam pool terlindungi | Beberapa komponen mungkin memerlukan asumsi baru atau alat pemulihan |
| zk-SNARKs | Proof bahwa transaksi terlindungi adalah valid | Asumsi sistem proof perlu ditinjau |
| Pemindaian dompet | Bagaimana dompet menemukan dan mendekripsi note yang diterima | Kesepakatan kunci dan enkripsi note perlu ditinjau |
| Migrasi | Memindahkan dana ke kriptografi yang lebih aman | Harus menghindari kehilangan dana maupun kebocoran privasi |

## Bagaimana Zcash Sedang Bersiap

### Zcash Memiliki Proses Peningkatan Jaringan

Zcash telah mengubah kriptografinya sebelumnya. Sapling membuat transaksi terlindungi lebih mudah digunakan. NU5 memperkenalkan Orchard, Alamat Terpadu (Unified Addresses), dan Halo 2.

Hal ini penting karena kesiapan pasca-kuantum bukanlah sekadar pembaruan perangkat lunak satu baris. Hal ini memerlukan peningkatan jaringan yang terkoordinasi, perubahan dompet, audit, dan waktu bagi pengguna untuk bermigrasi.

Peningkatan Zcash di masa lalu menunjukkan bahwa ekosistem ini memiliki pengalaman dalam beralih dari kriptografi lama menuju desain yang lebih baru.

### Halo Dan Orchard Pengurangan Asumsi Lama

Halo 2 digunakan oleh Orchard, pool terlindungi modern milik Zcash. Satu peningkatan penting adalah bahwa Halo menghapus kebutuhan akan trusted setup untuk sistem proof Orchard.

Itu tidak sama dengan keamanan post-quantum. Hal ini tetap relevan karena menunjukkan bahwa Zcash dapat menggantikan blok bangunan kriptografi utama ketika desain yang lebih baik tersedia.

### ZIP 2005 Berfokus Pada Pemulihan Kuantum

ZIP 2005 berjudul "Orchard Pemulihan Kuantum." Dokumen ini mengusulkan perubahan yang dimaksudkan untuk membantu pengguna Orchard memulihkan atau memigrasikan dana jika serangan kuantum terhadap asumsi lama menjadi praktis.

Kemampuan pemulihan tidak sama dengan keamanan pasca-kuantum penuh. Hal ini lebih sempit namun tetap bermanfaat:

- Keamanan pasca-kuantum penuh berupaya mencegah serangan kuantum agar tidak berhasil.
- Kemampuan pemulihan memberikan jalur yang lebih baik bagi pengguna jujur jika kriptografi lama menjadi tidak aman.

Bagi pemula, anggaplah ini sebagai rencana pintu keluar darurat. Ini tidak menggantikan seluruh bangunan, tetapi membantu orang-orang meninggalkan ruangan lama dengan aman jika kunci lama menjadi lemah.

Ironwood (NU6.3) menghadirkan catatan yang dapat dipulihkan dengan komputasi kuantum sebagai jembatan. Ini memberi pemegang sebagian besar ZEC terlindungi jalur pemulihan jika asumsi kurva eliptik menjadi tidak aman, sementara desain pascakuantum jangka panjang dikembangkan.

### Bonsai: Tanda Tangan Pasca-Kuantum Jangka NEAR untuk Pool Transparan

Pada awal Desember 2026, Zakura (proyek full node Zcash yang dikembangkan oleh Project Tachyon dan Valar Group) memperkenalkan **Bonsai**, skema tanda tangan pascakuantum yang diusulkan khusus untuk pool transparan milik Zcash.

Bonsai adalah varian aman 160-bit dari keluarga tanda tangan berbasis hash SPHINCS (pengidentifikasi teknis ZPQ-SHA2-160). Varian ini dirancang berdasarkan gagasan dalam standar SLH-DSA milik NIST (FIPS 205), tetapi dengan parameter yang disesuaikan untuk penggunaan blockchain. Properti utama mencakup:

- Ukuran public key: 40 byte
- Ukuran tanda tangan: 7.812 byte (kira-kira setengah ukuran beberapa set parameter standar yang sebanding)
- Kinerja penandatanganan yang praktis pada hardware wallet dan perangkat seluler
- Dua profil: profil reguler yang cocok untuk pengguna sehari-hari dan hardware wallet (mendukung sekitar jutaan tanda tangan per kunci) serta profil volume tinggi untuk exchange, pool penambangan, dan layanan serupa

Zakura menyatakan tujuan untuk merilis Bonsai ke Zcash dalam hitungan minggu. Pada hari pengumuman tersebut, dilaporkan bahwa ada konsensus luas di antara para engineer dan ahli kriptografi di seluruh ekosistem untuk menerapkan skema bergaya SPHINCS seperti Bonsai pada Desember 2026.

**Catatan status penting**: Bonsai saat ini merupakan proposal penelitian. Hingga awal Desember 2026, proposal ini belum memiliki proof keamanan formal, belum menjalani tinjauan eksternal independen, belum memiliki ZIP, dan belum memiliki ketinggian aktivasi. Bahkan setelah diterapkan, pemegang koin transparan perlu memindahkan dana sendiri ke alamat baru yang diamankan dengan Bonsai; peningkatan ini tidak secara otomatis melindungi koin transparan yang sudah ada.

Bonsai membahas risiko pool transparan (tanda tangan kurva eliptik) dalam jangka waktu yang relatif singkat. Ini tidak mencakup transaksi terlindungi.

### Epoch: Kriptografi Pascakuantum Jangka Panjang untuk Zcash Terlindungi

Pada Oktober 2026, Shielded Labs mengumumkan **Epoch**, proyek riset dan rekayasa khusus untuk mengembangkan kriptografi post-quantum siap produksi dengan tingkat jaminan tinggi untuk Zcash.

Epoch bertujuan membuat Zcash tetap aman menghadapi komputasi kuantum, AI yang semakin cakap, peretas canggih, dan pemerintah yang bersikap bermusuhan. Proyek ini menargetkan implementasi kriptografi siap produksi pada akhir 2027 yang memberikan keamanan setidaknya 128 bit untuk kerahasiaan dan soundness, mengandalkan asumsi yang minimal dan dipahami dengan baik, serta mencakup verifikasi formal. Proyek ini dimaksudkan untuk melengkapi upaya lain (termasuk Project Tachyon) dan membuat ketidakpastian jadwal hadirnya komputasi kuantum sebagian besar tidak relevan bagi dana dan privasi pengguna Zcash.

Tim kriptografi Epoch mencakup Ulrich Haböck (Chief Cryptographer), Luke Edwards, dan Suyash Bagad.

### Proyek Tachyon Menatap Peningkatan Protokol yang Lebih Besar

Proyek Tachyon adalah usulan Zcash yang berfokus pada skalabilitas, sinkronisasi, dan pertumbuhan state. Situs publiknya menyatakan bahwa proposal ini bertujuan untuk memperkecil transaksi, mengurangi pertumbuhan state validator, dan mendapatkan privasi post-quantum penuh sebagai efek sampingnya.

Karena Tachyon adalah sebuah proposal, hal ini masih bergantung pada pekerjaan rekayasa, peninjauan, dan persetujuan komunitas sebelum aktivasi. Hal ini paling tepat dipahami sebagai bagian dari arah riset aktif dan peningkatan Zcash, bukan sebagai fitur yang sudah dapat digunakan pengguna saat ini.

### Penelitian Dan Standar Sedang Bergerak

Dunia kriptografi yang lebih luas juga sedang bergerak. Standar post-quantum dari NIST memberikan blok bangunan yang lebih kuat bagi para implementer untuk tanda tangan dan pembentukan kunci. Peneliti zero-knowledge terus mempelajari sistem proof yang dapat bertahan di bawah asumsi kuantum.

Zcash dapat mengambil manfaat dari pekerjaan tersebut, tetapi ia masih harus menyesuaikannya ke dalam blockchain yang menjaga privasi.

## Kemungkinan Pendekatan Peningkatan di Masa Depan

### Otorisasi Pengeluaran Pasca-Quantum

Zcash pada akhirnya mungkin memerlukan otorisasi pengeluaran yang tidak bergantung pada skema tanda tangan yang rentan terhadap kuantum.

Ini dapat menggunakan tanda tangan post-quantum, tanda tangan hibrida, atau desain lainnya. Desain hibrida menggunakan pemeriksaan klasik dan post-quantum selama masa transisi, sehingga sistem tidak bergantung pada hanya satu asumsi.

Tantangannya adalah ukuran dan biaya. Signature pasca-kuantum dapat lebih besar daripada signature saat ini, yang memengaruhi ukuran transaksi, bandwidth, biaya, dompet seluler, dan dompet hardware.

Bonsai adalah contoh konkret dalam waktu dekat dari penerapan pendekatan ini pada pool transparan: skema tanda tangan berbasis hash yang dirancang agar praktis digunakan untuk penandatanganan di hardware wallet dan agar ukuran tanda tangannya wajar di blockchain.

### Format Alamat dan Kunci Baru

Kriptografi baru sering kali membutuhkan kunci dan alamat baru. Pengguna akan memerlukan jalur migrasi yang jelas dari format lama ke format yang lebih aman.

Migrasi ini seharusnya sederhana di dalam dompet. Sebagian besar pengguna tidak perlu memahami setiap detail kriptografi untuk tetap aman.

### Migrasi yang Menjaga Privasi

Migrasi sangat sensitif bagi Zcash. Jika banyak pengguna memindahkan dana dari pool lama ke pool baru dalam pola yang nyata, migrasi itu sendiri dapat membocorkan informasi.

Rencana migrasi yang baik perlu melindungi:

- Dana pengguna
- Privasi pengguna
- Kompatibilitas dompet
- Dukungan exchange
- Dukungan hardware wallet
- Keamanan konsensus jaringan

### Tinjauan Sistem Proof Pasca-Quantum

Mengganti tanda tangan saja tidak cukup. Desain terlindungi dari Zcash juga bergantung pada zero-knowledge proofs dan commitment.

Pekerjaan di masa mendatang mungkin perlu meninjau atau mengganti:

- Asumsi zk-SNARK
- Komitmen polinomial
- Hash tantangan Fiat-Shamir
- Komitmen note
- Konstruksi nullifier
- Asumsi Merkle tree
- Enkripsi note dan perilaku viewing-key

Beberapa komponen mungkin dapat digunakan dengan parameter yang disesuaikan. Komponen lain mungkin memerlukan desain baru. Proyek seperti Epoch berfokus pada tantangan jangka panjang terkait privasi transaksi terlindungi.

## Contoh Pemula

### Contoh 1: Kunci Lama

Bayangkan sebuah brankas dengan kunci yang sangat kuat saat ini. Sebuah alat baru yang ditemukan di masa depan mungkin dapat membuka kunci lama tersebut dengan cepat.

Kriptografi pasca-kuantum ibarat mengganti kunci dengan desain yang tidak diperkirakan dapat dibobol oleh alat baru tersebut.

Untuk sebuah blockchain, mengganti kunci sangatlah sulit karena setiap dompet, node, exchange, dan perangkat keras harus memahami desain baru tersebut.

### Contoh 2: Kotak Resi Publik

Data blockchain yang transparan ibarat memasukkan setiap struk ke dalam kotak publik selamanya. Meskipun saat ini tidak ada yang dapat membaca setiap pola, alat di masa depan mungkin dapat mempelajari lebih banyak hal nantinya.

Zcash terlindungi berusaha menghindari publikasi tanda terima tersebut sejak awal. Hal ini membantu privasi jangka panjang, namun kunci yang melindungi sistem terlindungi tetap harus ditinjau untuk masa depan kuantum.

### Contoh 3: Rencana Keluar

Kemampuan pemulihan (recoverability) ibarat merencanakan rute evakuasi sebelum terjadi kebakaran. Anda berharap tidak perlu menggunakannya, namun jauh lebih aman untuk merancangnya sejak dini daripada saat keadaan darurat.

ZIP 2005 sesuai dengan ide ini untuk catatan Orchard.

## Apa yang Dapat Dilakukan Pengguna Saat Ini

Pengguna tidak perlu panik. Komputer kuantum publik berskala besar yang mampu mematahkan kriptografi blockchain yang diterapkan saat ini belum tersedia.

Kebiasaan baik tetap membantu:

- Utamakan penggunaan Zcash terlindungi jika memungkinkan.
- Hindari menggunakan kembali alamat.
- Pastikan dompet selalu diperbarui.
- Ikuti pengumuman peningkatan jaringan Zcash.
- Pantau ZIP dan panduan dompet mengenai kemampuan pemulihan atau migrasi.
- Jangan berasumsi bahwa aktivitas transparan bersifat privat.
- Jangan memindahkan dana berdasarkan rumor; tunggu panduan jelas dari developer Zcash dan tim dompet yang terpercaya.

## Tantangan

Peningkatan pasca-quantum sulit bagi setiap blockchain.

Tantangan umum meliputi:

- Kunci dan tanda tangan yang lebih besar
- Transaksi yang lebih besar
- Biaya verifikasi yang lebih tinggi
- Penggunaan bandwidth yang lebih banyak
- Audit keamanan baru
- Dukungan hardware wallet
- Performa dompet seluler
- Integrasi exchange dan kustodial
- Kebocoran privasi selama migrasi
- Kesepakatan komunitas mengenai perubahan konsensus

Untuk Zcash, bagian tersulit bukan hanya menjaga agar koin dapat dibelanjakan. Bagian sulitnya adalah menjaga agar koin dapat dibelanjakan sambil tetap mempertahankan privasi yang membuat Zcash berbeda.

## Ringkasan

Komputer kuantum pada akhirnya dapat mengancam beberapa kriptografi yang digunakan oleh blockchain. Kriptografi pasca-kuantum adalah jawaban jangka panjang, namun hal tersebut harus diterapkan dengan hati-hati.

Zcash belum sepenuhnya post-quantum saat ini. Namun, Zcash memiliki keunggulan yang bermanfaat: transaksi terlindungi mengurangi paparan publik, jaringan ini memiliki sejarah peningkatan kriptografi, dan riset serta proposal saat ini—termasuk pemulihan ZIP 2005 / Ironwood, proposal tanda tangan transparan Bonsai, Project Tachyon, dan proyek Epoch—sudah ditujukan untuk menghadapi risiko kuantum di masa depan.

Bagi pemula, ide utamanya sederhana: privasi saat ini mengurangi paparan data di masa depan, dan peningkatan yang cermat dapat membantu Zcash bergerak menuju keamanan era kuantum yang lebih kuat tanpa mengorbankan kegunaan.

## Halaman Terkait

- [Apakah Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) - Apa yang Ironwood berubah, apa yang masih terekspos, dan tabel status berdasarkan tanggal
- [Pool Terlindungi](/using-zcash/shielded-pools) - Bagaimana Zcash transaksi terlindungi melindungi detail transaksi
- [Halo](/zcash-tech/halo) - Sistem proof Zcash tanpa trusted setup
- [ZKP & zk-SNARKs](/zcash-tech/zk-snarks) - Bagaimana zero-knowledge proofs bekerja dalam Zcash
- [Viewing Keys](/zcash-tech/viewing-keys) - Bagaimana pengungkapan selektif bekerja untuk Zcash terlindungi
- [Zcash Aset Terlindungi](/zcash-tech/zcash-shielded-assets) - Aset terlindungi di masa depan dan dukungan aset privat

## Referensi

- [NIST: Standar enkripsi pascakuantum pertama yang difinalisasi](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [Proyek Kriptografi Pascakuantum NIST](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard Kemampuan Pemulihan Kuantum](https://zips.z.cash/zip-2005)
- [Proyek Tachyon](https://tachyon.z.cash/)
- [Bonsai (Zakura proposal)](https://bonsai.zakura.com/)
- [Epoch: Kriptografi Tahan Masa Depan untuk Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Zcash Spesifikasi Protokol](https://zips.z.cash/protocol/protocol.pdf)
- [Halo Buku 2](https://zcash.github.io/halo2/)
