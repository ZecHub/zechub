# Arti: Klien Tor di Rust

Arti adalah penulisan ulang klien Tor oleh Proyek Tor dalam Rust. Dirancang agar modular, dapat disematkan, dan siap produksi, dengan protokol anonimitas yang sama seperti implementasi C serta keamanan memori dari bahasanya.

> **Status.** Rilis terbaru adalah Arti 2.6.0 (1 September 2026), menurut pengumuman Proyek [Tor](https://blog.torproject.org/arti_2_6_0_released/). Kontrol kemacetan dan enkripsi Counter Galois Onion kini selalu aktif. Menjalankan Arti sebagai **relay** masih dalam pengembangan, jadi saat ini hanya berfungsi sebagai klien. **Tidak ada biner siap pakai resmi**: kamu harus membangunnya dari kode sumber, seperti di bawah ini.

## Instal dan jalankan Arti sebagai proxy SOCKS

<PointList>

<PointItem n="1" title="Install Rust">

Instal toolchain Rust yang berfungsi dari situs web [Rust](https://www.rust-lang.org/) (di Windows, gunakan [rustup](https://rustup.rs/) dan Visual Studio Build Tools), lalu periksa:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

Biner dibuat di `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Perintah ini menjalankan Arti sebagai proxy SOCKS5 pada port 9150, port yang sama dengan yang digunakan Browser Tor.

</PointItem>

<PointItem n="5" title="Point your applications at it">

Di pengaturan proxy browser atau aplikasi lain, atur proxy SOCKS5 ke `localhost:9150`. Lalu lintas dari aplikasi tersebut akan melewati jaringan Tor.

</PointItem>

</PointList>

## Cara kerjanya

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Aplikasi berkomunikasi dengan Arti melalui SOCKS5, lalu Arti berkomunikasi dengan jaringan Tor, sehingga lalu lintasmu dianonimkan saat keluar.

## Berkontribusi

Kode sumbernya tersedia di repositori [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Basis kode ini masih terus berubah, jadi bersiaplah menghadapi refaktor seiring hadirnya fitur-fitur baru.

1. Fork repositori di GitLab (kamu perlu memiliki akun).
2. Tambahkan fork-mu sebagai remote, dengan mengganti `_name_` dengan nama pengguna GitLab milikmu:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Buat merge request dari fork-mu di `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Selama peninjauan, tambahkan commit baru alih-alih melakukan rebase dan squash; gunakan commit `fixup!` atau `squash!` jika perlu agar nantinya bisa di-squash otomatis.
