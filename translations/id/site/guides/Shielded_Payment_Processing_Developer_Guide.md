<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Pemrosesan Zcash payment terlindungi yang andal: panduan implementasi untuk developer

## Ringkasan

- Berikan setiap tagihan alamat khusus Orchard dari satu akun, lalu cocokkan pembayaran berdasarkan alamat itu. Jangan mencocokkan berdasarkan memo.
- Simpan jumlah sebagai bilangan bulat dalam zatoshi. Hitung status tagihan dari pembayarannya pada setiap sinkronisasi, alih-alih menetapkannya secara manual.
- Periksa `z_listtransactions` milik Zallet secara berkala, bukan `z_listunspent`, dan hanya tindak lanjuti hasilnya saat dompet melaporkan bahwa sinkronisasinya sudah selesai.
- Tunggu sekitar 30 konfirmasi (12,5 menit) untuk pesanan biasa, sama lamanya dengan waktu tunggu dompet sebelum waktu antarblok menjadi lebih singkat. Periksa hash blok pembayaran yang masih baru terhadap node milikmu agar reorg tidak membuat pembayaran yang sudah tidak ada di chain tetap dihitung.
- Bersiaplah menghadapi pembayaran sebagian, ganda, terlambat, dan yang tidak jadi diproses. Pembayaran terlindungi tidak memuat alamat pengirim, jadi pengembalian dana memerlukan alamat dari pelanggan.
- Zallet belum bisa mengimpor viewing key Orchard. [Menyiapkan akun penerima](#set-up-a-receiving-account) menjelaskan langkah penggantinya.

Panduan ini membahas bagian toko atau aplikasi yang mengubah "pelanggan mengirim ZEC" menjadi "pesanan ini sudah dibayar": tagihan, deteksi, konfirmasi, reorg, dan kasus-kasus rumit yang muncul dari pelanggan sungguhan. Panduan ini ditulis untuk developer yang menjalankan sendiri node [Zebra](/zcash-tech/zebra-full-node) dan dompet [Zallet](/zcash-tech/zallet). Jika kamu tidak ingin menjalankan semua itu, plugin Zcash milik [BTCPay Server](/guides/btcpayserver-zcash-plugin) atau salah satu [pemroses pembayaran](/using-zcash/payment-processors) dapat menanganinya untukmu.

Setiap aturan di bawah disertai kode yang berfungsi dari sebuah mesin pembayaran Node.js kecil. Kode ini tidak memiliki dependensi dan dilengkapi rangkaian pengujian yang menjalankan setiap skenario di halaman ini: [kode pendamping dan pengujian](https://github.com/pearl-max468/zec-shielded-payments-example).

[Mendeteksi pembayaran terlindungi](/zcash-tech/detecting-shielded-payments) menjelaskan cara dompet menemukan pembayaran di chain yang tidak memungkinkan pengindeksan berdasarkan alamat, serta biaya yang diperlukan. Halaman ini melanjutkan dari sana.

## Yang akan kamu bangun

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Tiga aturan menjadi dasar rancangan ini:

1. **Satu alamat per tagihan.** Pembayaran ke alamat sebuah tagihan adalah milik tagihan tersebut. Tidak perlu mengurai memo atau mencocokkan jumlah.
2. **Status dihitung, tidak pernah ditetapkan.** Setiap sinkronisasi menghitung ulang setiap tagihan yang masih terbuka dari pembayaran yang tercatat untuknya. Jalankan sinkronisasi yang sama dua kali, atau ulangi setelah sistem mengalami crash, dan hasilnya akan sama.
3. **Node milikmu menentukan apa yang ada di chain.** Dompet memberi tahu pembayaran mana yang ditemukannya. Node Zebra milikmu memberi tahu apakah blok yang memuat pembayaran itu masih menjadi bagian dari chain.

## Sebelum memulai

- **Versi.** Semua yang dijelaskan di sini telah diperiksa dengan Zallet v0.1.0-beta.5 (17 Desember 2026) dan Zebra v8.0.1. Zallet beta.5 memerlukan `zebrad` 8.0.0 atau lebih baru, bukan kandidat rilis 8.0.0, yang tidak mengaktifkan NU8 di Mainnet. Build `zebrad` dengan fitur `indexer`, atur `indexer_listen_addr`, dan jalankan di mesin yang sama dengan Zallet, seperti dijelaskan dalam buku [Zallet](https://zcash.github.io/zallet/). Backend chain Zallet hanya berjalan di Linux.
- **Zallet masih beta.** Nama dan field RPC berubah antarversi. Sebelum mengandalkan nama field di halaman ini, jalankan `zallet rpc help` pada binary milikmu sendiri, seperti yang disarankan dalam [Zallet referensi ringkas](/using-zcash/zallet-quick-reference-guide).
- **Selalu perbarui Zebra.** Rilis Zebra berhenti sendiri pada ketinggian blok yang ditentukan agar tidak ada yang menjalankan aturan konsensus usang. Catatan rilis v8.0.1 menyatakan bahwa 8.0.x memberikan peringatan setelah blok 3.752.931 dan berhenti setelah blok 3.777.123, sekitar 12 Januari 2027. Server pembayaran pada node yang berhenti tidak lagi melihat pembayaran, jadi pasang peringatan untuk ketinggian blok node.
- **Jaga semua port tetap privat.** JSON-RPC milik Zallet dan Zebra menggunakan HTTP biasa dengan autentikasi Basic. Port pengindeks Zebra (`indexer_listen_addr`), yang digunakan Zallet untuk membaca status chain, sama sekali tidak memiliki autentikasi. Ikat semuanya ke `127.0.0.1`. Zallet menolak `bind` yang bukan loopback kecuali kamu mengatur `allow_insecure_remote_bind`. Buat kredensial Zallet dengan `zallet add-rpc-user <name>`.
- **Aktifkan JSON-RPC milik Zebra.** Fitur ini tidak aktif sampai kamu mengatur `listen_addr`; nilai yang disarankan adalah `127.0.0.1:8232` di Mainnet. Secara default, Zebra menulis file cookie untuk autentikasi, atau kamu dapat mengatur `rpc_user` dan `rpc_password`. Zallet menggunakannya untuk mempool dan mengirim transaksi, sedangkan layananmu menggunakannya untuk hash blok.

## Menyiapkan akun penerima

Server pembayaran perlu melihat pembayaran masuk dan memberikan alamat. Server ini tidak boleh bisa membelanjakan dana. Cara menyiapkannya bergantung pada satu keterbatasan Zallet saat ini.

**Zallet belum bisa mengimpor viewing key Orchard.** Pada v0.1.0-beta.5, `z_importviewingkey` hanya menerima extended full viewing key Sapling (`zxviews…`). Unified full viewing key atau incoming viewing key akan gagal dengan pesan "Invalid viewing key". Akun yang hanya dapat melihat Sapling tidak bisa melihat pembayaran Orchard atau Ironwood. Sejak NU8, tidak ada nilai baru yang bisa masuk ke pool Sapling, sehingga hanya pelanggan yang masih memiliki dana Sapling yang dapat membayar ke alamat Sapling. Akun khusus Sapling akan melewatkan hampir semua pembayaran. Halaman [Zallet](/zcash-tech/zallet) menyatakan bahwa unified viewing key dapat diimpor, tetapi kode sumber beta.5 belum mendukungnya.

Dengan demikian, ada dua cara penyiapan yang berfungsi.

### Opsi 1: Zallet terkunci dengan akun penerimanya sendiri

Zallet selalu mengenkripsi mnemonic dan spending key menggunakan identitas [`age`](https://age-encryption.org), dan identitas tersebut dapat dilindungi dengan frasa sandi. Zallet yang identitasnya tidak pernah dibuka tetap dapat berjalan, memindai blok dan mempool, serta menjawab setiap panggilan yang digunakan panduan ini: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers`, dan `getwalletstatus`. Pemindaian hanya memerlukan viewing key, yang disimpan Zallet tanpa enkripsi di `wallet.db`. Setiap panggilan yang akan membelanjakan dana, seperti `z_sendmany` atau `z_sendfromaccount`, gagal dengan galat -13, "Wallet is locked".

Selesaikan penyiapan sebelum server menerima traffic apa pun:

1. Saat Zallet berhenti, buat identitas yang dilindungi frasa sandi dan sebuah mnemonic. Pilih frasa sandi yang panjang dan jangan simpan di server.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Cadangkan mnemonic tersebut. Zallet tidak pernah menampilkannya, jadi ekspor dan dekripsi hasil ekspor dengan alat `age`, catat kata-katanya secara offline, dan jangan simpan salinan yang sudah didekripsi. Lalu konfirmasikan cadangan, selagi Zallet masih berhenti. Sebelum itu dilakukan, `z_getnewaccount` dan `z_getaddressforaccount` sama-sama menolak dengan galat -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Jalankan Zallet dan biarkan sinkronisasinya selesai. Buka kuncinya selama satu menit, buat akun penerima khusus untuk pembayaran pelanggan, lalu kunci lagi. `@-` membuat `zallet rpc` meminta frasa sandi tanpa menampilkannya saat diketik, sehingga frasa sandi tidak masuk ke riwayat shell milikmu.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Setelah itu, jangan pernah membuka kunci dompet ini di server pembayaran. Dompet akan kembali dalam keadaan terkunci setelah dimulai ulang, karena Zallet tidak pernah meminta frasa sandi saat startup.

Untuk memindahkan dana, tanda tangani di tempat lain:

- Pulihkan mnemonic di dompet pada mesin lain dan pindahkan seluruh dana ke penyimpanan dingin, atau
- Susun transaksi di server dengan `pczt_create` dan `pczt_prove`, yang tidak memerlukan key. Tanda tangani dengan `pczt_sign` di dompet yang menyimpan seed. Jalankan `pczt_extract` kembali di server agar dompetnya mencatat pembelanjaan tersebut, lalu siarkan transaksi dengan `sendrawtransaction` milik Zebra.

Pindahkan dana secara berkala agar hanya sedikit yang tersisa di akun penerima. Pemindahan dana tidak menghapus apa pun yang kamu andalkan: `z_listtransactions` tetap mencantumkan pembayaran yang dananya sudah dibelanjakan.

Pahami apa yang akan terungkap jika server dicuri dengan penyiapan ini:

- Setiap pembayaran yang telah dan akan diterima akun, karena viewing key dan riwayat disimpan tanpa enkripsi di `wallet.db`.
- Mnemonic yang terenkripsi. Dana tetap aman hanya selama frasa sandinya tetap aman.

### Opsi 2: pemindai yang menerima unified viewing key

Jika tidak boleh ada materi untuk membelanjakan dana di server, bahkan dalam keadaan terenkripsi, gunakan pemindai yang menerima unified viewing key. Plugin Zcash milik [BTCPay Server](/guides/btcpayserver-zcash-plugin) melakukan ini dengan backend Zkool dan UFVK. Mesin dalam panduan ini hanya memerlukan tiga panggilan dompet, yaitu `addressForIndex`, `status`, dan `listReceived`, sehingga kamu dapat mengganti adaptor Zallet dengan pemindai lain dan mempertahankan bagian lainnya. Begitu Zallet dapat mengimpor unified viewing key, akun yang dibuat dari incoming viewing key menjadi cara penyiapan paling sederhana.

Apa pun pemindai yang kamu gunakan harus memahami Ironwood. Note Ironwood menggunakan byte awal plaintext yang berbeda dari note Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), sehingga pemindai harus mengenali Ironwood untuk membacanya. Periksa hal ini sebelum kamu mengandalkan pemindai. [Viewing key](/zcash-tech/viewing-keys) mencatat bahwa Zkool menambahkan dukungan Ironwood pada versi 6.24.0. Key itu sendiri tidak bermasalah: viewing key yang dibuat sebelum NU6.3 tetap dapat menemukan pembayaran Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Membuat tagihan

### Tetapkan jumlah dalam zatoshi

Konversikan harga ke ZEC satu kali saat tagihan dibuat, lalu simpan sebagai bilangan bulat dalam zatoshi (1 ZEC = 100.000.000 zatoshi). Jangan pernah menjumlahkan atau membandingkan ZEC sebagai bilangan floating-point: dalam JavaScript `0.1 + 0.2 !== 0.3`.

Berikan tagihan masa berlaku yang singkat, secara default 15 menit, agar nilai tukar yang kamu tetapkan tidak bergeser terlalu jauh. Dompet yang membayar permintaan ZIP 321 menambahkan biaya jaringan di luar jumlah pembayaran, sehingga jumlah penuh diterima. Exchange yang memotong biaya penarikan dari jumlah tersebut akan membayar kurang dari yang diminta, dan tagihan akan ditampilkan sebagai `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Berikan alamat baru

Satu akun dapat menghasilkan alamat terdiversifikasi dalam jumlah yang praktis tidak terbatas. Tanpa viewing key, tidak ada yang bisa mengetahui bahwa alamat-alamat itu milik dompet yang sama, dan biaya pemindaian semuanya sama dengan biaya pemindaian satu alamat. Gunakan slot berdasarkan nomor tagihan, yaitu indeks diversifier, untuk menghasilkan alamat baru bagi setiap tagihan:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Minta `["orchard"]` saja:

- **Pembayaran Ironwood tiba di receiver Orchard.** Tidak ada jenis receiver Ironwood tersendiri. Receiver merupakan bagian dari protokol Orchard, bukan dari sebuah pool, dan sejak NU6.3 dompet pengirim harus mengirim ke pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling tertutup bagi dana baru.** Sejak [NU8](/zcash-tech/nu8) diaktifkan pada Desember 2026, pool Sapling tidak menerima nilai baru, dan dompet sebaiknya tidak membuat unified address dengan receiver Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Receiver transparan akan membuat pembayaran terlihat publik.** Membiarkan `receiver_types` kosong juga menambahkan receiver transparan, dan ini membuat Zallet terkena batas selisih alamat transparan yang pada akhirnya menolak alamat baru.

Meminta indeks yang sama dua kali dengan jenis receiver yang sama menghasilkan alamat yang sama. Karena itu, panggilan tersebut aman untuk diulangi. Simpan indeks bersama tagihan, dan jangan pernah berikan indeks yang sama kepada dua tagihan.

Jangan cocokkan pembayaran berdasarkan string persis yang kamu tampilkan. `z_listtransactions` melaporkan alamat yang disimpan dompet untuk setiap note, dan tidak ada jaminan string-nya sama. Sebagai gantinya, cocokkan berdasarkan nilai `orchard` yang dikembalikan `z_listunifiedreceivers` untuk alamat tersebut, yaitu unified address yang hanya berisi satu receiver itu:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Tombol "Bayar" yang diklik dua kali tidak boleh membuat dua tagihan. Pastikan ID pesanan unik di database, dan kembalikan tagihan yang sudah ada jika ID tersebut sudah tercatat.

### Tetapkan kedaluwarsa berdasarkan waktu dan blok

Catat dua nilai kedaluwarsa:

- `expires_at`: waktu menurut jam, untuk halaman checkout milikmu.
- `expiry_height`: ketinggian blok saat ini ditambah masa berlaku yang dibagi 25 detik. Ini memberikan tenggat berdasarkan chain untuk situasi ketika backend milikmu tidak aktif saat pelanggan membayar.

Pembayaran dihitung untuk tagihan jika kamu melihatnya sebelum `expires_at`, atau jika pembayaran tersebut ditambang pada atau sebelum `expiry_height`. Bagian [kasus khusus](#edge-cases) menunjukkan mengapa keduanya diperlukan.

### Tampilkan permintaan pembayaran

Masukkan alamat dan jumlah ke dalam URI [ZIP 321](https://zips.z.cash/zip-0321), lalu tampilkan sebagai kode QR dan tautan agar dompet pelanggan mengisi semuanya dan pelanggan cukup mengonfirmasi. [URI permintaan pembayaran](/using-zcash/payment-request-uris) membahas formatnya bagi pengguna.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Tulis jumlah sebagai ZEC desimal biasa dengan paling banyak 8 angka di belakang koma. Jika kamu menambahkan memo, gunakan base64url tanpa padding, dengan panjang paling banyak 512 byte. Memo pada alamat transparan membuat seluruh URI tidak valid. Kode pendamping membuat URI dengan cara ini dan memeriksanya terhadap contoh dalam ZIP 321 itu sendiri.

Kamu tidak memerlukan memo. Alamat sudah mengidentifikasi tagihan, dan dompet pelanggan mengendalikan memo, jadi memo tidak bisa dipercaya. Jika kamu ingin menambahkannya untuk catatan pelanggan sendiri, isinya cukup berupa referensi pesanan dan jangan pernah memasukkan data pribadi.

## Deteksi pembayaran

### Lakukan polling dengan interval singkat

Zallet memiliki pengaturan `external.notify`, yang setara dengan `walletnotify`, tetapi belum diimplementasikan: Zallet mencatat peringatan bahwa opsi tersebut tidak digunakan. API berlangganan juga belum tersedia, jadi lakukan polling. Zallet sendiri memeriksa mempool node setiap detik, sehingga polling setiap 5 hingga 10 detik sudah lebih dari cukup. Pastikan dua polling tidak pernah berjalan bersamaan dalam satu proses.

### Baca `z_listtransactions`, bukan `z_listunspent`

`z_listunspent` tampak seperti pemanggilan yang tepat, tetapi di beta.5 justru tidak cocok untuk deteksi:

- Pemanggilan ini tidak pernah mencantumkan pembayaran di mempool, bahkan jika `minconf` diatur ke 0.
- Pemanggilan ini menyembunyikan note bernilai 1.000 zatoshi atau kurang, yaitu biaya marginal ZIP 317 sejak ZIP 2009 menurunkannya dari 5.000.
- Pembayaran menghilang dari hasilnya begitu kamu membuat transaksi yang membelanjakannya, sehingga pemindahan seluruh danamu menghapus riwayat pembayaran.
- Filter `addresses` tidak menemukan apa pun begitu kamu memasukkan lebih dari satu alamat.

`z_listtransactions` (ditandai eksperimental dalam kode sumber) mencantumkan transaksi yang sudah maupun belum ditambang, beserta alamat dan nilai setiap output dalam zatoshi. Jangan sertakan `end_height`, karena Zallet hanya menyertakan transaksi yang belum ditambang jika parameter tersebut tidak disertakan. Lalu, pertahankan hanya output yang benar-benar merupakan pembayaran pelanggan:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

Pemeriksaan `from_account` dan `is_change` juga mencegah aktivitas pengelolaan internalmu tercatat sebagai pembayaran. Jika sebuah akun masih menyimpan dana Orchard dari sebelum NU6.3, memindahkannya melalui [turnstile](/zcash-tech/the-turnstile) dapat menghasilkan transaksi yang tampak seperti pelanggan membayar dari dana Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). Perbedaannya terletak pada tujuan uang tersebut: output migrasi masuk ke penerima kembalian internalmu, yang tidak pernah kamu berikan kepada pelanggan. Jadi, kelompokkan pembayaran berdasarkan penerima yang dituju, bukan berdasarkan tampilan transaksinya. Akun penerima yang dibuat setelah NU6.3 tidak pernah menyimpan dana Orchard, sehingga tidak pernah mengalami hal ini.

Simpan setiap pembayaran dengan kunci `(txid, pool, output_index)`. Kunci inilah yang membuat rekonsiliasi idempoten: pemindaian ulang, baris berulang, dan sinkronisasi yang dijalankan ulang tidak akan pernah menghitung satu output dua kali. Satu transaksi yang membayar invoice yang sama melalui dua output menghasilkan dua baris, dan keduanya dihitung.

### Lakukan rekonsiliasi hanya terhadap dompet yang sudah tersinkronisasi

Saat Zallet masih mengejar ketertinggalan, atau pulih dari reorg, dompet ini menahan kunci sinkronisasi. `getwalletstatus` melaporkannya:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` di sini berarti “belum tersinkronisasi”, bukan enkripsi dompet. Lewati seluruh proses sinkronisasi jika:

- `locked` bernilai true, atau `wallet_tip` maupun `fully_synced_height` tidak ada.
- `fully_synced_height` tertinggal lebih dari beberapa blok dari node-mu.
- Node-mu tidak memiliki `wallet_tip.blockhash` pada ketinggian tersebut, yang berarti dompet berada di cabang yang telah ditinggalkan node.

Jangan pernah membuat invoice kedaluwarsa dalam sinkronisasi yang kamu lewati. Pembayaran yang belum kamu pindai mungkin berada di blok yang belum dicapai dompet.

## Pilih jumlah konfirmasi

[ZIP 218](https://zips.z.cash/zip-0218) mengurangi jarak antarblok menjadi 25 detik saat NU7 diaktifkan pada November 2026. Blok yang lebih cepat berarti lebih banyak blok menjadi basi. ZIP 218 memperkirakan tingkat blok basi secara teoretis sekitar 3,3%, dibandingkan dengan 0,4% yang teramati sebelum NU7, sementara pengujian pada devnet dengan 99 node mencatat 4,9%. Jadi, pembayaran dengan satu konfirmasi kini lebih mungkin dibatalkan daripada sebelumnya.

Tidak ada jumlah konfirmasi resmi bagi pedagang. Panduan yang paling mendekati:

- [ZIP 315](https://zips.z.cash/zip-0315) menyarankan 10 konfirmasi sebelum dompet menganggap dana dari orang lain dapat dibelanjakan. Angka itu ditetapkan sebelum jarak antarblok menjadi 25 detik, ketika 10 blok membutuhkan 12,5 menit.
- ZIP 218 menjelaskan cara menyesuaikannya. Menurut model berbasis daya hash, perlindungan yang sama terhadap rollback kini membutuhkan waktu sedikit lebih dari sepertiganya. Menurut model ekonomi, waktu yang dibutuhkan kurang lebih sama. Menunggu selama 12,5 menit seperti sebelumnya berarti menunggu sekitar 30 blok.
- [ZIP 203](https://zips.z.cash/zip-0203): “UI dan layanan tidak boleh mengandalkan transaksi tanpa konfirmasi di Zcash.”

| Konfirmasi | Waktu dengan interval 25 detik | Penggunaan yang masuk akal |
|:--|:--|:--|
| 0 (terlihat, belum ditambang) | beberapa detik | Tampilkan “pembayaran diterima, menunggu konfirmasi”. Jangan pernah mengirim barang berdasarkan ini |
| 10 | sekitar 4 menit | Nilai kecil, ketika pembatalan yang jarang terjadi merupakan kerugian yang dapat diterima |
| 30 | 12,5 menit | Pesanan biasa: waktu tunggu yang sama dengan 10 blok sebelum NU7 |
| 60 atau lebih | 25 menit atau lebih | Pengiriman barang bernilai tinggi atau yang tidak dapat dibatalkan |

[halaman NU7](/zcash-tech/nu7) menekankan hal yang sama: pilih jumlah konfirmasi berdasarkan waktu dan keamanan yang kamu butuhkan, bukan karena kebiasaan. Apa pun pilihanmu, hitung konfirmasi hingga `fully_synced_height`, bukan hingga blok terbaru node-mu, agar kamu tidak pernah mengkreditkan blok yang belum dipindai dompet.

## Tangani reorg

Reorg mengganti blok-blok terbaru dengan rangkaian blok yang berbeda. Pembayaran dalam blok yang diganti bisa muncul kembali di blok baru, yang umum terjadi, atau menghilang karena transaksi yang bertentangan dengannya menang, yang jarang terjadi.

Zallet menangani sisi dompet. Setiap kali blok terbaru berubah, komponen ini mencari titik percabangan, melakukan rewind, lalu memindai ulang. Transaksi di atas titik rewind ditandai sebagai belum ditambang, bukan dihapus, dan tetap tercantum dalam `mined_height: null` hingga ditambang lagi atau kedaluwarsa.

Seberapa dalam reorg dapat terjadi menentukan berapa lama kamu perlu terus memantau. Zebra menyimpan hingga 1.000 blok yang dapat di-rollback, sekitar 7 jam, sebagai kebijakan node lokal. Saat beban tinggi, jumlah yang disimpan bisa serendah 100 blok. ZIP 218 menyatakan bahwa implementasi sebaiknya mendukung rollback setidaknya 600 blok. Belum ada mekanisme finalitas di Mainnet: Crosslink hanya berjalan pada Shielded Labs' Feature Net.

Layananmu tetap harus memeriksanya sendiri, karena layanan tersebut menyimpan informasi yang diberikan dompet. Engine mencatat hash blok setiap pembayaran yang sudah ditambang dan melakukan dua pemeriksaan ringan pada setiap sinkronisasi:

1. Apakah blok terbaru dari sinkronisasi sebelumnya masih berada di chain pada ketinggian yang sama? Jika ya, tidak ada perubahan di bawahnya dan tidak ada pembayaran tersimpan yang terhapus akibat reorg. Pemeriksaan ini hanya membutuhkan satu RPC.
2. Jika tidak, bandingkan hash blok yang tersimpan untuk setiap pembayaran yang masih baru dengan hash pada ketinggian tersebut di node-mu. Setiap pembayaran yang bloknya sudah hilang kembali berstatus belum ditambang, dan jumlah konfirmasinya dihitung ulang dari awal.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` tidak memberikan hash blok, jadi ambil hash tersebut dari Zebra menggunakan `getblockhash <height>`.

Jika reorg menghapus pembayaran dari invoice yang sudah kamu tandai lunas, munculkan peringatan alih-alih diam-diam mengubah statusnya. Dengan 30 konfirmasi, hal ini pada dasarnya tidak akan pernah terjadi, tetapi jika barang sudah dikirim, seseorang perlu mengetahuinya.

## Kasus Edge

| Yang terjadi | Yang dilakukan engine | Yang kamu lakukan |
|:--|:--|:--|
| Pelanggan membayar jumlah yang tepat | `confirming`, lalu `paid` setelah jumlah konfirmasi yang diwajibkan tercapai | Kirim barang |
| Pelanggan membayar sebagian | `underpaid`, menunggu sisanya hingga kedaluwarsa | Tampilkan sisa tagihan dan pertahankan alamat yang sama |
| Pembayaran sebagian, lalu invoice kedaluwarsa | `expired`, dengan jumlah pembayaran sebagian sebagai `refund_due` | Kembalikan dana, atau minta pelanggan membayar invoice baru |
| Pelanggan membayar dua kali, atau membayar terlalu banyak | `paid`, dengan kelebihannya sebagai `refund_due` | Kembalikan selisihnya |
| Pembayaran tiba setelah kedaluwarsa | Tidak dikreditkan. Dicatat sebagai `refund_due` | Kembalikan dana, atau terima pembayaran secara manual |
| Pembayaran terlihat sebelum kedaluwarsa tetapi ditambang setelahnya | Dihitung: pembayaran terlihat tepat waktu | Tidak perlu melakukan apa pun |
| Backend-mu tidak aktif saat pelanggan membayar | Dihitung jika ditambang sebelum `expiry_height` | Tidak perlu melakukan apa pun |
| Transaksi tidak pernah ditambang (kedaluwarsa, atau transaksi yang bertentangan dengannya menang) | Tidak lagi dihitung saat Zallet melaporkan `expired_unmined`, atau setelah 240 blok tanpa ditambang, disertai event `payment.stuck` | Selidiki. Jika ditambang kemudian, pembayaran dihitung lagi |
| Beberapa output untuk satu invoice dalam satu transaksi | Dijumlahkan | Tidak perlu melakukan apa pun |
| Output kembalian atau migrasi turnstile | Diabaikan | Tidak perlu melakukan apa pun |
| Reorg membatalkan pembayaran yang sudah diselesaikan | Kembali ke `confirming` atau `awaiting_payment`, disertai event `payment_reversed` | Selidiki sebelum mengirim barang lainnya |

Berikut beberapa penjelasan untuk baris yang kurang jelas:

- **Transaksi yang tidak pernah ditambang.** Transaksi yang belum ditambang gugur pada ketinggian kedaluwarsanya. Dengan NU7, ZIP 218 menyarankan agar dompet menaikkan selisih ketinggian kedaluwarsa default dari 40 menjadi 120 blok, yang masih sekitar 50 menit ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet terus mencantumkan transaksi yang belum ditambang hingga ketinggian tersebut terlewati, lalu menetapkan `expired_unmined`. Ketinggian kedaluwarsa 0 berarti transaksi tidak pernah kedaluwarsa, sehingga Zallet tidak pernah menandainya. Tetapkan tenggatmu sendiri untuk pembayaran yang belum ditambang: engine berhenti menghitungnya setelah 240 blok dan mengeluarkan `payment.stuck` agar seseorang meninjaunya.
- **Baris yang hilang.** Zallet tidak menghapus transaksi yang belum ditambang, jadi pembayaran yang hilang dari satu daftar merupakan gangguan, biasanya karena suatu baris bergeser ke halaman lain saat transaksi baru masuk. Engine menunggu hingga pembayaran tidak ditemukan untuk kedua kalinya sebelum berhenti menghitungnya; pendekatan ini juga cocok untuk pemindai yang memang menghapus baris.
- **Tenggat berdasarkan waktu.** Penentuan apakah pembayaran terlambat atau tepat waktu dilakukan berdasarkan jam server dan chain secara bersamaan, tidak pernah berdasarkan jam server saja. Server yang sempat tidak aktif tidak boleh menolak pelanggan yang membayar tepat waktu.

### Pengembalian dana

Pembayaran terlindungi tidak mengungkap asalnya, sehingga kamu tidak bisa mengirim uang kembali ke sumbernya. Minta alamat pengembalian dana saat pengembalian dana diperlukan, atau minta pelanggan mengisinya secara opsional saat checkout. Beberapa dompet mencantumkan alamat untuk membalas di memo, tetapi tidak ada standar yang menjaminnya, dan pengirimlah yang mengendalikan alamat tersebut. Konfirmasikan alamat pengembalian dana kepada pelanggan melalui sistem akunmu sendiri sebelum mengirim uang ke alamat itu.

## Beri tahu tokomu

Jangan panggil API toko dari dalam proses sinkronisasi. Tulis event ke tabel outbox dalam transaksi yang sama dengan perubahan status, lalu kirimkan secara terpisah:

- **Pengiriman setidaknya satu kali.** Jika prosesmu mengalami crash setelah berhasil mengirim event tetapi sebelum menandainya sebagai terkirim, event tersebut akan dikirim lagi. Penerima harus mengabaikan ID event yang sudah ditangani.
- **Coba lagi dengan jeda yang meningkat.** Toko yang tidak aktif selama satu jam tidak boleh kehilangan pembayaran.
- **Tandatangani setiap permintaan.** Hitung HMAC dari timestamp dan isi permintaan yang persis sama, lalu pastikan penerima menolak timestamp yang sudah terlalu lama. Ini mencegah webhook palsu dan yang dikirim ulang.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Engine mengeluarkan `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed`, dan `payment.stuck`. Masing-masing membawa jumlah pada invoice sebagai string dalam satuan zatoshi.

## Tangani viewing key dan file dompet

Viewing key tidak dapat memindahkan uang, tetapi dapat memperlihatkan semua yang masuk ke sebuah akun, secara permanen. Perlakukan viewing key seperti data pelanggan.

- **Gunakan kunci dengan cakupan paling sempit.** Incoming viewing key (UIVK) dapat melihat pembayaran yang masuk ke alamatmu. Full viewing key (UFVK) juga memperlihatkan kembalianmu dan semua yang kamu kirim ([ZIP 316](https://zips.z.cash/zip-0316)). Deteksi hanya memerlukan pembayaran masuk. [Viewing key](/zcash-tech/viewing-keys) menjelaskan apa yang diungkapkan oleh setiap kunci.
- **Lindungi `wallet.db`.** Zallet menyimpan viewing key, alamat, dan riwayat transaksi tanpa enkripsi di dalamnya. Batasi izin akses filenya, enkripsi disk, dan buat cadangannya menggunakan `zallet backup` alih-alih menyalin file saat Zallet berjalan. Enkripsi juga file cadangannya.
- **Jauhkan kunci dari semua tempat lain.** Jangan pernah mengirim viewing key ke browser, dan jangan biarkan kunci tersebut masuk ke log, pelacak kesalahan, analitik, atau tiket dukungan. Catatan pembayaran perlu dijaga dengan cara yang sama: alamat yang disandingkan dengan ID pesanan menunjukkan dengan tepat siapa membayar apa.
- **Tetapkan batas akun dengan sengaja.** Siapa pun yang memegang viewing key suatu akun dapat melihat setiap pembayaran ke semua alamat dalam akun tersebut. Jika auditor atau mitra hanya boleh melihat satu toko, berikan toko itu akun tersendiri. [Mendeteksi pembayaran terlindungi](/zcash-tech/detecting-shielded-payments) menjelaskan konsekuensi setiap desain.
- **Siapkan rencana jika kunci bocor.** Viewing key tidak dapat dicabut. Jika bocor, buat akun baru, terbitkan invoice baru dari akun tersebut, dan pindahkan seluruh dana dari akun lama. Semua yang pernah diterima akun lama tetap terlihat oleh siapa pun yang memegang kunci itu.
- **Ketahui siapa lagi yang memegangnya.** Penyedia pemrosesan pembayaran terkelola yang memegang viewing key-mu juga dapat melihat pembayaranmu. Itulah konsekuensi jika kamu tidak menjalankan node sendiri.

## Daftar periksa produksi

- [ ] Zebra dan Zallet menggunakan versi yang didukung, dengan peringatan sebelum ketinggian blok saat Zebra berhenti beroperasi karena dukungannya berakhir
- [ ] RPC hanya dapat diakses melalui localhost atau jaringan privat, dengan kredensial dari `zallet add-rpc-user`
- [ ] Satu alamat khusus Orchard untuk setiap tagihan, indeksnya disimpan, dan ID pesanan unik
- [ ] Jumlah disimpan sebagai bilangan bulat dalam zatoshi di semua tempat, termasuk webhook
- [ ] Deteksi melalui `z_listtransactions`, dengan `getwalletstatus` sebagai syarat
- [ ] Jumlah konfirmasi ditentukan berdasarkan nilai pesanan. Tidak ada barang yang dikirim tanpa konfirmasi
- [ ] Hash blok disimpan dan diperiksa terhadap node milikmu sendiri
- [ ] Alur pengembalian dana untuk pembayaran parsial, ganda, terlambat, dan kedaluwarsa
- [ ] Webhook ditandatangani, dicoba ulang, dan dideduplikasi berdasarkan ID peristiwa
- [ ] Spending key tidak disimpan di server pembayaran, serta basis data dompet dan cadangannya dilindungi
- [ ] Batas waktu untuk pembayaran yang tetap belum masuk ke blok hasil penambangan
- [ ] Peringatan untuk: sinkronisasi terlewat selama lebih dari beberapa menit, node berhenti atau tertinggal, `payment_reversed`, `payment.stuck`, pengembalian dana yang harus dilakukan
- [ ] Satu pembayaran uji coba di testnet, dan satu pembayaran kecil di Mainnet, sebelum menerima pesanan sungguhan

## Uji sistemnya

Kode pendamping berjalan di Node.js 24 tanpa dependensi: `npm test`. Rangkaian pengujiannya menggunakan chain simulasi yang dapat menghasilkan blok dan mengalami reorg, serta dompet simulasi yang membaca dari chain tersebut seperti yang dilakukan Zallet. Rangkaian ini menguji ulang setiap baris dalam tabel kasus khusus, ditambah reorg dangkal dan dalam, dompet yang tertinggal atau berada di cabang lain, daftar yang kadang gagal ditampilkan, pembayaran yang tetap belum masuk ke blok hasil penambangan, baris RPC duplikat, checkout serentak, dan percobaan ulang webhook. Untuk memeriksa pengujiannya sendiri, setiap mekanisme perlindungan dalam engine dinonaktifkan secara bergantian, dan setiap perubahan tersebut menyebabkan setidaknya satu pengujian gagal.

Adapter Zallet diuji terhadap server HTTP lokal yang memberikan respons dengan struktur seperti dalam sumber Zallet v0.1.0-beta.5. Pengujian tersebut memeriksa penguraian dan penyaringan data, bukan dompet sungguhan. Sebelum mulai beroperasi, jalankan layanan dengan Zallet di testnet dan kirimkan pembayaran sungguhan: satu pembayaran penuh, satu parsial, satu ganda, dan satu terlambat.

## Halaman terkait

- [Mendeteksi pembayaran terlindungi](/zcash-tech/detecting-shielded-payments): cara kerja dekripsi percobaan, biaya pemindaian, dan cara memilih rancangan akun
- [Zallet](/zcash-tech/zallet) dan referensi ringkas [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Panduan migrasi: zcashd ke Zebrad dan Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Viewing key](/zcash-tech/viewing-keys)
- [URI permintaan pembayaran](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [turnstile](/zcash-tech/the-turnstile), dan [NU8](/zcash-tech/nu8)
- [BTCPay Server plugin Zcash](/guides/btcpayserver-zcash-plugin) dan [pemroses pembayaran](/using-zcash/payment-processors), jika kamu memilih untuk tidak membangunnya sendiri

## Referensi

- [ZIP 203: kedaluwarsa transaksi](https://zips.z.cash/zip-0203)
- [ZIP 218: target interval antarblok 25 detik](https://zips.z.cash/zip-0218)
- [ZIP 219: menonaktifkan penambahan nilai baru ke pool nilai chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: praktik terbaik untuk implementasi dompet](https://zips.z.cash/zip-0315)
- [ZIP 302: format standar bidang memo](https://zips.z.cash/zip-0302)
- [ZIP 316: alamat terpadu dan viewing key terpadu](https://zips.z.cash/zip-0316)
- [ZIP 317: mekanisme biaya transfer proporsional](https://zips.z.cash/zip-0317)
- [ZIP 318: migrasi dari Orchard ke Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URI permintaan pembayaran](https://zips.z.cash/zip-0321)
- [ZIP 326: dampak NU6.3 terhadap dompet](https://zips.z.cash/zip-0326)
- [ZIP 2005: kemungkinan pemulihan Ironwood dengan komputasi kuantum](https://zips.z.cash/zip-2005)
- [Zallet kode sumber](https://github.com/zcash/zallet) dan [Zallet buku](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
