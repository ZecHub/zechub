# Shielded Labs

**Shielded Labs** adalah organisasi independen berbasis donasi yang berlokasi di Swiss dan menambah kapasitas rekayasa serta riset untuk Zcash. Misi yang dinyatakannya adalah membangun uang privat yang tak dapat dihentikan, yang memberdayakan kebebasan manusia dan kedaulatan diri, dengan fokus pada keberlanjutan, keamanan, dan skalabilitas jaringan.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## Sekilas

| | |
|---|---|
| **Berbasis di** | Swiss, didirikan sebagai asosiasi Swiss |
| **Pendanaan** | Donasi dari para pemegang Zcash dan pendukung |
| **Dana Pengembangan** | Beroperasi secara independen dari Dana Pengembangan dan hadiah blok |
| **Hubungan dengan pihak lain** | Bukan bagian dari Electric Coin Company, Zcash Foundation, maupun Zcash Community Grants |
| **Fokus** | Riset protokol dan rekayasa, bukan produk konsumen |

## Proyek

| Proyek | Deskripsi |
|---|---|
| [Mekanisme Keberlanjutan Jaringan](https://shieldedlabs.net/nsm/) | Perubahan yang diusulkan untuk mendukung keberlanjutan jangka panjang batas suplai 21 juta ZEC milik Zcash, termasuk pembakaran sukarela, kurva penerbitan yang lebih mulus, dan pembakaran biaya, yang dijelaskan dalam ZIP 233, 234, dan 235 |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | Peningkatan konsensus hibrida yang diusulkan, yang menambahkan finalitas proof-of-stake pada produksi blok proof-of-work milik Zcash. Lihat [ProtokolCrosslink](/zcash-tech/crosslink-protocol) |
| [Biaya Dinamis](https://shieldedlabs.net/fees/) | Pengembangan biaya transaksi yang didorong pasar dan didasarkan pada transaksi yang sebanding |
| [Zero](https://shieldedlabs.net/zero/) | Serangkaian perangkat lunak infrastruktur Zcash open-source untuk exchange, pool penambangan, penyedia dompet, dan organisasi lainnya |
| [Ironwood](https://shieldedlabs.net/ironwood/) | Peningkatan jaringan dan pool terlindungi baru yang memulihkan keabsahan suplai yang beredar agar dapat diverifikasi setelah kerentanan Orchard |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Riset dan rekayasa untuk mengembangkan kriptografi pascakuantum dengan tingkat jaminan tinggi untuk Zcash |

Shielded Labs juga mendukung operator node dengan infrastruktur yang berjalan dalam jangka panjang serta dukungan tingkat perusahaan.

## Epoch

Epoch diumumkan pada 1 Oktober 2026. Tujuannya adalah menghadirkan kriptografi siap produksi dengan tingkat jaminan tinggi, yang tetap aman seiring berubahnya kemampuan penyerang, termasuk komputer kuantum, serangan berbantuan AI, dan pihak yang didukung negara. Kriptografi ini menggunakan verifikasi formal untuk menunjukkan bahwa implementasi sesuai dengan rancangan kriptografi.

Proyek ini dipimpin oleh tiga kriptografer:

- **Ulrich Haböck**, Kepala Kriptografer. Sebelumnya, ia adalah kriptografer di StarkWare dan kriptografer terapan di Polygon Labs (Polygon Zero).
- **Luke Edwards**, Insinyur Kriptografi. Sebelumnya, ia bergabung dengan tim rekayasa kriptografi Aztec sejak 2022, terakhir sebagai pemimpin teknis.
- **Suyash Bagad**, Insinyur Kriptografi. Sebelumnya, ia bekerja di Aztec, tempat ia mengerjakan pustaka kriptografi Barretenberg dan keluarga sistem proof PLONK.

Fase 1 berfokus pada riset dan desain: meninjau riset yang sudah ada, mengevaluasi konstruksi kandidat berdasarkan persyaratan keamanan dan kinerja Zcash, serta menyusun proposal desain pascakuantum yang konkret, berkoordinasi dengan [Proyek Tachyon](/zcash-tech/project-tachyon) dan upaya lainnya. Targetnya adalah implementasi siap produksi pada akhir 2027 yang dapat menjadi dasar bagi peningkatan jaringan di masa mendatang. Shielded Labs menyatakan bahwa proyek ini harus memberikan keamanan setidaknya 128 bit, mengandalkan asumsi yang minimal dan dipahami dengan baik, serta diverifikasi secara formal.

## Ironwood

Pada 2026, peneliti keamanan Shielded Labs, Taylor Hornby, menemukan kerentanan pemalsuan kritis di pool terlindungi Orchard. Kerentanan tersebut diperbaiki melalui peningkatan jaringan darurat yang dipimpin oleh ZODL.

[Ironwood](/zcash-tech/ironwood) kemudian memulihkan keyakinan independen terhadap suplai yang beredar. Proyek ini membuat pool terlindungi baru yang menggunakan sirkuit Orchard yang telah diperbaiki dan menutup pool Orchard yang asli, sehingga dana hanya dapat keluar darinya melalui turnstile yang sudah ada pada Zcash. Project Tachyon, Valar Group, dan ZODL membantu menentukan arsitektur, menulis aturan konsensus, dan melakukan verifikasi formal. Zcash Foundation mengimplementasikan Ironwood di Zebra. Shielded Labs turut menemukan dan memperbaiki kerentanan, merancang dan meninjau solusi, serta mempersiapkan ekosistem untuk aktivasi.

## Informasi tata kelola

Shielded Labs menerbitkan [halaman tata kelola](https://shieldedlabs.net/governance/) yang melacak jajak pendapat protokol, partisipasi ZCAP, pendanaan yang diarahkan oleh pemegang koin, dan dompet yang mendukung pemungutan suara.

Zcash tidak menggunakan tata kelola on-chain otomatis untuk perubahan protokol. Jajak pendapat dan masukan komunitas merupakan sinyal yang bersifat konsultatif dan menjadi masukan bagi proses konsensus umum. Halaman Shielded Labs dimaksudkan untuk memudahkan pemantauan dan verifikasi sinyal tersebut. Lihat [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting) dan [Ikhtisar Pendanaan & Tata Kelola](/zcash-community/zcash-governance).

## Pendanaan

Shielded Labs didanai oleh donasi. Dua pemberian donasi telah diumumkan kepada publik:

- Pada 20 Januari 2026, Tyler dan Cameron Winklevoss menyumbangkan 3.221 ZEC, senilai sekitar USD 1,2 juta saat itu, untuk mendukung Mekanisme Keberlanjutan Jaringan, Crosslink, dan Biaya Dinamis. Itu adalah donasi kedua mereka; donasi pertama, pada 2023, membantu membentuk tim Crosslink ([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- Pada 6 Februari 2026, Vitalik Buterin memberikan donasi kedua kepada Crosslink untuk membantu mengembangkannya dari prototipe menjadi testnet persisten dengan insentif, lalu menuju kesiapan produksi.

## Cara bekerja sama dengan pihak lain

Shielded Labs menetapkan prioritasnya sendiri, mengikuti proses ZIP, dan menyatakan bahwa mereka bekerja sama erat dengan ZODL dan Zcash Foundation.

## Halaman terkait

- [CrosslinkProtokol](/zcash-tech/crosslink-protocol): desain finalitas proof-of-stake yang sedang dikerjakan oleh Shielded Labs
- [Ironwood](/zcash-tech/ironwood): peningkatan yang memulihkan suplai yang beredar
- [Proyek Tachyon](/zcash-tech/project-tachyon): upaya penskalaan yang dikoordinasikan oleh Epoch
- [ZODL](/zcash-organizations/zodl) dan [Zcash Foundation](/zcash-organizations/zcash-foundation): organisasi yang bekerja sama dengan Shielded Labs
- [Obscura Labs](/zcash-organizations/obscura-labs): organisasi independen di Nigeria yang dalam pengumumannya menyampaikan terima kasih atas dukungan Shielded Labs

## Sumber

- [Shielded Labs: proyek](https://shieldedlabs.net/projects/), [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/), dan [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: Organisasi Independen Non-AS](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), Zcash Community Forum
- [Si kembar Winklevoss menyumbangkan $1,2 juta dalam ZEC untuk mendukung pengembangan Zcash independen](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block.
