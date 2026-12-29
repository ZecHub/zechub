<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Memindahkan ZEC Keluar dari Sapling

> Sebuah proposal akan menghentikan sementara semua pengeluaran Sapling mulai 12 Januari 2027. Keputusan belum dibuat. Jika kamu memiliki Sapling ZEC, pindahkan ke Ironwood sebelum tanggal tersebut.

## Ringkasan

- **Apa yang diusulkan:** penghentian sementara semua transaksi Sapling mulai 12 Januari 2027 hingga pemulihan tahan kuantum tersedia.
- **Apakah sudah diputuskan?** Belum. Dua jajak pendapat penasihat ditutup pada 5 Januari 2027, dan para penambang harus menerapkan perubahan ini.
- **Apa yang perlu dilakukan:** perbarui dompetmu dan pindahkan Sapling ZEC ke Ironwood. ZODL, Zkool, Cake Wallet, Vizor, dan Nozy bisa melakukannya.
- **Siapa yang sebaiknya tidak menunggu:** siapa pun yang memiliki kunci yang diekspor dari zcashd, atau kunci yang bukan berasal dari frasa pemulihan yang masih mereka miliki.
- **Informasi yang akan terlihat:** jumlah yang keluar dari Sapling bersifat publik. Tujuan dana di dalam Ironwood tidak terlihat.

_Pemeriksaan terakhir: 28 Desember 2026._

## Apakah kamu memiliki Sapling ZEC?

Sapling adalah pool terlindungi yang lebih lama. Sejak [NU8](/zcash-tech/nu8) diaktifkan pada 17 Desember 2026, tidak ada ZEC baru yang bisa masuk ke dalamnya, tetapi ZEC yang sudah ada di dalamnya masih bisa dibelanjakan.

Periksa apakah kamu memiliki dana di sana jika salah satu hal berikut benar:

- Kamu menerima ZEC di alamat yang diawali dengan `zs`
- Dompetmu menampilkan saldo Sapling, atau spanduk yang memintamu memindahkan dana Sapling
- Kamu memiliki dompet lama, file `wallet.dat`, atau frasa pemulihan yang belum pernah kamu buka selama bertahun-tahun

Unified Address (`u1...`) juga dapat menyertakan penerima Sapling, jadi menggunakan alamat tersebut bukan berarti dananya pasti tidak ada di sana. Cara paling pasti untuk memeriksanya adalah membuka dompet di aplikasi yang sudah diperbarui dan membiarkannya melakukan sinkronisasi.

ZEC di Ironwood, Orchard, atau alamat transparan tidak termasuk dalam proposal ini.

## Apa yang diusulkan

Pada 22 Desember 2026, sepuluh organisasi Zcash [mengusulkan](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) penghentian penarikan Sapling mulai 12 Januari 2027. Sapling menggunakan jenis kurva eliptik yang berbeda dari Orchard dan Ironwood, dan serangan terbaik yang diketahui terhadap jenis kurva tersebut berkembang pesat sejak November. Zcash Foundation menyatakan bahwa mereka tidak mengetahui adanya serangan aktif dan serangan yang diketahui saat ini tidak praktis dilakukan, sehingga penghentian ini merupakan tindakan pencegahan. Sapling akan dibuka kembali setelah metode pemulihan tahan kuantum tersedia.

| Pertanyaan | Jawaban |
| --- | --- |
| Apakah ini keputusan final? | Belum. Jajak pendapat Community Advisory Panel Zcash dan pemegang koin bersifat [penasihat](https://zfnd.org/the-sapling-pause-poll) dan ditutup pada 5 Januari 2027. Para penambang juga harus menerapkan perubahan ini. |
| Bagaimana jika aku melewati tanggal tersebut? | Jika penghentian ini diberlakukan, kamu tidak bisa membelanjakan Sapling ZEC sampai pool dibuka kembali. Belum ada tanggal pembukaan kembali. |
| Apakah dana saya akan tercakup dalam pemulihan? | Dana dari dompet perangkat lunak standar yang menggunakan frasa pemulihan diperkirakan dapat dipulihkan. Beberapa kunci yang diekspor dari zcashd, misalnya dengan `z_exportkey`, mungkin tidak dapat dipulihkan. |

## Dompet yang bisa digunakan saat ini

| Dompet | Sapling ke Ironwood | Caranya |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 atau lebih baru (iPhone dan Android) | Ya, dalam satu transfer | Biarkan aplikasi melakukan sinkronisasi, lalu ikuti tawaran di layar Beranda. Hanya untuk dompet perangkat lunak. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 atau lebih baru | Ya, dalam jumlah lebih kecil | Buka Note Migration. Pilih Sapling sebagai sumber dan Ironwood sebagai tujuan. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 atau lebih baru | Otomatis | Selalu perbarui dan sinkronkan aplikasinya. Kamu tidak perlu menekan tombol apa pun. |
| [Vizor](https://vizor.cash/) 0.0.73 atau lebih baru | Ya, dalam satu langkah | Ikuti spanduk di layar Beranda. Tidak untuk akun Keystone atau Ledger. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | Ya, satu note setiap kali | Buka tab Sapling, tekan Shield Sapling, lalu ulangi sampai kosong. Aplikasi ini memerlukan node Zebra, sehingga cocok untuk pengguna tingkat lanjut. |
| Zingo | Belum | Zingo PC 3.1.2 dan Zingo mobile 3.1.1 hanya memindahkan dana Orchard. |
| YWallet | Tidak | Dompet ini tidak lagi mendukung Zcash. Pulihkan frasa pemulihanmu di Zkool sebagai gantinya. |

Dukungan Sapling belum dikonfirmasi untuk Edge, Unstoppable, dan Noir. Tanyakan kepada tim dompet tersebut sebelum mengandalkannya.

## Pindahkan langkah demi langkah

1. **Buat cadangan terlebih dahulu.** Pastikan frasa pemulihanmu sudah dicatat.
2. **Perbarui dompetmu** dari situs atau toko aplikasi resminya. Versi sebelum NU8 tidak bisa mengirim dana.
3. **Biarkan aplikasi melakukan sinkronisasi hingga selesai.** Dompet lama mungkin memerlukan waktu. Jika saldo terlihat terlalu rendah, periksa [wallet birthday height](/using-zcash/wallet-birthday-height) milikmu.
4. **Mulai pemindahan** dengan mengikuti tabel di atas. Periksa jumlah dan biayanya sebelum mengonfirmasi.
5. **Tunggu hingga transaksi terkonfirmasi.** Lalu periksa apakah saldo Sapling milikmu sudah nol atau hampir nol. Sejumlah kecil dana bisa tertinggal jika nilainya lebih rendah daripada biaya.
6. **Bagikan alamat baru.** Berhenti memberikan alamat `zs` milikmu: hanya ZEC yang sudah berada di Sapling yang masih bisa dikirim ke alamat tersebut.

Jangan menunggu hingga 11 Januari. Dompet dengan saldo besar atau dompet lama mungkin memerlukan lebih dari satu transaksi.

## Jaga privasimu

Setiap pemindahan keluar dari Sapling menampilkan jumlahnya di blockchain publik. Alamatmu dan tujuan ZEC di dalam Ironwood tidak terlihat.

- **Satu transfer** adalah cara tercepat, tetapi jumlah keseluruhan terlihat sekaligus
- **Jumlah lebih kecil selama beberapa hari** mengungkapkan lebih sedikit. Zkool bisa membagi pemindahan untukmu
- **Hindari mengirim ke alamat transparan.** Jumlah dan saldo barumu akan terlihat oleh publik

Jika tenggat sudah dekat, memindahkan dana tepat waktu lebih penting daripada membaginya dengan sempurna.

## File dompet lama dan kunci yang diekspor

Mulailah dari sini jika situasimu seperti ini, karena pemulihan mungkin tidak mencakup kunci tersebut.

- **zcashd `wallet.dat`, Zecwallet Lite, atau satu kunci Sapling:** gunakan [Argos](https://argos.sovright.com/) 2.1.0 atau lebih baru. Aplikasi ini memindai file atau kunci tersebut, lalu mengirim dana yang ditemukan ke alamat pilihanmu. Gunakan Unified Address baru dari dompet yang sudah diperbarui
- **Frasa pemulihan dari dompet lama:** pulihkan frasa tersebut di Zkool, lalu gunakan Note Migration

Ikuti langkah lengkap di [Memulihkan Dana](/using-zcash/recovering-funds).

## Tetap aman

Tenggat waktu menarik perhatian penipu.

- Pemindahan dilakukan di dalam dompetmu sendiri. Tidak ada yang memerlukan frasa pemulihanmu untuk membantumu
- Jangan pernah mengetik frasa pemulihan atau kunci di situs web, dan jangan pernah mengirim ZEC kepada siapa pun yang menawarkan bantuan untuk memindahkannya
- Unduh dompet hanya dari halaman resminya

## Sumber

- [Proposal untuk menonaktifkan penarikan Sapling pada 12 Januari (Zcash Community Forum)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Jajak pendapat penghentian Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Menonaktifkan Penambahan Nilai Baru ke Pool Nilai Chain Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 untuk Android: catatan perubahan](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL untuk iPhone: riwayat versi App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool catatan perubahan](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: migrasi Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: migrasi Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: kode sumber Sapling ke Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC catatan rilis 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Bisakah Saya Melakukan Shield: catatan per dompet beserta sumbernya](https://canishield.app/sapling), dikelola oleh penulis halaman ini

## Halaman terkait

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Pool Terlindungi](/using-zcash/shielded-pools)
- [Memulihkan Dana](/using-zcash/recovering-funds)
- [Dompet](/using-zcash/wallets)
