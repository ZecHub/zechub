<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# NU7

NU7 è stato attivato su Zcash Mainnet al blocco 3,543,405 il 6 novembre 2026 (02:34 UTC; la sera del 5 novembre nei fusi orari degli Stati Uniti) ed è attivo da allora.

> **Resoconto storico.** Questa pagina descrive NU7 com'era al momento dell'attivazione, il 6 novembre 2026. Gli aggiornamenti di rete successivi potrebbero aver modificato queste regole. Per lo stato attuale, consulta [Aggiornamenti di rete](/start-here/network-upgrades).

NU7 è un Zcash [aggiornamento di rete](../start-here/network-upgrades), distribuito da [ZIP 259](https://zips.z.cash/zip-0259). Ha ridotto l'intervallo tra i blocchi da 75 a 25 secondi, limitato il numero di azioni schermate ammesse in ogni blocco, iniziato a rimuovere dalla circolazione il 60% delle commissioni di transazione per poterle riemettere ai miner in futuro e reso non valide le transazioni di versione 4, dismettendo così la vecchia pool Sprout. Non ha introdotto un nuovo formato di transazione. Il suo ID del ramo di consenso è `0x77190ad9`.

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 3,543,405 di Mainnet, 6 novembre 2026, 02:34 UTC. Testnet: blocco 4,465,026, 4 ottobre 2026 |
| **Distribuito da** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID del ramo di consenso** | 77190ad9 |
| **Modifiche principali** | Blocchi da 25 secondi ([ZIP 218](https://zips.z.cash/zip-0218)), limiti alle azioni schermate, il Network Sustainability Mechanism ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transazioni di versione 4 non ammesse ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Sussidio per blocco** | 0.52083333 ZEC per blocco, in calo da 1.5625. Vengono ancora emessi circa 1,800 ZEC al giorno |
| **Commissioni** | Il 60% delle commissioni di ogni blocco esce dalla circolazione e viene riemesso ai miner a partire dal blocco 8,939,664 (previsto intorno a febbraio 2031) |
| **Sprout** | Non spendibile, perché può essere speso solo con transazioni di versione 4 |
| **Software** | Zebra 7.0.0 o successivo. Non esiste una release zcashd con supporto per NU7 |

## Perché è importante

Prima di NU7, aspettavi in media 75 secondi per la prima conferma: troppo per il bancone di un negozio, un deposito su un exchange o uno scambio cross-chain. NU7 ha ridotto l'attesa a circa 25 secondi senza emettere più ZEC: il premio per blocco è stato ridotto a un terzo, quindi l'emissione giornaliera è rimasta invariata. È anche il primo aggiornamento a introdurre un meccanismo pensato per finanziare la sicurezza della rete quando i premi per blocco si riducono.

Hai appena iniziato a usare Zcash? Parti da [Cos'è ZEC e Zcash](../start-here/what-is-zec-and-zcash) e [Pool schermate](../using-zcash/shielded-pools), poi torna qui.

## Analogia visiva

Immagina la chain come una linea ferroviaria. Prima di NU7 partiva un treno ogni 75 secondi, con capienza pari a quella di un blocco da 2 MB. NU7 fa partire un treno ogni 25 secondi, paga ogni macchinista un terzo della vecchia tariffa, mantenendo invariato il totale giornaliero, e limita il numero dei passeggeri più pesanti (le azioni schermate) ammessi su ogni treno, così nessun treno impiega troppo tempo per i controlli.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Cosa ha cambiato NU7

### Intervallo previsto di 25 secondi tra i blocchi (ZIP 218)

- L'algoritmo di regolazione della difficoltà ora punta a un blocco ogni **25 secondi** invece di 75, quindi i blocchi arrivano tre volte più spesso.
- Il sussidio per blocco è stato diviso per tre: **0.52083333 ZEC** per blocco nell'attuale periodo di halving (prima era 1.5625 ZEC). L'emissione giornaliera resta intorno a 1,800 ZEC (3,456 blocchi al giorno invece di 1,152).
- Gli halving continuano a verificarsi ogni quattro anni. Poiché i blocchi sono più rapidi, il prossimo halving è stato spostato al blocco **6,132,390**, previsto verso la fine di novembre 2028 con intervalli di 25 secondi (ZIP 259).
- La finestra di calcolo della difficoltà è passata da 17 a **102 blocchi**, così l'algoritmo continua a considerare un intervallo di tempo simile.
- La scadenza predefinita delle transazioni è passata da 40 a **120 blocchi**, mantenendosi intorno ai 50 minuti.

### Limiti alle azioni schermate (ZIP 218)

Ogni blocco ha ora un budget condiviso e limiti per pool:

| Limite | Per blocco |
|---|---|
| Tutte le azioni schermate tra le pool | 330 |
| Azioni Orchard | 330 |
| Azioni Ironwood | 330 |
| Input + output Sapling | 300 |
| Sprout JoinSplits | nessuno consentito |

Prima di NU7, un blocco completo da 2 MB poteva contenere circa 617 azioni Orchard, oppure Ironwood, oppure circa 2,107 output Sapling, senza limiti per pool. ZIP 218 impone i nuovi limiti in modo che, anche con blocchi tre volte più frequenti, il caso peggiore per i nodi e per la sincronizzazione dei portafogli sia meno gravoso di prima (per esempio, la larghezza di banda massima per la sincronizzazione schermata dei light client scende da circa 271 a 169 MB al giorno), mentre il throughput del protocollo Orchard più che raddoppia (da circa 2.9 a 6.6 transazioni al secondo per transazioni con 2 azioni).

### Network Sustainability Mechanism (ZIP 235 + ZIP 237)

- **Rimozione delle commissioni (ZIP 235):** il 60% delle commissioni di transazione di ogni blocco viene tolto dalla circolazione; il restante 40% va al miner come prima. A differenza di una distruzione, le ZEC rimosse vengono registrate, così da poter essere emesse di nuovo in futuro.
- **Riemissione (ZIP 237):** le ZEC rimosse vengono conservate nello stato di consenso pubblico, chiamato NSM Value Balance. Il suo valore iniziale è stato impostato a NU7 con fondi che i miner avevano lasciato non riscossi in passato. Dal blocco **8,939,664** (previsto intorno a febbraio 2031), ogni blocco emette una quota fissa di quel saldo, in aggiunta al normale programma di halving.
- Il limite massimo dell'offerta non aumenta. Quando il saldo è pari a zero, l'emissione segue esattamente il vecchio programma di halving.
- NU7 non ha distribuito [ZIP 233](https://zips.z.cash/zip-0233) (rimozione volontaria da parte degli utenti) né [ZIP 234](https://zips.z.cash/zip-0234) (sostituzione degli halving con una curva graduale). Nei sondaggi tra i detentori di Zcash è stato scelto il design che mantiene gli halving, in ZIP 237.
- I numeri (il fondo iniziale di 368.58 ZEC, la frazione riemessa per blocco e il motivo per cui si parte dal blocco 8,939,664) sono nella pagina [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md).

### Transazioni di versione 4 non ammesse (ZIP 2003)

- Da NU7 in poi, tutte le transazioni di versione 4 sono non valide: non solo i trasferimenti Sprout, ma anche le transazioni solo trasparenti e quelle Sapling realizzate nel formato v4. Le transazioni di versione 5 (NU5) e versione 6 ([Ironwood](../zcash-tech/ironwood)) non cambiano.
- I trasferimenti Sprout esistono solo nel formato v4, quindi non è più possibile spendere dalla pool [Sprout](../zcash-tech/sprout). Consulta [Recupero dei fondi](../using-zcash/recovering-funds).

### Modifiche minori

- Revisioni delle regole del fondo per lo sviluppo, affinché i flussi di finanziamento funzionino con blocchi da 25 secondi ([ZIP 207](https://zips.z.cash/zip-0207) Revisione 2, [ZIP 214](https://zips.z.cash/zip-0214) Revisione 3), e aggiornamento dell'elenco degli indirizzi dei flussi di finanziamento ([ZIP 2008](https://zips.z.cash/zip-2008)).
- I nodi NU7 annunciano la versione di protocollo di rete **170190** su Mainnet e disconnettono i peer più vecchi dopo l'attivazione.

## Cosa non ha fatto NU7

- **Nessun nuovo formato di transazione.** NU7 ha evitato deliberatamente un'altra migrazione di portafogli e parser subito dopo l'introduzione delle transazioni v6 da parte di Ironwood.
- **Nessuna modifica al limite massimo dell'offerta o al ritmo quadriennale degli halving.**
- **Nessuna modifica alla maturazione della coinbase.** Le monete ottenute con il mining richiedono ancora 100 blocchi prima di poter essere spese (ora circa 42 minuti invece di circa 2 ore).
- **Nessuna nuova pool schermata.** Ironwood (NU6.3) resta la pool più recente; Orchard resta spend-only, come dal lancio di Ironwood.

## Cosa doveva fare ogni gruppo

- **Gestori dei nodi:** esegui [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) o una versione successiva. Zebra 7 aggiorna il database dal formato v28 al v29 al primo avvio e Zebra 6.x non è in grado di leggere v29, quindi fai un backup di `state/v28` prima di aggiornare. `zcashd` non ha una release NU7 (la più recente è la 6.20.0, di giugno 2026); la guida alla migrazione dell'API [zcashd del libro Zebra](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) associa ogni RPC `zcashd` a Zebra, [Zallet](../zcash-tech/zallet) o al relativo sostituto. Consulta [Full node](../zcash-tech/full-nodes) e la guida [Hardened Zebra](../guides/hardened-zebrad).
- **Utenti dei portafogli:** smetti di creare transazioni v4, usa la scadenza predefinita di 120 blocchi, mantieni la profondità di ancoraggio di 3 blocchi (ora circa 1,25 minuti) e rispetta i limiti di azioni per blocco. Una transazione che da sola supera un limite non potrà mai essere inclusa in un blocco.
- **Utenti di portafogli hardware:** anche il dispositivo di firma deve supportare NU7, non solo il telefono o l'app desktop. Keystone non è stato in grado di firmare transazioni Zcash dopo l'attivazione fino al firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026); consulta la guida [Keystone](../guides/keystone-zashi).
- **Exchange e servizi di pagamento:** ora una conferma richiede 25 secondi, quindi lo stesso numero di conferme copre un terzo del tempo. Ricontrolla il numero di conferme richieste per i depositi in base al tempo e alla sicurezza che vuoi davvero, invece di mantenere per abitudine il numero precedente.
- **Miner e pool:** il software di mining e i modelli devono usare il nuovo sussidio, la ripartizione delle commissioni e i limiti alle azioni; i blocchi creati con le vecchie regole vengono rifiutati.

## Errori comuni

- **"Il mio vecchio nodo è ancora in funzione, quindi va tutto bene."** Solo per NU7, ZIP 259 ha sospeso la regola abituale per cui il software precedente all'aggiornamento si arresta prima dell'attivazione. Un Zebra 6.x o un nodo `zcashd` può restare online con le vecchie regole e finire silenziosamente fuori dalla chain reale. Controlla che il nodo riporti un'altezza superiore a 3,543,405 e corrispondente a quella di un block explorer.
- **"Blocchi più rapidi significano che vengono emessi più ZEC."** No. Il sussidio per blocco è sceso a un terzo, quindi l'emissione giornaliera non cambia.
- **"Il 60% delle commissioni viene distrutto per sempre."** No. Viene rimosso e poi riemesso ai miner tramite NSM; il limite massimo dell'offerta non cambia.
- **"La modifica a v4 riguarda solo gli utenti di Sprout."** Qualsiasi portafoglio o script che continuava a generare transazioni v4, comprese quelle solo trasparenti e quelle Sapling, ha smesso di funzionare. Le transazioni v4 in sospeso sono diventate non valide all'attivazione e firmarle di nuovo non basta a renderle valide.
- **"Le impostazioni basate sul numero di blocchi restano uguali."** Tutto ciò che è misurato in blocchi (conferme, scadenza, tempi di blocco, timeout) ora trascorre tre volte più velocemente in tempo reale.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Intervallo previsto tra i blocchi | Il tempo medio tra i blocchi a cui punta la regolazione della difficoltà: 25 secondi da NU7 |
| Sussidio per blocco | I nuovi ZEC creati in ogni blocco e divisi tra il miner e i flussi del fondo per lo sviluppo |
| Azione schermata | Una unità di lavoro schermato in una transazione (un'azione Orchard o Ironwood oppure un input o output Sapling) |
| Network Sustainability Mechanism (NSM) | Le regole che rimuovono dalla circolazione una parte delle commissioni e la riemettono ai miner futuri |
| NSM Value Balance | Il totale aggiornato pubblico degli ZEC rimossi dalla circolazione e in attesa di essere riemessi |
| Transazione di versione 4 | Il formato di transazione di Sapling, reso non valido da NU7; v5 e v6 restano validi |
| ID del ramo di consenso | Il numero che identifica un insieme di regole di consenso; le firme lo includono, quindi una transazione firmata per le vecchie regole non è valida secondo quelle nuove |

## Domande frequenti

<FaqItem q="Quando è stato attivato NU7?">

Su Mainnet al blocco 3,543,405 il 6 novembre 2026 alle 02:34 UTC. Testnet si è attivata prima, al blocco 4,465,026 il 4 ottobre 2026.

</FaqItem>

<FaqItem q="È cambiato il premio per blocco?">

Per blocco sì: 0.52083333 ZEC invece di 1.5625 ZEC. Al giorno no: circa 1,800 ZEC in entrambi i casi.

</FaqItem>

<FaqItem q="Il mio Sprout ZEC è andato perso?">

Non può più essere spostato, perché le spese Sprout richiedono transazioni v4, che ora non sono valide. Consulta [Recupero dei fondi](../using-zcash/recovering-funds) per sapere cosa significa in pratica.

</FaqItem>

<FaqItem q="Mi serve un nuovo portafoglio?">

Ti serve una versione del portafoglio che supporti NU7. La pagina [Portafogli](../using-zcash/wallets) di ZecHub mostra quali portafogli sono compatibili con NU7.

</FaqItem>

<FaqItem q="Quando inizierà la riemissione delle commissioni?">

Al blocco 8,939,664 su Mainnet, previsto intorno a febbraio 2031 se i blocchi manterranno una media di 25 secondi.

</FaqItem>

<FaqItem q="Perché NU7 ha evitato un nuovo formato di transazione?">

Per risparmiare a portafogli e parser una seconda migrazione subito dopo il formato v6 di Ironwood, e perché la ripartizione delle commissioni si calcola per blocco, quindi non serviva un nuovo campo nella transazione.

</FaqItem>

## Verifica la tua comprensione

1. Perché l'emissione giornaliera di ZEC resta invariata dopo NU7?
2. Che cosa succede al 60% delle commissioni rimosse dalla circolazione?
3. Perché i fondi Sprout non possono essere spesi dopo NU7?
4. Perché in questo aggiornamento è particolarmente rischioso usare un nodo mai aggiornato?

**Risposte:** (1) il sussidio per blocco è stato ridotto a un terzo, mentre i blocchi sono diventati tre volte più frequenti; (2) confluiscono nel NSM Value Balance e vengono riemessi ai miner dal blocco 8,939,664; (3) le spese Sprout esistono solo nel formato v4, che NU7 ha reso non valido; (4) ZIP 259 ha sospeso l'arresto automatico, quindi un vecchio nodo può continuare a funzionare sulla chain sbagliata.

## Risorse

- [ZIP 259: Distribuzione dell'aggiornamento di rete NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Intervallo previsto di 25 secondi tra i blocchi](https://zips.z.cash/zip-0218)
- [ZIP 235: Rimuovere dalla circolazione il 60% delle commissioni di transazione](https://zips.z.cash/zip-0235)
- [ZIP 237: Network Sustainability Mechanism: emissione che mantiene gli halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Non ammettere transazioni di versione 4](https://zips.z.cash/zip-2003)
- [Zebra Note di rilascio della versione 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Forum della community: NU7Cronologia](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 bacheca della compatibilità](https://cryppit.github.io/nu7-readiness/): quali portafogli, librerie, bridge e scambi possono inviare dopo NU7, secondo le prove pubbliche (Cryppit; gratuito, senza chiavi, in sola lettura)

## Pagine correlate

| Pagina | Perché è correlata |
|---|---|
| [Ironwood](./Ironwood.md) | l'aggiornamento precedente della serie, che ha introdotto le transazioni v6 |
| [Cosa cambia davvero con blocchi da 25 secondi](../research/what-25-second-blocks-actually-change) | uno sguardo più approfondito sul tempo di blocco ridotto |
| [Network Sustainability Mechanism](./Network_Sustainability_Mechanism.md) | come funzionano la rimozione delle commissioni e la riemissione attivate da NU7, con tutti i numeri |
| [Sprout](./Sprout.md) | la pool NU7 dismessa |
| [Recupero dei fondi](../using-zcash/recovering-funds) | cosa comporta il blocco di Sprout per i vecchi fondi |
| [Transazioni](../using-zcash/transactions) | scadenze e conferme dopo NU7 |

---

---

Serie: indice degli [Aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [Ironwood](../zcash-tech/ironwood)
