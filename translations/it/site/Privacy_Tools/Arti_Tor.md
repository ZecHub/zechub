# Arti: il client Tor in Rust

Arti è la riscrittura di Tor Project del client Tor in Rust. È progettato per essere modulare, integrabile e pronto per la produzione, con gli stessi protocolli di anonimato dell'implementazione in C e la sicurezza della memoria offerta dal linguaggio.

> **Stato.** L'ultima versione è Arti 2.6.0 (1 settembre 2026), secondo l'annuncio di [Tor Project](https://blog.torproject.org/arti_2_6_0_released/). Il controllo della congestione e la crittografia Counter Galois Onion sono ora sempre attivi. L'esecuzione di Arti come **relay** è ancora in fase di sviluppo, quindi al momento è solo un client. **Non esistono binari precompilati ufficiali**: devi compilarlo dal sorgente, come descritto di seguito.

## Installa ed esegui Arti come proxy SOCKS

<PointList>

<PointItem n="1" title="Installa Rust">

Installa una toolchain Rust funzionante dal sito web di [Rust](https://www.rust-lang.org/) (su Windows, usa [rustup](https://rustup.rs/) e Visual Studio Build Tools), poi verifica che funzioni:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clona il repository di Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Compila il binario">

```sh
cargo build -p arti --release
```

Il binario viene creato in `target/release/arti`.

</PointItem>

<PointItem n="4" title="Avvia il proxy SOCKS">

```sh
./target/release/arti proxy -p 9150
```

In questo modo avvii Arti come proxy SOCKS5 sulla porta 9150, la stessa porta usata da Tor Browser.

</PointItem>

<PointItem n="5" title="Indica alle tue applicazioni di usarlo">

Nelle impostazioni del proxy del tuo browser o di un'altra applicazione, imposta il proxy SOCKS5 su `localhost:9150`. Il traffico di quell'applicazione passerà quindi attraverso la rete Tor.

</PointItem>

</PointList>

## Come funziona

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

L'applicazione comunica con Arti tramite SOCKS5, mentre Arti comunica con la rete Tor, così il tuo traffico viene anonimizzato in uscita.

## Contribuisci

Il codice si trova nel repository [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Il codebase è ancora in evoluzione, quindi aspettati refactoring man mano che vengono aggiunte nuove funzionalità.

1. Crea un fork del repository su GitLab (ti serve un account).
2. Aggiungi il tuo fork come remote, sostituendo `_name_` con il tuo nome utente GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Apri una merge request dal tuo fork su `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Durante la revisione, aggiungi nuovi commit invece di fare rebase e squash; se serve, usa commit `fixup!` o `squash!`, così potranno essere uniti automaticamente con uno squash in seguito.
