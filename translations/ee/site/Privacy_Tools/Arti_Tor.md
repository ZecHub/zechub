# Arti: Tor client [client] le Rust

Arti nye Tor Project ƒe ŋɔŋlɔ yeye si wɔ le Rust me na Tor client la. Wɔe be woate ŋu atsɔ akpɔ ɖe dɔwɔnu bubuwo me, eye woate ŋu atsɔ awɔ dɔ le production me; Esi wòle mɔnu siwo nu woɖoa anonimititi ƒe protocolwo kple C ƒe nuŋlɔɖi la me, eye wòle ŋkuɖoɖo le memory me la, language la nana wòle dedie.

> **Nɔnɔme.** Ɖoɖo yeye si woda ɖe go la nye Arti 2.6.0 (2026 ƒe Kɔsiɖa 1), abe ale si [Tor Project ƒe nyatakaka](https://blog.torproject.org/arti_2_6_0_released/) ɖo ene. Congestion control kple Counter Galois Onion ɣaɣlaŋlɔŋlɔ [encryption] fifia wòle dɔ wɔm ɣesiaɣi. Wɔwɔe be Arti nawɔ dɔ abe **relay** ene la gɔme mele edzi kpɔm, eye fifia la, client koe wònye. **Meli official binary siwo woɖo ɖi o**: ele be nàwɔe tso source me, abe ale si wòle teƒe sia ene.

## Ɖo Arti ɖe anyi eye nàwɔe abe SOCKS proxy ene

<PointList>

<PointItem n="1" title="Install Rust">

Ɖo Rust toolchain si wòwɔa dɔ nyuie la tso [Rust website](https://www.rust-lang.org/) (le Windows, zã [rustup](https://rustup.rs/) kple Visual Studio Build Tools), eye ekema kpɔe:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

Wɔa binary la le `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Esia doa Arti abe SOCKS5 proxy ene le port 9150, port ma ke si Tor Browser zãa.

</PointItem>

<PointItem n="5" title="Point your applications at it">

Le proxy ƒe ɖoɖo me le wò browser alo application bubu me, ɖo SOCKS5 proxy la ɖe `localhost:9150`. Esi wòwɔe nenema la, application ma ƒe traffic zɔa ɖe Tor network dzi.

</PointItem>

</PointList>

## Ale si wòzɔna

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Application la ƒoa nu kple Arti to SOCKS5 dzi, eye Arti ƒoa nu kple Tor network la, ale wò traffic anonimititi le mɔ si wòzɔna do go la dzi.

## Kpɔ ŋusẽe

Code la le [Arti GitLab repository](https://gitlab.torproject.org/tpo/core/arti) me. Codebase la le tsɔtsɔm ɖe edzi, eya ta lɔ̃ be woaɖo ŋɔŋlɔ yeyewo eye woatrɔe esi wotsɔa nɔnɔme yeyewo kpena ɖe eŋu.

1. Ɖo repository la ƒe fork ɖe GitLab dzi (ele be nàxɔ account).
2. Tsɔ wò fork la kpe ɖe remote ene, eye nàtrɔ `_name_` ɖe wò GitLab username:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ɖo merge request tso wò fork la dzi le `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Le review me la, tsɔ commit yeyewo kpe ɖe edzi, mèɖo rebasing kple squashing o; zã `fixup!` alo `squash!` commitwo ne ele be woawɔ auto-squash le megbe.
