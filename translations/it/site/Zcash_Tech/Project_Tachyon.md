<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Progetto Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## In breve

- Oggi un portafoglio schermato deve provare a decrittare una parte consistente della blockchain per trovare i propri pagamenti. Questo è il motivo principale per cui la sincronizzazione schermata è lenta.
- Tachyon sostituisce questo processo con la **sincronizzazione obliviosa**: il portafoglio recupera ciò di cui ha bisogno senza analizzare tutto e senza comunicare a un server quali parti gli interessano.
- Inoltre, sposta i dettagli del pagamento dalla blockchain alla richiesta di pagamento stessa, semplificando il protocollo e attribuendo maggiori responsabilità ai portafogli.
- È una proposta, non una funzionalità già implementata, e richiede uno sforzo ingegneristico paragonabile a quello dell’aggiornamento Sapling.

## Il problema che Tachyon risolve

Zcash nasconde il destinatario di un pagamento. È proprio questo il suo scopo, ma crea un problema spinoso: se nessuno può sapere a chi appartiene un pagamento, come fa il tuo portafoglio a trovare i tuoi?

In Bitcoin è facile. Gli indirizzi sono pubblici, quindi un portafoglio può chiedere a un server «cosa è stato inviato a questo indirizzo?» e ottenere una risposta. Un portafoglio Zcash non può fare questa domanda, perché così rivelerebbe proprio ciò che il pool schermato è progettato per nascondere.

Perciò Zcash fa qualcosa di diverso. Il mittente cifra i dettagli del pagamento e li inserisce nella transazione stessa. Il tuo portafoglio passa quindi in rassegna le transazioni sulla chain e prova a decrittarle una per una. Quasi tutti i tentativi falliscono; quelli pochi che riescono corrispondono ai tuoi pagamenti. Questo processo si chiama **decrittazione per tentativi**. È privato e corretto, ma lento.

![Oggi un portafoglio Zcash scarica ogni transazione schermata e prova a decrittarle tutte, con quasi tutti i tentativi che falliscono, per trovare i pochi pagamenti che gli appartengono](/content-images/tachyon-scanning-today.svg)

Il problema è da cosa dipende il lavoro. La quantità di lavoro svolto dal tuo portafoglio dipende dalle dimensioni della chain, non dal numero di pagamenti che hai ricevuto. Chi non ha mai ricevuto un pagamento deve fare quasi lo stesso lavoro di chi ne riceve ogni giorno. Man mano che Zcash cresce, la situazione peggiora per tutti. Come afferma la proposta, «semplicemente non è scalabile».

## Cosa modifica Tachyon

Tachyon affronta il problema alla radice: smette di usare la blockchain come canale di trasmissione dei segreti dei pagamenti.

Invece, i dettagli necessari vengono trasmessi insieme alla richiesta di pagamento, fuori banda. Una richiesta di pagamento, un URI o un codice QR trasporta le informazioni che prima venivano cifrate nella transazione. Sean Bowe descrive questo approccio come l’adozione, per la prima volta in un protocollo schermato di Zcash, dei **pagamenti fuori banda**. Quando la chain non trasporta più queste informazioni, il tuo portafoglio non ha motivo di cercarle e il problema della decrittazione per tentativi scompare.

Il tuo portafoglio deve comunque conoscere lo stato attuale della chain per poter spendere. Questo è il secondo elemento del progetto, la **sincronizzazione obliviosa**: un modo per permettere a un portafoglio di recuperare gli elementi specifici di cui ha bisogno senza rivelare al server quali elementi ha richiesto.

![Con Tachyon, il mittente invia al destinatario i dettagli del pagamento fuori banda e il portafoglio usa la sincronizzazione oblivious per recuperare solo i dati di cui ha bisogno, invece di scansionare l’intera blockchain.](/content-images/tachyon-oblivious-sync.svg)
## Cosa significherebbe per chi usa un wallet

- **La sincronizzazione non cresce più insieme alla blockchain.** Il tempo che il tuo wallet impiega per mettersi in pari dipenderebbe dalla tua attività, anziché dalle dimensioni di Zcash.
- **I pagamenti funzionano più come quando si consegna una banconota a qualcuno.** La richiesta di pagamento contiene ciò di cui il destinatario ha bisogno, quindi lo scambio tra mittente e destinatario è più importante di quanto lo sia oggi.
- **I wallet si assumono maggiori responsabilità.** Poiché la blockchain non conserva più una copia crittografata dei dettagli dei tuoi pagamenti, perdere i dati del wallet ha conseguenze più gravi. Backup e ripristino passano dall’essere una funzionalità del protocollo a qualcosa che il software del wallet deve gestire correttamente.
- **Alcuni elementi familiari cambiano collocazione.** Tachyon sposta la diversificazione delle chiavi, le chiavi di visualizzazione e gli indirizzi di pagamento fuori dal protocollo di base e li lascia al livello del wallet. È una delle parti della proposta con le conseguenze più rilevanti ed è ancora in fase di elaborazione.

## Cosa è successo dalla proposta

| Data | Evento |
|---|---|
| 2 aprile 2025 | Sean Bowe pubblica la proposta, [Tachyon: scalare Zcash con la sincronizzazione obliviosa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 maggio 2025 | Un seguito, [Tachiazione a distanza](https://seanbowe.com/blog/tachyaction-at-a-distance/), approfondisce le implicazioni per il consenso e il protocollo |
| luglio 2026 | Viene rilasciato [Zakura](/zcash-tech/zakura-node), un nodo completo sviluppato congiuntamente dal team Tachyon e da Valar Group |
| 17 settembre 2026 | L’ambito concordato per NU7 non include Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 settembre 2026 | Udon, un componente sviluppato inizialmente per Tachyon, viene rilasciato in Zakura Common, una libreria crittografica condivisa ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 novembre 2026 | NU7 si attiva al blocco 3,543,405 con blocchi target da 25 secondi, senza un nuovo formato di transazione ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Il rapporto di CoinDesk sul rilascio di Udon è prudente riguardo ai suoi limiti: afferma che Udon non dimostra la velocità di Tachyon e che l’aggiornamento richiede ancora ulteriore sviluppo e una revisione della sicurezza prima di poter essere preso in considerazione per l’attivazione. Lo stesso rapporto indica che l’obiettivo a lungo termine fissato da Sean Bowe e Dev Ojha è superare i 50,000 pagamenti privati al secondo.

Secondo un riepilogo di BigGo Finance delle dichiarazioni di Bowe e Ojha, una fonte secondaria, il piano prevede tre parti: prove ricorsive, affinché un nodo verifichi una prova per blocco invece di una per ogni transazione schermata; la compressione dell’insieme dei nullifier; e il recupero privato delle informazioni, affinché i wallet possano trovare i propri pagamenti senza rivelare quali siano. Da intendersi come descrizione dell’intento, non come specifica.
## Uno sguardo più da vicino per i lettori tecnici

Tachyon è descritta come una modifica a compatibilità inversa del protocollo Orchard. Potrebbe essere implementata come aggiornamento del pool Orchard esistente oppure come pool schermato separato, raggiungibile tramite un [tornello](/zcash-tech/the-turnstile), lo stesso meccanismo usato da Zcash per Ironwood. La scelta influisce sull’implementazione, non sul design.

Conserva diversi elementi di Orchard: la ri-randomizzazione delle chiavi RedPallas, i commitment di valore omomorfici e le firme vincolanti, e la struttura delle chiavi partizionata che consente a un dispositivo di delegare la generazione delle prove senza cedere l’autorità di spesa.

Il lavoro di scalabilità si basa sui **dati corredati di prove**, una tecnica in cui i dati viaggiano insieme a una prova della loro correttezza, in modo che combinarli con altri dati corredati di prove produca qualcosa che eredita ed estende tali prove. Questo permette di comprimere una grande quantità di lavoro verificato in qualcosa di piccolo e rapido da controllare. Halo, scoperto dal team dietro Zcash, ha reso i dati corredati di prove abbastanza pratici da poterci costruire sopra.

Il terzo filone è costituito dagli **aggregati di transazioni schermate**, che modificano il modo in cui vengono comunicati i cambiamenti dello stato schermato e hanno effetti a cascata sul funzionamento della firma.

## A che punto è il lavoro

Tachyon è una **proposta, non una funzionalità rilasciata**. Era stata indicata come candidata per NU7, ma NU7 è ora in corso e include elementi diversi: blocchi con un obiettivo di 25 secondi, una nuova ripartizione delle commissioni di transazione e la fine delle transazioni di versione 4. Non è stata fissata una data di attivazione per Tachyon, e l’autore della proposta la descrive come un piano attuabile che richiede un impegno ingegneristico paragonabile a Sapling, con alcune questioni più difficili lasciate deliberatamente a una fase successiva.

Il lavoro correlato è già visibile. [Zakura](/zcash-tech/zakura-node) anticipa alcuni dei cambiamenti a livello di rete, mentre la ricerca su [recupero privato delle informazioni](/zcash-tech/private-information-retrieval) mira allo stesso collo di bottiglia della scansione da un’altra prospettiva.

## Fraintendimenti comuni

- **Tachyon non è attiva.** Nessun wallet la usa oggi e nessun aggiornamento l’ha attivata.
- **Tachyon non è inclusa in NU7.** NU7 è stata attivata il 6 novembre 2026 senza includerla. Comprende blocchi più brevi, il riciclo delle commissioni e la fine delle transazioni di versione 4.
- **Tachyon non è la stessa cosa di Ironwood.** Ironwood è stata attivata nel luglio 2026 e riguardava il pool Orchard e il tornello. Tachyon è una proposta separata e successiva, incentrata sulla scalabilità.
- **Tachyon non riduce la privacy.** L’obiettivo è mantenere l’indistinguibilità del registro eliminando il costo in termini di scalabilità, non scambiare la privacy con la velocità.
- **La verifica di zk-SNARK non è mai stata il collo di bottiglia.** La proposta chiarisce che la parte lenta riguarda il modo in cui i wallet individuano e coordinano lo stato, non il costo del controllo delle prove.
- **Udon non è Tachyon.** È un componente realizzato per Tachyon e rilasciato in anticipo all’interno di software condiviso. Non attiva nulla sulla rete.
## Glossario

| Termine | Significato |
|---|---|
| Decrittazione per tentativi | Tentativo di decrittare le transazioni una per una per trovare quelle a te indirizzate |
| Distribuzione in-band del segreto | Inserimento del segreto di pagamento nella transazione sulla blockchain, come fa oggi Zcash |
| Pagamento out-of-band | Trasmissione dei dettagli del pagamento direttamente tra mittente e destinatario, anziché attraverso la chain |
| Sincronizzazione oblivious | Recupero dei dati della chain necessari a un wallet senza rivelare quali dati sono stati richiesti |
| Dati accompagnati da Pro (PCD) | Dati che viaggiano con una prova della propria correttezza, così che le prove possano essere combinate e compresse |
| Aggregato di transazioni schermate | Il modo in cui Tachyon raggruppa le modifiche allo stato schermato, modificando il modo in cui vengono comunicate e firmate |
| Indistinguibilità di Ledger | La proprietà per cui le transazioni schermate non possono essere distinte le une dalle altre |

## FAQ

<FaqItem q="Will this make my wallet sync faster?">
Questo è l’obiettivo. Il tempo di sincronizzazione dipenderebbe dalla tua attività, anziché dalle dimensioni della chain. Non è ancora stato rilasciato nulla, quindi non c’è ancora una cifra misurata da citare.
</FaqItem>

<FaqItem q="Do I need to do anything now?">
No. Tachyon è una proposta. Se verrà adottata, sarà introdotta tramite un aggiornamento della rete con il consueto preavviso.
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
La proposta sposta questa funzionalità dal protocollo principale al livello del wallet. Come funzionerà nella pratica è una delle questioni ancora aperte.
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
La distribuzione avverrebbe tramite un aggiornamento Orchard oppure un turnstile, entrambi progettati in modo che il valore si sposti secondo regole di contabilità pubbliche. La pagina [Ironwood](/zcash-tech/ironwood) spiega come si usa un turnstile.
</FaqItem>

## Pagine correlate

- [Recupero privato delle informazioni](/zcash-tech/private-information-retrieval) - un altro approccio allo stesso collo di bottiglia nella scansione del wallet
- [Nodo Zakura](/zcash-tech/zakura-node) - un nodo sviluppato congiuntamente dal team Tachyon e da Valar Group
- [Ironwood](/zcash-tech/ironwood) - l’aggiornamento attivato a luglio 2026, spesso confuso con Tachyon
- [Il tornello](/zcash-tech/the-turnstile) - il meccanismo che Tachyon potrebbe usare se venisse distribuito come pool autonomo
- [Sicurezza post-quantistica](/zcash-tech/post-quantum-security) - attività sul protocollo a più lungo termine
- [Come è organizzato Zcash](/start-here/how-zcash-is-organized) - chi svolge questo lavoro e come si inserisce l’ecosistema

## Risorse

- [Tachyon: scalare Zcash con la sincronizzazione obliviosa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 aprile 2025, la proposta originale
- [Tachiazione a distanza](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 maggio 2025, implicazioni per il consenso e il protocollo
- [Il blog di Sean Bowe](https://seanbowe.com/blog/) - dove viene pubblicata la serie Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - sito del progetto
- [CoinDesk, 29 settembre 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon rilasciato in Zakura Common
- [CoinDesk, 6 novembre 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 entra in funzione