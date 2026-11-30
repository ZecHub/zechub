<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Esecuzione dei servizi Zcash su NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) è un insieme di pacchetti Nix e moduli NixOS per lo stack di nodi Zcash, pubblicato da [Cypherpunk](https://cypherpunk.com/) con licenza MIT. Ogni pacchetto viene creato da un tag o commit upstream bloccato a una versione specifica, e ogni servizio viene eseguito come unità systemd sandboxata. Su NixOS, un full node con un indicizzatore accanto richiede poche righe di configurazione invece di una compilazione manuale, un account utente e un file di servizio scritto a mano.

## In breve

* Un flake ti fornisce `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer e zpay, creati da sorgenti bloccati a una versione specifica per `x86_64-linux`, `aarch64-linux` e `aarch64-darwin`.
* Su NixOS, `services.zcash.<service>.<name>` dichiara un'istanza: la propria unità systemd `<service>-<name>`, la propria directory di stato `/var/lib/<service>-<name>` e il proprio utente. Un nodo Mainnet e uno Testnet possono essere eseguiti affiancati.
* Le unità includono lo stesso tipo di sandboxing systemd della guida [Full Node Zebra con hardening](/guides/hardened-zebrad), scritto una volta per ogni servizio. RPC resta su localhost con autenticazione tramite cookie, e `openFirewall` apre solo la porta peer-to-peer.
* Un indicizzatore può seguire un nodo sullo stesso host: si avvia dopo che l'RPC del nodo risponde e legge il cookie del nodo tramite systemd, quindi i due mantengono utenti separati.
* Una cache binaria opzionale evita ore di compilazione. Usarla significa fidarsi della CI del progetto. Senza di essa, tutto viene creato dal sorgente.

## Cosa include

Versioni bloccate su `main` al 18 novembre 2026. Il progetto le aggiorna quando arrivano rilasci upstream (solo il 17 novembre: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), quindi controlla [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) per le versioni bloccate attuali.

| Pacchetto | Cos'è | Bloccato | Binari |
| --- | --- | --- | --- |
| `zakura` | Full node di [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Il nodo di Zcash Foundation [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | L'indicizzatore e server light-wallet di Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | L'indicizzatore alpha di Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Server light-wallet con un nodo Zakura incorporato | snapshot instabile (17 novembre 2026) | `ztreamerd` |
| `lightwalletd` | Il server light client Go ([Nodi Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Un server light client Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Il portafoglio RPC che sostituisce il portafoglio di zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Facilitatore di pagamenti per x402 e MPP | snapshot instabile (21 luglio 2026) | `zpay-runtime`, `zspend-runtime` |

Non esiste un pacchetto zcashd: zcashd è ritirato (vedi [Full node](/zcash-tech/full-nodes)).

## Prova un binario senza installarlo

Con Nix installato (con flakes abilitati), qualsiasi pacchetto viene eseguito direttamente dal repository:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Esegui un nodo su NixOS

Aggiungi il flake come input e importa il suo modulo nel flake del tuo sistema:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Un nodo Mainnet Zebra, con il proprio RPC su localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Questo crea l'unità `zebra-mainnet` con il proprio stato in `/var/lib/zebra-mainnet`. `settings` viene scritto come file TOML del nodo, quindi ogni opzione del libro di [Zebra](https://zebra.zfnd.org) funziona lì. Zakura funziona allo stesso modo con `services.zcash.zakura.<name>`. Per un nodo Testnet accanto, aggiungi una seconda istanza con `settings.network.network = "Testnet"` e una porta RPC diversa.

`sudo systemctl status zebra-mainnet` e `journalctl -u zebra-mainnet -f` mostrano cosa sta facendo.

## Aggiungi un indicizzatore per i portafogli leggeri

Un nodo da solo non serve i portafogli leggeri (vedi [Nodi Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino può seguire il nodo sopra:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Con `node` impostato, l'unità Zaino si avvia quando l'RPC del nodo risponde, si riavvia quando il nodo si riavvia e si autentica tramite il cookie RPC del nodo, che systemd passa come credenziale. lightwalletd e lightwalletd-rs hanno moduli propri (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Non verranno creati senza un certificato TLS e una chiave (`tls.certFile`, `tls.keyFile`). L'opzione `insecureNoTLS` esiste, ma la relativa documentazione avverte che i portafogli inviano su tale connessione i modelli delle loro query delle chiavi di visualizzazione, quindi usala solo dietro un reverse proxy con terminazione TLS sullo stesso host, o in un test.

L'elenco completo delle opzioni è in [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Opzioni da conoscere

* **`services.zcash.binaryCache.enable`** aggiunge `cypherpunktech.cachix.org` come sostitutore. Senza di esso, Zebra da solo può richiedere mezz'ora o più per la compilazione. Il modulo lo aggiunge tramite `nix.settings` perché il valore `nixConfig` del flake viene ignorato silenziosamente per gli utenti Nix di cui Nix non si fida. È disattivato per impostazione predefinita, quindi importare il modulo non aggiunge mai autonomamente una radice di attendibilità.
* **`zakura.<name>.snapshot.enable`** ripristina uno snapshot pubblicato dello stato della chain invece di sincronizzare dalla genesi. Un nodo ripristinato in questo modo si fida del pubblicatore dello snapshot per la cronologia che contiene; un nodo che sincronizza dalla rete la verifica. Il download si trova accanto allo stato prima di essere estratto, quindi il disco deve avere spazio per entrambi contemporaneamente.
* **`zakura.<name>.watchdog.enable`** riavvia un nodo in esecuzione che ha smesso di seguire la chain. Interroga l'endpoint di salute `/ready`, quindi `settings.health.listen_addr` deve essere impostato, e agisce solo dopo che il nodo è stato pronto almeno una volta, così un nodo che sincronizza dalla genesi non viene riavviato in un ciclo. `watchdog.stallAfter` (1800 secondi per impostazione predefinita) determina per quanto tempo `/ready` deve prima non riuscire.
* **`services.zcash.zallet.acceptBetaRisk`** deve essere impostato su `true` prima che il modulo Zallet venga creato. Zallet è software beta che conserva chiavi di spesa, e upstream sconsiglia di usarlo per fondi significativi.
* **`user`**: per impostazione predefinita ogni istanza viene eseguita come `DynamicUser` systemd. Imposta un utente fisso solo quando un altro servizio deve leggere i file dell'istanza.
* Se disattivi l'autenticazione tramite cookie mentre RPC ascolta su un indirizzo non di loopback, la compilazione avverte che RPC non è autenticato ed è raggiungibile dalla rete.

## Cosa copre l'hardening

Ogni servizio condivide un blocco di hardening ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), con un commento che spiega ogni riga. In breve: il servizio può scrivere solo nella propria directory di stato, `/home` e `/root` sono invisibili, si avvia senza capacità e non può ottenerne, parametri regolabili del kernel, moduli e registri sono inaccessibili, e può aprire solo socket IPv4 e IPv6. Ogni modulo viene inoltre avviato in un test VM nella CI.

## Di cosa ti fidi

Il file [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) del progetto è insolitamente diretto al riguardo, e vale la pena leggerlo prima di eseguire un nodo da esso:

* **Bloccato, non sottoposto ad audit.** Ogni pacchetto blocca un tag o commit e l'hash del suo albero di sorgenti, oltre all'hash delle dipendenze incluse, quindi un tag spostato o un tarball modificato fa fallire la compilazione invece di creare altro. Il packaging non esamina il codice upstream.
* **I tag upstream firmati vengono verificati dove esistono.** Oggi sono Zinder e lightwalletd-rs; gli altri upstream firmano binari o nulla, quindi per loro il blocco dimostra che il sorgente non è mai cambiato dopo essere stato bloccato, non che provenga dal manutentore.
* **Le dipendenze note come vulnerabili vengono elencate, non corrette.** Le esecuzioni giornaliere di `cargo-audit` e `govulncheck` segnalano avvisi nel lockfile di ciascun upstream. Quelle accettate, con motivazioni e date di revisione, sono in [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Le suite di test upstream non vengono eseguite** (richiedono peer attivi e stato della chain). Ogni binario viene eseguito una volta e ogni modulo viene avviato in una VM.
* **La cache binaria serve ciò che la CI ha creato.** Solo la CI sui push a `main` può scrivervi; le pull request e i fork non possono. Un binario in cache non ha necessariamente superato il proprio smoke test. Per verificarne uno senza fidarti della cache, ricrealo localmente (`nix build --rebuild`) e confrontalo.
* **Dove segnalare.** Un problema di packaging va segnalato tramite un advisory di sicurezza nel repository zcash.nix. Una vulnerabilità in Zebra, Zallet, Zaino o un altro progetto incluso va segnalata upstream, non a zcash.nix.

## Errori comuni

* **Aspettarsi che `nixConfig` abiliti la cache.** Per un utente Nix non attendibile, `--accept-flake-config` viene ignorato silenziosamente, e il primo segnale è una compilazione molto lunga. Usa invece `services.zcash.binaryCache.enable` (o il tuo `nix.settings`).
* **Eseguire solo un nodo aspettandoti che i portafogli leggeri si connettano.** Aggiungi Zaino, l'adattatore lightwalletd di Zinder o lightwalletd accanto.
* **Esporre RPC per risolvere un problema di connessione.** Mantieni RPC su `127.0.0.1` ed esegui gli indicizzatori sullo stesso host con `node` impostato. `openFirewall` non apre deliberatamente mai la porta RPC.
* **Attivare il watchdog senza un indirizzo di salute.** Il modulo si interrompe con un errore finché `settings.health.listen_addr` non viene impostato.
* **Considerare una versione bloccata come una raccomandazione.** Zinder è alpha, Zallet è beta e Ztreamer è uno snapshot non rilasciato. Il blocco le rende riproducibili, non stabili.

## Pagine correlate

* [Full node](/zcash-tech/full-nodes) - cosa fa un full node e quali implementazioni esistono
* [Full node Zebra con hardening](/guides/hardened-zebrad) - lo stesso tipo di sandbox systemd, configurato manualmente su Ubuntu
* [Nodo Zakura](/zcash-tech/zakura-node) - la seconda implementazione del nodo, derivata da Zebra
* [Zaino](/zcash-tech/zaino) e [Zinder](/zcash-tech/zinder) - gli indicizzatori che zcash.nix può eseguire accanto a un nodo
* [Nodi Lightwallet](/zcash-tech/lightwallet-nodes) - i server interrogati dai portafogli leggeri
* [Guida alla migrazione: da zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - migrazione da zcashd ritirato

## Dove posso saperne di più?

* [zcash.nix su GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING e SECURITY
* [Tutte le opzioni NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Manuale NixOS: flakes e moduli](https://nixos.org/manual/nixos/stable/)
