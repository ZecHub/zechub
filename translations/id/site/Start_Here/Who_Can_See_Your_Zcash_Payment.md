<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Siapa yang Bisa Melihat Zcash Payment Kamu?

## Hal pertama yang perlu dipahami

Di sebagian besar blockchain, kamu tidak punya pilihan. Semua yang kamu kirim bersifat publik selamanya, bagi siapa pun yang melihatnya.

Zcash memberimu pilihan. Pilihan itu dibuat dua kali: **sekali saat kamu memilih alamat tujuan pengiriman, dan sekali saat kamu memutuskan siapa yang mendapat kunci untuk membaca riwayatmu.**

Gambar di bawah ini mencakup keduanya.

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Pilihan pertama: alamat mana

Setiap Zcash payment berpindah antara dua alamat, dan masing-masing bisa transparan atau terlindungi. Ada empat jalur, dan masing-masing membocorkan informasi dalam jumlah yang berbeda.

<div className="hidden md:block">

| Dari | Ke | Pengirim | Penerima | Jumlah |
| --- | --- | --- | --- | --- |
| Transparan | Transparan | Publik | Publik | Publik |
| Transparan | Terlindungi | Publik | Tersembunyi | Publik |
| Terlindungi | Transparan | Tersembunyi | Publik | Publik |
| Terlindungi | Terlindungi | Tersembunyi | Tersembunyi | Tersembunyi |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparan ke Transparan**

Pengirim: Publik

Penerima: Publik

Jumlah: Publik

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparan ke Terlindungi**

Pengirim: Publik

Penerima: Tersembunyi

Jumlah: Publik

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Terlindungi ke Transparan**

Pengirim: Tersembunyi

Penerima: Publik

Jumlah: Publik

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Terlindungi ke Terlindungi**

Pengirim: Tersembunyi

Penerima: Tersembunyi

Jumlah: Tersembunyi

</div>

</div>

Biaya selalu bersifat publik.

Polanya lebih sederhana daripada kelihatannya: **apa pun yang bersentuhan dengan alamat transparan akan menjadi publik.** Pembayaran yang tetap berada di pool terlindungi dari awal hingga akhir hanya mengungkapkan biaya.

Hal ini paling penting saat kamu menarik dana dari exchange. Banyak exchange hanya mengirim ke alamat transparan, sehingga penarikan tersebut bersifat publik. Lindungi dana itu sendiri begitu diterima, sebelum kamu membelanjakannya.

Untuk penjelasan lebih mendalam tentang hal-hal yang dapat dibaca oleh penjelajah blok, lihat [Hal yang dapat dilihat oleh penjelajah blok](/zcash-tech/what-a-block-explorer-can-see).

---

## Pilihan kedua: siapa yang mendapat kunci

Privasi yang tidak bisa kamu buka bukanlah hal yang berguna. Terkadang kamu perlu membuktikan sesuatu kepada akuntan, auditor, atau kantor pajak. Zcash menangani hal ini tanpa memintamu melepaskan kendali.

<div className="hidden md:block">

| Kunci | Fungsinya | Siapa yang mendapatkannya |
| --- | --- | --- |
| **Spending key** | Bisa melihat semuanya dan memindahkan dana. Inilah uangnya. | Tidak seorang pun. Kunci ini tetap bersamamu dan tidak pernah dibagikan, apa pun alasannya. |
| **Full Viewing Key** | Hanya untuk membaca. Menampilkan aktivitas masuk dan keluar serta saldo, tetapi tidak bisa membelanjakan satu zatoshi pun. | Auditor atau akuntan. |
| **Incoming Viewing Key** | Lebih terbatas lagi: hanya menampilkan pembayaran yang masuk. | Exchange atau pedagang yang perlu memastikan bahwa deposit telah diterima, sementara spending key tetap disimpan di perangkat keras yang tidak pernah terhubung ke internet. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Spending key**

Bisa melihat semuanya dan memindahkan dana. Inilah uangnya.

*Siapa yang mendapatkannya:* Tidak seorang pun. Kunci ini tetap bersamamu dan tidak pernah dibagikan, apa pun alasannya.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

Hanya untuk membaca. Menampilkan aktivitas masuk dan keluar serta saldo, tetapi tidak bisa membelanjakan satu zatoshi pun.

*Siapa yang mendapatkannya:* Auditor atau akuntan.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

Lebih terbatas lagi: hanya menampilkan pembayaran yang masuk.

*Siapa yang mendapatkannya:* Exchange atau pedagang yang perlu memastikan bahwa deposit telah diterima, sementara spending key tetap disimpan di perangkat keras yang tidak pernah terhubung ke internet.

</div>

</div>

Urutannya penting. Berikan kunci paling terbatas yang bisa memenuhi kebutuhan, bukan kunci paling luas yang kebetulan kamu miliki.

---

## Hal yang sering luput dari perhatian pemula

**Viewing key tidak bisa dicabut.** Tidak ada tombol “batalkan berbagi”. Setelah seseorang memilikinya, mereka bisa membaca alamat tersebut selama alamat itu masih ada. Jika kamu perlu memutus akses, pindahkan danamu ke alamat baru.

**Biaya tetap bersifat publik bahkan dalam pembayaran yang sepenuhnya terlindungi.** Jumlahnya tersembunyi, tetapi biayanya tidak.

**Informasi publik bersifat permanen.** Apa pun yang ditampilkan blockchain hari ini akan tetap ditampilkan dua puluh tahun mendatang. Kamu tidak bisa memutuskan untuk melindungi pembayaran *setelah* mengirimkannya.

---

## Terapkan dalam praktik

- Gunakan dompet yang secara default melindungi dana, seperti [ZODL](https://zodl.com) atau [Zingo!](https://www.zingolabs.org/).
- Lindungi dana segera setelah diterima dari exchange, sebelum dibelanjakan.
- Kirim pembayaran ke alamat terlindungi kapan pun penerima mendukungnya.
- Sebelum membagikan viewing key, tanyakan kunci mana yang paling terbatas untuk menjawab pertanyaan yang diajukan.

---

## Sumber

- [Penjelasan tentang viewing key (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Pengungkapan selektif dan viewing key (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: Viewing key](https://zips.z.cash/zip-0310)
- [Cara kerja teknologi Zcash](https://z.cash/technology/)

## Halaman terkait

- [Dasar-dasar Zcash](/start-here/what-is-zec-and-zcash)
- [Panduan pengguna baruZcash](/start-here/new-user-guide)
- [Hal yang dapat dilihat oleh penjelajah blok](/zcash-tech/what-a-block-explorer-can-see)
- [Viewing key](/zcash-tech/viewing-keys)
- [Transaksi](/using-zcash/transactions)

---

*Jika kamu ingin menambahkan atau menyarankan suntingan untuk halaman wiki ini, kunjungi repo [ZecHub GitHub dan ajukan pull request.](https://github.com/ZecHub/zechub)*
