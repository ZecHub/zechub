<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Pemungutan Suara Pemegang Koin Terlindungi

> Pada Agustus 2026, Zcash mengadakan pemungutan suara pemegang koin. Surat suara tetap terenkripsi dan hanya hasil akhir yang diumumkan, menggunakan protokol pemungutan suara terlindungi yang dibuat oleh Valar Group.

Yang akan Anda pelajari: bagaimana suara dapat diberi bobot berdasarkan jumlah ZEC yang Anda miliki, tetap privat, dan tetap dihitung dengan benar, tanpa ada yang mengetahui pilihan suara Anda atau jumlah yang Anda miliki.

Pemungutan suara pemegang koin terlindungi memungkinkan pemegang Zcash memberikan suara untuk pertanyaan ekosistem menggunakan ZEC terlindungi mereka. Tidak ada yang mengetahui pilihan suara setiap orang atau jumlah ZEC yang mereka miliki, tetapi siapa pun dapat mengaudit kebenaran hasil penghitungan. Pemungutan suara ini berjalan di blockchain khusus untuk pemungutan suara yang dibuat oleh Valar Group, terpisah dari mainnet Zcash, sehingga dana Anda yang sebenarnya tidak pernah berpindah. Untuk mengetahui bagaimana Zcash mengambil keputusan secara lebih luas, lihat ikhtisar [Zcash Pendanaan dan Tata Kelola](/zcash-community/zcash-governance). Halaman ini hanya membahas protokol pemungutan suara kriptografis.

Baru mengenal Zcash? Mulailah dengan [Apa itu ZEC dan Zcash](/start-here/what-is-zec-and-zcash), [Pool Terlindungi](/using-zcash/shielded-pools), dan [zk-SNARKs](/zcash-tech/zk-snarks), lalu kembali ke sini.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## TL;DR

<FaqGlance items='[{"label":"Apa itu","text":"Pemungutan suara privat dengan bobot berdasarkan kepemilikan, bagi pemegang ZEC terlindungi"},{"label":"Bobot","text":"Satu Ironwood ZEC pada blok snapshot setara dengan satu suara"},{"label":"Dibuat oleh","text":"Valar Group, di blockchain pemungutan suara terpisah"},{"label":"Pemungutan suara NU7","text":"Pemungutan suara tentang cakupan NU7, hasil diumumkan pada September 2026"}]' />

## Hasil pemungutan suara NU7

Pemungutan suara NU7 ditutup pada 14 September 2026. Menurut [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), sekitar 2,4 juta ZEC berpartisipasi, kira-kira dua pertiga dari 3,6 juta ZEC yang memenuhi syarat pada snapshot. Jumlah ini jauh melampaui kuorum 1.000.000 ZEC.

| Pertanyaan | Hasil |
|---|---|
| Waktu blok | 99,9% mendukung pemangkasan waktu blok dari 75 menjadi 25 detik |
| Halving | 98,9% memilih untuk mempertahankan halving bergaya Bitcoin, bukan kurva penerbitan yang lebih bertahap |
| Penerbitan ulang biaya (Mekanisme Keberlanjutan Jaringan) | 96,6% memilih untuk menunda penerbitan ulang biaya yang terkumpul hingga Februari 2031 |
| Waktu NU7 | Sekitar 99,3% memilih agar NU7 dirilis sesegera mungkin, dengan meniadakan fitur apa pun yang belum siap pada tenggat 30 September |
| Sprout | Pemilih mendukung penonaktifan transaksi Sprout (persentase tidak dilaporkan) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) melaporkan hasil yang sama dan mencatat bahwa panel penasihat lebih memilih agar penerbitan ulang biaya dimulai lebih awal. NU7 diaktifkan pada 6 November 2026 dengan target blok 25 detik dan pembagian biaya transaksi yang dialirkan ke cadangan mulai sekitar Februari 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Lihat [NU7](/start-here/network-upgrades) untuk informasi tentang peningkatan itu sendiri.

## Mengapa pemungutan suara privat itu sulit

Pemungutan suara pemegang koin yang baik perlu memenuhi empat hal sekaligus, tetapi cara-cara yang tampak jelas untuk mewujudkannya saling bertentangan.

1. Bobot didasarkan pada kepemilikan, sehingga kepemilikan ZEC yang lebih besar memberikan bobot lebih besar.
2. Privasi pilihan, sehingga tidak ada yang mengetahui pilihan suara Anda.
3. Privasi saldo, sehingga tidak ada yang mengetahui jumlah ZEC yang Anda miliki.
4. Penghitungan yang benar dan dapat diaudit siapa pun.

Untuk memberi bobot berdasarkan kepemilikan, Anda tampaknya perlu mengetahui saldo semua orang. Untuk menghitung surat suara, Anda tampaknya perlu membukanya. Melakukan salah satunya dengan cara naif akan membocorkan informasi privat yang justru ingin dilindungi oleh [pool terlindungi](/using-zcash/shielded-pools), dan pemungutan suara koin sebelumnya membocorkan informasi saldo karena alasan ini. Pemungutan suara terlindungi mengatasi pertentangan ini dengan alat yang sama yang mendukung pembayaran terlindungi: [zero-knowledge proofs](/zcash-tech/zk-snarks), nullifier, dan enkripsi.

## Intuisinya: kotak suara yang menghitung sendiri

> Turnstile memungkinkan Anda menghitung apa yang melewati brankas bank tanpa melihat ke dalamnya. Kotak suara terlindungi melangkah lebih jauh: kotak ini menjumlahkan suara yang tersegel tanpa pernah membukanya.

Bayangkan sebuah kotak suara dengan tiga kemampuan yang tidak biasa. Kotak ini dapat menambahkan amplop tersegel ke total sementara tanpa membukanya. Sekelompok petugas, tanpa satu pun dari mereka memegang kuncinya seorang diri, kemudian hanya mengungkap total akhir. Sebelum memasukkan amplop, Anda membuktikan secara diam-diam bahwa Anda memiliki ZEC pada waktu tertentu di masa lalu dan belum memberikan suara, tanpa menunjukkan koin mana yang Anda miliki. Bagian berikut menjelaskan cara kotak tersebut dibuat.

## Kelayakan dan snapshot

Satu putaran pemungutan suara menetapkan ketinggian snapshot, yaitu satu blok mainnet Zcash, dan bobot Anda adalah saldo terlindungi yang dapat dibelanjakan di pool [Ironwood](/zcash-tech/ironwood) pada blok tersebut. Aturannya sederhana: satu Ironwood ZEC pada snapshot setara dengan satu suara. Untuk pemungutan suara tentang cakupan NU7, snapshot-nya adalah blok mainnet 3.459.350, sekitar 24 Agustus 2026 pukul 19.00 UTC, dengan periode pemungutan suara dibuka hingga 14 September 2026 pukul 19.00 UTC. Hanya dana terlindungi yang dapat dibelanjakan yang dihitung, jadi ZEC transparan tidak ikut serta.

1. Dana Anda tidak pernah berpindah dan tidak pernah dikunci. Kelayakan ditetapkan pada snapshot, jadi Anda dapat membelanjakan atau memindahkan ZEC segera setelahnya tanpa memengaruhi suara Anda.
2. Tidak ada langkah pendaftaran. Ketinggian snapshot saja sudah cukup, sehingga prosesnya tetap sederhana dan tidak mengungkap siapa yang berniat memberikan suara.

## Membuktikan saldo tanpa mengungkapkannya

Saat Anda memberikan suara, dompet Anda menghasilkan zero-knowledge proof bahwa pada snapshot Anda mengendalikan sejumlah ZEC terlindungi yang belum dibelanjakan. Proof ini membuktikan saldo yang valid dan jumlahnya kepada sistem penghitungan privat, tetapi tidak mengungkap note apa pun dan tidak menghasilkan transaksi di mainnet Zcash.

Proof tersebut mencetak kredit pemungutan suara di blockchain pemungutan suara yang nilainya setara dengan saldo Anda pada snapshot. Kredit ini dimiliki oleh kunci pemungutan suara baru yang dibuat dompet Anda khusus untuk putaran ini. Karena kuncinya baru dan tidak terhubung dengan alamat Zcash Anda, tidak ada apa pun di blockchain pemungutan suara yang dapat dilacak kembali ke note Anda yang sebenarnya. Identitas Anda di blockchain dan surat suara Anda tidak dapat ditautkan, berkat rancangan sistem ini.

## Mencegah pemungutan suara ganda secara privat

Untuk mencegah siapa pun memberikan suara dua kali menggunakan koin yang sama, sistem harus memastikan bahwa note di balik saldo Anda belum dibelanjakan pada snapshot. Di mainnet, hal ini dilakukan dengan mengungkap nullifier sebuah note, yaitu penanda unik bahwa note telah dibelanjakan, yang kemudian diperiksa oleh full node untuk mendeteksi penggunaan ulang. Namun, mengungkap nullifier Anda di sini akan langsung menghubungkan surat suara Anda dengan note Anda.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Jadi, protokol ini membuktikan hal sebaliknya secara privat. Protokol membuat daftar setiap nullifier yang telah digunakan hingga snapshot, lalu dompet Anda membuktikan dengan zero-knowledge bahwa nullifier note Anda tidak ada di dalam daftar tersebut. Dengan demikian, protokol menunjukkan bahwa note itu belum dibelanjakan tanpa mengungkap note yang mana.

Namun, masih ada satu masalah. Jika Anda mengambil bagian daftar yang diperlukan dari server, nullifier Anda akan terungkap kepada server, sementara seluruh daftarnya berukuran besar. [Private Information Retrieval](/zcash-tech/private-information-retrieval) (PIR) mengatasi keduanya: dompet Anda mengambil data yang dibutuhkan sambil menyembunyikan secara kriptografis data mana yang diminta. Hasilnya diperiksa terhadap ringkasan daftar nullifier yang dipublikasikan, sehingga server yang tidak jujur tidak dapat memalsukan hasil.

## Memberikan suara dengan surat suara terenkripsi

Untuk setiap pertanyaan, dompet Anda melakukan tiga hal.

1. Dompet mengenkripsi bobot suara Anda untuk komite penghitungan menggunakan enkripsi homomorfik, yaitu jenis enkripsi yang ciphertext-nya dapat dijumlahkan tanpa didekripsi. Dengan cara inilah kotak suara dapat menghitung suara yang tidak bisa dibacanya.
2. Dompet membagi suara Anda menjadi 16 share terpisah, sehingga komite yang berkolusi sekalipun akan kesulitan menyusun kembali jumlah suara yang diberikan seseorang.
3. Dompet mengirimkan share tersebut pada waktu acak melalui beberapa server, sehingga pengamat tidak dapat mengetahui bahwa share-share itu berasal dari pemilih yang sama berdasarkan waktu kedatangannya.

Setiap share dilengkapi zero-knowledge proof tersendiri yang membuktikan bahwa share tersebut merupakan bagian yang sah dari surat suara yang valid, sehingga tidak ada yang dapat menambahkan suara tanpa dukungan. Share yang telah diverifikasi dijumlahkan secara homomorfik ke total sementara terenkripsi untuk jawaban yang Anda pilih.

## Menghitung tanpa membuka satu pun surat suara

Penghitungan dilakukan oleh otoritas pemilihan terdistribusi: setidaknya 10 validator blockchain pemungutan suara, tanpa satu pun yang dapat mendekripsi apa pun seorang diri. Pada awal putaran, mereka bersama-sama menjalankan upacara pembuatan kunci yang menghasilkan kunci enkripsi dengan kunci dekripsi pasangannya dibagi ke seluruh validator dan tidak pernah dihimpun di satu tempat.

> Tidak ada satu pun petugas yang memegang kunci itu seorang diri. Kotak hanya terbuka ketika dua pertiga dari mereka menggunakan kunci masing-masing secara bersama-sama, dan bahkan saat itu yang diungkap hanya hasil penghitungan.

Saat putaran berakhir, total terenkripsi sudah tersedia dari penjumlahan homomorfik di atas. Setiap validator menerbitkan dekripsi parsial beserta proof bahwa dekripsi tersebut dilakukan dengan benar. Setelah setidaknya dua pertiga validator berkontribusi, bagian-bagian mereka digabungkan menjadi hasil penghitungan dalam teks biasa untuk setiap pertanyaan, dan tidak ada hal lain yang didekripsi. Full node mana pun kemudian dapat memeriksa proof gabungan untuk memastikan kebenarannya, sehingga publik dapat memverifikasi penghitungan tanpa memercayai validator.

## Siapa yang menjalankannya, dan apa yang tidak dapat mereka lakukan

Rancangan ini memisahkan dua peran agar tidak ada kelompok yang memiliki terlalu banyak wewenang.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Multisig koordinator adalah kelompok 2-dari-5 yang terdiri dari perwakilan Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), dan Valar Group. Kelompok ini memutuskan pertanyaan mana yang dimasukkan ke blockchain dan mengesahkan kunci enkripsi setiap putaran, tetapi tidak dapat melihat, mengubah, atau menghalangi suara individu. Siapa pun yang tidak menyukai pertanyaan-pertanyaan tersebut dapat menjalankan blockchain pemungutan suara sendiri karena perangkat lunaknya terbuka dan tanpa izin.

Validator adalah 10 node atau lebih yang memegang kunci dekripsi terbagi dan melakukan dekripsi ambang. Mereka tidak dapat mendekripsi surat suara individu atau memalsukan hasil penghitungan, karena setiap dekripsi disertai proof kebenaran yang dapat diperiksa publik.

## Tujuan kuorum

Penyelenggara menetapkan ambang partisipasi: hasil pemungutan suara dianggap mewakili pemegang koin hanya jika setidaknya 1.000.000 ZEC berpartisipasi dalam setidaknya satu pertanyaan, termasuk mereka yang abstain. Kuorum tidak menentukan hasil pertanyaan mana pun dan tidak diterapkan untuk setiap pertanyaan secara terpisah. Kuorum merupakan satu pemeriksaan untuk keseluruhan pemungutan suara, sehingga suatu hasil hanya dianggap serius jika jumlah ZEC yang berpartisipasi cukup besar. Jika jumlahnya di bawah ambang tersebut, hasilnya tidak dianggap sebagai sinyal yang bermakna.

## Hal-hal yang tidak dilindungi oleh protokol ini

Memahami batasannya adalah bagian dari memahami rancangan ini.

1. Ini adalah sinyal, bukan keputusan yang mengikat. Pemungutan suara pemegang koin mengukur sentimen berdasarkan bobot kepemilikan dan menjadi masukan bagi proses Zcash[tata kelola](/zcash-community/zcash-governance) yang normal, bukan menggantikannya.
2. Pemungutan suara ini berbobot koin, sehingga pengaruh bergantung pada kepemilikan. Hambatan yang lebih rendah dapat meningkatkan partisipasi, tetapi tidak mengubah konsentrasi ZEC.
3. Agenda ditetapkan oleh multisig koordinator, yang memilih pertanyaan yang akan ditampilkan. Multisig tidak dapat menyentuh suara, dan siapa pun dapat menjalankan blockchain tandingan, tetapi penetapan agenda tetap menjadi sumber pengaruh.
4. Penghitungan memerlukan validator yang aktif. Untuk menghasilkan penghitungan, setidaknya dua pertiga validator harus bekerja sama, sehingga gangguan besar atau penolakan terkoordinasi dapat menunda hasil.
5. Privasi saldo dalam kondisi kolusi penuh merupakan pertahanan berlapis, bukan jaminan matematis. Jika seluruh komite diam-diam merekonstruksi kunci, pembagian share dan pengiriman terjadwal yang melindungi saldo Anda. Para perancang mengakui bahwa perlindungan ini lebih lemah dalam kondisi kolusi. Analisis lalu lintas yang canggih tetap menjadi risiko residual.
6. Komponennya lebih banyak daripada rancangan lama. Server PIR, server pengiriman, kunci pemungutan suara baru, dan proof bertahap merupakan titik-titik yang dapat mengalami bug atau kesalahan konfigurasi. Sistem ini bersifat open source dan beberapa bagiannya telah diaudit secara independen. Hal tersebut membantu mengelola risiko, bukan menghilangkannya.

Hal yang benar-benar dilindungi oleh sistem ini dengan kuat dan dapat diverifikasi adalah dua hal terpenting: surat suara Anda tidak dapat dikaitkan dengan identitas Anda, dan hanya total akhir yang diungkap.

## Glosarium

| Istilah | Makna dalam bahasa sederhana |
|---|---|
| Blockchain pemungutan suara | Blockchain terpisah yang dibuat oleh Valar Group untuk menjalankan pemungutan suara; note Zcash Anda tidak pernah berpindah ke sana |
| Ketinggian snapshot | Blok mainnet yang saldonya menentukan bobot suara (blok 3.459.350 untuk pemungutan suara NU7) |
| Nullifier | Penanda unik bahwa sebuah note telah dibelanjakan; mengungkapkannya akan menghubungkan surat suara dengan sebuah note, sehingga pemungutan suara membuktikan bahwa note tidak termasuk dalam daftar yang sudah dibelanjakan |
| Private Information Retrieval (PIR) | Mengambil data dari server sambil menyembunyikan data mana yang Anda minta |
| Enkripsi homomorfik | Enkripsi yang ciphertext-nya dapat dijumlahkan tanpa didekripsi |
| Multisig koordinator | Kelompok 2-dari-5 yang mengesahkan pertanyaan dan kunci putaran, tetapi tidak dapat melihat atau mengubah suara |
| Otoritas pemilihan | Sepuluh validator atau lebih yang bersama-sama memegang kunci dekripsi terbagi dan hanya mengungkap hasil penghitungan akhir |
| Dekripsi ambang | Memulihkan hasil hanya jika cukup banyak pemegang bagian kunci bekerja sama; dalam hal ini, dua pertiga |
| Kuorum | Partisipasi minimum 1.000.000 ZEC agar pemungutan suara dianggap mewakili pemegang koin |

## Pertanyaan umum

<FaqItem q="Apakah koin saya berpindah atau dikunci saat saya memberikan suara?">

Tidak. Kelayakan diukur pada blok snapshot, sehingga ZEC Anda tetap berada di tempatnya dan dapat dibelanjakan. Pemungutan suara menghasilkan proof di blockchain terpisah, bukan transaksi Zcash.

</FaqItem>

<FaqItem q="Dapatkah siapa pun mengetahui pilihan suara saya atau jumlah yang saya miliki?">

Tidak. Surat suara dienkripsi dan hanya total agregat yang didekripsi. Suara Anda tidak dapat dikaitkan dengan identitas Anda, dan saldo Anda dibagi menjadi 16 share terjadwal untuk melindunginya, bahkan terhadap komite yang berkolusi.

</FaqItem>

<FaqItem q="Apa yang mencegah seseorang memberikan suara dua kali atau menggunakan koin yang tidak dimilikinya?">

Setiap surat suara dilengkapi zero-knowledge proofs yang membuktikan bahwa suara tersebut didukung saldo snapshot yang nyata dan belum dibelanjakan. Proof bahwa note tidak termasuk dalam daftar note yang sudah dibelanjakan, yang berbasis PIR, menunjukkan bahwa note yang mendasarinya belum dibelanjakan tanpa mengungkap note yang mana.

</FaqItem>

<FaqItem q="Siapa yang menghitung suara?">

Sekelompok validator terdistribusi yang terdiri dari setidaknya 10 validator; tidak satu pun dari mereka dapat mendekripsi apa pun seorang diri. Dua pertiga validator harus bekerja sama untuk mengungkap total, dan setiap dekripsi disertai proof kebenaran yang dapat diperiksa publik.

</FaqItem>

<FaqItem q="Apakah hasilnya mengikat?">

Hasilnya adalah sinyal sentimen pemegang koin yang berbobot berdasarkan kepemilikan. Hasil tersebut menjadi masukan bagi tata kelola Zcash yang normal, bukan secara otomatis memberlakukan perubahan.

</FaqItem>

<FaqItem q="Dapatkah saya menjalankan atau mengaudit sistem ini sendiri?">

Ya. Perangkat lunak blockchain pemungutan suara, circuit, sistem PIR, dan auditor penghitungan semuanya diterbitkan oleh Valar Group agar dapat diperiksa dan dijalankan oleh siapa pun.

</FaqItem>

## Uji pemahaman Anda

**Jika setiap surat suara dienkripsi dan setiap pemilih anonim, bagaimana siapa pun dapat memastikan bahwa hasil yang diumumkan benar dan tidak ada yang memberikan suara dua kali?**

Tiga proof memastikan semuanya berjalan dengan benar. Setiap surat suara dilengkapi zero-knowledge proof yang membuktikan bahwa suara tersebut didukung saldo snapshot yang nyata, sehingga tidak ada suara tanpa dukungan yang dihitung. Proof bahwa note tidak termasuk dalam daftar note yang sudah dibelanjakan, yang berbasis PIR, menunjukkan bahwa note di balik suara tersebut belum dibelanjakan. Dengan demikian, pemungutan suara ganda dapat dicegah tanpa mengungkap note tersebut. Ketika validator mendekripsi total, masing-masing menerbitkan proof kebenaran sehingga full node mana pun dapat memastikan bahwa angka akhir didekripsi dengan jujur dari surat suara terenkripsi.

## Sumber daya

- [NU7 Pengumuman Pemungutan Suara Pemegang Koin (Valar Group dan Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - postingan forum yang menjelaskan cakupan pemungutan suara, ketinggian snapshot, dan jadwal
- [Blockchain Pemungutan Suara Pemegang Koin: rancangan teknis](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - dokumentasi protokol yang menjadi dasar halaman ini
- [Valar Group dokumentasi pemungutan suara terlindungi](https://valargroup.gitbook.io/shielded-vote-docs) - referensi terpelihara untuk blockchain pemungutan suara
- [Valar Group kode dan audit pemungutan suara (GitHub)](https://github.com/valargroup/vote-sdk) - implementasi open source beserta auditnya

## Halaman terkait

- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - teknik proof bahwa note tidak termasuk dalam daftar yang digunakan untuk mencegah pemungutan suara ganda secara privat
- [Ironwood](/zcash-tech/ironwood) - pool terlindungi yang saldonya menentukan bobot suara
- [zk-SNARKs](/zcash-tech/zk-snarks) - sistem proof yang mendasari proof saldo dan kelayakan
- [Pool Terlindungi](/using-zcash/shielded-pools) - pengertian saldo terlindungi dan alasan saldo tersebut tetap tersembunyi
- [Zcash Ikhtisar Pendanaan dan Tata Kelola](/zcash-community/zcash-governance) - bagaimana sinyal sentimen ini menjadi masukan bagi proses pengambilan keputusan Zcash yang lebih luas
- [Shielded Labs](/zcash-organizations/shielded-labs) - salah satu dari lima anggota multisig koordinator
