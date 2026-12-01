<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash è stato lanciato il 28 ottobre 2016, con la pool schermata Sprout.

> **Attenzione:** NU7 si è attivato su mainnet all'altezza 3.543.405 il 6 novembre 2026 (UTC; vedi [ZIP 259](https://zips.z.cash/zip-0259)). Da allora, ZEC nella pool Sprout rimangono non spendibili perché le transazioni di versione 4 non sono più valide (ZIP 2003). Per informazioni sulle opzioni di recupero, leggi [Recupero dei fondi](../using-zcash/recovering-funds).

## In breve

* Sprout ha lanciato Zcash, attivo dal blocco genesis del 28 ottobre 2016.
* Ha introdotto le prime pratiche transazioni schermate zk-SNARK: mittente, destinatario e importo restano nascosti e la rete può verificare la transazione.
* I suoi parametri pubblici provenivano dalla Ceremony, una configurazione di sei persone che resta sicura se anche un solo partecipante distrugge la propria parte segreta.
* Sprout è la base di riferimento per ogni aggiornamento successivo. ZIP 200 identifica le sue regole come ID del ramo di consenso 0.
* Da NU7, ZEC rimasto nella pool Sprout non è spendibile. Le monete non sono state bruciate. Consulta [Recuperare fondi](/using-zcash/recovering-funds).

## Spiegazione fondamentale

Cosa imparerai: Sprout è il punto da cui Zcash è partito, la prima volta in cui denaro privato e verificabile ha funzionato su una blockchain attiva.

Sprout è il lancio originale della rete di Zcash, non un successivo [aggiornamento di rete](../start-here/network-upgrades). È entrato in funzione al blocco genesis il 28 ottobre 2016. Nessuno ZIP numerato definisce Sprout: il processo ZIP è iniziato più tardi con Overwinter, quindi Sprout è descritto dalla Zcash Protocol Specification originale e dalla costruzione Zerocash su cui è stato realizzato. La [Electric Coin Company](../zcash-organizations/electric-coin-company) (allora Zerocoin Electric Coin Company), guidata da Zooko Wilcox, lo ha sviluppato e rilasciato. Sprout ha introdotto le prime transazioni schermate zk-SNARK pratiche e la pool schermata originale, così le persone potevano inviare ZEC con mittente, destinatario e importo nascosti, mentre la rete continuava a verificare che i saldi tornassero. Il nome richiamava una chain giovane, appena germogliata, che il team si aspettava crescesse.

Perché è importante. Ogni blockchain pubblica prima di Sprout mostrava i tuoi pagamenti: chiunque poteva vedere chi pagava chi e quanto. Sprout è stata la prima rete permissionless attiva a nascondere questi dettagli e al tempo stesso a dimostrare che nessuno stava barando. Questo è importante per la normale privacy finanziaria, quella che ti aspetti dal contante o da un estratto conto bancario che nessun altro può leggere. Ha anche dimostrato che una forte privacy on-chain poteva funzionare nella pratica, oltre il progetto sulla carta. La Ceremony di trusted setup che lo ha reso possibile è diventata un punto di riferimento per il lavoro crittografico successivo, e il sistema di generazione delle prove lento e pesante in termini di memoria con cui Sprout è stato rilasciato è esattamente ciò che ha spinto il team a costruire Sapling due anni dopo.

### Prima pool schermata

Sprout ha creato due tipi di indirizzi. Gli indirizzi trasparenti (t-addresses) funzionano come Bitcoin, con i dettagli visibili nel registro pubblico. Gli indirizzi schermati (z-addresses) inviano fondi nella Sprout [pool schermata](../using-zcash/shielded-pools), dove mittente, destinatario e importo restano nascosti. Il trucco sono [zk-SNARKs](../zcash-tech/zk-snarks), prove a conoscenza zero che consentono a una transazione di dimostrare di essere valida, senza doppie spese e con saldi che tornano, senza rivelare alcun dettaglio. Con Sprout, questo sistema è stato eseguito per la prima volta in produzione su una criptovaluta attiva.

![Le transazioni trasparenti espongono mittente, destinatario e importo, mentre le transazioni schermate di Sprout nascondono tutti e tre pur restando verificabili](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### La cerimonia

Gli zk-SNARKs in Sprout avevano bisogno di un insieme di parametri pubblici, e generarli in sicurezza richiedeva una configurazione una tantum chiamata Ceremony. Sei partecipanti in luoghi separati e lontani generarono ciascuno una parte segreta, chiamata toxic waste. Se qualcuno avesse mai ricomposto tutte le parti, avrebbe potuto creare ZEC dal nulla. Il progetto trasformava quel rischio in una regola semplice: finché almeno un partecipante distruggeva la propria parte, il segreto completo non poteva mai essere ricostruito, quindi la contraffazione restava impossibile. I partecipanti i cui nomi sono stati resi pubblici includono Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd e Derek Hinch di NCC Group. Un partecipante ha scelto di restare anonimo.

![La Ceremony: sei partecipanti generano frammenti privati, poi distruggono il toxic waste, lasciando solo i parametri pubblici di Sprout](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### L'origine

Sprout è la base su cui si fonda ogni modifica successiva. Quando il meccanismo degli aggiornamenti di rete è arrivato con Overwinter, ha etichettato le regole originali come ID del ramo di consenso 0, il che significa semplicemente che non è stato ancora applicato alcun aggiornamento. Tutto ciò che è seguito (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 e oltre) si trova sulla chain avviata da Sprout. Il lancio è stato annunciato nell'agosto 2016 per una genesi il 28 ottobre; la Ceremony si è svolta nelle settimane precedenti e il timestamp codificato nel blocco di genesi riporta il 28 ottobre 2016 alle 07:56 UTC.

![Cronologia dall'annuncio dell'agosto 2016, passando per la Ceremony dei parametri, fino al lancio di Sprout del 28 ottobre 2016](/content-images/sprout-timeline-348766352a.webp)

## Visual / Analogia

Sprout funziona come il primo ufficio postale con pareti di vetro. Tutti possono vedere le lettere entrare e uscire, e tutti possono verificare che ogni francobollo sia stato pagato. Nessuno può leggere i nomi sulle buste né vedere cosa c'è dentro.

La Ceremony funziona come uno stampo matrice per francobolli tagliato in sei pezzi e affidato a sei persone in città diverse. Ciascuna persona fonde il proprio pezzo quando il lavoro è terminato. Se anche un solo pezzo scompare, nessuno può ricostruire lo stampo e stampare francobolli falsi.

## Errori comuni

- **Definire Sprout un aggiornamento di rete.** Sprout è il lancio stesso. È attivo dal blocco 0, quindi non ha un'altezza di attivazione.
- **Cercare un Sprout ZIP.** Il processo ZIP è iniziato successivamente con Overwinter. Sprout è descritto dalla specifica del protocollo Zcash e dalla costruzione Zerocash.
- **Pensare di doverti fidare di tutti e sei i partecipanti alla Ceremony.** È sufficiente un partecipante onesto che abbia distrutto la propria parte per escludere ZEC contraffatti.
- **Supporre che il tuo portafoglio utilizzi oggi la pool Sprout.** La maggior parte dei portafogli utilizza pool schermate più recenti a partire da Sapling.
- **Aspettarti di spostare ZEC fuori da Sprout dopo NU7.** Le transazioni della versione 4 non sono più valide, quindi i fondi Sprout non possono essere spesi sulla rete attuale.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| zk-SNARK | Una prova a conoscenza zero che dimostra che una transazione è valida senza rivelare mittente, destinatario o importo |
| Shielded pool | Il lato privato di Zcash, dove importi e partecipanti sono nascosti. La pool Sprout è stata la prima |
| z-address and t-address | Uno z-address è schermato e mantiene privati i dettagli. Un t-address è trasparente e mostra i dettagli sul registro pubblico |
| The Ceremony | La configurazione multi-party del 2016 che ha generato i parametri pubblici di Sprout e poi ha eliminato il toxic waste |
| Toxic waste | Le parti di chiave segreta della Ceremony che dovevano essere distrutte affinché non fosse possibile creare ZEC falsi |
| Consensus branch id 0 | L'etichetta delle regole di Sprout, cioè la base di partenza prima di qualsiasi aggiornamento di rete |

## FAQ

Sprout cambia i miei ZEC o la mia privacy oggi? No. Sprout è storia, il lancio che ha avviato la chain su cui vivono i tuoi ZEC. Le tue monete e la tua privacy oggi dipendono dal portafoglio e dalla pool schermata che usi adesso, non da qualcosa che devi fare riguardo a Sprout.

Perché non esiste un numero ZIP per Sprout? Il processo ZIP è iniziato più tardi, con l'aggiornamento Overwinter. Sprout è il lancio originale, descritto dalla specifica del protocollo Zcash e dalla costruzione Zerocash su cui si basava. ZIP 200 menziona Sprout solo retrospettivamente, come ID del ramo di consenso 0, la base di riferimento precedente a qualsiasi aggiornamento.

Dovevi fidarti delle sei persone della Cerimonia? Il setup è stato realizzato in modo che fosse sufficiente che una sola di loro fosse onesta. Ognuna possedeva una parte segreta e, finché un singolo partecipante avesse distrutto la propria, il segreto completo non avrebbe mai potuto essere ricostruito e nessuno avrebbe potuto falsificare ZEC. Cinque partecipanti sono stati identificati pubblicamente e uno è rimasto anonimo.

La pool Sprout è quella che il mio portafoglio usa adesso? Probabilmente no. Sprout è stata la prima pool schermata, ma aggiornamenti successivi come Sapling hanno introdotto un design schermato più veloce, e oggi la maggior parte dei portafogli usa pool più recenti. Sprout resta importante come il lavoro che ha dimostrato che transazioni private e verificabili potevano funzionare su una rete attiva.

Cosa rendeva Sprout diverso da Bitcoin? Bitcoin mette ogni pagamento su un registro pubblico dove importi e indirizzi sono visibili. Sprout ha aggiunto transazioni schermate che nascondono mittente, destinatario e importo, permettendo comunque alla rete di confermare che la transazione è valida. Ha mantenuto anche gli indirizzi trasparenti, così entrambi gli stili convivono sulla stessa chain.

## Metti alla prova la tua comprensione

Sprout viene spesso definito un aggiornamento di rete con un'altezza di attivazione. Perché non è del tutto corretto?

<details>
<summary>Risposta</summary>

Sprout è il lancio originale di Zcash, non un aggiornamento successivo. È attivo dal blocco genesi (blocco 0) del 28 ottobre 2016, quindi non esiste un'altezza di attivazione da indicare. Il meccanismo di aggiornamento di rete è arrivato in seguito e ha etichettato le regole di Sprout come ID del ramo di consenso 0, il riferimento di base precedente a qualsiasi aggiornamento.
</details>

### Risorse

[ZIP 200: Meccanismo di aggiornamento della rete](https://zips.z.cash/zip-0200)

[Aggiornamenti di rete di Zcash](https://z.cash/upgrade/)

[Electric Coin Company: lancio di Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: il design della Ceremony](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Vedi anche

[Pool schermate](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Aggiornamenti di rete di Zcash](../start-here/network-upgrades)

[Che cosa sono ZEC e Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Pagine correlate

- [Overwinter](/zcash-tech/overwinter): il primo aggiornamento di rete dopo Sprout.
- [Sapling](/zcash-tech/sapling): il design schermato più rapido che ha seguito Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): le prove che rendono private e verificabili le transazioni Sprout.
- [Pool schermate](/using-zcash/shielded-pools): come la pool Sprout si confronta con le pool in uso oggi.
- [NU7](/zcash-tech/nu7): l'aggiornamento che ha posto fine alla possibilità di spendere dalla pool Sprout.
- [Recuperare fondi](/using-zcash/recovering-funds): informazioni di base sulle opzioni per i vecchi saldi.

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Successivo: [Overwinter](../zcash-tech/overwinter)
