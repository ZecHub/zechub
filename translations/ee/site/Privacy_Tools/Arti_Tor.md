# Arti: Rust me Tor client

Arti nye Tor Project ƒe ŋutega yeye si wòwɔ le Rust me la ƒe Tor client. Woɖo egbɔ be wòanye modular, embeddable eye wòanye si woate ŋu azã le production me, eye anonymity protocolwo sɔ kple C implementation la tɔwo, eye asigɔme ƒe dedie tso gbe si wotsɔ wɔe la me.

> **Nɔnɔme.** Release yeye si wowɔ lae nye Arti 2.6.0 (Ŋdi 1, 2026), abe ale si [Tor Project announcement](https://blog.torproject.org/arti_2_6_0_released/) gblɔ ene. Congestion control kple Counter Galois Onion ɣaɣlaŋlɔŋlɔ [encryption] le edzi zi sia zi fifia. Zãzã Arti abe **relay** ene le dɔwɔwɔ me hafi, eye fifia enye client ko. **Binaries si woɖo ɖe ŋgɔ eye woawo ŋutɔ le official me meli o**: àwɔe tso source la me, abe ale si le ete ene.

## Ɖo anyi eye zã Arti abe SOCKS proxy ene

<PointList>

<PointItem n="1" title="Ɖo Rust anyi">

Ɖo [Rust website](https://www.rust-lang.org/) (le Windows, zã [rustup](https://rustup.rs/) kple Visual Studio Build Tools) me Rust toolchain si wòate ŋu azã la anyi, eye ekema kpɔe:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Ɖe Arti repository la">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Wɔ binary la">

```sh
cargo build -p arti --release
```

Wɔa binary la ɖe `target/release/arti`.

</PointItem>

<PointItem n="4" title="Dze SOCKS proxy la gɔme">

```sh
./target/release/arti proxy -p 9150
```

Esia dzea Arti gɔme abe SOCKS5 proxy ene le port 9150 dzi, port ma ke si Tor Browser zãna.

</PointItem>

<PointItem n="5" title="Ɖo wò applicationwo ɖe eŋu">

Le wò browser alo application bubu ƒe proxy settings me, ɖo SOCKS5 proxy la ɖe `localhost:9150`. Esi wòwɔe la, traffic tso application ma me yina le Tor network dzi.

</PointItem>

</PointList>

## Ale si wòzãna

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Application la wɔa dɔ kple Arti to SOCKS5 dzi, eye Arti wɔa dɔ kple Tor network la, ale wò traffic la le anonymous le mɔ dzi do go.

## Kpɔɖeŋu kple dɔwɔwɔ

Code la le [Arti GitLab repository](https://gitlab.torproject.org/tpo/core/arti). Codebase la trɔna ɖesiaɖe, eya ta wòakpɔ refactoringwo esi woatsɔ featurewo ava.

1. Wɔ fork ɖe repository la ŋu le GitLab (ehiã be nàxɔ account).
2. Tsɔ wò fork la kpe remote abe ale si nètsɔa `_name_` ɖea wò GitLab username te ene:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ɖo merge request tso wò fork la me le `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Esi wokpɔ review la, tsɔ commit yeyewo kpe ɖe eŋu, mèɖo rebasing kple squashing o; zã `fixup!` alo `squash!` commits ne ehiã be woate ŋu asquash wo le mɔ sia mɔ.
