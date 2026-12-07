<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood è entrato in funzione sulla mainnet di Zcash al blocco 903,000 (16 luglio 2020 UTC).

> **Documentazione storica.** Questa pagina descrive Heartwood così com’era al momento della sua attivazione, il 16 luglio 2020. Gli aggiornamenti successivi della rete potrebbero aver modificato queste regole. Per lo stato attuale, consulta [Aggiornamenti di rete](/start-here/network-upgrades).

Heartwood è un Zcash [aggiornamento della rete](../start-here/network-upgrades), un hard fork delle regole di consenso il cui dispiegamento è definito in [ZIP 250](https://zips.z.cash/zip-0250). Ha raggruppato due modifiche funzionali: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase schermato) e [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood è stato il quarto importante aggiornamento di rete di Zcash ed è stato sostenuto congiuntamente da [Electric Coin Company](../zcash-organizations/electric-coin-company) e [Fondazione Zcash](../zcash-organizations/zcash-foundation). Come ogni aggiornamento di Zcash, ha introdotto un nuovo ID di ramo di consenso, un identificatore che offre protezione bidirezionale contro la riproduzione: una transazione creata secondo le nuove regole non può essere riprodotta sulla vecchia catena, e viceversa.

Heartwood si è attivato a una determinata altezza di blocco (903,000), non a un orario prestabilito.

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 903,000 della mainnet, 16 luglio 2020 (UTC) |
| **Dispiegato da** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **ID di ramo di consenso** | f5b9230b |
| **Coinbase schermato** | [ZIP 213](https://zips.z.cash/zip-0213): i miner possono ricevere pagamenti in output Sapling. L’indirizzo e l’importo sono pubblici. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): gli header dei blocchi includono un impegno a una Mountain Range Merkle per consentire prove più piccole ai client leggeri |
| **Sostenuto da** | Electric Coin Company e Zcash Foundation |
| **Coinbase trasparente** | È ancora consentito, quindi il pagamento schermato è facoltativo |

## Perché è importante

I miner guadagnano ZEC di nuova emissione ogni volta che minano un blocco. Prima di Heartwood, quei proventi dovevano essere inviati a un indirizzo trasparente, che è pubblico. Chiunque poteva controllare quanto guadagnava un miner e dove finivano poi le monete. Heartwood ha permesso di inviare invece la ricompensa a un indirizzo schermato Sapling. La ricompensa in sé non è nascosta: ZIP 213 richiede che il suo indirizzo e il suo importo siano pubblici. La schermatura fa sì che spenderla in seguito non riveli quando viene trasferita. Heartwood ha inoltre modificato gli header dei blocchi per supportare FlyClient, che permette ai client leggeri di verificare la prova di lavoro con prove molto più piccole.

## Coinbase schermato

La transazione coinbase è la transazione speciale che distribuisce la ricompensa di un blocco. Prima di Heartwood, i suoi output dovevano essere trasparenti, quindi i ZEC appena creati di un miner iniziavano sempre la loro vita in un indirizzo pubblico. Heartwood ha modificato le regole di consenso in modo che, secondo le parole di ZIP 213, le transazioni coinbase possano contenere output Sapling. In parole semplici, ora i miner possono ricevere le ricompense direttamente in indirizzi Sapling schermati. Gli output coinbase trasparenti sono ancora supportati: si tratta quindi di una nuova opzione, non di una modifica obbligatoria. I nuovi output, però, non sono nascosti: ZIP 213 richiede che possano essere recuperati con una chiave di visualizzazione in uscita fissa, perciò gli indirizzi di destinazione e gli importi sono pubblici; inoltre, i miner possono inserire testo identificativo nel campo memo. Solo la spesa successiva della ricompensa resta non collegata. Dopo NU5, anche gli indirizzi Orchard sono diventati utilizzabili per la coinbase.

![Prima di Heartwood, la ricompensa di blocco di un minatore doveva essere inviata a un indirizzo pubblico trasparente. Dopo Heartwood, le transazioni coinbase possono contenere output Sapling, quindi la ricompensa può essere inviata direttamente a un indirizzo schermato.](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)
## Perché prima Sapling

Coinbase schermate puntano specificamente agli output Sapling, e c'è un motivo. ZIP 213 spiega che l'aggiornamento Sapling ha introdotto modifiche architetturali e miglioramenti delle prestazioni che hanno reso possibile schermare i fondi direttamente nella transazione coinbase. In parte, schermare la coinbase era stato impedito per mantenere semplici le implementazioni e perché le transazioni schermate richiedevano molte risorse. I miglioramenti delle prestazioni di Sapling lo hanno reso possibile. Sapling aveva esteso la regola precedente che vietava gli output coinbase schermati, in modo che la regola comprendesse anche gli output Sapling, e Heartwood allenta tale regola per consentirli. È un buon esempio di come gli aggiornamenti Zcash si basino gli uni sugli altri: l'infrastruttura di un aggiornamento diventa la base per il successivo.

## FlyClient

Heartwood ha modificato anche ciò a cui si impegna l'intestazione di un blocco. Il campo dell'intestazione precedentemente chiamato hashFinalSaplingRoot è stato riutilizzato e rinominato hashLightClientRoot. Ora si impegna alla radice di una Mountain Range (MMR) Merkle, una struttura cumulativa costruita sui dati e sui metadati delle intestazioni dei blocchi successivi all'attivazione del precedente aggiornamento di rete, come timestamp, target di difficoltà, radici Sapling, lavoro accumulato e conteggi delle transazioni. ZIP 221 afferma che questo riduce il numero di intestazioni necessarie a un client leggero da lineare a logaritmico rispetto alla lunghezza della catena, con una verifica corretta con alta probabilità. Aggiunge inoltre che prove più piccole potrebbero consentire prove SPV Zcash su altre catene. In seguito, NU5 ha rinominato di nuovo il campo, in hashBlockCommitments (ZIP 244).

![Flusso di FlyClient: i dati dell’intestazione di ogni blocco sono inclusi nella radice di un Merkle Mountain Range (hashLightClientRoot), consentendo a un client leggero di verificare la prova di lavoro con una prova di dimensioni logaritmiche ridotte](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Dove si colloca Heartwood

Heartwood è una tappa di una serie di aggiornamenti Zcash, ognuno dei quali aggiunge un elemento su cui si basa quello successivo. Overwinter e Sapling sono arrivati nel 2018, Blossom nel 2019 e Heartwood nel 2020 al blocco 903,000. Canopy è seguito più avanti nel 2020, al blocco 1,046,400. Sapling è l'anello chiave di questa catena per Heartwood: i suoi miglioramenti delle prestazioni sono ciò che ZIP 213 cita come fattore che ha reso possibile la coinbase schermata.

![Cronologia degli aggiornamenti di Zcash: Overwinter e Sapling nel 2018, Blossom nel 2019 e Heartwood nel 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Spiegazione di base

Prima di Heartwood, i ZEC appena creati di un miner dovevano essere accreditati inizialmente a un indirizzo trasparente, così chiunque poteva osservare le entrate del miner e tracciare dove finivano. ZIP 213 ha allentato la regola di consenso, consentendo alla transazione coinbase di pagare output Sapling e mantenendo privato il compenso di un miner fin dal primo momento della sua esistenza. Si rivolge specificamente a Sapling perché la generazione efficiente delle prove di Sapling ha reso pratico schermare i fondi all'interno della coinbase; le prove onerose di Sprout non erano praticabili in quel contesto.

ZIP 221 ha riutilizzato il campo dell'intestazione hashFinalSaplingRoot come hashLightClientRoot. Ora si impegna a una Mountain Range Merkle costruita sui dati delle intestazioni dei blocchi precedenti: timestamp, target di difficoltà, radici Sapling, lavoro accumulato e conteggi delle transazioni. Un client leggero o un'altra catena può così verificare la prova di lavoro di Zcash con una prova di dimensioni ridotte, invece di scaricare ogni blocco.
## Analogia visiva

Prima: il compenso di ogni miner veniva affisso su una bacheca pubblica: chiunque poteva leggere l’importo e la traccia. Dopo: il compenso può arrivare in una busta sigillata. E ora ogni nuovo blocco porta con sé un sigillo di cera compatto che riassume tutti i blocchi precedenti, così uno sconosciuto può confermare a colpo d’occhio l’intera catena di lavoro, invece di leggere ogni pagina.

## Approfondimento

La modifica delle regole aveva una storia alle spalle: Sapling aveva esteso il divieto originario di coinbase schermata per includere anche gli output di Sapling, e Heartwood ha rimosso tale restrizione per consentirli: un chiaro esempio di come l’infrastruttura di un aggiornamento diventi il fondamento del successivo. Il commitment MMR torna utile nei wallet leggeri e nell’integrazione cross-chain, dove in precedenza verificare il lavoro di Zcash richiedeva di scaricare l’intera catena. L’id del ramo di consenso aggiunto all’attivazione fornisce una protezione dalla riproduzione in entrambe le direzioni: una transazione creata secondo le nuove regole non può essere riprodotta sulla vecchia catena, e viceversa.

## Errori comuni

- **Pensare che la coinbase schermata sia diventata obbligatoria.** Gli output coinbase trasparenti sono ancora validi; la scelta spetta ai miner.
- **Supporre che Sprout possa ricevere una coinbase schermata.** Sono consentiti solo gli output di Sapling: la generazione delle prove di Sprout richiedeva troppe risorse.
- **Credere che FlyClient elimini la necessità dei full node.** Serve ai client leggeri e ai verificatori cross-chain; i full node continuano a fare da ancoraggio alla rete.
- **Cercare un orario preciso di attivazione.** L’attivazione era fissata al blocco 903,000, quindi il minuto esatto varia in base all’ora dell’orologio.
- **Confondere hashLightClientRoot con il vecchio hashFinalSaplingRoot.** Lo stesso campo è stato riutilizzato e rinominato.


## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Aggiornamento di rete (NU) | Una modifica coordinata alle regole di consenso di Zcash, attivata a un’altezza di blocco prestabilita |
| Transazione Coinbase | La transazione speciale in ogni blocco che distribuisce la ricompensa del blocco |
| Indirizzo Sapling schermato | Un tipo di indirizzo Zcash privato introdotto dall’aggiornamento Sapling |
| Coinbase schermata | La modifica di Heartwood che consente di pagare le ricompense dei blocchi a indirizzi Sapling schermati |
| FlyClient | Un metodo che consente ai client leggeri di verificare la proof-of-work con prove di piccole dimensioni |
| Merkle Mountain Range (MMR) Merkle | Un riepilogo progressivo dei blocchi passati a cui fa riferimento l’header del blocco |
| ID del ramo di consenso | Un identificativo che indica le regole di quale aggiornamento segue una transazione, usato per la protezione dalla riproduzione |
## Domande frequenti

<FaqItem q="Does Heartwood change my ZEC or my privacy?">

No. Heartwood non ha toccato i tuoi fondi esistenti. Ha aggiunto la possibilità per i miner di ricevere ricompense in indirizzi schermati e ha migliorato il supporto per i client leggeri. I tuoi saldi e le tue transazioni schermate non ne risentono.

</FaqItem>

<FaqItem q="What is shielded coinbase?">

La coinbase è la transazione che paga la ricompensa del blocco. Heartwood permette di inviare tale ricompensa a un indirizzo Sapling schermato invece che a uno trasparente. L'indirizzo e il valore dell'output sono pubblici.

</FaqItem>

<FaqItem q="Do miners have to receive rewards shielded now?">

No. La coinbase schermata è facoltativa. Gli output coinbase trasparenti restano supportati, quindi i miner possono scegliere l'una o l'altra opzione.

</FaqItem>

<FaqItem q="Why does shielded coinbase use Sapling and not the older Sprout pool?">

Perché i miglioramenti delle prestazioni di Sapling l'hanno resa praticabile. Il precedente divieto della coinbase schermata era stato esteso anche agli output Sapling, per mantenere semplice l'aggiornamento precedente, e Heartwood lo ha revocato.

</FaqItem>

<FaqItem q="What changed for light clients?">

L'intestazione del blocco include ora un commitment a una Mountain Range Merkle sui blocchi precedenti tramite il campo hashLightClientRoot. Questo consente ai client leggeri e ad altre blockchain di verificare il proof-of-work di Zcash con prove di dimensione logaritmica, invece che con tutte le intestazioni.

</FaqItem>

## Verifica la tua comprensione

**Prima di Heartwood, perché la ricompensa del blocco pagata a un miner era visibile pubblicamente e cosa ha cambiato Heartwood?**

Gli output Coinbase dovevano essere trasparenti, quindi la ricompensa appena coniata di un miner finiva sempre in un indirizzo trasparente pubblico, che chiunque poteva ispezionare. Heartwood ha modificato le regole del consenso (ZIP 213) in modo che le transazioni coinbase possano contenere output Sapling, consentendo ai miner di ricevere le ricompense direttamente in indirizzi schermati.

## Risorse

- [ZIP 250: Implementazione dell’aggiornamento della rete Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase schermata](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Modifiche al livello di consenso](https://zips.z.cash/zip-0221)
- [Aggiornamento della rete Heartwood](https://z.cash/upgrade/heartwood/)

## Vedi anche

- [Aggiornamenti della rete Zcash](../start-here/network-upgrades)
- [Pool schermati](../using-zcash/shielded-pools)
- [Portafogli](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Fondazione Zcash](../zcash-organizations/zcash-foundation)

## Pagine correlate

- [Sapling](./Sapling.md) — il meccanismo efficiente che ha reso praticabile la coinbase schermata
- [Canopy](./Canopy.md) — il successivo aggiornamento della serie
- [Nodi completi](./Full_Nodes.md) — cosa offre ancora la verifica completa
- [Cosa può vedere un esploratore di blocchi](./What_a_Block_Explorer_Can_See.md) — cosa rivela la coinbase trasparente rispetto a quella schermata

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [Blossom](../zcash-tech/blossom) · Successivo: [Canopy](../zcash-tech/canopy)