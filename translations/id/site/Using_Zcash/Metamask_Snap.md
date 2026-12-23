<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Panduan Integrasi MetaMask Zcash Snap

> Simpan dan kirim ZEC terlindungi dari ekstensi browser MetaMask, menggunakan Zcash Snap milik ChainSafe dan dompet web WebZjs.

## Ringkasan

* ChainSafe Zcash Snap menambahkan ZEC terlindungi ke MetaMask di desktop (Chrome, Edge, Firefox). Kamu tidak memerlukan software Zcash terpisah.
* Kunci Zcash kamu diturunkan dari frasa pemulihan MetaMask. Satu frasa itu kini melindungi ETH dan ZEC kamu.
* Kamu mengelola ZEC melalui dompet WebZjs di webzjs.red.dev, bukan di daftar aset MetaMask sendiri.
* Akun kamu mendapatkan alamat terpadu, sehingga pengirim membayar kamu melalui pool paling privat yang mereka dukung.
* Danai dengan melakukan swap (misalnya ETH ke ZEC) atau menarik ZEC dari exchange ke alamat terlindungi kamu.
* Pemulihan: instal ulang MetaMask dan Snap, lalu impor frasa pemulihan yang sudah kamu miliki.

## Penjelasan Inti

MetaMask Snap adalah add-on kecil dalam lingkungan terisolasi yang mengajarkan blockchain baru kepada MetaMask. Zcash Snap, yang dibuat oleh ChainSafe dan diaudit oleh Hacken, memungkinkan MetaMask menurunkan kunci Zcash dari frasa pemulihan yang sudah kamu miliki dan menandatangani transaksi Zcash.

MetaMask sendiri tidak menampilkan saldo ZEC. Sebagai gantinya, dompet web WebZjs terhubung ke Snap, menyinkronkan data dengan jaringan Zcash melalui server lightwalletd, lalu menampilkan alamat dan saldo kamu. Proof terlindungi dihitung di browser kamu dengan WebAssembly, sehingga pengiriman bisa memerlukan waktu sejenak.

Langkah-langkah di bawah ini mencakup cara memasang Snap, menghubungkan WebZjs, mendanai dompet, mengirim dan menerima, serta memeriksa bagian-bagian alamat terpadu kamu.

## Panduan Lengkap

Untuk panduan lengkap beserta penjelasan visual, tonton panduan [**YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw) ini:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Cara menggunakan ZEC di MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask kini mendukung **Zcash terlindungi (ZEC)** melalui **ChainSafe Zcash Snap**, sehingga kamu dapat mengirim, menerima, dan mengelola ZEC privat langsung di dompet browser. Diaudit oleh **Hacken** dan tercantum di **Direktori Snaps resmi MetaMask**, fitur ini **tidak memerlukan software Zcash terpisah** - cukup MetaMask dan Snap.

---

## **Prasyarat**


> Ekstensi [**MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (khusus desktop) - Chrome, Edge, atau Firefox.
> Akun MetaMask - Frasa pemulihan harus diamankan; Snap menurunkan kunci Zcash darinya.  
> Koneksi internet stabil - Untuk menyinkronkan data dengan jaringan Zcash.  
> Dana - ETH untuk di-swap menjadi ZEC atau ZEC dari exchange.

> **Tips:** Lindungi frasa pemulihan MetaMask kamu - frasa ini mengendalikan ETH dan ZEC.

---

## **1. Instal Zcash Snap**

1. Buka **Direktori Snaps MetaMask**[](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Cari **"Zcash WebZjs Wallet"**[](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) atau **"WebZjs Zcash Snap"**[](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Klik **Instal/Tambahkan ke MetaMask**.
4. Setujui izin seperti:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Tidak Perlu Menambahkan Jaringan**

Kamu tidak perlu menambahkan jaringan Zcash di MetaMask. Formulir **Add Network** milik MetaMask hanya menerima endpoint RPC bergaya Ethereum (EVM) dan memeriksa chain ID masing-masing. Zcash tidak memiliki keduanya, sehingga server Zcash ditolak dengan pesan "Could not fetch chain ID. Is your RPC URL correct?". Snap dan dompet WebZjs terhubung ke Zcash secara otomatis.

Dompet WebZjs mengakses Zcash melalui `https://zjs.zec.rocks/mainnet`, server lightwalletd yang kompatibel dengan WebZjs (gRPC-web) dan dijalankan oleh [zec.rocks](https://zec.rocks) (@emersonian). Untuk testnet, gunakan `https://zjs.zec.rocks/testnet`. Jika kamu menjalankan dompet web WebZjs sendiri, tetapkan nilai ini sebagai `LIGHTWALLETD_PROXY`.

---

## **3. Hubungkan ke Dompet WebZjs**

1. Kunjungi [webzjs.red.dev](https://webzjs.red.dev), situs dompet yang tercantum untuk Snap ini di Direktori Snaps MetaMask. Situs webzjs.chainsafe.dev yang lama meminta Snap berbeda yang ditolak untuk dipasang oleh MetaMask ("The snap is not on the allowlist").  
2. Klik **Hubungkan MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Setujui koneksi.  
4. Lihat ringkasan akun Zcash kamu, termasuk:
   - Alamat terpadu dan alamat transparan

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Tunggu hingga sinkronisasi selesai.




---

## **4. Danai Dompet**

> **Swap ETH -> ZEC** - Gunakan layanan seperti **LeoDex** lalu kirim ke alamat terlindungi kamu.  
> **Penarikan dari exchange** - Tarik ZEC yang sudah dibeli ke alamat terlindungi WebZjs kamu.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Gunakan alamat terlindungi (z) untuk **privasi penuh**.

---

## **5. Kirim / Terima ZEC**

1. Di **WebZjs**, buka **Transfer Balance**.  
2. Masukkan:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Konfirmasikan transaksi di MetaMask (tandatangani transaksi).  
5. Dana yang diterima akan muncul di WebZjs setelah dikonfirmasi.

---

## **6. Verifikasi / Pemecahan Masalah**

> Periksa **WebZjs** untuk melihat saldo terbaru **(MetaMask belum mencantumkan ZEC secara langsung)**.  
> Jika terjadi masalah:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Tips Keamanan:** Pasang hanya **Zcash WebZjs Wallet Snap yang telah diaudit** dari Direktori Snaps MetaMask; tinjau izin sebelum menyetujuinya.

---

## **7. Periksa Komponen Alamat**

1. Buka bagian **Terima** - Alamat Terpadu kamu akan ditampilkan secara default.  
2. Salin Alamat Terpadu dan kunjungi [Zcash Penjelajah Blockchain](https://mainnet.zcashexplorer.app/).  
3. Tempel Alamat Terpadu kamu ke bilah pencarian.  
4. Kamu akan melihat semua komponen Alamat Terpadu, yang mencakup:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Catatan Tambahan**

> Gunakan **versi MetaMask terbaru**[](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) - rilis publik mendukung Snaps.  
> Proof terlindungi mungkin memerlukan waktu; WebAssembly menangani komputasinya di browser.  
> Pemulihannya mudah, instal MetaMask dan Snap, lalu impor seed yang sudah kamu miliki.  
> Snap menggunakan **ZEC terlindungi** secara default; alamat transparan **bukan fokusnya**.  
> Gunakan [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) untuk konfirmasi transaksi.
