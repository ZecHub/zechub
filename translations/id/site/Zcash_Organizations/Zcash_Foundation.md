# Zcash Foundation

**Zcash Foundation (ZF)** adalah organisasi nirlaba AS berstatus 501(c)(3) yang membangun dan mendukung perangkat lunak terbuka yang menjaga privasi serta infrastruktur komunitas. Organisasi ini memelihara **Zebra**, node konsensus Zcash independen, dan **FROST**, pustaka tanda tangan threshold, serta menyelenggarakan Panel Penasihat Komunitas Zcash (ZCAP) dan acara komunitas seperti Zcon. Organisasi ini juga bekerja di luar Zcash, misalnya mengembangkan alat privasi untuk bantuan kemanusiaan.

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## Sekilas

| | |
|---|---|
| **Jenis** | Organisasi nirlaba AS berstatus 501(c)(3) dengan Dewan Direksi |
| **Kepemimpinan** | David Campbell, Direktur Eksekutif, ditunjuk pada 20 Oktober 2026. Alex Bornstein, yang memimpin Foundation sejak Maret 2025, tetap menjalankan peran transisi hingga akhir Januari 2027 |
| **Perangkat lunak** | Zebra (node), FROST (tanda tangan threshold), Zaino dan Zallet dalam stack Z3 |
| **Komunitas** | Jajak pendapat ZCAP, Zcon, Zcomm, Zcash Dev Summit, panggilan komunitas |
| **Pekerjaan lain** | Shielded Aid Initiative, yang menghadirkan alat privasi untuk bantuan kemanusiaan |
| **Pendanaan** | Donasi. Foundation tidak menerima dana Development Fund sejak November 2024 |

## Kepemimpinan

Pada 20 Oktober 2026, Dewan Direksi menunjuk **David Campbell** sebagai Direktur Eksekutif. Ia memiliki pengalaman sekitar tiga dekade dalam membangun dan mengamankan sistem: ia mendirikan firma keamanan Electric Alchemy, menjadi CEO pendiri JumpCloud, dan menjabat sebagai Chief Security Officer di SendGrid hingga perusahaan itu melakukan IPO. Ia telah berkecimpung dalam ekosistem Zcash sejak 2018, sebagai penasihat bagi perusahaan yang kemudian menjadi ECC, lalu sebagai Chief Operating Officer perusahaan tersebut selama empat tahun, dan selama dua tahun terakhir sebagai konsultan teknis bagi Foundation. Prioritas pertamanya, menurut pernyataannya, adalah menjaga Zebra dan infrastruktur Foundation tetap cepat, aman, dan andal seiring makin banyak tim berbagi tanggung jawab atas Zcash, serta membuat privasi mudah digunakan oleh masyarakat umum.

Ia menggantikan **Alex Bornstein**, yang bergabung pada 2021 sebagai Chief Operating Officer dan menjadi Direktur Eksekutif pada Maret 2025. Bornstein mengumumkan pengunduran dirinya dan akan tetap menjabat hingga akhir Januari 2027 untuk membantu proses serah terima.

Dewan Direksi diketuai oleh Andrew Miller, dan para anggotanya adalah relawan tanpa bayaran. Lihat [halaman tim](https://zfnd.org/#our-team) Foundation untuk daftar staf.

## Kegiatannya

- **Zebra.** Foundation memelihara Zebra, yang ditulis dalam Rust. zcashd mencapai akhir masa pakainya pada Juli 2026, dan Zebra adalah node milik Foundation. Zakura, node berbasis Zebra yang dipimpin oleh tim lain, dibahas di halamannya sendiri. Ketika bug soundness sirkuit proof Orchard ditemukan pada Juni 2026, Foundation merilis versi Zebra darurat yang menjeda tindakan Orchard, lalu mengaktifkan NU6.2, dan mengimplementasikan [Ironwood](/zcash-tech/ironwood), peningkatan yang menyusul, di Zebra. Lihat [Zakura Node](/zcash-tech/zakura-node). Lihat [Zebra](/zcash-tech/zebra-full-node) dan [Full Nodes](/zcash-tech/full-nodes).
- **Stack Z3.** Zebra, Zaino (pengindeks dan server light client), serta Zallet (dompet baris perintah) dirancang untuk menggantikan zcashd yang lama. Lihat [Zaino](/zcash-tech/zaino) untuk pengindeks.
- **FROST.** Skema tanda tangan threshold yang memungkinkan sekelompok orang menandatangani tanpa ada satu orang pun yang memegang seluruh kunci. FROST v3 diterbitkan pada 2026. Tujuannya mencakup penyelesaian [ZIP 312](https://zips.z.cash/zip-0312), integrasi FROST ke dalam zcash-devtool, dan protokol pembuatan kunci terdistribusi. Lihat [FROST](/zcash-tech/frost).
- **Shielded Aid Initiative.** Uji coba lapangan dan dukungan teknis untuk membantu organisasi bantuan menggunakan alat yang menjadikan privasi sebagai prinsip dasar, serta mengembangkan solusi identitas zero-knowledge.
- **ZCAP.** Panel Penasihat Komunitas Zcash adalah mekanisme jajak pendapat Foundation. Mekanisme ini digunakan untuk memilih komite [Zcash Community Grants](/zcash-organizations/zcash-community-grants). Pada 2025, pemungutan suara ZCAP beralih dari Helios ke Secure Internet Voting, dan pemilihan pertama yang menggunakannya mencatat jumlah pemilih tertinggi. Pemilihan komite pada Juni 2026 diikuti 14 kandidat, dan dua orang yang terpilih mulai menjabat pada 1 Juli.
- **Aset komunitas.** Pada 2026, Foundation mengambil alih pengelolaan organisasi Zcash GitHub, domain z.cash, dan akun X @Zcash. ZecHub mengelola akun tersebut sehari-hari berdasarkan hibah multi-tahun.
- **Merek dagang.** Foundation menegakkan [Zcash kebijakan merek dagang](https://zfnd.org/new-zcash-trademark-policy/), yang disertakan saat ECC menyumbangkan merek dagang tersebut, untuk membantu masyarakat membedakan sumber, aplikasi, dan layanan resmi dari yang palsu.

## Acara

Foundation menyelenggarakan Zcon dan mendukung acara komunitas. Untuk 2026, Foundation mengumumkan:

| Acara | Waktu dan tempat |
|---|---|
| Zcomm | 24 Maret 2026, virtual, untuk penggerak komunitas |
| Zcash Dev Summit | 8 Mei 2026, Roma |
| Zcon7 | 27-29 Oktober 2026, Cancún, Meksiko, pada pekan peringatan sepuluh tahun Zcash. Tiket tersedia gratis |

Zcash Dev Summit pertama kali diselenggarakan di Sofia pada 2025, dan edisi keduanya diadakan di Roma pada Mei 2026. Zcon VI pada 2025 diselenggarakan secara daring.

## Arborist Calls

Foundation menyelenggarakan Zcash **Arborist Calls**, yaitu pertemuan rutin pengembangan protokol yang membahas perencanaan peningkatan jaringan, pekerjaan implementasi node, dependensi dompet dan infrastruktur, serta riset protokol. Siapa pun dapat hadir. Jadwal panggilan bergantian agar kontributor dari berbagai wilayah dapat bergabung.

- [Arborist Calls halaman](https://zfnd.org/arborist-calls/) Foundation memuat kalender dan tautan rapat, yang dapat berubah.
- Agenda dan notulen tersedia di repositori [arboretum-notes](https://github.com/ZcashCommunityGrants/arboretum-notes), sedangkan rekaman tersedia di [Zcash daftar putar Arborist Call](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G).
- Wiki ini menyediakan [Arborist Calls arsip](/arborist-calls) yang dapat ditelusuri dan penjelasan di [Arborist Calls halaman](/zcash-community/arborist-calls).

## Pendanaan dan transparansi

Hingga November 2024, Foundation menerima sebagian dana Development Fund berdasarkan [ZIP 1014](https://zips.z.cash/zip-1014). Kini Foundation mengandalkan donasi, dan penggunaan dananya tercantum dalam [Laporan Transparansi](https://zfnd.org/category/transparency-reports/) triwulanan. Tinjauan 2025 mencatat bahwa Foundation menerbitkan laporan untuk setiap triwulan dari Q4 2024 hingga Q3 2025 dan memiliki peringkat 4 bintang dari Charity Navigator. Lihat laporan tersebut untuk mengetahui saldo dan pengeluaran, karena jumlahnya berubah setiap triwulan.

## Pekerjaan keamanan

Pada 2025, Foundation menugaskan audit Least Authority atas perubahan Zebra NU6.1 dan audit eksternal atas alat klien dan server FROST. Laporan Q1 2026 menyebutkan bahwa Zebra 4.3.0 memperbaiki dua kerentanan kritis, yaitu bug penolakan layanan jarak jauh dan kesalahan konsensus yang dapat menyebabkan chain terpecah. Laporan Q2 menyebutkan bahwa tujuh rilis Zebra telah diluncurkan, termasuk perbaikan keamanan untuk 13 masalah yang dilaporkan melalui pengungkapan yang bertanggung jawab, serta bahwa berkas biner rilis dapat direproduksi dan ditandatangani. Jika Anda menjalankan Zebra, selalu baca [catatan rilis](https://github.com/ZcashFoundation/zebra/releases).

## Halaman terkait

- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): komite yang dipilih oleh ZCAP milik Foundation
- [ZODL](/zcash-organizations/zodl) dan [Shielded Labs](/zcash-organizations/shielded-labs): organisasi yang bekerja sama dengan Foundation
- [Arborist Calls](/zcash-community/arborist-calls): panggilan rutin Foundation tentang protokol
- [ZK AV Club](/zcash-organizations/zkav): grup media komunitas yang bermula sebagai A/V Club milik Foundation
- [Ironwood](/zcash-tech/ironwood): peningkatan yang diimplementasikan Foundation di Zebra

## Sumber

- [Zcash Foundation: Tinjauan Tahun 2025](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401), Zcash Community Forum, Januari 2026
- [Zcash Foundation 2026: Pengelolaan dan Inovasi](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477), Zcash Community Forum, Januari 2026
- [Zcash Foundation Menunjuk David Campbell sebagai Direktur Eksekutif](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/), Zcash Foundation, 20 Oktober 2026
- [Mengundurkan diri dari Zcash Foundation](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381), Alex Bornstein, Zcash Community Forum
- [Zcash Foundation Laporan Q2 2026](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [Zcash Foundation Mengumumkan Penunjukan Pemimpin Baru](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/), November 2025
- [Zcash Foundation merilis patch untuk 2 kerentanan Zebra kritis, melaporkan pengeluaran Q1 sebesar $817 ribu](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/), Bitcoin.com
- [Zcash Foundation](https://zfnd.org/)
