# Zero to Zero Knowledge: Transazioni trasparenti e schermate e indirizzi unificati

**Serie:** [Da zero alla conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash ha due tipi di transazioni, trasparenti e schermate, e un modo per combinarne gli indirizzi: l’indirizzo unificato. Questa pagina spiega la differenza, come viene creato un indirizzo unificato e cosa cercare in un portafoglio.

## Transazioni trasparenti e schermate

| | Trasparente | Schermata |
|---|---|---|
| Indirizzi | Indirizzi t (Base58Check) | Indirizzi per un pool schermato (Sapling, Orchard e i pool successivi) |
| Cosa è pubblico | Mittente, destinatario e importo, come in Bitcoin | Nulla oltre alla prova che la transazione è valida |
| Come funziona la privacy | Nessuna | Prove a conoscenza zero |

Per «transazione schermata» si intende qualsiasi transazione i cui indirizzi appartengono a un pool schermato. Il trasferimento di valore tra pool può rivelare l’importo a un osservatore esterno, motivo per cui i saldi dei pool vengono monitorati (vedi [Il tornello](/zcash-tech/the-turnstile)).

## Tipi di indirizzo

| Tipo | Codifica | Note |
|---|---|---|
| Trasparente | Base58Check | Pubblico, come Bitcoin |
| Sapling | Bech32 | Schermato |
| Indirizzo unificato (UA) | Bech32m | Raggruppa più destinatari in un unico indirizzo |

Ogni tipo è più lungo del precedente, quindi anche i codici QR diventano più grandi.

## Come funziona un indirizzo unificato

Un UA è un singolo indirizzo che contiene un destinatario per ogni pool supportato dal proprietario. Il portafoglio del mittente sceglie il destinatario migliore che può usare, quindi il mittente non deve scegliere un pool.

Dietro le quinte (ZIP 316):

- Ogni destinatario è codificato come **typecode**, **lunghezza** e **dati dell’indirizzo**.
- I typecode sono: `0x00` trasparente (P2PKH), `0x01` trasparente (P2SH), `0x02` Sapling, `0x03` Orchard.
- I destinatari vengono uniti e poi codificati con Bech32m.
- Un UA deve contenere almeno un destinatario schermato, quindi la privacy è sempre disponibile. Gli indirizzi Sprout non possono far parte di un UA.

Specifiche complete: [ZIP 316: Indirizzi unificati](https://zips.z.cash/zip-0316). Vedi anche [Indirizzi unificati](/zcash-tech/unified-addresses).

## Perché gli indirizzi unificati sono importanti

- **Più semplici per gli exchange e gli esercenti.** Un solo indirizzo può ricevere depositi schermati in modo sicuro, senza flussi separati per ogni pool.
- **Pronti per il futuro.** È possibile aggiungere nuovi pool come nuovi destinatari senza compromettere i portafogli esistenti o rendere non validi gli indirizzi già in uso.
- **Schermati per impostazione predefinita.** Poiché ogni UA contiene un destinatario schermato, usarne uno sposta il valore verso i pool schermati.

## Orchard e le Actions

Il pool Orchard ha introdotto le **Actions**. Un’Action unisce in un unico impegno di valore ciò che Sapling gestiva come uno Spend e un Output separati. Ne derivano due vantaggi:

- Tutte le Actions di una transazione condividono un **unico anchor**, riducendo la fuga di metadati.
- La struttura unificata consente di ottimizzare il sistema di prove Halo 2.

Daira-Emma Hopwood spiega le posizioni degli Anchor in [Spiegare la sicurezza di Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Dall’aggiornamento NU6.3, il pool Orchard è chiuso ai nuovi flussi in entrata e i portafogli possono spostare fondi nel pool Ironwood. Per conoscere lo stato di ciascun pool, vedi [Pool schermati](/using-zcash/shielded-pools).

## Bilancio di valore e privacy

In alcuni casi, come una transazione tra pool, l’importo può essere visibile a un osservatore esterno. Ogni pool ha un bilancio di valore, basato su impegni omomorfici, che dimostra il valore totale nel pool e impedisce la contraffazione. Vedi [ZIP 209: Vietare i saldi fuori intervallo del pool di valore della catena](https://zips.z.cash/zip-0209).

## Scelta di un portafoglio

Preferisci un portafoglio mantenuto che mostri cosa rivelerà una transazione prima che tu la invii. Il confronto tra portafogli nella pagina [Portafogli](/wallets) indica quali portafogli sono mantenuti e quali supportano i pool più recenti. I portafogli che non sono più mantenuti non possono seguire gli aggiornamenti della rete e non dovrebbero essere usati per nuovi fondi.

## Approfondimenti

- [Indirizzi unificati](/zcash-tech/unified-addresses)
- [Pool schermati](/using-zcash/shielded-pools)
- [Da zero a conoscenza zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa