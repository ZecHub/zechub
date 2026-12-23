<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zallet

Zallet è un portafoglio full node di Zcash scritto in Rust. È il sostituto del portafoglio che era integrato in `zcashd`. Dopo che `zcashd` ha raggiunto il termine del supporto il 18 luglio 2026 all’altezza del blocco 3417100, le funzioni di consenso e quelle del portafoglio sono state separate: **Zebra** o **Zakura** validano la chain, mentre **Zallet** gestisce le chiavi, scansiona le note ed espone l’API JSON-RPC del portafoglio.

Zallet è attualmente in **beta**. Non è stato sottoposto a una revisione completa. Le modifiche incompatibili potrebbero richiedere l'eliminazione e la ricreazione del portafoglio. Non considerarlo una soluzione di custodia per importi elevati di ZEC senza aver letto le avvertenze di sicurezza nel [The Zallet Book](https://zcash.github.io/zallet/).

---

## In breve

- Zallet è un **portafoglio RPC per full node**, non un light wallet per dispositivi mobili né un nodo di consenso.
- Sostituisce la parte portafoglio di `zcashd`. La parte nodo è [Zebra](/zcash-tech/zebra-full-node) oppure [Zakura](/zcash-tech/zakura-node).
- Scritto in **Rust**, con doppia licenza MIT / Apache-2.0, mantenuto in [zcash/zallet](https://github.com/zcash/zallet).
- Ultima release pubblicata: **v0.1.0-beta.4** (2 novembre 2026). Segue [NU7](NU7.md) e richiede `zebrad` **7.0.0 o successivo**.
- Legge i dati della chain tramite un solo backend, **zebra**: `ReadStateService` sulla directory di stato di un `zebrad` sullo stesso host, oltre all'API JSON-RPC di Zebra. Il backend Zaino è stato rimosso nella v0.1.0-beta.4.
- Espone un sottoinsieme di JSON-RPC compatibile con **zcashd**. Alcuni metodi sono cambiati; altri sono stati omessi intenzionalmente.
- Il materiale delle chiavi è sempre crittografato con **age**. La cronologia delle transazioni, gli indirizzi e le chiavi di visualizzazione sono memorizzati in chiaro in `wallet.db`.
- Include due binari in un unico archivio firmato: `zallet` (launcher) e `zallet-zebra`. Per sincronizzare un portafoglio serve **Linux**: al momento su macOS o Windows non è in esecuzione alcun backend della chain.
- `zallet backup` (introdotto nella beta.4) crea un'istantanea coerente di un portafoglio in esecuzione o arrestato.
- Documentazione ufficiale: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Perché esiste Zallet

`zcashd` includeva in un unico processo un nodo di consenso derivato da Bitcoin Core e un portafoglio. Questa architettura non esiste più.

| Ruolo | Stack precedente | Stack attuale |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) oppure Zakura |
| Portafoglio / chiavi / saldi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indicizzatore per light client | `lightwalletd` | Zaino oppure `lightwalletd` |

Separare il portafoglio dal nodo significa che:

- Puoi sostituire il software del nodo (Zebra o Zakura) senza spostare le chiavi.
- La scansione del portafoglio e l'autorità di spesa risiedono in un processo che puoi proteggere separatamente.
- La semantica dell'RPC può evolvere verso account 32 ZIP, indirizzi unificati e PCZT, invece di rimanere bloccata sulle peculiarità di `zcashd`.

Zallet è il portafoglio pensato per chi gestiva in precedenza `zcashd` come portafoglio hot, backend per exchange, faucet o portafoglio per i pagamenti del mining.

---

## Stato

Zallet è in **beta**. Zallet v0.1.0-beta.2 (28 luglio 2026) è indicato come compatibile con Ironwood nel tracker dei portafogli del [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Né il tracker né il Zallet Book menzionano NU7.

In pratica, questo significa che:

- Le modifiche incompatibili possono essere introdotte in qualsiasi beta. Potresti dover eliminare la directory dei dati e ricominciare.
- Non tutti i metodi RPC del portafoglio `zcashd` sono stati portati.
- La semantica di alcuni metodi portati differisce da quella di `zcashd`. Le integrazioni devono consultare la [pagina sulle modifiche semantiche](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- I crate sono in fase di sviluppo e non sono stati sottoposti a una revisione completa.
- Zallet **non** è una libreria Rust. Se la usi come tale, non hai alcuna garanzia.

Invia commenti e segnalazioni tramite le [GitHub issue](https://github.com/zcash/zallet/issues/new) o nel canale `#wallet-dev` su [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

È prevista una fase stabile successiva, una volta definita l'intera superficie RPC prevista. A quel punto ci si aspetterà che i chiamanti migrino ai metodi di Zallet, incluse le differenze semantiche documentate.

---

## Architettura

Zallet è suddiviso in workspace Cargo, così che ogni backend della chain possa gestire il proprio grafo delle dipendenze. Dalla v0.1.0-beta.4 viene distribuito solo il backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Entrambi i binari aprono lo stesso `wallet.db`. Fino alla v0.1.0-beta.3 era disponibile anche un backend `zallet-zaino`. Se il tuo `zallet.toml` contiene `backend = "zaino"`, modificalo in `backend = "zebra"`. Il database del portafoglio non richiede migrazioni e puoi eliminare la vecchia cartella `zaino` dalla directory dei dati.

Il backend zebra legge direttamente il database di stato di `zebrad`, quindi richiede un `zebrad` compilato con la funzionalità `indexer` e la relativa directory di stato **sullo stesso host**. Un Zallet in un container che comunica via rete con un `zebrad` in un altro container non è supportato finché non sarà disponibile un backend che usi solo la rete ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet è un **portafoglio per full node**: richiede un nodo locale che convalidi la chain. Non è un light client. Per i portafogli leggeri e i server per blocchi compatti, consulta [Zaino](/zcash-tech/zaino) e [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Lo stack compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) esegue insieme Zebra e Zallet, con la possibilità di usare anche Zaino autonomo per i light client esterni. Le immagini fissate a una versione specifica precedono NU7 e Zallet beta.4: prima di usarle, consulta [Z3 Stack](Z3_Stack.md).

---

## Account, indirizzi e chiavi

Zallet è basato sugli account 32 di ZIP, non sull'unico account implicito di `zcashd`.

- Un portafoglio può contenere **più mnemoniche BIP 39**. Ogni mnemonica è una radice di spesa indipendente, identificata da un'**impronta digitale del seed** (`zip32seedfp1…`).
- Gli **account** derivano da un seed con un indice account 32 di ZIP. All'interno di una singola istanza di Zallet hanno anche un **UUID** locale. L'identificativo portabile di un account è `(seedfp, account index)`.
- Gli indirizzi sono **Unified Address 316 di ZIP**, generati con `z_getaddressforaccount`. Un account può avere molti indirizzi diversificati; i receiver schermati non sono collegabili on-chain.
- Le chiavi di spesa importate (`z_importkey`) e gli indirizzi di sola visualizzazione (`z_importaddress`) diventano account UUID non coperti da alcuna mnemonica.
- Puoi esportare e importare le chiavi di visualizzazione (`z_exportviewingkey`, `z_importviewingkey`), comprese le chiavi di visualizzazione complete unificate e le chiavi di visualizzazione in entrata.

`getnewaddress` non è implementato. Usa `z_getnewaccount` e `z_getaddressforaccount`.

Se `keystore.require_backup` è attivo (la versione migrata di `zcashd`’s `walletrequirebackup`), Zallet rifiuta di derivare nuova autorità di spesa da una mnemonica di cui non è stato confermato il backup.

---

## Crittografia e backup

Il materiale delle chiavi è **sempre** crittografato. Non esiste una modalità non crittografata e non è disponibile alcuna RPC `encryptwallet`: quel metodo `zcashd` non è mai stato supportato completamente.

- La configurazione crea un'identità **age**, con percorso predefinito `{datadir}/encryption-identity.txt`.
- Le mnemoniche e le chiavi di spesa importate sono memorizzate in `wallet.db` come testi cifrati age.
- Il resto del database **non** è crittografato. Se qualcuno ottiene il file, può leggere la cronologia, gli indirizzi e le chiavi di visualizzazione.
- Puoi proteggere l'identità con una passphrase (`generate-encryption-identity -p`). Sblocca il portafoglio con la RPC `walletpassphrase` e bloccalo con `walletlock`.
- Se perdi il file dell'identità o la passphrase, le chiavi di spesa non sono recuperabili. Fai il backup dell'identità, di ogni mnemonica e, separatamente e in forma crittografata, di ogni copia `wallet.db` che conservi.

Copiare `wallet.db` manualmente mentre Zallet è in esecuzione non è un backup sicuro: SQLite potrebbe corrompersi. Dalla v0.1.0-beta.4, usa il comando [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Crea un'istantanea coerente con le transazioni e verificata per integrità di un portafoglio in esecuzione o arrestato. Se gli passi una directory, assegna al file il nome `zallet-wallet-backup-<UTC time>.db` e non sovrascrive mai un file esistente. Se le scritture continue del portafoglio (per esempio durante la sincronizzazione iniziale) fanno ripartire la copia più volte, il processo si interrompe con un errore dopo dieci minuti: riprova più tardi oppure arresta prima il portafoglio. Il backup **non** include il file dell'identità age. Esegui il backup di quel file una sola volta e conservalo separatamente dai backup del database, perché chiunque possieda entrambi può decifrare le chiavi.

---

## JSON-RPC

Zallet implementa un sottoinsieme delle RPC per portafogli di `zcashd` tramite HTTP con autenticazione Basic. Associa il servizio all'interfaccia di loopback. Per l'accesso remoto, usa un tunnel crittografato. `rpc.allow_insecure_remote_bind` esiste ed è insicuro.

Differenze rilevanti rispetto a `zcashd`:

- I campi del saldo su `getwalletinfo` sono vuoti. Usa `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Le commissioni seguono **ZIP 317**. Non esiste `settxfee`.
- La costruzione delle spese sta passando ai **PCZT** (transazioni Zcash create parzialmente, ZIP 374). Le RPC PCZT sono state introdotte nella serie beta.
- Un **blocco globale di sincronizzazione** impedisce le RPC di saldo e di spesa mentre il portafoglio sta recuperando il ritardo o si riprende da una riorganizzazione della chain (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

I metodi omessi intenzionalmente includono `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` e `encryptwallet`. Le alternative sono elencate nel [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requisiti e problemi noti

Dalla pagina del libro [Zebra su Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Usa versioni compatibili.** Zallet 0.1.0-beta.3 legge il formato 28 del database, scritto da Zebra 6.x. Zebra 7.0.0 scrive il formato 29, quindi il backend `zebra` della beta.3 non riesce a leggere il suo stato (la guida all'aggiornamento di Zebra afferma che il backend `zaino` non è interessato). NU7 richiede Zebra 7.0.0 o successivo: prima di aggiornare uno dei due, controlla nelle note di rilascio di Zallet quale versione di Zebra è supportata.
- **Stessa macchina.** Zallet legge direttamente la directory della cache di zebrad, quindi deve essere eseguito sulla stessa macchina di zebrad. Un backend remoto è solo una proposta ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compilazione dell'indicizzatore.** zebrad deve essere compilato con la funzionalità `indexer`. I binari di rilascio e le immagini Docker pubblicate non la includono. Senza di essa, Zallet si avvia, ma legge un indice vuoto delle transazioni di spesa.
- **Mantieni privato l'indicizzatore.** Il servizio gRPC dell'indicizzatore non dispone di autenticazione. Associalo all'interfaccia di loopback (il libro usa 127.0.0.1:8230, con JSON-RPC su 127.0.0.1:8232).
- **Backend.** Il libro afferma che, a partire dalla release successiva alla beta.3, Zebra è l'unico backend della chain di Zallet. Il backend Zaino descritto sotto si applica alla beta.3 e alle versioni precedenti.

---

## Per iniziare

Le modalità ufficiali di installazione (pacchetti Debian, Docker, binari di rilascio) sono indicate nella [guida all'installazione](https://zcash.github.io/zallet/guide/installation/index.html). Gli archivi di rilascio si chiamano `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e contengono `zallet` e `zallet-zebra`. Le immagini Docker sono pubblicate come `zodlinc/zallet`.

Procedura minima per creare un nuovo portafoglio:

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

Indica a `[indexer]` l'endpoint JSON-RPC locale di `zebrad` con `validator_address`. È obbligatorio e non ha localhost come valore predefinito. Anche il backend zebra richiede `[indexer.read_state_service]` e un `zebrad` 7.0.0 o successivo, compilato con la funzionalità `indexer`, la cui directory di stato si trovi sullo stesso host, così che Zallet possa leggere direttamente lo stato della chain. `indexer.db_path` configurava solo il backend Zaino, ormai rimosso: ora viene ignorato con un avviso.

Puoi compilare immagini riproducibili con [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, archivio di immagini containerd e GNU Make).

---

## Migrazione da zcashd

Conserva la vecchia directory dati di `zcashd` finché non avrai verificato i saldi e testato un ripristino.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` è disponibile solo nelle build con la funzionalità `zcashd-import`. Per leggere `wallet.dat` serve `db_dump` di **Berkeley DB 6.2**, la versione usata da `zcashd`.

Note operative passo per passo: [Guida alla migrazione: da zcashd a Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Come si relaziona Zallet agli altri software

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Cos'è | Portafoglio RPC per full node | Server per portafogli con priorità agli schermati | Portafogli per utenti finali | Nodo di consenso | Indicizzatore / sostituto di lightwalletd |
| Sostituisce | Il portafoglio di `zcashd` | Non è un clone sostitutivo di `zcashd` | App per dispositivi mobili e desktop | Nodo `zcashd` | `lightwalletd` |
| Richiede un nodo locale | Sì | Sì (Zebra per impostazione predefinita) | No (light client) | È il nodo stesso | Sì |
| Compatibilità RPC di zcashd | Progettato per essere il percorso di compatibilità | Solo un sottoinsieme ridotto e selezionato | N/D | Compatibilità parziale / modalità di compatibilità con Zakura | API diversa |
| Modello di custodia | L'operatore custodisce le chiavi in `wallet.db` | Server recuperabile tramite seed | Chiavi sul dispositivo dell'utente | Nessun portafoglio | Nessuna chiave |

Zallet e **zecd** possono entrambi stare davanti a Zebra. Scegli Zallet quando ti serve la superficie RPC per portafogli di `z_*` e un percorso di migrazione da `wallet.dat`. Scegli zecd quando vuoi un server con priorità agli schermati, dichiaratamente non compatibile come clone di `zcashd`.

Esiste un prodotto separato per utenti finali su [zallet.io](https://www.zallet.io/) che riutilizza lo stesso nome. Quell'app non è questo progetto.

---

## Pagine correlate

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura e il nodo `zcashd` dismesso
- [Zebra Full Node](/zcash-tech/zebra-full-node) — il backend predefinito del nodo Zallet legge
- [Zakura Node](/zcash-tech/zakura-node) — nodo alternativo che convalida la chain
- [Zaino](/zcash-tech/zaino) — indicizzatore e server per light client (dalla beta.4 non è più un backend Zallet)
- [Z3 Stack](Z3_Stack.md) — stack compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — un altro progetto di server per portafogli su librustzcash
- [ZcashSincronizzazione del portafoglio](/zcash-tech/zcash-wallet-syncing) — come i portafogli schermati eseguono la scansione della chain
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)

## Risorse

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet su GitHub](https://github.com/zcash/zallet)
- [Release](https://github.com/zcash/zallet/releases) · [Changelog della v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantica modificata di JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Guida per Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
