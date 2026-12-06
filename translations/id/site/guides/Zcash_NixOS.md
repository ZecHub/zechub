<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Menjalankan Layanan Zcash di NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) adalah sekumpulan paket Nix dan modul NixOS untuk stack node Zcash, yang diterbitkan oleh [Cypherpunk](https://cypherpunk.com/) di bawah lisensi MIT. Setiap paket dibangun dari tag atau commit upstream yang dipatok, dan setiap layanan berjalan sebagai unit systemd yang tersandbox. Di NixOS, full node dengan indexer di sebelahnya cukup dikonfigurasi dalam beberapa baris, alih-alih melalui build manual, akun pengguna, dan file layanan yang ditulis sendiri.

## Ringkasnya

* Satu flake menyediakan `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer, dan zpay, yang dibangun dari sumber yang dipatok untuk `x86_64-linux`, `aarch64-linux`, dan `aarch64-darwin`.
* Di NixOS, `services.zcash.<service>.<name>` mendeklarasikan satu instance: unit systemd `<service>-<name>` miliknya sendiri, direktori status `/var/lib/<service>-<name>` miliknya sendiri, serta penggunanya sendiri. Node Mainnet dan Testnet dapat berjalan berdampingan.
* Unit-unit tersebut memiliki jenis sandboxing systemd yang sama seperti panduan [Hardened Zebra Full Node](/guides/hardened-zebrad), yang ditulis sekali untuk setiap layanan. RPC tetap berada di localhost dengan autentikasi cookie, dan `openFirewall` hanya membuka port peer-to-peer.
* Indexer dapat mengikuti node pada host yang sama: indexer dimulai setelah RPC node merespons dan membaca cookie node melalui systemd, sehingga keduanya tetap menggunakan pengguna terpisah.
* Binary cache opsional menghemat waktu kompilasi hingga berjam-jam. Menggunakannya berarti memercayai CI proyek. Tanpanya, semuanya dibangun dari sumber.

## Yang dipaketkan

Versi dipatok pada `main` per 18 November 2026. Proyek memperbaruinya saat rilis upstream tersedia (pada 17 November saja: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), jadi periksa [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) untuk patokan saat ini.

| Paket | Apa itu | Dipatok | Biner |
| --- | --- | --- | --- |
| `zakura` | Full node [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Node Zcash Foundation milik [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Indexer dan server dompet ringan milik Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Indexer alfa milik Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Server dompet ringan dengan node Zakura tersemat | Snapshot tidak stabil (17 November 2026) | `ztreamerd` |
| `lightwalletd` | Server light-client Go ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Server light-client Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Dompet RPC yang menggantikan dompet zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Fasilitator pembayaran untuk x402 dan MPP | Snapshot tidak stabil (21 Juli 2026) | `zpay-runtime`, `zspend-runtime` |

Tidak ada paket zcashd: zcashd telah dihentikan (lihat [Full Nodes](/zcash-tech/full-nodes)).

## Mencoba biner tanpa memasang

Dengan Nix terpasang (flakes diaktifkan), paket apa pun dapat dijalankan langsung dari repositori:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Menjalankan node di NixOS

Tambahkan flake sebagai input dan impor modulnya ke dalam flake sistem kamu:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Node Mainnet Zebra, dengan RPC-nya di localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Ini membuat unit `zebra-mainnet` dengan statusnya di `/var/lib/zebra-mainnet`. `settings` dituliskan sebagai file TOML milik node itu sendiri, sehingga setiap opsi dari buku [Zebra](https://zebra.zfnd.org) dapat digunakan di sana. Zakura bekerja dengan cara yang sama di bawah `services.zcash.zakura.<name>`. Untuk node Testnet di sebelahnya, tambahkan instance kedua dengan `settings.network.network = "Testnet"` dan port RPC yang berbeda.

`sudo systemctl status zebra-mainnet` dan `journalctl -u zebra-mainnet -f` menunjukkan apa yang sedang dilakukan node.

## Menambahkan indexer untuk dompet ringan

Node saja tidak melayani dompet ringan (lihat [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino dapat mengikuti node di atas:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Dengan `node` diatur, unit Zaino dimulai begitu RPC node merespons, dimulai ulang saat node dimulai ulang, dan mengautentikasi dengan cookie RPC node yang diserahkan systemd sebagai kredensial. lightwalletd dan lightwalletd-rs memiliki modul sendiri (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Keduanya tidak akan dibangun tanpa sertifikat dan kunci TLS (`tls.certFile`, `tls.keyFile`). Sakelar `insecureNoTLS` tersedia, tetapi dokumentasinya sendiri memperingatkan bahwa dompet mengirim pola kueri viewing key mereka melalui koneksi tersebut, jadi gunakan hanya di balik reverse proxy penghenti TLS pada host yang sama, atau dalam pengujian.

Daftar lengkap opsi tersedia di [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Opsi yang perlu diketahui

* **`services.zcash.binaryCache.enable`** menambahkan `cypherpunktech.cachix.org` sebagai substituter. Tanpanya, Zebra saja dapat membutuhkan waktu setengah jam atau lebih untuk dikompilasi. Modul menambahkannya melalui `nix.settings` karena `nixConfig` milik flake sendiri diam-diam diabaikan bagi pengguna Nix yang tidak dipercaya. Opsi ini nonaktif secara default, sehingga mengimpor modul tidak pernah menambahkan trust root dengan sendirinya.
* **`zakura.<name>.snapshot.enable`** memulihkan snapshot status chain yang diterbitkan alih-alih melakukan sinkronisasi dari genesis. Node yang dipulihkan dengan cara ini memercayai penerbit snapshot untuk riwayat yang dikandungnya; node yang melakukan sinkronisasi dari jaringan memverifikasinya. Unduhan berada di samping status sebelum diekstrak, sehingga disk memerlukan ruang untuk keduanya sekaligus.
* **`zakura.<name>.watchdog.enable`** memulai ulang node yang sedang berjalan tetapi berhenti mengikuti chain. Opsi ini memeriksa endpoint kesehatan `/ready`, sehingga `settings.health.listen_addr` harus diatur, dan hanya bertindak setelah node pernah siap, sehingga node yang melakukan sinkronisasi dari genesis tidak dimulai ulang berulang kali. `watchdog.stallAfter` (default 1800 detik) menetapkan berapa lama `/ready` harus gagal terlebih dahulu.
* **`services.zcash.zallet.acceptBetaRisk`** harus diatur ke `true` sebelum modul Zallet dapat dibangun sama sekali. Zallet adalah perangkat lunak beta yang menyimpan spending key, dan upstream menyarankan agar tidak menggunakannya untuk dana dalam jumlah signifikan.
* **`user`**: Secara default setiap instance berjalan sebagai `DynamicUser` systemd. Atur pengguna tetap hanya ketika layanan lain harus membaca file instance tersebut.
* Jika kamu menonaktifkan autentikasi cookie ketika RPC mendengarkan pada alamat non-loopback, build memperingatkan bahwa RPC tidak diautentikasi dan dapat dijangkau dari jaringan.

## Cakupan hardening

Setiap layanan berbagi satu blok hardening ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), dengan komentar yang menjelaskan setiap baris. Singkatnya: layanan hanya dapat menulis ke direktori statusnya sendiri, `/home` dan `/root` tidak terlihat, layanan dimulai tanpa capability dan tidak dapat memperoleh apa pun, tunable kernel, modul, serta log tidak dapat diakses, dan layanan hanya dapat membuka socket IPv4 dan IPv6. Setiap modul juga di-boot dalam pengujian VM di CI.

## Yang kamu percayai

[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) proyek ini sangat lugas mengenai hal ini, dan layak dibaca sebelum kamu menjalankan node darinya:

* **Dipatok, bukan diaudit.** Setiap paket mematok tag atau commit dan hash pohon sumbernya, ditambah hash dependensi yang dipaketkan, sehingga tag yang dipindahkan atau tarball yang diubah menyebabkan build gagal alih-alih membangun sesuatu yang lain. Packaging tidak meninjau kode upstream.
* **Tag upstream bertanda tangan diperiksa jika tersedia.** Saat ini itu berlaku untuk Zinder dan lightwalletd-rs; upstream lain menandatangani biner atau tidak menandatangani apa pun, jadi bagi mereka pematokan membuktikan bahwa sumber tidak pernah berubah setelah dipatok, bukan bahwa sumber berasal dari maintainer.
* **Dependensi dengan kerentanan yang diketahui dicantumkan, bukan ditambal.** Proses `cargo-audit` dan `govulncheck` harian melaporkan advisori dalam lockfile milik setiap upstream. Yang diterima, beserta alasan dan tanggal peninjauannya, berada di [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Test suite upstream tidak dijalankan** (test suite tersebut memerlukan peer aktif dan status chain). Setiap biner dijalankan sekali dan setiap modul di-boot dalam VM.
* **Binary cache menyajikan hasil build CI.** Hanya CI pada push ke `main` yang dapat menulis ke sana; pull request dan fork tidak dapat melakukannya. Biner yang di-cache belum tentu telah melewati smoke test-nya. Untuk memeriksa satu biner tanpa memercayai cache, bangun ulang secara lokal (`nix build --rebuild`) dan bandingkan.
* **Tempat melaporkan.** Masalah packaging dilaporkan ke advisori keamanan pada repositori zcash.nix. Kerentanan dalam Zebra, Zallet, Zaino, atau proyek lain yang dipaketkan dilaporkan ke upstream, bukan ke zcash.nix.

## Kesalahan Umum

* **Mengira `nixConfig` mengaktifkan cache.** Bagi pengguna Nix yang tidak dipercaya, `--accept-flake-config` diam-diam diabaikan, dan tanda pertama adalah kompilasi yang sangat lama. Gunakan `services.zcash.binaryCache.enable` (atau `nix.settings` milik kamu sendiri) sebagai gantinya.
* **Menjalankan hanya node dan mengharapkan dompet ringan terhubung.** Tambahkan Zaino, adapter lightwalletd milik Zinder, atau lightwalletd di sebelahnya.
* **Mengekspos RPC untuk memperbaiki masalah koneksi.** Pertahankan RPC di `127.0.0.1` dan jalankan indexer pada host yang sama dengan `node` diatur. `openFirewall` sengaja tidak pernah membuka port RPC.
* **Mengaktifkan watchdog tanpa alamat kesehatan.** Modul berhenti dengan kesalahan sampai `settings.health.listen_addr` diatur.
* **Menganggap versi yang dipatok sebagai rekomendasi.** Zinder bersifat alfa, Zallet bersifat beta, dan Ztreamer adalah snapshot yang belum dirilis. Pematokan menjadikannya reproducible, bukan stabil.

## Halaman terkait

* [Full Nodes](/zcash-tech/full-nodes) - Apa yang dilakukan full node, dan implementasi mana yang tersedia
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Jenis sandbox systemd yang sama, disiapkan secara manual di Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - Implementasi node kedua, yang di-fork dari Zebra
* [Zaino](/zcash-tech/zaino) dan [Zinder](/zcash-tech/zinder) - Indexer yang dapat dijalankan zcash.nix di samping node
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - Server yang dikueri oleh dompet ringan
* [Panduan Migrasi: zcashd ke zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - Berpindah dari zcashd yang telah dihentikan

## Di mana saya dapat mempelajari lebih lanjut?

* [zcash.nix di GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING, dan SECURITY
* [Semua opsi NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Manual NixOS: flakes dan modul](https://nixos.org/manual/nixos/stable/)
