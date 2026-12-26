# Zero to Zero Knowledge: Frasi mnemoniche

**Serie:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Una frase mnemonica, chiamata anche frase di recupero, è un elenco di parole che codifica il segreto da cui un portafoglio ricava tutte le sue chiavi. Chiunque possieda la frase controlla i fondi, perciò è il fondamento dell'autocustodia. Questa pagina spiega come viene generata una frase, come diventa chiavi e indirizzi e come conservarla in sicurezza.

## Cos'è una frase mnemonica

La maggior parte dei portafogli segue lo standard **BIP-39**. Una frase parte da dati casuali, chiamati entropia. Più entropia c'è, più la frase è sicura:

| Entropia | Checksum | Parole |
|---|---|---|
| 128 bit | 4 bit | 12 |
| 256 bit | 8 bit | 24 |

BIP-39 definisce anche lunghezze intermedie. Molti portafogli Zcash usano 24 parole; controlla il tuo portafoglio per vedere quale lunghezza ha generato.

## Come viene generata una frase di 12 parole

1. **Genera l'entropia.** Il portafoglio produce 128 bit da una fonte casuale sicura.
2. **Aggiungi un checksum.** Calcola l'hash dell'entropia con SHA-256 e aggiunge i primi 4 bit dell'hash. Il checksum consente al portafoglio di rilevare la maggior parte degli errori di digitazione durante il ripristino.
3. **Dividi in gruppi di 11 bit.** I 132 bit (128 + 4) vengono divisi in dodici gruppi da 11 bit.
4. **Associa le parole.** Ogni gruppo è un numero da 0 a 2047, che seleziona una parola dall'elenco BIP-39 composto esattamente da 2.048 parole. Gli elenchi di parole sono disponibili in diverse lingue.

Il risultato è una frase leggibile che puoi trascrivere e reinserire.

## Dalla frase al seed e agli indirizzi

1. **Dalla frase al seed.** BIP-39 trasforma la frase in un seed di 64 byte (512 bit) con PBKDF2 (HMAC-SHA512, 2.048 iterazioni). È possibile aggiungere una passphrase; una passphrase diversa produce un portafoglio completamente diverso.
2. **Dal seed alla chiave master.** Per Zcash, ZIP 32 deriva dal seed una chiave master e un codice chain usando BLAKE2b. Il codice chain consente al portafoglio di derivare chiavi figlie in una gerarchia.
3. **Dalle chiavi agli indirizzi.** Da ogni chiave di spesa, un portafoglio ricava le chiavi di visualizzazione corrispondenti e tutti gli indirizzi di pagamento necessari.

La generazione delle chiavi è deterministica: la stessa frase produce sempre le stesse chiavi, nello stesso ordine. È questo che rende possibile il ripristino su qualsiasi portafoglio compatibile.

## Funzionalità specifiche di Zcash

ZIP 32 definisce la derivazione gerarchica delle chiavi per le pool schermate di Zcash. Poiché le chiavi vengono derivate in un albero, l'autorità di **visualizzazione** e di **spesa** può essere delegata separatamente per una parte dell'albero senza esporre il seed master. Da una chiave di spesa, il portafoglio ricava:

- una **Full Viewing Key**, che permette di vedere le transazioni in entrata e in uscita,
- una **Incoming Viewing Key**, che permette di vedere solo le transazioni in entrata,
- un insieme di **indirizzi di pagamento** per le pool Sapling e Orchard.

I portafogli ricavano anche indirizzi *interni* per le proprie operazioni, ad esempio per ricevere il resto o schermare automaticamente fondi trasparenti, distinti dagli indirizzi che dai ai mittenti.

## Data di creazione del portafoglio

Un portafoglio Zcash deve scansionare la blockchain per trovare le tue note. L'**altezza di creazione** è il blocco in cui è stato creato il portafoglio. Conservala insieme alla frase: ripristinare il portafoglio con la data corretta evita di scansionare l'intera chain, mentre una data troppo recente può far perdere dei fondi.

## Come conservare una frase mnemonica in sicurezza

- **Scrivila su carta o metallo** e conservala offline, in più di un luogo sicuro.
- **Non condividerla mai**, non inserirla in un sito web e non inviarla in un messaggio. Nessun team di un portafoglio o addetto all'assistenza ne ha bisogno.
- **Non conservarla mai** in una foto, in un'app per le note o nel cloud.
- **Verifica la copia di backup** ripristinandola su un nuovo portafoglio con una piccola somma prima di farci affidamento.
- **Proteggi la passphrase** separatamente, se ne usi una; perderla significa perdere i fondi.

## Approfondimenti

- [ZIP 32: portafogli deterministici gerarchici schermati](https://zips.z.cash/zip-0032)
- [Zcash Specifica del protocollo](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: codice mnemonico per generare chiavi deterministiche](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Recuperare i fondi](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): l'intera serie
