# Arti: Rust-oníbàárà (client) Tor

Arti ni àtúnkọ tí Tor Project ṣe fún oníbàárà Tor ní Rust. A ṣe é kí ó lè ní àwọn modulu, kí a lè fi sínú àwọn ètò mìíràn, àti kí ó sì ṣe tán fún lílo ní ibi iṣẹ́ gidi; ó ní àwọn ìlànà àìjẹ́mọ̀ọ́kan kan náà pẹ̀lú ìmúṣẹ́ C, ó sì ní ààbò ìrántí láti inú èdè náà.

> **Ipò.** Ẹ̀dà tuntun jù lọ ni Arti 2.6.0 (1 Oṣù Kẹ́sàn-án 2026), gẹ́gẹ́ bí ìkéde [Tor Project](https://blog.torproject.org/arti_2_6_0_released/) ṣe sọ. Ìṣàkóso ìdíwọ́ àti Ìṣàmìpamọ́ (encryption) Counter Galois Onion ti wà ní ṣíṣe ní gbogbo ìgbà báyìí. Ṣíṣiṣẹ́ Arti gẹ́gẹ́ bí **relay** ṣì wà nínú ìdàgbàsókè, nítorí náà, ó jẹ́ oníbàárà nìkan lọ́wọ́lọ́wọ́. **Kò sí àwọn fáìlì alakomeji tí a ti kọ́ tẹ́lẹ̀ tí ó jẹ́ ti ìjọba**: o gbọ́dọ̀ kọ́ ọ láti orísun, gẹ́gẹ́ bí a ṣe ṣàlàyé ní ìsàlẹ̀.

## Bí o ṣe lè fi Arti sori ẹrọ, kí o sì ṣiṣẹ́ gẹ́gẹ́ bí aṣojú SOCKS

<PointList>

<PointItem n="1" title="Fi Rust sori ẹrọ">

Fi irinṣẹ́ Rust tó ń ṣiṣẹ́ dáadáa sori ẹrọ láti ojúlé [Rust](https://www.rust-lang.org/) (ní Windows, lo [rustup](https://rustup.rs/) àti Visual Studio Build Tools), lẹ́yìn náà ṣàyẹ̀wò rẹ̀:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Ṣe ẹ̀dà ibi ìpamọ́ Arti">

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

<PointItem n="5" title="Darí àwọn ohun èlò rẹ sí i">

Nínú àwọn ètò aṣojú aṣàwákiri rẹ tàbí ohun èlò mìíràn, ṣètò aṣojú SOCKS5 sí `localhost:9150`. Lẹ́yìn náà, ìrìnàjò dátà láti inú ohun èlò náà yóò gba inú nẹ́tíwọ́ọ̀kì Tor.

</PointItem>

</PointList>

## Bí àwọn èròjà rẹ̀ ṣe ń ṣiṣẹ́ pọ̀

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Ohun èlò náà ń bá Arti sọ̀rọ̀ lórí SOCKS5, Arti sì ń bá nẹ́tíwọ́ọ̀kì Tor sọ̀rọ̀, nítorí náà, a sọ ìrìnàjò dátà rẹ di àìjẹ́mọ̀ọ́kan bí ó ṣe ń jáde.

## Kópa

Kóòdù náà wà nínú ibi ìpamọ́ [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Kóòdù náà ṣì ń yí padà, nítorí náà, retí àtúnṣètò bí a ṣe ń fi àwọn ẹ̀yà tuntun kún un.

1. Ṣẹ̀dá ẹ̀dà tirẹ ti ibi ìpamọ́ náà lórí GitLab (o nílò àkọọ́lẹ̀ kan).
2. Fi ẹ̀dà tirẹ kún un gẹ́gẹ́ bí ibi ìpamọ́ latọ̀nà, kí o sì rọ́pò `_name_` pẹ̀lú orúkọ aṣàmúlò GitLab rẹ:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ṣí ìbéèrè láti da àwọn àyípadà pọ̀ láti inú ẹ̀dà tirẹ lórí `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Nígbà àyẹ̀wò, fi àwọn commit tuntun kún un dípò ṣíṣe rebase àti squash; lo àwọn commit `fixup!` tàbí `squash!` bí ó bá yẹ, kí a lè ṣe auto-squash wọn lẹ́yìn náà.
