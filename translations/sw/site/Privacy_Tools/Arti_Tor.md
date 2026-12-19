# Arti: mteja [client] wa Tor katika Rust

Arti ni toleo lililoandikwa upya na Mradi wa Tor la mteja wa Tor katika Rust. Limeundwa ili liwe la moduli, liweze kupachikwa na liwe tayari kwa matumizi ya uzalishaji, likiwa na itifaki zilezile za kutokujulikana [anonymity protocols] kama utekelezaji wa C, na usalama wa kumbukumbu [memory safety] unaotokana na lugha hiyo.

> **Hali.** Toleo la hivi karibuni ni Arti 2.6.0 (1 Septemba 2026), kulingana na tangazo la Mradi wa [Tor](https://blog.torproject.org/arti_2_6_0_released/). Udhibiti wa msongamano na usimbaji fiche wa Counter Galois Onion sasa huwashwa kila wakati. Kuendesha Arti kama **relay** bado kunaendelezwa, kwa hiyo kwa sasa ni mteja tu. **Hakuna programu-tendaji zilizoundwa awali rasmi**: utaziunda kutoka kwenye msimbo chanzo, kama ilivyoelezwa hapa chini.

## Sakinisha na uendeshe Arti kama proksi ya SOCKS

<PointList>

<PointItem n="1" title="Sakinisha Rust">

Sakinisha mnyororo wa zana Rust unaofanya kazi kutoka kwenye tovuti ya [Rust](https://www.rust-lang.org/) (kwenye Windows, tumia [rustup](https://rustup.rs/) na Visual Studio Build Tools), kisha uhakikishe kuwa inafanya kazi:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Nakili hazina ya Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Jenga programu-tendaji">

```sh
cargo build -p arti --release
```

Programu-tendaji huundwa katika `target/release/arti`.

</PointItem>

<PointItem n="4" title="Anzisha proksi ya SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Hii huanzisha Arti kama proksi ya SOCKS5 kwenye mlango wa 9150, ambao ni mlango uleule unaotumiwa na Tor Browser.

</PointItem>

<PointItem n="5" title="Elekeza programu zako kuitumia">

Katika mipangilio ya proksi ya kivinjari chako au programu nyingine, weka proksi ya SOCKS5 iwe `localhost:9150`. Kisha trafiki kutoka kwenye programu hiyo hupitia mtandao wa Tor.

</PointItem>

</PointList>

## Jinsi inavyofanya kazi

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Programu huwasiliana na Arti kupitia SOCKS5, na Arti huwasiliana na mtandao wa Tor, kwa hiyo trafiki yako hufanywa isiweze kuhusishwa nawe inapotoka.

## Changia

Msimbo upo katika hazina ya [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Msingi wa msimbo bado unabadilika, kwa hiyo tarajia urekebishaji upya kadiri vipengele vinavyoongezwa.

1. Tengeneza nakala ya hazina kwenye GitLab (unahitaji akaunti).
2. Ongeza nakala yako kama hazina ya mbali, ukibadilisha `_name_` kwa jina lako la mtumiaji la GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Fungua ombi la kuunganisha kutoka kwenye nakala yako kupitia `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Wakati wa mapitio, ongeza commits mpya badala ya kufanya rebase na squash; tumia commits za `fixup!` au `squash!` ikihitajika ili ziweze kuunganishwa kiotomatiki baadaye.
