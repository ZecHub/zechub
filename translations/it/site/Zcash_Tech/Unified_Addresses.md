# Indirizzi unificati

> Un solo indirizzo che offre diversi modi per pagarti. Il tuo wallet e quello del mittente scelgono automaticamente l’opzione migliore.

## In breve

- Un indirizzo unificato (UA) raggruppa diversi ricevitori, ad esempio schermati e trasparenti, in un’unica stringa.
- Il wallet del mittente sceglie il ricevitore più privato che supporta. L’ordine è Orchard, poi Sapling, poi quello trasparente.
- Un UA deve contenere almeno un ricevitore schermato (ZIP 316, revisione 0).
- Gli UA di mainnet iniziano con `u1`. Una bozza di revisione del ZIP cambierebbe questa regola, quindi controlla il ZIP se fai affidamento sui prefissi.

## Perché esiste

Prima degli UA, le persone dovevano scegliere tra indirizzi trasparenti, Sapling e Orchard, e i mittenti dovevano sapere quale pool usasse il destinatario. Un UA elimina questa scelta: condividi un solo indirizzo e in seguito si possono aggiungere nuovi tipi di ricevitore senza distribuire un nuovo formato di indirizzo.

## Stato di ZIP 316

| Revisione | Stato | Prefisso degli indirizzi di mainnet |
|---|---|---|
| Revisione 0 | Attiva | `u1` (HRP `u`) |
| Revisione 1 | Ritirata | Non in uso |
| Revisione 2 | Bozza | `zu` per gli indirizzi solo schermati, `tu` per gli indirizzi con un ricevitore trasparente |

La revisione 2 non è stata adottata. Nella bozza, un indirizzo `zu` non può contenere ricevitori trasparenti, permettendo così di capire a colpo d’occhio se un indirizzo potrebbe divulgare informazioni on-chain. Cambia anche i prefissi delle chiavi di visualizzazione in `uvf` e `uvi`. Finché non verrà adottata, tutto ciò che segue descrive la revisione 0.

## E Ironwood?

ZIP 316 non definisce un ricevitore Ironwood separato. Secondo il [Guida di ZODL a Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), i tuoi fondi schermati esistenti rimangono in Orchard finché non li sposti, senza modifiche ai tuoi indirizzi. Vedi [Ironwood](/zcash-tech/ironwood).

## Per gli sviluppatori: struttura di un UA
*Questa è una guida didattica, non un decoder pronto all’uso né una libreria di pagamento da copiare e incollare. Spiega la struttura di un indirizzo unificato, così puoi capire cosa fanno internamente le librerie mantenute. Per qualsiasi operazione che gestisca fondi reali, fai riferimento a [Specifica ZIP-316](https://zips.z.cash/zip-0316) e alle implementazioni ufficiali collegate qui sotto.*

### Quadro generale

Un indirizzo unificato (UA) è un’unica stringa di indirizzo che contiene uno o più ricevitori: **Trasparente**, **Sapling** o **Orchard**. Il wallet che effettua il pagamento seleziona l’opzione migliore che supporta.

Pensa a un UA come a una busta sigillata contenente diverse schede con un’etichetta. Ogni scheda rappresenta un modo diverso per raggiungerti. Per controllare un indirizzo, un’applicazione deve:

1. **Aprire la busta:** decodificare la stringa di testo.
2. **Riordinare il contenuto:** annullare il rimescolamento protettivo (**F4Jumble**).
3. **Leggere ogni scheda:** estrarre i singoli ricevitori.
4. **Applicare le regole del protocollo:** ignorare o rifiutare le voci in base al loro intervallo di typecode.

---

### Perché “decodificare semplicemente Bech32m” non basta

Un UA usa la codifica testuale Bech32m, ma la sola decodifica di Bech32m non rivela i ricevitori utilizzabili.

ZIP-316 rimescola intenzionalmente il payload con **F4Jumble** prima della codifica. Il ZIP indica due obiettivi per F4Jumble: resistenza alla seconda preimmagine quasi completa e non malleabilità. In pratica, questo rende impraticabile modificare una parte dell’indirizzo lasciando validi il prefisso e il suffisso.

> **Regola fondamentale:** la protezione dalla malleabilità funziona solo se l’applicazione esegue l’intera procedura di decodifica e convalida. Una decodifica parziale elimina la sicurezza mantenendo tutti i rischi.

---

### La procedura di decodifica, passo dopo passo

### Passaggio 1: decodificare Bech32m e controllare la rete
- **Parte leggibile (HRP):** `u` identifica la mainnet; `utest` identifica la testnet. *(Gli UA di mainnet iniziano con `u1`, dove `1` è il separatore Bech32. Questa è la revisione 0 del ZIP; la revisione 2 della bozza usa prefissi diversi.)*
- **Limite di lunghezza:** Bech32m standard impone un limite di 90 caratteri. Gli UA in genere superano questo limite, quindi nel decoder vanno disabilitati i controlli standard sulla lunghezza.
- Convertire le parole Bech32m a 5 bit in byte standard a 8 bit.

### Passaggio 2: invertire F4Jumble
F4Jumble è una rete di Feistel a 4 round basata su BLAKE2b:
- **Lunghezza della metà sinistra:** `min(64, floor(length / 2))` byte. Il limite di 64 byte corrisponde alla dimensione massima dell’output di BLAKE2b. La metà destra contiene il payload rimanente.
- **Funzioni hash:** alterna G e H usando etichette di personalizzazione fisse (`UA_F4Jumble_G` e `UA_F4Jumble_H`).
- **Ordine dei round:** la codifica in avanti esegue G(0) → H(0) → G(1) → H(1). L’operazione inversa (il rimescolamento al contrario) esegue H(1) → G(1) → H(0) → G(0).
- **Controllo dell’intervallo:** rifiutare gli input al di fuori dei limiti di dimensione del payload di ZIP-316.

### Passaggio 3: rimuovere il padding e verificare l’HRP
Prima del rimescolamento, il codificatore aggiunge 16 byte contenenti l’HRP, completato con zeri.
- Rimuovere gli ultimi 16 byte dopo aver annullato il rimescolamento.
- Verificare che l’HRP incorporato corrisponda alla rete prevista (`u` o `utest`). In questo modo si evita che gli indirizzi testnet vengano accettati per errore su mainnet.

### Passaggio 4: estrarre i ricevitori
Il payload rimanente è composto da voci `(typecode, length, content)`, in cui il typecode e la lunghezza sono memorizzati come interi compact-size (un singolo byte per i valori piccoli). Typecode dei ricevitori noti:

| Typecode | Tipo di ricevitore       | Lunghezza del contenuto |
| :------- | :------------------ | :------------- |
| `0x00`   | Trasparente (P2PKH) | 20 byte       |
| `0x01`   | Trasparente (P2SH)  | 20 byte       |
| `0x02`   | Sapling             | 43 byte       |
| `0x03`   | Orchard             | 43 byte       |

Oltre a questi, ZIP-316 riserva due ulteriori intervalli per la compatibilità futura:

- **`0xC0`–`0xDF` (metadati che non è obbligatorio comprendere):** i consumer devono ignorare gli elementi di metadati di questo intervallo che non riconoscono.
- **`0xE0` e `0xE1` (metadati di scadenza assegnati, da comprendere obbligatoriamente):** l’attuale registro ZIP-316 li assegna all’altezza e all’orario di scadenza dell’indirizzo. I consumer devono comprendere questi elementi, altrimenti devono rifiutare l’indirizzo.
- **`0xE2`–`0xFC` (metadati non assegnati da comprendere obbligatoriamente):** i consumer devono rifiutare l’indirizzo se incontrano un elemento non riconosciuto in questo intervallo.

Per i tipi di ricevitore noti, verificare che la lunghezza codificata corrisponda alla lunghezza del contenuto specificata per il tipo. Per gli elementi di metadati, usare la lunghezza compact-size codificata per determinare la lunghezza del contenuto. Rifiutare le voci troncate o qualsiasi byte finale residuo.
**Ordine preferito dei receiver.** Una volta che un indirizzo viene analizzato correttamente, un wallet o uno strumento di pagamento dovrebbe scegliere il receiver migliore in questo ordine: Orchard, poi Sapling, poi quello trasparente.

---

### Regole obbligatorie di rifiuto ZIP-316

**Decodificare correttamente non rende valido un indirizzo.** I wallet ufficiali Zcash rifiutano rigorosamente gli indirizzi che violano le seguenti regole. Anche gli strumenti web devono rifiutarli per prevenire errori di pagamento:

- **Receiver schermati mancanti:** l’indirizzo **deve** contenere almeno un receiver Sapling o Orchard. Un UA con soli receiver trasparenti non è valido secondo ZIP-316.
- **Codici di tipo duplicati:** ogni tipo di receiver può comparire al massimo una volta.
- **Codici di tipo non ordinati:** i receiver devono comparire in ordine strettamente crescente di codice di tipo.
- **Receiver trasparenti in conflitto:** un UA può contenere P2PKH o P2SH, ma **mai entrambi**.
- **Voci o padding malformati:** prefissi di rete non corrispondenti, payload troncati o incongruenze nelle lunghezze devono comportare il rifiuto immediato.
- **Codici di tipo non riconosciuti:** i consumer devono ignorare gli elementi non riconosciuti, tranne quelli nell'intervallo di metadati MUST-understand (`0xE0`–`0xFC`), che devono rifiutare se non riconosciuti. Nel registro attuale, `0xE0` e `0xE1` sono tipi di scadenza assegnati, mentre `0xE2`–`0xFC` non sono assegnati. Indipendentemente da ciò, rifiutare qualsiasi indirizzo che non rispetti le regole di validità obbligatorie sopra indicate, incluso il requisito di un receiver Sapling o Orchard.

---

### Buone pratiche per gli sviluppatori

- **Confrontare i receiver analizzati, non le stringhe grezze.** Decodificare prima gli indirizzi, poi verificarne l'uguaglianza.
- **Usare librerie mantenute per qualsiasi operazione che gestisca fondi.** Compilare le crate ufficiali Rust (come `zcash_address`) in WebAssembly invece di distribuire decoder JavaScript personalizzati.
- **Prestare attenzione ai parser scritti a mano.** Se ne scrivete uno per imparare, consideratelo un progetto di studio e testatelo con i vettori ufficiali riportati di seguito prima di affidargli qualsiasi operazione.

---

### Specifiche ufficiali e implementazioni di riferimento

- **[ZIP-316: indirizzi unificati e chiavi di visualizzazione](https://zips.z.cash/zip-0316)**
- **[libreria zcash_address (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[crate f4jumble (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vettori di test ufficiali:**
  - [Vettori di test F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vettori di test degli indirizzi unificati](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---
## Domande comuni

<FaqItem q="Do I need a new address after Ironwood?">

No. ZODL specifica che gli indirizzi esistenti non cambiano.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Non con la revisione 0. Deve contenere almeno un ricevitore Sapling o Orchard, e una UA con solo ricevitori trasparenti non è valida.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

Il ZIP non lo specifica. La revisione 2 è una bozza, quindi non è ancora cambiato nulla. Segui il ZIP e le note di rilascio del tuo wallet.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

No. Il payload viene rimescolato con F4Jumble prima della codifica, quindi è necessaria l'intera pipeline ZIP 316. Usa una libreria mantenuta per qualsiasi operazione che gestisca fondi.

</FaqItem>

---

## Glossario

| Termine | Significato |
| :----------------------- | :-------------------------------------------------------------------- |
| **Indirizzo unificato (UA)** | Stringa di indirizzo singola che raggruppa più pool di ricevitori. |
| **Ricevitore** | Tipo specifico di destinazione di pagamento (trasparente, Sapling o Orchard). |
| **Bech32m** | Schema di codifica testuale usato per le stringhe UA. |
| **HRP** | Parte leggibile dall'uomo o prefisso di rete (`u` o `utest`). |
| **F4Jumble** | Algoritmo di offuscamento reversibile che garantisce l'integrità dell'indirizzo. |
| **Codice di tipo** | Numero in ogni voce che definisce il tipo di ricevitore nel payload. |
| **Malleabilità** | Modifica non autorizzata dei byte dell'indirizzo senza che venga rilevata. |

Vedi anche: [Chiavi di visualizzazione](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Cosa può vedere un esploratore di blocchi su Zcash](/zcash-tech/what-a-block-explorer-can-see)