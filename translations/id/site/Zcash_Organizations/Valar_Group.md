# Valar Group

**Valar Group** adalah kelompok rekayasa independen yang berupaya meningkatkan skalabilitas Zcash dan mengembangkan tata kelola privat bagi para pemegang ZEC. Proyek utamanya adalah Shielded Vote, sistem pemungutan suara privat bagi pemegang koin, dan [Zakura](/zcash-tech/zakura-node), full node Zcash yang dipimpinnya bersama Project Tachyon.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## Sekilas

| | |
|---|---|
| **Dipimpin oleh** | Dev Ojha, salah satu pendiri Osmosis |
| **Fokus** | Tata kelola privat bagi pemegang koin, perangkat lunak full node, sinkronisasi dompet, dan skalabilitas jaringan |
| **Proyek utama** | Shielded Vote, Zakura, Private Information Retrieval (PIR) |
| **Bekerja sama dengan** | Project Tachyon, ZODL, Zcash Foundation, dan Shielded Labs |

Valar Group berperan sebagai kontributor independen dan tidak memiliki protokol tersebut. Perubahan protokol tetap melalui ZIP, implementasi, peninjauan, dan penyampaian sinyal dari komunitas. Perannya adalah merancang, membangun, dan menerbitkan sistem yang membuat proses tersebut dapat dijalankan secara praktis.

## Shielded Vote

Zcash tidak memiliki tata kelola on-chain otomatis. Jajak pendapat pemegang koin merupakan sinyal rekomendasi yang menjadi masukan bagi proses konsensus kasar yang lebih luas. Valar Group membangun **Shielded Vote** agar para pemegang dapat memberikan suara dari saldo terlindungi tanpa mengungkapkan identitas atau jumlah kepemilikan mereka.

Cara kerjanya secara singkat:

- **Satu ZEC, satu suara.** Setiap Ironwood ZEC yang dimiliki pada ketinggian snapshot dihitung sebagai satu suara. Pemilih membuktikan bahwa mereka memiliki saldo yang belum dibelanjakan pada ketinggian tersebut dan membuat catatan pemungutan suara yang dikendalikan oleh kunci tata kelola terpisah.
- **Jumlah terenkripsi.** Setiap suara dibagi menjadi 16 bagian terenkripsi dan dikirim ke server pengiriman pada waktu acak, sehingga suara tidak dapat dikaitkan dengan catatan yang mendasarinya. Jumlahnya dijumlahkan menggunakan enkripsi homomorfik.
- **Proof privat.** Private Information Retrieval digunakan untuk membuktikan bahwa sebuah catatan belum dibelanjakan tanpa mengungkapkan nullifier-nya. Unggahan forum menyebutkan bahwa komponen PIR diaudit oleh Zellic.
- **Kendali bersama.** Dalam rancangan yang diusulkan, multisig koordinator yang terdiri dari 2 dari 5 perwakilan Project Tachyon, Zcash Foundation, ZODL, Shielded Labs, dan Valar Group membuat putaran pemungutan suara dan menerima validator. Setidaknya 10 validator menjalankan chain dan memegang bagian-bagian kunci dekripsi. Untuk mendekripsi hasil akhir, diperlukan ambang dua pertiga validator tersebut sehingga tidak ada satu pihak pun yang dapat membaca suara individual.

### Jajak pendapat NU7

Sistem Valar Group menjalankan jajak pendapat pemegang koin NU7 pada 2026. Hanya ZEC yang dapat dibelanjakan di Ironwood pada snapshot 24 Agustus yang dapat memberikan suara, dan pemungutan suara berlangsung dari 25 Agustus hingga 14 September. Hampir 2,4 juta dari sekitar 3,6 juta ZEC yang memenuhi syarat berpartisipasi, melampaui ambang partisipasi ZEC sebesar 1 juta. Lihat [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting) untuk mengetahui keputusan jajak pendapat dan cara berpartisipasi.

## Zakura

**Zakura** adalah full node Zcash yang dibangun berdasarkan codebase Zebra dan kompatibel dengan aturan konsensusnya. Valar Group dan Project Tachyon memimpinnya bersama. Versi 1.0.0 dirilis pada 15 Juli 2026, sebelum zcashd mencapai akhir masa dukungan pada 18 Juli. Perangkat lunak ini mendukung Ironwood, menawarkan mode kompatibilitas yang mengikuti antarmuka zcashd, dan dapat memulai dari snapshot. Lihat [Zakura Node](/zcash-tech/zakura-node) untuk fitur dan penyiapannya, serta [Full Node](/zcash-tech/full-nodes) untuk mengetahui perbandingannya dengan Zebra.

## Private Information Retrieval

Dompet terlindungi harus memindai banyak data chain. Valar Group membangun layanan dan pustaka PIR agar dompet dapat mengambil proof yang dibutuhkan tanpa mengunduh seluruh kumpulan nullifier dan tanpa mengungkapkan catatan mana yang dibutuhkan. PIR merupakan bagian inti Shielded Vote dan juga ditujukan untuk mempercepat sinkronisasi dompet privat secara lebih luas.

## Ironwood

Setelah kerentanan Orchard, Project Tachyon, Valar Group, dan ZODL membantu merumuskan arsitektur [Ironwood](/zcash-tech/ironwood), menulis aturan konsensusnya, serta melakukan pekerjaan verifikasi formal. Shielded Labs dan Zcash Foundation juga turut berpartisipasi, dan Foundation mengimplementasikan Ironwood di Zebra.

## Halaman terkait

- [Zakura Node](/zcash-tech/zakura-node): full node yang dipimpin bersama oleh Valar Group
- [Pemungutan Suara Pemegang Koin Terlindungi](/zcash-tech/shielded-coinholder-voting): cara kerja jajak pendapat dan cara memberikan suara
- [Project Tachyon](/zcash-tech/project-tachyon): upaya peningkatan skalabilitas yang dikerjakan bersama oleh Valar Group
- [Shielded Labs](/zcash-organizations/shielded-labs): salah satu dari lima organisasi dalam multisig Shielded Vote
- [ZODL](/zcash-organizations/zodl): organisasi lain dalam multisig Shielded Vote

## Sumber

- [Rantai Pemungutan Suara Pemegang Koin](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, Agustus 2026
- [Zcash Laporan Q3: Zakura Diluncurkan, Pasokan Privacy Pool Kembali ke 29%](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
