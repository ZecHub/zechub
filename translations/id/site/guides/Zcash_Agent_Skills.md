<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Agent Skills: Pengetahuan Zcash Terkini untuk Agen Pengodean AI

[zcash-skills](https://github.com/zcashlabs/zcash-skills) adalah kumpulan agent skills sumber terbuka yang diterbitkan oleh [Zcash Labs](/zcash-organizations/zcash-labs). Skill adalah file `SKILL.md` yang dibaca agen pengodean AI sebelum mengerjakan tugas, disertai catatan referensi yang lebih panjang. Kumpulan ini dibuat karena sebagian besar model mempelajari Zcash yang lebih lama: menurut kata-katanya sendiri, "`zcashd` sudah usang, pool Orchard dibekukan pada NU6.3 dan digantikan oleh Ironwood, dan stack pengembangannya adalah Zakura + lightwalletd/Zaino + crate `librustzcash`/`zakura-*`."

Halaman ini merangkum cakupan skill, cara memasangnya, dan sejauh mana kamu dapat memercayainya. Isinya mengikuti repositori hingga akhir November 2026 (skill terakhir diverifikasi pada 26 November 2026). [README](https://github.com/zcashlabs/zcash-skills#readme) proyek ini adalah rujukan utama.

## Ringkasan

- **14 skill dalam dua kelompok.** Delapan skill umum (dompet, pembayaran, light client, aturan protokol, node Zakura, SDK zcash.js, migrasi Sprout, dan router yang memilih skill yang tepat) serta enam skill untuk bekerja di dalam stack Regtest [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Pasang seluruh folder.** Skill saling terhubung, jadi menyalin hanya sebagian akan merusak peruteannya.
- **Fakta dilacak dalam satu tabel.** Klaim yang sensitif terhadap versi dan tanggal disimpan di [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), dan pemeriksa serta tugas terjadwal setiap malam menandai teks skill yang tidak sesuai dengannya.
- **Periksa tanggal sebelum mengandalkannya.** Repositori skill terakhir memverifikasi faktanya pada 26 November 2026 dan kini mencatat dengan benar bahwa NU7 sudah aktif. NU7 aktif di Mainnet pada blok 3,543,405 pada 6 November 2026 (lihat [NU7](/zcash-tech/nu7)). Tag image dan versi paket masih dapat berubah; periksa ulang informasi yang terkait ketinggian blok atau versi.
- **Berlisensi MIT.** Branch default adalah `add-initial-skills`, bukan `main`.

## Skill

| Skill | Cakupan |
|:--|:--|
| `zcash` | Titik awal saat tugas melintasi batas dompet, pembayaran, light client, node, atau protokol, atau saat tidak jelas lapisan mana yang bertanggung jawab |
| `zcash-wallet` | Akun, seed, kunci, viewing key, Unified Address, pemilihan receiver, dan permintaan pembayaran ZIP 321 |
| `zcash-payments` | Membuat, menandatangani, mengirim, mencoba ulang, dan melacak pembayaran: pemilihan input, biaya ZIP 317, memo, kedaluwarsa, konfirmasi |
| `zcash-light-client` | Sinkronisasi compact block, birthday, penemuan note, pohon commitment, reorg, dan pemulihan dompet menggunakan lightwalletd atau Zaino |
| `zcash-protocol` | Aturan konsensus, aktivasi peningkatan jaringan, format transaksi (v5/v6), verifikasi proof, dan validasi node |
| `zcashjs` | SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) di Node.js dan browser: kueri chain, dompet lokal, pengiriman, shielding, penandatanganan PCZT |
| `zakura` | Menjalankan atau mengintegrasikan full node [Zakura](/zcash-tech/zakura-node): mode kompatibilitas zcashd, pruning dan snapshot, Regtest, stack P2P v2 eksperimentalnya |
| `sprout-rescue` | Memindahkan dana Sprout lama dengan alat migrasi milik zcashd (`z_setmigration`, `z_getmigrationstatus`) dan kompromi paparan transparan (lihat [Sprout](/zcash-tech/sprout)) |
| `ths` dan lima skill `ths-*` | Perubahan di dalam repositori Thus Spoke Zakura: launcher `ths`, server dompet, dashboard, verifikasi Docker langsung, dan rilis |

Skill `zcash-*` dirancang agar dapat digunakan dengan node atau library apa pun yang dipakai suatu proyek. Skill `ths-*` menjelaskan satu repositori, dan proyek ini meminta agen untuk memastikan perilakunya sesuai dengan `AGENTS.md` serta kode sumber milik repositori tersebut.

Setiap skill menjelaskan aturan yang cenderung keliru diterapkan agen. Beberapa contoh dari skill umum: simpan jumlah dalam satuan zatoshi bilangan bulat dan format ZEC hanya untuk ditampilkan; perlakukan pengiriman yang mengalami timeout sebagai hasil yang belum diketahui dan perlu direkonsiliasi, bukan sebagai kegagalan yang harus langsung dicoba ulang; permintaan ZIP 321 dengan parameter `req-` yang tidak dikenal dianggap tidak valid secara keseluruhan; biaya konvensional ZIP 317 adalah kebijakan dompet, bukan aturan konsensus.

## Instalasi

Clone repositorinya lalu salin seluruh folder `skills/` ke direktori skill agenmu. README mencantumkan dua lokasi tujuan:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Jika agen membaca URL, arahkan ke [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). File root tersebut mengarahkan ke tiap skill; file itu adalah titik masuk, bukan skill tersendiri. Kumpulan skill yang sama juga dapat ditelusuri di [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Untuk mencoba skill dengan stack nyata, jalankan [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), lingkungan Regtest sementara (node, server light wallet, dashboard, faucet, dan dompet pengembangan) yang menjadi dasar beberapa skill. Panduan ZecHub [Thus Spoke Zakura di Akash](/guides/thus-spoke-zakura-akash) menunjukkan salah satu cara untuk menjalankannya.

## Cara fakta tetap mutakhir

Klaim yang dapat kedaluwarsa, seperti ketinggian aktivasi upgrade, branch ID, tag image, dan versi paket, disimpan dalam satu tabel, `docs/versioned-facts.md`, masing-masing dengan nilai, tanggal "diverifikasi", dan sumber. `python3 docs/check-facts.py` melaporkan teks skill yang bertentangan dengan tabel, dan `--upstream` juga membandingkan tabel dengan sumber hulu yang dicantumkannya. Alur kerja pemeriksaan perbedaan yang dijalankan setiap malam akan gagal jika menemukan salah satu jenis ketidakcocokan. Sejak 5 November 2026, pemeriksa hanya menerima sumber GitHub dari organisasi resmi Zcash.

Pemeriksaan ini mendeteksi teks skill yang tidak sesuai dengan tabel, tetapi tidak mendeteksi tabel yang sudah tertinggal dari kondisi jaringan. Repositori skill terakhir memverifikasi faktanya pada 26 November 2026 dan kini mencatat bahwa NU7 sudah aktif di Mainnet. Snapshot tabel sebelumnya masih menyebut NU7 sebagai draf dan menetapkan image node Thus Spoke Zakura pada `zakuracore/zakura:1.7.0` (Zakura telah merilis versi 1.8.x). Periksa informasi yang terkait ketinggian blok, versi, atau upgrade di halaman [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) dan [Network Upgrades](/start-here/network-upgrades), atau ZIP sebelum menindaklanjutinya.

## Evaluasi

Repositori ini menyertakan [evaluasi agen](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) yang terpisah dari pemeriksa fakta. Ada tiga tugas investigasi sumber pada Thus Spoke Zakura, masing-masing dengan empat kriteria peninjauan, serta tujuh belas permintaan perutean (sepuluh yang seharusnya memilih skill tertentu dan tujuh kasus hampir cocok yang seharusnya tidak). Setiap tugas dijalankan dua kali dengan sumber yang sama dan versinya dipatok: sekali dengan skill terkait dan sekali tanpa skill, dalam sesi `codex exec` baru yang hanya dapat membaca dan menggunakan pengaturan model yang sama. README menyebutnya "uji ablation pemuatan skill yang eksplisit, bukan pengujian pemanggilan otomatis bawaan": pengujian ini mengukur apakah skill membantu setelah dimuat, bukan apakah agen dapat menemukannya sendiri.

## Batasan

- **Skill ini adalah panduan, bukan spesifikasi.** [spesifikasi protokol](https://zips.z.cash/protocol/protocol.pdf) dan [ZIP](https://zips.z.cash) tetap menjadi rujukan utama. `SKILL.md` root itu sendiri memperingatkan agen bahwa ZIP draf, konvensi dompet, dan aturan konsensus memiliki tingkat otoritas yang berbeda.
- **Hanya mencerminkan kondisi pada suatu waktu.** Baca tanggal "diverifikasi" pada tabel fakta. Skill yang benar untuk satu rilis dapat menjadi keliru setelah peningkatan jaringan berikutnya.
- **Cakupannya sengaja terbatas.** Enam dari empat belas skill dikhususkan untuk Thus Spoke Zakura. Proyek yang dibangun di atas Zebra, Zallet atau SDK seluler hanya mendapatkan skill umum.

## Riwayat

Skill `zcash-*` dan `ths-*` berasal dari [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) dan diperbarui berdasarkan kode sumber Thus Spoke Zakura terkini. Zcash Labs membuat repositori ini pada 30 September 2026, menambahkan skill `zcashjs` dan `sprout-rescue` pada bulan Oktober, dan memiliki pull request terbuka untuk skill penjelajah ShieldedScan.

## Halaman Terkait

- [Zcash Labs](/zcash-organizations/zcash-labs): organisasi di balik skill, zcash.js dan Thus Spoke Zakura.
- [Zcash Panduan Developer JS](/guides/zcash-js): SDK yang dibahas oleh skill `zcashjs`.
- [Thus Spoke Zakura di Akash](/guides/thus-spoke-zakura-akash): menjalankan stack Regtest yang dijelaskan oleh skill `ths-*`.
- [Zakura Node](/zcash-tech/zakura-node): full node yang dibahas oleh skill `zakura`.
- [Sumber Daya Developer](/start-here/developer-resources): peta yang lebih luas untuk alat developer Zcash.

## Sumber

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (repositori)
- [Situs indeks skill](https://zcashlabs.github.io/zcash-skills/)
- [Tabel fakta berversi](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Evaluasi agen](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Terakhir diperbarui:** November 2026
