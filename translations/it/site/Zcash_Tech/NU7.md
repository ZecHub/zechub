<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 è stata attivata su Zcash Mainnet al blocco 3,543,405 il November 6, 2026 (02:34 UTC; la sera del November 5 nei fusi orari degli Stati Uniti) ed è attiva da allora.

> **Resoconto storico.** Questa pagina descrive NU7 com’era al momento della sua attivazione, il November 6, 2026. Gli aggiornamenti successivi della rete potrebbero aver modificato queste regole. Per lo stato attuale, consulta [Aggiornamenti della rete](/start-here/network-upgrades).

NU7 è un Zcash [aggiornamento della rete](../start-here/network-upgrades), distribuito da [ZIP 259](https://zips.z.cash/zip-0259). Ha ridotto l’intervallo tra i blocchi da 75 secondi a 25 secondi, ha limitato il numero di azioni schermate contenute in un singolo blocco, ha iniziato a rimuovere dalla circolazione il 60% delle commissioni di transazione affinché possa essere riemesso ai miner in futuro e ha reso non valide le transazioni di versione 4, dismettendo così il vecchio pool Sprout. Non ha introdotto un nuovo formato di transazione. Il suo ID del ramo di consenso è `0x77190ad9`.

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 3,543,405 di Mainnet, November 6, 2026, 02:34 UTC. Testnet: blocco 4,465,026, October 4, 2026 |
| **Distribuito da** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID del ramo di consenso** | 77190ad9 |
| **Modifiche principali** | Blocchi da 25 secondi ([ZIP 218](https://zips.z.cash/zip-0218)), limiti alle azioni schermate, il Network Sustainability Mechanism ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transazioni di versione 4 non consentite ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Sussidio per blocco** | 0.52083333 ZEC per blocco, in calo da 1.5625. Vengono comunque emessi circa 1,800 ZEC al giorno |
| **Commissioni** | Il 60% delle commissioni di ogni blocco esce dalla circolazione e viene riemesso ai miner a partire dal blocco 8,939,664 (previsto intorno a February 2031) |
| **Sprout** | Non spendibile, perché solo le transazioni di versione 4 possono spenderlo |
| **Software** | Zebra 7.0.0 o versioni successive. Non esiste una release di zcashd con supporto a NU7 |

## Perché è importante

Prima di NU7, aspettavi in media 75 secondi per la prima conferma: troppo per una cassa, un deposito su un exchange o uno scambio cross-chain. NU7 ha ridotto l’attesa a circa 25 secondi senza emettere più ZEC: la ricompensa per blocco è stata ridotta a un terzo, quindi l’emissione giornaliera è rimasta invariata. È anche il primo aggiornamento che introduce un meccanismo pensato per finanziare la sicurezza della rete dopo la riduzione delle ricompense per blocco.

Se non conosci ancora Zcash, inizia con [Che cosa sono ZEC e Zcash?](../start-here/what-is-zec-and-zcash) e [Pool schermati](../using-zcash/shielded-pools), poi torna qui.
## Analogia visiva

Immagina la chain come una linea ferroviaria. Prima di NU7 partiva un treno ogni 75 secondi e poteva trasportare tanti passeggeri quanti ne entravano in 2 MB. NU7 fa partire un treno ogni 25 secondi, paga a ciascun macchinista un terzo della vecchia tariffa, così il totale giornaliero resta invariato, e pone un limite al numero di passeggeri più pesanti (azioni schermate) che possono salire su un treno, così nessun singolo treno richiede troppo tempo per essere verificato.

![NU7 in quattro pannelli: i blocchi sono tre volte più veloci e i nuovi ZEC al giorno restano invariati; il 60% delle commissioni confluisce in una riserva pubblica per le ricompense a partire dal 2031; il pool Sprout legacy del 2016 non può più essere speso; il 98,9% degli ZEC votanti ha scelto di mantenere i dimezzamenti](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Cosa è cambiato con NU7

### Intervallo target dei blocchi di 25 secondi (ZIP 218)

- L’algoritmo di adeguamento della difficoltà ora mira a un blocco ogni **25 secondi** invece che ogni 75, quindi i blocchi arrivano con una frequenza tre volte maggiore.
- Il sussidio per blocco è stato diviso per tre: **0.52083333 ZEC** per blocco nell’attuale periodo di halving (era 1.5625 ZEC). L’emissione giornaliera resta di circa 1,800 ZEC (3,456 blocchi al giorno invece di 1,152).
- Gli halving continuano ad avvenire ogni quattro anni. Poiché i blocchi sono più rapidi, il prossimo halving è stato spostato al blocco **6,132,390**, previsto verso la fine di novembre 2028 con un intervallo di 25 secondi (ZIP 259).
- La finestra di calcolo della media della difficoltà è passata da 17 a **102 blocchi**, così l’adeguamento continua a considerare un intervallo di tempo simile.
- La scadenza predefinita delle transazioni è passata da 40 a **120 blocchi**, mantenendola a circa 50 minuti.

### Limiti alle azioni schermate (ZIP 218)

Ogni blocco ha ora un budget condiviso e limiti massimi per pool:

| Limite | Per blocco |
|---|---|
| Tutte le azioni schermate tra i pool | 330 |
| Azioni Orchard | 330 |
| Azioni Ironwood | 330 |
| Input + output Sapling | 300 |
| Sprout JoinSplits | nessuna consentita |

Prima di NU7, un blocco pieno da 2 MB poteva contenere circa 617 azioni Orchard o Ironwood, oppure circa 2,107 output Sapling, senza limiti per pool. ZIP 218 imposta i nuovi limiti massimi affinché, anche con un numero di blocchi tre volte maggiore, il caso peggiore per i nodi e per la sincronizzazione dei wallet sia inferiore rispetto a prima (per esempio, la larghezza di banda massima per la sincronizzazione schermata dei light client scende da circa 271 a 169 MB al giorno), mentre il throughput del protocollo Orchard più che raddoppia (da circa 2.9 a 6.6 transazioni al secondo per transazioni con 2 azioni).

### Meccanismo di sostenibilità della rete (ZIP 235 + ZIP 237)

- **Rimozione delle commissioni (ZIP 235):** il 60% delle commissioni di transazione in ogni blocco viene rimosso dalla circolazione; il restante 40% va al miner come prima. A differenza di un burn, i ZEC rimossi vengono registrati in modo da poter essere riemessi in seguito.
- **Riemissione (ZIP 237):** i ZEC rimossi vengono conservati nello stato di consenso pubblico chiamato NSM Value Balance. È stato inizializzato a NU7 con il valore che i miner non avevano richiesto in passato. Dal blocco **8,939,664** (previsto intorno a febbraio 2031), ogni blocco emette una quota fissa di tale saldo, in aggiunta al normale programma di halving.
- Il limite massimo dell’offerta non aumenta. Quando il saldo è zero, l’emissione segue esattamente il vecchio programma di halving.
- NU7 **non** ha implementato [ZIP 233](https://zips.z.cash/zip-0233) (rimozione volontaria da parte degli utenti) né [ZIP 234](https://zips.z.cash/zip-0234) (sostituzione degli halving con una curva graduale). I sondaggi tra i detentori di coin hanno scelto il design che mantiene gli halving in ZIP 237.
- I numeri (il seed di 368.58 ZEC, la frazione di riemissione per blocco, il motivo per cui inizia al blocco 8,939,664) sono nella pagina [Meccanismo di sostenibilità della rete](./Network_Sustainability_Mechanism.md).

### Transazioni di versione 4 non consentite (ZIP 2003)

- Da NU7 in poi, tutte le transazioni di versione 4 sono non valide: non solo i trasferimenti Sprout, ma anche le transazioni solo trasparenti e quelle Sapling create nel formato v4. Le transazioni di versione 5 (NU5) e di versione 6 ([Ironwood](../zcash-tech/ironwood)) non cambiano.
- I trasferimenti Sprout esistono solo nel formato v4, quindi il pool [Sprout](../zcash-tech/sprout) non può più essere speso. Vedi [Recupero dei fondi](../using-zcash/recovering-funds).

### Elementi minori

- Revisioni delle regole del fondo di sviluppo affinché i flussi di finanziamento funzionino con blocchi da 25 secondi ([ZIP 207](https://zips.z.cash/zip-0207) Revisione 2, [ZIP 214](https://zips.z.cash/zip-0214) Revisione 3) e aggiornamento dell’elenco di indirizzi dei flussi di finanziamento ([ZIP 2008](https://zips.z.cash/zip-2008)).
- I nodi NU7 annunciano la versione del protocollo di rete **170190** su Mainnet e disconnettono i peer più vecchi dopo l’attivazione.
## Cosa non ha fatto NU7

- **Nessun nuovo formato di transazione.** NU7 ha deliberatamente evitato un’altra migrazione di wallet e parser subito dopo che Ironwood ha introdotto le transazioni v6.
- **Nessuna modifica al limite massimo di offerta o al ritmo del dimezzamento quadriennale.**
- **Nessuna modifica alla maturazione della coinbase.** Le monete minate hanno ancora bisogno di 100 blocchi prima di poter essere spese (ora circa 42 minuti invece di circa 2 ore).
- **Nessun nuovo pool schermato.** Ironwood (NU6.3) resta il pool più recente; Orchard resta utilizzabile solo per la spesa, come avviene da Ironwood.

## Cosa doveva fare ciascun gruppo

- **Operatori dei nodi:** eseguire [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) o una versione successiva. Zebra 7 migra il database dal formato v28 al v29 al primo avvio, e Zebra 6.x non può leggere v29, quindi fai un backup di `state/v28` prima di aggiornare. `zcashd` non ha una release NU7 (la sua ultima release è la 6.20.0, di giugno 2026); la [Guida alla migrazione dell’API di zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) del libro Zebra associa ogni RPC di `zcashd` a Zebra, [Zallet](../zcash-tech/zallet) o al suo sostituto. Consulta [Nodi completi](../zcash-tech/full-nodes) e il [Guida a Zebra con hardening](../guides/hardened-zebrad).
- **Wallet:** smettere di creare transazioni v4, usare la scadenza predefinita di 120 blocchi, mantenere la profondità di ancoraggio di 3 blocchi (ora circa 1.25 minuti) e rispettare i limiti di azioni per blocco. Una transazione che da sola supera un limite non potrà mai essere minata.
- **Utenti di hardware wallet:** anche il dispositivo di firma deve supportare NU7, non solo l’app su telefono o desktop. Keystone non poteva firmare transazioni Zcash dopo l’attivazione, fino al firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026); consulta il [Guida a Keystone](../guides/keystone-zashi).
- **Exchange e servizi di pagamento:** una conferma ora richiede 25 secondi, quindi lo stesso numero di conferme copre un terzo del tempo. Ricontrolla il numero di conferme richieste per i depositi in base al tempo e al livello di sicurezza che desideri davvero, invece di mantenere per abitudine il vecchio numero.
- **Minatori e pool:** il software di mining e i template devono usare il nuovo sussidio, la ripartizione delle commissioni e i limiti di azioni; i blocchi creati secondo le vecchie regole vengono rifiutati.

## Errori comuni

- **«Il mio vecchio nodo è ancora in esecuzione, quindi va tutto bene.»** Solo per NU7, ZIP 259 ha derogato alla regola abituale per cui il software precedente all’aggiornamento si arresta da solo prima dell’attivazione. Un nodo Zebra 6.x o `zcashd` può restare online con le vecchie regole e finire silenziosamente fuori dalla chain reale. Controlla che il nodo segnali un’altezza superiore a 3,543,405 e corrispondente a quella di un block explorer.
- **«Blocchi più rapidi significano che viene emesso più ZEC.»** No. Il sussidio per blocco è sceso a un terzo, quindi l’emissione giornaliera è invariata.
- **«Il 60% delle commissioni viene bruciato per sempre.»** No. Viene rimosso e successivamente riemesso ai minatori dal NSM; il limite massimo di offerta è invariato.
- **«La modifica alle v4 riguarda solo gli utenti di Sprout.»** Qualsiasi wallet o script che continuava a produrre transazioni v4, comprese quelle solo trasparenti e quelle Sapling, ha smesso di funzionare. Le transazioni v4 in sospeso sono diventate non valide all’attivazione e firmarle di nuovo non basta a renderle valide.
- **«Le impostazioni basate sul conteggio dei blocchi restano valide.»** Tutto ciò che viene misurato in blocchi (conferme, scadenze, tempi di blocco, timeout) ora scorre tre volte più rapidamente in tempo reale.
## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Intervallo obiettivo tra i blocchi | Il tempo medio tra i blocchi a cui mira l’algoritmo di aggiustamento della difficoltà: 25 secondi da NU7 |
| Sussidio del blocco | I nuovi ZEC creati in ogni blocco, ripartiti tra il miner e i flussi del fondo per lo sviluppo |
| Azione schermata | Un’unità di lavoro schermato in una transazione (un’azione Orchard o Ironwood, oppure un input o un output Sapling) |
| Meccanismo di sostenibilità della rete (NSM) | Le regole che prelevano una parte delle commissioni dalla circolazione e la riassegnano ai miner futuri |
| Saldo del valore NSM | Il totale progressivo pubblico di ZEC rimosso dalla circolazione e in attesa di essere riassegnato |
| Transazione Versione 4 | Il formato di transazione di Sapling, reso non valido da NU7; v5 e v6 restano validi |
| ID del ramo di consenso | Il numero che identifica un insieme di regole di consenso; le firme lo includono, quindi una transazione firmata secondo le vecchie regole non è valida secondo quelle nuove |

## Domande frequenti

<FaqItem q="When did NU7 activate?">

Al blocco 3,543,405 di Mainnet, il 6 novembre 2026 alle 02:34 UTC. Testnet è stata attivata prima, al blocco 4,465,026 il 4 ottobre 2026.

</FaqItem>

<FaqItem q="Did the block reward change?">

Per blocco, sì: 0.52083333 ZEC invece di 1.5625 ZEC. Al giorno, no: circa 1,800 ZEC in entrambi i casi.

</FaqItem>

<FaqItem q="Is my Sprout ZEC gone?">

Non possono più essere spesi, perché le spese di Sprout richiedono transazioni v4, che ora non sono valide. Vedi [Recupero dei fondi](../using-zcash/recovering-funds) per sapere cosa significa in pratica.

</FaqItem>

<FaqItem q="Do I need a new wallet?">

Serve una versione del portafoglio che supporti NU7. La pagina ZecHub ([Portafogli](../using-zcash/wallets)) mostra quali portafogli sono compatibili con NU7.

</FaqItem>

<FaqItem q="When does fee reissuance start?">

Al blocco 8,939,664 su Mainnet, previsto intorno a febbraio 2031 se i blocchi mantengono una media di 25 secondi.

</FaqItem>

<FaqItem q="Why did NU7 skip a new transaction format?">

Per evitare ai portafogli e ai parser una seconda migrazione subito dopo il formato v6 di Ironwood, e perché la ripartizione delle commissioni viene calcolata per blocco, quindi non serviva alcun nuovo campo nella transazione.

</FaqItem>

## Verifica la tua comprensione

1. Perché l’emissione giornaliera di ZEC resta invariata dopo NU7?
2. Che cosa succede al 60% delle commissioni rimosso dalla circolazione?
3. Perché i fondi Sprout non possono essere spesi dopo NU7?
4. Perché in questo aggiornamento un nodo che non è mai stato aggiornato è particolarmente rischioso?

**Risposte:** (1) il sussidio per blocco è stato ridotto a un terzo, mentre i blocchi sono diventati tre volte più frequenti; (2) confluiscono nel saldo del valore NSM e vengono riassegnati ai miner a partire dal blocco 8,939,664; (3) le spese Sprout esistono solo nel formato v4, che NU7 ha reso non valido; (4) ZIP 259 ha disattivato lo spegnimento automatico, quindi un nodo obsoleto può continuare a funzionare sulla catena sbagliata.
## Risorse

- [ZIP 259: Implementazione dell’aggiornamento della rete NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: intervallo target di 25 secondi tra i blocchi](https://zips.z.cash/zip-0218)
- [ZIP 235: Rimuovere il 60% delle commissioni di transazione dalla circolazione](https://zips.z.cash/zip-0235)
- [ZIP 237: Meccanismo di sostenibilità della rete: emissione che preserva i dimezzamenti](https://zips.z.cash/zip-0237)
- [ZIP 2003: Vietare le transazioni di versione 4](https://zips.z.cash/zip-2003)
- [Note di rilascio di Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Forum della comunità Zcash: cronologia di NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Pagine correlate

| Pagina | Perché è correlata |
|---|---|
| [Ironwood](./Ironwood.md) | l’aggiornamento precedente della serie, che ha introdotto le transazioni v6 |
| [Cosa cambiano davvero i blocchi da 25 secondi](../research/what-25-second-blocks-actually-change) | un approfondimento sul tempo di blocco più breve |
| [Meccanismo di sostenibilità della rete](./Network_Sustainability_Mechanism.md) | come hanno funzionato l’attivazione della rimozione delle commissioni e della riemissione NU7, con i numeri |
| [Sprout](./Sprout.md) | il pool NU7 dismesso |
| [Recupero dei fondi](../using-zcash/recovering-funds) | cosa comporta il congelamento Sprout per i fondi più vecchi |
| [Transazioni](../using-zcash/transactions) | scadenza e conferme dopo NU7 |

---

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [Ironwood](../zcash-tech/ironwood)