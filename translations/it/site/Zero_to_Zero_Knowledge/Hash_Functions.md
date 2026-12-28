# Zero to Zero Knowledge: Funzioni hash

**Serie:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Questa serie presenta gli elementi fondamentali alla base dei protocolli che preservano la privacy. La parte 1 tratta la funzione hash, uno strumento di base della crittografia che le blockchain usano per collegare i blocchi, creare commitment sui dati e derivare chiavi. Le pagine successive della serie si basano sulle proprietà descritte qui.

## Cosa fa una funzione hash

Una funzione hash prende un input di qualsiasi lunghezza e produce un output di lunghezza fissa.

| Termine | Significato |
|---|---|
| Messaggio | L'input da sottoporre a hash |
| Funzione hash | L'algoritmo che elabora l'input |
| Valore hash (digest) | L'output di lunghezza fissa |

Basta cambiare un carattere dell'input perché l'output cambi completamente. Puoi provare con uno [strumento hash online](https://cryptii.com/pipes/hash-function): inserisci un testo qualsiasi e confronta l'output di algoritmi diversi.

## Proprietà di una funzione hash crittografica

| Proprietà | Significato |
|---|---|
| Deterministica | Lo stesso input produce sempre lo stesso output |
| Resistente alla preimmagine (a senso unico) | Dato un valore hash, è impossibile trovare un input che lo produca |
| Resistente alla seconda preimmagine | Dato un input, è impossibile trovare un input diverso con lo stesso hash |
| Resistente alle collisioni | È impossibile trovare due input diversi con lo stesso hash |

Le funzioni hash reali vengono valutate in base a queste proprietà. Se nell'uso pratico una funzione perde una di esse, non dovrebbe essere usata per la sicurezza.

## Funzioni hash comuni

| Funzione | Note |
|---|---|
| SHA-256 (famiglia SHA-2) | Usata da Bitcoin; ampiamente diffusa |
| SHA-3 (Keccak) | Il più recente standard NIST, costruito in modo diverso da SHA-2 |
| BLAKE2b | Veloce e sicura. Zcash la usa, per esempio nella derivazione delle chiavi [ZIP 32](https://zips.z.cash/zip-0032) e negli identificativi delle transazioni [ZIP 244](https://zips.z.cash/zip-0244). Consulta [blake2.net](https://www.blake2.net) |
| MD5 | **Non sicura.** Esistono collisioni pratiche, quindi non deve essere usata per la sicurezza. Sopravvive solo come checksum rapido non destinato alla sicurezza |

## Dove si usano le funzioni hash

### Controlli di integrità

Un checksum ti permette di verificare che un file non sia stato modificato o danneggiato. Quando scarichi il software di un portafoglio, confrontare l'hash pubblicato con quello del tuo file ti mostra se coincidono.

### Alberi Merkle

Un albero Merkle (hash) assegna a ogni foglia l'hash di un blocco di dati e a ogni ramo l'hash dei suoi figli. La radice è un commitment breve su tutti i dati: puoi dimostrare che una qualsiasi foglia ne fa parte con un breve percorso di hash. Gli alberi Merkle permettono ai peer di una rete di verificare che i dati ricevuti non siano stati alterati.

### L'albero dei commitment delle note Zcash

Le pool schermate conservano i commitment delle loro note in un albero Merkle. Chi spende dimostra, con una prova a conoscenza zero, che la propria nota è una foglia dell'albero senza rivelare quale. L'albero è costruito con hash progettati per essere economici da verificare all'interno delle prove: hash Pedersen in Sapling e Sinsemilla in Orchard. La privacy deriva dai commitment e dalla prova; l'albero è il riferimento rispetto al quale si verifica la prova.

### Hash dei blocchi

Nelle chain in stile Bitcoin, l'intestazione di ogni blocco contiene l'hash del blocco precedente, la radice Merkle delle transazioni del blocco, un timestamp, il target di difficoltà e un nonce. L'intestazione viene sottoposta a doppio SHA-256. Modificare un blocco precedente cambierebbe ogni hash successivo, ed è questo che rende la chain immutabile nella pratica.

### Prova di lavoro: Equihash

Il mining di Zcash usa Equihash, un algoritmo di prova di lavoro ad alta intensità di memoria basato sul problema generalizzato del compleanno. Consulta [Equihash](/zcash-tech/equihash) per scoprire come funziona il rompicapo e come lo usa Zcash. Consulta [Equihash: Prova di lavoro asimmetrica basata sul problema generalizzato del compleanno](https://eprint.iacr.org/2015/946).

## Approfondimenti

- [Funzione hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
