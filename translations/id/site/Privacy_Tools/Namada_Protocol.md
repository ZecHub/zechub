[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Protokol Namada

Namada adalah blockchain Layer 1 dengan mekanisme proof-of-stake yang dirancang untuk privasi lintas-chain yang tidak bergantung pada jenis aset. Aset apa pun yang mencapai Namada, baik fungibel maupun tidak, dapat dipindahkan melalui satu pool terlindungi bersama yang menggunakan versi lebih canggih dari desain Sapling milik Zcash.

> **Status.** Mainnet Namada diluncurkan pada Desember 2024. Aliansi dengan Zcash yang dijelaskan di bawah ini bermula dari proposal tahun 2023. Airdrop terlindungi ZEC–NAM masih dalam tahap perumusan di utas Zcash Community Forum pada 2025 dan 2026, dan bridge Zcash–Namada belum dikonfirmasi aktif. Periksa [forum](https://forum.zcashcommunity.com) dan [namada.net](https://namada.net/blog) sebelum mengandalkan salah satunya.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Cara kerja privasinya

Namada menggunakan **Multi-Asset Shielded Pool (MASP)**, versi lebih canggih dari sirkuit Sapling Zcash. Semua aset yang didukung, termasuk NFT yang di-bridge melalui ETH, ATOM, dan NAM, berbagi set terlindungi yang sama. Jadi, transfer terlindungi tampak sama apa pun aset yang dipindahkan.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **Satu set bersama.** Privasi tidak terbagi berdasarkan aset. Token dengan volume rendah mendapat perlindungan yang sama dengan token yang ramai digunakan, dan semakin banyak pengguna membuat set ini semakin baik bagi semua orang.
- **zk-SNARKs untuk semua token.** Namada mentransfer token native dan non-native, fungibel dan non-fungibel secara privat dengan zk-SNARKs, seperti yang dilakukan Zcash untuk ZEC.
- **Imbalan untuk set terlindungi.** Sirkuit MASP yang diperbarui menyertakan Convert Circuit yang memberi imbalan kepada orang-orang yang menyimpan aset terlindungi. Namada menganggap set terlindungi sebagai barang publik yang tidak eksklusif dan tidak bersifat rival, sehingga imbalannya turut membiayai privasi.

Baca selengkapnya dalam [pengantar protokol](https://namada.net/blog/what-is-namada) dari Namada.

## Menghubungkan ke chain lain

- **IBC.** Namada terhubung ke chain berfinalitas cepat apa pun yang mendukung protokol Inter-Blockchain Communication.
- **Bridge Ethereum.** Bridge dua arah tanpa kepercayaan merupakan bagian dari protokol itu sendiri, bukan sistem terpisah. Validator Namada menjalankannya bersama perangkat lunak inti dan bertindak sebagai relayer untuk transfer ke Namada. Transfer ke Ethereum menggunakan relayer eksternal, yang tidak bertanggung jawab memvalidasi atau mengamankan bridge.
- **Keamanan.** Bridge menerapkan kontrol arus pada setiap koneksi, dan transfer Ethereum yang bermasalah dianggap sebagai pelanggaran yang dapat berujung pada slashing.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## Kecepatan dan biaya

Namada memadukan pembuatan proof yang cepat dengan konsensus Byzantine Fault Tolerant (BFT) modern. Proof yang lebih murah membuat transfer terlindungi cepat diverifikasi, sementara konsensus BFT memberikan finalitas: setelah transaksi dikonfirmasi, transaksi itu tidak dapat dibatalkan. Hal ini menghilangkan risiko pembelanjaan ganda atau rollback. Menurut proyek ini, perpaduan tersebut menghasilkan biaya rendah dan konfirmasi cepat.

## Namada dan Zcash

Dalam [RFC untuk aliansi strategis](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), tim Namada mengusulkan tiga hal yang melibatkan kedua aset, chain, dan komunitas:

1. **Pool hibah** untuk mendanai proyek yang bermanfaat bagi Zcash dan Namada.
2. **Airdrop NAM** kepada para pemegang ZEC.
3. **Bridge dengan kepercayaan minimal** antara Zcash dan Namada. Pemegang ZEC (Zolders) kemudian dapat menggunakan ZEC di Namada dan melalui bridge ini menjangkau ekosistem Cosmos dan Ethereum yang lebih luas.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

Diskusi berlanjut di [Zcash Community Forum](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Tautan

- [Namada situs](https://namada.net/)
- [Namada blog](https://namada.net/blog)
- [Namada dokumentasi](https://docs.namada.net/)
- [Video resmi: aliansi strategis Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
