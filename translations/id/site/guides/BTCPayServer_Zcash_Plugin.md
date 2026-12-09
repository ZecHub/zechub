<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server dengan Dukungan Zcash: Panduan Instalasi dan Integrasi Lengkap

BTCPay Server memungkinkan merchant membuat invoice dan menerima ZEC langsung ke dompet yang mereka kendalikan. Plugin Zcash menghubungkan setiap toko ke akun penerima terpisah melalui viewing key, sehingga server pembayaran dapat mendeteksi pembayaran tanpa menyimpan key yang diperlukan untuk membelanjakannya.

Panduan ini membahas **plugin Zcash 2.0.0**, yang dirilis pada **30 November 2026**, serta deployment Docker resmi. Versi 2.0 menambahkan beberapa dompet toko, backend Zkool GraphQL, dan notifikasi mempool. Versi minimum BTCPay Server yang dinyatakan adalah **2.3.7**. Lihat [catatan rilis](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) dan [persyaratan plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Sudah menerima ZEC dengan plugin yang lebih lama? Baca [Memutakhirkan toko yang sudah ada](#upgrading-an-existing-store) sebelum mengubah plugin atau layanan dompet. Dompet global lama tidak otomatis dikonversi menjadi dompet toko yang independen.

<a id="table-of-contents"></a>

## Daftar Isi

- [Privasi dan kendali dana](#privacy-and-control-of-funds)
- [Menginstal BTCPay Server dengan Zcash](#installing-btcpay-server-with-zcash)
- [Memilih koneksi lightwalletd](#choosing-a-lightwalletd-connection)
- [Menghubungkan dompet toko](#connecting-a-store-wallet)
- [Memutakhirkan toko yang sudah ada](#upgrading-an-existing-store)
- [Menguji pembayaran](#testing-a-payment)
- [Menghubungkan situs web kamu](#connecting-your-website)
- [Hosting di rumah](#hosting-at-home)
- [Dokumentasi](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Privasi dan kendali dana (Zcash payment)

Pembayaran Zcash yang sepenuhnya terlindungi (Zcash payment) menyembunyikan pengirim, penerima, dan jumlah yang ditransfer dari pengamat blockchain publik. Transaksi tetap ada di blockchain, dan informasi seperti biayanya tetap bersifat publik. Pembayaran yang melibatkan alamat transparan mengungkapkan informasi pada sisi transparan tersebut. Lihat [Anatomi transaksi Zcash](https://zodl.com/anatomy-of-zcash/).

Perlindungan tidak menghapus informasi yang diberikan pelanggan kepada toko. Merchant tetap mengetahui detail pesanan dan pembayaran; server checkout serta layanan apa pun yang menangani lalu lintas webnya juga memiliki visibilitas masing-masing. Lindungi catatan pelanggan serta data pembayaran.

<a id="how-btcpay-server-works"></a>

Dalam plugin 2.0, alur pembayaran adalah:

1. Situs web kamu meminta BTCPay Server untuk membuat invoice.
2. Plugin meminta alamat penerima dari akun Zkool watch-only milik toko.
3. Zkool memindai data Zcash yang disediakan oleh layanan `lightwalletd` publik atau yang kamu host sendiri.
4. BTCPay melacak pembayaran dan memperbarui invoice sesuai pengaturan konfirmasinya.
5. Situs web kamu menerima notifikasi atau memeriksa invoice melalui API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Pisahkan dompet untuk membelanjakan dana dan frasa pemulihannya dari server. Impor hanya **Unified Full Viewing Key (UFVK)** ke BTCPay. Viewing key mengungkapkan informasi dompet tetapi tidak dapat mengizinkan pengeluaran. Key ini tetap sensitif: siapa pun yang mendapatkannya dapat memeriksa aktivitas yang dicakupnya.

Setiap toko memerlukan akun Zcash tersendiri. Beberapa toko dapat berbagi layanan Zkool milik host, tetapi administrator host dapat melihat informasi pembayaran mereka. Ini adalah pemisahan antara akun toko dalam layanan bersama, bukan kerahasiaan dari operator server. [README plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) menjelaskan pengaturan ini.

Menyimpan spending key di luar server melindungi dana yang ada agar tidak dapat dibelanjakan dengan viewing key yang dicuri. Hal ini tidak membuat checkout yang disusupi menjadi tidak berbahaya: penyerang yang mengendalikan situs web dapat mengganti alamat yang ditampilkan kepada pelanggan di masa mendatang.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Menginstal BTCPay Server dengan Zcash

### Menyiapkan host

Gunakan host Linux yang didukung, akses shell administratif, domain, dan penyimpanan persisten untuk database BTCPay serta data dompet. Gunakan rilis BTCPay terkini yang kompatibel dengan plugin. Untuk pengaturan HTTPS publik di bawah ini, arahkan domain ke host dan ikuti persyaratan port serta firewall BTCPay. Ikuti [instruksi deployment Docker resmi](https://docs.btcpayserver.org/Docker/installation/) untuk prasyarat sistem operasi dan instalasi Docker.

Konfigurasi Zcash default menggunakan layanan `lightwalletd` publik dan tidak mengunduh node Zcash penuh. Menjalankan node Zebra sendiri memerlukan memori dan ruang disk yang jauh lebih besar; gunakan [persyaratan Zebra terkini](https://zebra.zfnd.org/user/requirements.html) saat menentukan kapasitas host tersebut.

### Menginstal server baru

Jalankan perintah berikut di shell administratif yang dijelaskan oleh instruksi Docker BTCPay. Ganti `btcpay.example.com` dengan domain kamu:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Contoh ini mengaktifkan ZEC. Untuk menerima Bitcoin juga, jalankan `export BTCPAYGEN_CRYPTO2="btc"` sebelum menjalankan setup dan siapkan kapasitas untuk node tambahan. Pada instalasi yang sudah ada, pertahankan mata uang yang diaktifkan dan pengaturan lainnya; tambahkan ZEC pada slot `BTCPAYGEN_CRYPTO` yang belum digunakan.

Gunakan **repository `btcpayserver/btcpayserver-docker` resmi**. Fragmen [Zcash terkini](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) menjalankan Zkool GraphQL. Instruksi lama yang menggunakan branch `feat/zec` dari fork `btcpay-zcash` menjelaskan backend dompet sebelumnya.

Buka alamat HTTPS kamu dan segera daftarkan akun pertama; akun tersebut menjadi administrator server. Buat toko, lalu buka **Plugins → Plugin Directory** dan instal **Zcash**. Pastikan paket yang dipilih adalah **2.0.0**, sebagaimana tercantum dalam [entri direktori plugin](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), lalu mulai ulang BTCPay saat diminta. Periksa hasilnya di **Plugins → Installed Plugins**.

### Memeriksa layanan dompet

Fragmen Docker terkini menyediakan pengaturan BTCPay berikut:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Endpoint GraphQL adalah layanan manajemen dompet, bukan endpoint checkout publik. Fragmen default mengizinkan akses tanpa autentikasi di dalam jaringan Docker dan tidak memublikasikan port 8000 ke host. Batasi akses hanya untuk layanan tepercaya. Gunakan database penerima khusus; jangan hubungkan layanan dompet untuk membelanjakan dana.

Untuk layanan Zkool yang dikelola secara terpisah dan diautentikasi dengan JWT, plugin mendukung `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Lindungi koneksi dan kelola masa berlaku token sebagaimana dijelaskan dalam [referensi konfigurasi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Memilih koneksi lightwalletd

### Menggunakan layanan publik default

Fragmen `zcash` standar memulai Zkool dengan `--lwd-url https://zec.rocks:443`. Tidak diperlukan fragmen tambahan. Ketersediaan dan sinkronisasi bergantung pada layanan tersebut serta host kamu sendiri.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Menghubungkan ke layanan lain

Salin fragmen Zcash terkini sebelum menyesuaikannya:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Dalam `zcash-external.custom.yml`, ubah URL tepat setelah `--lwd-url` menjadi endpoint `lightwalletd` pilihan kamu. Pertahankan layanan Zkool, volume, dan pengaturan GraphQL BTCPay dalam file tersebut. Gunakan TLS untuk koneksi melalui jaringan publik.

Untuk deployment yang selain itu tidak disesuaikan, pilih dengan:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Jika kamu sudah menggunakan fragmen opsional lain, pertahankan fragmen tersebut dalam daftar yang dipisahkan titik koma dan hapus pilihan Zcash yang bertentangan. Entri `.env` bernama `ZCASH_LIGHTWALLETD` tidak mengubah endpoint dalam fragmen saat ini.

<a id="running-your-own-zcash-full-node"></a>

### Menjalankan node sendiri

Deployment resmi juga menyertakan [fragmen full node Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) yang berisi Zebra, `lightwalletd`, dan Zkool. Tinjau image, kebutuhan sumber daya, dan konfigurasinya saat ini sebelum mengaktifkannya. Dalam konfigurasi tanpa fragmen opsional lain, pilih dengan:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Pertahankan pilihan fragmen yang tidak terkait pada host yang sudah ada. Tunggu hingga node dan dompet penerima selesai sinkron sebelum menerima pembayaran. Jaga RPC node, `lightwalletd`, dan antarmuka manajemen dompet tetap privat; koneksi lokal bawaan tidak terenkripsi. Jika kamu mengekspos `lightwalletd` di luar jaringan host tepercaya, ikuti [panduan produksi](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Menghubungkan dompet toko

1. Dalam dompet untuk membelanjakan dana, buat akun penerima terpisah untuk toko ini dan cadangkan informasi pemulihannya. Gunakan dompet yang dapat mengekspor **UFVK** untuk akun tersebut.
2. Pilih toko yang benar di BTCPay, lalu buka **Wallets → ZEC**. Mengimpor key memerlukan izin untuk mengubah toko.
3. Tempel UFVK. UFVK mainnet dimulai dengan `uview1`. Jangan masukkan frasa pemulihan, spending key, alamat pembayaran biasa, atau viewing key Sapling mandiri lama.
4. Jika kamu memberikan **Birth Height**, gunakan tinggi blok pada atau sebelum aktivitas pertama akun tersebut. Untuk akun yang baru dibuat, catat tinggi chain sebelum menerima pembayaran pertamanya. Untuk akun yang sudah ada, gunakan birthday aslinya atau tinggi yang lebih awal agar pembayaran sebelumnya disertakan dalam pemindaian.
5. Klik **Add account** untuk mengimpor key. Setelah akun penerima ditampilkan, pilih **Enabled**, pilih kebijakan konfirmasi, lalu klik **Save**. Tunggu sinkronisasi sebelum menerbitkan invoice pelanggan.

Misalnya, dalam Zkool, buka akun toko, pilih **Backup** dari menu akun, lalu pilih **Full** pada halaman **Viewing Keys**. Salin unified full viewing key, bukan key khusus incoming. Lihat [instruksi ekspor key Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Plugin memeriksa bahwa akun penerima milik toko ini dan menolak receiving key yang tumpang tindih dan sudah ditetapkan di tempat lain. Gunakan akun terpisah untuk toko independen. Lihat [implementasi penyiapan dompet](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Versi 2.0 dapat mendeteksi pembayaran sebelum ditambang. Pengaturan ZEC mencakup opsi **Zero Confirmation**, opsi pembayaran terkonfirmasi, dan ambang konfirmasi kustom. Untuk pengaturan yang menunggu penambangan, pilih **At Least One** atau ambang yang lebih tinggi. Penyelesaian tanpa konfirmasi berarti menerima pembayaran sebelum dimasukkan ke dalam blok; aktifkan hanya jika sesuai dengan kebijakan pemenuhan kamu.

## Memutakhirkan toko yang sudah ada

[Catatan rilis 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) menginstruksikan operator yang sudah ada untuk menonaktifkan pembayaran ZEC, membiarkan invoice yang ada kedaluwarsa, dan beralih ke dompet serta viewing key baru. [Dokumentasi migrasi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) membedakan instalasi `walletd` lama dari toko yang sudah menggunakan Zkool.

Untuk instalasi lama:

1. Hentikan pembuatan invoice ZEC baru. Biarkan invoice yang belum selesai diselesaikan atau kedaluwarsa, lalu rekonsiliasi pembayarannya.
2. Cadangkan database PostgreSQL BTCPay dan data dompet yang cocok secara bersamaan. Simpan dompet lama dan cadangan spending key-nya untuk pembayaran terlambat. Uji pemutakhiran pada salinan yang dipulihkan.
3. Perbarui plugin ke **2.0.0** dan jalankan `btcpay-update.sh` dalam deployment Docker resmi untuk mendapatkan fragmen dompet baru. Jika kamu menggunakan fragmen kustom, perbarui konfigurasi tersebut juga.
4. Buat akun penerima baru. Jika menggunakan kembali toko BTCPay yang sudah ada, hapus konfigurasi ZEC lamanya seperti dijelaskan di bawah sebelum mengimpor UFVK baru di **Wallets → ZEC**.
5. Uji invoice baru, lalu terbitkan invoice pengganti untuk pesanan yang belum dibayar dan buka kembali checkout ZEC.

Untuk menggunakan kembali toko yang masih memiliki konfigurasi ZEC lama, operasi Greenfield yang didokumentasikan adalah `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Gunakan setelah menyelesaikan persiapan peralihan, lalu impor key baru. Operasi ini menghapus pengaturan metode pembayaran toko sambil mempertahankan riwayat invoice. Ini adalah tindakan migrasi, bukan langkah instalasi biasa.

Pembayaran yang dikirim ke alamat lama tetap masuk ke dompet sebelumnya. Rekonsiliasi di sana; pemutakhiran plugin tidak mengalihkan alamat lama atau mentransfer dana.

Untuk toko yang sudah menggunakan backend Zkool prarilis, ikuti instruksi terpisah dalam README: pertahankan database penerima serta identitas toko/akun. Impor yang terverifikasi dapat mempertahankan alamatnya, sedangkan nomor dan label akun lama saja tidak cukup untuk membuktikan bahwa akun tersebut diimpor sebagai watch-only. Pulihkan database, data dompet, dan plugin yang cocok secara bersamaan jika kamu melakukan rollback.

<a id="test-your-zec-payment-flow"></a>

## Menguji pembayaran

Buat invoice kecil di **ZEC** dan bayar dari dompet lain. Periksa jumlah dan alamat, pembayaran yang ditampilkan dalam dompet penerima, serta status akhir invoice BTCPay.

Dengan kebijakan pembayaran terkonfirmasi, invoice biasanya berpindah dari **New** ke **Processing** saat pembayaran terdeteksi, lalu ke **Settled** saat ambang konfirmasi yang diperlukan tercapai. Animasi checkout visual bukan pengganti untuk memeriksa status invoice. Jika penyelesaian tanpa konfirmasi diaktifkan, **Settled** sendiri tidak membuktikan bahwa pembayaran telah dimasukkan ke dalam blok.

Sebelum menghubungkan pesanan pelanggan, periksa juga cara integrasi kamu menangani invoice kedaluwarsa, pembayaran sebagian, dan notifikasi duplikat. Cocokkan pesanan dengan invoice-nya dan periksa pengecualian pembayaran sebelum pemenuhan. Lihat [dokumentasi invoice BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Menghubungkan situs web kamu

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Buat API key dengan cakupan toko yang dapat membuat dan melihat invoice. Simpan di backend kamu. Jangan letakkan dalam JavaScript browser atau halaman publik. Tambahkan izin lain hanya jika integrasi memerlukannya.

<a id="example-creating-an-invoice-via-api"></a>

Kirim permintaan invoice ke:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Contoh:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` adalah pengenal metode pembayaran plugin. Respons mencakup **`id`** dan **`checkoutLink`**. Simpan ID invoice terhadap pesanan dan arahkan pelanggan ke tautan checkout tersebut. Buat invoice baru untuk setiap pesanan baru; jangan gunakan satu invoice yang sudah selesai atau kedaluwarsa sebagai tombol pembayaran permanen. Lihat [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Notifikasi pembayaran

Tambahkan webhook dalam pengaturan toko agar backend kamu menerima peristiwa invoice. Integrasi polling yang andal juga dapat membaca status invoice melalui API.

Untuk integrasi webhook:

- Verifikasi header `BTCPay-Sig` menggunakan secret webhook dan `HMAC-SHA256` dari isi permintaan asli.
- Tangani pengiriman berulang tanpa memenuhi pesanan dua kali.
- Gunakan `InvoiceSettled` dan verifikasi invoice, pesanan yang diharapkan, jumlah, mata uang, serta pengecualian pembayaran sebelum pemenuhan. Peristiwa deteksi saja tidak cukup.
- Pisahkan pemrosesan pembayaran dari pengalihan browser; pelanggan dapat menutup halaman checkout.

[Panduan integrasi Greenfield](https://docs.btcpayserver.org/Developers/api/) membahas peristiwa invoice dan penanganan webhook.

<a id="cms-integration"></a>

### WooCommerce

Gunakan integrasi **BTCPay Server untuk WooCommerce V2** yang dikelola. Dalam WordPress, buka **WooCommerce → Settings → BTCPay Settings** dan ikuti wizard koneksinya. Alur otorisasi membuat API key dan webhook yang diperlukan oleh integrasi. Kemudian aktifkan gateway di **WooCommerce → Settings → Payments**.

Aktifkan ZEC di toko BTCPay yang terhubung, lalu buat pesanan uji dan verifikasi bahwa pembayaran mengubah status pesanan WooCommerce sebagaimana dimaksud. Ikuti [panduan resmi WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Tombol dan toko sederhana

Untuk situs web statis atau halaman donasi, gunakan **Pay Button** BTCPay yang dihasilkan atau aplikasi **Point of Sale**. Keduanya membuat invoice untuk pembayaran. Untuk tombol, buka **Plugins → Pay Button**, aktifkan pembuatan invoice publik untuk toko sesuai instruksi, lalu salin formulir yang dihasilkan. Uji tombol atau tautan aplikasi dengan ZEC yang diaktifkan di toko.

Tautan `/i/{invoiceId}` biasa terkait dengan satu invoice. Tautan tersebut dapat dikirim kepada pelanggan untuk pembayaran itu, tetapi bukan checkout yang dapat digunakan kembali untuk setiap pengunjung. Lihat [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) dan [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Hosting di rumah

BTCPay dapat berjalan pada server rumah jika tetap tersedia saat pelanggan membayar. Tunnel Cloudflare dapat membuat antarmuka web dapat dijangkau tanpa port forwarding masuk. Ikuti [instruksi Tunnel Cloudflare BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) untuk deployment yang sesuai dengan stack Docker.

Untuk tunnel yang dikelola secara manual, `cloudflared tunnel login` membuat sertifikat akun; `cloudflared tunnel create` membuat file kredensial `<UUID>.json` tunnel. Gunakan jalur file aktual tersebut dalam konfigurasi dan buat rute DNS secara eksplisit. Keduanya merupakan kredensial dan langkah yang berbeda; lihat Cloudflarepanduan tunnel lokal [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare menjadi perantara untuk lalu lintas HTTPS situs web. Tunnel dapat menyembunyikan alamat asal dari pengunjung biasa, tetapi tidak membuat checkout anonim bagi Cloudflare. Ekspos antarmuka web BTCPay melalui tunnel, bukan endpoint Zkool GraphQL atau RPC node.

<a id="conclusion"></a>
<a id="resources"></a>

## Dokumentasi

- [Rilis plugin Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Konfigurasi dan migrasi plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Deployment Docker BTCPay resmi](https://github.com/btcpayserver/btcpayserver-docker)
- [Fragmen Zcash Docker terkini](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Referensi Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Pencadangan dan pemulihan BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
