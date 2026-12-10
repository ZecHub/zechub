# Arti: Rust me Tor client

Arti nye Tor Project ƒe Rust me Tor client yeyee. Wɔe be wòanye modular, be woate ŋu atsɔ akpe ɖe software bubuwo me, eye wòanye si wɔa dɔ nyuie le production me, eye eɖoa ɖe anonymity protocol siwo le C implementation la ŋu, kple ŋkekeɖoɖo le gɔmeɖeɖe la me.

> **Status.** Release yeye wu lae nye Arti 2.6.0 (2026 ƒe September 1), abe ale si [Tor Project ƒe nyatakaka](https://blog.torproject.org/arti_2_6_0_released/) gblɔ ene. Congestion control kple Counter Galois Onion ɣaɣlaŋlɔŋlɔ la fifia yina ɖe edzi ɣesiaɣi. Esi wòawɔ Arti abe **relay** ene la le development me kokoko, eye ta la fifia eya ko nye client. **Official binary siwo woɖo ɖe anyi xoxo mele**: wòawɔe tso source si le afisia la me.

## Arti Ɖo ɖe anyi eye nàzãe abe SOCKS proxy ene

<PointList>

<PointItem n="1" title="Ɖo Rust ɖe anyi">

Ɖo Rust dɔwɔnu ƒe ƒuƒoƒo si wɔa dɔ la tso [Rust ƒe website](https://www.rust-lang.org/) me (le Windows dzi, zã [rustup](https://rustup.rs/) kple Visual Studio Build Tools), eye keŋe e:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Ɖe Arti repository la ƒe copy">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Wɔ binary la">

```sh
cargo build -p arti --release
```

Woawɔ binary la ɖe `target/release/arti`.

</PointItem>

<PointItem n="4" title="Dze SOCKS proxy la gɔme">

```sh
./target/release/arti proxy -p 9150
```

Esia wɔa Arti abe SOCKS5 proxy ene le port 9150, port si Tor Browser zã hã la.

</PointItem>

<PointItem n="5" title="Ɖo wò applications ɖe edzi">

Le proxy settings me le wò browser alo application bubu me la, ɖo SOCKS5 proxy la ɖe `localhost:9150`. Emegbe, traffic tso application sia me yina to Tor network la me.

</PointItem>

</PointList>

## Ale si wòwɔa dɔe

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Application la wɔa nu kple Arti to SOCKS5 me, eye Arti hã wɔa nu kple Tor network la, eya ta wò traffic la ŋuteteŋu le esi wòle dzadzam le mɔa dzi.

## Kpe ɖe dɔa ŋu

Code la le [Arti GitLab repository](https://gitlab.torproject.org/tpo/core/arti) la me. Codebase la le trɔtrɔ geɖe me kokoko, eya ta bu be woatrɔe awɔe yeyee esi featurewo nava.

1. Wɔ repository la ƒe fork le GitLab (ele be nàxɔ account).
2. Tsɔ wò fork la kpe remote, eye nàtrɔ `_name_` ɖe wò GitLab username ŋu:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ɖo merge request tso wò fork la me le `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Le review me la, tsɔ commit yeyewo kpe ɖe edzi, mèɖo rebase kple squash o; zã `fixup!` alo `squash!` commits ne ehiã, be woate ŋu awɔ auto-squash le megbe.
