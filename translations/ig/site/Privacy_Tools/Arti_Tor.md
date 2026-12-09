# Arti: Rust Tor klayantị

Arti bụ mgbanwe ọhụrụ nke Tor Project mere maka klayantị Tor na Rust. E mere ya ka ọ bụrụ nke nwere akụkụ dị iche iche, nke a pụrụ itinye n'ime ngwa ndị ọzọ, ma dị njikere maka ojiji n'ezie; o nwekwara otu usoro nzuzo njirimara ahụ dị ka mmejuputa C, tinyere nchekwa ebe nchekwa nke asụsụ ahụ na-enye.

> **Ọnọdụ.** Mwepụta ọhụrụ bụ Arti 2.6.0 (1 September 2026), dịka ọkwa ọkwa [Tor Project](https://blog.torproject.org/arti_2_6_0_released/) si kwuo. Njikwa mkpọkọ na nzobe ederede Counter Galois Onion na-arụ ọrụ mgbe niile ugbu a. Ịrụ Arti dị ka **relay** ka nọ na mmepe, ya mere ugbu a ọ bụ naanị klayantị. **Enweghị faịlụ binary ndị e wuru tupu oge eruo nke gọọmentị kwadoro**: unu ga-ewu ya site na koodu isi, dịka e si kọwaa n'okpuru.

## Wụnye ma malite Arti dị ka SOCKS proxy

<PointList>

<PointItem n="1" title="Wụnye Rust">

Wụnye ngwá ọrụ Rust na-arụ ọrụ nke ọma site na webụsaịtị [Rust](https://www.rust-lang.org/) (na Windows, jiri [rustup](https://rustup.rs/) na Visual Studio Build Tools), ma nyochaa ya:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Mepụta clone nke ebe nchekwa Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Wuo binary ahụ">

```sh
cargo build -p arti --release
```

A na-emepụta binary ahụ na `target/release/arti`.

</PointItem>

<PointItem n="4" title="Malite SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Nke a na-amalite Arti dị ka SOCKS5 proxy n'ọdụ ụgbọ mmiri 9150, otu ọdụ ụgbọ mmiri Tor Browser na-eji.

</PointItem>

<PointItem n="5" title="Hazie ngwa unu ka ha jiri ya">

Na ntọala proxy nke ihe nchọgharị unu ma ọ bụ ngwa ọzọ, debe SOCKS5 proxy ka ọ bụrụ `localhost:9150`. Mgbe ahụ, okporo ụzọ sitere na ngwa ahụ ga-aga na netwọk Tor.

</PointItem>

</PointList>

## Otu o si arụkọ ọrụ

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Ngwa ahụ na-ekwurịta okwu na Arti site na SOCKS5, Arti na-ekwurịtakwara okwu na netwọk Tor, ya mere a na-ezochi njirimara okporo ụzọ unu ka ọ na-apụ.

## Tinye aka

Koodu ahụ dị na ebe nchekwa [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Koodu ahụ ka na-agbanwe agbanwe, ya mere tụọ anya mgbanwe nhazi ka a na-agbakwunye atụmatụ ọhụrụ.

1. Mepụta fork nke ebe nchekwa ahụ na GitLab (unu ga-achọ akaụntụ).
2. Tinye fork unu dị ka remote, ma dochie `_name_` na aha njirimara GitLab unu:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Mepee arịrịọ njikọta site na fork unu na `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

N'oge nyocha, tinye commit ọhụrụ kama ime rebase na squash; jiri commit `fixup!` ma ọ bụ `squash!` ma ọ bụrụ na ọ dị mkpa ka e nwee ike ime auto-squash ha ma emechaa.
