# Arti: Rust içinde Tor istemcisi

Arti, Rust içindeki Tor istemcisinin Tor Projesi tarafından yeniden yazılmış hâlidir. Modüler, gömülebilir ve üretime hazır olacak şekilde tasarlanmıştır; C uygulamasıyla aynı anonimlik protokollerini kullanır ve dilin bellek güvenliğinden (memory safety) yararlanır.

> **Durum.** [Tor Projesi duyurusuna](https://blog.torproject.org/arti_2_6_0_released/) göre en son sürüm, Arti 2.6.0'dır (1 Eylül 2026). Tıkanıklık denetimi (congestion control) ve Counter Galois Onion Şifrelemesi artık her zaman etkindir. Arti uygulamasını **aktarıcı** olarak çalıştırma özelliği hâlâ geliştirme aşamasındadır; dolayısıyla şu anda yalnızca istemci olarak kullanılabilir. **Resmî olarak önceden derlenmiş ikili dosyalar yoktur**: Aşağıda açıklandığı gibi, kaynak kodundan kendiniz derlemeniz gerekir.

## Arti uygulamasını SOCKS vekil sunucusu (SOCKS proxy) olarak kurup çalıştırma

<PointList>

<PointItem n="1" title="Rust uygulamasını kurun">

[Rust web sitesinden](https://www.rust-lang.org/) çalışan bir Rust araç zinciri (toolchain) kurun (Windows üzerinde [rustup](https://rustup.rs/) ve Visual Studio Build Tools kullanın), ardından kurulumun çalıştığını denetleyin:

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

<PointItem n="4" title="SOCKS vekil sunucusunu başlatın">

```sh
./target/release/arti proxy -p 9150
```

Bu komut, Arti uygulamasını 9150 numaralı bağlantı noktasında SOCKS5 vekil sunucusu olarak başlatır. Bu, Tor Browser'ın kullandığı bağlantı noktasıyla aynıdır.

</PointItem>

<PointItem n="5" title="Uygulamalarınızı bu sunucuya yönlendirin">

Tarayıcınızın veya başka bir uygulamanın vekil sunucu ayarlarında SOCKS5 vekil sunucusunu `localhost:9150` olarak ayarlayın. Ardından, bu uygulamanın trafiği Tor ağından geçer.

</PointItem>

</PointList>

## Nasıl çalışır?

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Uygulama, SOCKS5 üzerinden Arti ile iletişim kurar; Arti ise Tor ağıyla iletişim kurar. Böylece giden trafiğiniz anonimleştirilir.

## Katkıda bulunun

Kod, [Arti GitLab deposunda](https://gitlab.torproject.org/tpo/core/arti) bulunur. Kod tabanı hâlâ değişmekte olduğundan, yeni özellikler eklendikçe yeniden düzenlemeler yapılmasını bekleyin.

1. GitLab üzerinde deponun bir çatallamasını oluşturun (hesap gerekir).
2. `_name_` yerine GitLab kullanıcı adınızı yazarak çatalladığınız depoyu uzak depo olarak ekleyin:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. `https://gitlab.torproject.org/_name_/arti/-/merge_requests` adresinde çatalladığınız depodan bir birleştirme isteği açın.

İnceleme sırasında yeniden tabanlama (rebase) ve squash işlemleri yapmak yerine yeni commit'ler ekleyin; gerekirse `fixup!` veya `squash!` commit'leri kullanın. Böylece bunlar daha sonra otomatik olarak birleştirilebilir.
