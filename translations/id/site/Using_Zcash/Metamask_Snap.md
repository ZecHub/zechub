# MetaMask Zcash Snap Panduan Integrasi

Gunakan ZEC pribadi dan terlindungi dari dalam MetaMask. Zcash Snap, yang dibuat oleh ChainSafe, diaudit oleh Hacken, dan tercantum di Direktori Snaps resmi MetaMask, menambahkan akun Zcash ke dompet yang sudah kamu miliki. Kamu tidak memerlukan software Zcash terpisah.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Cara menggunakan ZEC di Metamask"></iframe>
</div>

## Sebelum memulai

- **MetaMask di desktop.** Ekstensi untuk Chrome, Edge, atau Firefox, dengan [versi terbaru](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) agar Snaps didukung.
- **Frasa pemulihan yang sudah dicadangkan.** Snap menurunkan kunci Zcash dari akun MetaMask kamu.
- **Koneksi yang stabil.** Dompet perlu disinkronkan dengan jaringan Zcash.
- **Dana.** ETH untuk ditukar dengan ZEC, atau ZEC yang ditarik dari exchange.

> **Lindungi frasa pemulihanmu.** Frasa ini mengendalikan ETH dan ZEC kamu.

## 1. Instal Zcash Snap

1. Buka [MetaMask Direktori Snaps](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Cari **Zcash Dompet Terlindungi** (juga tercantum sebagai **WebZjs Zcash Snap**) yang diterbitkan oleh ChainSafe.
3. Klik **Tambahkan ke MetaMask**.
4. Tinjau dan setujui izin berikut: **Kelola akun Zcash** dan **Simpan data di perangkatmu**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Tambahkan jaringan (opsional)

Menambahkan jaringan bersifat opsional. Ini memberikan detail jaringan dan tautan penjelajah bagi MetaMask. Di MetaMask, pilih **Tambahkan jaringan** dan masukkan nilai di bawah ini.

**BNB Smart Chain**

| Kolom | Nilai |
| --- | --- |
| Nama | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID Chain | 56 |
| Simbol | BNB |
| Penjelajah blok | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Mainnet Zcash**

| Kolom | Nilai |
| --- | --- |
| Nama | Mainnet Zcash |
| URL RPC | `https://zjs.zec.rocks` |
| Simbol | ZEC |

`https://zjs.zec.rocks` adalah server lightwalletd yang kompatibel dengan WebZjs (gRPC-web), yang dijalankan oleh zec.rocks (@emersonian). Untuk testnet, gunakan `https://zjs.zec.rocks/testnet`. Jika kamu meng-host dompet web WebZjs sendiri, tetapkan nilai ini sebagai `LIGHTWALLETD_PROXY`.

## 3. Hubungkan ke dompet WebZjs

1. Buka [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Klik **Hubungkan MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Setujui koneksi di MetaMask.
4. Tinjau ringkasan akunmu, yang menampilkan Alamat Terpadu dan alamat Transparan.
5. Tunggu hingga sinkronisasi selesai sebelum menggunakan dompet.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Isi saldo dompetmu

- **Tukar ETH dengan ZEC.** Gunakan layanan seperti LeoDex dan kirim ZEC ke alamat terlindungimu.
- **Tarik dari exchange.** Kirim ZEC yang kamu beli ke alamat terlindungi WebZjs milikmu.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Tetap terlindungi.** Gunakan alamat terlindungimu untuk privasi penuh.

## 5. Kirim dan terima ZEC

1. Di WebZjs, buka **Transfer Saldo**.
2. Masukkan **alamat penerima terlindungi** dan **jumlahnya**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Konfirmasikan transaksi dengan menandatanganinya di MetaMask.

Dana yang diterima akan muncul di WebZjs setelah transaksi dikonfirmasi.

## 6. Verifikasi dan atasi masalah

MetaMask tidak mencantumkan ZEC secara langsung, jadi periksa **WebZjs** untuk melihat saldo terbarumu. Jika terjadi masalah:

- Pastikan kamu menginstal ChainSafe Snap resmi.
- Periksa apakah pengaturan jaringanmu sudah benar.
- Periksa apakah format alamatnya sudah benar.
- Hubungkan kembali dengan **Hubungkan Snap** jika diperlukan.

> **Tips keamanan.** Instal hanya ChainSafe Snap yang telah diaudit, dan tinjau izinnya sebelum menyetujuinya.

## 7. Periksa komponen alamatmu

1. Buka bagian **Terima**. Alamat Terpadu ditampilkan secara default.
2. Salin alamat tersebut dan tempelkan ke bilah pencarian [ZecBlock](https://zecblock.com).
3. Penjelajah mencantumkan setiap komponen Alamat Terpadu: alamat **Orchard**, **Sapling**, dan **Transparan**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Hal yang perlu diketahui

- Proof terlindungi dapat memerlukan sedikit waktu. WebAssembly menjalankan komputasi di browser kamu.
- Pemulihan mudah dilakukan: instal MetaMask dan Snap, lalu impor frasa pemulihan yang sudah kamu miliki.
- Snap secara default menggunakan ZEC terlindungi. Alamat transparan bukan fokusnya.
- Gunakan [zecblock.com](https://zecblock.com) untuk mengonfirmasi transaksi.
