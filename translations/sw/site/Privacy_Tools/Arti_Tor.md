# Arti: Kiteja [client] cha Tor katika Rust

Arti ni toleo lililoandikwa upya na Mradi wa Tor la kiteja cha Tor katika Rust. Kimeundwa ili kiwe cha moduli, kiweze kupachikwa na kiwe tayari kwa matumizi ya uzalishaji, kikiwa na itifaki zilezile za kutotambulika [anonymity protocols] kama utekelezaji wa C, na usalama wa kumbukumbu unaotokana na lugha hiyo.

> **Hali.** Toleo jipya zaidi ni Arti 2.6.0 (1 Septemba 2026), kulingana na tangazo la Mradi wa [Tor](https://blog.torproject.org/arti_2_6_0_released/). Udhibiti wa msongamano [congestion control] na usimbaji fiche [encryption] wa Counter Galois Onion sasa huwa umewashwa. Kuiendesha Arti kama **kipitishaji [relay]** bado iko katika hatua ya uundaji, kwa hivyo kwa sasa ni kiteja pekee. **Hakuna faili rasmi za programu za jozi zilizoundwa mapema [pre-built binaries]**: Unakijenga kutoka kwenye msimbo chanzo, kama ilivyoelezwa hapa chini.

## Sakinisha na uendeshe Arti kama proksi [proxy] ya SOCKS

<PointList>

<PointItem n="1" title="Sakinisha Rust">

Sakinisha vifaa [toolchain] vinavyofanya kazi vya Rust kutoka kwenye tovuti ya [Rust](https://www.rust-lang.org/) (kwenye Windows, tumia [rustup](https://rustup.rs/) na Visual Studio Build Tools), kisha vikague:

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

<PointItem n="3" title="Jenga bainari [binary]">

```sh
cargo build -p arti --release
```

Bainari itaundwa katika `target/release/arti`.

</PointItem>

<PointItem n="4" title="Anzisha proksi ya SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Hii huanzisha Arti kama proksi ya SOCKS5 kwenye porti 9150, porti ileile inayotumiwa na Tor Browser.

</PointItem>

<PointItem n="5" title="Elekeza programu zako kuitumia">

Katika mipangilio ya proksi ya kivinjari chako au programu nyingine, weka proksi ya SOCKS5 kuwa `localhost:9150`. Kisha trafiki kutoka kwenye programu hiyo hupitia mtandao wa Tor.

</PointItem>

</PointList>

## Jinsi inavyofanya kazi

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Programu huwasiliana na Arti kupitia SOCKS5, na Arti huwasiliana na mtandao wa Tor, kwa hivyo trafiki yako haitambuliki inapopitia kuelekea nje.

## Changia

Msimbo upo katika hazina ya [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Msingi wa msimbo bado unabadilika, kwa hivyo tarajia urekebishaji wa muundo kadiri vipengele vinavyoongezwa.

1. Unda nakala tawi (fork) ya hazina kwenye GitLab (unahitaji akaunti).
2. Ongeza nakala tawi lako kama chanzo cha mbali (remote), ukibadilisha `_name_` na jina lako la mtumiaji la GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Fungua ombi la kuunganisha (merge request) kutoka kwenye nakala tawi lako katika `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Wakati wa ukaguzi, ongeza commit mpya badala ya kubadilisha msingi (rebasing) na kubana commit (squashing); tumia commit za `fixup!` au `squash!` ikihitajika ili ziweze kubanwa kiotomatiki baadaye.
