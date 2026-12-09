# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Bayar Layanan AI secara Privat dengan ZEC Terlindungi

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Pemula - 10 menit
</span>


NanoGPT menerima ZEC terlindungi secara langsung, tanpa akun dan tanpa email, dan CrossPay memungkinkan kamu membayar layanan yang sama sekali tidak menerima ZEC. Panduan ini membahas kedua cara tersebut dan menjelaskan informasi yang terungkap di blockchain dari masing-masing cara.

Membayar AI dengan kartu mengaitkan setiap prompt yang kamu tulis dengan identitas resmi kamu, dan pemroses pembayaran juga bisa melihatnya. Membayar dari ZEC terlindungi menghindari hal itu. Cara ini cocok untuk siapa pun yang tidak ingin langganan AI dikaitkan dengan nama mereka, developer yang membayar inference tanpa kartu perusahaan, dan orang-orang di negara tempat pembayaran dengan kartu untuk layanan AI gagal.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Mengapa Zcash?

Pembayaran terlindungi menyembunyikan pengirim, penerima, dan jumlahnya. Layanan menerima pembayaran, dan orang yang memantau blockchain tidak dapat mengetahui siapa yang membayar atau berapa jumlahnya.

Hal itu hanya berlaku jika kamu membayar **dari** dana terlindungi. Halaman ini menjelaskan secara spesifik kapan hal itu berlaku dan kapan tidak.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Yang Kamu Butuhkan

- ZEC dengan saldo **terlindungi**
- Dompet yang bisa mengirim ke alamat terpadu. Panduan ini menggunakan **Noir Wallet**, ekstensi browser, sehingga seluruh proses dilakukan dalam satu jendela. Zkool dan Zodl juga berfungsi dengan cara yang sama
- Sekitar $1 untuk mengikuti panduan ini

> **Menggunakan dana dari exchange?** Sebagian besar exchange, termasuk Binance, hanya bisa menarik ZEC ke alamat **transparan**, dan tidak menerima alamat `u1...` sebagai tujuan. Tarik dana ke alamat transparan milikmu terlebih dahulu, lalu lindungi dana itu di dompetmu, kemudian bayar dari saldo terlindungi.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Cara 1: Bayar NanoGPT secara langsung

[NanoGPT](https://nano-gpt.com/) menyediakan lebih dari 200 model, termasuk GPT, Claude, Gemini dan model gambar, serta menerima ZEC secara langsung.

### Langkah 1: Buka situsnya. Kamu tidak perlu mendaftar

Buka nano-gpt.com dan mulai gunakan layanannya. Setiap sesi otomatis anonim, dan aplikasinya menyatakannya sendiri: *"Kamu sudah menggunakan NanoGPT secara privat."* Kamu tidak perlu membuat akun atau memberikan email.

### Langkah 2: Simpan token masuk terlebih dahulu

Sebelum mengisi saldo, buka **Settings** dan buat token masuk, lalu simpan di tempat yang aman.

> **Langkah ini melindungi uangmu.** Saldo anonim tersimpan dalam data lokal browser. Jika kamu menghapus cookie tanpa menyimpan token, saldonya akan hilang dan tidak ada akun yang bisa digunakan untuk memulihkannya. Lakukan ini sebelum melakukan deposit, bukan sesudahnya.

### Langkah 3: Isi saldo

Buka **Balance**, pilih **Custom**, lalu masukkan jumlahnya. Jumlah minimum adalah **$0.10** dan maksimum $5,000. NanoGPT menunjukkan apa yang bisa kamu dapatkan, sekitar 12 prompt GPT 5.5 atau 18 gambar dengan $1.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Langkah 4: Pilih Zcash

Pilih **Digital currencies**, lalu **Zcash** dari daftar.

Kamu akan mendapatkan kode QR, alamat pembayaran, dan **jumlah minimum transfer** dalam ZEC untuk jumlah yang kamu pilih. Nilai tersebut dihitung berdasarkan harga saat halaman dimuat.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Langkah 5: Kirim dari dompetmu

Salin alamatnya ke dompetmu, masukkan jumlahnya, lalu kirim. Biaya jaringan sekitar **0.00015 ZEC**.

> **Kirim sedikit lebih banyak daripada jumlah minimum.** Harga yang digunakan ditentukan saat halaman dimuat, dan nilai ZEC bisa berubah sebelum transaksi kamu dikonfirmasi. Dalam pengujian, mengirim tepat sebesar jumlah minimum menghasilkan **$0.99**, bukan $1.00. Mengirim sedikit lebih banyak menghasilkan $1.17 untuk nominal $1 yang sama, karena NanoGPT mengkreditkan jumlah yang benar-benar kamu kirim.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Langkah 6: Tunggu sekitar 30 detik

Dompetmu akan menampilkan transaksi sebagai tertunda, lalu dikonfirmasi. NanoGPT mengkreditkan saldo setelah **konfirmasi pertama**, jadi kamu tidak perlu menunggu ketiga konfirmasi.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Saldo akan muncul dan bisa langsung kamu gunakan.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Cara 2: Layanan yang tidak menerima ZEC

Sebagian besar layanan AI tidak menerima ZEC. **Venice.ai** dan **OpenRouter** menerima USDC, dan OpenRouter memungkinkan kamu memilih blockchain yang digunakan untuk menyelesaikan pembayaran.

Untuk layanan tersebut, gunakan **CrossPay** di [Zodl](/zcash-organizations/zodl). Kamu menggunakan ZEC terlindungi, sedangkan penerima dibayar dengan aset yang mereka minta melalui NEAR Intents, tanpa exchange terpusat dan tanpa KYC.

1. Dapatkan alamat pembayaran layanan tersebut serta aset dan blockchain yang mereka minta, misalnya USDC di Base
2. Buka Zodl dan pilih **CrossPay**
3. Masukkan alamat tersebut, pilih aset yang diminta layanan, lalu masukkan jumlahnya
4. Kirim dari saldo terlindungimu

ZEC milikmu keluar dari pool terlindungi. Layanan tersebut melihat pembayaran USDC biasa masuk dan tidak akan pernah tahu bahwa pembayaran itu berasal dari ZEC.

> Bagian swap terlihat di blockchain tujuan, jadi pembayaran USDC itu sama terbukanya dengan pembayaran USDC lainnya. Yang tetap privat adalah sisi Zcash dan hubungan antara keduanya.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Informasi yang terungkap di setiap langkah

Bagian ini sering dilewatkan oleh panduan lain.

| Yang terjadi | Informasi yang diketahui layanan | Informasi yang tercatat di blockchain |
|---|---|---|
| Menjelajah dan mengirim prompt | Tidak ada. Tanpa akun, tanpa email | Tidak ada |
| Alamat deposit diterbitkan | Tidak ada | Tidak ada |
| Kamu membayar **dari Sapling** | Alamat deposit yang kamu gunakan | Tidak ada. Dari pool terlindungi ke pool terlindungi |
| Kamu membayar **dari Ironwood** | Sama | **Jumlah dan tinggi blok** |
| Kamu membayar **dari alamat transparan** | Sama | Jumlah dan alamat-t milikmu |
| Salah satu hal di atas | Alamat IP-mu, kecuali kamu menggunakan Tor atau VPN | Tidak berlaku |

### Mengapa pool berpengaruh

Alamat deposit NanoGPT adalah alamat terpadu. Jika alamat yang diterbitkan pada Agustus 2026 didekode, terlihat tepat dua receiver: **Sapling** dan **Orchard**.

Sejak upgrade [Ironwood](/zcash-tech/ironwood) diaktifkan pada 28 Juli 2026, Orchard hanya bisa digunakan untuk membelanjakan dana, dan tidak ada nilai baru yang bisa masuk ke dalamnya. Artinya, **Sapling adalah satu-satunya receiver yang benar-benar bisa menerima pembayaran**.

Jadi, jika ZEC milikmu sudah berada di Sapling, pembayaran itu Sapling ke Sapling dan tidak ada informasi tentangnya yang diketahui publik. Namun, jika kamu sudah memindahkan dana ke Ironwood, pembayaran akan memindahkan nilai melintasi batas pool, dan [turnstile](/zcash-tech/the-turnstile) akan menerbitkan jumlah dan tinggi blok, meskipun pengirim dan penerima tetap tersembunyi.

Tampilan layarnya sama dalam kedua kondisi tersebut. Cara paling mudah untuk mengatasinya adalah menyimpan sedikit saldo Sapling untuk pembayaran.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kesalahan Umum yang Perlu Dihindari

- Melakukan deposit sebelum menyimpan token masuk, lalu menghapus cookie
- Mengirim tepat sebesar jumlah minimum transfer dan kekurangan satu sen
- Mencoba menarik dana langsung dari exchange ke alamat `u1...`
- Menganggap pembayaran bersifat privat tanpa memeriksa pool yang digunakan untuk mengirim dana
- Membayar melalui koneksi biasa padahal tujuan utamanya adalah agar identitasmu tidak diketahui

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Bacaan Terkait

- [Ironwood](/zcash-tech/ironwood) - alasan pool tempat dana kamu berada berubah
- [Turnstile](/zcash-tech/the-turnstile) - informasi yang menjadi publik saat nilai berpindah antarpool
- [Dompet](/using-zcash/wallets) - dompet mana yang masih dipelihara
- [ZODL](/zcash-organizations/zodl) - dompet yang mendukung CrossPay

<br/>

## Langkah Berikutnya

- [Kirim Uang Tanpa Mengaitkannya dengan Identitas](/zcash-use-cases/send-money-without-linking-identity)

<br/>
