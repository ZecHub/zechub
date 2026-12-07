# Zero to Zero Knowledge: Funzioni hash

**Serie:** [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Questa serie illustra gli elementi fondamentali alla base dei protocolli che tutelano la privacy. La parte 1 tratta la funzione hash, uno strumento fondamentale della crittografia che le blockchain usano per collegare i blocchi, creare commitment sui dati e derivare chiavi. Le pagine successive della serie si basano sulle proprietà descritte qui.

## Cosa fa una funzione hash

Una funzione hash prende un input di lunghezza qualsiasi e produce un output di lunghezza fissa.

| Termine | Significato |
|---|---|
| Messaggio | L'input di cui calcolare l'hash |
| Funzione hash | L'algoritmo che elabora l'input |
| Valore hash (digest) | L'output di lunghezza fissa |

Basta cambiare un carattere dell'input perché l'output cambi completamente. Puoi verificarlo con un [strumento hash online](https://cryptii.com/pipes/hash-function): inserisci un testo qualsiasi e confronta l'output di algoritmi diversi.

## Proprietà di una funzione hash crittografica

| Proprietà | Significato |
|---|---|
| Deterministica | Lo stesso input produce sempre lo stesso output |
| Resistente alla preimmagine (a senso unico) | Dato un valore hash, è impossibile trovare un input che lo produca |
| Resistente alla seconda preimmagine | Dato un input, è impossibile trovare un input diverso con lo stesso hash |
| Resistente alle collisioni | È impossibile trovare due input qualsiasi diversi con lo stesso hash |

Le funzioni hash reali vengono valutate in base a queste proprietà. Se nella pratica una funzione ne perde una, non dovrebbe essere usata per la sicurezza.

## Funzioni hash comuni

| Funzione | Note |
|---|---|
| SHA-256 (famiglia SHA-2) | Usata da Bitcoin; ampiamente diffusa |
| SHA-3 (Keccak) | Il più recente standard NIST, costruito in modo diverso da SHA-2 |
| BLAKE2b | Veloce e sicura. Zcash la usa, ad esempio per la derivazione delle chiavi [ZIP 32](https://zips.z.cash/zip-0032) e gli identificativi delle transazioni [ZIP 244](https://zips.z.cash/zip-0244). Vedi [blake2.net](https://www.blake2.net) |
| MD5 | **Non sicura.** Esistono collisioni pratiche, quindi non deve essere usata per la sicurezza. Sopravvive solo come checksum rapido non destinato alla sicurezza |

## Dove si usano le funzioni hash

### Verifiche di integrità

Un checksum permette di confermare che un file non sia stato alterato o danneggiato. Quando scarichi il software di un wallet, confrontando l'hash pubblicato con quello del tuo file puoi verificare se corrispondono.

### Alberi Merkle

Un albero Merkle (hash) assegna a ogni foglia l'hash di un blocco di dati e a ogni ramo l'hash dei suoi nodi figli. La radice è un commitment breve di tutti i dati: si può dimostrare che una foglia ne fa parte con un breve percorso di hash. Gli alberi Merkle permettono ai peer di una rete di verificare che i dati ricevuti non siano stati alterati.

### L'albero dei commitment delle note Zcash

I pool schermati conservano i commitment delle loro note in un albero Merkle. Chi effettua una spesa dimostra, con una prova a conoscenza zero, che la propria nota è una foglia dell'albero senza rivelare quale. L'albero è costruito usando hash progettati per essere efficienti da verificare all'interno delle prove: hash Pedersen in Sapling e Sinsemilla in Orchard. La privacy deriva dai commitment e dalla prova; l'albero è ciò rispetto a cui viene verificata la prova.

### Hash dei blocchi

Nelle blockchain di tipo Bitcoin, l'intestazione di ogni blocco contiene l'hash del blocco precedente, la radice Merkle delle transazioni del blocco, un timestamp, il target di difficoltà e un nonce. L'intestazione viene sottoposta a double SHA-256. La modifica di un qualsiasi blocco precedente cambierebbe tutti gli hash successivi, ed è questo che rende la blockchain di fatto immutabile.

### Prodi di lavoro: Equihash

Il mining di Zcash usa Equihash, un algoritmo di proof-of-work memory-hard basato sul problema generalizzato dei compleanni. Vedi [Equihash: prova di lavoro asimmetrica basata sul problema generalizzato dei compleanni](https://eprint.iacr.org/2015/946).

## Approfondimenti

- [Funzione hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Da zero a conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa