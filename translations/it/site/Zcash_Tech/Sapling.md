<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling è entrato in funzione sulla mainnet di Zcash al blocco 419,200 (29 ottobre 2018, 02:15 UTC).

> **Resoconto storico.** Questa pagina descrive Sapling così com’era al momento della sua attivazione, il 29 ottobre 2018. Gli aggiornamenti di rete successivi potrebbero aver modificato queste regole. Per conoscere lo stato attuale, consulta [Aggiornamenti di rete](/start-here/network-upgrades).

Sapling è stato il secondo importante aggiornamento della rete Zcash, attivato in occasione del secondo anniversario di Zcash. È stato un hard fork di consenso che ha ricostruito il modo in cui vengono composte le transazioni schermate (private). La distribuzione è definita da ZIP 205, le nuove regole per la firma delle transazioni da ZIP 243; entrambi si basano su ZIP 200, il meccanismo di aggiornamento della rete. Tutti i dettagli sono disponibili nelle Zcash Protocol Specification. Electric Coin Company ha realizzato l’aggiornamento e rilasciato la prima versione che lo supportava, zcashd 2.0.0, nell’agosto 2018. Sulla blockchain, la rete identifica le regole di Sapling tramite il proprio ID del ramo di consenso.

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 419,200 della mainnet, 29 ottobre 2018, 02:15 UTC |
| **Chiamato anche** | Network Upgrade 2, il secondo aggiornamento di rete di Zcash |
| **Distribuito da** | [ZIP 205](https://zips.z.cash/zip-0205), con [ZIP 243](https://zips.z.cash/zip-0243) per le firme delle transazioni; rilasciato in zcashd 2.0.0 (agosto 2018) |
| **ID del ramo di consenso** | 76b809bb |
| **Modifiche principali** | Circuiti Spend e Output, indirizzi diversificati, chiavi di visualizzazione, generazione delle prove separata dalla firma |
| **Costo per transazione schermata** | Alcuni secondi e circa 40 MB di memoria, secondo Electric Coin Company |
| **Configurazione affidabile** | Cerimonia multipartitica in due fasi (Powers of Tau, poi l’MPC di Sapling) |

## Perché è importante

Prima di Sapling, effettuare un pagamento davvero privato significava aspettare minuti mentre il computer elaborava gigabyte di memoria per generare la prova. Era troppo lento e impegnativo per la maggior parte delle persone, perciò molti utenti, exchange e negozi evitavano le transazioni schermate e inviavano invece ZEC in chiaro. Sapling ha ridotto il lavoro a pochi secondi e circa 40 megabyte di memoria. È stata proprio questa singola modifica a rendere pratico l’uso di ZEC schermato nella vita di tutti i giorni, sui normali telefoni e sui wallet hardware.

## Analogia visiva

Sprout era un corriere privato che attraversava il paese a piedi, portando ogni lettera — perfettamente riservato, ma lento e sfiancante. Sapling ha trasformato lo stesso corriere in un ciclista con uno zaino leggero: ancora riservato, ma abbastanza veloce per le consegne di tutti i giorni. E le nuove chiavi di visualizzazione sono come offrire a un revisore una finestra trasparente sul registro del corriere, senza mai consegnargli le chiavi del carico.
## Cosa è cambiato

Il cuore di Sapling è un metodo più rapido per generare la prova a conoscenza zero che mantiene privata una transazione schermata. Il progetto originale di Sprout usava un unico circuito di generazione delle prove (il circuito JoinSplit), lento e molto esigente in termini di memoria. Sapling lo ha sostituito con due circuiti progettati appositamente, un circuito Spend e un circuito Output, descritti nella specifica del Zcash Protocol. Il risultato è una notevole riduzione dei costi. Secondo Electric Coin Company, una transazione schermata può essere generata in appena pochi secondi, usando circa 40 megabyte di memoria. La baseline precedente a Sapling Sprout era molto più pesante: nell’ordine di minuti e diversi gigabyte di memoria (i dati relativi a Sprout sono approssimativi e questa pagina non ne indica la fonte esatta).

![Costo delle transazioni schermate Sprout rispetto a Sapling](/content-images/sapling-before-after-a045b0b48f.webp)

## Nuove chiavi

Sapling ha introdotto anche un nuovo insieme di indirizzi e chiavi schermati. Una chiave può derivare molti indirizzi diversificati, ovvero indirizzi di pagamento separati che un osservatore esterno non può collegare tra loro. Sapling ha aggiunto anche le chiavi di visualizzazione: una chiave di visualizzazione completa o in entrata consente di condividere la possibilità di vedere i dettagli delle transazioni di un portafoglio senza cedere la possibilità di spenderne i fondi. È utile per le verifiche, la contabilità o semplicemente per dimostrare che è stato effettuato un pagamento.

Un cambiamento correlato è che Sapling ha separato il compito di generare la prova da quello di firmare la transazione. Il dispositivo che costruisce la prova a conoscenza zero non deve più essere necessariamente quello che detiene l’autorità di spesa. È questo disaccoppiamento che consente a un portafoglio hardware di mantenere isolata la chiave di spesa mentre un dispositivo separato svolge il lavoro più impegnativo di generazione della prova.

![Il dispositivo di generazione della prova consegna la prova a un dispositivo di firma separato](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## La configurazione fidata

I circuiti di Sapling si basano su un insieme di parametri pubblici che doveva essere generato con attenzione. Se una sola parte li avesse generati da sola e avesse conservato i dati segreti residui (il «toxic waste»), avrebbe potuto falsificare le prove. Per evitarlo, i parametri sono stati ottenuti tramite una cerimonia in due fasi e con più partecipanti. La fase 1, chiamata Powers of Tau, era indipendente dai circuiti, cioè non era legata ai circuiti specifici di Sapling. La fase 2, l’MPC di Sapling, era specifica per i circuiti. La sicurezza di ciascuna fase è garantita finché almeno un partecipante è stato onesto e ha distrutto il proprio toxic waste; la cerimonia fallisce quindi solo se tutti i partecipanti colludono.
## Come è stata attivata

Sapling è seguito a Overwinter, l’aggiornamento del giugno 2018 che ha preparato il meccanismo di aggiornamento della rete. Electric Coin Company ha impostato l’altezza di attivazione della mainnet in zcashd 2.0.0, rilasciato nell’agosto 2018, e la rete è passata alle regole di Sapling quando è stato minato il blocco 419,200. Sulla blockchain, quel momento è contrassegnato dall’ID del ramo di consenso Sapling.

![Cronologia dal lancio di Zcash all’attivazione di Sapling](/content-images/sapling-timeline-6cad184c30.webp)

## Errori comuni

- **Supporre che i pagamenti schermati fossero sempre utilizzabili.** Prima di Sapling, la generazione delle prove richiedeva minuti e gigabyte di memoria, quindi la maggior parte degli utenti, degli exchange e dei negozi evitava del tutto le transazioni schermate.
- **Dire che gli indirizzi di Sapling sono uguali a quelli di Sprout.** Sapling ha introdotto tipi propri di indirizzi e di chiavi (oltre agli indirizzi diversificati e alle chiavi di visualizzazione); le chiavi di Sprout non sono interoperabili con gli indirizzi di Sapling.
- **Credere che la configurazione affidabile fosse «il segreto di una sola azienda».** Si trattava di una cerimonia multipartitica: le prove avrebbero potuto essere contraffatte solo se tutti i partecipanti avessero cospirato.
- **Pensare che Sapling abbia modificato l’emissione o i saldi.** Ha cambiato il modo in cui vengono costruite le transazioni schermate: non sono stati modificati importi di ZEC.
- **Supporre che la generazione delle prove e la firma debbano avvenire sullo stesso dispositivo.** Il disaccoppiamento di Sapling è proprio ciò che consente ai wallet hardware di mantenere isolate le chiavi di spesa mentre un altro dispositivo genera le prove.

## Cosa è successo dopo

Due aggiornamenti successivi hanno modificato i pool schermati intorno a Sapling:

- **Canopy (18 novembre 2020)** ha impedito l’ingresso di nuovo valore nel vecchio pool Sprout. Vedi [Canopy](/zcash-tech/canopy).
- **NU5 (31 maggio 2022)** ha aggiunto il pool Orchard, che non richiede una configurazione affidabile, e gli Indirizzi unificati, che possono contenere insieme destinatari Sapling e Orchard. Vedi [NU5](/zcash-tech/nu5).

La pagina [Halo](/zcash-tech/halo) spiega il sistema di prove alla base di Orchard.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Transazione schermata | Una transazione privata di Zcash che nasconde mittente, destinatario e importo. |
| Sprout | Il protocollo schermato originale con cui è stato lanciato Zcash, più lento e più pesante di Sapling. |
| Circuiti di spesa e di output | I due nuovi circuiti di generazione delle prove di Sapling che hanno sostituito il singolo circuito JoinSplit di Sprout. |
| Indirizzo diversificato | Uno dei molti indirizzi di pagamento non collegabili che si possono derivare da una singola chiave. |
| Viewing Key | Una chiave che permette a qualcuno di vedere le transazioni di un wallet senza poter spendere i fondi. |
| ID del ramo di consenso | Un codice breve che indica alla rete quale insieme di regole di aggiornamento segue una transazione. |
## Domande frequenti

<FaqItem q="Did Sapling change how much ZEC I own?">

No. Sapling ha modificato il modo in cui vengono costruite le transazioni schermate, non la quantità di ZEC posseduta da qualcuno né l’offerta totale. Il tuo saldo non è stato influenzato.

</FaqItem>

<FaqItem q="Is my ZEC still private after Sapling?">

Sì, ed è più utilizzabile. Sapling ha mantenuto la solida privacy delle transazioni schermate, rendendole abbastanza veloci ed economiche da poter essere usate davvero. I fondi schermati restano nascosti allo stesso modo.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Non devi fare nulla in qualità di detentore. Sapling è stato un aggiornamento della rete adottato dai software dei wallet e dei nodi. I wallet moderni supportano già gli indirizzi Sapling.

</FaqItem>

<FaqItem q="What is the difference between Sprout and Sapling?">

Sprout è stato il primo protocollo schermato e usava un unico circuito di dimostrazione lento e ad alto consumo di memoria. Sapling lo ha sostituito con circuiti Spend e Output più veloci, ha aggiunto chiavi di visualizzazione e indirizzi diversificati e ha reso le transazioni schermate abbastanza leggere da poter essere usate su telefoni e wallet hardware.

</FaqItem>

<FaqItem q="Why do some sources say October 28 and others October 29?">

L’altezza di attivazione era stata impostata in anticipo per puntare al 28 ottobre 2018. Il blocco che ha effettivamente attivato la modifica, il blocco 419,200, è stato minato nelle prime ore del 29 ottobre UTC. In molti fusi orari locali era ancora il 28 ottobre. In entrambi i casi si tratta dello stesso blocco e dello stesso momento.

</FaqItem>

<FaqItem q="What is a viewing key?">

Una chiave di visualizzazione ti permette di condividere l’accesso in sola lettura a un wallet schermato. Chi possiede una chiave di visualizzazione completa o in entrata può vedere i dettagli delle transazioni del wallet, ma non può spenderne i fondi. Per saperne di più, vedi [Chiavi di visualizzazione](/zcash-tech/viewing-keys).

</FaqItem>

## Verifica la tua comprensione

**Con Sprout, perché così tante persone evitavano le transazioni schermate e come ha risolto il problema Sapling?**

Con Sprout, creare una transazione schermata richiedeva minuti e gigabyte di memoria, perciò era troppo lenta e pesante per la maggior parte degli utenti, degli exchange e dei negozi. Sapling ha introdotto circuiti Spend e Output più veloci, riducendo il lavoro a pochi secondi e circa 40 megabyte, e rendendo così pratiche le transazioni schermate sui comuni telefoni e wallet hardware.

## Risorse

- - [ZIP 205: Attivazione dell’aggiornamento della rete Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243: Validazione delle firme delle transazioni per Sapling](https://zips.z.cash/zip-0243)
- - [Pagina dell’aggiornamento Sapling di Zcash](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: annuncio di Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: annuncio dell’MPC di Sapling](https://electriccoin.co/blog/sapling-mpc/)

## Vedi anche

- - [Pool schermati](/using-zcash/shielded-pools)
- - [Chiavi di visualizzazione](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Aggiornamenti della rete Zcash](/start-here/network-upgrades)
- - [Portafogli](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Pagine correlate

- [Chiavi di visualizzazione](./Viewing_Keys.md) — la funzionalità di condivisione per gli audit introdotta da Sapling
- [Sprout](./Sprout.md) — il protocollo schermato originale sostituito da Sapling
- [Blossom](./Blossom.md) — il successivo aggiornamento della serie (tempistiche dei blocchi, non crittografia)
- [zk_SNARKS](./zk_SNARKS.md) — la tecnologia a conoscenza zero alla base dei circuiti

---

Serie: [Indice degli aggiornamenti di rete](/start-here/network-upgrades) · Precedente: [Overwinter](/zcash-tech/overwinter) · Successivo: [Blossom](/zcash-tech/blossom)