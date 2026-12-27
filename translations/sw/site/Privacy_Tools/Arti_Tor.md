# Arti: kiteja cha Tor katika Rust

Arti ni toleo lililoandikwa upya la kiteja cha Tor katika Rust na Mradi wa Tor. Kimeundwa kwa vipengele vinavyoweza kutenganishwa, kupachikwa ndani ya programu nyingine na kutumika katika mazingira halisi ya uzalishaji; kina itifaki zilezile za kutokutambulika kama utekelezaji wa C, na lugha hii hukihakikishia usalama wa kumbukumbu.

> **Hali.** Toleo la hivi karibuni ni Arti 2.6.0 (1 Septemba 2026), kulingana na tangazo la Mradi wa [Tor](https://blog.torproject.org/arti_2_6_0_released/). Udhibiti wa msongamano na usimbaji fiche wa Counter Galois Onion sasa huwa umewashwa kila wakati. Kuendesha Arti kama **relay** bado kunatengenezwa, kwa hiyo kwa sasa ni kiteja pekee. **Hakuna faili rasmi za programu zilizojengwa awali**: unajenga kutoka kwenye msimbo chanzo, kama ilivyo hapa chini.

## Sakinisha na uendeshe Arti kama proksi ya SOCKS

<PointList>

<PointItem n="1" title="Sakinisha Rust">

Sakinisha mnyororo wa zana wa Rust unaofanya kazi kutoka kwenye tovuti ya [Rust](https://www.rust-lang.org/) (kwenye Windows, tumia [rustup](https://rustup.rs/) na Visual Studio Build Tools), kisha hakikisha unafanya kazi:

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

<PointItem n="3" title="Jenga faili la programu">

```sh
cargo build -p arti --release
```

Faili la programu huundwa katika `target/release/arti`.

</PointItem>

<PointItem n="4" title="Anzisha proksi ya SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Hii huanzisha Arti kama proksi ya SOCKS5 kwenye mlango wa 9150, mlango uleule unaotumiwa na Tor Browser.

</PointItem>

<PointItem n="5" title="Elekeza programu zako kuitumia">

Katika mipangilio ya proksi ya kivinjari chako au programu nyingine, weka proksi ya SOCKS5 kuwa `localhost:9150`. Kisha trafiki kutoka kwenye programu hiyo hupitia mtandao wa Tor.

</PointItem>

</PointList>

## Jinsi inavyofanya kazi

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Programu huwasiliana na Arti kupitia SOCKS5, na Arti huwasiliana na mtandao wa Tor, kwa hiyo trafiki yako hutokutambulishwa inapotoka.

## Changia

Msimbo upo kwenye hazina ya [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Msingi wa msimbo bado unabadilika, kwa hiyo tarajia urekebishaji wa muundo kadiri vipengele vipya vinavyoongezwa.

1. Fanya fork ya hazina kwenye GitLab (unahitaji akaunti).
2. Ongeza fork yako kama chanzo cha mbali, ukibadilisha `_name_` na jina lako la mtumiaji la GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Fungua ombi la kuunganisha kutoka kwenye fork yako katika `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Wakati wa mapitio, ongeza commit mpya badala ya kufanya rebase na squash; tumia commit za `fixup!` au `squash!` ikihitajika ili ziweze kuunganishwa kiotomatiki kuwa commit moja baadaye.
