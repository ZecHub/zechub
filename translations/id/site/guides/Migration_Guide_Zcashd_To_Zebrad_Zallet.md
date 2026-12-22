# Panduan Migrasi: Dari zcashd ke Zebrad/Zallet

Full node zcashd tradisional, yang dikelola oleh *Electric Coin Company (ECC)* / *Zodl*, telah digantikan oleh Zebra dan Zallet. zcashd mencapai penghentian dukungan pada 18 Juli 2026 dan tidak lagi berjalan.

- Zebra adalah implementasi Rust modern dari protokol Zcash yang dikembangkan oleh Zcash Foundation
- Zallet adalah dompet ringan yang dirancang agar terhubung dengan lancar ke node Zebra yang dikembangkan oleh Zodl

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![Diagram: zcashd splitting into zebrad for node duties and Zallet for wallet duties](/content-images/SJNBsSYTel-dfd19f34e4.webp)
</div>

Panduan ini memandu kamu melalui migrasi dari **zcashd** ke **Zebrad** dan **Zallet**, termasuk penyiapan, impor dompet, dan pemecahan masalah umum terkait migrasi.

---

## zcashd berhenti berjalan pada 18 Juli 2026

**Artinya**

- zcashd mencapai penghentian dukungan pada 18 Juli 2026. Aplikasi ini tidak akan menyinkronkan chain tip lagi, dan tidak bisa mengirim atau menerima dana. Ini sudah terjadi, bukan rencana.
- Dua fungsi zcashd kini dipisahkan: **zebrad** adalah full node, dan **Zallet** adalah dompet.
- Jika sistem kamu bergantung pada antarmuka RPC zcashd, pilihan lainnya adalah [Zakura](/zcash-tech/zakura-node), full node fork dari Zebra. Mode kompatibilitas [zcashd](https://github.com/zakura-core/zakura/blob/main/docs/zcashd-compat.md) mereproduksi antarmuka RPC zcashd lama, sehingga dompet dan integrasi yang sudah ada tetap berfungsi.
- Zallet masih dalam **beta**. Perubahan yang tidak kompatibel dapat terjadi antarversi, dan beberapa metode JSON-RPC zcashd belum diimplementasikan. Periksa [matriks status metode](https://zcash.github.io/zallet/) sebelum mengandalkan panggilan tertentu.
- Jika kamu masih memiliki dana **Sprout**, baca peringatan di langkah 6 terlebih dahulu. Zallet tidak mendukung pool Sprout, dan cara yang biasanya digunakan untuk memindahkan dana tersebut memerlukan zcashd yang berjalan.

**Alasan Migrasi - Lebih dari Sekadar Penghentian Dukungan**

Selain penghentian dukungan, ada alasan kuat untuk beralih:
- Keamanan & Ketahanan: Keamanan memori dan alat modern Rust mengurangi risiko kerentanan.
- Performa & Efisiensi: Zebrad dirancang untuk pemrosesan paralel, penggunaan sumber daya yang lebih efisien, dan sinkronisasi yang lebih cepat.
- Arsitektur Modular: Memisahkan logika node (Zebrad) dari antarmuka dompet (Zallet) menghasilkan batas yang lebih jelas dan jalur peningkatan yang lebih baik.
- Kompatibilitas Ekosistem Mendatang: Alat, peningkatan, dan bagian lain dari ekosistem Zcash akan semakin menargetkan Zebrad/Zallet.
- Rasa Tenang: Hindari terjebak menjalankan komponen yang sudah usang dan tidak didukung.

### Mari kita mulai panduan Migrasi

**1. Cadangkan Semuanya**
* Cadangkan wallet.dat (atau file dompet / penyimpanan kunci lainnya) dari node zcashd kamu.

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (1)](/content-images/SJ_0mUtTxg-1441185a72.svg)
</div>

* Simpan zcash.conf dan pengaturan khusus apa pun.
* Ekspor salinan skrip RPC atau otomatisasi yang kamu gunakan.
* Pastikan cadanganmu valid (misalnya, coba buka atau periksa di lingkungan lain).
* Tinjau metode JSON-RPC yang saat ini kamu andalkan.
* Bandingkan dengan tabel kompatibilitas yang direncanakan dan dikelola di situs dukungan [Zcash](https://z.cash/support/zcashd-deprecation/) 
* Bersiaplah menghadapi perubahan atau metode yang belum tersedia (beberapa mungkin memerlukan solusi sementara atau penyesuaian).

**2. Persyaratan Sistem & Ruang Disk**
* Ruang disk adalah persyaratan yang sering diremehkan. Chain Zcash telah melampaui **270 GB** pada Agustus 2026, jadi sediakan setidaknya **300 GB** ruang kosong, dan gunakan SSD jika bisa.
* Pastikan mesin kamu memiliki koneksi jaringan, CPU, dan RAM yang stabil.
* Koneksi internet 
* Jika kamu berencana mengompilasi dari source, pastikan Rust & Cargo sudah terpasang.

**3. Instal / Siapkan Zebrad**
Kamu bisa mengunduh binary siap pakai atau membangunnya dari source.
* Zcash Foundation menerbitkan rilis dan binary untuk Zebra. Misalnya, kamu bisa menggunakan skrip instalasi atau mengunduh binary yang sesuai untuk OS kamu.

* Perhatikan bahwa pada versi Zebra terbaru, [endpoint RPC tidak lagi diaktifkan secara default di Docker.](https://zfnd.org/zebra-2-3-0-release/)

**Opsi A: Instal melalui binary siap pakai**  
Di **Linux**/**macOS**:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (2)](/content-images/HJhYu8Y6el-d2198f22c9.svg)
</div>

Ini akan menginstal versi stabil terbaru zebrad.

**Opsi B: Bangun dari source**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (3)](/content-images/Syg8FUK6eg-b4557e52e0.svg)
</div>

Setelah selesai dibangun, pindahkan binary ke dalam path kamu:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration 11](/content-images/BJ0zjLY6ll-f77354d701.webp)
</div>

**4. Konfigurasi & Jalankan**  
Buat konfigurasi default:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration2](/content-images/HJV1C8tTxx-5823395651.webp)
</div>

Edit **zebrad.toml** sesuai preferensi kamu (alamat listen, port, direktori state, caching).

**Jalankan node:**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/H1KPkvt6gl-864c48ca40.webp)
</div>

Node akan mulai menyinkronkan dari genesis - proses ini bisa memakan waktu beberapa jam (atau lebih), bergantung pada perangkat keras dan jaringan.

**5. Instal / Siapkan Zallet (Dompet)**

Zallet dirancang untuk menggantikan fungsi dompet zcashd.

Periksa Zallet GitHub / halaman rilis untuk mendapatkan binary.

**Atau bangun dari source:**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyUFxvFTex-5bb10ee1d3.webp)
</div>

* Jalankan GUI atau CLI (sesuai yang disediakan oleh instalasi kamu).
* Atur agar terhubung ke node Zebrad lokal kamu melalui RPC atau endpoint API.

**6. Mengimpor Dompet zcashd ke Zallet**

Kamu tidak memerlukan zcashd yang berjalan untuk melakukan ini. Zallet membaca file `wallet.dat` secara langsung. Ini penting karena zcashd tidak lagi bisa dijalankan.

> **Simpan `wallet.dat`.** Proses migrasi melaporkan apa pun yang tidak dapat direpresentasikannya dalam dompet Zallet alih-alih mengimpornya, sehingga materi kunci tersebut hanya ada di `wallet.dat`. Jangan hapus setelah migrasi.

Jalankan `zallet init-wallet-encryption` terlebih dahulu. Zallet mengenkripsi materi kunci ke identitas age, dan identitas itu harus sudah tersedia sebelum kunci apa pun diimpor.

Kemudian konversi konfigurasi dan dompet kamu:

```bash
# translate zcash.conf into zallet.toml
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir -o /path/to/zallet/datadir/zallet.toml

# import wallet.dat into Zallet's wallet.db
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` hanya tersedia di build dengan fitur `zcashd-import`, dan untuk membaca `wallet.dat` diperlukan utilitas `db_dump` dari Berkeley DB 6.2, versi yang digunakan oleh zcashd. Jika kamu memiliki lebih dari satu file dompet, jalankan perintah sekali untuk setiap file dan tambahkan `--allow-multiple-wallet-imports` pada proses berikutnya; setiap file akan menjadi kumpulan akunnya sendiri. `rpcuser` dan `rpcpassword` kamu tidak ikut dialihkan karena JSON-RPC Zallet menggunakan autentikasi cookie secara default; tambahkan kredensial dengan `zallet add-rpc-user` jika kamu memerlukannya.

**Yang ikut dialihkan**

* Seed mnemonik dan kunci yang diturunkan darinya, dengan akun yang dibangun ulang agar sesuai dengan dompet zcashd
* Spending key Sapling impor mandiri dan kunci transparan
* Entri transparan hanya-pantau yang menyertakan kunci publik atau redeem script
* Tanggal awal akun, agar pemindaian chain dimulai dari ketinggian yang tepat

**Yang tidak ikut dialihkan.** Item berikut dilaporkan dalam bentuk jumlah, bukan diimpor:

* **Spending key dan dana Sprout.** Zallet tidak mendukung pool Sprout. Cara yang didokumentasikan adalah memindahkan dana Sprout menggunakan zcashd sebelum menonaktifkannya, dan itu tidak lagi memungkinkan. Jika ini berdampak padamu, tanyakan di [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) atau [forum komunitas](https://forum.zcashcommunity.com/) sebelum melakukan hal lain.
* Entri buku alamat
* Entri hanya-pantau yang disimpan tanpa kunci publik atau redeem script, serta entri dengan kunci publik yang tidak dikompresi
* Dompet Regtest

**Mencadangkan setelahnya.** Mnemonik saja bukan cadangan lengkap karena kunci yang diimpor hanya ada di database dompet. Simpan salinan aman `wallet.db`, file identitas enkripsi age yang disebutkan oleh opsi `keystore.encryption_identity`, dan frasa mnemonik kamu, serta simpan `wallet.dat` yang asli. Perhatikan bahwa `wallet.db` tidak dienkripsi: file ini menyimpan riwayat transaksi dan viewing key dalam bentuk teks biasa, jadi simpan cadangannya di tempat yang aman.

**Pemindaian Ulang & Sinkronisasi Dompet**

* Setelah kunci diimpor, Zallet akan memulai pemindaian ulang chain melalui Zebrad.
* Beri waktu agar Zallet membangun ulang saldo dan riwayat transaksi kamu.

**7. Verifikasi Saldo dan Sinkronisasi**

Setelah diimpor, Zallet akan terhubung ke node Zebrad kamu dan memindai ulang blockchain.
Setelah sinkronisasi selesai, saldo dan transaksi kamu akan muncul persis seperti sebelumnya.

Kamu bisa memverifikasi status sinkronisasi node dengan menjalankan:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyIyVDY6xl-10d6bed7b8.webp)
</div>

Atau periksa log.

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/r1HfVPF6gg-b6b76e9907.webp)
</div>

**8. Pemecahan Masalah**

<div className="overflow-x-auto my-8 rounded-2xl border border-slate-200 dark:border-slate-700">
  <table className="w-full min-w-full border-collapse text-sm">
    <thead className="bg-slate-100 dark:bg-slate-800">
      <tr>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Masalah</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Kemungkinan Penyebab</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Solusi</th>
      </tr>
    </thead>
    <tbody>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zebrad tidak mau berjalan</td>
        <td className="px-6 py-4">Port sedang digunakan atau konfigurasi salah</td>
        <td className="px-6 py-4">Periksa **zebrad.toml** dan gunakan port yang kosong</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Sinkronisasi lambat</td>
        <td className="px-6 py-4">Jaringan padat</td>
        <td className="px-6 py-4">Pastikan koneksi internet stabil, mulai ulang Zebrad</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Transaksi tidak muncul di dompet</td>
        <td className="px-6 py-4">Impor kunci tidak lengkap</td>
        <td className="px-6 py-4">Impor ulang kunci atau pindai ulang di Zallet</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zallet tidak bisa terhubung ke node</td>
        <td className="px-6 py-4">Node tidak berjalan atau endpoint salah</td>
        <td className="px-6 py-4">Jalankan Zebrad dan pastikan port RPC sudah benar</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zallet mengalami crash</td>
        <td className="px-6 py-4">Build sudah usang</td>
        <td className="px-6 py-4">Perbarui ke rilis terbaru dari GitHub</td>
      </tr>
    </tbody>
  </table>
</div>

**9. Kesimpulan**

Migrasi dari zcashd ke Zebrad dan Zallet memberi kamu pengalaman Zcash yang lebih cepat, aman, dan modern.
Dengan keamanan berbasis Rust, desain modular, dan alat yang lebih baik, penyiapan ini memastikan node dan dompet kamu siap menghadapi masa depan seiring berkembangnya ekosistem Zcash.

Tips: Simpan kunci dompet secara offline dan cadangkan data Zallet secara berkala.
Kunjungi [zebra.zfnd.org](https://zebra.zfnd.org) untuk Zebra, serta [The Zallet Book](https://zcash.github.io/zallet/) atau repositori [Zallet](https://github.com/zcash/zallet) untuk Zallet. Bab [Migrating from zcashd](https://zcash.github.io/zallet/) dalam The Zallet Book adalah referensi utama untuk langkah 6.
