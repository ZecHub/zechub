<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash è stato lanciato il 28 ottobre 2016, con il pool schermato Sprout.

> **Avvertenza:** NU7 si è attivato sulla mainnet all’altezza 3,543,405 il 6 novembre 2026 (UTC; vedi [ZIP 259](https://zips.z.cash/zip-0259)). Da allora, ZEC nel pool Sprout è rimasto impossibile da spendere perché le transazioni di versione 4 non sono più valide (ZIP 2003). Per informazioni sulle opzioni di recupero, leggi [Recupero dei fondi](/using-zcash/recovering-funds).

## In breve

* Sprout è stato lanciato Zcash ed è attivo fin dal blocco genesi del 28 ottobre 2016.
* Ha introdotto le prime transazioni schermate pratiche basate su zk-SNARK: mittente, destinatario e importo restano nascosti, mentre la rete può verificare la transazione.
* I suoi parametri pubblici provenivano dalla Cerimonia, una configurazione a sei partecipanti che rimane sicura se anche un solo partecipante distrugge la propria parte segreta.
* Sprout è il punto di partenza per ogni aggiornamento successivo. ZIP 200 identifica le sue regole come consensus branch ID 0.
* Da NU7, ZEC rimasti nel pool Sprout sono impossibili da spendere. Le monete non sono state bruciate. Vedi [Recupero dei fondi](/using-zcash/recovering-funds).

## Spiegazione essenziale

Cosa ti porterai via: Sprout è il punto di partenza di Zcash, la prima volta che denaro privato e verificabile è stato usato su una blockchain attiva.

Sprout è il lancio originale della rete Zcash, non un successivo [aggiornamento della rete](/start-here/network-upgrades). È entrata in funzione con il blocco genesi il 28 ottobre 2016. Nessun ZIP numerato definisce Sprout: il processo di ZIP è iniziato più tardi con Overwinter, quindi Sprout è descritto dalla specifica originale di Zcash Protocol e dalla costruzione Zerocash su cui si basava. Il [Electric Coin Company](/zcash-organizations/electric-coin-company) (allora Zerocoin Electric Coin Company), guidato da Zooko Wilcox, lo ha realizzato e lanciato. Sprout ha introdotto le prime transazioni schermate pratiche basate su zk-SNARK e il pool schermato originale, così che le persone potessero inviare ZEC mantenendo nascosti mittente, destinatario e importo, mentre la rete continuava a verificare che i saldi tornassero. Il nome evocava una giovane blockchain in crescita, che il team si aspettava si sarebbe sviluppata.

Perché è importante. Prima di Sprout, ogni blockchain pubblica metteva in mostra i tuoi pagamenti: chiunque poteva vedere chi pagava chi e quanto. Sprout è stata la prima rete attiva e senza autorizzazioni a nascondere questi dettagli e a dimostrare comunque che nessuno stava barando. È importante per la normale privacy finanziaria, quella che ti aspetti dai contanti o da un estratto conto che nessun altro può leggere. Ha inoltre dimostrato che una solida privacy on-chain poteva funzionare nella pratica, non solo sulla carta. La Cerimonia di configurazione fidata che lo ha reso possibile è diventata un punto di riferimento per il successivo lavoro crittografico, e il sistema di dimostrazione lento e ad alto consumo di memoria fornito con Sprout è proprio ciò che ha spinto il team a creare Sapling due anni dopo.

### Primo pool schermato

Sprout ha creato due tipi di indirizzi. Gli indirizzi trasparenti (indirizzi t) funzionano come quelli di Bitcoin, con i dettagli visibili sul registro pubblico. Gli indirizzi schermati (indirizzi z) inviano fondi nel pool Sprout [pool schermato](/using-zcash/shielded-pools), dove mittente, destinatario e importo restano nascosti. Il trucco è [zk-SNARKs](/zcash-tech/zk-snarks): dimostrazioni a conoscenza zero che permettono a una transazione di dimostrare la propria validità, senza doppie spese e con saldi che tornano, senza rivelare alcun dettaglio. Sprout è stata la prima volta che tutto questo è stato messo in produzione su una criptovaluta attiva.

![Le transazioni trasparenti espongono mittente, destinatario e importo, mentre le transazioni schermate Sprout nascondono tutti e tre, pur restando verificabili](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### La Cerimonia

Il zk-SNARKs in Sprout richiedeva un insieme di parametri pubblici, e generarli in sicurezza richiedeva una configurazione una tantum chiamata Cerimonia. Sei partecipanti, in località separate e distanti, hanno generato ciascuno una parte segreta, detta rifiuto tossico. Se qualcuno fosse mai riuscito a ricomporre tutte le parti, avrebbe potuto contraffare ZEC dal nulla. Il progetto trasformava questo rischio in una regola semplice: finché almeno un partecipante distruggeva la propria parte, il segreto completo non poteva mai essere ricostruito, rendendo impossibile la contraffazione. Tra i partecipanti i cui nomi sono stati resi pubblici figurano Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd e Derek Hinch di NCC Group. Un partecipante ha scelto di rimanere anonimo.

![La cerimonia: sei partecipanti generano frammenti privati, poi distruggono i rifiuti tossici, lasciando solo i parametri pubblici di Sprout](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### L’origine

Sprout è il punto di partenza su cui si basa ogni modifica successiva. Quando il meccanismo di aggiornamento della rete è arrivato con Overwinter, ha identificato le regole originali come consensus branch ID 0, il che significa semplicemente che non è ancora stato applicato alcun aggiornamento. Tutto ciò che è venuto dopo (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 e così via) si basa sulla blockchain avviata da Sprout. Il lancio è stato annunciato nell’agosto 2016 per il blocco genesi del 28 ottobre; la Cerimonia si è svolta nelle settimane precedenti e il timestamp codificato nel blocco genesi indica il 28 ottobre 2016 alle 07:56 UTC.

![Cronologia dall’annuncio dell’agosto 2016, passando per la Cerimonia dei parametri, fino al lancio di Sprout del 28 ottobre 2016](/content-images/sprout-timeline-348766352a.webp)
## Visualizzazione / Analogia

Sprout funziona come il primo ufficio postale con pareti di vetro. Tutti possono vedere le lettere entrare e uscire e verificare che ogni francobollo sia stato pagato. Nessuno può leggere i nomi sulle buste o vedere cosa contengono.

La Cerimonia funziona come uno stampo maestro per francobolli, tagliato in sei pezzi e consegnato a sei persone in città diverse. Al termine del lavoro, ogni persona fonde il proprio pezzo. Se anche un solo pezzo è andato distrutto, nessuno può ricostruire lo stampo e stampare francobolli falsi.

## Errori comuni

- **Definire Sprout un aggiornamento della rete.** Sprout è il lancio stesso. È attivo dal blocco 0, quindi non ha un’altezza di attivazione.
- **Cercare un Sprout ZIP.** Il processo ZIP è iniziato più tardi con Overwinter. Sprout è descritto dalla Specifica del Zcash Protocollo e dalla costruzione Zerocash.
- **Pensare che fosse necessario fidarsi di tutti e sei i partecipanti alla Cerimonia.** Basta un solo partecipante onesto che abbia distrutto il proprio pezzo per escludere la possibilità di contraffare ZEC.
- **Dare per scontato che oggi il tuo wallet utilizzi il pool Sprout.** La maggior parte dei wallet utilizza pool schermati più recenti, a partire da Sapling.
- **Aspettarsi di poter trasferire ZEC fuori da Sprout dopo NU7.** Le transazioni di versione 4 non sono più valide, quindi i fondi Sprout non possono essere spesi sulla rete attuale.

## Cosa è successo a Sprout nel 2026

Sprout ha smesso di accettare nuovo valore al momento dell’attivazione di [Canopy](/zcash-tech/canopy) nel 2020. In seguito, NU7 ha chiuso l’ultimo modo per spendere ciò che era rimasto.

1. **Settembre 2026:** nel sondaggio dei detentori di monete NU7, i votanti hanno sostenuto la disattivazione delle transazioni Sprout. Vedi [Votazione dei detentori di monete schermate](/zcash-tech/shielded-coinholder-voting).
2. **6 novembre 2026:** NU7 si è attivato al blocco 3,543,405. Rifiuta le transazioni di versione 4, l’unico formato di transazione che può spendere i fondi Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **In seguito:** nel pool erano rimasti circa 12,224 ZEC, secondo ZecStats citato da [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze). Una settimana prima erano circa 22,263 ZEC, secondo [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Queste monete non sono spendibili secondo le regole attuali, nemmeno da chi possiede le chiavi corrette. Non sono bruciate e rimangono nella quantità totale emessa. ZIP 2003 lascia aperta la possibilità di ripristinare l’accesso con un aggiornamento futuro, ma avverte che la possibilità di spenderle potrebbe non essere mai riattivata. Sean Bowe ha proposto un sistema di recupero in cui i proprietari dimostrano di esserne i titolari e trasferiscono i fondi in un pool supportato; non è stato approvato alcun meccanismo di recupero. Gli indirizzi Sprout iniziano con «zc», il che aiuta a controllare i vecchi registri dei wallet.
## Glossario

| Termine | Significato in parole semplici |
|---|---|
| zk-SNARK | Una prova a conoscenza zero che dimostra che una transazione è valida senza rivelare il mittente, il destinatario o l’importo |
| Pool schermato | Il lato privato di Zcash, dove importi e parti sono nascosti. Il pool Sprout è stato il primo |
| Indirizzo z e indirizzo t | Un indirizzo z è schermato e mantiene privati i dettagli. Un indirizzo t è trasparente e mostra i dettagli sul registro pubblico |
| La Cerimonia | La configurazione multiparte del 2016 che ha generato i parametri pubblici di Sprout e poi ha eliminato i rifiuti tossici |
| Rifiuti tossici | Le parti della chiave segreta della Cerimonia che dovevano essere distrutte affinché non si potesse falsificare ZEC |
| ID del ramo del consenso 0 | L’etichetta delle regole di Sprout, che indica la configurazione di base prima di qualsiasi aggiornamento della rete |

## FAQ

126 modifica il mio ZEC o la mia privacy oggi? Solo se detieni ancora ZEC nel pool Sprout. NU7 ha reso quel ZEC non spendibile il 6 novembre 2026. ZEC nei pool più recenti non ne risente, e la tua privacy in quei pool dipende dal wallet e dal pool che usi ora.

Posso ancora recuperare ZEC lasciati in Sprout? Non oggi. Non è stato approvato alcun meccanismo di recupero. ZIP 2003 lascia aperta la possibilità di ripristinare l’accesso in un aggiornamento futuro, ma avverte che potrebbe non accadere mai; inoltre Sean Bowe ha proposto un sistema di recupero. Le monete non sono state bruciate.

Perché non esiste un numero di ZIP per Sprout? Il processo di ZIP è iniziato più tardi, con l’aggiornamento Overwinter. Sprout è il lancio originale, descritto nella Specifica del Zcash Protocol e basato sulla costruzione Zerocash. ZIP 200 menziona Sprout solo a posteriori, come ID del ramo del consenso 0, la configurazione di base prima di qualsiasi aggiornamento.

Dovevo fidarmi delle sei persone della Cerimonia? La configurazione era stata progettata in modo che fosse sufficiente che una sola di loro fosse onesta. Ognuno deteneva una parte segreta e, finché anche un solo partecipante avesse distrutto la propria, il segreto completo non avrebbe mai potuto essere ricostruito e nessuno avrebbe potuto falsificare ZEC. Cinque partecipanti sono stati nominati pubblicamente e uno è rimasto anonimo.

Il pool Sprout è quello che usa il mio wallet adesso? Probabilmente no. Sprout è stato il primo pool schermato, ma aggiornamenti successivi come Sapling hanno introdotto un design schermato più veloce e oggi la maggior parte dei wallet usa pool più recenti. Sprout resta importante perché ha dimostrato che le transazioni private e verificabili potevano funzionare su una rete attiva.

Cosa rendeva Sprout diverso da Bitcoin? Bitcoin registra ogni pagamento su un registro pubblico, dove importi e indirizzi sono visibili. Sprout ha aggiunto transazioni schermate che nascondono il mittente, il destinatario e l’importo, consentendo comunque alla rete di confermare che la transazione è valida. Ha mantenuto anche gli indirizzi trasparenti, così entrambi i tipi convivono sulla stessa chain.
## Verifica la tua comprensione

Sprout viene spesso definito un aggiornamento di rete con un’altezza di attivazione. Perché non è del tutto corretto?

<details>
<summary>Risposta</summary>

Sprout è il lancio originale di Zcash, non un aggiornamento successivo. È attivo sin dal blocco genesi (blocco 0), il 28 ottobre 2016, quindi non c’è un’altezza di attivazione da indicare. Il meccanismo degli aggiornamenti di rete è stato introdotto in seguito e ha etichettato le regole di Sprout come ID del ramo di consenso 0, la base di riferimento precedente a qualsiasi aggiornamento.
</details>

### Risorse

[ZIP 200: Meccanismo di aggiornamento della rete](https://zips.z.cash/zip-0200)

[Aggiornamenti della rete Zcash](https://z.cash/upgrade/)

[Electric Coin Company: lancio di Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: la progettazione della cerimonia](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash sta per congelare 16 milioni di dollari nel suo pool di privacy più vecchio](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Vedi anche

[Pool schermati](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Aggiornamenti della rete Zcash](/start-here/network-upgrades)

[Che cosa sono ZEC e Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Pagine correlate

- [Overwinter](/zcash-tech/overwinter): il primo aggiornamento di rete successivo a Sprout.
- [Sapling](/zcash-tech/sapling): il design schermato più veloce che ha seguito Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): le prove che rendono private e verificabili le transazioni Sprout.
- [Pool schermati](/using-zcash/shielded-pools): un confronto tra il pool Sprout e i pool attualmente in uso.
- [NU7](/zcash-tech/nu7): l’aggiornamento che ha impedito di spendere fondi dal pool Sprout.
- [Recupero dei fondi](/using-zcash/recovering-funds): informazioni di contesto sulle opzioni per i vecchi saldi.

---

Serie: [Indice degli aggiornamenti di rete](/start-here/network-upgrades) · Prossimo: [Overwinter](/zcash-tech/overwinter)