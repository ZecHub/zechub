# Arti: abokin ciniki na Tor a Rust

Arti sake rubuta abokin ciniki na Tor a Rust ne daga aikin Tor. An tsara shi ya kasance mai sassa-sassa, mai sauƙin saka wa cikin wasu shirye-shirye, kuma a shirye don amfani a samarwa, tare da ƙa’idojin ɓoye ainihi iri ɗaya da na aiwatarwar C, da kuma kariyar ƙwaƙwalwa daga harshen.

> **Matsayi.** Sabon sigar da aka fitar ita ce Arti 2.6.0 (1 Satumba 2026), bisa ga sanarwar aikin [Tor](https://blog.torproject.org/arti_2_6_0_released/). Sarrafa cunkoso da ɓoye bayanai na Counter Galois Onion yanzu suna kunne koyaushe. Gudanar da Arti a matsayin **relay** yana kan ci gaba har yanzu, saboda haka a halin yanzu abokin ciniki ne kawai. **Babu fayilolin binary da aka riga aka gina a hukumance**: za ku gina shi daga lambar tushe, kamar yadda aka nuna a ƙasa.

## Shigarwa da gudanar da Arti a matsayin wakilin SOCKS

<PointList>

<PointItem n="1" title="Shigar da Rust">

Shigar da kayan aikin gina Rust masu aiki daga shafin yanar gizon [Rust](https://www.rust-lang.org/) (a kan Windows, ku yi amfani da [rustup](https://rustup.rs/) da kayan aikin gina Visual Studio), sannan ku duba su:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Kwafe ma’ajiyar Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Gina fayil ɗin binary">

```sh
cargo build -p arti --release
```

Ana ƙirƙirar fayil ɗin binary a `target/release/arti`.

</PointItem>

<PointItem n="4" title="Fara wakilin SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Wannan yana fara Arti a matsayin wakilin SOCKS5 a tashar 9150, tashar da Tor Browser ke amfani da ita.

</PointItem>

<PointItem n="5" title="Saita manhajojinku su yi amfani da shi">

A saitunan wakili na burauzarku ko wata manhaja, saita wakilin SOCKS5 zuwa `localhost:9150`. Daga nan zirga-zirgar bayanan manhajar za ta bi ta hanyar sadarwar Tor.

</PointItem>

</PointList>

## Yadda yake aiki tare da sauran sassa

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Manhajar tana magana da Arti ta hanyar SOCKS5, kuma Arti yana magana da hanyar sadarwar Tor, saboda haka ana ɓoye ainihin zirga-zirgar bayananku yayin fita.

## Ba da gudummawa

Lambar tana cikin ma’ajiyar [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Har yanzu ana ci gaba da sauye-sauye a kundin lambar, saboda haka ku yi tsammanin za a sake tsara wasu sassa yayin da ake ƙara fasaloli.

1. Ku ƙirƙiri cokali na ma’ajiyar a GitLab (kuna buƙatar asusu).
2. Ƙara cokalinku a matsayin remote, ku maye gurbin `_name_` da sunan mai amfani na GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ku buɗe buƙatar haɗa canje-canje daga cokalinku a `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Yayin nazari, ku ƙara sababbin commits maimakon sake tushe da haɗa commits; ku yi amfani da commits na `fixup!` ko `squash!` idan ana buƙata domin a iya haɗa su ta atomatik daga baya.
