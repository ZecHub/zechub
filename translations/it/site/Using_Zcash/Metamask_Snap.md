# MetaMask Zcash Snap Guida all’integrazione

Usa ZEC privati e schermati da MetaMask. Zcash Snap, realizzato da ChainSafe, sottoposto a verifica da Hacken e presente nella Directory ufficiale dei MetaMask Snap, aggiunge account Zcash al tuo wallet esistente. Non ti serve alcun software Zcash separato.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## Prima di iniziare

- **MetaMask su desktop.** L’estensione per Chrome, Edge o Firefox, con [ultima versione](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en), in modo da supportare le Snap.
- **Una frase di recupero di cui hai fatto una copia di backup.** Snap ricava le tue chiavi Zcash dal tuo account MetaMask.
- **Una connessione stabile.** Il wallet deve sincronizzarsi con la rete Zcash.
- **Fondi.** ETH da scambiare con ZEC oppure ZEC prelevati da un exchange.

> **Proteggi la tua frase di recupero.** Ti permette di controllare sia i tuoi ETH sia i tuoi ZEC.

## 1. Installa Zcash Snap

1. Apri [Directory di MetaMask Snaps](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Cerca **Zcash Shielded Wallet** (presente anche come **WebZjs Zcash Snap**), pubblicato da ChainSafe.
3. Fai clic su **Aggiungi a MetaMask**.
4. Esamina e approva le autorizzazioni: **Gestire gli account Zcash** e **Memorizzare dati sul tuo dispositivo**.

![Installazione dello Snap di Zcash dalla directory MetaMask Snaps](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Aggiungi la rete (facoltativo)

Aggiungere una rete è facoltativo. Fornisce a MetaMask i dettagli della rete e i link agli explorer. In MetaMask, scegli **Aggiungi rete** e inserisci i valori riportati di seguito.

**BNB Smart Chain**

| Campo | Valore |
| --- | --- |
| Nome | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID chain | 56 |
| Simbolo | BNB |
| Block explorer | `https://bscscan.com` |

![Aggiungere una rete personalizzata in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Campo | Valore |
| --- | --- |
| Nome | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Simbolo | ZEC |

`https://zjs.zec.rocks` è un server lightwalletd compatibile con WebZjs (gRPC-web), gestito da zec.rocks (@emersonian). Per la testnet, usa `https://zjs.zec.rocks/testnet`. Se ospiti autonomamente il wallet web WebZjs, imposta questo valore come `LIGHTWALLETD_PROXY`.

## 3. Connettiti al wallet WebZjs

1. Vai su [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Fai clic su **Connetti MetaMask Snap**.

![Schermata di connessione del portafoglio WebZjs](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Approva la connessione in MetaMask.
4. Esamina il riepilogo del tuo account, che mostra il tuo indirizzo unificato e il tuo indirizzo trasparente.
5. Attendi il completamento della sincronizzazione prima di usare il wallet.

![Riepilogo dell'account con indirizzi unificati e trasparenti](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Aggiungi fondi al wallet

- **Scambia ETH con ZEC.** Usa un servizio come LeoDex e invia i ZEC al tuo indirizzo schermato.
- **Preleva da un exchange.** Invia i ZEC che hai acquistato al tuo indirizzo schermato WebZjs.

![Scambiare ETH con ZEC tramite LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Rimani schermato.** Usa il tuo indirizzo schermato per ottenere la massima privacy.

## 5. Invia e ricevi ZEC

1. In WebZjs, apri **Trasferisci saldo**.
2. Inserisci l’**indirizzo schermato del destinatario** e l’**importo**.

![Schermata Trasferisci saldo in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Conferma la transazione firmandola in MetaMask.

I fondi ricevuti appariranno in WebZjs una volta confermata la transazione.

## 6. Verifica e risolvi i problemi

MetaMask non elenca direttamente ZEC, quindi controlla **WebZjs** per vedere il saldo aggiornato. Se qualcosa non va:

- Verifica di aver installato il ChainSafe Snap ufficiale.
- Controlla che le impostazioni di rete siano corrette.
- Controlla che il formato dell’indirizzo sia corretto.
- Se necessario, riconnettiti con **Connetti Snap**.

> **Suggerimento per la sicurezza.** Installa solo il ChainSafe Snap sottoposto a verifica e controlla le sue autorizzazioni prima di approvarle.

## 7. Controlla le componenti del tuo indirizzo

1. Apri la sezione **Ricevi**. Per impostazione predefinita viene mostrato il tuo indirizzo unificato.
2. Copialo e incollalo nella barra di ricerca di [ZecBlock](https://zecblock.com).
3. L’explorer elenca tutte le componenti dell’indirizzo unificato: gli indirizzi **Orchard**, **Sapling** e **trasparente**.

![Componenti dell'indirizzo unificato nell'esploratore di blocchi](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Informazioni utili

- Le prove schermate possono richiedere un po’ di tempo. WebAssembly esegue il calcolo nel browser.
- Il ripristino è semplice: installa MetaMask e Snap, poi importa la frase seed esistente.
- Snap usa per impostazione predefinita ZEC schermati. Gli indirizzi trasparenti non sono il suo obiettivo principale.
- Usa [zecblock.com](https://zecblock.com) per confermare le transazioni.