# Arti: onye ahịa Tor dị na Rust

Arti bụ mmegharị ederede ọhụrụ nke Tor Project nke onye ahịa Tor dị na Rust. E mere ya ka e nwee ike kewaa ya n’akụkụ, tinye ya n’ime ngwa ndị ọzọ, ma jiri ya rụọ ọrụ n’ezie; ọ na-eji otu usoro nzuzo aha ndị mmadụ dị ka mmejuputa C, ma asụsụ ahụ na-enyekwa nchekwa ebe nchekwa.

> **Ọnọdụ.** Mwepụta kacha ọhụrụ bụ Arti 2.6.0 (1 Septemba 2026), dịka ọkwa [Tor Project](https://blog.torproject.org/arti_2_6_0_released/) si dị. Njikwa mkpọchi okporo ụzọ na Nzobe ederede Counter Galois Onion na-arụ ọrụ mgbe niile ugbu a. Ịrụ Arti dị ka **relay** ka na-arụpụta, ya mere ugbu a ọ bụ naanị onye ahịa. **Enweghị faịlụ mmemme ndị e wukọrọ tupu oge eruo nke gọọmentị nyere**: unu ga-eji koodu isi wuo ya, dịka e gosiri n’okpuru.

## Wụnye ma malite Arti dị ka SOCKS proxy

<PointList>

<PointItem n="1" title="Wụnye Rust">

Wụnye toolchain Rust na-arụ ọrụ site na [Rust website](https://www.rust-lang.org/) (na Windows, jiri [rustup](https://rustup.rs/) na Visual Studio Build Tools), wee lelee na ha arụ ọrụ:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Klonu ebe nchekwa Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Wuo faịlụ mmemme ahụ">

```sh
cargo build -p arti --release
```

A na-emepụta faịlụ mmemme ahụ na `target/release/arti`.

</PointItem>

<PointItem n="4" title="Malite SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Nke a na-amalite Arti dị ka SOCKS5 proxy n’ọdụ ụgbọ mmiri 9150, otu ọdụ ụgbọ mmiri Tor Browser na-eji.

</PointItem>

<PointItem n="5" title="Tọọ ngwa unu ka ha jiri ya">

N’ime ntọala proxy nke ihe nchọgharị unu ma ọ bụ ngwa ọzọ, tọọ SOCKS5 proxy ka ọ bụrụ `localhost:9150`. Okporo ụzọ sitere na ngwa ahụ ga-agafe na netwọk Tor.

</PointItem>

</PointList>

## Otu o si arụkọ ọrụ

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Ngwa ahụ na-agwa Arti okwu site na SOCKS5, Arti na-agwakwa netwọk Tor okwu, ya mere a na-eme ka okporo ụzọ unu ghara ikpughe onye zitere ya ka ọ na-apụ.

## Nye aka

Koodu ahụ dị n’ebe nchekwa [Arti GitLab repository](https://gitlab.torproject.org/tpo/core/arti). A ka na-agbanwe koodu ahụ, ya mere tụọ anya na a ga-ahazigharị ya ka atụmatụ ọhụrụ na-abata.

1. Mepụta fork nke ebe nchekwa ahụ na GitLab (unu ga-achọ akaụntụ).
2. Tinye fork unu dị ka remote, jiri aha njirimara GitLab unu dochie `_name_`:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Mepee merge request site na fork unu na `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Mgbe a na-enyocha ya, tinye commit ọhụrụ kama ime rebase na squash; jiri commit `fixup!` ma ọ bụ `squash!` ma ọ dị mkpa, ka e nwee ike ime auto-squash ha ma emechaa.
