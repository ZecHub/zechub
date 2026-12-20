<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Desain Pascakuantum

## Ringkasan

- Situs [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) adalah pusat riset publik untuk desain kandidat yang dapat membuat protokol Zcash terlindungi aman terhadap komputasi pascakuantum.
- Situs ini mendokumentasikan dan membandingkan sistem proof dan skema komitmen (termasuk karya terkait Ragu dan Project Tachyon).
- Kandidat utama mencakup **Kishu** berbasis lattice serta **Hinoki** dan **Tanuki** berbasis hash. Hinoki memiliki prototipe; kandidat lainnya saat ini berupa model kinerja.
- Belum ada keputusan adopsi. Perubahan apa pun memerlukan konsensus komunitas, ZIP, dan peningkatan jaringan.
- Karya ini melengkapi langkah-langkah yang sedang berlangsung: notes yang dapat dipulihkan dengan komputasi kuantum di Ironwood (ZIP 2005) dan tanda tangan transparan pascakuantum melalui Bonsai (NU8).

## Apa itu

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) bermula sebagai dokumentasi proposal oleh Daira-Emma Hopwood dan berkembang menjadi pusat riset lintas organisasi. Dokumen utamanya adalah buku yang diterbitkan dari repositori tersebut. Model, data, dan catatan pendukung tersedia bersamanya.

Situs ini menegaskan bahwa isinya merupakan riset dan analisis. Tidak semua kandidat dapat diterapkan secara praktis, dan kompromi yang ada dapat berubah seiring berkembangnya pemahaman tentang kerentanan logaritma diskret. Verifikasi formal atas klaim mengenai desain-desain tersebut direncanakan untuk ditambahkan di masa mendatang.

Repositori sumber: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Kandidat utama

Tiga varian sistem proof saat ini disorot:

- **Kishu** — berbasis lattice
- **Hinoki** — berbasis hash (tersedia implementasi prototipe)
- **Tanuki** — berbasis hash (hanya tersedia model kinerja)

Buku ini juga mengkaji skema komitmen yang sesuai untuk konstruksi seperti Ragu (skema proof-carrying-data yang terkait dengan Project Tachyon), serta membandingkan opsi berbasis lattice dan hash dengan tolok ukur prakuantum saat ini.

## Kesesuaiannya dengan peta jalan

Transisi pascakuantum Zcash dilakukan secara bertahap:

1. **Sudah aktif** — Ironwood (NU6.3) memperkenalkan notes yang dapat dipulihkan dengan komputasi kuantum (ZIP 2005). Fitur ini memberi pemegang notes di pool Ironwood jalur pemulihan jika asumsi kurva eliptik menjadi tidak aman. Ini adalah kemampuan untuk dipulihkan, bukan keamanan pascakuantum penuh.
2. **Dalam waktu dekat** — Bonsai menyediakan tanda tangan pascakuantum (berbasis hash) untuk alamat transparan, dengan target NU8.
3. **Jangka panjang** — Konstruksi terlindungi pascakuantum penuh (proof, tanda tangan, dan komitmen yang tahan terhadap penyerang kuantum). Desain yang didokumentasikan di Post-Quantum Zcash ditujukan untuk tahap ini.

Upaya terkait mencakup Project Tachyon (penskalaan dengan privasi pascakuantum sebagai efek samping) dan Epoch (riset kriptografi pascakuantum dengan jaminan tinggi di Shielded Labs).

## Halaman terkait

- [Keamanan Pascakuantum di Zcash](/zcash-tech/post-quantum-security)
- [Apakah Zcash Pascakuantum?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Tautan eksternal

- [Buku Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Repositori pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (kemampuan pemulihan kuantum)
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
