# Arti: abokin ciniki [client] na Tor a cikin Rust

Arti shi ne sake rubutawar Tor Project ta abokin cinikin Tor a cikin Rust. An tsara shi ya kasance mai tsarin sassauƙa, mai sauƙin saka cikin wasu manhajoji, kuma a shirye don amfani a samarwa, tare da ƙa’idojin ɓoye sirri iri ɗaya da na aiwatarwar C, da kuma tsaron ƙwaƙwalwa daga harshen.

> **Matsayi.** Sabon sigar da aka fitar ita ce Arti 2.6.0 (1 Satumba 2026), bisa sanarwar [Tor Project](https://blog.torproject.org/arti_2_6_0_released/). Sarrafa cunkoso da rufaffen bayanai na Counter Galois Onion yanzu suna kunne koyaushe. Har yanzu ana kan haɓaka gudanar da Arti a matsayin **relay**. Saboda haka, a halin yanzu abokin ciniki ne kawai. **Babu fayilolin binary da aka riga aka gina a hukumance**: ku gina shi daga lambar tushe kamar yadda aka nuna a ƙasa.

## Shigarwa da gudanar da Arti a matsayin wakilin SOCKS [SOCKS proxy]

<PointList>

<PointItem n="1" title="Shigar da Rust">

Ku shigar da ingantattun kayan aikin gina lambar Rust daga shafin yanar gizon [Rust](https://www.rust-lang.org/) (a kan Windows, ku yi amfani da [rustup](https://rustup.rs/) da Visual Studio Build Tools), sannan ku tabbatar suna aiki:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Kwafi ma’ajiyar Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Gina fayil ɗin binary">

```sh
cargo build -p arti --release
```

Za a ƙirƙiri fayil ɗin binary a `target/release/arti`.

</PointItem>

<PointItem n="4" title="Fara wakilin SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Wannan zai fara Arti a matsayin wakilin SOCKS5 a tashar 9150, wato tashar da Tor Browser ke amfani da ita.

</PointItem>

<PointItem n="5" title="Saita manhajojinku su yi amfani da shi">

A saitunan wakili na burauzarku ko wata manhaja, ku saita wakilin SOCKS5 zuwa `localhost:9150`. Daga nan, zirga-zirgar bayanan manhajar za ta bi ta hanyar sadarwar Tor.

</PointItem>

</PointList>

## Yadda yake aiki tare da sauran sassa

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Manhajar tana sadarwa da Arti ta hanyar SOCKS5, shi kuma Arti yana sadarwa da hanyar sadarwar Tor. Saboda haka, ana ɓoye asalin zirga-zirgar bayananku yayin fita.

## Ba da gudummawa

Lambar tana cikin ma’ajiyar [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Har yanzu ana ci gaba da sauya tushen lambar, saboda haka ku yi tsammanin za a sake tsara wasu sassa yayin da ake ƙara fasaloli.

1. Ku ƙirƙiri cokali na ma’ajiyar a kan GitLab (za ku buƙaci asusu).
2. Ku ƙara cokalin da kuka ƙirƙira a matsayin madogara mai nisa, ku maye gurbin `_name_` da sunan mai amfani na GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ku buɗe buƙatar haɗa canje-canje daga cokalin da kuka ƙirƙira a `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

A lokacin nazari, ku ƙara sabbin commits maimakon sake tushen tarihi da haɗa su wuri guda; ku yi amfani da commits na `fixup!` ko `squash!` idan an buƙata domin a iya haɗa su wuri guda ta atomatik daga baya.
