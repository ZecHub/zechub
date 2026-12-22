# Zero to Zero Knowledge: transazioni trasparenti e schermate e indirizzi unificati

**Serie:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash ha due tipi di transazioni, trasparenti e schermate, e un modo per combinare i relativi indirizzi: l'indirizzo unificato. Questa pagina spiega la differenza, come viene creato un indirizzo unificato e cosa cercare in un portafoglio.

## Transazioni trasparenti e schermate

| | Trasparenti | Schermate |
|---|---|---|
| Indirizzi | indirizzi t (Base58Check) | Indirizzi per una pool schermata (Sapling, Orchard e le pool successive) |
| Dati pubblici | Mittente, destinatario e importo, come in Bitcoin | Nulla oltre alla prova che la transazione è valida |
| Come funziona la privacy | Nessuna | Prove a conoscenza zero |

"Transazione schermata" indica qualsiasi transazione i cui indirizzi appartengono a una pool schermata. Spostare valore tra pool può rivelare l'importo a un osservatore esterno, per questo si tiene traccia dei saldi delle pool (vedi [Il turnstile](/zcash-tech/the-turnstile)).

## Tipi di indirizzi

| Tipo | Codifica | Note |
|---|---|---|
| Trasparente | Base58Check | Pubblico, come in Bitcoin |
| Sapling | Bech32 | Schermato |
| Indirizzo unificato (UA) | Bech32m | Raggruppa più destinatari in un unico indirizzo |

Ogni tipo è più lungo del precedente, quindi anche i codici QR diventano più grandi.

## Come funziona un indirizzo unificato

Un UA è un singolo indirizzo che contiene un destinatario per ogni pool supportata dal proprietario. Il portafoglio del mittente sceglie il destinatario migliore che può usare, così il mittente non deve scegliere una pool.

Dietro le quinte (ZIP 316):

- Ogni destinatario è codificato come **codice di tipo**, **lunghezza** e **dati dell'indirizzo**.
- I codici di tipo sono: `0x00` trasparente (P2PKH), `0x01` trasparente (P2SH), `0x02` Sapling, `0x03` Orchard.
- I destinatari vengono concatenati e poi codificati con Bech32m.
- Un UA deve contenere almeno un destinatario schermato, così la privacy è sempre disponibile. Gli indirizzi Sprout non possono far parte di un UA.

Specifiche complete: [ZIP 316: indirizzi unificati](https://zips.z.cash/zip-0316). Vedi anche [Indirizzi unificati](/zcash-tech/unified-addresses).

## Perché gli indirizzi unificati sono importanti

- **Più semplici per gli exchange e gli esercenti.** Un solo indirizzo può accettare in sicurezza depositi schermati senza flussi separati per ogni pool.
- **Pronti per il futuro.** Si possono aggiungere nuove pool come nuovi destinatari senza compromettere i portafogli esistenti o invalidare gli indirizzi già in uso.
- **Schermati per impostazione predefinita.** Poiché ogni UA contiene un destinatario schermato, usarne uno sposta il valore verso le pool schermate.

## Orchard e Actions

La pool Orchard ha introdotto le **Actions**. Una Action unisce in un unico commitment di valore ciò che Sapling gestiva separatamente come Spend e Output. Ne derivano due vantaggi:

- Tutte le Actions in una transazione condividono un **unico anchor**, riducendo la fuga di metadati.
- La struttura unificata permette di ottimizzare il sistema di prove Halo 2.

Daira-Emma Hopwood spiega le posizioni degli anchor in [Spiegazione della sicurezza di Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Dall'aggiornamento NU6.3, la pool Orchard è chiusa ai nuovi flussi in entrata e i portafogli possono spostare i fondi nella pool Ironwood. Per lo stato di ciascuna pool, vedi [Pool schermate](/using-zcash/shielded-pools).

## Bilancio del valore e privacy

In alcuni casi, ad esempio in una transazione tra pool, l'importo può essere visibile a un osservatore esterno. Ogni pool ha un bilancio del valore, basato su commitment omomorfici, che dimostra il valore totale nella pool e impedisce la contraffazione. Vedi [ZIP 209: vietare i bilanci fuori intervallo dei valori delle pool chain](https://zips.z.cash/zip-0209).

## Scegliere un portafoglio

Preferisci un portafoglio mantenuto che mostri cosa rivelerà una transazione prima di inviarla. Il confronto tra portafogli nella pagina [Portafogli](/wallets) elenca quali portafogli sono mantenuti e quali supportano le pool più recenti. I portafogli non più mantenuti non possono seguire gli aggiornamenti di rete e non dovresti usarli per nuovi fondi.

## Approfondimenti

- [Indirizzi unificati](/zcash-tech/unified-addresses)
- [Pool schermate](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
