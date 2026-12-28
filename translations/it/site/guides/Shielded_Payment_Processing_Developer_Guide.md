<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Elaborazione affidabile di pagamenti schermati Zcash payment: guida di implementazione per sviluppatori

## In breve

- Assegna a ogni fattura un indirizzo che usa solo Orchard, partendo da un unico account, e abbina i pagamenti a quell'indirizzo. Non abbinarli usando i memo.
- Conserva gli importi come numeri interi di zatoshi. A ogni sincronizzazione, determina lo stato di una fattura in base ai relativi pagamenti invece di impostarlo manualmente.
- Interroga `z_listtransactions` di Zallet, non `z_listunspent`, e agisci solo in base a ciò che indica mentre il portafoglio risulta sincronizzato.
- Per gli ordini normali, aspetta circa 30 conferme (12,5 minuti), come facevano i portafogli prima che i blocchi diventassero più veloci. Controlla gli hash dei blocchi dei pagamenti recenti con il tuo nodo, così una riorganizzazione della chain non lascia conteggiato un pagamento che non è più on-chain.
- Aspettati pagamenti parziali, doppi, in ritardo e abbandonati. Un pagamento schermato non include l'indirizzo del mittente, quindi per un rimborso ti serve un indirizzo del cliente.
- Zallet non può ancora importare una chiave di visualizzazione Orchard. [Configurare un account di ricezione](#set-up-a-receiving-account) spiega cosa fare invece.

Questa guida tratta la parte di un negozio o di un'app che trasforma "un cliente ha inviato ZEC" in "quest'ordine è stato pagato": fatture, rilevamento, conferme, riorganizzazioni e gli scomodi casi creati dai clienti reali. È pensata per gli sviluppatori che gestiscono il proprio nodo [Zebra](/zcash-tech/zebra-full-node) e il proprio portafoglio [Zallet](/zcash-tech/zallet). Se preferisci non gestire nulla di tutto questo, il plugin Zcash di [BTCPay Server](/guides/btcpayserver-zcash-plugin) o uno dei [servizi di elaborazione dei pagamenti](/using-zcash/payment-processors) se ne occupa per te.

Ogni regola qui sotto include codice funzionante tratto da un piccolo motore di pagamento Node.js. Non ha dipendenze ed è distribuito con una suite di test che simula tutti gli scenari di questa pagina: [codice e test di accompagnamento](https://github.com/pearl-max468/zec-shielded-payments-example).

[Rilevamento dei pagamenti schermati](/zcash-tech/detecting-shielded-payments) spiega come un portafoglio individua i pagamenti su una chain in cui non è possibile indicizzare nulla per indirizzo e quali sono i costi. Questa pagina riprende da dove si conclude quella.

## Cosa stai realizzando

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Il progetto si basa su tre regole:

1. **Un indirizzo per fattura.** Un pagamento all'indirizzo di una fattura appartiene a quella fattura. Niente analisi dei memo e niente abbinamenti basati sugli importi.
2. **Lo stato si calcola, non si assegna.** A ogni sincronizzazione, ricalcola ogni fattura aperta in base ai pagamenti registrati per essa. Esegui due volte la stessa sincronizzazione, oppure ripetila dopo un arresto anomalo, e otterrai lo stesso risultato.
3. **È il tuo nodo a decidere cosa è on-chain.** Il portafoglio ti dice quali pagamenti ha trovato. Il tuo nodo Zebra ti dice se i blocchi in cui si trovano fanno ancora parte della chain.

## Prima di iniziare

- **Versioni.** Tutto è stato verificato con Zallet v0.1.0-beta.5 (17 dicembre 2026) e Zebra v8.0.1. Zallet beta.5 richiede `zebrad` 8.0.0 o versioni successive, non le release candidate 8.0.0, che non attivano NU8 su Mainnet. Compila `zebrad` con la funzionalità `indexer`, imposta `indexer_listen_addr` ed eseguilo sulla stessa macchina di Zallet, come descritto nel libro di [Zallet](https://zcash.github.io/zallet/). Il backend della chain Zallet funziona solo su Linux.
- **Zallet è in beta.** I nomi e i campi RPC cambiano tra una release e l'altra. Prima di fare affidamento sul nome di un campo in questa pagina, esegui `zallet rpc help` sul tuo binario, come raccomanda la [Zalletguida rapida](/using-zcash/zallet-quick-reference-guide).
- **Tieni Zebra aggiornato.** Le release di Zebra si arrestano a un'altezza prestabilita, così nessuno continua a usare regole di consenso obsolete. Le note di rilascio della versione v8.0.1 indicano che la versione 8.0.x mostra un avviso dopo il blocco 3.752.931 e si arresta dopo il blocco 3.777.123, intorno al 12 gennaio 2027. Un server di pagamento su un nodo arrestato non vede più i pagamenti, quindi imposta un avviso sull'altezza del nodo.
- **Tieni tutte le porte private.** Le interfacce JSON-RPC di Zallet e Zebra usano HTTP semplice con autenticazione Basic. La porta dell'indicizzatore di Zebra (`indexer_listen_addr`), attraverso cui Zallet legge lo stato della chain, non richiede alcuna autenticazione. Associale tutte a `127.0.0.1`. Zallet rifiuta un `bind` non loopback, a meno che tu non imposti `allow_insecure_remote_bind`. Crea le credenziali Zallet con `zallet add-rpc-user <name>`.
- **Attiva JSON-RPC di Zebra.** È disattivato finché non imposti `listen_addr`; il valore consigliato su Mainnet è `127.0.0.1:8232`. Per impostazione predefinita, Zebra crea un file cookie per l'autenticazione, oppure puoi impostare `rpc_user` e `rpc_password`. Zallet lo usa per il mempool e per inviare transazioni, mentre il tuo servizio lo usa per gli hash dei blocchi.

## Configurare un account di ricezione

Il server di pagamento deve vedere i pagamenti in entrata e fornire indirizzi. Non deve poter spendere. Il modo per farlo dipende da una limitazione attuale di Zallet.

**Zallet non può ancora importare una chiave di visualizzazione Orchard.** Nella versione v0.1.0-beta.5, `z_importviewingkey` accetta solo chiavi di visualizzazione complete estese Sapling (`zxviews…`). Una Full Viewing Key o Incoming Viewing Key unificata genera l'errore "Invalid viewing key". Un account di visualizzazione solo Sapling non può vedere i pagamenti Orchard o Ironwood. Poiché NU8, nessun nuovo valore può entrare nella pool Sapling, quindi solo i clienti che possiedono ancora fondi Sapling potrebbero pagare un indirizzo Sapling. Un account solo Sapling si perderebbe quasi tutti i pagamenti. La pagina [Zallet](/zcash-tech/zallet) dice che è possibile importare chiavi di visualizzazione unificate, ma il codice sorgente della beta.5 non lo supporta.

Restano due configurazioni funzionanti.

### Opzione 1: un Zallet bloccato con un proprio account di ricezione

Zallet crittografa sempre le frasi mnemoniche e le chiavi di spesa con un'identità [`age`](https://age-encryption.org), che può essere protetta con una passphrase. Un Zallet la cui identità non viene mai sbloccata si avvia comunque, scansiona i blocchi e il mempool e risponde a tutte le chiamate usate in questa guida: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` e `getwalletstatus`. Per la scansione servono solo le chiavi di visualizzazione, che Zallet conserva non crittografate in `wallet.db`. Tutte le chiamate che consentirebbero di spendere, come `z_sendmany` o `z_sendfromaccount`, restituiscono l'errore -13, "Wallet is locked".

Configuralo prima che il server inizi a ricevere traffico:

1. Con Zallet arrestato, crea un'identità protetta da passphrase e una frase mnemonica. Scegli una passphrase lunga e non conservarla sul server.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Fai una copia di backup della frase mnemonica. Zallet non la mostra mai, quindi esportala e decrittografa l'esportazione con lo strumento `age`, trascrivi le parole offline e non conservarne una copia decrittografata. Poi conferma il backup, sempre con Zallet arrestato. Fino a quel momento, sia `z_getnewaccount` sia `z_getaddressforaccount` restituiscono l'errore -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Avvia Zallet e attendi che si sincronizzi. Sbloccalo per un minuto, crea un account di ricezione solo per i pagamenti dei clienti e poi bloccalo di nuovo. `@-` fa sì che `zallet rpc` chieda la passphrase senza mostrarla, evitando che finisca nella cronologia della shell.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Da quel momento in poi, non sbloccare mai questo portafoglio sul server di pagamento. Dopo un riavvio torna bloccato, perché Zallet non chiede mai la passphrase all'avvio.

Per spostare i fondi, firma altrove:

- Ripristina la frase mnemonica in un portafoglio su un'altra macchina e trasferisci tutti i fondi in cold storage, oppure
- Crea la transazione sul server con `pczt_create` e `pczt_prove`, che non richiedono chiavi. Firmala con `pczt_sign` in un portafoglio che contiene il seed. Esegui `pczt_extract` di nuovo sul server, così il portafoglio registra la spesa, e trasmetti la transazione con `sendrawtransaction` di Zebra.

Trasferisci spesso i fondi, così ne rimangono pochi nell'account di ricezione. Il trasferimento non cancella nulla di ciò su cui fai affidamento: `z_listtransactions` continua a elencare i pagamenti spesi.

Tieni presente cosa può ottenere chi ruba il server con questa configurazione:

- Tutti i pagamenti ricevuti e futuri dell'account, perché le chiavi di visualizzazione e la cronologia sono conservate non crittografate in `wallet.db`.
- La frase mnemonica crittografata. I fondi restano al sicuro solo finché la passphrase rimane segreta.

### Opzione 2: uno scanner che accetta una chiave di visualizzazione unificata

Se nessun materiale di spesa può trovarsi sul server, neanche crittografato, usa uno scanner che accetta una chiave di visualizzazione unificata. Il plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) lo fa con un backend Zkool e una UFVK. Il motore di questa guida richiede solo tre chiamate al portafoglio, `addressForIndex`, `status` e `listReceived`, quindi puoi sostituire l'adattatore Zallet con un altro scanner e lasciare invariato tutto il resto. Quando Zallet potrà importare chiavi di visualizzazione unificate, la configurazione più semplice sarà un account creato da una Incoming Viewing Key.

Qualunque strumento usi per la scansione deve supportare Ironwood. Le note Ironwood usano un byte iniziale di testo in chiaro diverso da quello delle note Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), quindi lo scanner deve conoscere Ironwood per poterle leggere. Verificalo prima di affidarti a uno scanner. La pagina [Chiavi di visualizzazione](/zcash-tech/viewing-keys) indica che Zkool ha aggiunto il supporto per Ironwood nella versione 6.24.0. La chiave in sé va bene: una chiave di visualizzazione creata prima di NU6.3 trova comunque i pagamenti Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Crea una fattura

### Blocca l'importo in zatoshi

Converti il prezzo in ZEC una sola volta, quando crei la fattura, e memorizzalo come numero intero di zatoshi (1 ZEC = 100.000.000 zatoshi). Non sommare né confrontare mai ZEC come numeri in virgola mobile: in JavaScript `0.1 + 0.2 !== 0.3`.

Imposta una breve durata per la fattura, 15 minuti per impostazione predefinita, così il tasso di cambio che hai indicato non cambia troppo. Un portafoglio che paga una richiesta ZIP 321 aggiunge la commissione di rete all'importo, quindi ricevi l'intera somma. Un exchange che detrae la propria commissione di prelievo dall'importo pagato non verserà abbastanza e la fattura risulterà `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Fornisci un indirizzo nuovo

Un account può generare un numero praticamente illimitato di indirizzi diversificati. Senza la chiave di visualizzazione, nessuno può sapere che appartengono allo stesso portafoglio e scansionarli tutti costa quanto scansionarne uno solo. Usa la posizione corrispondente al numero della fattura, un indice di diversificazione, per ricavare un nuovo indirizzo per ogni fattura:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Chiedi solo `["orchard"]`:

- **I pagamenti Ironwood arrivano a receiver Orchard.** Non esiste un tipo di receiver Ironwood separato. Un receiver appartiene al protocollo Orchard, non a una pool, e da NU6.3 il portafoglio mittente deve inviare i fondi alla pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling non accetta nuovi fondi.** Da quando [NU8](/zcash-tech/nu8) è stato attivato nel dicembre 2026, la pool Sapling non accetta nuovo valore e i portafogli non dovrebbero creare indirizzi unificati con un receiver Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Un receiver trasparente renderebbe pubblico il pagamento.** Lasciare vuoto `receiver_types` ne aggiunge uno e questo fa sì che Zallet raggiunga un limite di intervallo trasparente che, prima o poi, rifiuta i nuovi indirizzi.

Richiedere due volte lo stesso indice con gli stessi tipi di receiver restituisce lo stesso indirizzo. Perciò puoi ripetere la chiamata senza rischi. Memorizza l'indice con la fattura e non assegnare mai lo stesso indice a due fatture.

Non abbinare i pagamenti alla stringa esatta che hai mostrato. `z_listtransactions` riporta l'indirizzo memorizzato dal portafoglio per ogni nota e non c'è alcuna garanzia che sia la stessa stringa. Abbina invece i pagamenti usando il valore `orchard` che `z_listunifiedreceivers` restituisce per l'indirizzo: un indirizzo unificato che contiene solo quel receiver:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Un doppio clic sul pulsante "Paga" non deve creare due fatture. Rendi univoco l'ID dell'ordine nel database e, se esiste già, restituisci la fattura esistente.

### Imposta una scadenza in base al tempo e ai blocchi

Registra due valori di scadenza:

- `expires_at`: l'ora dell'orologio, per la pagina di pagamento.
- `expiry_height`: l'altezza corrente più la durata divisa per 25 secondi. In questo modo hai una scadenza basata sulla chain per il caso in cui il tuo backend fosse inattivo quando il cliente ha pagato.

Un pagamento viene conteggiato per la fattura se lo hai visto prima di `expires_at` oppure se è stato incluso in un blocco all'altezza `expiry_height` o inferiore. La sezione [casi limite](#edge-cases) spiega perché servono entrambi i valori.

### Mostra una richiesta di pagamento

Inserisci indirizzo e importo in un URI [ZIP 321](https://zips.z.cash/zip-0321) e mostralo come codice QR e link, così il portafoglio del cliente inserisce tutti i dati e lui deve solo confermare. La pagina [URI per le richieste di pagamento](/using-zcash/payment-request-uris) illustra il formato per gli utenti.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Scrivi l'importo come valore decimale ZEC semplice, con al massimo 8 cifre decimali. Se aggiungi un memo, deve essere in base64url senza padding e non superare i 512 byte. Un memo su un indirizzo trasparente rende non valido l'intero URI. Il codice di accompagnamento crea gli URI in questo modo e li verifica confrontandoli con gli esempi dello stesso ZIP 321.

Non ti serve un memo. L'indirizzo identifica già la fattura e il memo è controllato dal portafoglio del cliente, quindi non è affidabile. Se vuoi aggiungerne uno per i registri personali del cliente, limitati a un riferimento dell'ordine e non inserirci mai dati personali.

## Rileva i pagamenti

### Interroga a intervalli brevi

Zallet ha un'impostazione `external.notify`, equivalente a `walletnotify`, ma non è ancora implementata: Zallet registra un avviso che indica che l'opzione non viene usata. Non esiste neanche un'API di sottoscrizione, quindi esegui il polling. Zallet controlla già il mempool del nodo ogni secondo, quindi basta interrogare ogni 5-10 secondi. Assicurati che due interrogazioni non si sovrappongano mai nello stesso processo.

### Leggi `z_listtransactions`, non `z_listunspent`

`z_listunspent` sembra la chiamata più ovvia, ma nella versione beta.5 non è quella giusta per rilevare i pagamenti:

- Non elenca mai i pagamenti nel mempool, neanche con `minconf` impostato su 0.
- Nasconde le note da 1.000 zatoshi o meno, il limite della commissione marginale di ZIP 317, da quando ZIP nel 2009 l'ha ridotto da 5.000.
- Un pagamento scompare non appena crei una transazione che lo spende, quindi trasferire i tuoi fondi cancella la cronologia dei pagamenti.
- Il filtro `addresses` non trova nulla se inserisci più di un indirizzo.

`z_listtransactions` (contrassegnata come sperimentale nel codice sorgente) elenca le transazioni minate e non minate, con l'indirizzo e il valore in zatoshi di ogni output. Non specificare `end_height`, perché Zallet include le transazioni non minate solo quando lo ometti. Poi mantieni solo gli output che sono effettivamente pagamenti dei clienti:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

I controlli `from_account` e `is_change` tengono fuori dai registri anche le operazioni interne. Se un account contiene ancora fondi Orchard ricevuti prima di NU6.3, spostarli attraverso [il turnstile (tornello)](/zcash-tech/the-turnstile) può generare transazioni che sembrano pagamenti di un cliente effettuati con fondi Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). La differenza sta nella destinazione del denaro: gli output della migrazione arrivano ai tuoi indirizzi di resto interni, che non condividi mai. Quindi classifica i pagamenti in base all'indirizzo a cui sono arrivati, mai in base all'aspetto della transazione. Un account di ricezione creato dopo NU6.3 non contiene mai fondi Orchard, quindi non ne vedrà.

Registra ogni pagamento con la chiave `(txid, pool, output_index)`. È questa chiave a rendere idempotente la riconciliazione: le nuove scansioni, le righe ripetute e le sincronizzazioni rieseguite non possono mai conteggiare due volte lo stesso output. Una transazione che paga la stessa fattura con due output produce due righe, ed entrambe vengono conteggiate.

### Riconcilia solo con un portafoglio sincronizzato

Mentre Zallet sta recuperando le informazioni mancanti o si riprende da una riorganizzazione, mantiene un blocco di sincronizzazione. `getwalletstatus` lo segnala:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

Qui `locked` significa "non sincronizzato", non che la crittografia del portafoglio sia disattivata. Salta l'intera sincronizzazione quando:

- `locked` è true, oppure `wallet_tip` o `fully_synced_height` non è presente.
- `fully_synced_height` è indietro di più di un paio di blocchi rispetto al tuo nodo.
- Il tuo nodo non ha `wallet_tip.blockhash` a quell'altezza, il che significa che il portafoglio si trova su un ramo abbandonato dal nodo.

Non far mai scadere una fattura durante una sincronizzazione che hai saltato. Un pagamento che non hai ancora scansionato potrebbe trovarsi in un blocco che il portafoglio non ha ancora raggiunto.

## Scegli il numero di conferme

[ZIP 218](https://zips.z.cash/zip-0218) ha ridotto l'intervallo tra i blocchi a 25 secondi quando NU7 è stata attivata nel novembre 2026. Con blocchi più rapidi, più blocchi diventano orfani. ZIP 218 stima un tasso teorico di blocchi orfani di circa il 3,3%, rispetto allo 0,4% osservato prima di NU7, e un test su una devnet di 99 nodi ha misurato il 4,9%. Quindi è più probabile che un pagamento con una sola conferma venga annullato rispetto al passato.

Non esiste un numero ufficiale di conferme per gli esercenti. Le indicazioni più vicine sono:

- [ZIP 315](https://zips.z.cash/zip-0315) suggerisce 10 conferme prima che un portafoglio consideri spendibili i fondi ricevuti da qualcun altro. Questa indicazione risale a prima dei blocchi da 25 secondi, quando 10 blocchi richiedevano 12,5 minuti.
- ZIP 218 spiega come adattarla. Secondo i modelli basati sulla potenza di hash, la stessa protezione contro un annullamento richiede ora poco più di un terzo del tempo. Secondo i modelli economici, richiede più o meno lo stesso tempo. Aspettare i vecchi 12,5 minuti significa attendere circa 30 blocchi.
- [ZIP 203](https://zips.z.cash/zip-0203): "Le interfacce e i servizi non devono mai fare affidamento su transazioni senza conferme in Zcash."

| Conferme | Tempo con intervalli di 25 secondi | Uso ragionevole |
|:--|:--|:--|
| 0 (rilevato, non minato) | secondi | Mostra "pagamento ricevuto, in attesa di conferma". Non spedire mai in base a questo |
| 10 | circa 4 minuti | Importi ridotti, per i quali una rara inversione è una perdita accettabile |
| 30 | 12,5 minuti | Ordini ordinari: la stessa attesa di 10 blocchi prima di NU7 |
| 60 o più | 25 minuti o più | Consegne di valore elevato o irreversibili |

La pagina [NU7](/zcash-tech/nu7) sottolinea lo stesso punto: scegli il numero di conferme in base al tempo e alla sicurezza di cui hai bisogno, non per abitudine. Qualunque sia la tua scelta, conta le conferme fino a `fully_synced_height`, non fino alla punta della chain del tuo nodo, così non accrediti mai blocchi che il portafoglio non ha scansionato.

## Gestisci le riorganizzazioni

Una riorganizzazione sostituisce i blocchi più recenti con un insieme diverso. Un pagamento in un blocco sostituito o riappare in un nuovo blocco, cosa comune, oppure scompare perché ha prevalso una transazione in conflitto, cosa rara.

Zallet gestisce la parte relativa al portafoglio. A ogni cambiamento della punta, trova il punto di biforcazione, torna indietro e scansiona di nuovo. Le transazioni al di sopra del punto a cui è tornato indietro vengono contrassegnate come non minate invece di essere eliminate, e restano nell'elenco con `mined_height: null` finché non vengono minate di nuovo o scadono.

La profondità massima di una riorganizzazione influisce sulla durata del monitoraggio. Zebra conserva fino a 1.000 blocchi a cui può tornare indietro, circa 7 ore, come criterio locale del nodo. In caso di carico elevato, può conservarne appena 100. ZIP 218 afferma che le implementazioni dovrebbero supportare il ripristino di almeno 600 blocchi. Al momento, sulla Mainnet non esiste ancora alcuna finalità: Crosslink funziona solo su Shielded Labs Feature Net.

Il tuo servizio dovrebbe comunque effettuare i propri controlli, perché memorizza le informazioni ricevute dal portafoglio. Il motore registra l'hash del blocco di ogni pagamento minato e a ogni sincronizzazione esegue due controlli rapidi:

1. La punta dell'ultima sincronizzazione si trova ancora sulla chain alla stessa altezza? In tal caso, non è cambiato nulla al di sotto e nessun pagamento registrato può essere stato rimosso da una riorganizzazione. Basta una chiamata RPC.
2. In caso contrario, confronta l'hash del blocco registrato per ogni pagamento recente con l'hash del tuo nodo a quell'altezza. Qualsiasi pagamento il cui blocco è scomparso torna a essere non minato e il conteggio delle conferme riparte.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` non fornisce hash dei blocchi, quindi recuperali da Zebra con `getblockhash <height>`.

Se una riorganizzazione rimuove un pagamento da una fattura che hai già contrassegnato come pagata, genera un avviso invece di modificarne silenziosamente lo stato. Con 30 conferme questo non dovrebbe praticamente mai succedere, ma se la merce è già stata spedita, qualcuno deve saperlo.

## Casi di Edge

| Cosa succede | Cosa fa il motore | Cosa fai tu |
|:--|:--|:--|
| Il cliente paga l'importo esatto | `confirming`, poi `paid` dopo le conferme richieste | Spedisci |
| Il cliente paga una parte dell'importo | `underpaid`, in attesa del resto fino alla scadenza | Mostra il saldo residuo e mantieni lo stesso indirizzo |
| Pagamento parziale, poi la fattura scade | `expired`, con l'importo parziale come `refund_due` | Rimborsa oppure chiedi al cliente di pagare una nuova fattura |
| Il cliente paga due volte o paga troppo | `paid`, con l'eccedenza come `refund_due` | Rimborsa la differenza |
| Il pagamento arriva dopo la scadenza | Non viene accreditato. Registrato come `refund_due` | Rimborsa oppure accettalo manualmente |
| Il pagamento viene rilevato prima della scadenza ma minato dopo | Viene conteggiato: è stato rilevato in tempo | Nulla |
| Il tuo backend non era attivo quando il cliente ha pagato | Viene conteggiato se è stato minato entro `expiry_height` | Nulla |
| La transazione non viene mai minata (è scaduta o ha prevalso una transazione in conflitto) | Smette di essere conteggiata quando Zallet segnala `expired_unmined`, oppure dopo 240 blocchi non minati, con un evento `payment.stuck` | Verifica il problema. Se viene minata in seguito, torna a essere conteggiata |
| Più output per una fattura in una sola transazione | Vengono sommati | Nulla |
| Output di resto o migrazione tramite turnstile | Vengono ignorati | Nulla |
| Una riorganizzazione annulla un pagamento già liquidato | Torna a `confirming` o `awaiting_payment`, con un evento `payment_reversed` | Verifica il problema prima di spedire altro |

Qualche informazione sulle righe meno ovvie:

- **Transazioni che non vengono mai minate.** Una transazione non minata scade all'altezza di scadenza. Con NU7, ZIP 218 raccomanda ai portafogli di aumentare da 40 a 120 blocchi l'intervallo predefinito di scadenza, che corrisponde comunque a circa 50 minuti ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet continua a elencare una transazione non minata finché non viene superata quell'altezza, poi imposta `expired_unmined`. Un'altezza di scadenza pari a 0 significa che la transazione non scade mai, quindi Zallet non la segnala mai. Stabilisci una tua scadenza per i pagamenti non minati: dopo 240 blocchi, il motore smette di conteggiarli ed emette `payment.stuck` perché qualcuno li esamini.
- **Righe mancanti.** Zallet non elimina le transazioni non minate, quindi un pagamento assente da un elenco è un errore, di solito una riga che si è spostata tra le pagine mentre arrivavano nuove transazioni. Il motore aspetta che manchi una seconda volta prima di smettere di conteggiare un pagamento; lo stesso approccio funziona anche per gli scanner che perdono delle righe.
- **Scadenze basate sul tempo.** Per stabilire se un pagamento è in ritardo o in anticipo, considera insieme il tuo orologio e la chain, mai solo il tuo orologio. Un server che non era attivo non deve rifiutare un cliente che ha pagato in tempo.

### Rimborsi

Un pagamento schermato non rivela da dove proviene, quindi non puoi rimandare il denaro alla sua origine. Quando si presenta la necessità di un rimborso, chiedi un indirizzo per il rimborso oppure raccoglilo facoltativamente al momento del pagamento. Alcuni portafogli inseriscono nel memo un indirizzo per le risposte, ma non esiste uno standard che lo garantisca e il mittente può sceglierlo. Prima di inviare denaro, verifica l'indirizzo per il rimborso con il cliente tramite il tuo sistema di account.

## Comunica con il tuo negozio

Non chiamare l'API del tuo negozio durante la sincronizzazione. Scrivi gli eventi in una tabella outbox nella stessa transazione del cambiamento di stato, poi inviali separatamente:

- **Consegna almeno una volta.** Se il processo si interrompe dopo un invio riuscito ma prima di contrassegnare l'evento come consegnato, l'evento viene inviato di nuovo. Chi lo riceve deve ignorare un ID evento già gestito.
- **Riprova con backoff.** Se il negozio non è disponibile per un'ora, i pagamenti non devono andare persi.
- **Firma ogni richiesta.** Calcola un HMAC sul timestamp e sul corpo esatto della richiesta, e fai in modo che chi la riceve rifiuti i timestamp non recenti. Così impedisci webhook contraffatti e riprodotti.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Il motore emette `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` e `payment.stuck`. Ognuno contiene gli importi della fattura come stringhe di zatoshi.

## Gestisci le chiavi di visualizzazione e i file del portafoglio

Una chiave di visualizzazione non può spostare denaro, ma mostra per sempre tutto ciò che arriva a un account. Trattala come un dato dei clienti.

- **Usa la chiave più limitata possibile.** Una chiave di visualizzazione in entrata (UIVK) mostra i pagamenti ricevuti dai tuoi indirizzi. Una chiave di visualizzazione completa (UFVK) mostra anche il resto e tutto ciò che invii ([ZIP 316](https://zips.z.cash/zip-0316)). Per rilevare i pagamenti basta la chiave di visualizzazione in entrata. [Le chiavi di visualizzazione](/zcash-tech/viewing-keys) spiega cosa rivela ciascuna chiave.
- **Proteggi `wallet.db`.** Zallet vi conserva senza crittografia le chiavi di visualizzazione, gli indirizzi e la cronologia delle transazioni. Limita i permessi del file, crittografa il disco e crea una copia di backup con `zallet backup` invece di copiare il file mentre Zallet è in esecuzione. Crittografa anche le copie di backup.
- **Tieni le chiavi separate da tutto il resto.** Non inviare mai una chiave di visualizzazione al browser e tienila fuori dai log, dai sistemi di tracciamento degli errori, dagli strumenti di analisi e dai ticket di assistenza. Anche i dati dei pagamenti meritano la stessa cura: un indirizzo accanto all'ID di un ordine rivela esattamente chi ha pagato e quanto.
- **Definisci intenzionalmente i confini degli account.** Chiunque abbia la chiave di visualizzazione di un account vede tutti i pagamenti ricevuti da tutti gli indirizzi che contiene. Se un revisore o un partner deve vedere un solo negozio, assegna a quel negozio un account dedicato. [Rilevare i pagamenti schermati](/zcash-tech/detecting-shielded-payments) spiega i costi di ciascuna configurazione.
- **Preparati a una fuga di dati.** Una chiave di visualizzazione non può essere revocata. Se viene divulgata, crea un nuovo account, emetti nuove fatture da quell'account e trasferisci i fondi da quello vecchio. Tutto ciò che è stato ricevuto dal vecchio account resterà visibile a chiunque abbia la chiave.
- **Scopri chi altro possiede la chiave.** Anche un servizio di pagamento ospitato che possiede la tua chiave di visualizzazione può vedere i tuoi pagamenti. È il prezzo da pagare per non gestire un tuo nodo.

## Checklist di produzione

- [ ] Zebra e Zallet sulle versioni supportate, con un avviso prima dell'altezza di arresto per fine del supporto di Zebra
- [ ] RPC associato a localhost o a una rete privata, con credenziali da `zallet add-rpc-user`
- [ ] Un indirizzo riservato a Orchard per fattura, con l'indice salvato e ID degli ordini univoci
- [ ] Importi salvati ovunque come zatoshi interi, inclusi i webhook
- [ ] Rilevamento tramite `z_listtransactions`, attivato solo con `getwalletstatus`
- [ ] Numero di conferme scelto in base al valore dell'ordine. Non spedire nulla con 0 conferme
- [ ] Hash dei blocchi salvati e verificati rispetto al tuo nodo
- [ ] Flusso di rimborso per pagamenti parziali, doppi, tardivi e scaduti
- [ ] Webhook firmati, ritentati e deduplicati in base all'ID evento
- [ ] Chiavi di spesa tenute fuori dal server dei pagamenti e database e backup del portafoglio protetti
- [ ] Una scadenza per i pagamenti che restano non minati
- [ ] Avvisi per: sincronizzazione saltata per più di qualche minuto, nodo fermo o in ritardo, `payment_reversed`, `payment.stuck`, rimborsi dovuti
- [ ] Un pagamento di prova su testnet e uno di piccolo importo su Mainnet, prima di accettare ordini reali

## Fai una prova

Il codice di accompagnamento funziona con Node.js 24 senza dipendenze: `npm test`. La suite usa una chain fittizia che può minare blocchi e subire riorganizzazioni e un portafoglio fittizio che legge i dati dalla chain come farebbe Zallet. Riproduce ogni riga della tabella dei casi limite, oltre a riorganizzazioni superficiali e profonde, un portafoglio in ritardo o su un altro ramo, elenchi instabili, pagamenti che restano non minati, righe RPC duplicate, checkout simultanei e nuovi tentativi dei webhook. Per verificare i test stessi, ogni protezione del motore è stata disattivata a turno e ciascuna di queste modifiche ha fatto fallire almeno un test.

L'adapter Zallet è testato con un server HTTP locale che restituisce risposte nel formato presente nel codice sorgente di Zallet v0.1.0-beta.5. Questo verifica l'analisi e il filtraggio, non un portafoglio attivo. Prima di andare online, esegui il servizio con Zallet su testnet e inviagli pagamenti reali: uno completo, uno parziale, uno doppio e uno tardivo.

## Pagine correlate

- [Rilevamento dei pagamenti schermati](/zcash-tech/detecting-shielded-payments): come funziona la decrittazione di prova, quali sono i costi della scansione e come scegliere un'architettura dell'account
- [Zallet](/zcash-tech/zallet) e la guida rapida di riferimento [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Guida alla migrazione: da zcashd a Zebrad e Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)
- [URI delle richieste di pagamento](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [il turnstile (tornello)](/zcash-tech/the-turnstile) e [NU8](/zcash-tech/nu8)
- [BTCPay Server il plugin Zcash](/guides/btcpayserver-zcash-plugin) e i processori di pagamento [](/using-zcash/payment-processors), se preferisci non creare tutto da te

## Riferimenti

- [ZIP 203: scadenza delle transazioni](https://zips.z.cash/zip-0203)
- [ZIP 218: intervallo obiettivo di 25 secondi tra i blocchi](https://zips.z.cash/zip-0218)
- [ZIP 219: disattivazione dell'aggiunta di nuovo valore alla pool di valore della chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: buone pratiche per le implementazioni dei portafogli](https://zips.z.cash/zip-0315)
- [ZIP 302: formato standardizzato del campo memo](https://zips.z.cash/zip-0302)
- [ZIP 316: indirizzi unificati e chiavi di visualizzazione unificate](https://zips.z.cash/zip-0316)
- [ZIP 317: meccanismo proporzionale delle commissioni di trasferimento](https://zips.z.cash/zip-0317)
- [ZIP 318: migrazione da Orchard a Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URI delle richieste di pagamento](https://zips.z.cash/zip-0321)
- [ZIP 326: conseguenze di NU6.3 per i portafogli](https://zips.z.cash/zip-0326)
- [ZIP 2005: recuperabilità quantistica di Ironwood](https://zips.z.cash/zip-2005)
- [Zallet codice sorgente](https://github.com/zcash/zallet) e il libro [Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
