# Arti: onye ahịa Tor dị na Rust

Arti bụ mmegharị ọhụrụ Tor Project mere maka onye ahịa Tor dị na Rust. E mere ya ka o nwee akụkụ dị iche iche, ka e nwee ike itinye ya n'ime ngwa ndị ọzọ, ma dịrị njikere maka iji ya n'ọrụ n'ezie; ọ na-eji otu usoro nzuzo njirimara ahụ dị na mmejuputa C, asụsụ ahụ ana-echekwa ebe nchekwa.

> **Ọnọdụ.** Mwepụta kacha ọhụrụ bụ Arti 2.6.0 (1 Septemba 2026), dịka ọkwa [Tor Project](https://blog.torproject.org/arti_2_6_0_released/) si dị. Njikwa mkpọkọ okporo ụzọ na nzobe ederede Counter Galois Onion dịzi mgbe niile. Ịrụ Arti dị ka **relay** ka nọ na mmepe, ya mere ugbu a ọ bụ naanị onye ahịa. **Enweghị faịlụ mmemme ndị e wuru tupu oge eruo nke gọọmentị kwadoro**: ị ga-ewu ya site na koodu isi mmalite, dịka e si kọwaa n'okpuru.

## Wụnye ma malite Arti dị ka proxy SOCKS

<PointList>

<PointItem n="1" title="Install Rust">

Wụnye ngwá ọrụ mmemme Rust na-arụ ọrụ nke ọma site na webụsaịtị [Rust](https://www.rust-lang.org/) (na Windows, jiri [rustup](https://rustup.rs/) na Visual Studio Build Tools), ma nyochaa ya:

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

A na-emepụta faịlụ mmemme a na `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Nke a na-amalite Arti dị ka proxy SOCKS5 n'ọdụ ụgbọ mmiri 9150, otu ọdụ ụgbọ mmiri ahụ Tor Browser na-eji.

</PointItem>

<PointItem n="5" title="Point your applications at it">

Na ntọala proxy nke ihe nchọgharị gị ma ọ bụ ngwa ọzọ, tọọ proxy SOCKS5 ka ọ bụrụ `localhost:9150`. Okporo ụzọ sitere na ngwa ahụ ga-agafe na netwọk Tor.

</PointItem>

</PointList>

## Otu ihe ndị a si arụkọ ọrụ

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Ngwa ahụ na-agwa Arti okwu site na SOCKS5, Arti na-agwakwa netwọk Tor okwu, ya mere a na-eme ka okporo ụzọ gị ghara ikpughe onye ọ bụ mgbe ọ na-apụ.

## Nye aka na mmepe

Koodu ahụ dị na ebe nchekwa [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Koodu a ka na-agbanwe, ya mere tụọ anya na a ga-ahazigharị ya ka a na-etinye atụmatụ ọhụrụ.

1. Mepụta fork nke ebe nchekwa ahụ na GitLab (ị ga-achọ akaụntụ).
2. Tinye fork gị ka ọ bụrụ remote, jiri aha njirimara GitLab gị dochie `_name_`:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Mepee arịrịọ ijikọta mgbanwe site na fork gị na `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Mgbe a na-enyocha ya, tinye commit ọhụrụ kama ime rebase na squash; jiri commit `fixup!` ma ọ bụ `squash!` ma ọ bụrụ na ọ dị mkpa, ka e nwee ike ime auto-squash ha ma emechaa.
