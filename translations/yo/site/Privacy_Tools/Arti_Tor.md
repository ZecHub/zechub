# Arti: oníbàárà (client) Tor nínú Rust

Arti jẹ́ àtúnkọ ti oníbàárà Tor nínú Rust tí Iṣẹ́ Àkànṣe (Project) Tor ṣe. A ṣe é kí ó lè pín sí ẹ̀ka, kí a lè fi sínú àwọn ohun èlò mìíràn, àti kí ó ṣe tán fún lílò ní ibi iṣẹ́ gidi, pẹ̀lú àwọn ìlànà àìdámọ̀ kan náà bí ti ìmúṣẹ́ C, àti ààbò ìrántí tí èdè náà pèsè.

> **Ipò.** Ìtúsílẹ̀ (release) tuntun jù lọ ni Arti 2.6.0 (1 Oṣù Kẹsán 2026), gẹ́gẹ́ bí ìkéde Iṣẹ́ Àkànṣe [Tor](https://blog.torproject.org/arti_2_6_0_released/). Ìṣàkóso ìkójọpọ̀ àti Ìṣàmìpamọ́ Counter Galois Onion ti ń ṣiṣẹ́ ní gbogbo ìgbà báyìí. Ṣíṣe Arti gẹ́gẹ́ bí **relay** ṣì wà lábẹ́ ìdàgbàsókè, nítorí náà, ó jẹ́ oníbàárà nìkan lọ́wọ́lọ́wọ́. **Kò sí àwọn fáìlì alakomeji tí a ti kọ́ tẹ́lẹ̀ tí a fọwọ́ sí ní òṣìṣẹ́**: o gbọ́dọ̀ kọ́ ọ láti orísun, gẹ́gẹ́ bí a ti ṣàlàyé ní ìsàlẹ̀.

## Fi Arti sí ẹ̀rọ kí o sì ṣiṣẹ́ ẹ́ gẹ́gẹ́ bí aṣojú SOCKS

<PointList>

<PointItem n="1" title="Fi Rust sí ẹ̀rọ">

Fi ẹ̀wọ̀n Àwọn Irinṣẹ́ Rust tó ń ṣiṣẹ́ sí ẹ̀rọ láti ojú òpó wẹ́ẹ̀bù [Rust](https://www.rust-lang.org/) (lórí Windows, lo [rustup](https://rustup.rs/) àti àwọn Àwọn Irinṣẹ́ Ìkọ́lé Visual Studio), lẹ́yìn náà, ṣàyẹ̀wò rẹ̀:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Dà ẹ̀dà ibi ìpamọ́ kóòdù Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Kọ fáìlì alakomeji">

```sh
cargo build -p arti --release
```

A ṣẹ̀dá fáìlì alakomeji náà ní `target/release/arti`.

</PointItem>

<PointItem n="4" title="Bẹ̀rẹ̀ aṣojú SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Èyí bẹ̀rẹ̀ Arti gẹ́gẹ́ bí aṣojú SOCKS5 lórí èbúté 9150, èbúté kan náà tí Ẹ̀rọ Aṣàwárí Tor ń lò.

</PointItem>

<PointItem n="5" title="Sopọ̀ àwọn ohun èlò rẹ mọ́ ọn">

Nínú àwọn ètò aṣojú ẹ̀rọ aṣàwárí rẹ tàbí ohun èlò mìíràn, ṣètò aṣojú SOCKS5 sí `localhost:9150`. Ìrìnàjò dátà láti inú ohun èlò yẹn yóò gba inú Nẹ́tíwọ́ọ̀kì (network) Tor.

</PointItem>

</PointList>

## Bí àwọn ẹ̀yà rẹ̀ ṣe ń ṣiṣẹ́ pọ̀

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Ohun èlò náà ń bá Arti sọ̀rọ̀ nípasẹ̀ SOCKS5, Arti sì ń bá Nẹ́tíwọ́ọ̀kì Tor sọ̀rọ̀, nítorí náà, a sọ ìrìnàjò dátà rẹ di aláìdámọ̀ bí ó ṣe ń jáde.

## Kópa

Kóòdù náà wà nínú ibi ìpamọ́ [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Kóòdù náà ṣì ń yí padà, nítorí náà, retí àtúnṣètò bí àwọn ẹ̀yà tuntun ṣe ń dé.

1. Ṣẹ̀dá ẹ̀ka àdàkọ ibi ìpamọ́ náà lórí GitLab (o nílò àkáǹtì kan).
2. Fi ẹ̀ka àdàkọ rẹ kún un gẹ́gẹ́ bí ibi ìjìnnà, kí o sì rọ́pò `_name_` pẹ̀lú orúkọ aṣàmúlò GitLab rẹ:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ṣí ìbéèrè ìṣọ̀kan láti ẹ̀ka àdàkọ rẹ ní `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Nígbà àtúnyẹ̀wò, fi àwọn commit tuntun kún un dípò títún ìtàn commit ṣe àti pípa wọn pọ̀; lo àwọn commit `fixup!` tàbí `squash!` bí ó bá yẹ, kí a lè pa wọ́n pọ̀ láìfọwọ́sí lẹ́yìn náà.
