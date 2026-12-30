<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Zallet

Zallet è un portafoglio full node Zcash scritto in Rust. Sostituisce il portafoglio che prima era integrato in `zcashd`. Dopo che `zcashd` ha raggiunto il termine del supporto il 18 luglio 2026 all'altezza del blocco 3417100, le funzioni di consenso e del portafoglio sono state separate: **Zebra** o **Zakura** convalidano la chain e **Zallet** conserva le chiavi, esegue la scansione delle note e mette a disposizione l'API JSON-RPC del portafoglio.

Zallet è attualmente in **beta**. Non è stato sottoposto a una revisione completa. Le modifiche incompatibili potrebbero richiedere di eliminare e ricreare il portafoglio. Non usarlo come soluzione di custodia per importi elevati di ZEC senza aver letto le avvertenze di sicurezza in [Il libro di Zallet](https://zcash.github.io/zallet/).

---

## In breve

- Zallet è un **portafoglio RPC full node**, non un portafoglio light per dispositivi mobili né un nodo di consenso.
- Sostituisce la parte del portafoglio di `zcashd`. La parte del nodo è [Zebra](/zcash-tech/zebra-full-node) o [Zakura](/zcash-tech/zakura-node).
- È scritto in **Rust**, con doppia licenza MIT / Apache-2.0, e mantenuto in [zcash/zallet](https://github.com/zcash/zallet).
- Ultima versione pubblicata: **v0.1.0-beta.4** (2 novembre 2026). Segue [NU7](NU7.md) e richiede `zebrad` **7.0.0 o successiva**.
- Legge i dati della chain tramite un solo backend, **zebra**: `ReadStateService` accede alla directory di stato di un `zebrad` sullo stesso host, oltre all'API JSON-RPC di Zebra. Il backend Zaino è stato rimosso in v0.1.0-beta.4.
- Espone un sottoinsieme **compatibile con zcashd dell'API JSON-RPC**. Alcuni metodi sono cambiati; altri sono stati omessi intenzionalmente.
- Il materiale delle chiavi è sempre crittografato con **age**. La cronologia delle transazioni, gli indirizzi e le chiavi di visualizzazione sono in chiaro in `wallet.db`.
- Include due binari in un unico archivio firmato: `zallet` (launcher) e `zallet-zebra`. **Solo Linux** per sincronizzare un portafoglio: al momento non è disponibile alcun backend della chain per macOS o Windows.
- `zallet backup` (novità della beta.4) crea uno snapshot coerente di un portafoglio in esecuzione o arrestato.
- Documentazione ufficiale: [Il libro di Zallet](https://zcash.github.io/zallet/).

---

## Perché esiste Zallet

`zcashd` riuniva in un unico processo un nodo di consenso derivato da Bitcoin Core e un portafoglio. Questa architettura non esiste più.

| Ruolo | Stack precedente | Stack attuale |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) o Zakura |
| Portafoglio / chiavi / saldi | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indicizzatore per light client | `lightwalletd` | Zaino o `lightwalletd` |

Separare il portafoglio dal nodo significa che:

- Puoi sostituire il software del nodo (Zebra o Zakura) senza spostare le chiavi.
- La scansione del portafoglio e l'autorità di spesa risiedono in un processo che puoi proteggere separatamente.
- La semantica dell'API RPC può evolversi verso gli account ZIP 32, gli indirizzi unificati e i PCZT, senza restare vincolata alle particolarità di `zcashd`.

Zallet è il portafoglio pensato per gli operatori che prima usavano `zcashd` come portafoglio hot, backend di un exchange, faucet o portafoglio per i pagamenti del mining.

---

## Stato

Zallet è in **beta**.

In pratica, significa che:

- Le modifiche incompatibili possono essere introdotte in qualsiasi versione beta. Potresti dover eliminare la directory dei dati e ricominciare.
- Non tutte le API RPC del portafoglio `zcashd` sono state trasferite.
- La semantica di alcuni metodi trasferiti è diversa da `zcashd`. Le integrazioni devono consultare la [pagina sulla semantica modificata](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- I crate sono in fase di sviluppo e non sono stati sottoposti a una revisione completa.
- Zallet **non** è una libreria Rust. Se la usi come libreria, non hai alcuna garanzia.

Invia i commenti nelle [GitHub issue](https://github.com/zcash/zallet/issues/new) o nel canale `#wallet-dev` su [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

È prevista una fase stabile successiva, una volta disponibile la superficie API RPC prevista. A quel punto, chi chiama l'API dovrà migrare ai metodi di Zallet, comprese le differenze semantiche documentate.

---

## Architettura

Zallet è suddiviso in più workspace Cargo, così che ogni backend della chain possa seguire il proprio grafo delle dipendenze. Dalla v0.1.0-beta.4 è incluso solo il backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Entrambi i binari aprono lo stesso `wallet.db`. Fino alla v0.1.0-beta.3 era disponibile anche un backend `zallet-zaino`. Se il tuo `zallet.toml` indica `backend = "zaino"`, modificalo impostandolo su `backend = "zebra"`. Il database del portafoglio non richiede migrazioni; puoi eliminare la vecchia cartella `zaino` dalla directory dei dati.

Il backend zebra legge direttamente il database di stato di `zebrad`, quindi richiede un `zebrad` compilato con la funzionalità `indexer` e la relativa directory di stato **sullo stesso host**. Non è prevista una configurazione supportata in cui un Zallet in un container comunica via rete con un `zebrad` in un altro, finché non sarà disponibile un backend che funzioni solo via rete ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet è un **portafoglio full node**: richiede un nodo locale che convalidi la chain. Non è un light client. Per i portafogli light e i server per compact block, consulta [Zaino](/zcash-tech/zaino) e [Nodi Lightwallet](/zcash-tech/lightwallet-nodes).

Lo stack compose Zcash Foundation [Z3](https://github.com/ZcashFoundation/z3) esegue Zebra + Zallet insieme, con Zaino autonomo facoltativo per i light client esterni. Le immagini bloccate a versioni specifiche precedono NU7 e la beta.4 di Zallet: prima di usarle, consulta [Stack Z3](Z3_Stack.md).

---

## Account, indirizzi e chiavi

Zallet si basa sugli account ZIP 32, non sull'unico account implicito di `zcashd`.

- Un portafoglio può contenere **più mnemonici BIP 39**. Ogni mnemonico è una radice di spesa indipendente, identificata da un'**impronta digitale del seed** (`zip32seedfp1…`).
- Gli **account** derivano da un seed usando un indice account ZIP 32. Nella stessa istanza Zallet hanno anche un **UUID** locale. L'identificativo portabile di un account è `(seedfp, account index)`.
- Gli indirizzi sono **indirizzi unificati ZIP 316**, generati con `z_getaddressforaccount`. Un account può avere molti indirizzi diversificati; i receiver schermati non sono collegabili on-chain.
- Le chiavi di spesa importate (`z_importkey`) e gli indirizzi di sola visualizzazione (`z_importaddress`) diventano account UUID non coperti da alcun mnemonico.
- Le chiavi di visualizzazione si possono esportare e importare (`z_exportviewingkey`, `z_importviewingkey`), incluse le chiavi di visualizzazione complete unificate e le chiavi di visualizzazione in entrata.

`getnewaddress` non è implementato. Usa `z_getnewaccount` e `z_getaddressforaccount`.

Se `keystore.require_backup` è attivo (la forma migrata di `zcashd` di `walletrequirebackup`), Zallet rifiuta di derivare nuova autorità di spesa da un mnemonico di cui non è stato confermato il backup.

---

## Crittografia e backup

Il materiale delle chiavi è **sempre** crittografato. Non esiste una modalità non crittografata né un'API RPC `encryptwallet`: quel metodo `zcashd` non è mai stato pienamente supportato.

- La configurazione crea un'identità **age**, con percorso predefinito `{datadir}/encryption-identity.txt`.
- I mnemonici e le chiavi di spesa importate vengono salvati come testi cifrati age in `wallet.db`.
- Il resto del database **non** è crittografato. La cronologia, gli indirizzi e le chiavi di visualizzazione sono leggibili da chiunque ottenga il file.
- L'identità può essere protetta con una passphrase (`generate-encryption-identity -p`). Sblocca con l'API RPC `walletpassphrase` e blocca con `walletlock`.
- Se perdi il file dell'identità o la passphrase, le chiavi di spesa non si possono recuperare. Fai il backup dell'identità, di ogni mnemonico e, separatamente e in forma crittografata, di qualsiasi copia `wallet.db` che conservi.

Copiare manualmente `wallet.db` mentre Zallet è in esecuzione non è un metodo sicuro per fare il backup: SQLite potrebbe danneggiare il file. Dalla v0.1.0-beta.4, usa il comando [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Crea uno snapshot coerente con le transazioni e verificato per l'integrità di un portafoglio in esecuzione o arrestato. Se specifichi una directory, il file si chiamerà `zallet-wallet-backup-<UTC time>.db` e non sovrascriverà mai un file esistente. Se le scritture continue del portafoglio (ad esempio durante la sincronizzazione iniziale) riavviano ripetutamente la copia, il comando interrompe il tentativo dopo dieci minuti e lo segnala chiaramente: riprova più tardi o arresta prima il portafoglio. Il backup **non** include il file dell'identità age. Fai una copia di quel file e conservala separatamente dai backup del database, perché chiunque possieda entrambi può decrittografare le chiavi.

---

## JSON-RPC

Zallet implementa un sottoinsieme delle API RPC del portafoglio `zcashd` tramite HTTP con autenticazione Basic. Associa l'API all'interfaccia loopback. Per l'uso remoto, passa attraverso un tunnel crittografato. `rpc.allow_insecure_remote_bind` esiste ed è insicuro.

Differenze principali rispetto a `zcashd`:

- I campi dei saldi su `getwalletinfo` sono vuoti. Usa `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Le commissioni seguono **ZIP 317**. Non esiste `settxfee`.
- La creazione delle transazioni da spendere si sta spostando sui **PCZT** (transazioni Zcash create parzialmente, ZIP 374). Le API RPC PCZT sono state introdotte nella serie beta.
- Un **lock di sincronizzazione** globale blocca le API RPC di saldo e spesa mentre il portafoglio si aggiorna o si riprende da una riorganizzazione (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Tra i metodi omessi intenzionalmente figurano `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` e `encryptwallet`. Le alternative sono elencate nel [libro di Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requisiti e problemi noti

Dalla pagina del libro [Zebra dedicata a Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Usa versioni compatibili.** Zallet 0.1.0-beta.4 segue NU7 e il suo backend `zebra` richiede zebrad 7.0.0 o successiva ([note di rilascio](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Le versioni beta precedenti (0.1.0-beta.3) leggono il formato database 28, scritto da Zebra 6.x, e non possono leggere lo stato in formato 29 scritto da Zebra 7.0.0.
- **Usa la stessa macchina.** Zallet legge direttamente la directory della cache di zebrad, quindi deve essere eseguito sulla stessa macchina di zebrad. Un backend remoto è solo una proposta ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compila l'indicizzatore nel modo corretto.** zebrad deve essere compilato con la funzionalità `indexer`. I binari delle versioni e le immagini Docker pubblicate non la includono. Senza di essa, Zallet si avvia, ma legge un indice delle transazioni di spesa vuoto.
- **Mantieni privato l'indicizzatore.** Il servizio gRPC dell'indicizzatore non usa autenticazione. Associalo all'interfaccia loopback (il libro usa 127.0.0.1:8230, con JSON-RPC su 127.0.0.1:8232).
- **Backend.** Dalla versione 0.1.0-beta.4, Zebra è l'unico backend della chain di Zallet. Il backend Zaino è stato rimosso.

---

## Per iniziare

Le procedure ufficiali di installazione (pacchetti Debian, Docker, binari delle versioni) sono disponibili nella [guida all'installazione](https://zcash.github.io/zallet/guide/installation/index.html). Gli archivi delle versioni si chiamano `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e contengono `zallet` e `zallet-zebra`. Le immagini Docker vengono pubblicate come `zodlinc/zallet`.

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

Indica al portafoglio `[indexer]` l'endpoint JSON-RPC locale di `zebrad` con `validator_address`. È obbligatorio e non usa localhost come valore predefinito. Il backend zebra richiede anche `[indexer.read_state_service]` e un `zebrad` 7.0.0 o successivo, compilato con la funzionalità `indexer` e con la directory di stato sullo stesso host, in modo che Zallet possa leggere direttamente lo stato della chain. `indexer.db_path` configurava solo il backend Zaino, ormai rimosso: adesso viene ignorato con un avviso.

Puoi compilare immagini riproducibili con [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, archivio immagini containerd, GNU Make).

---

## Migrazione da zcashd

Conserva la vecchia directory dei dati di `zcashd` finché non hai verificato i saldi e testato un ripristino.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` è disponibile solo nelle build con la funzionalità `zcashd-import`. Per leggere `wallet.dat` serve `db_dump` di **Berkeley DB 6.2**, la versione usata da `zcashd`.

Note operative passo passo: [Guida alla migrazione: da zcashd a Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Relazione tra Zallet e gli altri software

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Cos'è | Portafoglio RPC full node | Server che mette al primo posto le schermate | Portafogli per l'utente finale | Nodo di consenso | Indicizzatore / sostituto di lightwalletd |
| Sostituisce | Il portafoglio di `zcashd` | Non è un clone compatibile di `zcashd` | App per dispositivi mobili/desktop | Nodo di `zcashd` | `lightwalletd` |
| Richiede un nodo locale | Sì | Sì (Zebra per impostazione predefinita) | No (light client) | È il nodo stesso | Sì |
| Compatibilità API RPC di zcashd | Pensato per essere il percorso compatibile | Solo un piccolo sottoinsieme selezionato | N/A | Compatibilità parziale / modalità compatibile con Zakura | API diversa |
| Modello di custodia | L'operatore conserva le chiavi in `wallet.db` | Server recuperabile dal seed | Chiavi sul dispositivo dell'utente | Nessun portafoglio | Nessuna chiave |

Zallet e **zecd** possono entrambi trovarsi davanti a Zebra. Scegli Zallet se ti serve la superficie API del portafoglio `z_*` e un percorso di migrazione da `wallet.dat`. Scegli zecd se vuoi un server che mette al primo posto le schermate e che non è esplicitamente un clone di `zcashd`.

---

## Pagine correlate

- [Full Node](/zcash-tech/full-nodes) — Zebra, Zakura e il nodo `zcashd` dismesso
- [Zebra Full Node](/zcash-tech/zebra-full-node) — il backend predefinito che il nodo legge da Zallet
- [Zakura Nodo](/zcash-tech/zakura-node) — nodo di convalida alternativo
- [Zaino](/zcash-tech/zaino) — indicizzatore e server per light client (dalla beta.4 non è più un backend di Zallet)
- [Stack Z3](Z3_Stack.md) — stack compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — un altro design di server per portafogli basato su librustzcash
- [ZcashSincronizzazione del portafoglio](/zcash-tech/zcash-wallet-syncing) — come i portafogli schermati eseguono la scansione della chain
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)

## Risorse

- [Il libro di Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet su GitHub](https://github.com/zcash/zallet)
- [Versioni](https://github.com/zcash/zallet/releases) · [Registro delle modifiche di v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semantica modificata di JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub guida per Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
