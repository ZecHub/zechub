# Arti: il client Tor in Rust

Arti è la riscrittura del client Tor in Rust da parte del progetto Tor Progetto. È progettato per essere modulare, integrabile e pronto per l’uso in produzione, con gli stessi protocolli di anonimato dell’implementazione in C e la sicurezza della memoria garantita dal linguaggio.

> **Stato.** L’ultima versione è Arti 2.6.0 (1 settembre 2026), secondo [Annuncio del progetto Tor](https://blog.torproject.org/arti_2_6_0_released/). Il controllo della congestione e la crittografia onion Counter Galois sono ora sempre attivi. L’esecuzione di Arti come **relay** è ancora in fase di sviluppo, quindi al momento è disponibile solo come client. **Non sono disponibili binari precompilati ufficiali**: occorre compilare il codice sorgente, come descritto di seguito.

## Installare ed eseguire Arti come proxy SOCKS

<PointList>

<PointItem n="1" title="Install Rust">

Installa una toolchain Rust funzionante da [Sito web di Rust](https://www.rust-lang.org/) (su Windows, usa [rustup](https://rustup.rs/) e gli Strumenti di compilazione di Visual Studio), poi verifica che funzioni:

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

Il binario viene creato in `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Questo avvia Arti come proxy SOCKS5 sulla porta 9150, la stessa porta usata dal Browser Tor.

</PointItem>

<PointItem n="5" title="Point your applications at it">

Nelle impostazioni proxy del browser o di un’altra applicazione, imposta il proxy SOCKS5 su `localhost:9150`. Il traffico di quell’applicazione passerà quindi attraverso la rete Tor.

</PointItem>

</PointList>

## Come funziona

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

L’applicazione comunica con Arti tramite SOCKS5 e Arti comunica con la rete Tor, così il tuo traffico viene anonimizzato in uscita.

## Contribuire

Il codice si trova su [Repository GitLab di Arti](https://gitlab.torproject.org/tpo/core/arti). La codebase è ancora in evoluzione, quindi aspettati refactoring man mano che vengono implementate nuove funzionalità.

1. Crea un fork del repository su GitLab (è necessario un account).
2. Aggiungi il tuo fork come repository remoto, sostituendo `_name_` con il tuo nome utente GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Apri una merge request dal tuo fork all’indirizzo `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Durante la revisione, aggiungi nuovi commit invece di eseguire rebase e squash; se necessario, usa commit `fixup!` o `squash!`, così potranno essere uniti automaticamente in un unico commit in seguito.