# Arti: klien Tor di Rust

Arti adalah penulisan ulang klien Tor di Rust oleh Project Tor. Klien ini dirancang modular, dapat disematkan, dan siap produksi, dengan protokol anonimitas yang sama seperti implementasi C, serta keamanan memori dari bahasanya.

> **Status.** Rilis terbaru adalah Arti 2.6.0 (1 September 2026), menurut pengumuman Project [Tor](https://blog.torproject.org/arti_2_6_0_released/). Kontrol kemacetan dan enkripsi Counter Galois Onion kini selalu aktif. Menjalankan Arti sebagai **relay** masih dalam pengembangan, jadi saat ini klien ini hanya berfungsi sebagai klien. **Tidak ada biner prabuat resmi**: kamu harus membangunnya dari kode sumber seperti di bawah ini.

## Instal dan jalankan Arti sebagai proksi SOCKS

<PointList>

<PointItem n="1" title="Instal Rust">

Instal toolchain Rust yang berfungsi dari situs web [Rust](https://www.rust-lang.org/) (di Windows, gunakan [rustup](https://rustup.rs/) dan Visual Studio Build Tools), lalu periksa instalasinya:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Klon repositori Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Bangun biner">

```sh
cargo build -p arti --release
```

Biner dibuat di `target/release/arti`.

</PointItem>

<PointItem n="4" title="Mulai proksi SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Perintah ini menjalankan Arti sebagai proksi SOCKS5 di port 9150, port yang sama dengan yang digunakan Browser Tor.

</PointItem>

<PointItem n="5" title="Arahkan aplikasi kamu ke proksi ini">

Di pengaturan proksi browser atau aplikasi lainnya, tetapkan proksi SOCKS5 ke `localhost:9150`. Lalu, lalu lintas dari aplikasi tersebut akan melewati jaringan Tor.

</PointItem>

</PointList>

## Cara kerjanya

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Aplikasi berkomunikasi dengan Arti melalui SOCKS5, lalu Arti berkomunikasi dengan jaringan Tor, sehingga lalu lintas kamu dianonimkan saat keluar.

## Berkontribusi

Kode sumbernya ada di repositori [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Basis kode ini masih terus berubah, jadi nantikan refactoring seiring hadirnya fitur baru.

1. Fork repositori di GitLab (kamu perlu memiliki akun).
2. Tambahkan fork kamu sebagai remote, ganti `_name_` dengan nama pengguna GitLab kamu:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Buat merge request dari fork kamu di `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Selama peninjauan, tambahkan commit baru alih-alih melakukan rebase dan squash; gunakan commit `fixup!` atau `squash!` jika perlu agar commit tersebut dapat di-squash otomatis nanti.
