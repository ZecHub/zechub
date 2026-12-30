<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST & Kustodi Threshold untuk ZEC Terlindungi

FROST Kustodi threshold terus menjadi topik dalam percakapan Zcash, tetapi konsepnya tidak selalu dijelaskan dengan bahasa yang sederhana. Halaman ini membahas artinya, kapan Anda benar-benar membutuhkannya, kompromi yang perlu dipertimbangkan, dan alat apa saja yang mendukungnya saat ini. Untuk mengetahui kriptografi yang mendasarinya, lihat halaman teknis [FROST](/zcash-tech/frost).

## Kapan sebaiknya Anda menggunakan kustodi threshold?

Kustodi threshold sesuai digunakan ketika **kehilangan satu kunci atau satu orang tidak boleh berarti kehilangan dana**.

| Situasi | Alasan kustodi threshold membantu |
|-----------|----------------------------|
| **Treasury DAO atau tim** | Tidak ada satu admin pun yang dapat menguras dana secara sepihak; diperlukan konsensus |
| **Exchange atau kustodian** | Risiko kunci tersebar di antara zona keamanan atau karyawan |
| **Penyimpanan dingin pribadi (dengan keluarga tepercaya)** | Skema 2-dari-3 antara Anda dan dua anggota keluarga — jika Anda meninggal atau kehilangan akses, dana tidak hilang |
| **Escrow** | Pembeli, penjual, dan arbiter masing-masing memegang satu bagian; dana dicairkan ketika dua pihak setuju |
| **Pencairan hibah bernilai tinggi** | Gaya ZCG: beberapa penanda tangan independen harus menyetujui sebelum dana dibayarkan |
| **Manajemen kunci developer** | Mencegah ancaman orang dalam — tidak ada satu engineer pun yang dapat menguras dana protokol |

Anda mungkin **tidak** memerlukan kustodi threshold untuk dompet pribadi yang Anda kendalikan sendiri, jumlah dana yang kecil, atau situasi ketika tambahan beban koordinasi lebih besar daripada pengurangan risikonya.

## Apa itu FROST dalam bahasa sederhana?

Bayangkan tiga mitra bisnis masing-masing memegang satu bagian kunci. Untuk membelanjakan dana dari dompet bersama mereka, dua dari tiga orang harus menyetujui dan menandatangani bersama. Transaksi yang dihasilkan tampak sama persis seperti pengiriman biasa oleh satu orang — tidak ada pengamat yang dapat mengetahui dari blockchain bahwa beberapa orang terlibat.

FROST (**Tanda Tangan Threshold Schnorr yang Dioptimalkan untuk Putaran Fleksibel**) adalah protokol kriptografi yang memungkinkan hal ini dilakukan untuk Zcash terlindungi. Protokol ini dibuat oleh Chelsea Komlo (University of Waterloo / Zcash Foundation) dan Ian Goldberg.

Properti utamanya:

- **Threshold**: Hanya t-dari-n penanda tangan yang perlu berpartisipasi (misalnya 2-dari-3, 3-dari-5)
- **Terlindungi**: Berfungsi di dalam pool privasi Orchard — jumlah, pengirim, dan penerima tetap privat
- **Tidak dapat dibedakan**: Tanda tangan akhir tampak seperti transaksi terlindungi Zcash lainnya
- **Nonkustodial**: Tidak ada satu pihak pun yang memegang kunci lengkap — bahkan koordinator sekalipun

## Perbedaannya dengan multisig transparan

Zcash telah lama mendukung multisig transparan — beberapa kunci diperlukan untuk membelanjakan dana dari alamat t. Namun, multisig transparan memiliki biaya privasi yang signifikan: **struktur multisig, semua kunci publik, dan semua penanda tangan terlihat di blockchain**.

FROST mengatasi masalah ini dengan beroperasi di dalam pool terlindungi:

<div className="hidden md:block">

| | Multisig transparan | Threshold FROST (terlindungi) |
|--|---------------------|--------------------------|
| Pool | Transparan (publik) | Orchard (terlindungi) |
| Penanda tangan terlihat secara on-chain | Ya — semua kunci publik terekspos | Tidak — tidak dapat dibedakan dari pembelanjaan dengan satu penanda tangan |
| Jumlah terlihat | Ya | Tidak |
| Koordinasi yang diperlukan | Skrip on-chain | Putaran komunikasi off-chain |
| Privasi | Tidak ada | Privasi terlindungi penuh |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Multisig transparan: Transparan (publik)

Threshold FROST (terlindungi): Orchard (terlindungi)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Penanda tangan terlihat secara on-chain**

Multisig transparan: Ya — semua kunci publik terekspos

Threshold FROST (terlindungi): Tidak — tidak dapat dibedakan dari pembelanjaan dengan satu penanda tangan

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Jumlah terlihat**

Multisig transparan: Ya

Threshold FROST (terlindungi): Tidak

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Koordinasi yang diperlukan**

Multisig transparan: Skrip on-chain

Threshold FROST (terlindungi): Putaran komunikasi off-chain

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Privasi**

Multisig transparan: Tidak ada

Threshold FROST (terlindungi): Privasi terlindungi penuh

</div>

</div>

## Cara kerja sesi penandatanganan

1. **Penyiapan (satu kali):** Semua n peserta menjalankan upacara pembuatan kunci terdistribusi (DKG). Masing-masing memperoleh pecahan privat; kunci publik bersama diturunkan. Tidak ada pihak yang mengetahui kunci privat lengkap.

2. **Koordinasi penanda tangan:** Saat transaksi perlu dilakukan, seorang koordinator (yang dapat menjadi salah satu penanda tangan) mengumpulkan komitmen dari t peserta yang bersedia menandatangani.

3. **Putaran 1:** Setiap penanda tangan yang berpartisipasi menghasilkan nonce dan menyiarkan komitmen (bersifat publik dan tidak sensitif).

4. **Putaran 2:** Setiap penanda tangan yang berpartisipasi menghitung tanda tangan parsial menggunakan pecahan privatnya dan menyiarkannya.

5. **Agregasi:** Koordinator menggabungkan t tanda tangan parsial menjadi satu tanda tangan akhir Schnorr — tidak dapat dibedakan secara on-chain dari tanda tangan satu pihak.

6. **Penyiaran:** Transaksi disiarkan ke jaringan Zcash seperti biasa.

Jika ada penanda tangan yang mengirim tanda tangan parsial yang tidak valid, protokol akan mengidentifikasinya dan membatalkan proses (penanda tangan tersebut dikecualikan dari sesi berikutnya). Koordinasi berlangsung secara off-chain — blockchain hanya melihat transaksi akhir.

## Memilih threshold Anda

| Konfigurasi | Ketahanan | Risiko |
|-------|-----------|------|
| 1-dari-1 | Tidak ada ketahanan — satu titik kegagalan | Kunci hilang = kehilangan permanen |
| 2-dari-2 | Kedua penanda tangan harus tersedia — tidak ada toleransi kesalahan | Satu orang tidak tersedia = dana membeku |
| 2-dari-3 | Satu pecahan dapat hilang atau tidak tersedia | Tingkat keamanan lebih rendah daripada 3-dari-5 |
| 3-dari-5 | Dua pecahan dapat hilang; keamanan kuat | Beban koordinasi lebih besar |
| 3-dari-7 | Tingkat institusional; menoleransi dua kegagalan | Biaya koordinasi tinggi |

Titik awal praktis bagi sebagian besar tim: **2-dari-3** (tangguh, koordinasi minimal) atau **3-dari-5** (tingkat institusional, keamanan lebih tinggi).

## Kompromi dan keterbatasan

- **Beban koordinasi.** Penanda tangan harus online secara bersamaan (atau hampir bersamaan) untuk menyelesaikan putaran penandatanganan. Jika t penanda tangan Anda tersebar di berbagai zona waktu atau memiliki koneksi yang tidak andal, pembelanjaan memerlukan koordinasi yang tidak diperlukan oleh dompet perorangan.
- **Tidak dapat menandatangani jika kuorum tidak tersedia.** Jika cukup banyak pemegang kunci tidak tersedia (sakit, bepergian, tidak merespons), dana untuk sementara tidak dapat dibelanjakan. Pilih threshold dan jumlah pecahan dengan cermat — 2-dari-3 lebih tangguh daripada 2-dari-2.
- **Upacara pembuatan kunci.** Menyiapkan FROST memerlukan upacara pembuatan kunci terdistribusi (DKG) yang mengharuskan semua n peserta online bersama-sama. Ini hanya dilakukan sekali, tetapi harus dilakukan dengan hati-hati — jika peserta disusupi selama DKG, keamanan akan terganggu.
- **Alat masih terus berkembang.** FROST untuk Zcash terlindungi relatif baru. FROST adalah standar yang telah diterbitkan ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Juni 2024), tetapi integrasi dompet masih terbatas. Dibandingkan dengan dompet berkunci tunggal standar, mungkin masih ada beberapa kekurangan.
- **Kerumitan pemulihan.** Kehilangan satu pecahan bukan akhir segalanya (itulah tujuan penggunaan threshold), tetapi rencana pemulihan harus didokumentasikan terlebih dahulu. Siapa yang menyimpan cadangan? Apa yang terjadi jika dua pecahan hilang secara bersamaan?

## Siapa yang menggunakan FROST

<div className="hidden md:block">

| Proyek | Penjelasan | Kegunaan |
| --- | --- | --- |
| **Pustaka [ZF FROST](https://frost.zfnd.org)** | Implementasi Rust dari [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) yang dikelola oleh Zcash Foundation, didokumentasikan dalam Buku ZF FROST. | Implementasi referensi untuk membangun dan menguji |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Akun terlindungi multisignature yang dibangun di atas FROST, dengan pembuatan kunci terdistribusi dan tanpa koordinator terpusat. Penerus Ywallet yang masih dikelola. Lihat panduan multisig [Zkool](/guides/zkool-multisig). | Mencoba multisig secara langsung dengan dompet |
| **Demo [Ywallet FROST](/guides/ywallet-frost-demo)** | Integrasi FROST tahap awal. Ywallet tidak lagi dikelola dan tidak akan diperbarui untuk Ironwood. | Hanya sebagai bacaan latar belakang |
| **Coinbase (di luar Zcash)** | Implementasi FROST produksi untuk sistem penandatanganan threshold mereka, untuk Bitcoin, dengan tahap prapemrosesan dihapus dan peran agregator dibagi di antara semua peserta. | Bukti bahwa model ini berfungsi pada skala produksi |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pustaka [ZF FROST](https://frost.zfnd.org)**

Implementasi Rust dari [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) yang dikelola oleh Zcash Foundation, didokumentasikan dalam Buku ZF FROST.

*Implementasi referensi untuk membangun dan menguji.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Akun terlindungi multisignature yang dibangun di atas FROST, dengan pembuatan kunci terdistribusi dan tanpa koordinator terpusat. Penerus Ywallet yang masih dikelola. Lihat panduan multisig [Zkool](/guides/zkool-multisig).

*Mencoba multisig secara langsung dengan dompet.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Demo [Ywallet FROST](/guides/ywallet-frost-demo)**

Integrasi FROST tahap awal. Ywallet tidak lagi dikelola dan tidak akan diperbarui untuk Ironwood.

*Hanya sebagai bacaan latar belakang.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (di luar Zcash)**

Implementasi FROST produksi untuk sistem penandatanganan threshold mereka, untuk Bitcoin, dengan tahap prapemrosesan dihapus dan peran agregator dibagi di antara semua peserta.

*Bukti bahwa model ini berfungsi pada skala produksi.*

</div>

</div>

## Halaman terkait

- [FROST, pembahasan teknis mendalam](/zcash-tech/frost): protokol itu sendiri (DKG, putaran penandatanganan, proof keamanan).
- [Ywallet Panduan Demo FROST](/guides/ywallet-frost-demo): hanya sebagai bacaan latar belakang, Ywallet tidak lagi dikelola.
- [Viewing Keys](/zcash-tech/viewing-keys): akses hanya-baca ke alamat terlindungi, sebagai pelengkap kustodi threshold.
- [Zcash Aset Terlindungi ](/zcash-tech/zcash-shielded-assets): FROST juga merupakan infrastruktur kunci untuk penerbitan ZSA.

## Sumber daya

- Makalah riset [FROST (Komlo & Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: Protokol FROST (IETF, Juni 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- Implementasi [Zcash Foundation FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Apa itu Tanda Tangan Threshold? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Tanda Tangan Digital Threshold](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Tanda Tangan Threshold Schnorr Asinkron yang Tangguh (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
