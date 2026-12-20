# Arti: Rust içindeki Tor istemcisi

Arti, Tor Project’in Rust içindeki Tor istemcisini yeniden yazdığı sürümdür. Modüler, gömülebilir ve üretime hazır olacak şekilde tasarlanmıştır; C uygulamasıyla aynı anonimlik protokollerini kullanır ve dilin bellek güvenliğinden yararlanır.

> **Durum.** En son sürüm, [Tor Project duyurusuna](https://blog.torproject.org/arti_2_6_0_released/) göre Arti 2.6.0’dır (1 Eylül 2026). Tıkanıklık denetimi ve Counter Galois Onion Şifreleme artık her zaman etkindir. Arti’i **röle** olarak çalıştırma özelliği hâlâ geliştirme aşamasındadır; bu nedenle şu anda yalnızca istemci olarak kullanılabilir. **Resmî, önceden derlenmiş ikili dosyalar yoktur**: Aşağıda anlatıldığı gibi kaynak koddan derlemeniz gerekir.

## Arti’i SOCKS proxy’si olarak kurma ve çalıştırma

<PointList>

<PointItem n="1" title="Rust’i kurun">

Çalışır durumdaki bir Rust araç zincirini [Rust web sitesinden](https://www.rust-lang.org/) kurun (Windows üzerinde [rustup](https://rustup.rs/) ve Visual Studio Build Tools’u kullanın), ardından kurulumunuzu kontrol edin:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Arti deposunu klonlayın">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="İkili dosyayı derleyin">

```sh
cargo build -p arti --release
```

İkili dosya `target/release/arti` konumunda oluşturulur.

</PointItem>

<PointItem n="4" title="SOCKS proxy’sini başlatın">

```sh
./target/release/arti proxy -p 9150
```

Bu komut, Arti’i 9150 numaralı bağlantı noktasında SOCKS5 proxy’si olarak başlatır. Bu, Tor Browser’ın kullandığı bağlantı noktasıyla aynıdır.

</PointItem>

<PointItem n="5" title="Uygulamalarınızı proxy’yi kullanacak şekilde ayarlayın">

Tarayıcınızın veya başka bir uygulamanın proxy ayarlarında SOCKS5 proxy’sini `localhost:9150` olarak belirleyin. Bu uygulamanın trafiği daha sonra Tor ağından geçer.

</PointItem>

</PointList>

## Birlikte nasıl çalışırlar

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Uygulama, SOCKS5 üzerinden Arti ile iletişim kurar; Arti ise Tor ağıyla iletişim kurar. Böylece trafiğiniz dışarı çıkarken anonimleştirilir.

## Katkıda bulunun

Kod, [Arti GitLab deposunda](https://gitlab.torproject.org/tpo/core/arti) bulunur. Kod tabanı hâlâ değişmektedir; yeni özellikler eklendikçe yeniden düzenlemeler yapılmasını bekleyin.

1. GitLab üzerinde depoyu çatallayın (bir hesaba ihtiyacınız var).
2. `_name_` yerine kendi GitLab kullanıcı adınızı yazarak çatalınızı uzak depo olarak ekleyin:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Çatalınızdan `https://gitlab.torproject.org/_name_/arti/-/merge_requests` adresinde bir birleştirme isteği açın.

İnceleme sırasında yeniden temel alıp birleştirmek yerine yeni commit’ler ekleyin; gerekirse `fixup!` veya `squash!` commit’lerini kullanın; böylece bunlar daha sonra otomatik olarak tek commit’te birleştirilebilir.
