# Zero to Zero Knowledge: Transaksi Transparan vs Terlindungi & Alamat Terpadu

**Seri:** Zero to Zero Knowledge

Jika Anda baru pertama kali mempelajari Zcash, Anda akan menemukan bahwa tersedia dua jenis transaksi: **Transparan** dan **Terlindungi**.  

Hari ini kita mempelajarinya & membahas salah satu fitur baru dalam ekosistem #Zcash, **Alamat Terpadu**.

---

## Transaksi Transparan vs Terlindungi

- **Transaksi Transparan** menggunakan **t-addresses** (dikodekan dengan Base58). Semuanya terlihat secara publik - sama seperti Bitcoin.  
- **Transaksi Terlindungi** menggunakan alamat yang dikodekan untuk pool **Sapling** atau **Orchard**. Alamat ini menyembunyikan pengirim, penerima, dan jumlah menggunakan proof zero-knowledge.

**Transaksi Terlindungi** merujuk pada setiap transaksi dengan alamat yang dikodekan untuk pool Sapling/Orchard.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

**Alamat Terpadu (UA)** dirancang untuk **menyatukan** transaksi terlindungi atau transparan ke dalam satu alamat.

---

## Jenis Alamat di Zcash

Terdapat 3 jenis alamat yang digunakan:

1. **(T) Transparan** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Alamat Terpadu** – Bech32m  

Jumlah karakter (dan karenanya ukuran kode QR) bertambah pada setiap jenis.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Cara Kerja Alamat Terpadu

Alamat dan kunci dikodekan sebagai urutan byte (**Pengodean Mentah**).  
Sebuah **Pengodean Penerima** mencakup semua informasi yang diperlukan untuk mentransfer aset menggunakan protokol tertentu.

Pengodean mentah dari Alamat Terpadu adalah gabungan pengodean (typecode, length, addr) dari penerima:

- UA: `0x03`  
- Sapling: `0x02`  
- Transparan: `0x01`  

**Penting**: Harus ada **setidaknya satu alamat pembayaran terlindungi** di setiap UA. (Alamat Sprout tidak lagi didukung setelah upgrade Canopy.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Spesifikasi lengkap: **[ZIP-316: Alamat Terpadu](https://zips.z.cash/zip-0316)**

---

## Manfaat Alamat Terpadu

- **Lebih mudah bagi exchange** - Kini mereka dapat mendukung deposit/penarikan terlindungi dengan lebih aman.  
- **Tahan masa depan** - Pool terlindungi baru dapat ditambahkan tanpa merusak dompet.  
- **Terlindungi secara Default** - Setiap UA berisi setidaknya satu alamat terlindungi, sehingga privasi selalu tersedia.

Ini adalah perubahan mendasar yang sudah membantu lebih banyak ZEC berpindah ke pool terlindungi.

---

## Transaksi & Aksi Orchard

Orchard memperkenalkan konsep baru yang disebut **Aksi**:

- Aksi mengurangi kebocoran metadata dengan menggunakan **satu anchor** untuk semua Aksi dalam sebuah transaksi.  
- Aksi menggabungkan field dari (V4) Spend + Output menjadi satu value commitment.  
- Hal ini memungkinkan optimasi performa pada sistem proof Halo2.

Daira menjelaskan posisi Anchor (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Keseimbangan Nilai & Privasi

Dalam beberapa kasus (misalnya transaksi lintas-pool), jumlah dapat terlihat oleh pengamat luar. Namun, `valueBalanceSapling` dan `valueBalanceOrchard` menggunakan **homomorphic commitments** untuk membuktikan total ZEC dalam pool terlindungi dan mencegah pemalsuan.

Baca selengkapnya: [ZIP 209: Melarang Saldo Pool Nilai Chain di Luar Rentang](https://zips.z.cash/zip-0209)

---

## Melihat Pratinjau Hal yang Diungkapkan oleh Transaksi

Ketika thread ini ditulis, tim ECC saat itu (kini ZODL, Open Development Lab Zcash, yang dompet Zashi-nya kini adalah Zodl) merencanakan metode RPC `zcashd` baru yang memungkinkan pengguna melihat pratinjau transaksi yang diusulkan dan menerima atau menolaknya berdasarkan karakteristik privasinya. Dalam praktiknya, `zcashd` memperoleh argumen `privacyPolicy` pada [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), yang menolak setiap pengiriman yang akan mengungkapkan lebih banyak daripada yang diizinkan oleh kebijakan (default-nya adalah `FullPrivacy`). `zcashd` sendiri mencapai [akhir masa pakainya](https://zcash.github.io/zcash/user/end-of-life.html) pada 18 Juli 2026 dan tidak lagi berjalan.

Dompet penggantinya, [Zallet](https://github.com/zcash/zallet) (dalam beta), mempertahankan nilai kebijakan yang sama. Referensi RPC [-nya](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) juga menjelaskan `pczt_create`, yang membangun transaksi dan melaporkan kebijakan privasi minimum yang dibutuhkannya, serta `pczt_sign`, yang hanya menandatangani setelah pemanggil mengakui kebijakan tersebut. Bersama-sama, keduanya memberikan alur pratinjau-lalu-terima yang dijelaskan thread tersebut.

---

## Rekomendasi

Thread ini awalnya mengarahkan ke **YWallet**, untuk rencana transaksi yang ditampilkannya sebelum Anda menekan kirim. YWallet tidak lagi dipelihara dan tidak akan diperbarui untuk Ironwood, sehingga tidak lagi dapat mengikuti chain. Pilih dompet yang dipelihara dari halaman [Dompet](https://zechub.wiki/wallets) sebagai gantinya, dan utamakan yang memberi tahu Anda hal yang akan diungkapkan transaksi sebelum dikirim.

Artikel bagus tentang privasi transaksi: https://medium.com/@hanh.huynh/

---

**Thread Asli oleh ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Halaman ini dikompilasi dari thread Zero to Zero Knowledge asli untuk wiki ZecHub.*
