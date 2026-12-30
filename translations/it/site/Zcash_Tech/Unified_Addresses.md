[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Convalida degli indirizzi unificati (ZIP 316)

## In breve

- Un indirizzo unificato (UA) è un'unica stringa che contiene uno o più receiver: trasparenti, Sapling o Orchard.
- La decodifica prevede quattro passaggi: Bech32m, F4Jumble inverso, controllo del padding e parsing dei receiver.
- Una stringa che si decodifica può comunque non essere valida. ZIP 316 elenca le regole che ogni consumer deve applicare.
- Gli indirizzi che iniziano con `u1` seguono Revision 0 di ZIP 316, che è Active. Revision 2 aggiunge i prefissi `zu` e `tu` ed è ancora una Draft a dicembre 2026.
- Non esiste un tipo di receiver Ironwood. Da NU6.3, i portafogli inviano i pagamenti destinati a un receiver Orchard alla pool Ironwood.

## Spiegazione di base

Questa è una guida didattica. Non include un decoder né una libreria per i pagamenti. Per qualsiasi cosa che gestisca fondi reali, segui [ZIP 316](https://zips.z.cash/zip-0316) e usa le implementazioni mantenute indicate qui sotto.

### Perché decodificare Bech32m non basta

Un UA è scritto in Bech32m, ma i byte al suo interno sono rimescolati. Prima della codifica, ZIP 316 applica all'intero payload una trasformazione reversibile chiamata **F4Jumble**. Qualsiasi modifica al payload influisce su tutto il payload.

Questa protezione contrasta due attacchi. Nel primo, un aggressore crea un indirizzo che corrisponde al tuo nei caratteri iniziali e finali. Nel secondo, un aggressore modifica il tuo indirizzo in modo che si decodifichi comunque, ma perda il receiver schermato. F4Jumble rende entrambi gli attacchi molto più costosi.

La protezione funziona solo se il tuo software esegue ogni passaggio e controllo della decodifica.

### Passaggio 1: decodifica Bech32m e controllo della rete

- Leggi la parte leggibile dall'uomo (HRP), il testo prima dell'ultimo `1`. Per Revision 0, è `u` su Mainnet e `utest` su Testnet. Gli indirizzi Mainnet iniziano con `u1`.
- Verifica il checksum Bech32m. Rifiuta le stringhe il cui checksum è valido solo come Bech32.
- Rifiuta le stringhe che mescolano lettere maiuscole e minuscole.
- Disattiva il limite di 90 caratteri dello standard Bech32 originale, perché gli UA di solito sono più lunghi.
- Converti i valori a 5 bit in byte a 8 bit. Gli eventuali bit rimanenti devono essere zero, e non possono essere più di quattro.

### Passaggio 2: inverti F4Jumble

F4Jumble è una costruzione di Feistel a 4 round basata sulla funzione hash BLAKE2b.

- **Lunghezza dell'input:** ZIP 316 accetta da 38 a 4.194.368 byte. Revision 0 inizialmente fissava il minimo a 48 byte; entrambi i valori minimi sono ammessi per un indirizzo Revision 0.
- **Suddivisione:** la parte sinistra è di `min(64, floor(length / 2))` byte; la parte destra è costituita dai byte rimanenti.
- **Funzioni hash:** G e H usano i prefissi di personalizzazione `UA_F4Jumble_G` e `UA_F4Jumble_H`, seguiti dal numero del round e, per G, da un contatore dei blocchi.
- **Ordine:** la codifica esegue G(0), H(0), G(1), H(1). La decodifica esegue H(1), G(1), H(0), G(0).

### Passaggio 3: controlla e rimuovi il padding

Prima di rimescolare i byte, l'encoder ne aggiunge 16 alla fine: l'HRP in ASCII minuscolo, completato con byte zero.

- Confronta gli ultimi 16 byte con il padding previsto per l'HRP del passaggio 1.
- Se non corrispondono, rifiuta l'indirizzo; se corrispondono, rimuovili.

### Passaggio 4: analizza gli elementi

I byte rimanenti sono un elenco di elementi `(typecode, length, content)`. Il typecode e la lunghezza sono interi compactSize che per i valori piccoli occupano un byte. Entrambi devono essere al massimo `0x2000000`. Rifiuta i valori più grandi.

| Typecode | Receiver | Lunghezza del contenuto |
|---|---|---|
| `0x00` | Trasparente (P2PKH) | 20 byte |
| `0x01` | Trasparente (P2SH) | 20 byte |
| `0x02` | Sapling | 43 byte |
| `0x03` | Orchard | 43 byte |

Controlla che la lunghezza di ogni receiver riconosciuto corrisponda a quella indicata nella tabella. Rifiuta gli elementi troncati e i byte extra alla fine.

### A quale receiver inviare il pagamento

Il mittente deve usare il tipo di receiver preferito più avanzato che supporta: Orchard, poi Sapling, infine quello trasparente. ZIP 316 non consente agli utenti di modificare quest'ordine, tranne che negli esperimenti a cui hanno scelto di partecipare.

Due aggiornamenti di rete modificano ciò che succede in seguito:

- **NU6.3 (28 luglio 2026).** Un pagamento a un receiver Orchard esterno deve andare alla pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). Il formato dell'indirizzo non è cambiato.
- **NU8 (17 dicembre 2026).** Non può entrare nuovo valore nella pool Sapling, quindi i portafogli possono finanziare un output Sapling solo con note Sapling. I portafogli dovrebbero anche smettere di inserire receiver Sapling nei nuovi UA ([ZIP 219](https://zips.z.cash/zip-0219)).

### Regole di rifiuto per gli indirizzi `u1`

Rifiuta l'intero indirizzo se si verifica una qualsiasi delle condizioni seguenti:

- **Nessun receiver schermato.** Un indirizzo Revision 0 deve avere almeno un receiver Sapling o Orchard. Un elemento non riconosciuto non conta.
- **Typecode duplicati.** Ogni typecode può comparire una sola volta.
- **Ordine errato.** Gli elementi devono essere ordinati per typecode crescente.
- **Due receiver trasparenti.** Un indirizzo può contenere P2PKH o P2SH, ma non entrambi.
- **Contenuto non valido.** Ogni receiver riconosciuto deve essere valido secondo le proprie regole di codifica.
- **Struttura non valida.** Questo comprende padding errato, lunghezza errata, elementi troncati e byte finali in eccesso.
- **Un typecode MUST-understand.** In un indirizzo Revision 0 non sono consentiti elementi da `0xE0` a `0xFC`, anche se il tuo software ne conosce il significato.

Ignora gli altri elementi che non riconosci. Questa regola consente ai portafogli meno recenti di leggere indirizzi contenenti tipi di receiver più nuovi.

### Elementi di metadati

I typecode da `0xC0` a `0xFC` sono riservati ai metadati, cioè informazioni che non sono un receiver. Il mittente non deve mai scegliere un elemento di metadati come destinazione del pagamento.

| Typecode | Significato | Cosa fare in un indirizzo |
|---|---|---|
| `0xC0` | Altezza di compleanno, solo per le chiavi di visualizzazione | Ignora |
| `0xC1`, `0xC2` | Dati per la derivazione delle chiavi, solo per le chiavi di visualizzazione complete | Ignora |
| Da `0xC3` a `0xDF` | Non assegnati | Ignora |
| `0xE0` | Altezza di scadenza dell'indirizzo | Solo Revision 2: applicala o rifiuta l'indirizzo |
| `0xE1` | Ora di scadenza dell'indirizzo | Solo Revision 2: applicala o rifiuta l'indirizzo |
| `0xE2` | Mappatura degli indici post-quantum, solo per le chiavi di visualizzazione | Non consentito negli indirizzi |
| Da `0xE3` a `0xFC` | Non assegnati | Rifiuta l'indirizzo |

### Cosa cambia Revision 2

Revision 2 di ZIP 316 è una Draft, quindi i dettagli possono cambiare. Revision 1 è stata ritirata.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Prefisso Mainnet | `u1` | `zu1` | `tu1` |
| Receiver trasparenti | Facoltativi | Non consentiti | Consentiti |
| Receiver schermato richiesto | Sì | In pratica, sì | No |
| Metadati di scadenza | Non consentiti | Consentiti | Consentiti |

I nuovi prefissi consentono di capire dalle prime lettere se un indirizzo può ricevere fondi trasparenti.

NU8 ha inoltre introdotto output trasparenti protetti da firme post-quantum (PQ). [ZIP 273](https://zips.z.cash/zip-0273), anch'essa una Draft, assegna loro provvisoriamente il typecode receiver `0x04`, con un contenuto di 33 byte. I producer possono inserirlo solo in un indirizzo `tu`, da solo o insieme a un receiver Orchard. Per gli indirizzi a soglia (multifirma) ZIP 48, il receiver PQ deve essere l'unico receiver.

### Consigli per gli sviluppatori

- **Usa librerie mantenute per i fondi reali.** Per un'app web, valuta la compilazione della crate Rust `zcash_address` in WebAssembly invece di scrivere un decoder in JavaScript.
- **Confronta i receiver decodificati.** Due stringhe UA diverse possono condividere un receiver, quindi confrontare solo le stringhe può non rilevare una corrispondenza.
- **Mostra una parte sufficiente dell'indirizzo.** Se abbrevi un UA sullo schermo, ZIP 316 richiede almeno i primi 20 caratteri.
- **Esegui i test con i vettori ufficiali.** Considera un parser che hai scritto tu un progetto di studio finché non li supera.

### Glossario

| Termine | Significato |
|---|---|
| Unified address (UA) | Un'unica stringa di indirizzo che contiene uno o più receiver |
| Receiver | I dati necessari per pagare qualcuno con un protocollo specifico |
| Item | Una voce di un UA: un receiver o un elemento di metadati |
| Typecode | Il numero che identifica il tipo di un elemento |
| Consumer | Software che legge un indirizzo, come un portafoglio mittente |
| Producer | Software che crea un indirizzo |
| HRP | Parte leggibile dall'uomo, il prefisso che indica il tipo di indirizzo e la rete |
| Bech32m | La codifica testuale usata per le stringhe UA |
| F4Jumble | Il passaggio reversibile di rimescolamento che protegge un UA dalle manomissioni |
| Malleability | La possibilità di modificare un indirizzo e trasformarlo in un altro indirizzo valido senza le chiavi del proprietario |

## Esempio visivo / analogia

Immagina un UA come una busta sigillata con dentro diverse schede etichettate. Ogni scheda rappresenta un modo diverso per pagare la stessa persona.

Per usarlo, apri la busta (Bech32m), rimetti in ordine il contenuto rimescolato (F4Jumble), controlli il sigillo (il padding) e leggi le schede (i receiver). Se il sigillo è rotto o una scheda compare due volte, rifiuta l'intera busta.

## Errori comuni

- **Fermarsi dopo Bech32m.** Un checksum valido non dice nulla sui receiver contenuti nell'indirizzo.
- **Confondere l'ordine dei typecode con l'ordine di pagamento.** Gli elementi sono memorizzati dal typecode più basso a quello più alto. La preferenza di pagamento è un elenco separato che inizia con Orchard.
- **Cercare un receiver Ironwood.** Il receiver Orchard (`0x03`) copre entrambe le pool perché un receiver appartiene al protocollo.
- **Applicare le regole di Revision 2 a un indirizzo `u1`.** I metadati di scadenza sono validi solo con i prefissi `zu` e `tu`.

## Risorse

- [ZIP 316: indirizzi unificati e chiavi di visualizzazione unificate](https://zips.z.cash/zip-0316)
- La crate [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) e i suoi [vettori di test per gli indirizzi unificati](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- La crate [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) e i suoi [vettori di test](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: conseguenze di NU6.3 per i portafogli](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: disabilitazione dell'aggiunta di nuovo valore alla pool di valore chain Sapling](https://zips.z.cash/zip-0219) (Draft, attiva su Mainnet da NU8)
- [ZIP 273: protocollo trasparente post-quantum](https://zips.z.cash/zip-0273) (Draft, attivo su Mainnet da NU8)

## Pagine correlate

- [Indirizzi unificati](/using-zcash/unified-addresses): la guida per gli utenti, senza i dettagli sulla codifica.
- [Zcash indirizzi](/zero-to-zero-knowledge/zcash-addresses): un'introduzione ai tipi di indirizzo per principianti.
- [Visualizzazione degli indirizzi Zcash](/guides/visualizing-zcash-addresses): UA di esempio con receiver diversi.
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys): le chiavi che condividono la codifica ZIP 316.
- [Orchard](/zcash-tech/orchard): il protocollo alla base del receiver `0x03`.
- [Ironwood](/zcash-tech/ironwood): la pool che ora riceve quei pagamenti.
- [NU8](/zcash-tech/nu8): l'aggiornamento che ha impedito l'ingresso di nuovo valore in Sapling.
