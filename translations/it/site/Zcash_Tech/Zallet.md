<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet è un portafoglio Zcash a nodo completo, scritto in Rust. Sostituisce il portafoglio che era integrato in `zcashd`. Dopo che `zcashd` ha raggiunto il blocco di arresto di fine supporto il 18 luglio 2026, all’altezza 3417100, i compiti di consenso e quelli del portafoglio sono stati separati: **Zebra** o **Zakura** convalidano la catena, mentre **Zallet** custodisce le chiavi, esegue la scansione delle note ed espone l’JSON-RPC del portafoglio.

Zallet è attualmente in **beta**. Non è stato sottoposto a una revisione completa. Modifiche incompatibili potrebbero richiedere l’eliminazione e la ricreazione del portafoglio. Non usarlo come custodia per importi elevati di ZEC in produzione senza aver letto le avvertenze di sicurezza in [Il libro di Zallet](https://zcash.github.io/zallet/).

---

## In breve

- Zallet è un **portafoglio RPC a nodo completo**, non un portafoglio mobile leggero e non un nodo di consenso.
- Sostituisce la parte relativa al portafoglio di `zcashd`. La parte relativa al nodo è [Zebra](/zcash-tech/zebra-full-node) o [Zakura](/zcash-tech/zakura-node).
- Scritto in **Rust**, con doppia licenza MIT / Apache-2.0, mantenuto in [zcash/zallet](https://github.com/zcash/zallet).
- Ultima versione pubblicata: **v0.1.0-beta.4** (2 novembre 2026). Segue [NU7](NU7.md) e richiede `zebrad` **7.0.0 o versioni successive**.
- Legge i dati della catena tramite un unico backend, **zebra**: `ReadStateService` rispetto alla directory dello stato di un `zebrad` sullo stesso host, più l’JSON-RPC di Zebra. Il backend Zaino è stato rimosso in v0.1.0-beta.4.
- Espone un sottoinsieme di metodi **JSON-RPC compatibili con zcashd**. Alcuni metodi sono stati modificati; altri sono stati omessi intenzionalmente.
- Il materiale delle chiavi è sempre crittografato con **age**. La cronologia delle transazioni, gli indirizzi e le chiavi di visualizzazione sono memorizzati in chiaro in `wallet.db`.
- Include due file binari in un unico archivio firmato: `zallet` (launcher) e `zallet-zebra`. Per sincronizzare un portafoglio, è supportato **solo Linux**: al momento non viene eseguito alcun backend della catena su macOS o Windows.
- `zallet backup` (novità della beta.4) acquisisce un’istantanea coerente di un portafoglio in esecuzione o arrestato.
- Documentazione ufficiale: [Il libro di Zallet](https://zcash.github.io/zallet/).

---

## Perché esiste Zallet

`zcashd` includeva in un unico processo un nodo di consenso derivato da Bitcoin Core e un portafoglio. Questa architettura non esiste più.

| Ruolo | Stack precedente | Stack attuale |
|------|------------------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) o Zakura |
| Portafoglio / chiavi / saldi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indicizzatore per client leggeri | `lightwalletd` | Zaino o `lightwalletd` |

Separare il portafoglio dal nodo significa che:

- Il software del nodo può essere sostituito (Zebra invece di Zakura) senza spostare le chiavi.
- La scansione del portafoglio e l’autorità di spesa risiedono in un processo che può essere protetto separatamente.
- La semantica dell’RPC può evolvere verso ZIP 32 account, indirizzi unificati e PCZT, invece di rimanere congelata sulle peculiarità di `zcashd`.

Zallet è il portafoglio pensato per gli operatori che in precedenza usavano `zcashd` come portafoglio caldo, backend per exchange, rubinetto o portafoglio per i pagamenti ai miner.

---
## Stato

Zallet è in **beta**. Zallet v0.1.0-beta.2 (July 28, 2026) è indicato come compatibile con Ironwood nel [Tracciatore di wallet del Forum della comunità Zcash](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Né quel tracker né il Book di Zallet menzionano NU7.

Cosa significa in pratica:

- In qualsiasi beta possono essere introdotte modifiche incompatibili. Potrebbe essere necessario eliminare la directory dei dati e ricominciare da capo.
- Non tutte le RPC del wallet di `zcashd` sono state portate.
- La semantica di alcuni metodi portati differisce da quella di `zcashd`. Chi integra deve leggere il [pagina con semantica alterata](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- I crate sono in fase di sviluppo e non sono stati sottoposti a una revisione completa.
- Zallet **non** è una libreria Rust. Se lo si utilizza come tale, non è offerta alcuna garanzia.

I feedback vanno inviati a [Problemi su GitHub](https://github.com/zcash/zallet/issues/new) o nel canale `#wallet-dev` su [Discord R&S di Zcash](https://discord.gg/xpzPR53xtU).

È prevista una fase stabile successiva, una volta che sarà disponibile la superficie RPC prevista. A quel punto ci si aspetterà che i chiamanti migrino ai metodi di Zallet, comprese le differenze semantiche documentate.

---

## Architettura

Zallet è suddiviso in workspace Cargo, così che ciascun backend di chain possa gestire il proprio grafo delle dipendenze. Dalla versione v0.1.0-beta.4 viene distribuito solo il backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Entrambi i binari aprono lo stesso `wallet.db`. Fino alla versione v0.1.0-beta.3 era disponibile anche un backend `zallet-zaino`. Se il tuo `zallet.toml` indica `backend = "zaino"`, modificalo in `backend = "zebra"`. Il database del wallet non richiede migrazioni e la vecchia cartella `zaino` nella directory dei dati può essere eliminata.

Il backend zebra legge direttamente il database dello stato di `zebrad`, quindi richiede un `zebrad` compilato con la feature `indexer` e la relativa directory dello stato **sullo stesso host**. Un Zallet in un container che comunica via rete con un `zebrad` in un altro container non ha una configurazione supportata finché non verrà introdotto un backend che opera solo via rete ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Configurazione tipica:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet è un **wallet a nodo completo**: richiede un nodo validante locale. Non è un light client. Per i wallet light e i server di blocchi compatti, vedi [Zaino](/zcash-tech/zaino) e [Nodi lightwallet](/zcash-tech/lightwallet-nodes).

Lo stack compose [Z3](https://github.com/ZcashFoundation/z3) di Zcash Foundation esegue insieme Zebra + Zallet, con Zaino autonomo opzionale per i light client esterni. Le immagini bloccate alla versione corrente precedono NU7 e la beta.4 di Zallet: consulta [Stack Z3](Z3_Stack.md) prima di usarle.

---

## Account, indirizzi e chiavi

Zallet è basato su 32 account ZIP, non sull’unico account implicito di `zcashd`.

- Un wallet può contenere **più mnemoniche BIP 39**. Ogni mnemonica è una radice di spesa indipendente, identificata da un’**impronta del seed** (`zip32seedfp1…`).
- Gli **account** sono derivati da un seed con un indice account ZIP 32. All’interno di una singola istanza Zallet hanno anche un **UUID** locale. L’identità portabile di un account è `(seedfp, account index)`.
- Gli indirizzi sono **Unified Address ZIP 316**, generati con `z_getaddressforaccount`. Un account può avere molti indirizzi diversificati; i receiver schermati non sono collegabili on-chain.
- Le chiavi di spesa importate (`z_importkey`) e gli indirizzi di sola visualizzazione (`z_importaddress`) diventano account UUID non coperti da alcuna mnemonica.
- Le chiavi di visualizzazione possono essere esportate e importate (`z_exportviewingkey`, `z_importviewingkey`), comprese le chiavi di visualizzazione complete unificate e le chiavi di visualizzazione in entrata.

`getnewaddress` non è implementato. Usa `z_getnewaccount` e `z_getaddressforaccount`.

Se `keystore.require_backup` è attivo (la forma migrata di `walletrequirebackup` di `zcashd`), Zallet rifiuta di derivare nuova autorità di spesa da una mnemonica di cui non è stato confermato il backup.

---
## Cifratura e backup

Il materiale delle chiavi è **sempre** cifrato. Non esiste una modalità non cifrata e non esiste una RPC `encryptwallet`: il metodo `zcashd` non è mai stato supportato completamente.

- La configurazione crea un’identità **age**, con percorso predefinito `{datadir}/encryption-identity.txt`.
- Le mnemoniche e le chiavi di spesa importate sono memorizzate come testi cifrati age in `wallet.db`.
- Il resto del database **non** è cifrato. La cronologia, gli indirizzi e le chiavi di visualizzazione sono leggibili se qualcuno ottiene il file.
- L’identità può essere protetta con una passphrase (`generate-encryption-identity -p`). Sbloccarla con la RPC `walletpassphrase`; bloccarla con `walletlock`.
- Se si perde il file dell’identità o la relativa passphrase, le chiavi di spesa non possono essere recuperate. Eseguire il backup dell’identità, di ogni mnemonica e, separatamente e in forma cifrata, di qualsiasi copia di `wallet.db` conservata.

Copiare manualmente `wallet.db` mentre Zallet è in esecuzione non è un backup sicuro: SQLite può produrre una copia incoerente. Dalla v0.1.0-beta.4, usare [61 command](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Scrive uno snapshot coerente con le transazioni e verificato quanto a integrità di un wallet in esecuzione o arrestato. Se gli viene fornita una directory, assegna al file il nome `zallet-wallet-backup-<UTC time>.db` e non sovrascrive mai un file esistente. Dopo dieci minuti interrompe l’operazione segnalando chiaramente l’errore se le continue scritture del wallet (per esempio durante la sincronizzazione iniziale) continuano a riavviare la copia: riprovare più tardi o arrestare prima il wallet. Il backup **non** include il file dell’identità age. Eseguire il backup di quest’ultimo una volta e conservarlo separatamente dai backup del database, perché chiunque abbia entrambi può decifrare le chiavi.

---

## JSON-RPC

Zallet implementa un sottoinsieme delle RPC del wallet `zcashd` tramite HTTP con autenticazione Basic. Associarlo all’interfaccia di loopback. L’uso remoto dovrebbe avvenire tramite un tunnel cifrato. `rpc.allow_insecure_remote_bind` esiste ed è insicuro.

Differenze degne di nota rispetto a `zcashd`:

- I campi del saldo su `getwalletinfo` sono vuoti. Usare `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Le commissioni seguono **ZIP 317**. Non esiste `settxfee`.
- La costruzione delle spese sta passando a **PCZTs** (Transazioni create parzialmente, ZIP 374). Le RPC PCZT sono state introdotte nella serie beta.
- Un **blocco di sincronizzazione** globale blocca le RPC di saldo e di spesa mentre il wallet si aggiorna o si riprende da una riorganizzazione (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Tra i metodi omessi intenzionalmente ci sono `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` e `encryptwallet`. Le alternative sono elencate in [Libro di Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---
## Requisiti e problemi noti

Dal [Pagina del libro di Zebra su Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Allineare le versioni.** Zallet 0.1.0-beta.3 legge il formato database 28, scritto da Zebra 6.x. Zebra 7.0.0 scrive il formato 29, quindi il backend `zebra` di beta.3 non può leggere il suo stato (la guida all'aggiornamento Zebra dice che il backend `zaino` non è interessato). NU7 richiede Zebra 7.0.0 o versione successiva, quindi controlla le note di rilascio di Zallet per conoscere la versione supportata di Zebra prima di aggiornare uno dei due.
- **Stessa macchina.** Zallet legge direttamente la directory della cache di zebrad, quindi deve essere eseguito sulla stessa macchina di zebrad. Un backend remoto è solo una proposta ([problema 899 di zcash/wallet](https://github.com/zcash/wallet/issues/899)).
- **Compilazione dell'indicizzatore.** zebrad deve essere compilato con la funzionalità `indexer`. I binari di rilascio e le immagini Docker pubblicate non la includono. Senza di essa, Zallet si avvia ma legge un indice delle transazioni di spesa vuoto.
- **Mantieni privato l'indicizzatore.** Il servizio gRPC dell'indicizzatore non dispone di autenticazione. Vincolalo all'interfaccia loopback (il libro usa 127.0.0.1:8230, con JSON-RPC su 127.0.0.1:8232).
- **Backend.** Il libro dice che, a partire dal rilascio successivo a beta.3, Zebra è l'unico backend di chain per Zallet. Il backend Zaino descritto di seguito si applica a beta.3 e alle versioni precedenti.

---

## Per iniziare

I percorsi di installazione ufficiali (pacchetti Debian, Docker, binari di rilascio) sono disponibili in [guida all'installazione](https://zcash.github.io/zallet/guide/installation/index.html). Gli archivi di rilascio si chiamano `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e contengono `zallet` e `zallet-zebra`. Le immagini Docker sono pubblicate come `zodlinc/zallet`.

Flusso minimo per un nuovo wallet:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Configura `[indexer]` affinché punti all'endpoint JSON-RPC locale di `zebrad` con `validator_address`. È obbligatorio e non ha localhost come valore predefinito. Il backend zebra richiede anche `[indexer.read_state_service]` e un `zebrad` 7.0.0 o versione successiva, compilato con la funzionalità `indexer`, la cui directory di stato si trovi sullo stesso host, in modo che Zallet possa leggere direttamente lo stato della chain. `indexer.db_path` configurava solo il backend Zaino, ormai rimosso: ora viene ignorato con un avviso.

È possibile creare immagini riproducibili con [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, archivio immagini containerd, GNU Make).

---

## Migrazione da zcashd

Mantieni la vecchia directory dei dati `zcashd` finché non avrai verificato i saldi e testato un ripristino.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` è presente solo nelle build con la funzionalità `zcashd-import`. Per leggere `wallet.dat` serve `db_dump` di **Berkeley DB 6.2**, la versione usata da `zcashd`.

Note operative dettagliate, passo passo: [Guida alla migrazione: da zcashd a Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---
## Come Zallet si relaziona agli altri software

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Cos'è | Wallet RPC a nodo completo | Server wallet orientato prima di tutto alla privacy | Wallet per utenti finali | Nodo di consenso | Indicizzatore / sostituto di lightwalletd |
| Sostituisce | Wallet `zcashd` | Non è un clone `zcashd` plug-and-play | App per dispositivi mobili/desktop | Nodo `zcashd` | `lightwalletd` |
| Richiede un nodo locale | Sì | Sì (Zebra per impostazione predefinita) | No (light client) | È il nodo | Sì |
| Compatibilità RPC zcashd | Progettato come percorso di compatibilità | Solo un piccolo sottoinsieme selezionato | N/A | Modalità di compatibilità parziale / Zakura | API diversa |
| Modello di custodia | L'operatore detiene le chiavi in `wallet.db` | Server recuperabile tramite seed | Chiavi sul dispositivo dell'utente | Nessun wallet | Nessuna chiave |

Sia Zallet sia **zecd** possono essere usati davanti a Zebra. Scegli Zallet quando ti serve l'interfaccia wallet `z_*` e un percorso di migrazione da `wallet.dat`. Scegli zecd quando vuoi un server orientato prima di tutto alla privacy che esplicitamente *non* sia un clone `zcashd`.

Esiste un prodotto consumer separato su [zallet.io](https://www.zallet.io/) che riutilizza il nome. Quell'app non è questo progetto.

---

## Pagine correlate

- [Nodi completi](/zcash-tech/full-nodes) — Zebra, Zakura e il nodo `zcashd` dismesso
- [Nodo completo Zebra](/zcash-tech/zebra-full-node) — le letture del backend predefinito del nodo Zallet
- [Nodo Zakura](/zcash-tech/zakura-node) — nodo validatore alternativo
- [Zaino](/zcash-tech/zaino) — indicizzatore e server light client (non è più un backend Zallet da beta.4)
- [Stack Z3](Z3_Stack.md) — stack Compose di Zebra + Zallet
- [zecd](/zcash-tech/zecd) — un altro progetto di wallet server su librustzcash
- [Sincronizzazione del portafoglio Zcash](/zcash-tech/zcash-wallet-syncing) — come i wallet schermati scansionano la blockchain
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)

## Risorse

- [Il libro di Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet su GitHub](https://github.com/zcash/zallet)
- [Rilasci](https://github.com/zcash/zallet/releases) · [Registro delle modifiche di v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantica JSON-RPC alterata](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Guida alla migrazione di ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guida di ZecHub per Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack Compose di Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Discord di R&S di Zcash](https://discord.gg/xpzPR53xtU) — `#wallet-dev`