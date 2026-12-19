# Zero to Zero Knowledge: Frasi mnemoniche di recupero

**Serie:** [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Una frase mnemonica di recupero, detta anche frase di recupero, è un elenco di parole che codifica il segreto da cui un wallet ricava tutte le sue chiavi. Chiunque possieda la frase controlla i fondi, ed è per questo che costituisce il fondamento della custodia autonoma. Questa pagina spiega come viene generata una frase, come diventa chiavi e indirizzi e come conservarla in sicurezza.

## Cos’è una frase di recupero

La maggior parte dei wallet segue lo standard **BIP-39**. Una frase parte da dati casuali, chiamati entropia. Più entropia significa una frase più sicura:

| Entropia | Checksum | Parole |
|---|---|---|
| 128 bit | 4 bit | 12 |
| 256 bit | 8 bit | 24 |

BIP-39 definisce anche lunghezze intermedie. Molti wallet Zcash usano 24 parole; controlla il tuo wallet per sapere quale lunghezza ha generato.

## Come viene generata una frase di 12 parole

1. **Generare l’entropia.** Il wallet produce 128 bit da una sorgente casuale sicura.
2. **Aggiungere un checksum.** Calcola l’hash dell’entropia con SHA-256 e aggiunge i primi 4 bit dell’hash. Il checksum consente al wallet di rilevare la maggior parte degli errori di digitazione durante il ripristino.
3. **Dividere in gruppi da 11 bit.** I 132 bit (128 + 4) vengono divisi in dodici gruppi da 11 bit.
4. **Associare le parole.** Ogni gruppo è un numero da 0 a 2047, che seleziona una parola dalla lista di parole BIP-39, composta esattamente da 2.048 parole. Esistono liste di parole in diverse lingue.

Il risultato è una frase leggibile che può essere trascritta e reinserita.

## Dalla frase al seed e poi agli indirizzi

1. **Dalla frase al seed.** BIP-39 trasforma la frase in un seed da 64 byte (512 bit) con PBKDF2 (HMAC-SHA512, 2.048 iterazioni). È possibile aggiungere una passphrase facoltativa; una passphrase diversa genera un wallet completamente diverso.
2. **Dal seed alla chiave master.** Per Zcash, ZIP 32 ricava dal seed una chiave master e un codice di catena usando BLAKE2b. Il codice di catena consente al wallet di ricavare chiavi figlie in una gerarchia.
3. **Dalle chiavi agli indirizzi.** Da ogni chiave di spesa, un wallet ricava le chiavi di visualizzazione corrispondenti e tutti gli indirizzi di pagamento necessari.

La generazione delle chiavi è deterministica: la stessa frase produce sempre le stesse chiavi, nello stesso ordine. Questo rende possibile il ripristino su qualsiasi wallet compatibile.

## Funzionalità specifiche di Zcash

ZIP 32 definisce la derivazione gerarchica delle chiavi per i pool schermati di Zcash. Poiché le chiavi vengono derivate in un albero, è possibile delegare separatamente l’autorità di **visualizzazione** e quella di **spesa** per una parte dell’albero senza esporre il seed master. Da una chiave di spesa, il wallet ricava:

- una **chiave di visualizzazione completa**, che consente di vedere le transazioni in entrata e in uscita;
- una **chiave di visualizzazione in entrata**, che consente di vedere solo le transazioni in entrata;
- un insieme di **indirizzi di pagamento** per i pool Sapling e Orchard.

I wallet ricavano anche indirizzi *interni* per le proprie operazioni, come ricevere il resto o schermare automaticamente i fondi trasparenti, separati dagli indirizzi che fornisci ai mittenti.

## Altezza di creazione del wallet

Un wallet Zcash deve eseguire la scansione della blockchain per trovare le tue note. L’**altezza di creazione** è il blocco in cui è stato creato il wallet. Conservala insieme alla frase: ripristinando il wallet con l’altezza corretta si evita di scansionare l’intera catena, mentre un’altezza troppo recente può far perdere dei fondi.

## Conservare una frase di recupero in sicurezza

- **Trascrivila su carta o metallo** e conservala offline, in più di un luogo sicuro.
- **Non condividerla mai**, non inserirla in un sito web e non inviarla in un messaggio. Nessun team di un wallet o addetto all’assistenza ne ha bisogno.
- **Non conservarla mai** in una foto, in un’app per le note o nell’archiviazione cloud.
- **Verifica il backup** ripristinandolo su un nuovo wallet con una piccola somma prima di farci affidamento.
- **Proteggi la passphrase** separatamente, se ne usi una; perderla significa perdere i fondi.

## Approfondimenti

- [ZIP 32: Portafogli deterministici gerarchici schermati](https://zips.z.cash/zip-0032)
- [Specifiche del protocollo Zcash](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Codice mnemonico per la generazione di chiavi deterministiche](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Recupero dei fondi](/using-zcash/recovering-funds)
- [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa