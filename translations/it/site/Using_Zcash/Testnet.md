# Zcash Testnet

## In breve

- **Testnet** è una blockchain Zcash separata, con le stesse regole di Mainnet, usata per provare software e aggiornamenti di rete senza rischiare denaro.
- Le sue monete sono **TAZ**. Non hanno valore e non possono essere scambiate con ZEC.
- Gli aggiornamenti vengono testati su Testnet prima di attivarsi su Mainnet.
- Ti serve un portafoglio o un nodo Testnet e un faucet per ottenere TAZ. [Zkool](/using-zcash/wallets) e Zingo! indicano il supporto per Testnet nella pagina dei portafogli.
- Non inviare ZEC reali a un indirizzo Testnet. Le due reti sono separate.

## Che cos'è la Testnet di Zcash?

**La Testnet di Zcash** è una blockchain parallela alla rete principale reale di Zcash (Mainnet), che replica esattamente il protocollo, le regole e la logica delle transazioni, ma con due differenze fondamentali:

1. **Le monete non hanno valore monetario reale**: si chiamano **TAZ**, non ZEC, e servono solo per i test.  
2. **Gli aggiornamenti di rete, gli strumenti e il software vengono testati qui per primi**, prima di essere distribuiti sulla blockchain reale di Zcash.  

In altre parole, Testnet è come una **sandbox o un ambiente sperimentale** dove sviluppatori, revisori e costruttori possono provare idee senza rischiare denaro reale.


## Perché esiste Testnet?

Testnet è fondamentale per lo sviluppo della blockchain, perché **le blockchain reali come Zcash sono immutabili**: una volta confermate sulla rete principale, le transazioni non possono essere annullate. Testnet offre una **replica sicura** per sperimentare, testare e correggere le funzionalità prima di distribuirle su Mainnet.

### Usi di Testnet

#### 1. Sviluppo e integrazione del software

Gli sviluppatori che creano portafogli, exchange, software di mining o strumenti per la privacy possono testarli in sicurezza su Testnet. Le funzionalità includono:

- Inviare e ricevere transazioni  
- Fare mining di nuovi blocchi con monete TAZ senza valore  
- Creare interfacce utente e API  
- Testare le funzionalità di privacy delle transazioni (trasparenti o schermate)  

**Esempio:**  
Strumenti come [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) usano Testnet per generare transazioni e testare le funzionalità degli asset schermati di Zcash.  

**Scenario reale:**  
Uno sviluppatore di portafogli può collegare il software a un endpoint RPC di Testnet e simulare l'intero ciclo di vita: creare indirizzi, inviare transazioni schermate e convalidare i saldi, prima di passare a Mainnet.

#### 2. Test degli aggiornamenti di rete

Zcash aggiorna periodicamente il protocollo di base (per esempio NU6.3, Ironwood e NU7). Testnet attiva i nuovi aggiornamenti **prima di Mainnet**, così sviluppatori e comunità possono individuare e correggere i bug.

**Esempio:**  
Una nuova regola di consenso o un nuovo tipo di transazione viene prima introdotto su Testnet. Dopo test riusciti, si attiva su Mainnet a un'altezza di blocco prestabilita.

#### 3. Test delle implementazioni dei nodi

Il nodo mantenuto di Zcash è **Zebra** (il nodo basato su Rust mantenuto da Zcash Foundation), mentre il portafoglio mantenuto è [Zallet](https://github.com/zcash/zallet). `zcashd`, l'implementazione originale del nodo, ha raggiunto l'interruzione automatica al termine del supporto il 18 luglio 2026 e non è più mantenuto: consulta la guida alla migrazione da [zcashd a Zebra e Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet permette di testare i nodi in condizioni reali senza rischi finanziari.

Gli sviluppatori di nodi possono:

- Convalidare la propagazione dei blocchi  
- Testare le interfacce RPC  
- Osservare il comportamento dei nodi sotto carico  
- Testare le interazioni con il software di mining  

#### 4. Apprendimento e formazione

Chi è agli inizi può imparare le funzionalità di Zcash, come fare mining, creare transazioni schermate e usare gli indirizzi unificati.  
I tutorial e la documentazione della comunità danno accesso a **faucet, Block Explorers e guide per Testnet**.


## Casi d'uso reali di Testnet

### 1. Test per sviluppatori (portafoglio / app)

- Collegati alla Testnet di Zcash  
- Richiedi TAZ a un faucet  
- Invia transazioni schermate  
- Verifica la privacy e la stabilità dell'interfaccia  

Non perdi ZEC reali, anche se commetti errori.

### 2. Test dell'integrazione con gli exchange

- Avvia un nodo Testnet  
- Usa gli endpoint JSON-RPC di Zebrad per elaborare le transazioni  
- Testa la logica automatizzata per depositi e prelievi  

Così il codice destinato alla produzione è sicuro e si evitano perdite finanziarie.

### 3. Prove di configurazione del mining

- Usa i template di mining  
- Testa la convalida dei blocchi  
- Osserva le ricompense del mining (solo TAZ)  
- Ottimizza le prestazioni del mining  

Così eviti interruzioni o mancati guadagni quando passi a Mainnet.

### 4. Ricerca accademica e sul protocollo

I ricercatori possono testare innovazioni come la **verifica senza stato**, l'**ottimizzazione delle prove a conoscenza zero** o altri esperimenti sul protocollo usando Testnet.  
Gli utenti esperti possono anche avviare **Testnet personalizzate o ambienti regtest** per esperimenti specifici.


## Differenze principali tra Mainnet e Testnet

| Caratteristica        | Mainnet           | Testnet                   |
|-----------------------|-----------------|--------------------------|
| Valore delle monete   | ZEC reali      | TAZ (nessun valore monetario) |
| Rischio               | Rischio finanziario | Sicura per i test       |
| Aggiornamenti del protocollo | Produzione | Attivazione anticipata |
| Ricompense del mining | Emissione reale | Solo ricompense di test |
| Utilità della rete    | Transazioni attive | Test e sviluppo |

## Idee sbagliate comuni

- **Le monete Testnet valgono qualcosa** -> Falso, TAZ non hanno valore.  
- **Perdere monete Testnet è un problema** -> Falso, non si perde alcun valore reale.  
- **Testnet e Mainnet sono identiche** -> Falso. Testnet può essere azzerata e non è protetta economicamente come Mainnet.

---

## Che cos'è TAZ?

**TAZ** è la versione Testnet delle monete di Zcash:  

- Non sono denaro reale e non possono essere scambiate con ZEC o valuta fiat  
- Si usano per test, sviluppo e apprendimento  
- Seguono tutte le regole di Zcash: si possono inviare, usare per fare mining e usare negli indirizzi schermati  

**Esempio:**  
Uno sviluppatore può inviare 100 TAZ da un indirizzo Testnet a un altro per testare una funzionalità del portafoglio senza rischiare ZEC reali.  

Pensa a TAZ come a **"moneta per giocare" sulla Testnet di Zcash**.


## Cosa sono i faucet?

Un **faucet** è un servizio che distribuisce monete TAZ gratuite per i test:

- Di solito sono siti web o API  
- Gli utenti forniscono un indirizzo Testnet; il faucet invia una piccola quantità di TAZ  
- Evita di dover fare mining di TAZ manualmente  

**Esempio:**  
1. Visita un faucet Testnet (per esempio [fauzec.com](https://fauzec.com/))  
2. Inserisci il tuo indirizzo Testnet  
3. Richiedi TAZ  
4. Ricevi TAZ una volta confermata la transazione, poi inizia a fare test  

I faucet compaiono e scompaiono. La pagina [Faucets](/using-zcash/faucets) elenca quelli di cui la wiki è a conoscenza.

**Perché è importante:**  
- Fare test in sicurezza senza rischiare ZEC  
- Accessibilità per principianti e sviluppatori  
- Prototipazione rapida per portafogli, exchange e app



## Portafogli Zkool e Zingo!

### Zkool

- Portafoglio multi-account per utenti Zcash esperti  
- Supporta frasi mnemoniche, chiavi di visualizzazione, indirizzi trasparenti e schermati  
- Può collegarsi a Mainnet, Testnet o Regtest tramite full node o server lightwallet

### Zingo!

- Portafoglio mobile incentrato sulla privacy e sulla semplicità  
- Supporta indirizzi schermati e unificati  
- Indica il supporto per Testnet nella pagina dei [Wallets](/using-zcash/wallets)

## Abilitare Testnet nei portafogli

### Portafoglio Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Testnet di Zkool"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Suggerimenti:**  
- Il portafoglio potrebbe riavviarsi quando cambi rete  
- Gli account ZEC di Mainnet non sono interessati  
- Se richiesto, usa un server lightwallet di Testnet

### Portafoglio Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Testnet di Zingo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Dopo averla abilitata, puoi usare i portafogli per inviare e ricevere TAZ, testare transazioni schermate e fare esperimenti in sicurezza.


## Dopo aver abilitato Testnet

- Le transazioni funzionano come su Mainnet, ma con **TAZ senza valore**  
- Puoi testare le transazioni schermate, gli indirizzi multipli e le funzionalità di privacy  
- Gli sviluppatori possono correggere bug e testare funzionalità senza rischiare ZEC reali


## Riepilogo rapido

- **La Testnet di Zcash** è una sandbox sicura per creare, testare e sperimentare  
- Casi d'uso: test per sviluppatori, test dei nodi, integrazione con gli exchange, ricerca e formazione  
- Si usano **monete TAZ** al posto di ZEC, e non hanno valore reale  
- Testnet è essenziale prima di distribuire funzionalità su Mainnet

## Pagine correlate

- [Faucets](/using-zcash/faucets): dove ottenere TAZ
- [Wallets](/using-zcash/wallets): portafogli con supporto per Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): il nodo da avviare per Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): cosa viene testato prima di Mainnet
