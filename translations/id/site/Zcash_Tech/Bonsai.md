<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bonsai, Dijelaskan dengan Sederhana

## Ringkasan

- **Bonsai** adalah skema tanda tangan baru yang diusulkan untuk alamat **transparan** Zcash, sisi publik Zcash yang bekerja seperti Bitcoin.
- Skema ini hanya dibangun dari fungsi hash SHA-2. Para peneliti belum mengetahui metode kuantum yang dapat memecahkan fungsi hash yang baik dengan cepat.
- Pada Ledger Nano S Plus, skema ini menandatangani dalam waktu sekitar 24 detik, dan setiap tanda tangan berukuran 7,812 byte.
- Tim Zakura menerbitkannya pada 3 2026 dengan tujuan merilisnya dalam beberapa minggu. Tanggal aktivasi belum ditetapkan.
- ZEC terlindungi memiliki rencana tersendiri: pool Ironwood membuat notes yang dapat dipindahkan ke protokol pascakuantum pada masa mendatang.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Untuk siapa ini

- Pendatang baru yang melihat "Zcash tahan kuantum" di berita dan ingin memahami ringkasannya
- Siapa pun yang menyimpan ZEC di alamat transparan atau di dompet perangkat keras
- Penulis dan moderator yang membutuhkan satu halaman untuk dibagikan sebagai tautan

<br/>

## Gembok dengan lubang kunci yang terlihat

Setiap pembayaran kripto membawa tanda tangan digital. Tanda tangan ini membuktikan bahwa pemilik koin menyetujui pembayaran tersebut.

Alamat Zcash transparan menyimpan hash kunci publik Anda. Kunci publik itu sendiri tetap tersembunyi sampai Anda membelanjakan dana dari alamat tersebut. Saat itu, kunci tersebut dicatat di blockchain agar dapat dilihat semua orang.

Tanda tangan transparan saat ini menggunakan matematika kurva eliptik. Komputer biasa akan membutuhkan waktu yang sangat lama untuk bekerja mundur dari kunci publik ke kunci privat. Komputer kuantum berukuran besar dapat melakukannya jauh lebih cepat dengan metode yang disebut algoritma Shor. Mesin seperti itu belum ada saat ini. Jika suatu saat muncul, alamat yang sudah mengungkapkan kunci publiknya akan menjadi sasaran pertama.

<br/>

## Blender satu arah

Bonsai menggunakan fungsi hash sebagai satu-satunya bahan penyusun. Hash bekerja seperti blender. Buah dimasukkan, lalu dalam sekejap keluar smoothie. Tidak ada yang dapat mengubah smoothie itu kembali menjadi buah yang sama.

Tanda tangan berbasis hash merupakan gagasan yang telah banyak diteliti. Pada Agustus 2024, NIST, badan standardisasi AS, menyetujui salah satunya yang disebut SLH-DSA (FIPS 205). Skema ini termasuk dalam keluarga desain yang disebut SPHINCS, dan Bonsai adalah anggota keluarga yang sama. Di dalamnya, tanda tangan Bonsai berupa sekumpulan pohon kecil yang tersusun dari hash, sesuai dengan namanya.

<br/>

## Pohon kecil, akar kuat

Pada dompet perangkat keras, pengaturan standar SLH-DSA terlalu lambat atau terlalu berat. Zakura menyesuaikan parameternya untuk penggunaan blockchain: tingkat keamanan 160 bit yang tetap aman selama puluhan tahun, tanda tangan berukuran kecil, proses penandatanganan yang dapat ditangani dompet perangkat keras, serta pemeriksaan murah bagi setiap node.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Ukuran tanda tangan | 7,812 byte | 16,224 byte |
| Penandatanganan pada Ledger Nano S Plus (9 percobaan dari 10) | sekitar 24 detik | hampir 11 menit |
| Beban verifikasi bagi node | 4 kali lebih ringan | acuan |

### Dua profil, satu format

- Reguler ditujukan untuk ponsel dan dompet perangkat keras. Satu kunci menangani sekitar 2.9 juta tanda tangan.
- Volume tinggi ditujukan untuk exchange, pool penambangan, dan server sibuk lainnya. Satu kunci menangani sekitar 462 juta tanda tangan, dan server menandatangani dalam waktu sekitar 0.14 detik.

Kedua profil menghasilkan tanda tangan dengan ukuran yang sama, yaitu 7,812 byte. Setiap kunci memiliki jatah tanda tangan, dan setiap tanda tangan dalam jatah tersebut mempertahankan tingkat keamanan penuh sebesar 160 bit. Bagi satu orang, 2.9 juta tanda tangan lebih dari cukup untuk pembayaran seumur hidup.

<br/>

## Bagaimana dengan ZEC terlindungi?

Bonsai hanya mencakup alamat transparan. ZEC terlindungi mengikuti jalur terpisah.

Peningkatan [Ironwood](/zcash-tech/ironwood) diaktifkan pada 28 2026. Dana baru di pool Ironwood dibuat sebagai notes yang dapat dipulihkan dengan komputasi kuantum. Jika protokol kurva eliptik saat ini harus dinonaktifkan, notes ini dapat dipindahkan ke protokol pascakuantum pada masa mendatang.

<br/>

## Mengapa sekarang

Bonsai diterbitkan sehari setelah Badan Keamanan Nasional AS mendesak percepatan peralihan ke kriptografi pascakuantum. Zakura berencana merilisnya dalam beberapa minggu, sehingga pengguna transparan mendapatkan opsi tahan kuantum jauh sebelum komputer kuantum berukuran besar muncul.

<br/>

## Kesalahpahaman umum

- **"Bonsai menjadikan seluruh Zcash pascakuantum."** Skema ini mencakup alamat transparan. ZEC terlindungi memiliki rencana tersendiri melalui Ironwood.
- **"Komputer kuantum dapat mencuri ZEC sekarang."** Belum ada mesin yang mampu melakukannya. Bonsai adalah langkah persiapan.
- **"Bonsai sudah aktif."** Skema ini diusulkan pada 3 2026. Nantikan tanggal aktivasi dan dukungan dompet.
- **"Ini adalah makalah Bonsai dari Commonware."** Makalah penelitian 2026 berjudul "Bonsai: Pembayaran Privat yang Dapat Diskalakan" memiliki nama yang sama dan menjelaskan sistem yang berbeda.
- **"Jatah tanda tangan berarti kuncinya lemah."** Jatah tersebut merupakan bagian dari desain. Setiap tanda tangan dalam jatah itu mempertahankan keamanan 160 bit.

<br/>

## Terapkan

1. Simpan tabungan jangka panjang dalam [terlindungi](/using-zcash/shielded-pools). Dana baru di pool Ironwood sudah menggunakan format yang dapat dipulihkan dengan komputasi kuantum.
2. Jika Anda menggunakan alamat transparan, pilih dompet yang mengirimkan uang kembalian ke alamat baru setiap kali Anda bertransaksi. Alamat yang belum pernah digunakan untuk membelanjakan dana akan tetap menyembunyikan kunci publiknya.
3. Saat Bonsai diaktifkan, perbarui dompet dan firmware dompet perangkat keras Anda, lalu ikuti langkah peningkatan dari dompet tersebut.

<br/>

## Sumber

- [Zakura: Bonsai, tanda tangan pascakuantum untuk Zcash transparan](https://bonsai.zakura.com/)
- [CoinDesk: Zcash developer merancang peningkatan Bonsai tahan kuantum (2026 Des)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash developer memperkenalkan Bonsai (2026 Des)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- Buku [Ironwood: Kemampuan Pemulihan Kuantum](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Standar Tanda Tangan Digital Berbasis Hash Tanpa Status (2024 Agu)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Halaman terkait

- [Keamanan Pascakuantum di Zcash](/zcash-tech/post-quantum-security)
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Node Zakura](/zcash-tech/zakura-node)
- [Proyek Tachyon](/zcash-tech/project-tachyon)
- [Pool Terlindungi](/using-zcash/shielded-pools)
