# ZecHub panduan bagi builder hackathon

Panduan singkat untuk membangun sesuatu yang akan digunakan orang. Panduan ini ditujukan bagi builder pemula yang mengikuti hackathon ZecHub atau Zcash, developer dari ekosistem lain yang baru mengenal Zcash, dan siapa pun yang ingin mengubah proyek hackathon menjadi sesuatu yang bertahan lama.

## Sebelum mulai membangun

### Mulai dari alasannya

Sebelum membuka editor, pahami masalah yang ingin Anda atasi dan alasan orang akan peduli. Cara mengujinya sederhana: jika hal yang Anda bangun tidak ada, apakah ada orang yang akan merasa kehilangan? Bangun sesuatu yang akan Anda gunakan sendiri. Privasi adalah alasan Zcash ada, jadi pahami mengapa privasi penting bagi orang yang menjadi sasaran proyek Anda, lalu jadikan hal itu landasan seluruh proyek.

### Pelajari stack terlebih dahulu

Hal yang paling sering mengejutkan builder dari chain lain adalah kurva pembelajaran infrastruktur Zcash, bukan proses pengodeannya. Luangkan waktu untuk memahami bagaimana bagian-bagiannya saling terhubung sebelum merancang aplikasi Anda. Mulailah dengan stack inti, yang sering disebut Z pangkat tiga: zebrad, server ringan, dan dompet. Setelah itu, kenali alat developer:

1. Baca halaman developer di wiki, di [zechub.wiki/developers](https://zechub.wiki/developers); halaman ini merupakan tempat pertama yang direkomendasikan
2. Jelajahi zingolib dan zingo-cli, yang panggilannya mencakup sebagian besar kebutuhan proyek di berbagai track
3. Lihat librustzcash dan dompet referensi ZODL untuk blok pembangun tingkat rendah
4. Untuk proyek FROST, gunakan Zcash Foundation's frostd dan frost-core dari crates.io, serta manfaatkan AI untuk membantu menyusun definisi. Namun, menggunakan FROST dengan aman tetap membutuhkan upaya dan waktu yang sungguh-sungguh

### Pahami arti mainnet

Beberapa track mengharuskan aplikasi Anda berinteraksi dengan mainnet Zcash. Dalam praktiknya, ini berarti proyek Anda, atau seseorang yang menggunakannya, termasuk agen AI, mengirim atau menerima dana sungguhan di mainnet, atau membangun dan meningkatkan alat yang memungkinkan hal tersebut. Jika aplikasi Anda membuat transaksi, Anda harus mendemonstrasikannya di mainnet dalam pengajuan Anda.

Bangun di testnet selama proses pengembangan. Aktivitas di mainnet membutuhkan biaya ZEC sungguhan dan biayanya hanya akan semakin tinggi seiring waktu, jadi testnet adalah tempat yang direkomendasikan untuk melakukan iterasi. Beralihlah ke mainnet untuk proof akhir. Ingat satu hal saat merancang alur Anda: ketika dana masuk ke alamat terlindungi, dompet Anda harus memindai dan menemukannya sebelum dana tersebut dapat dibelanjakan, dan pemindaian itu membutuhkan sedikit waktu. Rancang aplikasi Anda agar mengakomodasi jeda singkat tersebut, alih-alih menganggap dana yang masuk bisa langsung digunakan.

## Selama proses pembangunan

### Buat sesederhana mungkin

Ide sederhana yang dieksekusi dengan baik telah berkali-kali mengungguli ide yang kompleks. Para juri pernah menyaksikan konsep dasar mengalahkan proyek yang lebih ambisius secara teknis dalam acara yang sama, karena konsep tersebut menyelesaikan masalah nyata dan mudah dipahami. Ambil pekerjaan lebih sedikit daripada yang Anda rasa mampu selesaikan. Mengabaikan detail, menetapkan cakupan terlalu besar, dan melewatkan riset adalah kesalahan yang membuat builder kehilangan hadiah. Buat proyek Anda mudah dipahami dan dijalankan, mulai dari konsep inti hingga perintah pertama.

### Pilih track yang tidak terlalu ramai

Jika Anda ingin bersaing di kategori yang tidak terlalu ramai, track yang lebih sulit sering kali memiliki lebih sedikit peserta karena lebih sedikit orang yang mencobanya. Track Akuntansi adalah pilihan yang baik bagi pemula yang ingin menghindari pekerjaan transaksi on-chain. FROST sangat andal dan belum banyak dimanfaatkan, serta menjadi fondasi yang kuat untuk sebuah proyek. Komunitas tidak menentukan apa yang harus dibangun, jadi membangun di atas alat andal yang sudah tersedia di ekosistem, alih-alih memulai dari nol, adalah langkah cerdas.

### Raih perhatian dalam 30 detik pertama

Peninjau membentuk kesan dengan cepat, jadi presentasi, topik, dan visual sangat berpengaruh, begitu pula kebaruan solusi Anda. Dokumentasi dan demo yang jelas bukanlah hal yang bisa dipikirkan belakangan. Menyampaikan ide Anda terkadang lebih penting daripada ide itu sendiri, karena jika tidak ada yang memahami apa yang Anda bangun, proyek itu tidak dapat berhasil. Penilaian biasanya mempertimbangkan kedalaman teknis, pengalaman pengguna, orisinalitas, dan kegunaan praktis secara seimbang. Dokumentasi yang kuat meningkatkan semuanya.

## Setelah hackathon

Menang bukanlah akhir perjalanan. Kemenangan membangun portofolio dan reputasi Anda, membuka peluang di komunitas, dan dapat membantu memperoleh pendanaan melalui proposal.

1. Kembangkan proyek yang kuat menjadi proposal untuk DAO ZecHub atau Zcash Community Grants, lengkap dengan peta jalan, tonggak pencapaian, dan alasan anggaran
2. Tetap aktif di komunitas melalui forum, Discord, dan X
3. Ikuti rapat R&D Arborist, bagikan ide, dan mintalah masukan
4. Teruslah membangun meskipun Anda tidak menang, dan nantikan hackathon berikutnya

## Halaman terkait

- [Sumber Daya Developer](/developers) - tempat pertama yang dituju builder Zcash
- [Zebra full node](/zcash-tech/zebra-full-node) - node yang menjadi dasar stack
- [FROST](/zcash-tech/frost) - tanda tangan ambang untuk proyek tingkat lanjut


<small>Panduan ini disusun berdasarkan wawasan dari kontributor inti ZecHub squirrel, Dismad, dan Tron.</small>

<small>Panduan ini disusun berdasarkan wawasan dari kontributor inti ZecHub squirrel, Dismad, dan Tron.</small>
