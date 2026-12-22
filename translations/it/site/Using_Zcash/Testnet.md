# Zcash Testnet

## In breve

- **Testnet** è una blockchain Zcash separata, con le stesse regole di Mainnet, usata per provare software e aggiornamenti di rete senza rischiare denaro.
- Le sue monete sono **TAZ**. Non hanno valore e non possono essere scambiate con ZEC.
- Gli aggiornamenti vengono testati su Testnet prima di essere attivati su Mainnet.
- Ti serve un portafoglio o un nodo Testnet e un faucet per ottenere TAZ. [Zkool](/using-zcash/wallets) e Zingo! indicano il supporto a Testnet nella pagina Wallets.
- Non inviare ZEC reali a un indirizzo Testnet. Le due reti sono separate.

## Cos'è la Testnet di Zcash?

La **Testnet di Zcash** è una blockchain parallela alla rete principale reale di Zcash (Mainnet), che replica esattamente il protocollo, le regole e la logica delle transazioni, con due differenze fondamentali:

1. **Le monete non hanno valore monetario reale**: si chiamano **TAZ**, non ZEC, e vengono usate solo per i test.  
2. **Gli aggiornamenti di rete, gli strumenti e il software vengono testati prima qui** di essere distribuiti sulla blockchain reale di Zcash.  

In altre parole, Testnet è come una **sandbox o un ambiente sperimentale** in cui sviluppatori, auditor e builder possono provare idee senza rischiare denaro reale.


## Perché esiste Testnet?

Testnet è fondamentale per lo sviluppo della blockchain perché **le blockchain reali come Zcash sono immutabili**: una volta confermate sulla rete principale, le transazioni non possono essere annullate. Testnet offre una **replica sicura** per sperimentare, testare e correggere le funzionalità prima di distribuirle su Mainnet.

### A cosa serve Testnet

#### 1. Sviluppo e integrazione del software

Gli sviluppatori che creano portafogli, exchange, software di mining o strumenti per la privacy possono testarli in sicurezza su Testnet. È possibile:

- Inviare e ricevere transazioni  
- Fare mining di nuovi blocchi con monete TAZ senza valore  
- Creare interfacce utente e API  
- Testare le funzionalità per la privacy delle transazioni (trasparenti o schermate)  

**Esempio:**  
Strumenti come [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) usano Testnet per generare transazioni e testare le funzionalità degli asset schermati di Zcash.  

**Scenario reale:**  
Uno sviluppatore di portafogli può collegare il software a un endpoint RPC di Testnet e simulare l'intero ciclo di vita, dalla creazione degli indirizzi all'invio di transazioni schermate e alla verifica dei saldi, prima di passare a Mainnet.

#### 2. Test degli aggiornamenti di rete

Zcash aggiorna periodicamente il protocollo di base (per esempio NU6.3, Ironwood e NU7). Testnet attiva i nuovi aggiornamenti **prima di Mainnet**, così sviluppatori e community possono individuare e correggere i bug.

**Esempio:**  
Una nuova regola di consenso o un nuovo tipo di transazione viene prima introdotto su Testnet. Dopo i test, viene attivato su Mainnet a un'altezza di blocco prestabilita.

#### 3. Test delle implementazioni dei nodi

Il nodo mantenuto di Zcash è **Zebra** (il nodo basato su Rust mantenuto da Zcash Foundation), mentre il portafoglio mantenuto è [Zallet](https://github.com/zcash/zallet). `zcashd`, l'implementazione originale del nodo, ha raggiunto la fine automatica del supporto il 18 luglio 2026 e non è più mantenuto: consulta la guida alla migrazione da [zcashd a Zebra e Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet permette di testare i nodi in condizioni reali senza rischi finanziari.

Gli sviluppatori di nodi possono:

- Convalidare la propagazione dei blocchi  
- Testare le interfacce RPC  
- Osservare il comportamento del nodo sotto carico  
- Testare le interazioni con il software di mining  

#### 4. Apprendimento e formazione

I principianti possono imparare le funzionalità di Zcash, come il mining, la creazione di transazioni schermate e l'uso degli indirizzi unificati.  
I tutorial e la documentazione della community permettono di accedere a **faucet, explorer e guide di Testnet**.


## Casi d'uso reali di Testnet

### 1. Test per sviluppatori (portafoglio / app)

- Connettiti alla Testnet di Zcash  
- Richiedi TAZ da un faucet  
- Invia transazioni schermate  
- Verifica la privacy e la stabilità dell'interfaccia  

Anche se commetti errori, non perdi ZEC reali.

### 2. Test di integrazione con gli exchange

- Avvia un nodo Testnet  
- Usa gli endpoint JSON-RPC di Zebrad per elaborare le transazioni  
- Testa la logica automatizzata per depositi e prelievi  

Questo permette di creare codice pronto per la produzione in sicurezza e previene perdite finanziarie.

### 3. Prove di configurazione del mining

- Usa i template di mining  
- Testa la convalida dei blocchi  
- Osserva le ricompense del mining (solo TAZ)  
- Ottimizza le prestazioni del mining  

Così eviti tempi di inattività o perdite di guadagni quando passi a Mainnet.

### 4. Ricerca accademica e sul protocollo

I ricercatori possono testare innovazioni come la **verifica senza stato**, l'**ottimizzazione delle prove a conoscenza zero** o altri esperimenti sul protocollo usando Testnet.  
Gli utenti esperti possono anche avviare **Testnet personalizzate o ambienti regtest** per esperimenti specifici.


## Differenze principali tra Mainnet e Testnet

| Funzionalità          | Mainnet             | Testnet                    |
|-----------------------|---------------------|----------------------------|
| Valore delle monete   | ZEC reali         | TAZ (senza valore monetario) |
| Rischio               | Rischio finanziario | Sicura per i test          |
| Aggiornamenti del protocollo | Produzione    | Attivazione anticipata     |
| Ricompense del mining | Emissione reale     | Solo ricompense di test    |
| Utilità della rete    | Transazioni reali   | Test e sviluppo            |

## Idee sbagliate comuni

- **Le monete Testnet valgono qualcosa** -> Falso: TAZ non hanno valore.  
- **Perdere monete Testnet è un problema** -> Falso: non perdi nulla di valore reale.  
- **Testnet e Mainnet sono identiche** -> Falso. Testnet può essere reimpostata e non è protetta economicamente come Mainnet.

---

## Cos'è TAZ?

**TAZ** è la versione Testnet delle monete di Zcash:  

- Non è denaro reale e non può essere scambiato con ZEC o valute fiat  
- Si usa per test, sviluppo e apprendimento  
- Segue tutte le regole di Zcash: può essere inviata, minata e usata negli indirizzi schermati  

**Esempio:**  
Uno sviluppatore può inviare 100 TAZ da un indirizzo Testnet a un altro per testare una funzionalità di un portafoglio senza rischiare ZEC reali.  

Pensa a TAZ come a **"denaro finto" per la Testnet di Zcash**.


## Cosa sono i faucet?

Un **faucet** è un servizio che distribuisce gratuitamente monete TAZ per i test:

- Di solito sono siti web o API  
- Gli utenti forniscono un indirizzo Testnet e il faucet invia una piccola quantità di TAZ  
- Evita di dover fare mining manualmente di TAZ  

**Esempio:**  
1. Visita un faucet Testnet (per esempio [fauzec.com](https://fauzec.com/))  
2. Inserisci il tuo indirizzo Testnet  
3. Richiedi TAZ  
4. Ricevi TAZ quando la transazione viene confermata, poi inizia a fare i test  

I faucet compaiono e scompaiono. La pagina [Faucets](/using-zcash/faucets) elenca quelli di cui la wiki è a conoscenza.

**Perché è importante:**  
- Puoi fare test in sicurezza senza rischiare ZEC  
- Accessibili a principianti e sviluppatori  
- Prototipazione rapida per portafogli, exchange e app



## Portafogli Zkool e Zingo!

### Zkool

- Portafoglio multi-account per utenti esperti di Zcash  
- Supporta frasi mnemoniche, chiavi di visualizzazione, indirizzi trasparenti e schermati  
- Può connettersi a Mainnet, Testnet o Regtest tramite full node o server lightwallet

### Zingo!

- Portafoglio mobile incentrato sulla privacy e sulla semplicità  
- Supporta indirizzi schermati e unificati  
- Indica il supporto a Testnet nella pagina [Wallets](/using-zcash/wallets)

## Attivare Testnet nei portafogli

### Portafoglio Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Suggerimenti:**  
- Il portafoglio potrebbe riavviarsi quando cambi rete  
- Gli account Mainnet ZEC non vengono modificati  
- Se richiesto, usa un server lightwallet di Testnet

### Portafoglio Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Una volta attivati, i portafogli possono inviare e ricevere TAZ, testare transazioni schermate e sperimentare in sicurezza.


## Dopo aver attivato Testnet

- Le transazioni funzionano come su Mainnet, ma con **TAZ senza valore**  
- Puoi testare transazioni schermate, più indirizzi e funzionalità per la privacy  
- Gli sviluppatori possono correggere i bug e testare le funzionalità senza rischiare ZEC reali


## Riepilogo rapido

- **La Testnet di Zcash** è un ambiente sandbox sicuro per creare, testare e sperimentare  
- Casi d'uso: test per sviluppatori, test dei nodi, integrazione con gli exchange, ricerca e formazione  
- Si usano monete **TAZ** al posto di ZEC e non hanno valore reale  
- Testnet è fondamentale prima di distribuire le funzionalità su Mainnet

## Pagine correlate

- [Faucets](/using-zcash/faucets): dove trovare TAZ
- [Wallets](/using-zcash/wallets): portafogli con supporto a Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): il nodo da avviare per Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): cosa viene testato prima di Mainnet
