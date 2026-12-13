<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync adalah mesin sinkronisasi dompet Zingo, yang dibuat oleh Zingo Labs dan diterbitkan sebagai crate pepper-sync Rust. Mesin ini menemukan dana dan transaksi terlindungi Anda dengan memindai blok, tetapi tidak membaca chain dari awal hingga akhir. Pemindaian dilakukan berdasarkan urutan prioritas, sehingga hal yang penting untuk membelanjakan dana ditangani terlebih dahulu.

<FaqGlance items='[{"label":"Pemindaian","text":"Tidak linear: rentang blok memiliki prioritas, dimulai dari yang tertinggi"},{"label":"Membelanjakan sebelum sinkronisasi selesai","text":"Ya, untuk note yang sudah dipindai"},{"label":"Menjeda dan melanjutkan","text":"Ya. Sinkronisasi dapat dijeda, dilanjutkan, atau dihentikan"},{"label":"Crate","text":"pepper-sync di docs.rs, lisensi MIT","href":"https://docs.rs/pepper-sync"}]' />

> **Singkatnya:** Pepper Sync memindai blok yang paling penting terlebih dahulu, memungkinkan Anda membelanjakan note yang sudah ditemukan, serta dapat dijeda dan dilanjutkan. Dokumentasi crate tidak mencantumkan angka kecepatan, begitu pula halaman ini. Terakhir diverifikasi pada November 2026.

## Cara kerjanya

Dompet harus memeriksa setiap blok untuk mencari pembayaran ke alamatnya. Pepper Sync melakukannya dalam enam langkah, sebagaimana dijelaskan dalam dokumentasi crate:

1. **Atur rentang.** Dompet melacak rentang blok. Dompet memulai dengan satu rentang dari ketinggian blok terakhirnya ditambah satu hingga ketinggian chain, lalu memisahkan dan menggabungkan rentang seiring proses berlangsung.
2. **Periksa reorganisasi.** Mesin memverifikasi ulang 10 blok pertama setelah ketinggian terakhir yang dipindai. Jika kontinuitas terputus, mesin memeriksa blok-blok sebelumnya dan menghapus data dompet yang sudah tidak ada di chain.
3. **Pilih berdasarkan prioritas.** Rentang diberi peringkat: tip chain, verifikasi, note ditemukan, historis, dipindai. Rentang dengan prioritas tertinggi selalu dipindai terlebih dahulu.
4. **Ambil dan dekripsi.** Loader mengalirkan compact block dalam batch yang dibatasi oleh anggaran keluaran, sehingga penggunaan memori tetap stabil. Thread pekerja mencoba mendekripsi note dan menyusun transaksi secara paralel.
5. **Pindai berdasarkan shard.** Data subtree dari server menginisialisasi pohon note dompet. Pemindaian diatur berdasarkan shard, sehingga output yang telah didekripsi dapat lebih cepat digunakan untuk membelanjakan dana.
6. **Deteksi pembelanjaan.** Peta nullifier dan outpoint menunjukkan kapan note Anda dibelanjakan. Saat salah satunya ditemukan, blok-blok di sekitarnya dinaikkan ke prioritas note ditemukan.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Alur sederhana Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Tampilkan alur terperinci</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Alur terperinci Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Sinkronisasi linear yang lebih lama ibarat membaca buku tebal dari halaman pertama sebelum Anda boleh mengatakan apa pun tentangnya. Pepper Sync mencatat halaman mana yang sudah dibaca, membaca bab yang menentukan apa yang dapat Anda belanjakan terlebih dahulu, lalu memungkinkan Anda bertindak sebelum mencapai halaman terakhir.

## Pengaturan

- **Tingkat kinerja.** Rendah, Medium, Tinggi, atau Maksimum. Pengaturan ini menentukan jumlah output yang dimuat sekaligus dan seberapa besar peta nullifier dapat berkembang. Pada tingkat Rendah dan Medium, peta hanya menyimpan tip chain.
- **Penemuan alamat transparan.** Batas celah dan cakupan alamat (eksternal, internal, serta pengembalian dana atau ephemeral) mengatur seberapa jauh mesin mencari alamat transparan.

## Privasi

Percobaan dekripsi dilakukan di perangkat Anda, sehingga kunci Anda tetap bersama Anda. Sinkronisasi tetap terhubung ke server light wallet, yang dapat melihat alamat IP dan waktu aktivitas Anda, meskipun server tersebut tidak dapat membaca jumlah atau memo terlindungi. [Node Lightwallet](/zcash-tech/lightwallet-nodes) menjelaskan hal ini dan cara menguranginya.

## Pertanyaan umum

<FaqItem q="Dapatkah saya membelanjakan dana sebelum sinkronisasi selesai?">

Ya, untuk note yang sudah dipindai. Dana dalam rentang yang masih menunggu pemindaian belum tersedia.

</FaqItem>

<FaqItem q="Apa yang terjadi jika saya menutup aplikasi atau kehilangan koneksi?">

Sinkronisasi tidak dimulai dari awal lagi. Mesin dapat dijeda dan dilanjutkan, dan dompet mencatat rentang blok yang sudah dipindai.

</FaqItem>

<FaqItem q="Berapa lama sinkronisasi pertama berlangsung?">

Waktunya bergantung pada perangkat, koneksi, server, dan usia dompet Anda. Dokumentasi crate tidak mencantumkan angka throughput dan halaman ini tidak memiliki tolok ukur, jadi tidak ada angka yang dapat disebutkan.

</FaqItem>

<FaqItem q="Apakah Pepper Sync adalah dompet?">

Tidak. Ini adalah mesin di dalam Zingo. Anda menginstal Zingo, lalu Pepper Sync berjalan di baliknya.

</FaqItem>

<FaqItem q="Apakah pemindaian yang lebih cepat mengubah informasi yang dapat dilihat server?">

Tidak. Pepper Sync mengubah urutan pemindaian blok, bukan informasi yang diketahui server tentang koneksi Anda.

</FaqItem>

## Memulai

1. Dapatkan Zingo dari kanal resmi [Zingo Labs](https://github.com/zingolabs).
2. Buat dompet atau pulihkan dompet dari frasa pemulihan Anda. Zingo Labs memiliki video [Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Biarkan sinkronisasi pertama berjalan. Anda dapat memantaunya di aplikasi, seperti dalam [Zingo Labs unggahan ini](https://x.com/ZingoLabs/status/1961871338441724191).
4. Kirim dan terima ZEC terlindungi setelah note Anda dipindai.

## Halaman terkait

- [ZcashSinkronisasi Dompet](/zcash-tech/zcash-wallet-syncing): cara kerja sinkronisasi dompet di seluruh ekosistem Zcash
- [Node Lightwallet](/zcash-tech/lightwallet-nodes): server yang digunakan dompet light wallet seperti Zingo untuk melakukan sinkronisasi
- [Zaino](/zcash-tech/zaino): indexer yang dikembangkan oleh tim Zingo
- [Dompet](/using-zcash/wallets): direktori dompet Zcash

## Bacaan lebih lanjut

- [Dokumentasi crate pepper-sync](https://docs.rs/pepper-sync)
- [Zingo LabsRepositori kode](https://github.com/zingolabs)
- [Zingo Labsdi X](https://twitter.com/ZingoLabs)
- [ZcashForum Komunitas](https://forum.zcashcommunity.com/)
