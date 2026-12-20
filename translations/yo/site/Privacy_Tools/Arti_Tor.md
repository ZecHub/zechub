# Arti: Rust tó jẹ́ oníbàárà Tor

Arti ni àtúnkọ́ oníbàárà Tor ti Tor Project ní Rust. A ṣe é kí ó lè ní àwọn ẹ̀yà tó ṣeé yí padà, kí a lè fi sínú àwọn ètò mìíràn, àti kí ó ti ṣetán fún lílò ní iṣẹ́ gidi; ó ní àwọn ìlànà àìdánimọ̀ kan náà bí ìmúṣẹ́ C, ó sì ń gba ààbò ìrántí láti inú èdè náà.

> **Ipò.** Ẹ̀dà tuntun jù lọ ni Arti 2.6.0 (1 September 2026), gẹ́gẹ́ bí ìkéde [Tor Project](https://blog.torproject.org/arti_2_6_0_released/). Ìṣàkóso ìpọ́njú àti ìṣàmìpamọ́ Counter Galois Onion ti wà ní ìṣiṣẹ́ ní gbogbo ìgbà báyìí. Ṣíṣiṣẹ́ Arti gẹ́gẹ́ bí **olùdarí ìfiranṣẹ́** ṣì wà ní ìdàgbàsókè, nítorí náà lọ́wọ́lọ́wọ́ ó jẹ́ oníbàárà nìkan. **Kò sí àwọn fáìlì alakomeji tí a kọ́ sílẹ̀ tẹ́lẹ̀ ní ọ̀nà òṣìṣẹ́**: ìwọ yóò kọ́ ọ láti inú kóòdù orísun, gẹ́gẹ́ bí a ti ṣàlàyé ní ìsàlẹ̀.

## Fi Arti sílẹ̀, kí o sì ṣiṣẹ́ rẹ̀ gẹ́gẹ́ bí aṣojú SOCKS

<PointList>

<PointItem n="1" title="Fi Rust sílẹ̀">

Fi àwọn irinṣẹ́ ìkọ́ Rust tó ń ṣiṣẹ́ dáadáa sílẹ̀ láti ojúlé [Rust](https://www.rust-lang.org/) (lórí Windows, lo [rustup](https://rustup.rs/) àti Visual Studio Build Tools), lẹ́yìn náà ṣàyẹ̀wò wọn:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Da ibi ìpamọ́ Arti kọ́pì">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Kọ fáìlì alakomeji">

```sh
cargo build -p arti --release
```

A ṣẹ̀dá fáìlì alakomeji náà sí `target/release/arti`.

</PointItem>

<PointItem n="4" title="Bẹ̀rẹ̀ aṣojú SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Èyí yóò bẹ̀rẹ̀ Arti gẹ́gẹ́ bí aṣojú SOCKS5 lórí èbúté 9150, èbúté kan náà tí Tor Browser ń lò.

</PointItem>

<PointItem n="5" title="Darí àwọn ètò rẹ sí i">

Nínú àwọn ààtò aṣojú ti aṣàwákiri rẹ tàbí ètò mìíràn, ṣètò aṣojú SOCKS5 sí `localhost:9150`. Nígbà náà, ìrìnàjò dátà láti inú ètò yẹn yóò gba nẹ́tíwọ́ọ̀kì Tor kọjá.

</PointItem>

</PointList>

## Bí àwọn èròjà náà ṣe ń ṣiṣẹ́ pọ̀

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Ètò náà ń bá Arti sọ̀rọ̀ nípasẹ̀ SOCKS5, Arti sì ń bá nẹ́tíwọ́ọ̀kì Tor sọ̀rọ̀, nítorí náà a ń dá ìrìnàjò dátà rẹ lórúkọ mọ́ nígbà tó ń jáde.

## Kópa

Kóòdù náà wà nínú ibi ìpamọ́ [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Kóòdù náà ṣì ń yí padà, nítorí náà retí àtúnṣètò bí àwọn ẹ̀yà tuntun ṣe ń dé.

1. Ṣe ẹ̀dà fork ibi ìpamọ́ náà lórí GitLab (o nílò àkáǹtì kan).
2. Fi fork rẹ kún un gẹ́gẹ́ bí ibi ìpamọ́ òkèèrè, kí o sì rọ́pò `_name_` pẹ̀lú orúkọ oníṣe GitLab rẹ:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ṣí ìbéèrè àpapọ̀ láti inú fork rẹ ní `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Ní àkókò àtúnyẹ̀wò, fi àwọn commit tuntun kún un dípò ṣíṣe rebase àti squash; lo àwọn commit `fixup!` tàbí `squash!` bí ó bá yẹ, kí a lè ṣe auto-squash wọn lẹ́yìn náà.
