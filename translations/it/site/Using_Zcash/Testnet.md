# Zcash Testnet

## In breve

- **Testnet** è una Zcash blockchain separata, con le stesse regole di Mainnet, usata per provare software e aggiornamenti della rete senza rischiare denaro.
- Le sue monete sono **TAZ**. Non hanno valore e non possono essere scambiate con ZEC.
- Gli aggiornamenti vengono testati su Testnet prima di essere attivati su Mainnet.
- Per ottenere TAZ, servono un wallet o un nodo Testnet e un faucet. [Zkool](/using-zcash/wallets) e Zingo! indicano il supporto a Testnet nella pagina Wallet.
- Non inviare ZEC reali a un indirizzo Testnet. Le due reti sono separate.

## Che cos'è la Testnet di Zcash?

La **Testnet di Zcash** è una blockchain parallela alla rete principale reale di Zcash (Mainnet), che replica esattamente il protocollo, le regole e la logica delle transazioni, ma presenta due differenze fondamentali:

1. **Le monete non hanno valore monetario reale**: si chiamano **TAZ**, non ZEC, e vengono usate solo per i test.  
2. **Gli aggiornamenti della rete, gli strumenti e il software vengono testati qui per primi**, prima del loro rilascio sulla blockchain reale di Zcash.  

In altre parole, Testnet è come una **sandbox o un ambiente sperimentale** in cui sviluppatori, revisori e creatori possono provare idee senza rischiare denaro reale.


## Perché esiste Testnet?

Testnet è fondamentale per lo sviluppo della blockchain perché **le blockchain reali come Zcash sono immutabili**: una volta confermate sulla rete principale, le transazioni non possono essere annullate. Testnet fornisce una **replica sicura** per sperimentare, testare e correggere le funzionalità prima di distribuirle su Mainnet.

### Usi di Testnet

#### 1. Sviluppo e integrazione software

Gli sviluppatori che creano wallet, exchange, software di mining o strumenti per la privacy possono testarli in sicurezza su Testnet. Le possibilità includono:

- Inviare e ricevere transazioni  
- Minare nuovi blocchi con monete TAZ di valore zero  
- Creare interfacce utente e API  
- Testare le funzionalità di privacy delle transazioni (trasparenti o schermate)  

**Esempio:**  
Strumenti come [0](https://github.com/QED-it/zcash_tx_tool) usano Testnet per generare transazioni e testare le funzionalità degli asset schermati Zcash.  

**Scenario reale:**  
Uno sviluppatore di wallet può collegare il software a un endpoint RPC di Testnet e simulare l'intero ciclo di vita: creare indirizzi, inviare transazioni schermate e convalidare i saldi, prima di passare alla produzione su Mainnet.

#### 2. Test degli aggiornamenti della rete

Zcash aggiorna periodicamente il protocollo di base (ad esempio, NU6.3, Ironwood e NU7). Testnet attiva i nuovi aggiornamenti **prima di Mainnet**, consentendo agli sviluppatori e alla community di individuare e correggere i bug.

**Esempio:**  
Una nuova regola di consenso o un nuovo tipo di transazione viene introdotto prima su Testnet. Dopo aver superato i test, viene attivato su Mainnet a un'altezza del blocco predeterminata.

#### 3. Test delle implementazioni dei nodi

Il nodo mantenuto di Zcash è **Zebra** (il nodo basato su Rust mantenuto da Zcash Foundation) e il wallet mantenuto è [Zallet](https://github.com/zcash/zallet). `zcashd`, l'implementazione originale del nodo, ha raggiunto il blocco automatico previsto alla fine del supporto il 18 luglio 2026 e non è più mantenuto: consulta [Guida alla migrazione da zcashd a Zebra e Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet consente di testare i nodi in condizioni reali senza rischi finanziari.

Gli sviluppatori di nodi possono:

- Convalidare la propagazione dei blocchi  
- Testare le interfacce RPC  
- Osservare il comportamento dei nodi sotto carico  
- Testare le interazioni con il software di mining  

#### 4. Apprendimento e formazione

I principianti possono imparare le funzionalità di Zcash, come il mining, la creazione di transazioni schermate e l'uso degli Indirizzi unificati.  
I tutorial e la documentazione della community forniscono accesso a **faucet, explorer e guide di Testnet**.
## Casi d’uso reali di Testnet

### 1. Test per sviluppatori (wallet / app)

- Connettersi a Testnet Zcash  
- Richiedere TAZ da un rubinetto  
- Inviare transazioni schermate  
- Verificare la privacy e la stabilità dell’interfaccia  

Non si perde ZEC reale nemmeno in caso di errori.

### 2. Test di integrazione con gli exchange

- Eseguire un nodo Testnet  
- Usare gli endpoint JSON-RPC di Zebrad per elaborare le transazioni  
- Testare la logica automatizzata di deposito e prelievo  

Garantisce la sicurezza del codice di produzione e previene perdite finanziarie.

### 3. Prove di configurazione del mining

- Usare template di mining  
- Testare la convalida dei blocchi  
- Osservare le ricompense del mining (solo TAZ)  
- Ottimizzare le prestazioni del mining  

Previene interruzioni o mancati guadagni nel passaggio a Mainnet.

### 4. Ricerca accademica / sul Protocollo

I ricercatori possono testare innovazioni come la **verifica stateless**, l’**ottimizzazione delle prove a conoscenza zero** o altri esperimenti sul protocollo usando Testnet.  
Gli utenti esperti possono anche eseguire **Testnet personalizzate o ambienti regtest** per esperimenti specifici.


## Differenze principali tra Mainnet e Testnet

| Funzionalità          | Mainnet           | Testnet                       |
|-----------------------|-----------------|-------------------------------|
| Valore delle monete   | ZEC reali         | TAZ (nessun valore monetario)  |
| Rischio               | Rischio finanziario | Sicura per i test           |
| Aggiornamenti del Protocollo | Produzione       | Attivazione anticipata         |
| Ricompense del mining | Emissione reale    | Solo ricompense di test         |
| Utilità della rete    | Transazioni attive | Test e sviluppo                |

## Idee sbagliate comuni

- **Le monete Testnet hanno un valore** -> Falso, TAZ hanno valore zero.  
- **Perdere monete Testnet è importante** -> Falso, non si perde alcun valore reale.  
- **Testnet e Mainnet sono identiche** -> Falso. Testnet può essere reimpostata e non è protetta economicamente come Mainnet.

---

## Che cos’è TAZ?

**TAZ** è la versione Testnet delle monete Zcash:  

- Non è denaro reale; non può essere scambiato con ZEC o valuta fiat  
- Viene usato per test, sviluppo e apprendimento  
- Segue tutte le regole di Zcash: può essere inviato, minato e usato in indirizzi schermati  

**Esempio:**  
Uno sviluppatore può inviare 100 TAZ da un indirizzo Testnet a un altro per testare una funzionalità del wallet senza rischiare ZEC reali.  

Considera TAZ come **«denaro finto» per Testnet di Zcash**.
## Cosa sono i faucet?

Un **faucet** è un servizio che distribuisce gratuitamente monete TAZ per i test:

- Di solito sono siti web o API  
- Gli utenti forniscono un indirizzo Testnet; il faucet invia una piccola quantità di TAZ  
- Evita di dover minare TAZ manualmente  

**Esempio:**  
1. Visita un faucet Testnet (ad es., [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Inserisci il tuo indirizzo Testnet  
3. Richiedi TAZ  
4. Ricevi TAZ una volta confermata la transazione, poi inizia i test  

I faucet appaiono e scompaiono. La pagina [Rubinetti](/using-zcash/faucets) elenca quelli di cui la wiki è a conoscenza.

**Perché è importante:**  
- Test sicuri senza rischiare ZEC  
- Accessibilità per principianti e sviluppatori  
- Prototipazione rapida per wallet, exchange e app  



## Wallet Zkool e Zingo!

### Zkool

- Wallet multi-account per utenti Zcash esperti  
- Supporta frasi seed, chiavi di visualizzazione, indirizzi trasparenti e schermati  
- Può connettersi a Mainnet, Testnet o Regtest tramite full node o server lightwallet

### Zingo!

- Wallet mobile incentrato sulla privacy e sulla semplicità  
- Supporta indirizzi schermati e unificati  
- Indica il supporto per Testnet nella pagina [Portafogli](/using-zcash/wallets)

## Abilitare Testnet nei wallet

### Wallet Zkool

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
- Il wallet potrebbe riavviarsi quando si cambia rete  
- Gli account Mainnet ZEC non sono interessati  
- Se richiesto, usa un server lightwallet Testnet

### Wallet Zingo!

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


Una volta abilitati, i wallet possono inviare e ricevere TAZ, testare transazioni schermate e fare esperimenti in sicurezza.


## Dopo aver abilitato Testnet

- Le transazioni funzionano come su Mainnet, ma con TAZ di **valore zero**  
- È possibile testare transazioni schermate, indirizzi multipli e funzionalità per la privacy  
- Gli sviluppatori possono eseguire il debug e testare le funzionalità senza rischiare ZEC reali  


## Riepilogo rapido

- **Testnet Zcash** è un ambiente sandbox sicuro per sviluppare, testare e sperimentare  
- Casi d'uso: test per sviluppatori, test dei nodi, integrazione con gli exchange, ricerca e formazione  
- Si usano **monete TAZ** al posto di ZEC, e non hanno valore reale  
- Testnet è essenziale prima di distribuire funzionalità su Mainnet

## Pagine correlate

- [Rubinetti](/using-zcash/faucets): dove ottenere TAZ
- [Portafogli](/using-zcash/wallets): wallet con supporto per Testnet
- [Nodo completo Zebra](/zcash-tech/zebra-full-node): il nodo da eseguire per Testnet
- [Aggiornamenti della rete Zcash](/start-here/network-upgrades): cosa viene testato prima di Mainnet