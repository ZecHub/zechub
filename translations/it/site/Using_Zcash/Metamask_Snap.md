# MetaMask Zcash Snap Guida all’integrazione

Usa ZEC private e schermate direttamente da MetaMask. Zcash Snap, realizzato da ChainSafe, sottoposto ad audit da Hacken e presente nella MetaMask Snaps Directory ufficiale, aggiunge account Zcash al portafoglio che già usi. Non ti serve un software Zcash separato.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Come usare ZEC su Metamask"></iframe>
</div>

## Prima di iniziare

- **MetaMask su desktop.** L’estensione per Chrome, Edge o Firefox, con la [versione più recente](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) per supportare Snaps.
- **Una frase mnemonica di recupero di cui hai fatto una copia di backup.** Snap deriva le tue chiavi Zcash dal tuo account MetaMask.
- **Una connessione stabile.** Il portafoglio deve sincronizzarsi con la rete Zcash.
- **Fondi.** ETH da scambiare con ZEC, oppure ZEC prelevati da un exchange.

> **Proteggi la tua frase mnemonica di recupero.** Controlla sia i tuoi ETH sia il tuo ZEC.

## 1. Installa Zcash Snap

1. Apri la [MetaMask Snaps Directory](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Cerca **Zcash Shielded Wallet** (presente anche come **WebZjs Zcash Snap**), pubblicato da ChainSafe.
3. Fai clic su **Aggiungi a MetaMask**.
4. Esamina e approva le autorizzazioni: **Gestire account Zcash** e **Memorizzare dati sul tuo dispositivo**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Aggiungi la rete (facoltativo)

Aggiungere una rete è facoltativo. Fornisce a MetaMask i dettagli della rete e i link agli explorer. In MetaMask, scegli **Aggiungi rete** e inserisci i valori seguenti.

**BNB Smart Chain**

| Campo | Valore |
| --- | --- |
| Nome | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID chain | 56 |
| Simbolo | BNB |
| Block explorer | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Campo | Valore |
| --- | --- |
| Nome | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Simbolo | ZEC |

`https://zjs.zec.rocks` è un server lightwalletd WebZjs-compatibile (gRPC-web), gestito da zec.rocks (@emersonian). Per testnet, usa `https://zjs.zec.rocks/testnet`. Se ospiti tu il portafoglio web WebZjs, imposta questo valore come `LIGHTWALLETD_PROXY`.

## 3. Connettiti al portafoglio WebZjs

1. Vai su [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Fai clic su **Connetti MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Approva la connessione in MetaMask.
4. Esamina il riepilogo del tuo account, che mostra il tuo indirizzo unificato e il tuo indirizzo trasparente.
5. Attendi il completamento della sincronizzazione prima di usare il portafoglio.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Aggiungi fondi al portafoglio

- **Scambia ETH con ZEC.** Usa un servizio come LeoDex e invia ZEC al tuo indirizzo schermato.
- **Preleva da un exchange.** Invia ZEC che hai acquistato al tuo indirizzo schermato WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Mantieni la schermatura.** Usa il tuo indirizzo schermato per avere privacy completa.

## 5. Invia e ricevi ZEC

1. In WebZjs, apri **Trasferisci saldo**.
2. Inserisci l’**indirizzo schermato del destinatario** e l’**importo**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Conferma la transazione firmandola in MetaMask.

I fondi ricevuti appariranno in WebZjs una volta confermata la transazione.

## 6. Verifica e risolvi i problemi

MetaMask non elenca direttamente ZEC, quindi controlla **WebZjs** per vedere il saldo aggiornato. Se qualcosa non funziona:

- Verifica di aver installato ChainSafe Snap ufficiale.
- Controlla che le impostazioni di rete siano corrette.
- Controlla che il formato dell’indirizzo sia corretto.
- Se serve, riconnettiti con **Connetti Snap**.

> **Consiglio di sicurezza.** Installa solo ChainSafe Snap sottoposto ad audit ed esamina le autorizzazioni prima di approvarle.

## 7. Controlla i componenti del tuo indirizzo

1. Apri la sezione **Ricevi**. Il tuo indirizzo unificato viene mostrato per impostazione predefinita.
2. Copialo e incollalo nella barra di ricerca di [ZecBlock](https://zecblock.com).
3. L’explorer elenca tutti i componenti dell’indirizzo unificato: gli indirizzi **Orchard**, **Sapling** e **trasparente**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Da sapere

- Le prove schermate possono richiedere un po’ di tempo. WebAssembly esegue il calcolo nel tuo browser.
- Il recupero è semplice: installa MetaMask e Snap, poi importa la frase mnemonica esistente.
- Snap usa per impostazione predefinita ZEC schermato. Gli indirizzi trasparenti non sono il suo obiettivo principale.
- Usa [zecblock.com](https://zecblock.com) per confermare le transazioni.
