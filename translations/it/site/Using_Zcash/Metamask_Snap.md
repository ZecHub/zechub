<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# MetaMask Zcash Snap Guida all'integrazione

> Conserva e invia ZEC schermato dal browser extension MetaMask, usando il Zcash Snap di ChainSafe e il web portafoglio WebZjs.

## In breve

* ChainSafe Zcash Snap aggiunge ZEC schermato a MetaMask su desktop (Chrome, Edge, Firefox). Non serve un software Zcash separato.
* Le tue chiavi Zcash derivano dalla tua frase di recupero MetaMask. Ora quella frase protegge sia i tuoi ETH sia i tuoi ZEC.
* Gestisci ZEC tramite il portafoglio WebZjs su webzjs.red.dev, non nell'elenco delle risorse di MetaMask.
* Il tuo account riceve un indirizzo unificato, così chi ti invia fondi paga nella pool più privata supportata.
* Ricaricalo scambiando (per esempio ETH con ZEC) oppure prelevando ZEC da un exchange verso il tuo indirizzo schermato.
* Recupero: reinstalla MetaMask e Snap, poi importa la frase di recupero esistente.

## Spiegazione di base

Un MetaMask Snap è un piccolo componente aggiuntivo isolato che insegna a MetaMask a usare una nuova blockchain. Il Zcash Snap, creato da ChainSafe e sottoposto ad audit da Hacken, consente a MetaMask di derivare chiavi Zcash dalla tua frase di recupero esistente e firmare transazioni Zcash.

MetaMask non mostra direttamente un saldo ZEC. Il portafoglio web WebZjs si connette invece a Snap, si sincronizza con la rete Zcash tramite un server lightwalletd e mostra i tuoi indirizzi e il saldo. Le prove schermate vengono calcolate nel browser con WebAssembly; per questo l'invio può richiedere qualche istante.

I passaggi qui sotto spiegano come installare Snap, connettere WebZjs, ricaricare il portafoglio, inviare e ricevere fondi e verificare le parti del tuo indirizzo unificato.

## Guida completa

Per una guida completa con spiegazioni visive, guarda questa [**guida YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Come usare ZEC su MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask ora supporta **Zcash schermato (ZEC)** tramite il **Zcash Snap sviluppato da ChainSafe**, consentendoti di inviare, ricevere e gestire ZEC private direttamente nel portafoglio del browser. Sottoposto ad audit da **Hacken** e presente nella **directory ufficiale MetaMask Snaps**, non richiede **software Zcash separato**: servono solo MetaMask e Snap.

---

## **Prerequisiti**


> [**Estensione MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (solo desktop): Chrome, Edge o Firefox.
> Account MetaMask: frase mnemonica conservata in modo sicuro; Snap ne deriva le chiavi Zcash.  
> Connessione Internet stabile: per sincronizzarti con la rete Zcash.  
> Fondi: ETH da scambiare con ZEC oppure ZEC da un exchange.

> **Consiglio:** Proteggi la frase di recupero MetaMask: controlla sia ETH sia ZEC.

---

## **1. Installa Zcash Snap**

1. Vai alla [**directory MetaMask Snaps**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Cerca [**"Zcash WebZjs Portafoglio"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) oppure [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Fai clic su **Installa/Aggiungi a MetaMask**.
4. Approva autorizzazioni come:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Non serve aggiungere una rete**

Non devi aggiungere una rete Zcash in MetaMask. Il modulo **Aggiungi rete** di MetaMask accetta solo endpoint RPC in stile Ethereum (EVM) e verifica per ciascuno un chain ID. Zcash non ha né l'uno né l'altro, quindi un server Zcash viene rifiutato con il messaggio "Could not fetch chain ID. Is your RPC URL correct?". Snap e il portafoglio WebZjs si connettono autonomamente a Zcash.

Il portafoglio WebZjs raggiunge Zcash tramite `https://zjs.zec.rocks/mainnet`, un server lightwalletd compatibile con WebZjs (gRPC-web), gestito da [zec.rocks](https://zec.rocks) (@emersonian). Per testnet, usa `https://zjs.zec.rocks/testnet`. Se esegui autonomamente il portafoglio web WebZjs, imposta questo valore come `LIGHTWALLETD_PROXY`.

---

## **3. Connettiti al portafoglio WebZjs**

1. Visita [webzjs.red.dev](https://webzjs.red.dev), il sito del portafoglio indicato per questo Snap nella directory MetaMask Snaps. Il vecchio sito webzjs.chainsafe.dev richiede un Snap diverso, che MetaMask rifiuta di installare ("The snap is not on the allowlist").  
2. Fai clic su **Connetti MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Approva la connessione.  
4. Visualizza il riepilogo del tuo account Zcash, che include:
   - Indirizzi unificati e indirizzo trasparente

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Attendi il completamento della sincronizzazione.




---

## **4. Ricarica il portafoglio**

> **Scambia ETH con ZEC**: usa servizi come **LeoDex** e invia i fondi al tuo indirizzo schermato.  
> **Prelievo da un exchange**: preleva ZEC acquistato verso il tuo indirizzo schermato WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Usa indirizzi schermati (z) per la **privacy completa**.

---

## **5. Invia / ricevi ZEC**

1. In **WebZjs**, vai su **Trasferisci saldo**.  
2. Inserisci:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Conferma la transazione in MetaMask (firma la transazione).  
5. I fondi ricevuti appariranno in WebZjs dopo la conferma.

---

## **6. Verifica / risolvi i problemi**

> Controlla **WebZjs** per vedere i saldi aggiornati **(MetaMask non ha elencato direttamente ZEC)** .  
> Se si verificano problemi:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Consiglio di sicurezza:** Installa solo il **portafoglio WebZjs Snap sottoposto ad audit Zcash** dalla directory MetaMask Snaps; controlla le autorizzazioni prima di approvarle.

---

## **7. Verifica le componenti dell'indirizzo**

1. Vai alla sezione **Ricevi**: il tuo indirizzo unificato verrà mostrato per impostazione predefinita.  
2. Copia l'indirizzo unificato e visita il [Zcash Block Explorer](https://mainnet.zcashexplorer.app/).  
3. Incolla l'indirizzo unificato nella barra di ricerca.  
4. Ora vedrai tutte le componenti dell'indirizzo unificato, tra cui:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Note aggiuntive**

> Usa la [**versione più recente di MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en): la versione pubblica supporta Snaps.  
> Le prove schermate possono richiedere tempo; WebAssembly esegue i calcoli nel browser.  
> Il recupero è semplice: reinstalla MetaMask e Snap, poi importa la frase mnemonica esistente.  
> Snap usa per impostazione predefinita **ZEC schermato**; gli indirizzi trasparenti **non sono l'obiettivo principale**.  
> Usa [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) per confermare le transazioni.
