# Zcash Ikhtisar Pendanaan & Tata Kelola

Model pendanaan on-chain Zcash, mekanisme imbalan blok, dan peran organisasi-organisasi utama

## 1. Cara Kerja Imbalan Blok Zcash

Zcash adalah mata uang kripto Proof-of-Work. Setiap blok yang ditambang membagikan **subsidi blok** (ZEC yang baru dibuat) ditambah biaya transaksi sesuai seperangkat aturan protokol tetap yang ditetapkan melalui peningkatan jaringan.

### Model saat ini (sejak NU8, 17 Desember 2026, blok 3.685.000)

ZEC baru dari setiap blok dibagi sebagai berikut:

| Penerima | Bagian | Peruntukan |
|--|--|--|
| Penambang | 80% | Imbalan blok langsung kepada penambang |
| Future Dev and Legal Defense Fund Lockbox | 8% | Terakumulasi untuk pengembangan dan pembelaan hukum di masa mendatang. Mekanisme pencairan belum ditetapkan ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Coinholder-Controlled Fund | 12% | Hibah ekosistem berdasarkan aturan ZIP 1016. Berlanjut hingga halving ketiga. |

**Sebelum NU6 (2020 hingga November 2024):** 20% dari setiap subsidi blok dialokasikan kepada organisasi pengembangan.

- 7% → Electric Coin Company (ECC) / Bootstrap Project
- 5% → Zcash Foundation (ZF)
- 8% → Major Grants (sekarang Zcash Community Grants)

### Perkembangan model pendanaan

- **NU6 (November 2024, [ZIP 1015](https://zips.z.cash/zip-1015)):** mengakhiri dana awal dan membentuk aliran ZCG sebesar 8% serta aliran lockbox tertunda sebesar 12%.
- **NU6.1 (November 2025, [ZIP 1016](https://zips.z.cash/zip-1016)):** mengubah aliran 12% menjadi Coinholder-Controlled Fund, dengan saldo awal yang berasal dari isi lockbox.
- **NU7 (November 2026, [ZIP 214](https://zips.z.cash/zip-0214) rev 3):** memindahkan kedua ketinggian akhir ke blok 6.132.390 untuk memperhitungkan blok berdurasi 25 detik, serta memperbarui daftar alamat ZCG ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17 Desember 2026, blok 3.685.000, [ZIP 1018](https://zips.z.cash/zip-1018)):** mengakhiri aliran 8% ZCG. Mulai dari ketinggian tersebut hingga halving ketiga, 8% yang sama akan terakumulasi dalam Future Dev and Legal Defense Fund Lockbox. Perubahan ini juga mengarahkan pemindahan satu kali sebesar 50.000 ZEC dari ZCG ke Network Sustainability Mechanism.

Coinholder-Controlled Fund sebesar 12% berlanjut berdasarkan ZIP 1016 hingga blok 6.132.390. Cara pencairan lockbox baru belum ditetapkan; lihat [zips.z.cash](https://zips.z.cash) untuk status terkini ZIP 1018.

## 2. Organisasi Inti & Sumber Pendanaannya

**Electric Coin Company (ECC) / Bootstrap Project**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Pencipta awal Zcash (2016).  
- Secara historis menerima sekitar 7% dari dana pengembangan hingga November 2024.  
- Pada Januari 2026, tim inti mengundurkan diri dan membentuk ZODL. ECC/Bootstrap tidak lagi menerima pendanaan protokol atau mempekerjakan tim pengembangan utama.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash Open Development Lab (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Dibentuk pada Januari 2026 oleh mantan tim rekayasa dan produk ECC.  
- Menggalang lebih dari $25 juta dari investor, termasuk a16z Crypto dan Coinbase Ventures.  
- Melanjutkan pengembangan protokol inti dan memelihara dompet Zodl (sebelumnya Zashi). Tidak menerima pendanaan protokol on-chain secara langsung.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Organisasi nirlaba independen 501(c)(3). Memelihara Zebra dan menjalankan ZCAP.  
- Secara historis menerima 5% dari dana pengembangan. Tidak lagi menerima pendanaan protokol langsung setelah NU6.  
- Bertindak sebagai Organisasi Pemegang Kunci berdasarkan ZIP 1016.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Komite pilihan komunitas yang mendanai tim dan proyek independen.  
- Menerima aliran subsidi blok sebesar 8% hingga NU8 (17 Desember 2026). Setelah NU8, aliran tersebut berakhir; 8% yang sama akan terakumulasi dalam Future Dev and Legal Defense Fund Lockbox berdasarkan ZIP 1018.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**Financial Privacy Foundation (FPF)**  
- Organisasi nirlaba di Kepulauan Cayman yang mengelola aliran 8% ZCG.  
- Setelah NU8, organisasi ini tidak lagi menerima alokasi protokol tersebut.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- Organisasi independen di Swiss yang didanai melalui donasi. Tidak pernah menerima pendanaan dari Development Fund atau imbalan blok.  
- Bertindak sebagai Organisasi Pemegang Kunci berdasarkan ZIP 1016.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Kelompok rekayasa independen yang dipimpin oleh Dev Ojha.  
- Fokus: tata kelola coinholder privat (Shielded Vote), perangkat lunak full node (Zakura, dipimpin bersama Project Tachyon), PIR, dan penskalaan protokol.  
- Kontributor utama pada arsitektur Ironwood dan verifikasi formal. Tidak menerima pendanaan langsung dari Development Fund.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**Project Tachyon**  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Upaya penskalaan dan kriptografi yang dipimpin oleh Sean Bowe.  
- Mengusulkan sinkronisasi oblivious dan desain ulang protokol terlindungi untuk throughput tinggi serta jalur menuju privasi pascakuantum. Memimpin bersama Zakura dengan Valar Group.  
- Belum dirilis sebagai fitur; bukan bagian dari NU7. Tidak menerima pendanaan langsung dari Development Fund.  
-> [Project Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Tata Kelola - Cara Pengambilan Keputusan

Tata kelola Zcash merupakan perpaduan antara "aturan protokol on-chain" dan "konsensus sosial off-chain":

1. **Proses ZIP (Proposal Peningkatan Zcash)**  
   - Siapa pun dapat mengajukan ZIP.  
   - Debat terbuka di forum, Discord, GitHub.  
   - Editor ZIP saat ini adalah Jack Grigg, Daira-Emma Hopwood, dan Kris Nuttycombe (dalam kapasitas pribadi); Arya dan Marek (Zcash Foundation); Mark Henderson dan Sam H. Smith (Shielded Labs); Sean Bowe dan Tal Derei (Project Tachyon); serta Dev Ojha (Valar Group).  
   - Persetujuan ZIP tidak otomatis menjadwalkan penyertaan dalam peningkatan jaringan berikutnya. ZIP konsensus memerlukan rencana penerapan dan implementasi, dan aturannya diaktifkan pada ketinggian peningkatan jaringan yang ditentukan.

2. **Perjanjian Merek Dagang (2019-2024)**  
   - ECC menyumbangkan merek dagang Zcash kepada ZF pada 2019.  
   - Awalnya, perjanjian tersebut mewajibkan persetujuan bersama dari ECC dan ZF untuk setiap peningkatan jaringan yang membuat protokol konsensus baru.  
   - Pada April 2024, ECC mengumumkan niat untuk mengakhiri perjanjian; pemberitahuan pengakhiran resmi diterbitkan pada Agustus 2024.  
   - Pada 2025, ZF menjadi satu-satunya pengelola merek dagang Zcash dan mengadopsi kebijakan merek dagang baru yang lebih permisif, mencerminkan desentralisasi ekosistem. Merek dagang tersebut tidak lagi berfungsi sebagai mekanisme veto tata kelola.

3. **Panel Penasihat Komunitas Zcash (ZCAP)**  
   - Kelompok sukarelawan yang terdiri atas pakar ekosistem.  
   - Digunakan untuk jajak pendapat komunitas yang tidak mengikat mengenai keputusan besar.

4. **Ratifikasi On-chain**  
   - Peningkatan jaringan diaktifkan pada ketinggian blok yang telah ditentukan sebelumnya. Node yang menjalankan perangkat lunak kompatibel memberlakukan aturan konsensus baru mulai dari ketinggian tersebut. Node yang tidak melakukan peningkatan dapat terus mengikuti cabang konsensus sebelum peningkatan, yang berpotensi menyebabkan pemisahan chain.

### Coinholder-Controlled Fund dan lockbox baru

- 12% dari ZEC baru setiap blok terus dialokasikan ke Coinholder-Controlled Fund berdasarkan [ZIP 1016](https://zips.z.cash/zip-1016). Dana ini mendapat saldo awal dari lockbox tertunda sebelumnya dan berjalan hingga halving ketiga (blok 6.132.390).
- Mulai NU8 (blok 3.685.000), aliran 8% ZCG sebelumnya terakumulasi dalam Future Dev and Legal Defense Fund Lockbox ([ZIP 1018](https://zips.z.cash/zip-1018)). Mekanisme pencairan lockbox ini belum ditetapkan.
- Teks ZIP di zips.z.cash menjadi rujukan resmi untuk aturan terkini.

### Tabel Referensi Cepat - Perkembangan Pendanaan

| Periode | Penambang | ECC/Bootstrap | ZF | ZCG / Lockbox | Dana coinholder | Catatan |
|--|--|--|--|--|--|--|
| 2020 – Nov 2024 | 80% | 7% | 5% | 8% (Major Grants) | - | Dana pengembangan awal (ZIP 1014) |
| Nov 2024 – Nov 2025 | 80% | 0% | 0% | 8% (ZCG) | 12% (lockbox tertunda) | NU6, ZIP 1015 |
| Nov 2025 – 17 Des 2026 | 80% | 0% | 0% | 8% (ZCG) | 12% (Coinholder-Controlled Fund) | NU6.1, ZIP 1016. Ketinggian akhir dipindahkan ke 6.132.390 melalui NU7. |
| 17 Des 2026 – halving ketiga | 80% | 0% | 0% | 8% (Future Dev and Legal Defense Fund Lockbox) | 12% (Coinholder-Controlled Fund) | NU8, ZIP 1018. Aliran ZCG berakhir; 8% masuk ke lockbox baru. |

## 5. Sumber Terkait

- Penjelasan pendanaan resmi -> [Zcash model pendanaan NU6.1](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (perubahan pendanaan NU6) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (model coinholder, berlaku sejak NU6.1) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (perubahan pendanaan NU8) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Proposal Peningkatan Zcash -> [zips.z.cash](https://zips.z.cash)
- Portal Zcash Community Grants -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Dashboard Lockbox

Dashboard ZecHub menampilkan jumlah ZEC terkini dalam Lockbox dan dana Coinholder [di sini](https://zechub.wiki/dashboard?tab=lockbox).
